/**
 * Runs the project's own wrangler through the current Node binary instead of
 * `npx`. On Windows npx is `npx.cmd`, which execFileSync can't launch without
 * a shell — and a shell would mangle the SQL passed as an argument.
 */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const WRANGLER = fileURLToPath(new URL('../../node_modules/wrangler/bin/wrangler.js', import.meta.url));

export const wrangler = (args, options = {}) =>
  execFileSync(process.execPath, [WRANGLER, ...args], { cwd: ROOT, ...options });
