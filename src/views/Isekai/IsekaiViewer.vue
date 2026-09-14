<template>
	<div class="left-form" ref="form">
		<el-form :inline="true" size="default" label-width="90px" label-position="left" label-suffix="：">
			<el-form-item label="来自世界">
				<el-autocomplete
					v-model="originText"
					:fetch-suggestions="queryOriginSearch"
					clearable
					placeholder="来自世界"
					@select="handleOriginSelect"
				>
					<template #default="{ item }">
						<span>{{ item.name }}/{{ item.abbr3 }}/{{ item.code3 }}</span>
					</template>
				</el-autocomplete>
			</el-form-item>
			<el-form-item label="年龄">
				<el-input-number v-model="formData.age" @change="onChangeAge" :min="1" :max="100" placeholder="年龄" />
			</el-form-item>
			<el-form-item label="诞生日">
				<el-date-picker
					v-model="formData.birthday"
					@change="onChangeBirthday"
					type="date"
					placeholder="诞生日"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
				/>
			</el-form-item>
			<el-form-item label="性别">
				<el-radio v-model="formData.sex" label="1">男</el-radio>
				<el-radio v-model="formData.sex" label="0">女</el-radio>
			</el-form-item>
			<el-form-item label="受理地">
				<el-input v-model="formData.acceptAreaCode" placeholder="受理地" />
				<el-cascader
					ref="acceptAreaCodeRef"
					v-model="acceptAreaCodePath"
					:options="areaOptions"
					:props="areaPropsOption"
					:show-all-levels="true"
					@change="onChangeAcceptAreaCode"
					placeholder="选择大陆 / 都市 / 街区"
					clearable
					filterable
				/>
			</el-form-item>
			<el-form-item label="生成个数">
				<el-input-number v-model="formData.number" :min="1" :max="100" placeholder="生成个数" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="onSubmit">生成</el-button>
			</el-form-item>
		</el-form>
	</div>
	<div class="content">
		<el-table :data="tableData" stripe style="width: 100%">
			<el-table-column align="center" label="名字" width="80">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.firstName + scope.row.lastName)"
						>{{ scope.row.firstName }}{{ scope.row.lastName }}</span
					>
				</template>
			</el-table-column>
			<el-table-column align="center" prop="origin" label="来自世界" width="180">
				<template #default="scope">
					<span>{{ scope.row.origin?.name }}/{{ scope.row.origin?.abbr3 }}</span>
				</template>
			</el-table-column>
			<el-table-column align="center" prop="cardNumber" label="来客编号" width="180">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.cardNumber)">{{ scope.row.cardNumber }}</span>
				</template>
			</el-table-column>
			<el-table-column align="center" prop="contact" label="联络印记" width="120">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.contact)">{{ scope.row.contact }}</span>
				</template>
			</el-table-column>
			<el-table-column align="center" prop="sex" label="性别" width="60" />
			<el-table-column align="center" prop="birthday" label="诞生日" width="120">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.birthday)">{{ scope.row.birthday }}</span>
				</template>
			</el-table-column>
			<el-table-column align="center" prop="age" label="年龄" width="60" />
			<el-table-column align="center" fixed="right" label="操作">
				<template #default="scope">
					<el-button
						type="primary"
						link
						size="small"
						@click="
							handleGenerateImage(
								scope.row.firstName,
								scope.row.lastName,
								scope.row.cardNumber,
								scope.row.sex,
								scope.row.birthday,
								scope.row.origin
							)
						"
						>生成卡片</el-button
					>
				</template>
			</el-table-column>
		</el-table>
	</div>
</template>

<script setup lang="ts">
import type { IsekaiInfo, IsekaiInput } from 'isekaiCard'
import type { Origin } from 'baseModel'
import { generateIsekaiInfo, getAge, getBirthday } from '../../utils/CharaUtils'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import useClipboard from 'vue-clipboard3'
import { ElMessage } from 'element-plus'
import { JSON_ORIGIN, JSON_REGION } from '@/utils/AssetsUtils'

