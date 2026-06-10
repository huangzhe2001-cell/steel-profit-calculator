const numberFields = [
  'quantity',
  'purchasePrice',
  'salePrice',
  'transportFee',
  'loadingFee',
  'storageFee',
  'otherFee',
  'paymentDays',
  'annualCapitalRate',
  'taxRate',
];

const numberFieldLabels = {
  quantity: '数量',
  purchasePrice: '采购单价',
  salePrice: '销售单价',
  transportFee: '运输费',
  loadingFee: '装卸费',
  storageFee: '仓储费',
  otherFee: '其他杂费',
  paymentDays: '账期天数',
  annualCapitalRate: '年化资金成本率',
  taxRate: '税率',
};

export function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function normalizeOrder(order) {
  return numberFields.reduce(
    (normalized, field) => ({
      ...normalized,
      [field]: Math.max(0, toNumber(order[field])),
    }),
    { ...order },
  );
}

export function validateOrder(order) {
  const normalized = normalizeOrder(order);
  const errors = {};

  numberFields.forEach((field) => {
    const rawValue = Number(order[field]);

    if (Number.isFinite(rawValue) && rawValue < 0) {
      errors[field] = `${numberFieldLabels[field]}不能为负数`;
    }
  });

  if (!normalized.customerName?.trim()) {
    errors.customerName = '请输入客户名称';
  }

  if (!normalized.steelType?.trim()) {
    errors.steelType = '请选择钢材品类';
  }

  if (!errors.quantity && normalized.quantity <= 0) {
    errors.quantity = '数量必须大于 0';
  }

  if (!errors.purchasePrice && normalized.purchasePrice <= 0) {
    errors.purchasePrice = '采购单价必须大于 0';
  }

  if (!errors.salePrice && normalized.salePrice <= 0) {
    errors.salePrice = '销售单价必须大于 0';
  }

  return errors;
}

export function calculateSteelProfit(order) {
  const data = normalizeOrder(order);
  const salesTotal = data.salePrice * data.quantity;
  const purchaseTotal = data.purchasePrice * data.quantity;
  const grossProfit = salesTotal - purchaseTotal;
  const transportTotal = data.transportFee * data.quantity;
  const loadingTotal = data.loadingFee * data.quantity;
  const storageTotal = data.storageFee * data.quantity;
  const totalFees = transportTotal + loadingTotal + storageTotal + data.otherFee;
  const capitalCost = purchaseTotal * (data.annualCapitalRate / 100) * (data.paymentDays / 365);
  const estimatedTax = salesTotal * (data.taxRate / 100);
  const netProfit = salesTotal - purchaseTotal - totalFees - capitalCost;
  const profitPerTon = data.quantity > 0 ? netProfit / data.quantity : 0;
  const profitRate = salesTotal > 0 ? netProfit / salesTotal : 0;
  const logisticsCostPerTon = data.transportFee + data.loadingFee + data.storageFee;
  const otherFeePerTon = data.quantity > 0 ? data.otherFee / data.quantity : 0;
  const totalFeePerTon = data.quantity > 0 ? totalFees / data.quantity : 0;
  const capitalCostPerTon = data.quantity > 0 ? capitalCost / data.quantity : 0;
  const breakEvenSalePrice = data.purchasePrice + totalFeePerTon + capitalCostPerTon;
  const breakEvenSpread = data.salePrice - breakEvenSalePrice;
  const safetyMargin = data.salePrice > 0 ? breakEvenSpread / data.salePrice : 0;

  return {
    salesTotal,
    purchaseTotal,
    grossProfit,
    transportTotal,
    loadingTotal,
    storageTotal,
    totalFees,
    capitalCost,
    estimatedTax,
    netProfit,
    profitPerTon,
    profitRate,
    logisticsCostPerTon,
    otherFeePerTon,
    totalFeePerTon,
    capitalCostPerTon,
    purchaseCostPerTon: data.purchasePrice,
    salesIncomePerTon: data.salePrice,
    breakEvenSalePrice,
    breakEvenSpread,
    safetyMargin,
    status: netProfit >= 0 ? '盈利' : '亏损',
  };
}

