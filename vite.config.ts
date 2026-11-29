import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { execSync } from 'node:child_process';

function git(cmd: string): string {
  try {
    return execSync(`git ${cmd}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
}

// Version = 1.0.<commit count> (<short sha>), computed at build time so it changes every commit.
function buildVersion(): string {
  if (git('rev-parse --is-shallow-repository') === 'true') git('fetch --unshallow --quiet');
  const count = git('rev-list --count HEAD');
  const sha =
    git('rev-parse --short=7 HEAD') ||
    (process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || '').slice(0, 7);
  if (!count) return sha ? `1.0.x (${sha})` : 'dev';
  return sha ? `1.0.${count} (${sha})` : `1.0.${count}`;
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __APP_VERSION__: JSON.stringify(buildVersion()) },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
