<template>
	<div class="left-form" ref="form">
		<el-form :inline="true" size="default" label-width="90px" label-position="left" label-suffix=":">
			<el-form-item label="姓">
				<el-input v-model="formData.firstName" placeholder="姓" />
			</el-form-item>
			<el-form-item label="名">
				<el-input v-model="formData.lastName" placeholder="名" />
			</el-form-item>
			<el-form-item label="来自世界">
				<el-autocomplete
					v-model="originInput"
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
			<el-form-item label="来客编号">
				<el-input v-model="formData.cardNumber" placeholder="来客编号" @change="onChangeCardNumber" />
			</el-form-item>
			<el-form-item label="性别">
				<el-input v-model="formData.sexText" placeholder="性别" />
			</el-form-item>
			<el-form-item label="企划起期">
				<el-date-picker
					v-model="formData.startDate"
					type="date"
					placeholder="企划起期"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
				/>
			</el-form-item>
			<el-form-item label="企划期间">
				<el-select v-model="formData.validityType" placeholder="企划期间" @change="onChangeValidityType">
					<el-option
						v-for="item in validityTypeOptions"
						:key="item.value"
						:label="item.text"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="企划止期">
				<el-date-picker
					v-model="formData.endDate"
					type="date"
					placeholder="企划止期"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
				/>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="onSubmit">生成</el-button>
				<el-button type="primary" @click="onInit">初始化</el-button>
			</el-form-item>
		</el-form>
	</div>
	<div class="content">
		<div class="image">
			<p class="image__title">卡面</p>
			<canvas class="image__canvas" id="cardFrontCanvas"></canvas>
		</div>
		<div class="image">
			<p class="image__title">卡背</p>
			<canvas class="image__canvas" id="cardBackCanvas"></canvas>
		</div>
	</div>
</template>

<script setup lang="ts">
import CharaConstant from '../../constant/chara'
import { getBirthdayArrayFromCharaId, getSexWithCodeFromCharaId } from '../../utils/CharaUtils'
import * as AssetsUtils from '../../utils/AssetsUtils'
import * as Layout from '../../utils/CardLayout'
import type { IsekaiImageInput } from 'isekaiCard'
import type { Origin, Region } from 'baseModel'
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { pinyin } from 'pinyin-pro'

const props = defineProps({
	firstName: {
		type: String
	},
	lastName: {
		type: String
	},
	cardNumber: {
		type: String
	},
	sexText: {
		type: String
	},
	originText: {
		type: String
	},
	birthday: {
		type: String
	}
})

/** 来客证正面第一行显示的是“来自世界”，版式里这一行的文案由这里覆盖 */
const ORIGIN_LABEL = '来自世界'
/** 来客证正面第四行用英文名占位（来客证没有“所属”） */
const ROMAN_LABEL = '英文名'
/** 编号行 / 左页脚的文案覆盖 */
const CODE_LABEL = '来客编号'
const ACCEPT_AREA_LABEL = '受理地'
const BACK_ORG_LABEL = '英文名'

const getNowDate = (): string => {
	const now = new Date()
	const year = now.getFullYear()
	const month = now.getMonth() + 1
	const date = now.getDate()
	let monthStr = month.toString()
	if (month < 10) {
		monthStr = '0' + month
	}
	let dateStr = date.toString()
	if (date < 10) {
		dateStr = '0' + date
	}
	return `${year}-${monthStr}-${dateStr}`
}

const addDate = (startDate: string, num: number): string => {
	const sDate = new Date(startDate)
	const year = sDate.getFullYear()
	const month = sDate.getMonth() + 1
	const date = sDate.getDate()
	const newYear = year + num
	let monthStr = month.toString()
	if (month < 10) {
		monthStr = '0' + month
	}
	let dateStr = date.toString()
	if (date < 10) {
		dateStr = '0' + date
	}
	return `${newYear}-${monthStr}-${dateStr}`
}

