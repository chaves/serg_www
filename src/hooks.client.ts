import type { HandleClientError } from '@sveltejs/kit';

/** Messages browsers use when a dynamic import fails (Chrome, Firefox, Safari). */
const CHUNK_LOAD_ERROR =
	/Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i;

const RELOAD_KEY = 'chunk-reload-at';
const RELOAD_COOLDOWN_MS = 10_000;

/**
 * Safety net for version skew: if a JS chunk from an older deployment can no
 * longer be loaded, reload the page once to get the current version. The
 * cooldown prevents a reload loop if the error persists after reloading.
 */
export const handleError: HandleClientError = ({ error }) => {
	const message = error instanceof Error ? error.message : String(error);

	if (CHUNK_LOAD_ERROR.test(message)) {
		const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
		if (Date.now() - last > RELOAD_COOLDOWN_MS) {
			sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
			location.reload();
		}
	}

	return { message: 'Internal Error' };
};
