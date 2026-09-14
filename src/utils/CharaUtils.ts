import CharaConstant from '../constant/chara'
import type { CharaImageInput, CharaInfo, CharaInput } from 'charaCard'
import type { IsekaiInfo, IsekaiInput } from 'isekaiCard'
import { JSON_FACTION, JSON_ORIGIN, JSON_REGION } from './AssetsUtils'
import { FIRST_NAMES, LAST_NAMES, STREET_NAMES } from '@/constant'
import type { Origin, Region } from 'baseModel'

/**
 * 根据输入信息生成角色设定卡的数据
 * @param param 输入
 * @returns 角色资料
 */
export function generateCharaInfo(param: CharaInput): CharaInfo {
	// 先解析诞生日期：为空时按年龄倒推。
	// 必须用解析后的日期去生成编号，否则清空日期选择器后会生成出长度错误的编号，
	// 而且编号中的诞生日期段会与页面上显示的日期不一致。
	const birthday = param.birthday || getBirthday(param.age)
	const result: CharaInfo = {
		charaId: buildCharaId(param.areaCode, birthday, param.sex),
		relation: getRelation(param.relation),
		age: param.age,
		name: getName(),
		sex: getSex(param.sex),
		birthday,
		contact: getContact(),
		address: getResidence(param.areaCode)
	}

	return result
}

/**
 * 根据输入信息生成异世界来客证的数据
 * @param param 输入
 * @returns 来客资料
 */
export function generateIsekaiInfo(param: IsekaiInput): IsekaiInfo {
	const origin = param.origin || randomOrigin()
	const birthday = param.birthday || getBirthday(param.age)
	const result: IsekaiInfo = {
		cardNumber: buildIsekaiNumber(param.acceptAreaCode, origin.code3, birthday, param.sex),
		relation: getRelation(param.relation),
		age: param.age,
		firstName: randomFirstName(),
		lastName: randomLastName(),
		sex: getSex(param.sex),
		birthday,
		contact: getContact(),
		origin: origin
	}

	return result
}

/**
 * 根据值获取关系文本
 * @param relation 关系值
 * @returns 关系文本
 */
function getRelation(relation: string): string {
	if (CharaConstant.constainRelation(relation)) {
		const relationData = CharaConstant.getRelationByValue(relation)
		return relationData == null ? '' : relationData.text
	}
	return relation
}

/**
 * 根据值获取性别文本
 * @param sex 性别值
 * @returns 性别文本
 */
function getSex(sex: string): string {
	if (CharaConstant.constainSex(sex)) {
		const sexData = CharaConstant.getSexByValue(sex)
		return sexData == null ? '' : sexData.text
	}
	return ''
}

/**
 * 根据值获取「性别文本/代号」
 * @param sex 性别值
 * @returns 例：女/F
 */
function getSexWithCode(sex: string): string {
	if (CharaConstant.constainSex(sex)) {
		const sexData = CharaConstant.getSexByValue(sex)
		return sexData == null ? '' : sexData.text + '/' + sexData.code
	}
	return ''
}

/**
 *  根据角色编号获取性别
 * @param charaId 角色编号
 * @returns 性别编码
 */
export function getSexFromCharaId(charaId: string): string {
	// 3位顺序码
	const sexNum = charaId.substring(14, 17)
	return (parseInt(sexNum) % 2).toString()
}

/**
 *  根据角色编号获取「性别文本/代号」
 * @param charaId 角色编号
 * @returns 例：女/F
 */
export function getSexWithCodeFromCharaId(charaId: string): string {
	// 3位顺序码
	const sexNum = charaId.substring(14, 17)
	return getSexWithCode((parseInt(sexNum) % 2).toString())
}

/**
 * 根据角色编号获取年月日
 * @param charaId 角色编号
 * @returns 年月日数组
 */
export function getBirthdayArrayFromCharaId(charaId: string): Array<string> {
	if (!charaId || charaId.length < 14) {
		return ['', '', '']
	}
	const birthday = charaId.substring(6, 14)
	const arr: Array<string> = []
	arr.push(birthday.substring(0, 4))
	let month = birthday.substring(4, 6)
	if (month.startsWith('0')) {
		month = month.substring(1)
	}
	arr.push(month)
	let date = birthday.substring(6, 8)
	if (date.startsWith('0')) {
		date = date.substring(1)
	}
	arr.push(date)
	return arr
}

