import {
	d as de,
	r as R,
	k as N,
	a as $,
	o as ce,
	n as z,
	c as X,
	b as U,
	e as i,
	w as m,
	l as me,
	F as P,
	f as V,
	t as w,
	i as ue,
	h as fe,
	g as G,
	j as pe
} from './index-Mmy9IO75.js'
import { E as ge, a as xe, b as be, _ as ve } from './_plugin-vue_export-helper-BGiWm145.js'
import { E as Te, a as ye } from './el-select-BmASrbQS.js'
import { r as j, C as Ne, J as _e, h as De, e as he, c as Se, E as Ie } from './CharaUtils-DbHjYKmB.js'
import { E as Ce } from './el-autocomplete-BmekuxKd.js'
import {
	u as Oe,
	a as Ee,
	b as $e,
	p as Ve,
	C as h,
	c as H,
	P as S,
	N as k,
	F as p,
	R as A,
	d as J,
	e as b,
	f as K,
	g as we,
	h as ke,
	i as I,
	B as W,
	I as Z
} from './index-BqblXMur.js'
const Ae = '/chara-card-tauri/assets/isekai-front-BraqsiEz.png',
	Fe = '/chara-card-tauri/assets/isekai-back-DSiyibO1.png',
	Ye = { class: 'left-form', ref: 'form' },
	Be = '来自世界',
	Le = '英文名',
	Me = '来客编号',
	Re = '受理地',
	ze = '英文名',
	Xe = de({
		__name: 'IsekaiCardViewer',
		props: {
			firstName: { type: String },
			lastName: { type: String },
			cardNumber: { type: String },
			sexText: { type: String },
			originText: { type: String },
			birthday: { type: String }
		},
		setup(Q) {
			const g = Q,
				F = () => {
					const l = new Date(),
						t = l.getFullYear(),
						a = l.getMonth() + 1,
						r = l.getDate()
					let c = a.toString()
					a < 10 && (c = '0' + a)
					let o = r.toString()
					return r < 10 && (o = '0' + r), `${t}-${c}-${o}`
				},
				_ = (l, t) => {
					const a = new Date(l),
						r = a.getFullYear(),
						c = a.getMonth() + 1,
						o = a.getDate(),
						x = r + t
					let s = c.toString()
					c < 10 && (s = '0' + c)
					let u = o.toString()
					return o < 10 && (u = '0' + o), `${x}-${s}-${u}`
				},
				d = {
					firstName: g.firstName || '',
					lastName: g.lastName || '',
					cardNumber: g.cardNumber || '',
					sexText: g.sexText || '',
					originText: g.originText || '',
					birthday: g.birthday || '',
					validityType: '2',
					startDate: F(),
					endDate: _(F(), 3)
				},
				e = R({
					firstName: d.firstName,
					lastName: d.lastName,
					cardNumber: d.cardNumber,
					sexText: d.sexText,
					originText: d.originText,
					birthday: d.birthday,
					validityType: d.validityType,
					startDate: d.startDate,
					endDate: d.endDate
				}),
				q = Ne.validityTypeData,
				v = R({ frontImage: Ae, backImage: Fe, userImage: Oe, userMaleImage: Ee, userFemaleImage: $e }),
				C = /-/g,
				Y = N(() =>
					e.validityType === '4'
						? e.startDate.replace(C, '.') + '-永久'
						: e.startDate.replace(C, '.') + '-' + e.endDate.replace(C, '.')
				),
				ee = N(() => e.firstName + e.lastName),
				O = N(() =>
					[e.firstName, e.lastName]
						.map((l) => Ve(l || '', { toneType: 'none' }).toUpperCase())
						.filter((l) => l.length > 0)
						.join(' ')
				),
				ae = N(() => {
					const l = (e.cardNumber || '').substring(1, 3)
					if (!l) return ''
					const t = _e.find((a) => a.code.substring(0, 2) === l)
					return t ? t.name : l
				}),
				te = N(() => {
					const l = (e.cardNumber || '').replace(/\D/g, '')
					return l.length < 8 ? '' : `星语 ${l.slice(0, 4)}-${l.slice(4, 8)}`
				}),
				T = $(g.originText || ''),
				y = $(null),
				B = $(De),
				le = (l, t) => {
					const a = l ? B.value.filter(ne(l)) : B.value
					t(a)
				},
				ne = (l) => (t) =>
					t.name.indexOf(l) === 0 ||
					t.code3 === Number(l) ||
					t.abbr2.toLowerCase().indexOf(l.toLowerCase()) === 0 ||
					t.abbr3.toLowerCase().indexOf(l.toLowerCase()) === 0,
				re = (l) => {
					const t = l
					;(y.value = t), (T.value = t.name + '/' + t.abbr3), (e.originText = T.value)
				},
				E = (l) => {
					l != null && l.length >= 17 && (e.sexText = j(l))
				},
				oe = (l) => {
					switch (l) {
						case '1':
							e.endDate = _(e.startDate, 1)
							break
						case '2':
							e.endDate = _(e.startDate, 3)
							break
						case '3':
							e.endDate = _(e.startDate, 5)
							break
						default:
							e.endDate = ''
							break
					}
				},
				D = (l, t, a, r, c, o) => {
					;(l.fillStyle = '#a8a2c8'),
						(l.font = `normal 300 ${c - 3}px ${p}`),
						l.fillText(t, Z.labelX, r),
						(l.fillStyle = '#f2f0fa'),
						(l.font = `normal 300 ${c}px ${p}`),
						l.fillText(a, o, r)
				},
				L = () => {
					!e.sexText && (e.cardNumber || '').length >= 17 && (e.sexText = j(e.cardNumber)),
						!e.originText && y.value && (e.originText = y.value.name + '/' + y.value.abbr3),
						z(() => {
							const l = new Image(30)
							e.sexText.indexOf('男') !== -1
								? (l.src = v.userMaleImage || '')
								: e.sexText.indexOf('女') !== -1
									? (l.src = v.userFemaleImage || '')
									: (l.src = v.userImage || '')
							const t = document.getElementById('cardFrontCanvas')
							;(t.width = h), (t.height = H)
							const a = t.getContext('2d')
							if (!a) return
							const r = new Image(h * 2)
							;(r.onload = () => {
								a.drawImage(r, 0, 0, t.width, t.height),
									a.drawImage(l, S.left, S.top, S.width, S.height),
									(a.fillStyle = '#f2f0fa'),
									(a.font = `normal 400 ${k.size}px ${p}`),
									a.fillText(ee.value, k.x, k.y),
									(a.fillStyle = '#a8a2c8'),
									(a.font = `normal 300 ${A.size}px ${J}`),
									a.fillText(O.value, A.x, A.y)
								const s = Z
								D(a, Be, e.originText, s.race.y, s.race.size, s.valueX),
									D(a, s.sex.label, e.sexText, s.sex.y, s.sex.size, s.valueX)
								const u = he(e.cardNumber)
								D(
									a,
									s.birth.label,
									`${u[0]}-${u[1].padStart(2, '0')}-${u[2].padStart(2, '0')}`,
									s.birth.y,
									s.birth.size,
									s.valueX
								),
									D(a, Le, O.value, s.org.y, s.org.size, s.valueX),
									(a.fillStyle = '#a8a2c8'),
									(a.font = `normal 300 ${b.labelSize}px ${p}`),
									a.fillText(Me, b.labelX, b.labelY),
									(a.fillStyle = '#f2f0fa'),
									(a.font = `normal 400 ${b.valueSize}px ${J}`),
									a.fillText(e.cardNumber, b.valueX, b.valueY)
								const f = [
									{ label: Re, value: ae.value },
									{ label: K[1].label, value: Y.value }
								]
								K.forEach((n, ie) => {
									const M = f[ie]
									;(a.fillStyle = '#a8a2c8'),
										(a.font = `normal 300 ${we}px ${p}`),
										a.fillText(M.label, n.left + 9, n.top + 14),
										(a.fillStyle = '#f2f0fa'),
										(a.font = `normal 300 ${ke}px ${p}`),
										a.fillText(M.value || '', n.left + 9, n.top + 40)
								}),
									(a.fillStyle = '#8b86a8'),
									(a.font = `normal 300 ${I.size}px ${p}`),
									(a.textAlign = 'center'),
									a.fillText(I.text, I.x, I.y),
									(a.textAlign = 'left')
							}),
								(r.src = v.frontImage || '')
							const c = document.getElementById('cardBackCanvas')
							;(c.width = h), (c.height = H)
							const o = c.getContext('2d')
							if (!o) return
							const x = new Image(h * 2)
							;(x.onload = () => {
								o.drawImage(x, 0, 0, c.width, c.height)
								const s = { org: O.value, life: Y.value, contact: te.value }
								;(o.textAlign = 'left'),
									Object.keys(W).forEach((u) => {
										const f = W[u],
											n = u === 'org' ? ze : f.label
										;(o.fillStyle = '#a8a2c8'),
											(o.font = `normal 300 ${f.labelSize}px ${p}`),
											o.fillText(n, f.labelX, f.labelY),
											(o.fillStyle = '#f2f0fa'),
											(o.font = `normal 300 ${f.size}px ${p}`),
											o.fillText(s[u] || '', f.valueX, f.valueY)
									})
							}),
								(x.src = v.backImage || '')
						})
				},
				se = () => {
					;(e.firstName = d.firstName),
						(e.lastName = d.lastName),
						(e.cardNumber = d.cardNumber),
						(e.originText = d.originText),
						(e.sexText = d.sexText),
						(e.birthday = d.birthday),
						(e.validityType = d.validityType),
						(e.startDate = d.startDate),
						(e.endDate = d.endDate),
						(T.value = d.originText),
						(y.value = null),
						E(e.cardNumber)
				}
			return (
				ce(() => {
					E(g.cardNumber || ''),
						z(() => {
							L()
						})
				}),
				(l, t) => {
					const a = Se,
						r = xe,
						c = Ce,
						o = Ie,
						x = ye,
						s = Te,
						u = be,
						f = ge
					return (
						V(),
						X(
							P,
							null,
							[
								U(
									'div',
									Ye,
									[
										i(
											f,
											{
												inline: !0,
												size: 'default',
												'label-width': '90px',
												'label-position': 'left',
												'label-suffix': ':'
											},
											{
												default: m(() => [
													i(
														r,
														{ label: '姓' },
														{
															default: m(() => [
																i(
																	a,
																	{
																		modelValue: e.firstName,
																		'onUpdate:modelValue': t[0] || (t[0] = (n) => (e.firstName = n)),
																		placeholder: '姓'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													i(
														r,
														{ label: '名' },
														{
															default: m(() => [
																i(
																	a,
																	{
																		modelValue: e.lastName,
																		'onUpdate:modelValue': t[1] || (t[1] = (n) => (e.lastName = n)),
																		placeholder: '名'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													i(
														r,
														{ label: '来自世界' },
														{
															default: m(() => [
																i(
																	c,
																	{
																		modelValue: T.value,
																		'onUpdate:modelValue': t[2] || (t[2] = (n) => (T.value = n)),
																		'fetch-suggestions': le,
																		clearable: '',
																		placeholder: '来自世界',
																		onSelect: re
																	},
																	{
																		default: m(({ item: n }) => [
																			U('span', null, w(n.name) + '/' + w(n.abbr3) + '/' + w(n.code3), 1)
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
													i(
														r,
														{ label: '来客编号' },
														{
															default: m(() => [
																i(
																	a,
																	{
																		modelValue: e.cardNumber,
																		'onUpdate:modelValue': t[3] || (t[3] = (n) => (e.cardNumber = n)),
																		placeholder: '来客编号',
																		onChange: E
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													i(
														r,
														{ label: '性别' },
														{
															default: m(() => [
																i(
																	a,
																	{
																		modelValue: e.sexText,
																		'onUpdate:modelValue': t[4] || (t[4] = (n) => (e.sexText = n)),
																		placeholder: '性别'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													i(
														r,
														{ label: '企划起期' },
														{
															default: m(() => [
																i(
																	o,
																	{
																		modelValue: e.startDate,
																		'onUpdate:modelValue': t[5] || (t[5] = (n) => (e.startDate = n)),
																		type: 'date',
																		placeholder: '企划起期',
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
													i(
														r,
														{ label: '企划期间' },
														{
															default: m(() => [
																i(
																	s,
																	{
																		modelValue: e.validityType,
																		'onUpdate:modelValue': t[6] || (t[6] = (n) => (e.validityType = n)),
																		placeholder: '企划期间',
																		onChange: oe
																	},
																	{
																		default: m(() => [
																			(V(!0),
																			X(
																				P,
																				null,
																				ue(
																					fe(q),
																					(n) => (
																						V(),
																						pe(x, { key: n.value, label: n.text, value: n.value }, null, 8, [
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
													i(
														r,
														{ label: '企划止期' },
														{
															default: m(() => [
																i(
																	o,
																	{
																		modelValue: e.endDate,
																		'onUpdate:modelValue': t[7] || (t[7] = (n) => (e.endDate = n)),
																		type: 'date',
																		placeholder: '企划止期',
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
													i(r, null, {
														default: m(() => [
															i(
																u,
																{ type: 'primary', onClick: L },
																{ default: m(() => t[8] || (t[8] = [G('生成')])), _: 1 }
															),
															i(
																u,
																{ type: 'primary', onClick: se },
																{ default: m(() => t[9] || (t[9] = [G('初始化')])), _: 1 }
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
								t[10] ||
									(t[10] = me(
										'<div class="content" data-v-0a7f1cac><div class="image" data-v-0a7f1cac><p class="image__title" data-v-0a7f1cac>卡面</p><canvas class="image__canvas" id="cardFrontCanvas" data-v-0a7f1cac></canvas></div><div class="image" data-v-0a7f1cac><p class="image__title" data-v-0a7f1cac>卡背</p><canvas class="image__canvas" id="cardBackCanvas" data-v-0a7f1cac></canvas></div></div>',
										1
									))
							],
							64
						)
					)
				}
			)
		}
	}),
	Ke = ve(Xe, [['__scopeId', 'data-v-0a7f1cac']])
export { Ke as default }
