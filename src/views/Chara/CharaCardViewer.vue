<template>
	<div class="left-form" ref="form">
		<el-form :inline="true" size="default" label-width="90px" label-position="left" label-suffix=":">
			<el-form-item label="角色名">
				<el-input v-model="formData.name" placeholder="角色名" />
			</el-form-item>
			<el-form-item label="种族">
				<el-input v-model="formData.race" placeholder="人类 / 精灵 / 兽人…" />
			</el-form-item>
			<el-form-item label="角色编号">
				<el-input v-model="formData.charaId" placeholder="角色编号" @change="onChangeCharaId" />
			</el-form-item>
			<el-form-item label="性别">
				<el-input v-model="formData.sexText" placeholder="性别" />
			</el-form-item>
			<el-form-item label="定居地">
				<el-input v-model="formData.address" placeholder="定居地" />
			</el-form-item>
			<el-form-item label="所属">
				<el-input v-model="formData.office" placeholder="所属团体 / 制作社团" />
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
import { getBirthdayArrayFromCharaId, getSexFromCharaId } from '../../utils/CharaUtils'
import * as AssetsUtils from '../../utils/AssetsUtils'
import * as Layout from '../../utils/CardLayout'
import type { CharaImageInput } from 'charaCard'
import { computed, nextTick, onMounted, reactive } from 'vue'
import { pinyin } from 'pinyin-pro'

const props = defineProps({
	name: {
		type: String
	},
	charaId: {
		type: String
	},
	sexText: {
		type: String
	},
	address: {
		type: String
	}
})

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
	name: props.name || '',
	race: '人类',
	charaId: props.charaId || '',
	sexText: props.sexText || '',
	address: props.address || '',
	office: '星见学园 美术部',
	validityType: '2',
	startDate: getNowDate(),
	endDate: addDate(getNowDate(), 3)
}

const formData = reactive<CharaImageInput>({
	name: initFormData.name,
	race: initFormData.race,
	charaId: initFormData.charaId,
	sexText: initFormData.sexText,
	address: initFormData.address,
	office: initFormData.office,
	validityType: initFormData.validityType,
	startDate: initFormData.startDate,
	endDate: initFormData.endDate
})

const validityTypeOptions = CharaConstant.validityTypeData
const imageData = reactive({
	frontImage: AssetsUtils.CARD_CHARA_FRONT,
	backImage: AssetsUtils.CARD_CHARA_BACK,
	userImage: AssetsUtils.IMAGE_USER_DEFAULT,
	userMaleImage: AssetsUtils.IMAGE_USER_MALE,
	userFemaleImage: AssetsUtils.IMAGE_USER_FEMALE
})

/* eslint-disable */
const reg = /\-/g
const dateStr = computed(() => {
	// 4 = 永久有效
	if (formData.validityType === '4') {
		return formData.startDate.replace(reg, '.') + '-永久'
	}
	return formData.startDate.replace(reg, '.') + '-' + formData.endDate.replace(reg, '.')
})

