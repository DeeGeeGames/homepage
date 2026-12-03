import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
	input: {
		index: resolve(import.meta.dirname, 'index.html'),
		'play-on-x': resolve(import.meta.dirname, 'play-on-x/index.html'),
	},
});
