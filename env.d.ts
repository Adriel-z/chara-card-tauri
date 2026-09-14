/// <reference types="vite/client" />
interface ImportMetaEnv {
	readonly VITE_APP_TITLE: string
	readonly VITE_APP_GOOGLE_ANALYTICS_SCRIPT: string
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}

// 注意：这里不要再声明 `declare module '*.vue'`。
// vue-tsc 自身就能解析单文件组件并推导 props/emits 类型；
// 加上这个通配声明会把所有 .vue 组件退化成 `any`，使模板与 props 失去类型检查。
