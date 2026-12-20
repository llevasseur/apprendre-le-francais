// Dormant until TanStack Source access arrives (ADR 0005); bring it up to date at switch-back.
import { defineWorkflow, pullRequest, push, setup } from '@tanstack-source/ci';

// The same gates a contributor runs before a commit. See docs/workflows/cicd.md.
export default defineWorkflow('pr', {
  on: [pullRequest({ branches: ['main'] }), push({ branches: ['main'] })],
}).job('check', {
  // The only host the job may reach. Add one here when a new step needs it.
  egress: ['registry.npmjs.org'],
  steps: [
    setup.pnpm(),
    // Reads the Node version from .nvmrc.
    setup.node(),
    { name: 'Install', run: 'pnpm install --frozen-lockfile' },
    { name: 'Lint and format', run: 'pnpm check' },
    { name: 'Generate the route tree', run: 'pnpm generate' },
    { name: 'Typecheck', run: 'pnpm typecheck' },
    { name: 'Build', run: 'pnpm build' },
  ],
});