/**
 * 根据角色编号获取年月日
 * @param charaId 角色编号
 * @returns yyyy-mm-dd
 */
export function getBirthdayFromCharaId(charaId: string): string {
	if (!charaId || charaId.length < 14) {
		return ''
	}
	const birthday = charaId.substring(6, 14)
	return `${birthday.substring(0, 4)}-${birthday.substring(4, 6)}-${birthday.substring(6, 8)}`
}

/**
 * 根据年龄获取诞生日期 yyyy-MM-dd
 * @param age 年龄
 */
export function getBirthday(age: number): string {
	const now = new Date()
	const year = now.getFullYear()
	let month: string = (now.getMonth() + 1).toString()
	month = month.length < 2 ? '0' + month : month
	let date: string = now.getDate().toString()
	date = date.length < 2 ? '0' + date : date
	const newYear = year - age
	return `${newYear}-${month}-${date}`
}

/**
 * 根据诞生日期获取年龄
 * @param birthday 诞生日期 yyyy-MM-dd
 * @returns 年龄，入参非法时返回 0
 */
export function getAge(birthday: string): number {
	if (!birthday) {
		return 0
	}

	const array = birthday.split('-')
	const year = parseInt(array[0])
	const month = parseInt(array[1])
	const date = parseInt(array[2])
	if (!year || !month || !date) {
		return 0
	}

	const now = new Date()
	let age = now.getFullYear() - year
	// 今年的生日还没到，年龄要减 1
	// 原实现写成 `return 条件 ? age-- : age`，后缀自减返回的是自减前的值，等于永远不减。
	const birthdayNotComing = now.getMonth() + 1 < month || (now.getMonth() + 1 === month && now.getDate() < date)
	if (birthdayNotComing) {
		age--
	}

	return age < 0 ? 0 : age
}

/**
 * 角色编号的结构（共 18 位）：
 *
 *   6 位地区码  |  8 位诞生日期码  |  3 位顺序码  |  1 位校验码
 *
 * - 地区码：region.json 中的大陆/都市/街区编号
 * - 诞生日期码：yyyyMMdd
 * - 顺序码：同一地区同一天内的编号，奇数给男性、偶数给女性
 * - 校验码：加权求和后模 11 得到（加权因子与校验码表见 constant/chara.ts）
 *
 * @param areaCode 6 位地区码
 * @param birthday 诞生日期
 * @param sex 性别
 */
function buildCharaId(areaCode: string, birthday: string, sex: string) {
	const sequenceCode = getSequenceCode(sex)
	const prefix = getAreaCode(areaCode) + birthday.replace(/-/g, '') + sequenceCode
	// 前置 17 位必须为纯数字，否则加权因子会越界、校验位会算出 undefined
	if (!/^\d{17}$/.test(prefix)) {
		return ''
	}
	return prefix + getCheckSum(prefix)
}

/**
 * 异世界来客编号的结构（共 18 位）：
 *
 *   1 位固定标识(9)  |  2 位受理地码  |  3 位世界/国度码  |  8 位诞生日期码  |  3 位顺序码  |  1 位校验码
 *
 * 例：9 11 004 1042 07 19 001 7
 *
 * @param areaCode 受理地地区码
 * @param originCode3 世界/国度三位码（不足 3 位需左补零）
 * @param birthday 诞生日期
 * @param sex 性别
 * @returns 来客编号
 */
function buildIsekaiNumber(areaCode: string, originCode3: string | number, birthday: string, sex: string) {
	const acceptArea = String(areaCode || '')
		.substring(0, 2)
		.padStart(2, '0')
	// 世界/国度码是固定 3 位数字段，必须左补零（如 4 -> 004），
	// 否则前置位数不足 17 位，编号长度会变成 16/17 位。
	const originCode = String(originCode3 ?? '').padStart(3, '0')
	const sequenceCode = getSequenceCode(sex)
	const prefix = '9' + acceptArea + originCode + birthday.replace(/-/g, '') + sequenceCode
	if (!/^\d{17}$/.test(prefix)) {
		return ''
	}
	return prefix + getCheckSum(prefix)
}

/**
 * 计算 17 位本体码对应的校验码
 * @param prefix 17 位本体码
 */
