declare module 'baseModel' {
	export interface EnumData {
		text: string
		value: string
		code: string
	}

	/** 异世界 / 国度（异世界来客证的“来自”） */
	export interface Origin {
		name: string
		roman: string
		abbr2: string
		abbr3: string
		code3: number
	}

	/** 大陆 / 都市 / 街区三级结构 */
	export interface Region {
		code: string
		name: string
		fullName?: string
		parentCode?: string
		type?: number
		child?: Array<Region>
	}

	/** 团体 / 势力（角色设定卡的“所属”） */
	export interface Faction {
		name: string
		type: string
	}
}
