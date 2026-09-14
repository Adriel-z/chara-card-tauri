<template>
	<div class="p-4">
		<el-form label-suffix="：" label-width="auto">
			<el-form-item label="开机自启">
				<el-radio-group v-model="form.autostart">
					<el-radio :value="true">开启</el-radio>
					<el-radio :value="false">关闭</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="后台常驻">
				<el-radio-group v-model="form.resident">
					<el-radio :value="true">开启</el-radio>
					<el-radio :value="false">关闭</el-radio>
				</el-radio-group>
				<span class="tip">开启时关闭窗口只隐藏到托盘，关闭时关闭窗口即退出程序</span>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="onSubmit">保存</el-button>
			</el-form-item>
		</el-form>
	</div>
	<div class="p-4">
		<span class="pr-8 pt-4">
			版本：<el-tag type="primary">{{ releaseLabel }}</el-tag>
			<span class="tip">（{{ appVersion }}）</span>
		</span>
		<span class="pt-4">
			<el-button type="success" @click="checkUpdate()">检查更新</el-button>
		</span>
	</div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { getVersion } from '@tauri-apps/api/app'
import { check } from '@tauri-apps/plugin-updater'
import { relaunch } from '@tauri-apps/plugin-process'
import { ElMessage } from 'element-plus'
import { applyResident, readAutostartEnabled, readSetting, saveSetting } from '@/service/setting/SettingService'

let appVersion = 'web'
try {
	appVersion = await getVersion()
} catch (error) {
	// 网页版 demo 里没有 Tauri 运行时，这里失败是正常的
	console.log('获取版本失败（非 Tauri 环境可忽略）', error)
}
// 发布序列（Q1、Q2…）写在预发布段里：1.0.0-Q1，界面上只显示 Q1
const releaseLabel = appVersion.includes('-') ? appVersion.split('-').pop() : appVersion

const setting = await readSetting()
const form = reactive({
	resident: setting.resident,
	autostart: setting.autostart
})

const onSubmit = async () => {
	try {
		await saveSetting({ resident: form.resident, autostart: form.autostart })
		// 立即生效，不必重启程序
		await applyResident(form.resident)
		form.autostart = await readAutostartEnabled()
		ElMessage.success('保存成功')
	} catch (error) {
		console.error('保存设置失败', error)
		ElMessage.error('保存失败：' + String(error))
	}
}

const checkUpdate = async () => {
	try {
		const update = await check()
		if (!update) {
			ElMessage.success('当前已是最新版本')
			return
		}
		ElMessage.info('发现新版本，正在下载并安装...')
		await update.downloadAndInstall()
		await relaunch()
	} catch (error) {
		console.error('检查更新失败', error)
		ElMessage.error('获取更新失败，无法连接更新服务（GitHub Gist）')
	}
}
</script>

<style scoped>
.tip {
	margin-left: 12px;
	color: #909399;
	font-size: 12px;
}
</style>
