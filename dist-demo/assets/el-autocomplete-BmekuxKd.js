import {
	a6 as he,
	a7 as J,
	an as me,
	au as ye,
	J as $e,
	K as V,
	U as Ee,
	d as Z,
	aw as we,
	X as Se,
	a as d,
	ak as Ae,
	k as w,
	b8 as ke,
	b1 as Ce,
	o as Ie,
	f as S,
	j as Ne,
	w as f,
	b as X,
	Y as A,
	h as a,
	a5 as Y,
	e as k,
	c as D,
	a1 as h,
	ae as Te,
	ag as Be,
	F as Fe,
	i as Pe,
	g as Ve,
	t as De,
	b9 as Ke,
	aD as $,
	$ as Q,
	aK as Oe,
	aC as _e,
	S as K,
	a4 as Le,
	aL as Re,
	ab as Ue
} from './index-Mmy9IO75.js'
import { x as Me, o as We, k as He, c as qe } from './CharaUtils-DbHjYKmB.js'
import { U as C, I as O, C as x, u as ze } from './_plugin-vue_export-helper-BGiWm145.js'
const je = he({
		valueKey: { type: String, default: 'value' },
		modelValue: { type: [String, Number], default: '' },
		debounce: { type: Number, default: 300 },
		placement: {
			type: J(String),
			values: ['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end'],
			default: 'bottom-start'
		},
		fetchSuggestions: { type: J([Function, Array]), default: me },
		popperClass: { type: String, default: '' },
		triggerOnFocus: { type: Boolean, default: !0 },
		selectWhenUnmatched: { type: Boolean, default: !1 },
		hideLoading: { type: Boolean, default: !1 },
		teleported: ye.teleported,
		highlightFirstItem: { type: Boolean, default: !1 },
		fitInputWidth: { type: Boolean, default: !1 },
		clearable: { type: Boolean, default: !1 },
		disabled: { type: Boolean, default: !1 },
		name: String,
		...$e(['ariaLabel'])
	}),
	Ge = {
		[C]: (l) => V(l),
		[O]: (l) => V(l),
		[x]: (l) => V(l),
		focus: (l) => l instanceof FocusEvent,
		blur: (l) => l instanceof FocusEvent,
		clear: () => !0,
		select: (l) => Ee(l)
	},
	ee = 'ElAutocomplete',
	Je = Z({ name: ee, inheritAttrs: !1 }),
	Xe = Z({
		...Je,
		props: je,
		emits: Ge,
		setup(l, { expose: ae, emit: u }) {
			const o = l,
				te = Me(),
				se = we(),
				_ = ze(),
				c = Se('autocomplete'),
				n = d(),
				L = d(),
				I = d(),
				R = d()
			let U = !1,
				N = !1
			const i = d([]),
				s = d(-1),
				M = d(''),
				p = d(!1),
				E = d(!1),
				g = d(!1),
				m = Ae(),
				le = w(() => se.style),
				v = w(() => (i.value.length > 0 || g.value) && p.value),
				W = w(() => !o.hideLoading && g.value),
				oe = w(() => (n.value ? Array.from(n.value.$el.querySelectorAll('input')) : [])),
				ne = () => {
					v.value && (M.value = `${n.value.$el.offsetWidth}px`)
				},
				re = () => {
					s.value = -1
				},
				H = async (e) => {
					if (E.value) return
					const t = (r) => {
						;(g.value = !1),
							!E.value &&
								(K(r)
									? ((i.value = r), (s.value = o.highlightFirstItem ? 0 : -1))
									: Re(ee, 'autocomplete suggestions must be an array'))
					}
					if (((g.value = !0), K(o.fetchSuggestions))) t(o.fetchSuggestions)
					else {
						const r = await o.fetchSuggestions(e, t)
						K(r) && t(r)
					}
				},
				q = We(H, o.debounce),
				ue = (e) => {
					const t = !!e
					if ((u(O, e), u(C, e), (E.value = !1), p.value || (p.value = t), !o.triggerOnFocus && !e)) {
						;(E.value = !0), (i.value = [])
						return
					}
					q(e)
				},
				ie = (e) => {
					var t
					_.value ||
						((((t = e.target) == null ? void 0 : t.tagName) !== 'INPUT' || oe.value.includes(document.activeElement)) &&
							(p.value = !0))
				},
				ce = (e) => {
					u(x, e)
				},
				de = (e) => {
					N ? (N = !1) : ((p.value = !0), u('focus', e), o.triggerOnFocus && !U && q(String(o.modelValue)))
				},
				pe = (e) => {
					setTimeout(() => {
						var t
						if ((t = I.value) != null && t.isFocusInsideContent()) {
							N = !0
							return
						}
						p.value && y(), u('blur', e)
					})
				},
				fe = () => {
					;(p.value = !1), u(C, ''), u('clear')
				},
				z = async () => {
					v.value && s.value >= 0 && s.value < i.value.length
						? T(i.value[s.value])
						: o.selectWhenUnmatched && (u('select', { value: o.modelValue }), (i.value = []), (s.value = -1))
				},
				ve = (e) => {
					v.value && (e.preventDefault(), e.stopPropagation(), y())
				},
				y = () => {
					p.value = !1
				},
				ge = () => {
					var e
					;(e = n.value) == null || e.focus()
				},
				be = () => {
					var e
					;(e = n.value) == null || e.blur()
				},
				T = async (e) => {
					u(O, e[o.valueKey]), u(C, e[o.valueKey]), u('select', e), (i.value = []), (s.value = -1)
				},
				B = (e) => {
					if (!v.value || g.value) return
					if (e < 0) {
						s.value = -1
						return
					}
					e >= i.value.length && (e = i.value.length - 1)
					const t = L.value.querySelector(`.${c.be('suggestion', 'wrap')}`),
						b = t.querySelectorAll(`.${c.be('suggestion', 'list')} li`)[e],
						F = t.scrollTop,
						{ offsetTop: G, scrollHeight: P } = b
					G + P > F + t.clientHeight && (t.scrollTop += P),
						G < F && (t.scrollTop -= P),
						(s.value = e),
						n.value.ref.setAttribute('aria-activedescendant', `${m.value}-item-${s.value}`)
				},
				j = ke(R, () => {
					v.value && y()
				})
			return (
				Ce(() => {
					j == null || j()
				}),
				Ie(() => {
					n.value.ref.setAttribute('role', 'textbox'),
						n.value.ref.setAttribute('aria-autocomplete', 'list'),
						n.value.ref.setAttribute('aria-controls', 'id'),
						n.value.ref.setAttribute('aria-activedescendant', `${m.value}-item-${s.value}`),
						(U = n.value.ref.hasAttribute('readonly'))
				}),
				ae({
					highlightedIndex: s,
					activated: p,
					loading: g,
					inputRef: n,
					popperRef: I,
					suggestions: i,
					handleSelect: T,
					handleKeyEnter: z,
					focus: ge,
					blur: be,
					close: y,
					highlight: B,
					getData: H
				}),
				(e, t) => (
					S(),
					Ne(
						a(_e),
						{
							ref_key: 'popperRef',
							ref: I,
							visible: a(v),
							placement: e.placement,
							'fallback-placements': ['bottom-start', 'top-start'],
							'popper-class': [a(c).e('popper'), e.popperClass],
							teleported: e.teleported,
							'gpu-acceleration': !1,
							pure: '',
							'manual-mode': '',
							effect: 'light',
							trigger: 'click',
							transition: `${a(c).namespace.value}-zoom-in-top`,
							persistent: '',
							role: 'listbox',
							onBeforeShow: ne,
							onHide: re
						},
						{
							content: f(() => [
								X(
									'div',
									{
										ref_key: 'regionRef',
										ref: L,
										class: A([a(c).b('suggestion'), a(c).is('loading', a(W))]),
										style: Y({ [e.fitInputWidth ? 'width' : 'minWidth']: M.value, outline: 'none' }),
										role: 'region'
									},
									[
										k(
											a(He),
											{
												id: a(m),
												tag: 'ul',
												'wrap-class': a(c).be('suggestion', 'wrap'),
												'view-class': a(c).be('suggestion', 'list'),
												role: 'listbox'
											},
											{
												default: f(() => [
													a(W)
														? (S(),
															D('li', { key: 0 }, [
																h(e.$slots, 'loading', {}, () => [
																	k(
																		a(Te),
																		{ class: A(a(c).is('loading')) },
																		{ default: f(() => [k(a(Be))]), _: 1 },
																		8,
																		['class']
																	)
																])
															]))
														: (S(!0),
															D(
																Fe,
																{ key: 1 },
																Pe(
																	i.value,
																	(r, b) => (
																		S(),
																		D(
																			'li',
																			{
																				id: `${a(m)}-item-${b}`,
																				key: b,
																				class: A({ highlighted: s.value === b }),
																				role: 'option',
																				'aria-selected': s.value === b,
																				onClick: (F) => T(r)
																			},
																			[h(e.$slots, 'default', { item: r }, () => [Ve(De(r[e.valueKey]), 1)])],
																			10,
																			['id', 'aria-selected', 'onClick']
																		)
																	)
																),
																128
															))
												]),
												_: 3
											},
											8,
											['id', 'wrap-class', 'view-class']
										)
									],
									6
								)
							]),
							default: f(() => [
								X(
									'div',
									{
										ref_key: 'listboxRef',
										ref: R,
										class: A([a(c).b(), e.$attrs.class]),
										style: Y(a(le)),
										role: 'combobox',
										'aria-haspopup': 'listbox',
										'aria-expanded': a(v),
										'aria-owns': a(m)
									},
									[
										k(
											a(qe),
											Ke({ ref_key: 'inputRef', ref: n }, a(te), {
												clearable: e.clearable,
												disabled: a(_),
												name: e.name,
												'model-value': e.modelValue,
												'aria-label': e.ariaLabel,
												onInput: ue,
												onChange: ce,
												onFocus: de,
												onBlur: pe,
												onClear: fe,
												onKeydown: [
													$(
														Q((r) => B(s.value - 1), ['prevent']),
														['up']
													),
													$(
														Q((r) => B(s.value + 1), ['prevent']),
														['down']
													),
													$(z, ['enter']),
													$(y, ['tab']),
													$(ve, ['esc'])
												],
												onMousedown: ie
											}),
											Oe({ _: 2 }, [
												e.$slots.prepend ? { name: 'prepend', fn: f(() => [h(e.$slots, 'prepend')]) } : void 0,
												e.$slots.append ? { name: 'append', fn: f(() => [h(e.$slots, 'append')]) } : void 0,
												e.$slots.prefix ? { name: 'prefix', fn: f(() => [h(e.$slots, 'prefix')]) } : void 0,
												e.$slots.suffix ? { name: 'suffix', fn: f(() => [h(e.$slots, 'suffix')]) } : void 0
											]),
											1040,
											['clearable', 'disabled', 'name', 'model-value', 'aria-label', 'onKeydown']
										)
									],
									14,
									['aria-expanded', 'aria-owns']
								)
							]),
							_: 3
						},
						8,
						['visible', 'placement', 'popper-class', 'teleported', 'transition']
					)
				)
			)
		}
	})
var Ye = Le(Xe, [['__file', 'autocomplete.vue']])
const ea = Ue(Ye)
export { ea as E }