const router = useRouter()
const clipboard = useClipboard()

// 自动补全的输入框是字符串，选中的世界另存在 formData.origin 里
const originText = ref('')

const formData = reactive<IsekaiInput>({
	age: 30,
	sex: '1',
	acceptAreaCode: '110101',
	birthday: getBirthday(30),
	number: 5,
	relation: '0',
	origin: null
})

const origins = ref<Array<Origin>>(JSON_ORIGIN as Array<Origin>)

const queryOriginSearch = (queryString: string, cb: (result: Array<Origin>) => void) => {
	const results = queryString ? origins.value.filter(createOriginFilter(queryString)) : origins.value
	cb(results)
}
const createOriginFilter = (queryString: string) => {
	return (origin: Origin) => {
		return (
			origin.name.indexOf(queryString) === 0 ||
			origin.code3 === Number(queryString) ||
			origin.abbr2.toLowerCase().indexOf(queryString.toLowerCase()) === 0 ||
			origin.abbr3.toLowerCase().indexOf(queryString.toLowerCase()) === 0
		)
	}
}

// el-autocomplete 的 select 回调参数类型是 Record<string, any>，这里收敛成 Origin
const handleOriginSelect = (item: Record<string, unknown>): void => {
	const selected = item as unknown as Origin
	formData.origin = selected
	originText.value = selected.name + '/' + selected.abbr3
}

const areaOptions = JSON_REGION.filter((item) => {
	return item.type === 1
})
const areaPropsOption = {
	value: 'code',
	label: 'name',
	children: 'child'
}
const tableData = reactive<IsekaiInfo[]>([])
// 级联选择器（路径数组）与手输框（字符串）分开绑定，避免类型互相覆盖
const acceptAreaCodePath = ref<Array<string>>([])

const onChangeAge = (value: number | undefined): void => {
	if (value == null) {
		return
	}
	formData.birthday = getBirthday(value)
}

const onChangeBirthday = (value: unknown): void => {
	// 清空日期选择器时 @change 会传 null，原实现直接 split 会抛异常
	const birthday = typeof value === 'string' ? value : ''
	formData.birthday = birthday
	if (birthday) {
		formData.age = getAge(birthday)
	}
}

const onChangeAcceptAreaCode = (value: unknown): void => {
	// 不要用 value.pop()：那会就地修改组件内部的数组
	const path = Array.isArray(value) ? (value as Array<string>) : []
	acceptAreaCodePath.value = path
	formData.acceptAreaCode = path.length > 0 ? path[path.length - 1] : ''
}

const onSubmit = (): void => {
	tableData.length = 0
	let count = 0
	while (count < formData.number) {
		tableData.push(generateIsekaiInfo(formData))
		count++
	}
}

const handleGenerateImage = (
	_firstName: string,
	_lastName: string,
	_cardNumber: string,
	_sexText: string,
	_birthday: string,
	_origin: Origin
): void => {
	router.push({
		name: 'IsekaiCard',
		query: {
			firstName: _firstName,
			lastName: _lastName,
			cardNumber: _cardNumber,
			sexText: _sexText,
			birthday: _birthday,
			originText: _origin ? _origin.name + '/' + _origin.abbr3 : ''
		}
	})
}

const handleClickCopy = async (value: string): Promise<void> => {
	await clipboard.toClipboard(value)
	ElMessage('已复制')
}

onMounted(() => {
	onSubmit()
})
</script>

<style lang="less" scoped>
.left-form {
	float: left;
	width: 320px;
	height: 100%;
	padding: 20px;
	box-shadow: var(--el-box-shadow-light);
}

.content {
	margin-left: 380px;
	padding: 20px;
	box-shadow: var(--el-box-shadow-light);
}

.el-button {
	width: 260px;
	margin-bottom: 10px;
}
.el-date-picker {
	width: 300px;
}
</style>
