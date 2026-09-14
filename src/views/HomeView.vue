<template>
	<div class="h-6 flex flex-row flex-nowrap justify-center pl-4">
		<div class="flex flex-nowrap justify-center">
			<span class="text-red-500 font-bold h-full">
				本工具生成的一切卡片均为虚构设定，仅用于同人创作、跑团与角色扮演，与现实中任何证件无关。
			</span>
		</div>
	</div>
	<el-config-provider>
		<el-header>
			<HeaderMenu :active="routerPath" />
		</el-header>
		<router-view />
	</el-config-provider>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import HeaderMenu from './HeaderMenuViewer.vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
const routerPath = ref(route.path)

watch(
	() => route.path,
	(newPath) => {
		routerPath.value = newPath
	}
)
</script>
