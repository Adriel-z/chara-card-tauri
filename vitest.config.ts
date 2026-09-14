import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { configDefaults, defineConfig } from 'vitest/config'

// 注意：这里不能使用 vite.config.ts 里的 mergeConfig 方式。
// vite.config.ts 导出的是函数式配置（defineConfig(async ({ mode }) => ...)），
// 而 Vite 的 mergeConfig 不支持合并函数式配置，会直接抛
// "Cannot merge config in form of callback" 导致 vitest 无法启动。
// 因此这里独立声明测试所需的插件与别名。
export default defineConfig({
	plugins: [vue(), vueJsx()],
	resolve: {
		alias: {
			'@tauri-apps/api': fileURLToPath(new URL('./node_modules/@tauri-apps/api', import.meta.url)),
			'@': fileURLToPath(new URL('./src', import.meta.url))
		}
	},
	test: {
		environment: 'jsdom',
		exclude: [...configDefaults.exclude, 'e2e/*'],
		root: fileURLToPath(new URL('./', import.meta.url))
	}
})
