import { useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, Check, Download, LogOut, Trash2, Upload, User } from '../../../../shared/icons';
import { Button } from '../../../../shared/ui/controls/button/Button';
import { useStore } from '../../../../store/useStore';
import { applyRestore, downloadBackup, readBackup } from '../../../../services/storage/workspace/workspaceBackup';
import { authErrorMessage, isSupabaseConfigured, signOut, updateDisplayName } from '../../session';
import styles from './ProfilePage.module.css';
import { FolderSettings } from './FolderSettings';

/** "3 cards", "1 file"; empty for zero so lists can drop it. */
const count = (n: number, noun: string) => (n ? `${n} ${noun}${n === 1 ? '' : 's'}` : '');

/**
 * The account page: a name, a way out, and the backup file. Guests reach it
 * too — the backup matters most to someone with no account at all.
 *
 * The backup is here rather than buried in settings because in a local-first
 * app it is the single most consequential control on the page — the only thing
 * standing between a user and a lost laptop. It is also the honest answer to
 * "what does my account do with my work": nothing, yet. This page says so.
 */
export function ProfilePage() {
    const setView = useStore((s) => s.setView);
    const auth = useStore((s) => s.auth);
    const nodeCount = useStore((s) => s.nodes.length);

    const [name, setName] = useState(auth.displayName ?? '');
    const [savingName, setSavingName] = useState(false);
    const [busy, setBusy] = useState<null | 'backup' | 'restore'>(null);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    const say = (message: string) => { setError(null); setNotice(message); };
    // Account errors get friendly wording; backup and restore messages are
    // already written for people and must not be rewritten by keyword.
    const fail = (err: unknown, account = false) => {
        setNotice(null);
        setError(account ? authErrorMessage(err) : err instanceof Error ? err.message : String(err));
    };

    const saveName = async () => {
        setSavingName(true);
        try {
            await updateDisplayName(name);
            say('Name saved.');
        } catch (err) {
            fail(err, true);
        } finally {
            setSavingName(false);
        }
    };

    const backUp = async () => {
        setBusy('backup');
        try {
            const filename = await downloadBackup();
            say(`Saved ${filename}.`);
        } catch (err) {
            fail(err);
        } finally {
            setBusy(null);
        }
    };

    const restore = async (file: File) => {
        setBusy('restore');
        try {
            // Validate the whole file first: a foreign or damaged file is
            // refused before anyone is asked to replace their work.
            const prepared = await readBackup(file);
            /* A restore replaces what is on the canvas, so it asks first. The
               browser's own confirm is deliberate here: this is the one action on
               the page that can destroy work, and it should not be possible to
               style it into something that looks routine. */
            const contents = [count(prepared.nodes.length, 'card'), count(prepared.files.length, 'file'), count(prepared.chats.length, 'AI conversation')]
                .filter(Boolean).join(', ');
            const ok = window.confirm(
                `Restore “${file.name}” (${contents || 'empty'})?\n\nThis replaces the ${count(nodeCount, 'card') || '0 cards'} currently on your canvas. Save a backup first if you want to keep them. AI conversations are added to your history, not replaced.`,
            );
            if (!ok) return;
            const result = await applyRestore(prepared);
            say(`Restored ${[count(result.nodes, 'card') || '0 cards', count(result.files, 'file'), count(result.chats, 'AI conversation')].filter(Boolean).join(', ')}.`);
        } catch (err) {
            fail(err);
        } finally {
            setBusy(null);
        }
    };

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <button type="button" className={styles.back} onClick={() => setView(auth.isAuthenticated ? 'home' : 'canvas')}>
                    <ArrowLeft size={14} />
                    Back
                </button>
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>{auth.isAuthenticated ? 'Your account' : 'Your workspace'}</h1>

                {error && <p className={styles.error} role="alert"><AlertCircle size={15} /><span>{error}</span></p>}
                {notice && <p className={styles.notice} role="status"><Check size={15} /><span>{notice}</span></p>}

                {auth.isAuthenticated ? (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Signed in</h2>
                        <p className={styles.sectionText}>{auth.email}</p>

                        <label className={styles.field}>
                            <span>What we call you</span>
                            <span data-input-shell="" className={styles.inputWrap}>
                                <User size={14} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                    disabled={savingName}
                                />
                            </span>
                        </label>
                        <div className={styles.actions}>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => void saveName()}
                                loading={savingName}
                                disabled={savingName || name.trim() === (auth.displayName ?? '')}
                            >
                                Save name
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => void signOut().then(() => setView('marketing'))}
                                leadingIcon={<LogOut size={14} />}
                            >
                                Sign out
                            </Button>
                        </div>
                    </section>
                ) : (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Not signed in</h2>
                        <p className={styles.sectionText}>
                            You are working as a guest. Your canvas is saved in this browser.
                        </p>
                        <div className={styles.actions}>
                            <Button variant="primary" size="sm" onClick={() => setView('login')}>Sign in</Button>
                        </div>
                    </section>
                )}

                <FolderSettings />
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Your work</h2>
                    <p className={styles.sectionText}>
                        Saved work stays in this browser. Unsaved changes are not part of its recovery copy.
                        Connect a folder above to save them automatically on your computer.
                        Keep a backup on another device to protect against losing this computer.
                        {' '}This browser workspace is shared across its tabs and accounts. Signing in or out does not separate it or create a cloud backup.
                    </p>
                    <div className={styles.actions}>
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => void backUp()}
                            loading={busy === 'backup'}
                            disabled={busy !== null}
                            leadingIcon={<Download size={14} />}
                        >
                            Save a backup file
                        </Button>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => fileRef.current?.click()}
                            loading={busy === 'restore'}
                            disabled={busy !== null}
                            leadingIcon={<Upload size={14} />}
                        >
                            Restore from a backup
                        </Button>
                        <input
                            ref={fileRef}
                            type="file"
                            accept="application/json,.json"
                            className={styles.fileInput}
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                if (file) void restore(file);
                            }}
                        />
                    </div>
                    <p className={styles.footnote}>
                        The backup holds every card, every connection, every file you uploaded and your AI
                        conversations, in one file you keep. It does not include your sign-in or the folder
                        connection.
                    </p>
                </section>

                {isSupabaseConfigured && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>When something breaks</h2>
                        <p className={styles.sectionText}>
                            If the app crashes it sends us the error and which page you were on —
                            never what you wrote, and never the contents of a card. It is how a
                            beta finds the faults nobody gets round to reporting.
                        </p>
                    </section>
                )}

                {auth.isAuthenticated && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Delete your account</h2>
                        <p className={styles.sectionText}>
                            Accounts are deleted by hand during the beta — email us and it is done within a
                            day. Your cards are not affected: they are on this device, and deleting the
                            account does not touch them.
                        </p>
                        <div className={styles.actions}>
                            <Button
                                variant="ghost"
                                size="sm"
                                leadingIcon={<Trash2 size={14} />}
                                onClick={() => { window.location.href = 'mailto:hello@chnkit.com?subject=Delete%20my%20Chnk%20it%20account'; }}
                            >
                                Request deletion
                            </Button>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}