const onChangeCharaId = (value: string): void => {
	if (value != null && value.length === 18) {
		const sex = getSexFromCharaId(value)
		formData.sexText = CharaConstant.getSexByValue(sex)?.text as string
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

/** 按宽度换行（定居地之类可能较长） */
const drawWrapped = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
	let line = ''
	let lineIndex = 0
	for (let i = 0; i < text.length; i++) {
		const next = line + text[i]
		if (ctx.measureText(next).width > maxWidth && line.length > 0) {
			ctx.fillText(line, x, y + lineIndex * lineHeight)
			line = text[i]
			lineIndex++
		} else {
			line = next
		}
	}
	if (line.length > 0) {
		ctx.fillText(line, x, y + lineIndex * lineHeight)
	}
}

const onSubmit = (): void => {
	if (!formData.contact) {
		// 卡背需要一个联络方式，表单里没有这一项，按编号派生一个稳定的联络印记
		const seed = (formData.charaId || '110101199506153216').replace(/\D/g, '')
		formData.contact = `星语 ${seed.slice(0, 4)}-${seed.slice(4, 8)}`
	}

	nextTick(() => {
		const photoImage = new Image(30)
		if (formData.sexText === '男') {
			photoImage.src = imageData.userMaleImage || ''
		} else if (formData.sexText === '女') {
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
			// 角色名 / 罗马字
			ctx.fillStyle = '#f2f0fa'
			ctx.font = `normal 400 ${Layout.NAME_POS.size}px ${Layout.FONT_STACK}`
			ctx.fillText(formData.name, Layout.NAME_POS.x, Layout.NAME_POS.y)
			ctx.fillStyle = '#a8a2c8'
			ctx.font = `normal 300 ${Layout.ROMAN_POS.size}px ${Layout.FONT_MONO}`
			ctx.fillText(romanName.value, Layout.ROMAN_POS.x, Layout.ROMAN_POS.y)
			// 信息行
			const rows = Layout.INFO_ROWS
			drawRow(ctx, rows.race.label, formData.race, rows.race.y, rows.race.size, rows.valueX)
			drawRow(ctx, rows.sex.label, formData.sexText, rows.sex.y, rows.sex.size, rows.valueX)
			const birth = getBirthdayArrayFromCharaId(formData.charaId)
			drawRow(
				ctx,
				rows.birth.label,
				`${birth[0]}-${birth[1].padStart(2, '0')}-${birth[2].padStart(2, '0')}`,
				rows.birth.y,
				rows.birth.size,
				rows.valueX
			)
			drawRow(ctx, rows.org.label, formData.office, rows.org.y, rows.org.size, rows.valueX)
			ctx.fillStyle = '#a8a2c8'
			ctx.font = `normal 300 ${rows.addr.size - 3}px ${Layout.FONT_STACK}`
			ctx.fillText(rows.addr.label, rows.labelX, rows.addr.y)
			ctx.fillStyle = '#f2f0fa'
			ctx.font = `normal 300 ${rows.addr.size}px ${Layout.FONT_STACK}`
			drawWrapped(ctx, formData.address, rows.valueX, rows.addr.y, rows.addr.wrapWidth, rows.addr.lineHeight)
			// 角色编号
			ctx.fillStyle = '#a8a2c8'
			ctx.font = `normal 300 ${Layout.CODE.labelSize}px ${Layout.FONT_STACK}`
			ctx.fillText(Layout.CODE.label, Layout.CODE.labelX, Layout.CODE.labelY)
			ctx.fillStyle = '#f2f0fa'
			ctx.font = `normal 400 ${Layout.CODE.valueSize}px ${Layout.FONT_MONO}`
			ctx.fillText(formData.charaId, Layout.CODE.valueX, Layout.CODE.valueY)
			// 页脚双板
			const footerValues = [formData.office, dateStr.value]
			Layout.FOOTERS.forEach((box, index) => {
				ctx.fillStyle = '#a8a2c8'
				ctx.font = `normal 300 ${Layout.FOOTER_LABEL_SIZE}px ${Layout.FONT_STACK}`
				ctx.fillText(box.label, box.left + 9, box.top + 14)
				ctx.fillStyle = '#f2f0fa'
				ctx.font = `normal 300 ${Layout.FOOTER_VALUE_SIZE}px ${Layout.FONT_STACK}`
				ctx.fillText(footerValues[index] || '', box.left + 9, box.top + 40)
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
				org: formData.office,
				life: dateStr.value,
				contact: formData.contact || ''
			}
			backCtx.textAlign = 'left'
			Object.keys(Layout.BACK_TEXTS).forEach((key) => {
				const cfg = Layout.BACK_TEXTS[key as keyof typeof Layout.BACK_TEXTS]
				backCtx.fillStyle = '#a8a2c8'
				backCtx.font = `normal 300 ${cfg.labelSize}px ${Layout.FONT_STACK}`
				backCtx.fillText(cfg.label, cfg.labelX, cfg.labelY)
				backCtx.fillStyle = '#f2f0fa'
				backCtx.font = `normal 300 ${cfg.size}px ${Layout.FONT_STACK}`
				backCtx.fillText(values[key] || '', cfg.valueX, cfg.valueY)
			})
		}
		backImage.src = imageData.backImage || ''
	})
}

const romanName = computed(() => {
	// 角色名的罗马字（拼音大写），显示在卡面角色名下方
	return pinyin(formData.name || '', { toneType: 'none' }).toUpperCase()
})

const onInit = (): void => {
	formData.name = initFormData.name
	formData.race = initFormData.race
	formData.charaId = initFormData.charaId
	formData.address = initFormData.address
	formData.office = initFormData.office
	formData.validityType = initFormData.validityType
	formData.startDate = initFormData.startDate
	formData.endDate = initFormData.endDate
	// 性别是从角色编号推导出来的，重置时必须一起还原
	formData.sexText = initFormData.sexText
	onChangeCharaId(formData.charaId)
}

onMounted(() => {
	onChangeCharaId(props.charaId || '')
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
