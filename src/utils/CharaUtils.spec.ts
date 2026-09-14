import { describe, expect, it } from 'vitest'
import {
	generateCharaInfo,
	generateIsekaiInfo,
	getAge,
	getBirthday,
	getBirthdayFromCharaId,
	getSexFromCharaId,
	randomFaction
} from './CharaUtils'
import { JSON_FACTION, JSON_ORIGIN } from './AssetsUtils'
import type { Origin } from 'baseModel'
import type { CharaInfo, CharaInput } from 'charaCard'
import type { IsekaiInfo, IsekaiInput } from 'isekaiCard'

const WEIGHTED_FACTOR = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
const CHECKSUM = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']

/** 独立实现的校验位计算，用于交叉校验被测代码 */
function expectedCheckSum(prefix17: string): string {
	let sum = 0
	for (let i = 0; i < 17; i++) {
		sum += parseInt(prefix17[i]) * WEIGHTED_FACTOR[i]
	}
	return CHECKSUM[sum % 11]
}

function charaInput(overrides: Partial<CharaInput> = {}): CharaInput {
	return {
		age: 18,
		sex: '1',
		areaCode: '110101',
		birthday: '2008-06-15',
		number: 1,
		relation: '0',
		address: '',
		...overrides
	}
}

function isekaiInput(origin: Origin, overrides: Partial<IsekaiInput> = {}): IsekaiInput {
	return {
		age: 18,
		sex: '1',
		acceptAreaCode: '110101',
		birthday: '2008-06-15',
		number: 1,
		relation: '0',
		origin,
		...overrides
	}
}

describe('generateCharaInfo 角色资料', () => {
	it('批量生成的角色编号始终是 18 位且校验位正确', () => {
		for (let i = 0; i < 20000; i++) {
			const info = generateCharaInfo(charaInput({ sex: i % 2 === 0 ? '1' : '0' }))
			expect(info.charaId).toHaveLength(18)
			expect(info.charaId).toMatch(/^\d{17}[\dX]$/)
			expect(expectedCheckSum(info.charaId.substring(0, 17))).toBe(info.charaId[17])
		}
	})

	it('编号内的诞生日期与性别和展示字段一致', () => {
		for (const sex of ['1', '0']) {
			for (let i = 0; i < 200; i++) {
				const info = generateCharaInfo(charaInput({ sex, birthday: '2008-06-15' }))
				expect(getBirthdayFromCharaId(info.charaId)).toBe('2008-06-15')
				expect(getBirthdayFromCharaId(info.charaId)).toBe(info.birthday)
				expect(getSexFromCharaId(info.charaId)).toBe(sex)
			}
		}
	})

	it('性别与顺序码奇偶性一致（顺序码 999 边界不再溢出成 4 位）', () => {
		const realRandom = Math.random
		try {
			Math.random = () => 0.99999999
			for (const sex of ['1', '0']) {
				const info = generateCharaInfo(charaInput({ sex }))
				expect(info.charaId).toHaveLength(18)
				const sequenceCode = info.charaId.substring(14, 17)
				expect(sequenceCode).toHaveLength(3)
				expect(parseInt(sequenceCode) % 2).toBe(parseInt(sex))
			}
		} finally {
			Math.random = realRandom
		}
	})

	it('诞生日期为空时按年龄倒推，编号仍然合法且与展示一致', () => {
		for (const age of [1, 18, 30, 99]) {
			const info = generateCharaInfo(charaInput({ age, birthday: '' }))
			expect(info.charaId).toHaveLength(18)
			expect(info.birthday).toBe(getBirthday(age))
			expect(getBirthdayFromCharaId(info.charaId)).toBe(info.birthday)
		}
	})

	it('地区码非法时回退到默认地区码，不会生成非法编号', () => {
		for (const areaCode of ['', '1101', 'abc', '1101011']) {
			const info = generateCharaInfo(charaInput({ areaCode }))
			expect(info.charaId).toHaveLength(18)
			expect(info.charaId.startsWith('110101')).toBe(true)
		}
	})

	it('角色名、联络印记与定居地字段有效', () => {
		for (let i = 0; i < 2000; i++) {
			const info = generateCharaInfo(charaInput())
			expect(info.name).not.toContain('undefined')
			expect(info.name.length).toBeGreaterThanOrEqual(2)
			expect(info.contact).toMatch(/^星语 \d{4}-\d{4}$/)
			expect(info.address).toMatch(/·/)
		}
	})

	it('定居地来自虚构地区数据（不含现实地名）', () => {
		const infos = Array.from({ length: 50 }, () => generateCharaInfo(charaInput({ areaCode: '110101' })))
		expect(infos.every((info) => info.address.startsWith('月读区'))).toBe(true)
		expect(infos.some((info) => /省|市辖区|自治区/.test(info.address))).toBe(false)
	})

	it('关系字段：已知值转文本，未知值原样返回', () => {
		expect(generateCharaInfo(charaInput({ relation: '4' })).relation).toBe('导师')
		expect(generateCharaInfo(charaInput({ relation: '99' })).relation).toBe('99')
	})
})

