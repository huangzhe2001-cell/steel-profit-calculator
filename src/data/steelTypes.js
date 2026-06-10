export const steelTypePresets = {
  螺纹钢: {
    unit: '吨',
    isCoil: false,
    quoteBySpec: true,
    note: '常见按直径、材质和钢厂资源报价，工程项目订单需重点关注账期和到货批次。',
  },
  镀锌板: {
    unit: '吨',
    isCoil: true,
    quoteBySpec: true,
    note: '常见按厚度、宽度、锌层和表面要求报价，卷板订单需关注开平、包装和运输损耗。',
  },
  镀锌镁板: {
    unit: '吨',
    isCoil: true,
    quoteBySpec: true,
    note: '耐腐蚀性能要求较多，报价时需确认镁铝锌层、用途和交付标准。',
  },
  冷轧板: {
    unit: '吨',
    isCoil: true,
    quoteBySpec: true,
    note: '价格对规格、表面等级和钢厂牌号较敏感，适合单独核算加工与仓储费用。',
  },
  热轧卷: {
    unit: '吨',
    isCoil: true,
    quoteBySpec: true,
    note: '行情波动较快，大吨位订单建议同步做采购价敏感性分析。',
  },
  型材: {
    unit: '吨',
    isCoil: false,
    quoteBySpec: true,
    note: '常见按型号、长度、材质和支数换算报价，物流装卸成本通常更需要单独核对。',
  },
};

export const steelTypes = Object.keys(steelTypePresets);

export function getSteelTypePreset(type) {
  return steelTypePresets[type] ?? {
    unit: '吨',
    isCoil: false,
    quoteBySpec: true,
    note: '暂无该品类预设，请按实际合同条款核对报价口径。',
  };
}
