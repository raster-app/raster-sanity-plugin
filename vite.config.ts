import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import dts from 'vite-plugin-dts'

export default defineConfig({
	plugins: [
		react(),
		dts({
			rollupTypes: true,
			insertTypesEntry: true,
			exclude: ['**/*.test.ts', '**/*.test.tsx'],
		}),
	],
	build: {
		lib: {
			entry: resolve(__dirname, 'src/index.tsx'),
			name: 'RasterSanityPlugin',
			fileName: () => 'index.js',
			formats: ['es'],
		},
		rollupOptions: {
			external: [
				'react',
				'react-dom',
				'react/jsx-runtime',
				'sanity',
				'styled-components',
				'@sanity/ui',
				'@sanity/icons',
				'@raster-app/react',
			],
			output: [
				{
					format: 'es',
					exports: 'named',
				},
			],
		},
		sourcemap: true,
		minify: false,
	},
})
