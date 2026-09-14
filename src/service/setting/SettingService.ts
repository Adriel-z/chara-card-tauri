import { invoke } from '@tauri-apps/api/core'
import { createStore, type Store } from '@tauri-apps/plugin-store'
import { disable, enable, isEnabled } from '@tauri-apps/plugin-autostart'

/** 设置存储文件名（由 tauri-plugin-store 保存在应用数据目录） */
export const SETTING_FILE = 'settings.json'
/** 后台常驻：关闭主窗口时是隐藏到托盘还是退出程序 */
export const RESIDENT_KEY = 'single-instance'
/** 开机自启 */
export const AUTOSTART_KEY = 'autostart'

export interface AppSetting {
	resident: boolean
	autostart: boolean
}

/**
 * 打开设置存储。
 * 注意不能用 `new Store(path)`：Store 的构造签名是 (rid, path)，属于内部实现，
 * 必须使用 createStore 工厂函数，否则后续 get/set 会因 rid 非法而失败。
 */
export async function openSettingStore(): Promise<Store | null> {
	try {
		return await createStore(SETTING_FILE)
	} catch (error) {
		console.error('打开设置存储失败', error)
		return null
	}
}

async function readBool(store: Store | null, key: string, fallback: boolean): Promise<boolean> {
	if (!store) {
		return fallback
	}
	try {
		const value = await store.get<boolean>(key)
		return typeof value === 'boolean' ? value : fallback
	} catch (error) {
		console.error(`读取设置 ${key} 失败`, error)
		return fallback
	}
}

/**
 * 读取应用设置。
 * 开机自启以系统真实状态为准（存储里只是上一次的意图）。
 */
export async function readSetting(): Promise<AppSetting> {
	const store = await openSettingStore()
	const resident = await readBool(store, RESIDENT_KEY, true)
	let autostart = await readBool(store, AUTOSTART_KEY, false)
	try {
		autostart = await isEnabled()
	} catch (error) {
		console.error('读取开机自启状态失败', error)
	}
	return { resident, autostart }
}

export async function saveSetting(setting: AppSetting): Promise<Store> {
	const store = await openSettingStore()
	if (!store) {
		throw new Error('设置存储不可用')
	}
	await store.set(RESIDENT_KEY, setting.resident)
	await store.set(AUTOSTART_KEY, setting.autostart)
	await store.save()
	// 开机自启必须真正落到系统，否则只是一个存进文件的假开关
	if (setting.autostart) {
		await enable()
	} else {
		await disable()
	}
	return store
}

/**
 * 把“后台常驻”同步给 Rust 侧（决定关闭主窗口时隐藏还是退出）。
 * 在浏览器里运行（没有 Tauri 运行时）时会失败，直接忽略。
 */
export async function applyResident(resident: boolean): Promise<void> {
	try {
		await invoke('set_resident', { resident })
	} catch (error) {
		console.log('同步后台常驻设置失败（非 Tauri 环境可忽略）', error)
	}
}

/** 开机自启的系统真实状态 */
export async function readAutostartEnabled(): Promise<boolean> {
	try {
		return await isEnabled()
	} catch (error) {
		console.error('读取开机自启状态失败', error)
		return false
	}
}
