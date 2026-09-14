<script setup lang="ts">
import { invoke } from '@tauri-apps/api/core'
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { applyResident, readSetting } from '@/service/setting/SettingService'

onMounted(async () => {
	try {
		await invoke('close_splashscreen')
	} catch (error) {
		// 在浏览器里跑 vite dev（没有 Tauri 运行时）时这里会失败，不能让它变成未捕获的 Promise 异常
		console.log('close_splashscreen 调用失败（非 Tauri 环境可忽略）', error)
	}
	// 启动时把“后台常驻”设置同步给 Rust 侧：
	// 关闭主窗口时究竟是隐藏到托盘还是退出程序，由这个状态决定。
	const setting = await readSetting()
	await applyResident(setting.resident)
})
</script>

<template>
	<Suspense>
		<RouterView />
	</Suspense>
</template>

<style scoped></style>