const initFormData = {
	firstName: props.firstName || '',
	lastName: props.lastName || '',
	cardNumber: props.cardNumber || '',
	sexText: props.sexText || '',
	originText: props.originText || '',
	birthday: props.birthday || '',
	validityType: '2',
	startDate: getNowDate(),
	endDate: addDate(getNowDate(), 3)
}

const formData = reactive<IsekaiImageInput>({
	firstName: initFormData.firstName,
	lastName: initFormData.lastName,
	cardNumber: initFormData.cardNumber,
	sexText: initFormData.sexText,
	originText: initFormData.originText,
	birthday: initFormData.birthday,
	validityType: initFormData.validityType,
	startDate: initFormData.startDate,
	endDate: initFormData.endDate
})

const validityTypeOptions = CharaConstant.validityTypeData
const imageData = reactive({
	frontImage: AssetsUtils.CARD_ISEKAI_FRONT,
	backImage: AssetsUtils.CARD_ISEKAI_BACK,
	userImage: AssetsUtils.IMAGE_USER_DEFAULT,
	userMaleImage: AssetsUtils.IMAGE_USER_MALE,
	userFemaleImage: AssetsUtils.IMAGE_USER_FEMALE
})

const reg = /-/g
const dateStr = computed(() => {
	// 4 = 永久有效
	if (formData.validityType === '4') {
		return formData.startDate.replace(reg, '.') + '-永久'
	}
	return formData.startDate.replace(reg, '.') + '-' + formData.endDate.replace(reg, '.')
})

/** 姓名合并成卡面上的中文名 */
const fullName = computed(() => formData.firstName + formData.lastName)

/** 中文名的罗马字（姓与名分别转拼音后用空格拼接） */
const romanName = computed(() => {
	return [formData.firstName, formData.lastName]
		.map((item) => pinyin(item || '', { toneType: 'none' }).toUpperCase())
		.filter((item) => item.length > 0)
		.join(' ')
})

/** 来客编号的前 2 位是受理地码，反查 region.json 得到可读的受理地文案 */
const acceptAreaText = computed(() => {
	const code = (formData.cardNumber || '').substring(1, 3)
	if (!code) {
		return ''
	}
	const region = (AssetsUtils.JSON_REGION as Array<Region>).find((item) => item.code.substring(0, 2) === code)
	return region ? region.name : code
})

/** 卡背的联络印记：IsekaiImageInput 里没有这一项，按来客编号派生一个稳定的值 */
const contactText = computed(() => {
	const seed = (formData.cardNumber || '').replace(/\D/g, '')
	if (seed.length < 8) {
		return ''
	}
	return `星语 ${seed.slice(0, 4)}-${seed.slice(4, 8)}`
})

/** 世界自动补全：输入框是字符串，选中的世界另用一个 ref 保存 */
const originInput = ref(props.originText || '')
const selectedOrigin = ref<Origin | null>(null)
const origins = ref<Array<Origin>>(AssetsUtils.JSON_ORIGIN as Array<Origin>)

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
	selectedOrigin.value = selected
	originInput.value = selected.name + '/' + selected.abbr3
	// 选中的世界是明确的用户意图，直接写入卡面字段
	formData.originText = originInput.value
}

const onChangeCardNumber = (value: string): void => {
	if (value != null && value.length >= 17) {
		formData.sexText = getSexWithCodeFromCharaId(value)
	}
}

const onChangeValidityType = (value: string): void => {
	switch (value) {
		case '1':
			formData.endDate = addDate(formData.startDate, 1)
			break
		case '2':
			formData.endDate = addDate(formData.startDate, 3)
			break
		case '3':
			formData.endDate = addDate(formData.startDate, 5)
			break
		default:
			// 永久有效 / 自定义：清空止期由用户自己决定
			formData.endDate = ''
			break
	}
}

