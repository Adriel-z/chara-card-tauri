import {
	d as G,
	r as Y,
	k as F,
	o as J,
	n as O,
	c as M,
	b as q,
	e as d,
	w as u,
	l as Q,
	F as B,
	f as V,
	i as ee,
	h as ae,
	g as z,
	j as te
} from './index-Mmy9IO75.js'
import { E as le, a as ne, b as oe, _ as re } from './_plugin-vue_export-helper-BGiWm145.js'
import { E as se, a as de } from './el-select-BmASrbQS.js'
import { d as ie, C as N, e as ce, c as fe, E as me } from './CharaUtils-DbHjYKmB.js'
import {
	u as ue,
	a as pe,
	b as ge,
	C as D,
	c as A,
	P as I,
	N as $,
	F as p,
	R as C,
	d as X,
	e as g,
	f as xe,
	g as ye,
	h as he,
	i as b,
	B as R,
	p as Te,
	I as U
} from './index-BqblXMur.js'
const ve = '/chara-card-tauri/assets/chara-front-Db3HzPEP.png',
	De = '/chara-card-tauri/assets/chara-back-DTrklJH0.png',
	Ie = { class: 'left-form', ref: 'form' },
	be = G({
		__name: 'CharaCardViewer',
		props: { name: { type: String }, charaId: { type: String }, sexText: { type: String }, address: { type: String } },
		setup(P) {
			const x = P,
				w = () => {
					const o = new Date(),
						t = o.getFullYear(),
						e = o.getMonth() + 1,
						r = o.getDate()
					let i = e.toString()
					e < 10 && (i = '0' + e)
					let s = r.toString()
					return r < 10 && (s = '0' + r), `${t}-${i}-${s}`
				},
				T = (o, t) => {
					const e = new Date(o),
						r = e.getFullYear(),
						i = e.getMonth() + 1,
						s = e.getDate(),
						m = r + t
					let l = i.toString()
					i < 10 && (l = '0' + i)
					let f = s.toString()
					return s < 10 && (f = '0' + s), `${m}-${l}-${f}`
				},
				c = {
					name: x.name || '',
					race: '人类',
					charaId: x.charaId || '',
					sexText: x.sexText || '',
					address: x.address || '',
					office: '星见学园 美术部',
					validityType: '2',
					startDate: w(),
					endDate: T(w(), 3)
				},
				a = Y({
					name: c.name,
					race: c.race,
					charaId: c.charaId,
					sexText: c.sexText,
					address: c.address,
					office: c.office,
					validityType: c.validityType,
					startDate: c.startDate,
					endDate: c.endDate
				}),
				H = N.validityTypeData,
				y = Y({ frontImage: ve, backImage: De, userImage: ue, userMaleImage: pe, userFemaleImage: ge }),
				_ = /\-/g,
				E = F(() =>
					a.validityType === '4'
						? a.startDate.replace(_, '.') + '-永久'
						: a.startDate.replace(_, '.') + '-' + a.endDate.replace(_, '.')
				),
				S = (o) => {
					var t
					if (o != null && o.length === 18) {
						const e = ie(o)
						a.sexText = (t = N.getSexByValue(e)) == null ? void 0 : t.text
					}
				},
				L = (o) => {
					switch (o) {
						case '1':
							a.endDate = T(a.startDate, 1)
							break
						case '2':
							a.endDate = T(a.startDate, 3)
							break
						case '3':
							a.endDate = T(a.startDate, 5)
							break
						default:
							a.endDate = ''
							break
					}
				},
				v = (o, t, e, r, i, s) => {
					;(o.fillStyle = '#a8a2c8'),
						(o.font = `normal 300 ${i - 3}px ${p}`),
						o.fillText(t, U.labelX, r),
						(o.fillStyle = '#f2f0fa'),
						(o.font = `normal 300 ${i}px ${p}`),
						o.fillText(e, s, r)
				},
				W = (o, t, e, r, i, s) => {
					let m = '',
						l = 0
					for (let f = 0; f < t.length; f++) {
						const n = m + t[f]
						o.measureText(n).width > i && m.length > 0 ? (o.fillText(m, e, r + l * s), (m = t[f]), l++) : (m = n)
					}
					m.length > 0 && o.fillText(m, e, r + l * s)
				},
				k = () => {
					if (!a.contact) {
						const o = (a.charaId || '110101199506153216').replace(/\D/g, '')
						a.contact = `星语 ${o.slice(0, 4)}-${o.slice(4, 8)}`
					}
					O(() => {
						const o = new Image(30)
						a.sexText === '男'
							? (o.src = y.userMaleImage || '')
							: a.sexText === '女'
								? (o.src = y.userFemaleImage || '')
								: (o.src = y.userImage || '')
						const t = document.getElementById('cardFrontCanvas')
						;(t.width = D), (t.height = A)
						const e = t.getContext('2d')
						if (!e) return
						const r = new Image(D * 2)
						;(r.onload = () => {
							e.drawImage(r, 0, 0, t.width, t.height),
								e.drawImage(o, I.left, I.top, I.width, I.height),
								(e.fillStyle = '#f2f0fa'),
								(e.font = `normal 400 ${$.size}px ${p}`),
								e.fillText(a.name, $.x, $.y),
								(e.fillStyle = '#a8a2c8'),
								(e.font = `normal 300 ${C.size}px ${X}`),
								e.fillText(j.value, C.x, C.y)
							const l = U
							v(e, l.race.label, a.race, l.race.y, l.race.size, l.valueX),
								v(e, l.sex.label, a.sexText, l.sex.y, l.sex.size, l.valueX)
							const f = ce(a.charaId)
							v(
								e,
								l.birth.label,
								`${f[0]}-${f[1].padStart(2, '0')}-${f[2].padStart(2, '0')}`,
								l.birth.y,
								l.birth.size,
								l.valueX
							),
								v(e, l.org.label, a.office, l.org.y, l.org.size, l.valueX),
								(e.fillStyle = '#a8a2c8'),
								(e.font = `normal 300 ${l.addr.size - 3}px ${p}`),
								e.fillText(l.addr.label, l.labelX, l.addr.y),
								(e.fillStyle = '#f2f0fa'),
								(e.font = `normal 300 ${l.addr.size}px ${p}`),
								W(e, a.address, l.valueX, l.addr.y, l.addr.wrapWidth, l.addr.lineHeight),
								(e.fillStyle = '#a8a2c8'),
								(e.font = `normal 300 ${g.labelSize}px ${p}`),
								e.fillText(g.label, g.labelX, g.labelY),
								(e.fillStyle = '#f2f0fa'),
								(e.font = `normal 400 ${g.valueSize}px ${X}`),
								e.fillText(a.charaId, g.valueX, g.valueY)
							const n = [a.office, E.value]
							xe.forEach((h, Z) => {
								;(e.fillStyle = '#a8a2c8'),
									(e.font = `normal 300 ${ye}px ${p}`),
									e.fillText(h.label, h.left + 9, h.top + 14),
									(e.fillStyle = '#f2f0fa'),
									(e.font = `normal 300 ${he}px ${p}`),
									e.fillText(n[Z] || '', h.left + 9, h.top + 40)
							}),
								(e.fillStyle = '#8b86a8'),
								(e.font = `normal 300 ${b.size}px ${p}`),
								(e.textAlign = 'center'),
								e.fillText(b.text, b.x, b.y),
								(e.textAlign = 'left')
						}),
							(r.src = y.frontImage || '')
						const i = document.getElementById('cardBackCanvas')
						;(i.width = D), (i.height = A)
						const s = i.getContext('2d')
						if (!s) return
						const m = new Image(D * 2)
						;(m.onload = () => {
							s.drawImage(m, 0, 0, i.width, i.height)
							const l = { org: a.office, life: E.value, contact: a.contact || '' }
							;(s.textAlign = 'left'),
								Object.keys(R).forEach((f) => {
									const n = R[f]
									;(s.fillStyle = '#a8a2c8'),
										(s.font = `normal 300 ${n.labelSize}px ${p}`),
										s.fillText(n.label, n.labelX, n.labelY),
										(s.fillStyle = '#f2f0fa'),
										(s.font = `normal 300 ${n.size}px ${p}`),
										s.fillText(l[f] || '', n.valueX, n.valueY)
								})
						}),
							(m.src = y.backImage || '')
					})
				},
				j = F(() => Te(a.name || '', { toneType: 'none' }).toUpperCase()),
				K = () => {
					;(a.name = c.name),
						(a.race = c.race),
						(a.charaId = c.charaId),
						(a.address = c.address),
						(a.office = c.office),
						(a.validityType = c.validityType),
						(a.startDate = c.startDate),
						(a.endDate = c.endDate),
						(a.sexText = c.sexText),
						S(a.charaId)
				}
			return (
				J(() => {
					S(x.charaId || ''),
						O(() => {
							k()
						})
				}),
				(o, t) => {
					const e = fe,
						r = ne,
						i = me,
						s = de,
						m = se,
						l = oe,
						f = le
					return (
						V(),
						M(
							B,
							null,
							[
								q(
									'div',
									Ie,
									[
										d(
											f,
											{
												inline: !0,
												size: 'default',
												'label-width': '90px',
												'label-position': 'left',
												'label-suffix': ':'
											},
											{
												default: u(() => [
													d(
														r,
														{ label: '角色名' },
														{
															default: u(() => [
																d(
																	e,
																	{
																		modelValue: a.name,
																		'onUpdate:modelValue': t[0] || (t[0] = (n) => (a.name = n)),
																		placeholder: '角色名'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													d(
														r,
														{ label: '种族' },
														{
															default: u(() => [
																d(
																	e,
																	{
																		modelValue: a.race,
																		'onUpdate:modelValue': t[1] || (t[1] = (n) => (a.race = n)),
																		placeholder: '人类 / 精灵 / 兽人…'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													d(
														r,
														{ label: '角色编号' },
														{
															default: u(() => [
																d(
																	e,
																	{
																		modelValue: a.charaId,
																		'onUpdate:modelValue': t[2] || (t[2] = (n) => (a.charaId = n)),
																		placeholder: '角色编号',
																		onChange: S
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													d(
														r,
														{ label: '性别' },
														{
															default: u(() => [
																d(
																	e,
																	{
																		modelValue: a.sexText,
																		'onUpdate:modelValue': t[3] || (t[3] = (n) => (a.sexText = n)),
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
													d(
														r,
														{ label: '定居地' },
														{
															default: u(() => [
																d(
																	e,
																	{
																		modelValue: a.address,
																		'onUpdate:modelValue': t[4] || (t[4] = (n) => (a.address = n)),
																		placeholder: '定居地'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													d(
														r,
														{ label: '所属' },
														{
															default: u(() => [
																d(
																	e,
																	{
																		modelValue: a.office,
																		'onUpdate:modelValue': t[5] || (t[5] = (n) => (a.office = n)),
																		placeholder: '所属团体 / 制作社团'
																	},
																	null,
																	8,
																	['modelValue']
																)
															]),
															_: 1
														}
													),
													d(
														r,
														{ label: '企划起期' },
														{
															default: u(() => [
																d(
																	i,
																	{
																		modelValue: a.startDate,
																		'onUpdate:modelValue': t[6] || (t[6] = (n) => (a.startDate = n)),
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
													d(
														r,
														{ label: '企划期间' },
														{
															default: u(() => [
																d(
																	m,
																	{
																		modelValue: a.validityType,
																		'onUpdate:modelValue': t[7] || (t[7] = (n) => (a.validityType = n)),
																		placeholder: '企划期间',
																		onChange: L
																	},
																	{
																		default: u(() => [
																			(V(!0),
																			M(
																				B,
																				null,
																				ee(
																					ae(H),
																					(n) => (
																						V(),
																						te(s, { key: n.value, label: n.text, value: n.value }, null, 8, [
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
													d(
														r,
														{ label: '企划止期' },
														{
															default: u(() => [
																d(
																	i,
																	{
																		modelValue: a.endDate,
																		'onUpdate:modelValue': t[8] || (t[8] = (n) => (a.endDate = n)),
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
													d(r, null, {
														default: u(() => [
															d(
																l,
																{ type: 'primary', onClick: k },
																{ default: u(() => t[9] || (t[9] = [z('生成')])), _: 1 }
															),
															d(
																l,
																{ type: 'primary', onClick: K },
																{ default: u(() => t[10] || (t[10] = [z('初始化')])), _: 1 }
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
								t[11] ||
									(t[11] = Q(
										'<div class="content" data-v-1075aad5><div class="image" data-v-1075aad5><p class="image__title" data-v-1075aad5>卡面</p><canvas class="image__canvas" id="cardFrontCanvas" data-v-1075aad5></canvas></div><div class="image" data-v-1075aad5><p class="image__title" data-v-1075aad5>卡背</p><canvas class="image__canvas" id="cardBackCanvas" data-v-1075aad5></canvas></div></div>',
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
	we = re(be, [['__scopeId', 'data-v-1075aad5']])
export { we as default }
