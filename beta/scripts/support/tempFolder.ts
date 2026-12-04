import { mkdir, mkdtemp, readFile, readdir, rename, stat, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Test adapter: File System Access API semantics on a real temporary folder.
 * Writes go to a temp file and are renamed into place on close, like the
 * browser's swap file, so a failed write never leaves a half-written target.
 * Headed E2E separately exercises native browser streams and permissions.
 */

/** Serialises `navigator.locks.request` the way one origin-wide lock does. */
export function installSerialLocks() {
    let order: Promise<unknown> = Promise.resolve();
    Object.defineProperty(navigator, 'locks', {
        configurable: true,
        value: {
            request: (_name: string, fn: () => Promise<unknown>) => {
                const next = order.then(fn);
                order = next.then(() => undefined, () => undefined);
                return next;
            },
        },
    });
}

export interface FolderProbe {
    handle: FileSystemDirectoryHandle;
    /** Completed file writes (closes) since creation. */
    writes: () => number;
    /** The next write whose file name matches fails on close. */
    failNextWrite: (match: (name: string) => boolean) => void;
}

export function folderHandle(dir: string, probe = { writes: 0, fail: null as null | ((name: string) => boolean) }): FolderProbe {
    const handle = {
        name: path.basename(dir),
        kind: 'directory',
        getDirectoryHandle: async (name: string, options?: { create?: boolean }) => {
            const target = path.join(dir, name);
            if (options?.create) await mkdir(target, { recursive: true });
            else {
                const info = await stat(target).catch(() => null);
                if (!info?.isDirectory()) throw new DOMException('Missing', 'NotFoundError');
            }
            return folderHandle(target, probe).handle;
        },
        getFileHandle: async (name: string, options?: { create?: boolean }) => {
            const target = path.join(dir, name);
            if (!options?.create && !(await stat(target).catch(() => null))) throw new DOMException('Missing', 'NotFoundError');
            return {
                getFile: async () => {
                    try {
                        const bytes = await readFile(target);
                        return { text: async () => bytes.toString(), size: bytes.length };
                    } catch (e) {
                        if ((e as { code?: string }).code === 'ENOENT') throw new DOMException('Missing', 'NotFoundError');
                        throw e;
                    }
                },
                createWritable: async () => {
                    let value = '';
                    const temp = `${target}.test-tmp`;
                    return {
                        write: async (data: string) => { value = data; },
                        close: async () => {
                            if (probe.fail?.(name)) { probe.fail = null; throw new DOMException('Injected write failure', 'InvalidStateError'); }
                            await writeFile(temp, value);
                            await rename(temp, target);
                            probe.writes++;
                        },
                        abort: async () => { await unlink(temp).catch(() => undefined); },
                    };
                },
            };
        },
        removeEntry: async (name: string) => unlink(path.join(dir, name)),
    } as unknown as FileSystemDirectoryHandle;
    return { handle, writes: () => probe.writes, failNextWrite: match => { probe.fail = match; } };
}

export async function tempFolder(parent: string, prefix: string) {
    await mkdir(parent, { recursive: true });
    return mkdtemp(path.join(parent, prefix));
}

/** name → bytes of every file under `dir`, recursively, for exact before/after comparison. */
export async function snapshot(dir: string): Promise<Record<string, string>> {
    const out: Record<string, string> = {};
    const walk = async (current: string) => {
        for (const entry of await readdir(current, { withFileTypes: true }).catch(() => [])) {
            const full = path.join(current, entry.name);
            if (entry.isDirectory()) { out[`${path.relative(dir, full)}/`] = 'dir'; await walk(full); }
            else out[path.relative(dir, full)] = (await readFile(full)).toString('base64');
        }
    };
    await walk(dir);
    return out;
}