export function getPaymentRisk(paymentDays) {
  const days = Math.max(0, toNumber(paymentDays));

  if (days <= 15) {
    return {
      level: 'low',
      label: '低风险',
      tone: 'success',
      description: '账期较短，资金周转压力较小。',
    };
  }

  if (days <= 45) {
    return {
      level: 'medium',
      label: '中等风险',
      tone: 'info',
      description: '账期处于常见区间，建议关注客户回款纪律。',
    };
  }

  if (days <= 60) {
    return {
      level: 'elevated',
      label: '较高风险',
      tone: 'warning',
      description: '账期偏长，需确认授信额度和资金占用成本。',
    };
  }

  return {
    level: 'high',
    label: '高风险',
    tone: 'danger',
    description: '账期超过 60 天，资金占用和回款不确定性较高。',
  };
}

export function getPriceSensitivity(order) {
  const baseResult = calculateSteelProfit(order);
  const scenarios = [
    {
      key: 'sale-up',
      label: '销售单价上涨 10 元/吨',
      adjustedOrder: { ...order, salePrice: toNumber(order.salePrice) + 10 },
    },
    {
      key: 'sale-down',
      label: '销售单价下降 10 元/吨',
      adjustedOrder: { ...order, salePrice: Math.max(0, toNumber(order.salePrice) - 10) },
    },
    {
      key: 'purchase-up',
      label: '采购单价上涨 10 元/吨',
      adjustedOrder: { ...order, purchasePrice: toNumber(order.purchasePrice) + 10 },
    },
    {
      key: 'purchase-down',
      label: '采购单价下降 10 元/吨',
      adjustedOrder: { ...order, purchasePrice: Math.max(0, toNumber(order.purchasePrice) - 10) },
    },
  ];

  return scenarios.map((scenario) => {
    const nextResult = calculateSteelProfit(scenario.adjustedOrder);

    return {
      key: scenario.key,
      label: scenario.label,
      profitChange: nextResult.netProfit - baseResult.netProfit,
      profitPerTonChange: nextResult.profitPerTon - baseResult.profitPerTon,
      nextNetProfit: nextResult.netProfit,
    };
  });
}

export function getRiskAlerts(order, result) {
  const data = normalizeOrder(order);
  const alerts = [];

  if (data.quantity <= 0) {
    alerts.push({ level: 'error', message: '数量必须大于 0，当前结果仅供检查输入。' });
  }

  if (result.profitPerTon < 30) {
    alerts.push({ level: 'warning', message: '每吨利润低于 30 元，利润过低，需重新报价。' });
  }

  if (result.profitRate < 0.01) {
    alerts.push({ level: 'warning', message: '利润率低于 1%，订单风险较高。' });
  }

  const paymentRisk = getPaymentRisk(data.paymentDays);
  if (paymentRisk.level === 'elevated' || paymentRisk.level === 'high') {
    alerts.push({ level: 'warning', message: `${paymentRisk.label}：${paymentRisk.description}` });
  }

  if (result.logisticsCostPerTon > Math.max(80, data.salePrice * 0.02)) {
    alerts.push({ level: 'info', message: '运输、装卸和仓储费用偏高，建议检查物流成本。' });
  }

  if (alerts.length === 0) {
    alerts.push({ level: 'success', message: '当前报价结构较稳定，暂未发现明显风险。' });
  }

  return alerts;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2,
  }).format(toNumber(value));
}

export function formatNumber(value, fractionDigits = 2) {
  return new Intl.NumberFormat('zh-CN', {
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
  }).format(toNumber(value));
}

export function formatPercent(value) {
  return `${formatNumber(toNumber(value) * 100, 2)}%`;
}
