<template>
	<el-menu :default-active="props.active" mode="horizontal" :default-openeds="['basic']" router>
		<el-menu-item :index="menu.router" v-for="(menu, index) in state.menus" :key="index">{{ menu.text }}</el-menu-item>
	</el-menu>
</template>
<script setup lang="ts">
const props = defineProps({
	active: {
		type: String,
		required: true
	}
})

const state = {
	menus: [
		{
			text: '角色设定卡',
			router: '/chara'
		},
		{
			text: '设定卡出图',
			router: '/chara-card'
		},
		{
			text: '异世界来客证',
			router: '/isekai'
		},
		{
			text: '来客证出图',
			router: '/isekai-card'
		}
	]
}
</script>