function getCheckSum(prefix: string): string {
	let sum = 0
	for (let index = 0; index < prefix.length; index++) {
		sum += parseInt(prefix[index]) * CharaConstant.WEIGHTEDFACTOR[index]
	}
	return CharaConstant.CHECKSUM[sum % 11]
}

/**
 * 规范化 6 位地区码，非法时使用默认值（星见市月读区）
 * @param areaCode 地区码
 */
function getAreaCode(areaCode: string): string {
	const code = String(areaCode || '').trim()
	if (!/^\d{6}$/.test(code)) {
		return '110101'
	}
	return code
}

/**
 * 根据性别获取顺序码（3 位：奇数分配给男性，偶数分配给女性）
 * @param sex 性别
 */
function getSequenceCode(sex: string): string {
	const wantOdd = parseInt(sex) === 1
	let randomNum = Math.floor(Math.random() * 1000)
	if ((randomNum % 2 === 1) !== wantOdd) {
		// 注意边界：999 不能再加 1，否则会变成 4 位数（1000），
		// 使本体码变成 18 位、校验位算出 undefined。
		randomNum = randomNum >= 999 ? randomNum - 1 : randomNum + 1
	}
	return randomNum.toString().padStart(3, '0')
}

/**
 * 获取指定数量的0
 * @param count 数量
 * @returns 字符串0
 */
function getZeroStr(count: number): string {
	let zeroStr = ''
	for (let i = 0; i < count; i++) {
		zeroStr += '0'
	}
	return zeroStr
}

/**
 * 生成随机姓名
 * @returns 随机姓名
 */
function getName(): string {
	const firstName = randomFirstName()
	const lastName = randomLastName()
	const name = firstName + lastName
	return name
}

/**
 * 随机获取姓
 * @returns 姓
 */
function randomFirstName(): string {
	const mIndex = Math.floor(Math.random() * FIRST_NAMES.length)
	return FIRST_NAMES[mIndex]
}

/**
 * 随机获取名
 * @returns 名
 */
function randomLastName(): string {
	const sIndex = Math.floor(Math.random() * LAST_NAMES.length)
	return LAST_NAMES[sIndex]
}

/**
 * 生成随机联络编号（例：星语 4821-0937）
 * 现实手机号段在虚构世界观里很违和，这里改成“联络印记/星语编号”的形式
 */
function getContact(): string {
	let head = ''
	let tail = ''
	for (let i = 0; i < 4; i++) {
		head += Math.floor(Math.random() * 10)
		tail += Math.floor(Math.random() * 10)
	}
	return `星语 ${head}-${tail}`
}

/**
 * 生成定居地
 * @param areaCode 地区代码
 * @returns 定居地
 */
function getResidence(areaCode: string): string {
	const district = getRegionName(areaCode)
	const street = STREET_NAMES[Math.floor(Math.random() * STREET_NAMES.length)]
	const number = Math.floor(Math.random() * 90) + 1
	const place = district || getRegionName('110101')
	return `${place} · ${street} ${number}`
}

function getRegionCode(areaCode: string, upLevel: number): string {
	return areaCode.substring(0, upLevel * 2) + getZeroStr((3 - upLevel) * 2)
}

function getRegionName(code: string): string {
	return findRegionItem(JSON_REGION as Array<Region>, code)
}

function findRegionItem(regions: Array<Region> | undefined, code: string): string {
	for (const region of regions || []) {
		const name: string = findOneRegionItem(region, code)
		if (name) {
			return name
		}
	}
	return ''
}

function findOneRegionItem(region: Region | undefined, code: string): string {
	if (!region) {
		return ''
	}
	if (region.code === code) {
		return region.name
	}
	return findRegionItem(region.child, code)
}

/**
 * 随机世界/国度（用于异世界来客证）
 */
function randomOrigin(): Origin {
	const index = Math.floor(Math.random() * JSON_ORIGIN.length)
	return JSON_ORIGIN[index] as Origin
}

/**
 * 随机团体/势力（用于角色设定卡的“所属”）
 */
export function randomFaction(): string {
	const index = Math.floor(Math.random() * JSON_FACTION.length)
	return JSON_FACTION[index].name
}

/**
 * 角色设定卡绘制入口（供视图判断可用性）
 */
export type { CharaImageInput }
