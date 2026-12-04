import type { Edge } from '@xyflow/react';
import { putAssetRecord, type AssetRecord } from '../../assets/assetStore';
import { useStore } from '../../../store/useStore';
import { isAppNodeType, type AppNode } from '../../../types';
import { exportChats, importChats, type AIChatSession } from '../chat/AIChatStore';
import { BACKUP_FORMAT as FORMAT, BACKUP_VERSION as VERSION, createGraphBackup, downloadPreparedBackup } from './backupExport';
export type { WorkspaceBackup } from './backupExport';

const NOT_A_BACKUP = 'That file is not a Chnk it backup. Nothing was changed.';
const DAMAGED = 'That backup is damaged or incomplete. Nothing was changed.';

/**
 * Export the live workspace and the local AI conversations. Conversations are
 * best effort: an unreadable chat database must never block saving the cards,
 * and when it happens the returned name says so instead of failing silently.
 */
export async function downloadBackup(): Promise<string> {
    const chats = await exportChats().catch(() => null);
    const name = downloadPreparedBackup(await createGraphBackup(useStore.getState(), chats ?? []));
    return chats ? name : `${name} (AI conversations could not be read and are not included)`;
}

function base64ToBytes(data: string): ArrayBuffer {
    const binary = atob(data);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes.buffer;
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const finite = (v: unknown) => typeof v === 'number' && Number.isFinite(v);

function validNode(n: unknown): n is AppNode {
    if (!isObject(n) || typeof n.id !== 'string' || !n.id || !isAppNodeType(n.type as string) || !isObject(n.data)) return false;
    return isObject(n.position) && finite(n.position.x) && finite(n.position.y);
}
const validEdge = (e: unknown): e is Edge =>
    isObject(e) && typeof e.id === 'string' && typeof e.source === 'string' && typeof e.target === 'string';
const validChat = (c: unknown): c is AIChatSession =>
    isObject(c) && typeof c.id === 'string' && !!c.id && Array.isArray(c.messages) && finite(c.updatedAt) && finite(c.createdAt);

/** A backup that has passed every check, with its files already decoded. */
export interface PreparedRestore {
    version: number;
    nodes: AppNode[];
    edges: Edge[];
    files: AssetRecord[];
    chats: AIChatSession[];
}

/**
 * Read and validate a whole backup without writing anything. Every card, link,
 * file and conversation is checked and every file decoded first, so a damaged
 * or foreign file is refused before the user is even asked to replace work.
 */
export async function readBackup(file: File): Promise<PreparedRestore> {
    let parsed: unknown;
    try { parsed = JSON.parse(await file.text()); }
    catch { throw new Error(NOT_A_BACKUP); }
    if (!isObject(parsed) || parsed.format !== FORMAT) throw new Error(NOT_A_BACKUP);
    const version = parsed.version;
    if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) throw new Error(DAMAGED);
    if (version > VERSION) throw new Error('That backup was made by a newer version of Chnk it. Update the app, then restore it. Nothing was changed.');

    const { nodes, edges } = parsed;
    if (!Array.isArray(nodes) || !Array.isArray(edges) || !nodes.every(validNode) || !edges.every(validEdge)) throw new Error(DAMAGED);
    if (new Set(nodes.map(n => n.id)).size !== nodes.length) throw new Error(DAMAGED);

    const rawAssets = parsed.assets === undefined ? [] : parsed.assets;
    if (!Array.isArray(rawAssets)) throw new Error(DAMAGED);
    const files: AssetRecord[] = [];
    for (const asset of rawAssets) {
        if (!isObject(asset) || typeof asset.id !== 'string' || typeof asset.data !== 'string') throw new Error(DAMAGED);
        let bytes: ArrayBuffer;
        try { bytes = base64ToBytes(asset.data); } catch { throw new Error(DAMAGED); }
        files.push({
            id: asset.id,
            name: typeof asset.name === 'string' && asset.name ? asset.name : 'Untitled',
            mime: typeof asset.mime === 'string' && asset.mime ? asset.mime : 'application/octet-stream',
            size: bytes.byteLength,
            // A restored file keeps its identity through its id; the next
            // upload of the same bytes simply stores a second copy.
            hash: `restored:${asset.id}`,
            createdAt: Date.now(),
            bytes,
        });
    }

    // Version 1 backups had no conversations; they restore exactly as before.
    const rawChats = parsed.chats === undefined ? [] : parsed.chats;
    if (!Array.isArray(rawChats) || !rawChats.every(validChat)) throw new Error(DAMAGED);

    return { version, nodes, edges, files, chats: rawChats };
}

export interface RestoreResult { nodes: number; edges: number; files: number; chats: number }

/**
 * Apply a validated backup. The canvas is replaced, not merged: cards carry
 * their original ids, so a merge would collide or silently duplicate. Files
 * are written before the graph, so no card points at a file not yet there.
 * Conversations merge by id and never overwrite unrelated chats.
 */
export async function applyRestore(prepared: PreparedRestore): Promise<RestoreResult> {
    for (const record of prepared.files) await putAssetRecord(record);
    const chats = await importChats(prepared.chats);
    useStore.getState().loadGraph(prepared.nodes, prepared.edges);
    if (chats) void useStore.getState().refreshAIChats();
    return { nodes: prepared.nodes.length, edges: prepared.edges.length, files: prepared.files.length, chats };
}

export type { AssetRecord };
