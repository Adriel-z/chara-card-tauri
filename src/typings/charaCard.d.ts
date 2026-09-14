declare module 'charaCard' {
	export interface CharaInfo {
		charaId: string
		relation: string
		age: number
		name: string
		sex: string
		birthday: string
		contact: string
		address: string
	}

	export interface CharaInput {
		age: number
		sex: string
		areaCode: string
		birthday: string
		number: number
		relation: string
		address: string
	}

	/** 角色设定卡绘制所需的全部文案 */
	export interface CharaImageInput {
		name: string
		race: string
		charaId: string
		sexText: string
		address: string
		office: string
		validityType: string
		startDate: string
		endDate: string
		/** 卡背的联络印记（表单里没有该项，按角色编号派生） */
		contact?: string
	}

	/** 卡片绘制结果 */
	export interface CardImageInfo {
		frontImage: string
		backImage: string
	}
}
