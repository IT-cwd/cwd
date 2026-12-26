import { DatabaseSync } from "node:sqlite";

// SQLite's file lock coordinates independent Node processes, including the
// dev watcher. The OS releases it on exit, even when a build is killed.
// No site data is stored here. Keep the lock file in place between runs.
export async function withBuildLock(task) {
  const lock = new DatabaseSync(".build-lock.sqlite");
  try {
    lock.exec("PRAGMA busy_timeout = 60000; BEGIN EXCLUSIVE");
    return await task();
  } finally {
    lock.close();
  }
}
