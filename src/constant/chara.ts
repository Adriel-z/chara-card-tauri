import type { EnumData } from 'baseModel'
import { SEX_DATA } from '.'

// 编号校验用的加权因子（沿用原本的加权模 11 算法，只是改成了“角色编号”的语义）
const WEIGHTEDFACTOR: Array<number> = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
// 校验码
const CHECKSUM: Array<string> = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']

/** 与主角的关系（年龄偏移与性别由 RelationStrategy 决定） */
const relationData: Array<EnumData> = [
	{ text: '本人', value: '0', code: '' },
	{ text: '搭档', value: '1', code: '' },
	{ text: '学徒', value: '2', code: '' },
	{ text: '见习生', value: '3', code: '' },
	{ text: '导师', value: '4', code: '' },
	{ text: '祭司', value: '5', code: '' },
	{ text: '贤者', value: '6', code: '' },
	{ text: '巫女', value: '7', code: '' },
	{ text: '后裔', value: '8', code: '' },
	{ text: '传人', value: '9', code: '' }
]

/** 企划期间类型 */
const validityTypeData: Array<EnumData> = [
	{ text: '短期（1 年）', value: '1', code: '' },
	{ text: '中期（3 年）', value: '2', code: '' },
	{ text: '长期（5 年）', value: '3', code: '' },
	{ text: '永久有效', value: '4', code: '' },
	{ text: '自定义', value: '5', code: '' }
]

function getRelationByValue(value: string): EnumData | null {
	const relation = relationData.filter((item) => item.value === value)
	return relation != null && relation.length > 0 ? relation[0] : null
}

function constainRelation(value: string): boolean {
	const relation = relationData.filter((item) => item.value === value)
	return relation != null && relation.length > 0
}

function getSexByValue(value: string): EnumData | null {
	const sex = SEX_DATA.filter((item) => item.value === value)
	return sex != null && sex.length > 0 ? sex[0] : null
}

function constainSex(value: string): boolean {
	const sex = SEX_DATA.filter((item) => item.value === value)
	return sex != null && sex.length > 0
}

export default {
	relationData,
	validityTypeData,
	WEIGHTEDFACTOR,
	CHECKSUM,
	getRelationByValue,
	getSexByValue,
	constainRelation,
	constainSex
}
