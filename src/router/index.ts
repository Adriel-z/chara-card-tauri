import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
	history: createWebHashHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomeView,
			redirect: '/chara',
			children: [
				{
					path: '/chara',
					name: 'Chara',
					component: () => import('../views/Chara/CharaViewer.vue')
				},
				{
					path: '/chara-card',
					name: 'CharaCard',
					component: () => import('../views/Chara/CharaCardViewer.vue'),
					props: (route) => ({
						name: route.query.name,
						charaId: route.query.charaId,
						sexText: route.query.sexText,
						address: route.query.address
					})
				},
				{
					path: '/isekai',
					name: 'Isekai',
					component: () => import('../views/Isekai/IsekaiViewer.vue')
				},
				{
					path: '/isekai-card',
					name: 'IsekaiCard',
					component: () => import('../views/Isekai/IsekaiCardViewer.vue'),
					props: (route) => ({
						firstName: route.query.firstName,
						lastName: route.query.lastName,
						cardNumber: route.query.cardNumber,
						sexText: route.query.sexText,
						originText: route.query.originText,
						birthday: route.query.birthday
					})
				}
			]
		},
		{
			path: '/setting',
			name: 'setting',
			component: () => import('../views/SettingView.vue')
		}
	]
})

export default router
