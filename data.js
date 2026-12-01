/* 演示数据：摘自《延期环节查询页面-需求》验收样例，非实时 ERP */
const DEMO_QUERY_DATE = "2026-12-01";

const LIST_COLUMNS = [
  "订单号", "客户", "客户采购单号", "下单日", "交货日", "行号", "物料编码", "品名", "规格", "牌号",
  "数量", "已出库", "逾期天数", "未出库差额", "计划完成日", "生产入库", "发货出库", "主环节",
  "库存", "库存满足差额"
];

const LINES = [
  {
    id: "F01SO26082407-1",
    orderNo: "F01SO26082407",
    customer: "德莱赛（演示）",
    customerPo: "PO-DEMO-01",
    orderDate: "2026-08-24",
    deliveryDate: "2026-09-02",
    lineNo: 1,
    materialCode: "P01Y08774",
    productName: "压缩弹簧",
    productSpec: "2.5*12*40*8",
    ph: "60Si2MnA",
    qty: 1,
    shipped: 0,
    overdueDays: 90,
    shortfall: 1,
    planFinish: "",
    prodReceipt: "",
    shipOut: "",
    purchaseReceipt: "",
    mainStage: "无生产订单",
    stockQty: 2,
    stockOk: "满足",
    reason: "交货日 2026-09-02。最上游原因是无生产订单。详情里没有这张销售单的生产排产。即时库存 2。已出库 0，未出库差额 1。",
    showDefault: true,
    order: {
      tabs: {
        销售订单: [{ 行号: 1, 物料: "P01Y08774", 数量: 1, 交货日: "2026-09-02", 状态: "已审核" }],
        生产排产: [],
        生产入库: [],
        发货出库: [],
        流程节点: ["新增销售订单", "审核销售订单"]
      },
      otherUnfinished: []
    }
  },
  {
    id: "F01SO26090414-1",
    orderNo: "F01SO26090414",
    customer: "福斯流体（演示）",
    customerPo: "4501888801",
    orderDate: "2026-09-04",
    deliveryDate: "2026-09-11",
    lineNo: 1,
    materialCode: "P02Y00192",
    productName: "扭簧",
    productSpec: "1.2*8*25",
    ph: "SWC",
    qty: 2,
    shipped: 0,
    overdueDays: 81,
    shortfall: 2,
    planFinish: "2026-09-08",
    prodReceipt: "已入 0/2",
    shipOut: "F01SD26091520 已退",
    purchaseReceipt: "",
    mainStage: "生产入库",
    stockQty: 0,
    stockOk: "不满足",
    reason: "交货日 2026-09-11。最上游原因是生产入库。生产单 F0126090412，计划完成日 2026-09-08。交货日前生产入库未达到订单数量；入库 F01RK26091525 在 2026-09-15，数量 2。已出库 0（曾发 2，退货 F01XSTH26101201 扣回）。未出库差额 2。",
    showDefault: true,
    order: {
      tabs: {
        销售订单: [
          { 行号: 1, 物料: "P02Y00192", 数量: 2, 交货日: "2026-09-11", 状态: "已审核" },
          { 行号: 2, 物料: "P02Y00192", 数量: 1, 交货日: "2026-09-11", 状态: "已审核" }
        ],
        生产排产: [{ 生产单: "F0126090412", 物料: "P02Y00192", 计划完成: "2026-09-08", 状态: "已完成" }],
        生产入库: [{ 入库单: "F01RK26091525", 日期: "2026-09-15", 数量: 2 }],
        发货出库: [{ 出库单: "F01SD26091520", 日期: "2026-09-15", 数量: 2 }, { 退货单: "F01XSTH26101201", 日期: "2026-10-12", 数量: -2 }],
        流程节点: ["审核", "生产入库", "发货出库", "销售退货"]
      },
      otherUnfinished: [{ 行号: 2, 物料: "P02Y00192", 未出库差额: 1 }]
    }
  },
  {
    id: "F01SO26092805-1",
    orderNo: "F01SO26092805",
    customer: "苏州纽威（演示）",
    customerPo: "4501900101",
    orderDate: "2026-09-28",
    deliveryDate: "2026-10-20",
    lineNo: 1,
    materialCode: "P1200415",
    productName: "波形弹簧",
    productSpec: "定制",
    ph: "17-7PH",
    qty: 232,
    shipped: 120,
    overdueDays: 42,
    shortfall: 112,
    planFinish: "2026-10-18",
    prodReceipt: "2026-10-06",
    shipOut: "2026-10-19",
    purchaseReceipt: "",
    mainStage: "发货出库",
    stockQty: 88,
    stockOk: "不满足",
    reason: "交货日 2026-10-20。最上游原因是发货出库。交货日前生产入库已达到订单数量。出库 F01SD26102013 在 2026-10-19，本行归入 120。已出库 120，未出库差额 112。",
    showDefault: true,
    order: {
      tabs: {
        销售订单: [
          { 行号: 1, 物料: "P1200415", 数量: 232, 交货日: "2026-10-20" },
          { 行号: 2, 物料: "P1200790", 数量: 468, 交货日: "2026-10-20" }
        ],
        生产排产: [{ 生产单: "F0126092808", 物料: "P1200415", 计划完成: "2026-10-18" }],
        生产入库: [{ 入库单: "F01RK26100601", 日期: "2026-10-06", 数量: 600 }],
        发货出库: [{ 出库单: "F01SD26102013", 日期: "2026-10-19", 数量: 120, 备注: "按行号归到第 1 行" }],
        流程节点: ["审核", "排产", "入库", "部分出库"]
      },
      otherUnfinished: [{ 行号: 2, 物料: "P1200790", 未出库差额: 180 }]
    }
  },
  {
    id: "F01SO26103101-1",
    orderNo: "F01SO26103101",
    customer: "内测客户 A",
    customerPo: "TEST-1031",
    orderDate: "2026-10-28",
    deliveryDate: "2026-11-02",
    lineNo: 1,
    materialCode: "F01P10168",
    productName: "碟形弹簧",
    productSpec: "4.5*48*79.38*7.03",
    ph: "50CrVA",
    qty: 50,
    shipped: 0,
    overdueDays: 0,
    shortfall: 50,
    planFinish: "",
    prodReceipt: "",
    shipOut: "",
    purchaseReceipt: "",
    mainStage: "无生产订单",
    stockQty: 12,
    stockOk: "不满足",
    reason: "交货日 2026-11-02。最上游原因是无生产订单。详情里没有这张销售单的生产排产，也没有按规则对上的唯一采购单。已出库 0，未出库差额 50。",
    showDefault: true,
    order: {
      tabs: {
        销售订单: [{ 行号: 1, 物料: "F01P10168", 数量: 50, 交货日: "2026-11-02" }],
        生产排产: [],
        生产入库: [],
        发货出库: [],
        流程节点: ["新增", "审核"]
      },
      otherUnfinished: []
    }
  },
  {
    id: "F01SO26101015-1",
    orderNo: "F01SO26101015",
    customer: "验收样例",
    customerPo: "SAMPLE-1015",
    orderDate: "2026-10-08",
    deliveryDate: "2026-10-12",
    lineNo: 1,
    materialCode: "F01P120051",
    productName: "碟形弹簧",
    productSpec: "10*5.2*0.35",
    ph: "631",
    qty: 1,
    shipped: 1,
    overdueDays: "",
    shortfall: "—",
    planFinish: "2026-10-12",
    prodReceipt: "2026-10-16",
    shipOut: "2026-10-16",
    purchaseReceipt: "",
    mainStage: "",
    stockQty: 0,
    stockOk: "—",
    reason: "交货日 2026-10-12。最上游原因是生产入库。生产单 F0126101012，计划完成日 2026-10-12。生产入库 F01RK26101615 在 2026-10-16。发货出库同日完成。查询时已出完，主环节留空。",
    showDefault: false,
    order: {
      tabs: {
        销售订单: [{ 行号: 1, 物料: "F01P120051", 数量: 1, 交货日: "2026-10-12" }],
        生产排产: [{ 生产单: "F0126101012", 计划完成: "2026-10-12" }],
        生产入库: [{ 入库单: "F01RK26101615", 日期: "2026-10-16", 数量: 1 }],
        发货出库: [{ 出库单: "F01SD26101645", 日期: "2026-10-16", 数量: 1 }],
        流程节点: ["审核", "排产", "入库晚", "出库完成"]
      },
      otherUnfinished: []
    }
  },
  {
    id: "F01SO26091112-1",
    orderNo: "F01SO26091112",
    customer: "验收样例",
    customerPo: "SAMPLE-0911",
    orderDate: "2026-09-11",
    deliveryDate: "2026-10-15",
    lineNo: 1,
    materialCode: "P16Y06366",
    productName: "弹性挡圈",
    productSpec: "3.3*66.925/60.325*0.508",
    ph: "65Mn",
    qty: 1000,
    shipped: 1000,
    overdueDays: "",
    shortfall: "—",
    planFinish: "2026-11-28",
    prodReceipt: "2026-09-30",
    shipOut: "2026-10-19",
    purchaseReceipt: "",
    mainStage: "",
    stockQty: 415,
    stockOk: "—",
    reason: "交货日 2026-10-15。最上游原因是发货出库。交货日前生产入库已达到订单数量（F01RK26093004、F01RK26101201）。出库 F01SD26101915 在 2026-10-19。已出完，主环节留空。",
    showDefault: false,
    order: {
      tabs: {
        销售订单: [{ 行号: 1, 物料: "P16Y06366", 数量: 1000, 交货日: "2026-10-15" }],
        生产排产: [{ 生产单: "F0126091107", 计划完成: "2026-11-28" }],
        生产入库: [
          { 入库单: "F01RK26093004", 日期: "2026-09-30", 数量: 1200 },
          { 入库单: "F01RK26101201", 日期: "2026-10-12", 数量: 1215 }
        ],
        发货出库: [{ 出库单: "F01SD26101915", 日期: "2026-10-19", 数量: 1000 }],
        流程节点: ["审核", "入库提前", "计划日晚", "出库晚"]
      },
      otherUnfinished: []
    }
  }
];

function findLine(orderNo, lineNo) {
  return LINES.find((row) => row.orderNo === orderNo && row.lineNo === Number(lineNo));
}