<template>
	<div class="left-form" ref="form">
		<el-form :inline="true" size="default" label-width="90px" label-position="left">
			<el-form-item label="年龄：">
				<el-input-number v-model="formData.age" @change="onChangeAge" :min="1" :max="100" placeholder="年龄" />
			</el-form-item>
			<el-form-item label="诞生日：">
				<el-date-picker
					v-model="formData.birthday"
					@change="onChangeBirthday"
					type="date"
					placeholder="诞生日"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
				/>
			</el-form-item>
			<el-form-item label="性别：">
				<el-radio v-model="formData.sex" label="1">男</el-radio>
				<el-radio v-model="formData.sex" label="0">女</el-radio>
			</el-form-item>
			<el-form-item label="定居地：">
				<el-input v-model="formData.areaCode" placeholder="定居地代码" />
				<el-cascader
					ref="areaCodeRef"
					v-model="areaCodePath"
					:options="areaOptions"
					:props="areaPropsOption"
					:show-all-levels="true"
					@change="onChangeAreaCode"
					placeholder="选择大陆 / 都市 / 街区"
					clearable
					filterable
				/>
			</el-form-item>
			<el-form-item label="生成个数：">
				<el-input-number v-model="formData.number" :min="1" :max="100" placeholder="生成个数" />
			</el-form-item>
			<el-form-item label="关系：">
				<el-select v-model="formData.relation" placeholder="关系">
					<el-option
						v-for="item in relationOptions"
						:key="item.value"
						:label="item.text"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="onSubmit">生成</el-button>
				<el-button type="primary" @click="onSubmitWithParty">主角小队(4)</el-button>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="onSubmitWithElder">主角&长辈(3)</el-button>
				<el-button type="primary" @click="onSubmitWithBigParty">全世代(8人)</el-button>
			</el-form-item>
		</el-form>
	</div>
	<div class="content">
		<el-table :data="tableData" stripe style="width: 100%">
			<el-table-column align="center" prop="relation" label="关系" width="60" />
			<el-table-column align="center" prop="name" label="角色名" width="80">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.name)">{{ scope.row.name }}</span>
				</template>
			</el-table-column>
			<el-table-column align="center" prop="charaId" label="角色编号" width="180">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.charaId)">{{ scope.row.charaId }}</span>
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
			<el-table-column align="center" prop="address" label="定居地">
				<template #default="scope">
					<span @click="handleClickCopy(scope.row.address)">{{ scope.row.address }}</span>
				</template>
			</el-table-column>
			<el-table-column align="center" fixed="right" label="操作" width="140">
				<template #default="scope">
					<el-button
						type="primary"
						link
						size="small"
						@click="handleGenerateImage(scope.row.name, scope.row.charaId, scope.row.sex, scope.row.address)"
						>生成卡片</el-button
					>
				</template>
			</el-table-column>
		</el-table>
	</div>
</template>

<script setup lang="ts">
import CharaConstant from '../../constant/chara'
import { JSON_REGION } from '@/utils/AssetsUtils'
import type { CharaInfo, CharaInput } from 'charaCard'
import { generateCharaInfo, getAge, getBirthday } from '../../utils/CharaUtils'
import { onMounted, reactive, ref } from 'vue'
import { RelationContext } from '../../service/chara/RelationStrategy'
import { useRouter } from 'vue-router'
import useClipboard from 'vue-clipboard3'
import { ElMessage } from 'element-plus'

const router = useRouter()
const clipboard = useClipboard()

const formData = reactive<CharaInput>({
	age: 18,
	sex: '1',
	areaCode: '110101',
	birthday: getBirthday(18),
	number: 5,
	relation: '0',
	address: ''
})

// region.json 的推导类型（匿名对象数组）可以直接喂给 el-cascader，
// 但显式断言成 Region[] 反而会因接口缺少字符串索引签名而报错。
const areaOptions = JSON_REGION
const areaPropsOption = {
	value: 'code',
	label: 'name',
	children: 'child'
}
const relationOptions = CharaConstant.relationData
const tableData = reactive<CharaInfo[]>([])
// 级联选择器的值是“路径数组”，而手输框绑定的 areaCode 是字符串。
// 两者不能共用同一个字段，否则级联选择器会把字符串当作路径、手输框会把数组当作文本。
const areaCodePath = ref<Array<string>>([])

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

const onChangeAreaCode = (value: unknown): void => {
	// 不要用 value.pop()：那会就地修改组件内部的数组
	const path = Array.isArray(value) ? (value as Array<string>) : []
	areaCodePath.value = path
	formData.areaCode = path.length > 0 ? path[path.length - 1] : ''
}

const onSubmit = (): void => {
	tableData.length = 0
	if (formData.relation === '0') {
		let count = 0
		while (count < formData.number) {
			tableData.push(generateCharaInfo(formData))
			count++
		}
	} else {
		const oneSelfParams: CharaInput = {
			age: formData.age,
			sex: formData.sex,
			areaCode: formData.areaCode,
			birthday: formData.birthday,
			number: formData.number,
			relation: '0',
			address: ''
		}
		// 生成自己
		tableData.push(generateCharaInfo(oneSelfParams))
		let count = 0
		while (count < formData.number) {
			const params: CharaInput = {
				age: formData.age,
				sex: formData.sex,
				areaCode: formData.areaCode,
				birthday: formData.birthday,
				number: formData.number,
				relation: formData.relation,
				address: ''
			}
			const relationContext = new RelationContext(params)
			const newParams = relationContext.execute()
			tableData.push(generateCharaInfo(newParams))
			count++
		}
	}
}

const onSubmitWithParty = (): void => {
	const array: Array<string> = ['0', '1', '2', '3']
	generateCharaInfos(array)
}

const onSubmitWithElder = (): void => {
	const array: Array<string> = ['0', '4', '5']
	generateCharaInfos(array)
}

const onSubmitWithBigParty = (): void => {
	const array: Array<string> = ['0', '1', '4', '5', '2', '3', '8', '9']
	generateCharaInfos(array)
}

const generateCharaInfos = (array: Array<string>): void => {
	tableData.length = 0
	const params: CharaInput = {
		age: formData.age,
		sex: formData.sex,
		areaCode: formData.areaCode,
		birthday: formData.birthday,
		number: formData.number,
		relation: '0',
		address: ''
	}
	array.forEach((element) => {
		params.relation = element
		// 生成自己
		const relationContext = new RelationContext(params)
		const newParams = relationContext.execute()
		tableData.push(generateCharaInfo(newParams))
	})
}

const handleGenerateImage = (_name: string, _charaId: string, _sexText: string, _address: string): void => {
	router.push({
		name: 'CharaCard',
		query: {
			name: _name,
			charaId: _charaId,
			sexText: _sexText,
			address: _address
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
	width: 95px;
	margin-bottom: 10px;
}
</style>
