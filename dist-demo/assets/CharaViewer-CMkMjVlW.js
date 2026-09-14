var K = Object.defineProperty
var Q = (m, r, d) => (r in m ? K(m, r, { enumerable: !0, configurable: !0, writable: !0, value: d }) : (m[r] = d))
var I = (m, r, d) => Q(m, typeof r != 'symbol' ? r + '' : r, d)
import {
	d as X,
	r as S,
	a as Z,
	o as ee,
	c as A,
	b as c,
	e as o,
	w as n,
	F as D,
	u as ae,
	f as V,
	g as b,
	h as M,
	i as te,
	t as g,
	j as oe
} from './index-Mmy9IO75.js'
import { E as ne, a as le, b as re, c as se, u as de } from './index-Bnc4YFo2.js'
import { g as E, a as x, J as ie, C as ue, b as me, E as pe, c as ce } from './CharaUtils-DbHjYKmB.js'
import { E as be, a as he, b as fe, _ as _e } from './_plugin-vue_export-helper-BGiWm145.js'
import { E as Ce, a as ge } from './el-select-BmASrbQS.js'
import { E as xe, a as ye } from './message-GlIxd_XV.js'
const we = {
		1: { sex: 'swap', base: 0, direction: -1 },
		2: { sex: '1', base: 20, direction: -1 },
		3: { sex: '0', base: 20, direction: -1 },
		4: { sex: '1', base: 20, direction: 1 },
		5: { sex: '0', base: 20, direction: 1 },
		6: { sex: '1', base: 40, direction: 1 },
		7: { sex: '0', base: 40, direction: 1 },
		8: { sex: '1', base: 40, direction: -1 },
		9: { sex: '0', base: 40, direction: -1 }
	},
	U = 1