describe('generateIsekaiInfo 异世界来客证', () => {
	it('任何世界/国度生成的来客编号都是 18 位且校验位正确', () => {
		const wrongLength: string[] = []
		for (const origin of JSON_ORIGIN as Origin[]) {
			const info: IsekaiInfo = generateIsekaiInfo(isekaiInput(origin))
			if (info.cardNumber.length !== 18) {
				wrongLength.push(`${origin.name}(${origin.code3}): ${info.cardNumber}`)
			}
			expect(info.cardNumber).toMatch(/^\d{17}[\dX]$/)
			expect(expectedCheckSum(info.cardNumber.substring(0, 17))).toBe(info.cardNumber[17])
		}
		expect(wrongLength).toEqual([])
	})

	it('世界/国度码左补零', () => {
		const origin = (JSON_ORIGIN as Origin[]).find((item) => item.code3 === 101) as Origin
		const info = generateIsekaiInfo(isekaiInput(origin))
		// 9 + 受理地(11) + 世界码(101) + 诞生日期(20080615) + 顺序码(3) + 校验位(1)
		expect(info.cardNumber.substring(0, 6)).toBe('911101')
	})

	it('未指定世界时随机取一个', () => {
		const info = generateIsekaiInfo(isekaiInput((JSON_ORIGIN as Origin[])[0], { origin: null }))
		expect(info.origin).toBeTruthy()
		expect(info.cardNumber).toHaveLength(18)
	})

	it('诞生日期为空时编号仍然合法', () => {
		const info = generateIsekaiInfo(isekaiInput((JSON_ORIGIN as Origin[])[0], { birthday: '' }))
		expect(info.cardNumber).toHaveLength(18)
		expect(getBirthdayFromCharaId(info.cardNumber)).toBe(info.birthday)
	})

	it('虚构世界观数据齐备', () => {
		expect((JSON_ORIGIN as Origin[]).length).toBeGreaterThanOrEqual(20)
		expect(JSON_FACTION.length).toBeGreaterThanOrEqual(20)
		expect(randomFaction()).toBeTruthy()
	})
})

describe('getAge', () => {
	it('今年生日未到时年龄减 1', () => {
		const now = new Date()
		const y = now.getFullYear()
		const m = now.getMonth() + 1
		const d = now.getDate()

		const tomorrow = new Date(now.getTime() + 24 * 3600 * 1000)
		const notYet = `${y - 30}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`
		expect(getAge(notYet)).toBe(29)

		const today = `${y - 30}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
		expect(getAge(today)).toBe(30)
	})

	it('非法入参返回 0，不抛异常', () => {
		expect(getAge('')).toBe(0)
		expect(getAge(null as unknown as string)).toBe(0)
		expect(getAge('abc')).toBe(0)
	})

	it('getBirthday 与 getAge 往返一致', () => {
		for (const age of [1, 18, 30, 99]) {
			expect(getAge(getBirthday(age))).toBe(age)
		}
	})
})

describe('编号解析', () => {
	it('解析正常编号', () => {
		expect(getBirthdayFromCharaId('110101200806153210')).toBe('2008-06-15')
		expect(getSexFromCharaId('110101200806150011')).toBe('1')
		expect(getSexFromCharaId('110101200806150021')).toBe('0')
	})

	it('长度不足时返回空串，不抛异常', () => {
		expect(getBirthdayFromCharaId('')).toBe('')
		expect(getBirthdayFromCharaId('110101')).toBe('')
	})
})

describe('CharaInfo 字段完整性', () => {
	it('生成的字段与类型声明一致', () => {
		const info: CharaInfo = generateCharaInfo(charaInput())
		expect(Object.keys(info).sort()).toEqual(
			['address', 'age', 'birthday', 'charaId', 'contact', 'name', 'relation', 'sex'].sort()
		)
	})
})
