/**
 * 卡面版式（canvas 坐标系 600 × 838）
 *
 * 数值来源：tools/make_card_templates.py 的 LAYOUT（2 倍图 1200 × 1676），
 * 这里统一乘 0.5 得到 canvas 坐标。改卡面时先改生成脚本，再同步这里。
 */
export const CARD_WIDTH = 600
export const CARD_HEIGHT = 838

/** 立绘窗（角色设定卡正面） */
export const PORTRAIT_BOX = { left: 350, top: 116, width: 222, height: 486 }

/** 角色名 / 罗马字 */
export const NAME_POS = { x: 38, y: 172, size: 36 }
export const ROMAN_POS = { x: 39, y: 207, size: 15 }

/** 左列信息行：label 在 x=38，值在 x=136 */
export const INFO_ROWS = {
	labelX: 38,
	valueX: 136,
	race: { y: 260, size: 21, label: '种族' },
	sex: { y: 303, size: 21, label: '性别' },
	birth: { y: 346, size: 21, label: '诞生日' },
	org: { y: 389, size: 21, label: '所属' },
	addr: { y: 432, size: 20, label: '定居地', wrapWidth: 182, lineHeight: 22 }
}

/** 角色编号 */
export const CODE = {
	labelX: 48,
	labelY: 521,
	labelSize: 14,
	valueX: 48,
	valueY: 558,
	valueSize: 23,
	label: '角色编号'
}

/** 页脚双板：制作·社团 / 企划期间 */
export const FOOTERS = [
	{ left: 30, top: 718, width: 147, height: 62, label: '制作·社团' },
	{ left: 186, top: 718, width: 147, height: 62, label: '企划期间' }
]
export const FOOTER_LABEL_SIZE = 13
export const FOOTER_VALUE_SIZE = 16

/** 底部免责小字 */
export const NOTICE = { x: 300, y: 809, size: 11, text: '本卡为虚构设定，仅用于同人创作与角色扮演' }

/** 卡背（异世界来客证/角色设定卡背面共用版式） */
export const BACK_TEXTS = {
	org: { label: '制作·社团', labelX: 103, labelY: 393, valueX: 103, valueY: 426, size: 26, labelSize: 15 },
	life: { label: '企划期间', labelX: 103, labelY: 473, valueX: 103, valueY: 506, size: 22, labelSize: 15 },
	contact: { label: '联络印记', labelX: 103, labelY: 548, valueX: 103, valueY: 576, size: 20, labelSize: 15 }
}

/** 画布统一字体（卡面正文用黑体，编号用 OCR-B 风格等宽） */
export const FONT_STACK = '"黑体", "Microsoft YaHei", sans-serif'
export const FONT_MONO = '"OCR-B 10 BT", "Consolas", monospace'
