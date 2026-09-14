declare module 'isekaiCard' {
	// 注意：这个 import 必须写在 declare module 内部。
	// 如果写在文件顶层，本文件就会变成“模块”，`declare module 'isekaiCard'` 会被当成
	// 模块增强而不是全局环境声明，导致所有 `from 'isekaiCard'` 报 TS2307 找不到模块。
	import type { Origin } from 'baseModel'

	export interface IsekaiInfo {
		cardNumber: string
		relation: string
		age: number
		firstName: string
		lastName: string
		sex: string
		birthday: string
		contact: string
		origin: Origin
	}

	export interface IsekaiInput {
		age: number
		sex: string
		// 受理地地区码
		acceptAreaCode: string
		birthday: string
		number: number
		relation: string
		origin?: Origin | null
	}

	export interface IsekaiImageInput {
		cardNumber: string
		firstName: string
		lastName: string
		originText: string
		birthday: string
		sexText: string
		validityType: string
		startDate: string
		endDate: string
	}
}
