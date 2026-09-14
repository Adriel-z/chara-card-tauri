import {
	bB as u,
	bC as v,
	bD as V,
	d as S,
	bE as h,
	r as U,
	c as F,
	b as d,
	e as s,
	w as a,
	g as i,
	t as E,
	h as B,
	F as I,
	bF as A,
	f as G,
	bG as N,
	bH as T,
	bI as D
} from './index-Mmy9IO75.js'
import { b as H, E as L, s as M, a as $, _ as j } from './_plugin-vue_export-helper-BGiWm145.js'
import { E as p, a as q, b as z } from './message-GlIxd_XV.js'
async function J() {
	return u('plugin:app|version')
}
class K extends v {
	constructor(t) {
		super(t.rid),
			(this.available = t.available),
			(this.currentVersion = t.currentVersion),
			(this.version = t.version),
			(this.date = t.date),
			(this.body = t.body)
	}
	async download(t, l) {
		const n = new V()
		t && (n.onmessage = t)
		const _ = await u('plugin:updater|download', { onEvent: n, rid: this.rid, ...l })
		this.downloadedBytes = new v(_)
	}
	async install() {
		if (!this.downloadedBytes) throw new Error('Update.install called before Update.download')
		await u('plugin:updater|install', { updateRid: this.rid, bytesRid: this.downloadedBytes.rid }),
			(this.downloadedBytes = void 0)
	}
	async downloadAndInstall(t, l) {
		const n = new V()
		t && (n.onmessage = t), await u('plugin:updater|download_and_install', { onEvent: n, rid: this.rid, ...l })
	}
	async close() {
		var t
		await ((t = this.downloadedBytes) == null ? void 0 : t.close()), await super.close()
	}
}
async function O(w) {
	return await u('plugin:updater|check', { ...w }).then((t) => (t.available ? new K(t) : null))
}
async function P() {
	await u('plugin:process|restart')
}
const Q = { class: 'p-4' },
	W = { class: 'p-4' },
	X = { class: 'pr-8 pt-4' },
	Y = { class: 'tip' },
	Z = { class: 'pt-4' },
	tt = S({
		__name: 'SettingView',
		async setup(w) {
			let t,
				l,
				n = 'web'
			try {
				n = (([t, l] = h(() => J())), (t = await t), l(), t)
			} catch (o) {
				console.log('获取版本失败（非 Tauri 环境可忽略）', o)
			}
			const _ = n.includes('-') ? n.split('-').pop() : n,
				y = (([t, l] = h(() => A())), (t = await t), l(), t),
				r = U({ resident: y.resident, autostart: y.autostart }),
				k = async () => {
					try {
						await N({ resident: r.resident, autostart: r.autostart }),
							await T(r.resident),
							(r.autostart = await D()),
							p.success('保存成功')
					} catch (o) {
						console.error('保存设置失败', o), p.error('保存失败：' + String(o))
					}
				},
				x = async () => {
					try {
						const o = await O()
						if (!o) {
							p.success('当前已是最新版本')
							return
						}
						p.info('发现新版本，正在下载并安装...'), await o.downloadAndInstall(), await P()
					} catch (o) {
						console.error('检查更新失败', o), p.error('获取更新失败，无法连接更新服务（GitHub Gist）')
					}
				}
			return (o, e) => {
				const c = q,
					b = z,
					m = $,
					g = H,
					C = L,
					R = M
				return (
					G(),
					F(
						I,
						null,
						[
							d('div', Q, [
								s(
									C,
									{ 'label-suffix': '：', 'label-width': 'auto' },
									{
										default: a(() => [
											s(
												m,
												{ label: '开机自启' },
												{
													default: a(() => [
														s(
															b,
															{
																modelValue: r.autostart,
																'onUpdate:modelValue': e[0] || (e[0] = (f) => (r.autostart = f))
															},
															{
																default: a(() => [
																	s(c, { value: !0 }, { default: a(() => e[3] || (e[3] = [i('开启')])), _: 1 }),
																	s(c, { value: !1 }, { default: a(() => e[4] || (e[4] = [i('关闭')])), _: 1 })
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
											s(
												m,
												{ label: '后台常驻' },
												{
													default: a(() => [
														s(
															b,
															{
																modelValue: r.resident,
																'onUpdate:modelValue': e[1] || (e[1] = (f) => (r.resident = f))
															},
															{
																default: a(() => [
																	s(c, { value: !0 }, { default: a(() => e[5] || (e[5] = [i('开启')])), _: 1 }),
																	s(c, { value: !1 }, { default: a(() => e[6] || (e[6] = [i('关闭')])), _: 1 })
																]),
																_: 1
															},
															8,
															['modelValue']
														),
														e[7] ||
															(e[7] = d(
																'span',
																{ class: 'tip' },
																'开启时关闭窗口只隐藏到托盘，关闭时关闭窗口即退出程序',
																-1
															))
													]),
													_: 1
												}
											),
											s(m, null, {
												default: a(() => [
													s(
														g,
														{ type: 'primary', onClick: k },
														{ default: a(() => e[8] || (e[8] = [i('保存')])), _: 1 }
													)
												]),
												_: 1
											})
										]),
										_: 1
									}
								)
							]),
							d('div', W, [
								d('span', X, [
									e[9] || (e[9] = i(' 版本：')),
									s(R, { type: 'primary' }, { default: a(() => [i(E(B(_)), 1)]), _: 1 }),
									d('span', Y, '（' + E(B(n)) + '）', 1)
								]),
								d('span', Z, [
									s(
										g,
										{ type: 'success', onClick: e[2] || (e[2] = (f) => x()) },
										{ default: a(() => e[10] || (e[10] = [i('检查更新')])), _: 1 }
									)
								])
							])
						],
						64
					)
				)
			}
		}
	}),
	nt = j(tt, [['__scopeId', 'data-v-c1feb87e']])
export { nt as default }
