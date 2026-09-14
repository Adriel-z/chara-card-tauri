import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'

export default [
	// 全局忽略（必须单独一个对象，不能和 files 混在同一个配置对象里）
	{
		ignores: [
			'.prettierrc.cjs',
			'postcss.config.cjs',
			'auto-imports.d.ts',
			'components.d.ts',
			'src-tauri/',
			'dist/',
			'dist-page/',
			'public/',
			'coverage/'
		]
	},
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	...pluginVue.configs['flat/essential'],
	{
		files: [
			'*/*.cjs',
			'*/*.mjs',
			'*/*.ts',
			'*/*.cts',
			'*/*.mts',
			'scripts/**/*.ts',
			'src/**/*.js',
			'src/**/*.jsx',
			'src/**/*.ts',
			'src/**/*.tsx',
			'src/**/*.vue'
		],
		languageOptions: {
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			'vue/multi-word-component-names': 'off',
			// 关闭校验ts不使用的变量
			'@typescript-eslint/no-unused-vars': 'off'
		}
	},
	{
		// .vue 单文件组件：外层交给 vue-eslint-parser，<script lang="ts"> 内部必须再交给 TS 解析器，
		// 否则会报 "Parsing error: Unexpected token" 导致整个 lint 失败。
		files: ['**/*.vue'],
		languageOptions: {
			parserOptions: {
				parser: tseslint.parser,
				extraFileExtensions: ['.vue'],
				ecmaVersion: 'latest',
				sourceType: 'module'
			}
		}
	}
]