/** 画一行“标签 + 值” */
const drawRow = (
	ctx: CanvasRenderingContext2D,
	label: string,
	value: string,
	y: number,
	size: number,
	valueX: number
) => {
	ctx.fillStyle = '#a8a2c8'
	ctx.font = `normal 300 ${size - 3}px ${Layout.FONT_STACK}`
	ctx.fillText(label, Layout.INFO_ROWS.labelX, y)
	ctx.fillStyle = '#f2f0fa'
	ctx.font = `normal 300 ${size}px ${Layout.FONT_STACK}`
	ctx.fillText(value, valueX, y)
}

const onSubmit = (): void => {
	// 字段为空时才从编号 / 世界里补全。
	// 原实现写的是 formData.length < 8 / || formData.cardNumber / || country，
	// 前两个条件恒为 false/true，第三个把 ref 对象直接赋给了字符串字段。
	if (!formData.sexText && (formData.cardNumber || '').length >= 17) {
		formData.sexText = getSexWithCodeFromCharaId(formData.cardNumber)
	}
	if (!formData.originText && selectedOrigin.value) {
		formData.originText = selectedOrigin.value.name + '/' + selectedOrigin.value.abbr3
	}

	nextTick(() => {
		const photoImage = new Image(30)
		if (formData.sexText.indexOf('男') !== -1) {
			photoImage.src = imageData.userMaleImage || ''
		} else if (formData.sexText.indexOf('女') !== -1) {
			photoImage.src = imageData.userFemaleImage || ''
		} else {
			photoImage.src = imageData.userImage || ''
		}

		// ---------------- 卡面 ----------------
		const front = document.getElementById('cardFrontCanvas') as HTMLCanvasElement
		front.width = Layout.CARD_WIDTH
		front.height = Layout.CARD_HEIGHT
		const ctx = front.getContext('2d')
		if (!ctx) {
			return
		}
		const frontImage = new Image(Layout.CARD_WIDTH * 2)
		frontImage.onload = () => {
			ctx.drawImage(frontImage, 0, 0, front.width, front.height)
			// 立绘
			ctx.drawImage(
				photoImage,
				Layout.PORTRAIT_BOX.left,
				Layout.PORTRAIT_BOX.top,
				Layout.PORTRAIT_BOX.width,
				Layout.PORTRAIT_BOX.height
			)
			// 姓名 / 罗马字
			ctx.fillStyle = '#f2f0fa'
			ctx.font = `normal 400 ${Layout.NAME_POS.size}px ${Layout.FONT_STACK}`
			ctx.fillText(fullName.value, Layout.NAME_POS.x, Layout.NAME_POS.y)
			ctx.fillStyle = '#a8a2c8'
			ctx.font = `normal 300 ${Layout.ROMAN_POS.size}px ${Layout.FONT_MONO}`
			ctx.fillText(romanName.value, Layout.ROMAN_POS.x, Layout.ROMAN_POS.y)
			// 信息行：第一行是「来自世界」，最后一行（定居地）来客证上不需要重复展示，跳过
			const rows = Layout.INFO_ROWS
			drawRow(ctx, ORIGIN_LABEL, formData.originText, rows.race.y, rows.race.size, rows.valueX)
			drawRow(ctx, rows.sex.label, formData.sexText, rows.sex.y, rows.sex.size, rows.valueX)
			const birth = getBirthdayArrayFromCharaId(formData.cardNumber)
			drawRow(
				ctx,
				rows.birth.label,
				`${birth[0]}-${birth[1].padStart(2, '0')}-${birth[2].padStart(2, '0')}`,
				rows.birth.y,
				rows.birth.size,
				rows.valueX
			)
			drawRow(ctx, ROMAN_LABEL, romanName.value, rows.org.y, rows.org.size, rows.valueX)
			// 来客编号
			ctx.fillStyle = '#a8a2c8'
			ctx.font = `normal 300 ${Layout.CODE.labelSize}px ${Layout.FONT_STACK}`
			ctx.fillText(CODE_LABEL, Layout.CODE.labelX, Layout.CODE.labelY)
			ctx.fillStyle = '#f2f0fa'
			ctx.font = `normal 400 ${Layout.CODE.valueSize}px ${Layout.FONT_MONO}`
			ctx.fillText(formData.cardNumber, Layout.CODE.valueX, Layout.CODE.valueY)
			// 页脚双板：左「受理地」、右「企划期间」
			const footerTexts = [
				{ label: ACCEPT_AREA_LABEL, value: acceptAreaText.value },
				{ label: Layout.FOOTERS[1].label, value: dateStr.value }
			]
			Layout.FOOTERS.forEach((box, index) => {
				const footer = footerTexts[index]
				ctx.fillStyle = '#a8a2c8'
				ctx.font = `normal 300 ${Layout.FOOTER_LABEL_SIZE}px ${Layout.FONT_STACK}`
				ctx.fillText(footer.label, box.left + 9, box.top + 14)
				ctx.fillStyle = '#f2f0fa'
				ctx.font = `normal 300 ${Layout.FOOTER_VALUE_SIZE}px ${Layout.FONT_STACK}`
				ctx.fillText(footer.value || '', box.left + 9, box.top + 40)
			})
			// 免责小字
			ctx.fillStyle = '#8b86a8'
			ctx.font = `normal 300 ${Layout.NOTICE.size}px ${Layout.FONT_STACK}`
			ctx.textAlign = 'center'
			ctx.fillText(Layout.NOTICE.text, Layout.NOTICE.x, Layout.NOTICE.y)
			ctx.textAlign = 'left'
		}
		frontImage.src = imageData.frontImage || ''

		// ---------------- 卡背 ----------------
		const back = document.getElementById('cardBackCanvas') as HTMLCanvasElement
		back.width = Layout.CARD_WIDTH
		back.height = Layout.CARD_HEIGHT
		const backCtx = back.getContext('2d')
		if (!backCtx) {
			return
		}
		const backImage = new Image(Layout.CARD_WIDTH * 2)
		backImage.onload = () => {
			backCtx.drawImage(backImage, 0, 0, back.width, back.height)
			const values: Record<string, string> = {
				org: romanName.value,
				life: dateStr.value,
				contact: contactText.value
			}
			backCtx.textAlign = 'left'
			Object.keys(Layout.BACK_TEXTS).forEach((key) => {
				const cfg = Layout.BACK_TEXTS[key as keyof typeof Layout.BACK_TEXTS]
				const label = key === 'org' ? BACK_ORG_LABEL : cfg.label
				backCtx.fillStyle = '#a8a2c8'
				backCtx.font = `normal 300 ${cfg.labelSize}px ${Layout.FONT_STACK}`
				backCtx.fillText(label, cfg.labelX, cfg.labelY)
				backCtx.fillStyle = '#f2f0fa'
				backCtx.font = `normal 300 ${cfg.size}px ${Layout.FONT_STACK}`
				backCtx.fillText(values[key] || '', cfg.valueX, cfg.valueY)
			})
		}
		backImage.src = imageData.backImage || ''
	})
}

const onInit = (): void => {
	formData.firstName = initFormData.firstName
	formData.lastName = initFormData.lastName
	formData.cardNumber = initFormData.cardNumber
	formData.originText = initFormData.originText
	formData.sexText = initFormData.sexText
	formData.birthday = initFormData.birthday
	formData.validityType = initFormData.validityType
	formData.startDate = initFormData.startDate
	formData.endDate = initFormData.endDate
	// 世界与性别是从下拉/编号推导出来的，重置时必须一起还原
	originInput.value = initFormData.originText
	selectedOrigin.value = null
	onChangeCardNumber(formData.cardNumber)
}

onMounted(() => {
	onChangeCardNumber(props.cardNumber || '')
	nextTick(() => {
		onSubmit()
	})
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
