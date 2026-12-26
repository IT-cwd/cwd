import { existsSync, renameSync } from "node:fs";
import { join } from "node:path";

// Called under the shared build lock. Move old output aside instead of
// recursively deleting files while the development server is reading them.
export function publish(stage, targets, root = ".") {
  const undo = [];
  function move(from, to) {
    renameSync(from, to);
    undo.push(() => renameSync(to, from));
  }
  try {
    for (const target of targets) {
      const output = join(root, target);
      if (existsSync(output)) move(output, join(stage, "previous-" + target));
      move(join(stage, target), output);
    }
  } catch (error) {
    const failures = [];
    for (const restore of undo.reverse()) {
      try {
        restore();
      } catch (cause) {
        failures.push(cause);
      }
    }
    if (failures.length)
      throw new AggregateError([error, ...failures], "Build rollback failed");
    throw error;
  }
}
