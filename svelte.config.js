import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		adapter: adapter(),
		// Check every 5 min for a new deployment, so that navigation can fall back
		// to a full page load instead of requesting JS chunks that no longer exist.
		version: {
			pollInterval: 5 * 60 * 1000
		},
		alias: {
			"@/*": "./lib/*",
			"$types/*": "src/types/*"
		  }
	}
};

export default config;
