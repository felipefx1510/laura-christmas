import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const [repositoryOwner, repositoryName] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isGitHubUserSite =
  repositoryName?.toLowerCase() === `${repositoryOwner?.toLowerCase()}.github.io`;
const base =
  process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isGitHubUserSite
    ? `/${repositoryName}/`
    : '/';

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
});
