import { getBirthday } from '../../utils/CharaUtils'
import type { CharaInput } from 'charaCard'

/**
 * 关系规则：决定与主角的性别关系与年龄偏移。
 *
 * - `sex`：'' 表示跟随主角，'swap' 表示取反（搭档）
 * - `base`：基础年龄差（年）
 * - `direction`：-1 更年轻、1 更年长
 * - 实际年龄 = 主角年龄 + direction × (base + 随机 0~9)，且不小于 1 岁
 */
interface RelationRule {
	sex: '' | '0' | '1' | 'swap'
	base: number
	direction: -1 | 1
}

const RELATION_RULES: Record<string, RelationRule> = {
	// 搭档：异性、同龄
	'1': { sex: 'swap', base: 0, direction: -1 },
	// 学徒 / 见习生：年轻 20 岁上下
	'2': { sex: '1', base: 20, direction: -1 },
	'3': { sex: '0', base: 20, direction: -1 },
	// 导师 / 祭司：年长 20 岁上下
	'4': { sex: '1', base: 20, direction: 1 },
	'5': { sex: '0', base: 20, direction: 1 },
	// 贤者 / 巫女：年长 40 岁上下
	'6': { sex: '1', base: 40, direction: 1 },
	'7': { sex: '0', base: 40, direction: 1 },
	// 后裔 / 传人：年轻 40 岁上下
	'8': { sex: '1', base: 40, direction: -1 },
	'9': { sex: '0', base: 40, direction: -1 }
}

/** 年龄下限：生成的其它角色至少 1 岁 */
const MIN_AGE = 1

/**
 * 根据关系生成同企划角色的资料。
 *
 * 原来的实现是 10 个几乎一模一样的策略类（每类都把同一个 newParams 拼一遍），
 * 这里收敛成一张规则表，行为保持一致。
 */
export class RelationContext {
	private params: CharaInput

	constructor(params: CharaInput) {
		this.params = params
	}

	/** 执行：返回调整过年龄与性别的资料；关系为“本人”或未知时原样返回 */
	public execute(): CharaInput {
		const rule = RELATION_RULES[this.params.relation]
		if (!rule) {
			return this.params
		}

		const age = this.adaptAge(rule)
		return {
			age: age,
			sex: this.adaptSex(rule),
			areaCode: this.params.areaCode,
			birthday: getBirthday(age),
			number: 1,
			relation: this.params.relation,
			address: this.params.address
		}
	}

	private adaptAge(rule: RelationRule): number {
		const ageRange = Math.floor(Math.random() * 10)
		const age = this.params.age + rule.direction * (rule.base + ageRange)
		return age < MIN_AGE ? MIN_AGE : age
	}

	private adaptSex(rule: RelationRule): string {
		if (rule.sex === '') {
			return this.params.sex
		}
		if (rule.sex === 'swap') {
			// 搭档取相反性别
			return parseInt(this.params.sex) === 1 ? '0' : '1'
		}
		return rule.sex
	}
}