class B {
	constructor(r) {
		I(this, 'params')
		this.params = r
	}
	execute() {
		const r = we[this.params.relation]
		if (!r) return this.params
		const d = this.adaptAge(r)
		return {
			age: d,
			sex: this.adaptSex(r),
			areaCode: this.params.areaCode,
			birthday: E(d),
			number: 1,
			relation: this.params.relation,
			address: this.params.address
		}
	}
	adaptAge(r) {
		const d = Math.floor(Math.random() * 10),
			a = this.params.age + r.direction * (r.base + d)
		return a < U ? U : a
	}
	adaptSex(r) {
		return r.sex === '' ? this.params.sex : r.sex === 'swap' ? (parseInt(this.params.sex) === 1 ? '0' : '1') : r.sex
	}
}
const Ve = { class: 'left-form', ref: 'form' },
	Ee = { class: 'content' },
	ke = ['onClick'],
	ve = ['onClick'],
	Ie = ['onClick'],
	Se = ['onClick'],
	Ae = ['onClick'],
	De = X({
		__name: 'CharaViewer',
		setup(m) {
			const r = ae(),
				d = de(),
				a = S({ age: 18, sex: '1', areaCode: '110101', birthday: E(18), number: 5, relation: '0', address: '' }),
				N = ie,
				P = { value: 'code', label: 'name', children: 'child' },
				R = ue.relationData,
				p = S([]),
				y = Z([]),
				Y = (l) => {
					l != null && (a.birthday = E(l))
				},
				O = (l) => {
					const e = typeof l == 'string' ? l : ''
					;(a.birthday = e), e && (a.age = me(e))
				},
				$ = (l) => {
					const e = Array.isArray(l) ? l : []
					;(y.value = e), (a.areaCode = e.length > 0 ? e[e.length - 1] : '')
				},
				k = () => {
					if (((p.length = 0), a.relation === '0')) {
						let l = 0
						for (; l < a.number; ) p.push(x(a)), l++
					} else {
						const l = {
							age: a.age,
							sex: a.sex,
							areaCode: a.areaCode,
							birthday: a.birthday,
							number: a.number,
							relation: '0',
							address: ''
						}
						p.push(x(l))
						let e = 0
						for (; e < a.number; ) {
							const u = {
									age: a.age,
									sex: a.sex,
									areaCode: a.areaCode,
									birthday: a.birthday,
									number: a.number,
									relation: a.relation,
									address: ''
								},
								f = new B(u).execute()
							p.push(x(f)), e++
						}
					}
				},
				T = () => {
					w(['0', '1', '2', '3'])
				},
				F = () => {
					w(['0', '4', '5'])
				},
				G = () => {
					w(['0', '1', '4', '5', '2', '3', '8', '9'])
				},
				w = (l) => {
					p.length = 0
					const e = {
						age: a.age,
						sex: a.sex,
						areaCode: a.areaCode,
						birthday: a.birthday,
						number: a.number,
						relation: '0',
						address: ''
					}
					l.forEach((u) => {
						e.relation = u
						const f = new B(e).execute()
						p.push(x(f))
					})
				},
				L = (l, e, u, s) => {
					r.push({ name: 'CharaCard', query: { name: l, charaId: e, sexText: u, address: s } })
				},
				h = async (l) => {
					await d.toClipboard(l), xe('已复制')
				}
			return (
				ee(() => {
					k()
				}),
				(l, e) => {
					const u = le,
						s = he,
						f = pe,
						v = ye,
						W = ce,
						z = re,
						J = ge,
						j = Ce,
						_ = fe,
						q = be,
						i = se,
						H = ne
					return (
						V(),
						A(
							D,
							null,
							[
								c(
									'div',
									Ve,
									[
										o(
											q,
											{ inline: !0, size: 'default', 'label-width': '90px', 'label-position': 'left' },
											{
												default: n(() => [
													o(
														s,
														{ label: '年龄：' },
														{
															default: n(() => [
																o(
																	u,
																	{
																		modelValue: a.age,
																		'onUpdate:modelValue': e[0] || (e[0] = (t) => (a.age = t)),
																		onChange: Y,
																		min: 1,
																		max: 100,
																		placeholder: '年龄'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													o(
														s,
														{ label: '诞生日：' },
														{
															default: n(() => [
																o(
																	f,
																	{
																		modelValue: a.birthday,
																		'onUpdate:modelValue': e[1] || (e[1] = (t) => (a.birthday = t)),
																		onChange: O,
																		type: 'date',
																		placeholder: '诞生日',
																		format: 'YYYY-MM-DD',
																		'value-format': 'YYYY-MM-DD'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													o(
														s,
														{ label: '性别：' },
														{
															default: n(() => [
																o(
																	v,
																	{
																		modelValue: a.sex,
																		'onUpdate:modelValue': e[2] || (e[2] = (t) => (a.sex = t)),
																		label: '1'
																	},
																	{ default: n(() => e[8] || (e[8] = [b('男')])), _: 1 },
																	8,
																	['modelValue']
																),
																o(
																	v,
																	{
																		modelValue: a.sex,
																		'onUpdate:modelValue': e[3] || (e[3] = (t) => (a.sex = t)),
																		label: '0'
																	},
																	{ default: n(() => e[9] || (e[9] = [b('女')])), _: 1 },
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													o(
														s,
														{ label: '定居地：' },
														{
															default: n(() => [
																o(
																	W,
																	{
																		modelValue: a.areaCode,
																		'onUpdate:modelValue': e[4] || (e[4] = (t) => (a.areaCode = t)),
																		placeholder: '定居地代码'
																	},
																	null,
																	8,
																	['modelValue']
																),
																o(
																	z,
																	{
																		ref: 'areaCodeRef',
																		modelValue: y.value,
																		'onUpdate:modelValue': e[5] || (e[5] = (t) => (y.value = t)),
																		options: M(N),
																		props: P,
																		'show-all-levels': !0,
																		onChange: $,
																		placeholder: '选择大陆 / 都市 / 街区',
																		clearable: '',
																		filterable: ''
																	},
																	null,
																	8,
																	['modelValue', 'options']
																)
															]),
															_: 1
														}
													),
													o(
														s,
														{ label: '生成个数：' },
														{
															default: n(() => [
																o(
																	u,
																	{
																		modelValue: a.number,
																		'onUpdate:modelValue': e[6] || (e[6] = (t) => (a.number = t)),
																		min: 1,
																		max: 100,
																		placeholder: '生成个数'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													o(
														s,
														{ label: '关系：' },
														{
															default: n(() => [
																o(
																	j,
																	{
																		modelValue: a.relation,
																		'onUpdate:modelValue': e[7] || (e[7] = (t) => (a.relation = t)),
																		placeholder: '关系'
																	},
																	{
																		default: n(() => [
																			(V(!0),
																			A(
																				D,
																				null,
																				te(
																					M(R),
																					(t) => (
																						V(),
																						oe(J, { key: t.value, label: t.text, value: t.value }, null, 8, [
																							'label',
																							'value'
																						])
																					)
																				),
																				128
																			))
																		]),
																		_: 1
																	},
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													o(s, null, {
														default: n(() => [
															o(
																_,
																{ type: 'primary', onClick: k },
																{ default: n(() => e[10] || (e[10] = [b('生成')])), _: 1 }
															),
															o(
																_,
																{ type: 'primary', onClick: T },
																{ default: n(() => e[11] || (e[11] = [b('主角小队(4)')])), _: 1 }
															)
														]),
														_: 1
													}),
													o(s, null, {
														default: n(() => [
															o(
																_,
																{ type: 'primary', onClick: F },
																{ default: n(() => e[12] || (e[12] = [b('主角&长辈(3)')])), _: 1 }
															),
															o(
																_,
																{ type: 'primary', onClick: G },
																{ default: n(() => e[13] || (e[13] = [b('全世代(8人)')])), _: 1 }
															)
														]),
														_: 1
													})
												]),
												_: 1
											}
										)
									],
									512
								),
								c('div', Ee, [
									o(
										H,
										{ data: p, stripe: '', style: { width: '100%' } },
										{
											default: n(() => [
												o(i, { align: 'center', prop: 'relation', label: '关系', width: '60' }),
												o(
													i,
													{ align: 'center', prop: 'name', label: '角色名', width: '80' },
													{
														default: n((t) => [c('span', { onClick: (C) => h(t.row.name) }, g(t.row.name), 9, ke)]),
														_: 1
													}
												),
												o(
													i,
													{ align: 'center', prop: 'charaId', label: '角色编号', width: '180' },
													{
														default: n((t) => [
															c('span', { onClick: (C) => h(t.row.charaId) }, g(t.row.charaId), 9, ve)
														]),
														_: 1
													}
												),
												o(
													i,
													{ align: 'center', prop: 'contact', label: '联络印记', width: '120' },
													{
														default: n((t) => [
															c('span', { onClick: (C) => h(t.row.contact) }, g(t.row.contact), 9, Ie)
														]),
														_: 1
													}
												),
												o(i, { align: 'center', prop: 'sex', label: '性别', width: '60' }),
												o(
													i,
													{ align: 'center', prop: 'birthday', label: '诞生日', width: '120' },
													{
														default: n((t) => [
															c('span', { onClick: (C) => h(t.row.birthday) }, g(t.row.birthday), 9, Se)
														]),
														_: 1
													}
												),
												o(i, { align: 'center', prop: 'age', label: '年龄', width: '60' }),
												o(
													i,
													{ align: 'center', prop: 'address', label: '定居地' },
													{
														default: n((t) => [
															c('span', { onClick: (C) => h(t.row.address) }, g(t.row.address), 9, Ae)
														]),
														_: 1
													}
												),
												o(
													i,
													{ align: 'center', fixed: 'right', label: '操作', width: '140' },
													{
														default: n((t) => [
															o(
																_,
																{
																	type: 'primary',
																	link: '',
																	size: 'small',
																	onClick: (C) => L(t.row.name, t.row.charaId, t.row.sex, t.row.address)
																},
																{ default: n(() => e[14] || (e[14] = [b('生成卡片')])), _: 2 },
																1032,
																['onClick']
															)
														]),
														_: 1
													}
												)
											]),
											_: 1
										},
										8,
										['data']
									)
								])
							],
							64
						)
					)
				}
			)
		}
	}),
	Oe = _e(De, [['__scopeId', 'data-v-f442200d']])
export { Oe as default }
