import {
	d as J,
	a as h,
	r as k,
	o as P,
	c as S,
	b as i,
	e as t,
	w as o,
	F as z,
	u as j,
	f as H,
	t as r,
	g as f,
	h as K
} from './index-Mmy9IO75.js'
import { E as Q, a as W, b as X, c as Z, u as q } from './index-Bnc4YFo2.js'
import { g as E, J as ee, f as ae, h as le, b as te, E as oe, c as ne } from './CharaUtils-DbHjYKmB.js'
import { E as re, a as se, b as de, _ as ie } from './_plugin-vue_export-helper-BGiWm145.js'
import { E as ue, a as me } from './message-GlIxd_XV.js'
import { E as ce } from './el-autocomplete-BmekuxKd.js'
const pe = { class: 'left-form', ref: 'form' },
	be = { class: 'content' },
	fe = ['onClick'],
	_e = ['onClick'],
	ge = ['onClick'],
	we = ['onClick'],
	he = J({
		__name: 'IsekaiViewer',
		setup(Ce) {
			const v = j(),
				A = q(),
				_ = h(''),
				n = k({ age: 30, sex: '1', acceptAreaCode: '110101', birthday: E(30), number: 5, relation: '0', origin: null }),
				C = h(le),
				I = (l, e) => {
					const m = l ? C.value.filter(O(l)) : C.value
					e(m)
				},
				O = (l) => (e) =>
					e.name.indexOf(l) === 0 ||
					e.code3 === Number(l) ||
					e.abbr2.toLowerCase().indexOf(l.toLowerCase()) === 0 ||
					e.abbr3.toLowerCase().indexOf(l.toLowerCase()) === 0,
				D = (l) => {
					const e = l
					;(n.origin = e), (_.value = e.name + '/' + e.abbr3)
				},
				U = ee.filter((l) => l.type === 1),
				Y = { value: 'code', label: 'name', children: 'child' },
				g = k([]),
				w = h([]),
				B = (l) => {
					l != null && (n.birthday = E(l))
				},
				M = (l) => {
					const e = typeof l == 'string' ? l : ''
					;(n.birthday = e), e && (n.age = te(e))
				},
				T = (l) => {
					const e = Array.isArray(l) ? l : []
					;(w.value = e), (n.acceptAreaCode = e.length > 0 ? e[e.length - 1] : '')
				},
				V = () => {
					g.length = 0
					let l = 0
					for (; l < n.number; ) g.push(ae(n)), l++
				},
				F = (l, e, m, s, b, c) => {
					v.push({
						name: 'IsekaiCard',
						query: {
							firstName: l,
							lastName: e,
							cardNumber: m,
							sexText: s,
							birthday: b,
							originText: c ? c.name + '/' + c.abbr3 : ''
						}
					})
				},
				p = async (l) => {
					await A.toClipboard(l), ue('已复制')
				}
			return (
				P(() => {
					V()
				}),
				(l, e) => {
					const m = ce,
						s = se,
						b = W,
						c = oe,
						x = me,
						R = ne,
						$ = X,
						y = de,
						L = re,
						d = Z,
						G = Q
					return (
						H(),
						S(
							z,
							null,
							[
								i(
									'div',
									pe,
									[
										t(
											L,
											{
												inline: !0,
												size: 'default',
												'label-width': '90px',
												'label-position': 'left',
												'label-suffix': '：'
											},
											{
												default: o(() => [
													t(
														s,
														{ label: '来自世界' },
														{
															default: o(() => [
																t(
																	m,
																	{
																		modelValue: _.value,
																		'onUpdate:modelValue': e[0] || (e[0] = (a) => (_.value = a)),
																		'fetch-suggestions': I,
																		clearable: '',
																		placeholder: '来自世界',
																		onSelect: D
																	},
																	{
																		default: o(({ item: a }) => [
																			i('span', null, r(a.name) + '/' + r(a.abbr3) + '/' + r(a.code3), 1)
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
													t(
														s,
														{ label: '年龄' },
														{
															default: o(() => [
																t(
																	b,
																	{
																		modelValue: n.age,
																		'onUpdate:modelValue': e[1] || (e[1] = (a) => (n.age = a)),
																		onChange: B,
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
													t(
														s,
														{ label: '诞生日' },
														{
															default: o(() => [
																t(
																	c,
																	{
																		modelValue: n.birthday,
																		'onUpdate:modelValue': e[2] || (e[2] = (a) => (n.birthday = a)),
																		onChange: M,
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
													t(
														s,
														{ label: '性别' },
														{
															default: o(() => [
																t(
																	x,
																	{
																		modelValue: n.sex,
																		'onUpdate:modelValue': e[3] || (e[3] = (a) => (n.sex = a)),
																		label: '1'
																	},
																	{ default: o(() => e[8] || (e[8] = [f('男')])), _: 1 },
																	8,
																	['modelValue']
																),
																t(
																	x,
																	{
																		modelValue: n.sex,
																		'onUpdate:modelValue': e[4] || (e[4] = (a) => (n.sex = a)),
																		label: '0'
																	},
																	{ default: o(() => e[9] || (e[9] = [f('女')])), _: 1 },
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													t(
														s,
														{ label: '受理地' },
														{
															default: o(() => [
																t(
																	R,
																	{
																		modelValue: n.acceptAreaCode,
																		'onUpdate:modelValue': e[5] || (e[5] = (a) => (n.acceptAreaCode = a)),
																		placeholder: '受理地'
																	},
																	null,
																	8,
																	['modelValue']
																),
																t(
																	$,
																	{
																		ref: 'acceptAreaCodeRef',
																		modelValue: w.value,
																		'onUpdate:modelValue': e[6] || (e[6] = (a) => (w.value = a)),
																		options: K(U),
																		props: Y,
																		'show-all-levels': !0,
																		onChange: T,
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
													t(
														s,
														{ label: '生成个数' },
														{
															default: o(() => [
																t(
																	b,
																	{
																		modelValue: n.number,
																		'onUpdate:modelValue': e[7] || (e[7] = (a) => (n.number = a)),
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
													t(s, null, {
														default: o(() => [
															t(
																y,
																{ type: 'primary', onClick: V },
																{ default: o(() => e[10] || (e[10] = [f('生成')])), _: 1 }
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
								i('div', be, [
									t(
										G,
										{ data: g, stripe: '', style: { width: '100%' } },
										{
											default: o(() => [
												t(
													d,
													{ align: 'center', label: '名字', width: '80' },
													{
														default: o((a) => [
															i(
																'span',
																{ onClick: (u) => p(a.row.firstName + a.row.lastName) },
																r(a.row.firstName) + r(a.row.lastName),
																9,
																fe
															)
														]),
														_: 1
													}
												),
												t(
													d,
													{ align: 'center', prop: 'origin', label: '来自世界', width: '180' },
													{
														default: o((a) => {
															var u, N
															return [
																i(
																	'span',
																	null,
																	r((u = a.row.origin) == null ? void 0 : u.name) +
																		'/' +
																		r((N = a.row.origin) == null ? void 0 : N.abbr3),
																	1
																)
															]
														}),
														_: 1
													}
												),
												t(
													d,
													{ align: 'center', prop: 'cardNumber', label: '来客编号', width: '180' },
													{
														default: o((a) => [
															i('span', { onClick: (u) => p(a.row.cardNumber) }, r(a.row.cardNumber), 9, _e)
														]),
														_: 1
													}
												),
												t(
													d,
													{ align: 'center', prop: 'contact', label: '联络印记', width: '120' },
													{
														default: o((a) => [
															i('span', { onClick: (u) => p(a.row.contact) }, r(a.row.contact), 9, ge)
														]),
														_: 1
													}
												),
												t(d, { align: 'center', prop: 'sex', label: '性别', width: '60' }),
												t(
													d,
													{ align: 'center', prop: 'birthday', label: '诞生日', width: '120' },
													{
														default: o((a) => [
															i('span', { onClick: (u) => p(a.row.birthday) }, r(a.row.birthday), 9, we)
														]),
														_: 1
													}
												),
												t(d, { align: 'center', prop: 'age', label: '年龄', width: '60' }),
												t(
													d,
													{ align: 'center', fixed: 'right', label: '操作' },
													{
														default: o((a) => [
															t(
																y,
																{
																	type: 'primary',
																	link: '',
																	size: 'small',
																	onClick: (u) =>
																		F(
																			a.row.firstName,
																			a.row.lastName,
																			a.row.cardNumber,
																			a.row.sex,
																			a.row.birthday,
																			a.row.origin
																		)
																},
																{ default: o(() => e[11] || (e[11] = [f('生成卡片')])), _: 2 },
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
	ve = ie(he, [['__scopeId', 'data-v-36d3bb71']])
export { ve as default }
