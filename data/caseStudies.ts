
export interface FinancialYear {
  year: string;
  revenue: number;
  revenueGrowth: number;
  netIncome: number;
  netIncomeGrowth: number;
  operatingCashFlow: number;
  roe: number;
  grossMargin: number;
  debtToEquity: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  description: string;
  industry: string;
  financials: FinancialYear[];
  clues: string[];
  realIdentity: string;
  outcome: string;
  keyLesson: string;
  questions: {
    id: string;
    text: string;
    options: {
      id: string;
      text: string;
      isCorrect: boolean;
      explanation: string;
      trait?: string;
    }[];
  }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-001",
    title: "完美的增长曲线？",
    subtitle: "一家看起来无懈可击的高科技咖啡连锁店。",
    difficulty: 2,
    industry: "消费连锁",
    description: "这家公司成立仅2年，通过疯狂的补贴和开店，迅速占领了市场。管理层宣称拥有独特的数据驱动技术，能够将单店运营成本降到极致。财报显示，营收和利润都在爆炸式增长。",
    clues: [
      "管理层强调'互联网思维'和'流量池'。",
      "公司正在进行新一轮巨额融资。",
      "门店里经常排队，但很多人是用免费券购买的。"
    ],
    financials: [
      { year: "2017", revenue: 10, revenueGrowth: 0, netIncome: -5, netIncomeGrowth: 0, operatingCashFlow: -8, roe: -20, grossMargin: 30, debtToEquity: 10 },
      { year: "2018", revenue: 150, revenueGrowth: 1400, netIncome: -20, netIncomeGrowth: -300, operatingCashFlow: -50, roe: -15, grossMargin: 40, debtToEquity: 20 },
      { year: "2019 (Q3)", revenue: 800, revenueGrowth: 433, netIncome: 100, netIncomeGrowth: 600, operatingCashFlow: -200, roe: 10, grossMargin: 60, debtToEquity: 50 }
    ],
    realIdentity: "瑞幸咖啡 (2019年暴雷前夕)",
    outcome: "2020年4月，公司自曝虚假交易22亿元。股价一夜暴跌80%，随后退市。这起造假案震惊全球资本市场。",
    keyLesson: "利润可以造假，但现金流很难撒谎。当一家公司利润暴涨，但经营性现金流持续大幅流出时，这是巨大的财务造假红旗（Red Flag）。",
    questions: [
      {
        id: "q1",
        text: "【第一关：常识质疑】这家公司宣称'买一送一'还能保持高毛利，且单店盈利极快。这符合餐饮业的常识吗？",
        options: [
          { id: "opt1", text: "符合，因为它是互联网公司，有规模效应。", isCorrect: false, explanation: "咖啡豆和牛奶的成本是物理存在的，规模效应无法违背物理定律。", trait: "gullible" },
          { id: "opt2", text: "不符合，低价策略必然牺牲毛利，除非有'魔法'。", isCorrect: true, explanation: "正确。商业模式的不可能三角（低价、高利、快扩张）是基本常识。", trait: "skeptic" }
        ]
      },
      {
        id: "q2",
        text: "【第二关：实地调研】我们在门店蹲点数人头，发现实际取餐量只有 APP 显示订单量的一半。这意味着什么？",
        options: [
          { id: "opt1", text: "可能是外卖单太多了，没看到。", isCorrect: false, explanation: "外卖骑手也是要进店取餐的。", trait: "optimist" },
          { id: "opt2", text: "公司可能在'跳号'（虚增订单量）。", isCorrect: true, explanation: "正确。这是最直接的造假手段，为了让单店模型看起来很美。", trait: "forensic_accountant" }
        ]
      },
      {
        id: "q3",
        text: "【第三关：客单价之谜】财报显示平均每杯咖啡卖 15 元，但满大街都是 1.8 折券（实际支付约 10 元）。中间的差价去哪了？",
        options: [
          { id: "opt1", text: "可能是有人买了没喝。", isCorrect: false, explanation: "这解释不了数以亿计的差额。" },
          { id: "opt2", text: "公司虚增了客单价，从而虚增了总收入。", isCorrect: true, explanation: "正确。量是假的，价也是假的，那收入自然全是泡沫。", trait: "detail_oriented" }
        ]
      },
      {
        id: "q4",
        text: "【第四关：成本转移】虽然咖啡卖得便宜，但它的广告费和原材料成本似乎由另一家'不相关的公司'支付了。这叫什么？",
        options: [
          { id: "opt1", text: "体外循环（关联交易）。", isCorrect: true, explanation: "正确。利用关联方承担成本，从而把亏损藏在表外，美化上市公司的报表。", trait: "moat_hunter" },
          { id: "opt2", text: "战略合作伙伴支持。", isCorrect: false, explanation: "天下没有免费的午餐，只有利益交换。", trait: "naive" }
        ]
      },
      {
        id: "q5",
        text: "【第五关：资产负债表】公司账上趴着几十亿现金，为什么还要不停地发债融资？而且利息收入低得可怜？",
        options: [
          { id: "opt1", text: "为了未来的大收购做准备。", isCorrect: false, explanation: "通常不需要这么急迫且高成本的融资。" },
          { id: "opt2", text: "存贷双高（现金可能是假的）。", isCorrect: true, explanation: "正确。如果钱是真的，为什么要借高利贷？除非钱被冻结了，或者是假的。", trait: "prudent_investor" }
        ]
      },
      {
        id: "q6",
        text: "【第六关：最终裁决】基于以上发现，现在的 50 倍 PE 估值，你认为合理价格应该是多少？",
        options: [
          { id: "opt1", text: "归零（价值为0）。", isCorrect: true, explanation: "正确。一家靠造假维持的公司，其股权价值最终将归零。", trait: "value_investor" },
          { id: "opt2", text: "跌一半差不多了。", isCorrect: false, explanation: "造假股没有底。", trait: "speculative" }
        ]
      }
    ]
  },
  {
    id: "case-002",
    title: "周期之巅的诱惑",
    subtitle: "市盈率只有5倍的行业龙头，便宜吗？",
    difficulty: 3,
    industry: "有色金属",
    description: "这是一家全球领先的铜矿企业。过去两年，由于全球经济复苏，铜价大涨，公司赚得盆满钵满。现在的市盈率（PE）只有5倍，股息率高达8%。看起来是典型的'低估值高分红'价值股。",
    clues: ["分析师都在预测铜价将继续上涨。", "公司正在大规模扩产，收购海外矿山。", "过去10年，该公司的平均PE是15倍，现在只有5倍。"],
    financials: [
      { year: "T-2", revenue: 500, revenueGrowth: 10, netIncome: 20, netIncomeGrowth: 5, operatingCashFlow: 50, roe: 5, grossMargin: 15, debtToEquity: 60 },
      { year: "T-1", revenue: 800, revenueGrowth: 60, netIncome: 150, netIncomeGrowth: 650, operatingCashFlow: 200, roe: 25, grossMargin: 35, debtToEquity: 50 },
      { year: "Current", revenue: 1200, revenueGrowth: 50, netIncome: 400, netIncomeGrowth: 166, operatingCashFlow: 500, roe: 40, grossMargin: 50, debtToEquity: 40 }
    ],
    realIdentity: "江西铜业 (2007年或2011年高点)",
    outcome: "随后全球经济放缓，铜价腰斩。公司净利润在两年内下降了80%。股价虽然PE很低，但因为E（盈利）暴跌，股价也随之暴跌70%。",
    keyLesson: "周期股的估值陷阱：'高市盈率买入，低市盈率卖出'。当周期股业绩最好、PE最低的时候，往往是行业的顶点。此时看似便宜，实则极贵。",
    questions: [
      { id: "q1", text: "【第一关：估值陷阱】当前 PE（市盈率）只有 5 倍，是历史最低水平。这通常意味着什么？", options: [
        { id: "opt1", text: "极度低估，买入良机。", isCorrect: false, explanation: "对于周期股，PE 最低时往往是行业最繁荣、盈利最高的时候，反而是危险信号。", trait: "value_trap_victim" },
        { id: "opt2", text: "盈利处于历史高位，未来大概率下滑。", isCorrect: true, explanation: "正确。周期股的 PE 分母（盈利）波动巨大。现在的高盈利无法持续，一旦铜价下跌，PE 会瞬间变高。", trait: "cyclical_investor" }
      ]},
      { id: "q2", text: "【第二关：供需分析】分析师都在预测铜价将继续上涨，理由是全球经济复苏。你作为反向投资者，应该关注什么？", options: [
        { id: "opt1", text: "需求端的持续增长。", isCorrect: false, explanation: "需求很难预测且容易反转。" },
        { id: "opt2", text: "供给端的产能扩张。", isCorrect: true, explanation: "正确。公司和同行都在'大规模扩产'，这通常是供给过剩的前兆。矿山建设周期长，投产之时往往是价格崩盘之日。", trait: "supply_side_analyst" }
      ]},
      { id: "q3", text: "【第三关：现金流验证】虽然利润暴增，但公司的经营性现金流并没有同比例增长，为什么？", options: [
        { id: "opt1", text: "因为应收账款增加了。", isCorrect: false, explanation: "这只是表象。" },
        { id: "opt2", text: "因为公司把赚来的钱又投进去了（高资本开支）。", isCorrect: true, explanation: "正确。为了扩产，公司需要购买昂贵的设备和矿山。这就是周期股的'资本诅咒'——赚的钱留不下。", trait: "cash_flow_king" }
      ]},
      { id: "q4", text: "【第四关：股息率诱惑】8% 的股息率看起来很诱人，但买入前必须确认什么？", options: [
        { id: "opt1", text: "公司是否承诺明年继续发这么多。", isCorrect: false, explanation: "承诺没用，没钱发不出来。" },
        { id: "opt2", text: "明年的盈利是否能维持，从而支撑分红。", isCorrect: true, explanation: "正确。如果明年铜价腰斩，利润归零，分红自然也就没了。这个 8% 是'后视镜'里的数字。", trait: "prudent_investor" }
      ]},
      { id: "q5", text: "【第五关：操作策略】对于这类强周期股，最佳的买入时机是？", options: [
        { id: "opt1", text: "全行业亏损，PE 为负或极高时。", isCorrect: true, explanation: "正确。在行业寒冬，产能出清，没人敢买的时候买入；在行业繁荣，人人谈论铜价时卖出。", trait: "contrarian" },
        { id: "opt2", text: "分析师一致看好，给出'强烈推荐'评级时。", isCorrect: false, explanation: "分析师往往在景气高点最乐观，那是卖出信号。", trait: "trend_follower" }
      ]}
    ]
  },
  {
    id: "case-003",
    title: "夕阳下的帝国",
    subtitle: "低估值、高分红的传媒巨头，是陷阱还是馅饼？",
    difficulty: 3,
    industry: "传统传媒",
    description: "一家老牌报业和有线电视集团。PE仅6倍，股息率高达10%。管理层表示'内容为王'的逻辑永不过时，并承诺维持高分红。但近年来，广告商似乎更青睐互联网平台。",
    clues: ["营收连续3年下滑。", "净利润通过裁员维持持平。", "年轻一代几乎不看他们的产品。"],
    financials: [
      { year: "T-2", revenue: 100, revenueGrowth: -2, netIncome: 15, netIncomeGrowth: 0, operatingCashFlow: 20, roe: 12, grossMargin: 40, debtToEquity: 30 },
      { year: "T-1", revenue: 95, revenueGrowth: -5, netIncome: 15, netIncomeGrowth: 0, operatingCashFlow: 18, roe: 12, grossMargin: 38, debtToEquity: 35 },
      { year: "Current", revenue: 88, revenueGrowth: -7, netIncome: 14, netIncomeGrowth: -6, operatingCashFlow: 15, roe: 11, grossMargin: 35, debtToEquity: 40 }
    ],
    realIdentity: "华盛顿邮报/传统纸媒 (互联网冲击初期)",
    outcome: "随着互联网广告的爆发，传统媒体广告收入断崖式下跌。所谓的'高股息'最终因为利润缩水而被迫削减，股价经历了漫长的阴跌（戴维斯双杀）。",
    keyLesson: "价值陷阱：不要只看静态的低PE和高股息。如果一个行业在结构性衰退，赚的钱会越来越少，现在的'便宜'只是假象。",
    questions: [
      { id: "q1", text: "【第一关：股息率陷阱】公司目前股息率高达 10%，这通常很有吸引力，但前提是什么？", options: [
        { id: "opt1", text: "前提是只要公司承诺发放就行。", isCorrect: false, explanation: "承诺不值钱。" },
        { id: "opt2", text: "前提是盈利和现金流能覆盖股息。", isCorrect: true, explanation: "正确。如果派息率（Payout Ratio）超过 100%，说明公司在借钱分红或吃老本，这种高股息不可持续。", trait: "prudent_investor" }
      ]},
      { id: "q2", text: "【第二关：趋势判断】营收连续三年下滑，管理层归咎于'宏观经济不景气'，你认可吗？", options: [
        { id: "opt1", text: "认可，经济确实不好。", isCorrect: false, explanation: "如果同行在增长（如互联网媒体），那就是你自己的问题。" },
        { id: "opt2", text: "不认可，这是结构性衰退。", isCorrect: true, explanation: "正确。互联网对传统纸媒的打击是降维打击，属于时代变迁，与经济周期无关。这种下滑是不可逆的。", trait: "trend_follower" }
      ]},
      { id: "q3", text: "【第三关：成本分析】公司通过大规模裁员维持了净利润持平，这是否是利好？", options: [
        { id: "opt1", text: "是利好，说明管理层执行力强，降本增效。", isCorrect: false, explanation: "裁员只能短期美化报表，无法解决营收下滑的根本问题。" },
        { id: "opt2", text: "是利空，这是为了掩盖衰退的权宜之计。", isCorrect: true, explanation: "正确。当一家公司靠'省钱'而不是'赚钱'来维持利润时，往往已经是强弩之末。", trait: "skeptic" }
      ]},
      { id: "q4", text: "【第四关：估值逻辑】面对 6 倍的低 PE，为什么说它是'价值陷阱'？", options: [
        { id: "opt1", text: "因为分母（E）未来会缩水。", isCorrect: true, explanation: "正确。你以为买得便宜（PE=6），但明年利润腰斩，PE 就变成了 12，后年再腰斩，PE 就变成了 24。越买越贵。", trait: "value_investor" },
        { id: "opt2", text: "因为市场不喜欢传统行业。", isCorrect: false, explanation: "市场不喜欢是有原因的。" }
      ]},
      { id: "q5", text: "【第五关：投资决策】如果你持有这只股票，看到互联网广告爆发，应该怎么做？", options: [
        { id: "opt1", text: "坚守，相信传统媒体有护城河。", isCorrect: false, explanation: "护城河已经被填平了。" },
        { id: "opt2", text: "认错离场，换仓到新兴成长行业。", isCorrect: true, explanation: "正确。不要在沉船上做俯卧撑。", trait: "adaptable_investor" }
      ]}
    ]
  },
  {
    id: "case-004",
    title: "看不见的丰收",
    subtitle: "高毛利、高增长的农业龙头，资产都在水底下。",
    difficulty: 4,
    industry: "农林牧渔",
    description: "一家主营高端海鲜养殖的公司。毛利率高达40%，远超同行。公司每年投入巨资购买鱼苗和扩大养殖水域。由于资产都在深海里，审计师很难盘点。",
    clues: ["存货占总资产比例极高（超过50%）。", "经营性现金流常年为负，理由是'扩大再生产'。", "总是发生不可抗力的自然灾害（如扇贝跑了）。"],
    financials: [
      { year: "T-2", revenue: 20, revenueGrowth: 20, netIncome: 5, netIncomeGrowth: 25, operatingCashFlow: -2, roe: 15, grossMargin: 38, debtToEquity: 20 },
      { year: "T-1", revenue: 25, revenueGrowth: 25, netIncome: 7, netIncomeGrowth: 40, operatingCashFlow: -3, roe: 18, grossMargin: 40, debtToEquity: 30 },
      { year: "Current", revenue: 35, revenueGrowth: 40, netIncome: 10, netIncomeGrowth: 42, operatingCashFlow: -5, roe: 20, grossMargin: 42, debtToEquity: 40 }
    ],
    realIdentity: "獐子岛/蓝田股份 (农业造假典型)",
    outcome: "公司突然公告遭遇'冷水团'灾害，海底存货全部绝收，巨额亏损洗澡。后被证监会查实长期财务造假。",
    keyLesson: "生物资产造假：农林牧渔是造假重灾区，因为资产难以核实。'高利润+差现金流+高存货'是经典造假公式。",
    questions: [
      { id: "q1", text: "【第一关：资产验证】公司宣称拥有价值连城的'海底存货'，作为普通投资者，你最大的风险是什么？", options: [
        { id: "opt1", text: "无法验证资产的真实性（看不见摸不着）。", isCorrect: true, explanation: "正确。审计师都很难潜水去数扇贝。这种'黑箱'资产是造假的温床。", trait: "skeptic" },
        { id: "opt2", text: "海鲜价格波动。", isCorrect: false, explanation: "价格波动是正常经营风险，资产消失是毁灭性打击。" }
      ]},
      { id: "q2", text: "【第二关：毛利异常】作为一家农业公司，毛利率高达 40% 远超同行，这合理吗？", options: [
        { id: "opt1", text: "合理，因为它是高端海鲜。", isCorrect: false, explanation: "高端海鲜也有养殖成本，40% 的持续高毛利在农业极其罕见。" },
        { id: "opt2", text: "不合理，如果真有这么赚钱，早就被竞争对手挤破头了。", isCorrect: true, explanation: "正确。超常的毛利率往往意味着虚增收入或少计成本。", trait: "forensic_accountant" }
      ]},
      { id: "q3", text: "【第三关：现金流背离】虽然账面利润很高，但经营性现金流常年为负，钱去哪了？", options: [
        { id: "opt1", text: "变成了'存货'和'在建工程'。", isCorrect: true, explanation: "正确。公司解释说钱都拿去买鱼苗和建鱼塘了。通过把钱变成难以核实的资产，成功把现金流出的窟窿堵上了。", trait: "cash_flow_king" },
        { id: "opt2", text: "分红分掉了。", isCorrect: false, explanation: "这种公司通常很吝啬分红，因为它是假赚钱。" }
      ]},
      { id: "q4", text: "【第四关：天灾借口】公司频频发布公告称遭遇'冷水团'、'台风'导致绝收，你应该怎么看？", options: [
        { id: "opt1", text: "运气太差了，同情。", isCorrect: false, explanation: "太天真。" },
        { id: "opt2", text: "这是'财务洗澡'的借口。", isCorrect: true, explanation: "正确。之前的存货根本不存在，或者已经死了，必须找个理由把账面上的资产核销掉，自然灾害是最好的背锅侠。", trait: "cynic" }
      ]},
      { id: "q5", text: "【第五关：审计红旗】如果你发现公司的财务总监（CFO）频繁离职，这意味着什么？", options: [
        { id: "opt1", text: "公司内部管理混乱，或者CFO不愿配合造假。", isCorrect: true, explanation: "正确。CFO 是最清楚账目的人，他们的离职往往是船沉之前的跳水信号。", trait: "prudent_investor" },
        { id: "opt2", text: "正常的人事变动。", isCorrect: false, explanation: "关键岗位频繁变动绝不正常。" }
      ]}
    ]
  },
  {
    id: "case-005",
    title: "信任的危机",
    subtitle: "遭遇严重食品安全丑闻的国民品牌。",
    difficulty: 3,
    industry: "食品饮料",
    description: "一家家喻户晓的乳制品巨头，被曝出产品中含有违禁添加剂。股价一个月内腰斩。媒体口诛笔伐，超市下架。但深入调研发现，这次是个别工厂的管理疏漏，且公司正在采取最严厉的整改措施。",
    clues: ["品牌渗透率极高，消费者习惯难以改变。", "公司账上现金充裕，没有债务危机。", "管理层果断召回产品并公开道歉。"],
    financials: [
      { year: "T-2", revenue: 500, revenueGrowth: 15, netIncome: 50, netIncomeGrowth: 15, operatingCashFlow: 60, roe: 20, grossMargin: 35, debtToEquity: 10 },
      { year: "T-1", revenue: 580, revenueGrowth: 16, netIncome: 60, netIncomeGrowth: 20, operatingCashFlow: 70, roe: 22, grossMargin: 36, debtToEquity: 10 },
      { year: "Current", revenue: 500, revenueGrowth: -14, netIncome: -20, netIncomeGrowth: -133, operatingCashFlow: 40, roe: -8, grossMargin: 30, debtToEquity: 10 }
    ],
    realIdentity: "伊利股份 (2008年三聚氰胺事件) 或 麦当劳/海底捞危机",
    outcome: "在经历了一年的整改和低迷后，消费者信心逐渐恢复。凭借强大的渠道和品牌底蕴，公司重新夺回市场份额，股价在随后5年上涨了10倍。",
    keyLesson: "困境反转：区分'永久性损伤'和'暂时性危机'。如果品牌护城河未被摧毁，且危机可修复，此时往往是黄金坑。",
    questions: [
      { id: "q1", text: "【第一关：危机定性】这次食品安全危机，是'产品缺陷'还是'恶意造假'？这两者有何区别？", options: [
        { id: "opt1", text: "没有区别，都是丑闻。", isCorrect: false, explanation: "区别巨大。恶意造假（如三聚氰胺）会摧毁品牌根基，而偶发的产品缺陷（如被污染）如果处理得当，是可以修复的。" },
        { id: "opt2", text: "如果是管理疏漏导致的偶发事件，且公司态度诚恳，则属于可修复危机。", isCorrect: true, explanation: "正确。关键看是否触碰了消费者的底线，以及公司后续的整改力度。", trait: "prudent_investor" }
      ]},
      { id: "q2", text: "【第二关：护城河检验】虽然超市下架了产品，但你发现什么迹象表明品牌护城河还在？", options: [
        { id: "opt1", text: "竞争对手并没有趁机大幅涨价或抢占所有货架。", isCorrect: false, explanation: "竞争对手的反应不是核心。" },
        { id: "opt2", text: "消费者虽然愤怒，但表示'如果整改好还会买'，且没有出现大规模的替代品牌。", isCorrect: true, explanation: "正确。如果一个品牌已经占据了消费者的心智（Mindshare），短期的危机很难改变这种习惯。这就是品牌护城河。", trait: "moat_hunter" }
      ]},
      { id: "q3", text: "【第三关：资产负债表】公司账上现金充裕且没有债务危机，这在危机时刻意味着什么？", options: [
        { id: "opt1", text: "意味着公司有能力赔偿损失，并熬过冬天的低谷期。", isCorrect: true, explanation: "正确。只要资金链不断，就有翻盘的机会。现金是危机中的氧气。", trait: "value_investor" },
        { id: "opt2", text: "意味着公司资金利用率低。", isCorrect: false, explanation: "平时可能是，但危机时这是救命稻草。" }
      ]},
      { id: "q4", text: "【第四关：现金流分析】当前财报显示巨额亏损，为什么经营性现金流还是正的？", options: [
        { id: "opt1", text: "因为亏损主要是计提的罚款和召回成本（一次性费用），主营业务还在收钱。", isCorrect: true, explanation: "正确。这说明公司的造血机器没有坏，只是受了皮外伤。", trait: "fundamentalist" },
        { id: "opt2", text: "可能是财务做账。", isCorrect: false, explanation: "在危机时刻，现金流通常比利润更真实。", trait: "skeptic" }
      ]},
      { id: "q5", text: "【第五关：逆向投资】在媒体口诛笔伐、股价腰斩时买入，你需要什么样的心理素质？", options: [
        { id: "opt1", text: "需要贪婪和赌性。", isCorrect: false, explanation: "这不是赌博，是基于认知的勇气。" },
        { id: "opt2", text: "需要独立思考和忍受孤独的勇气。", isCorrect: true, explanation: "正确。巴菲特说：'别人恐惧我贪婪'。前提是你确认这只是暂时性危机。", trait: "contrarian" }
      ]}
    ]
  },
  {
    id: "case-006",
    title: "跨界的代价",
    subtitle: "做烟花的收购了做P2P和影视的，意欲何为？",
    difficulty: 3,
    industry: "综合类",
    description: "主业是传统制造业，增长乏力。为了提振股价，公司宣布转型'互联网生态'，先后高溢价收购了一家P2P金融公司和一家影视制作公司。改了个高大上的名字，股价翻了三倍。",
    clues: ["资产负债表上'商誉'（Goodwill）占净资产比例超过60%。", "收购标的都给出了惊人的业绩承诺（对赌）。", "大股东在股价高位频繁减持。"],
    financials: [
      { year: "T-2", revenue: 20, revenueGrowth: 5, netIncome: 2, netIncomeGrowth: 0, operatingCashFlow: 3, roe: 8, grossMargin: 20, debtToEquity: 20 },
      { year: "T-1", revenue: 50, revenueGrowth: 150, netIncome: 8, netIncomeGrowth: 300, operatingCashFlow: -5, roe: 15, grossMargin: 40, debtToEquity: 80 },
      { year: "Current", revenue: 80, revenueGrowth: 60, netIncome: 12, netIncomeGrowth: 50, operatingCashFlow: -10, roe: 12, grossMargin: 35, debtToEquity: 120 }
    ],
    realIdentity: "乐视网/暴风集团 (及2015年大量跨界并购案)",
    outcome: "业绩对赌期一过，收购的公司业绩大变脸。巨额商誉减值导致母公司巨亏。资金链断裂，一地鸡毛。",
    keyLesson: "盲目多元化（Diworsification）：不相关的多元化收购通常是毁灭价值的开始。警惕高商誉和高业绩承诺。",
    questions: [
      { id: "q1", text: "【第一关：商业逻辑】一家做传统烟花的公司，突然高溢价收购 P2P 金融和影视公司，这在商业上合理吗？", options: [
        { id: "opt1", text: "合理，这叫'生态化反'，打造闭环。", isCorrect: false, explanation: "烟花和 P2P 没有任何协同效应，这叫'乱点鸳鸯谱'。" },
        { id: "opt2", text: "不合理，这是典型的'非相关多元化'（Diworsification）。", isCorrect: true, explanation: "正确。彼得·林奇把这种为了收购而收购的行为称为'恶化'。", trait: "skeptic" }
      ]},
      { id: "q2", text: "【第二关：商誉暴雷】资产负债表上'商誉'占比超过 60%，这意味着什么风险？", options: [
        { id: "opt1", text: "意味着公司买来的资产非常值钱。", isCorrect: false, explanation: "意味着买贵了。" },
        { id: "opt2", text: "意味着资产负债表极其脆弱，随时可能发生巨额减值。", isCorrect: true, explanation: "正确。商誉本质上是'溢价'，如果被收购公司业绩不达标，这部分资产就会瞬间蒸发，直接扣减利润。", trait: "prudent_investor" }
      ]},
      { id: "q3", text: "【第三关：业绩对赌】收购标的承诺了惊人的业绩增长（对赌协议），这可靠吗？", options: [
        { id: "opt1", text: "不可靠，为了把公司高价卖出去，他们会不惜一切代价粉饰报表。", isCorrect: true, explanation: "正确。对赌期往往是造假的高发期。一旦对赌期结束，业绩通常会立即变脸。", trait: "cynic" },
        { id: "opt2", text: "可靠，有法律约束。", isCorrect: false, explanation: "法律管不了经营失败。" }
      ]},
      { id: "q4", text: "【第四关：大股东行为】大股东在发布利好消息的同时，在股价高位频繁减持套现，这是什么信号？", options: [
        { id: "opt1", text: "收割韭菜的信号。", isCorrect: true, explanation: "正确。这是最赤裸裸的'做局'。如果公司真有那么好的未来，大股东为什么要跑？", trait: "trend_follower" },
        { id: "opt2", text: "改善生活的正常需求。", isCorrect: false, explanation: "改善生活不需要卖几个亿。" }
      ]},
      { id: "q5", text: "【第五关：现金流真相】虽然账面利润因为并购合并报表而大增，但现金流却在流出，说明了什么？", options: [
        { id: "opt1", text: "赚的都是纸面富贵。", isCorrect: true, explanation: "正确。利润可以是会计游戏，但现金流骗不了人。没有现金流支撑的扩张就是庞氏骗局。", trait: "cash_flow_king" },
        { id: "opt2", text: "因为处于扩张期。", isCorrect: false, explanation: "扩张期也应该有健康的经营现金流。" }
      ]}
    ]
  },
  {
    id: "case-007",
    title: "液体黄金",
    subtitle: "毛利90%，经销商排队打款，这是什么神仙生意？",
    difficulty: 2,
    industry: "高端白酒",
    description: "一家拥有深厚历史底蕴的白酒企业。产品供不应求，每年都在提价。财报显示，账上趴着巨额现金，几乎没有有息负债。",
    clues: ["预收款项（合同负债）数额巨大。", "应收账款几乎为零。", "不需要太多的资本开支就能维持增长。"],
    financials: [
      { year: "T-2", revenue: 300, revenueGrowth: 20, netIncome: 150, netIncomeGrowth: 22, operatingCashFlow: 160, roe: 30, grossMargin: 90, debtToEquity: 0 },
      { year: "T-1", revenue: 360, revenueGrowth: 20, netIncome: 180, netIncomeGrowth: 20, operatingCashFlow: 200, roe: 32, grossMargin: 91, debtToEquity: 0 },
      { year: "Current", revenue: 450, revenueGrowth: 25, netIncome: 230, netIncomeGrowth: 28, operatingCashFlow: 260, roe: 35, grossMargin: 92, debtToEquity: 0 }
    ],
    realIdentity: "贵州茅台 (商业模式典范)",
    outcome: "凭借无与伦比的定价权和品牌护城河，股价穿越多轮牛熊，成为A股股王。",
    keyLesson: "定价权：巴菲特最看重的指标。如果一家公司提价而不会流失客户，它就拥有真正的护城河。'先款后货'的商业模式是皇冠上的明珠。",
    questions: [
      { id: "q1", text: "【第一关：商业模式】这家公司最大的护城河是什么？", options: [
        { id: "opt1", text: "无与伦比的定价权（品牌溢价）。", isCorrect: true, explanation: "正确。巴菲特说：如果一家公司提价而不会流失客户，它就是好生意。这家公司拥有A股最强的定价权。", trait: "moat_hunter" },
        { id: "opt2", text: "独特的酿造技术。", isCorrect: false, explanation: "技术可以被模仿，但占据心智的品牌很难被复制。" }
      ]},
      { id: "q2", text: "【第二关：财务特征】为什么'应收账款为零'和'预收款巨大'是极好的信号？", options: [
        { id: "opt1", text: "说明公司对下游有极强的话语权，占用经销商资金做生意。", isCorrect: true, explanation: "正确。这是典型的'负营运资本'模式（先款后货）。这意味着扩张不需要自己的钱，而是用客户的钱。", trait: "value_investor" },
        { id: "opt2", text: "说明公司销售很保守。", isCorrect: false, explanation: "这是强势的表现，不是保守。" }
      ]},
      { id: "q3", text: "【第三关：资本开支】为什么这家公司不需要太多的资本开支就能维持增长？", options: [
        { id: "opt1", text: "因为设备很便宜。", isCorrect: false, explanation: "设备不便宜，但它不需要频繁更新。" },
        { id: "opt2", text: "因为它的增长主要靠提价和品牌，而不是靠堆设备。", isCorrect: true, explanation: "正确。这就是'轻资产、高ROE'的印钞机模式。不像制造业需要不停地买机器。", trait: "fundamentalist" }
      ]},
      { id: "q4", text: "【第四关：风险识别】这种近乎完美的公司，最大的风险可能来自哪里？", options: [
        { id: "opt1", text: "原材料涨价。", isCorrect: false, explanation: "毛利90%，原材料（高粱、水）涨价根本不痛不痒。" },
        { id: "opt2", text: "管理层腐败或政策打压。", isCorrect: true, explanation: "正确。对于这种印钞机生意，内部治理和外部政策是唯一的黑天鹅。", trait: "prudent_investor" }
      ]},
      { id: "q5", text: "【第五关：投资策略】当这家公司因为反腐或限酒令导致股价大跌时，你应该？", options: [
        { id: "opt1", text: "恐慌卖出。", isCorrect: false, explanation: "那是把筹码送给别人。" },
        { id: "opt2", text: "贪婪买入。", isCorrect: true, explanation: "正确。只要品牌护城河没变，这种外部冲击往往是千载难逢的'黄金坑'。", trait: "contrarian" }
      ]}
    ]
  },
  {
    id: "case-008",
    title: "航海王的赌局",
    subtitle: "运费暴涨10倍，船东疯狂造船。",
    difficulty: 4,
    industry: "远洋运输",
    description: "全球航运指数创历史新高，集装箱一箱难求。公司业绩暴增10倍，市盈率降至2倍。手握巨资，公司宣布投入200亿订造新船。",
    clues: ["所有竞争对手都在造船。", "新船交付需要2-3年。", "全球贸易需求开始出现放缓迹象。"],
    financials: [
      { year: "T-2", revenue: 100, revenueGrowth: 5, netIncome: 2, netIncomeGrowth: 0, operatingCashFlow: 15, roe: 3, grossMargin: 10, debtToEquity: 150 },
      { year: "T-1", revenue: 200, revenueGrowth: 100, netIncome: 50, netIncomeGrowth: 2400, operatingCashFlow: 80, roe: 40, grossMargin: 40, debtToEquity: 100 },
      { year: "Current", revenue: 500, revenueGrowth: 150, netIncome: 300, netIncomeGrowth: 500, operatingCashFlow: 350, roe: 80, grossMargin: 60, debtToEquity: 50 }
    ],
    realIdentity: "中远海控 (2021年高点)",
    outcome: "随着供应链恢复正常，运费价格暴跌。2年后新船集中交付，造成运力过剩。行业再次陷入价格战亏损泥潭。",
    keyLesson: "资本开支周期：在行业最繁荣时大规模扩张产能，是周期股投资的大忌。供给的滞后性会导致'牛市买船，熊市接船'的悲剧。",
    questions: [
      { id: "q1", text: "【第一关：周期识别】全球航运指数创新高，运费暴涨 10 倍，这是常态吗？", options: [
        { id: "opt1", text: "是常态，全球贸易进入新时代。", isCorrect: false, explanation: "均值回归是周期的铁律。没有树能涨到天上。" },
        { id: "opt2", text: "不是常态，这是极度繁荣的泡沫期。", isCorrect: true, explanation: "正确。运费暴涨是因为供应链暂时受阻，不可持续。", trait: "cyclical_investor" }
      ]},
      { id: "q2", text: "【第二关：资本开支】公司手握巨资，宣布投入 200 亿造新船，这通常是顶部的信号吗？", options: [
        { id: "opt1", text: "是的，这是典型的'牛市买船'。", isCorrect: true, explanation: "正确。船东总是在最赚钱的时候最乐观，疯狂下单。结果就是两三年后船造好了，运费也跌没了。", trait: "history_student" },
        { id: "opt2", text: "不是，这是为了抢占市场份额。", isCorrect: false, explanation: "抢占的是亏损的份额。" }
      ]},
      { id: "q3", text: "【第三关：估值陷阱】公司市盈率（PE）降到了 2 倍，是不是因为太便宜了？", options: [
        { id: "opt1", text: "是的，这么低的 PE 闭眼买。", isCorrect: false, explanation: "你会亏得很惨。" },
        { id: "opt2", text: "不是，是因为分母（盈利）太大了。", isCorrect: true, explanation: "正确。对于强周期股，低 PE 往往是卖出信号。因为明年的利润可能会跌 90%。", trait: "value_investor" }
      ]},
      { id: "q4", text: "【第四关：供给滞后】为什么航运周期的波动如此剧烈（经常暴涨暴跌）？", options: [
        { id: "opt1", text: "因为需求波动大。", isCorrect: false, explanation: "需求其实相对平稳。" },
        { id: "opt2", text: "因为供给有滞后性（造船需要时间）。", isCorrect: true, explanation: "正确。缺船时造船来不及（暴涨），船造好了又多了（暴跌）。这种时间错配放大了波动。", trait: "supply_side_analyst" }
      ]},
      { id: "q5", text: "【第五关：离场时机】当你看到公司业绩最好、新闻全是利好、分析师都在推荐时，你应该？", options: [
        { id: "opt1", text: "果断离场，哪怕还会涨。", isCorrect: true, explanation: "正确。赚周期的钱，就是要在宴席最热闹的时候离开。", trait: "contrarian" },
        { id: "opt2", text: "继续持有，吃尽鱼尾。", isCorrect: false, explanation: "鱼尾多刺，容易卡喉咙。" }
      ]}
    ]
  },
  {
    id: "case-009",
    title: "虚拟的梦想",
    subtitle: "所有人都说它是下一个时代的入口，除了财报。",
    difficulty: 3,
    industry: "元宇宙/概念科技",
    description: "一家主打'全真互联网'和VR社交的公司。市值高达500亿，但年营收只有5000万。每天都在发布'战略合作'公告。亏损在扩大，但CEO说这是为了未来的万亿市场。",
    clues: ["市销率（P/S）超过100倍。", "研发支出大部分被资本化（算作资产而非费用）。", "收入主要来自几家关联公司。"],
    financials: [
      { year: "T-2", revenue: 0.2, revenueGrowth: 0, netIncome: -1, netIncomeGrowth: 0, operatingCashFlow: -1, roe: -20, grossMargin: 80, debtToEquity: 10 },
      { year: "T-1", revenue: 0.4, revenueGrowth: 100, netIncome: -2, netIncomeGrowth: -100, operatingCashFlow: -3, roe: -30, grossMargin: 75, debtToEquity: 10 },
      { year: "Current", revenue: 0.5, revenueGrowth: 25, netIncome: -5, netIncomeGrowth: -150, operatingCashFlow: -6, roe: -40, grossMargin: 70, debtToEquity: 10 }
    ],
    realIdentity: "互联网泡沫期间的概念股 (如Pets.com)",
    outcome: "概念热度退去后，市场回归理性。由于缺乏真实的造血能力，资金链断裂。市值缩水99%。",
    keyLesson: "估值地心引力：无论概念多性感，市销率（P/S）长期超过50倍的股票，几乎没有好下场。研发资本化是美化报表的常见手段。",
    questions: [
      { id: "q1", text: "为什么'研发支出资本化'值得警惕？", options: [
        { id: "opt1", text: "因为它会虚增当期利润和资产。", isCorrect: true, explanation: "正确。把本该是费用的钱算作资产，让亏损看起来没那么大，资产看起来很厚。" },
        { id: "opt2", text: "说明公司重视研发。", isCorrect: false, explanation: "重视研发应该敢于费用化，相信未来能赚回来。" }
      ]},
      { id: "q2", text: "面对市销率100倍的公司，怎么操作？", options: [
        { id: "opt1", text: "相信梦想，长期持有。", isCorrect: false, explanation: "梦想很贵，通常买单的是散户。" },
        { id: "opt2", text: "欣赏就好，不要参与，或者设好极窄的止损。", isCorrect: true, explanation: "正确。这属于击鼓传花的游戏。" }
      ]}
    ]
  },
  {
    id: "case-010",
    title: "隐形冠军",
    subtitle: "一家做牙膏添加剂的无聊公司，为何十年十倍？",
    difficulty: 4,
    industry: "特种化工",
    description: "公司主营业务非常单一，就是生产一种牙膏必需的摩擦剂。市场份额全球80%。行业每年只增长3%，非常无聊。没有竞争对手愿意进入这个'芝麻'市场。",
    clues: ["ROE常年稳定在25%左右。", "分红率高达80%。", "几十年没有进行过大的并购或融资。"],
    financials: [
      { year: "T-2", revenue: 20, revenueGrowth: 5, netIncome: 5, netIncomeGrowth: 6, operatingCashFlow: 5.5, roe: 24, grossMargin: 45, debtToEquity: 5 },
      { year: "T-1", revenue: 21, revenueGrowth: 5, netIncome: 5.3, netIncomeGrowth: 6, operatingCashFlow: 5.8, roe: 25, grossMargin: 46, debtToEquity: 5 },
      { year: "Current", revenue: 22, revenueGrowth: 5, netIncome: 5.6, netIncomeGrowth: 6, operatingCashFlow: 6.0, roe: 25, grossMargin: 46, debtToEquity: 5 }
    ],
    realIdentity: "片仔癀/伟星新材/公用事业垄断者",
    outcome: "虽然增长不快，但由于复利效应和高分红再投资，加上估值从低位缓慢提升，给长期持有者带来了惊人的回报。",
    keyLesson: "格局与复利：最好的生意往往是垄断的细分市场。'慢就是快'。高ROE+高分红+低资本开支 = 印钞机。",
    questions: [
      { id: "q1", text: "【第一关：行业地位】公司在行业内拥有垄断地位（全球 80% 份额），这通常意味着什么？", options: [
        { id: "opt1", text: "意味着它可以躺着赚钱，有极强的定价权。", isCorrect: true, explanation: "正确。这是最深的护城河。下游客户没有选择，只能买它的。", trait: "moat_hunter" },
        { id: "opt2", text: "意味着增长天花板到了。", isCorrect: false, explanation: "虽然份额难涨，但可以靠提价和行业自然增长。" }
      ]},
      { id: "q2", text: "【第二关：竞争分析】为什么没有竞争对手愿意进入这个高 ROE（25%）的市场？", options: [
        { id: "opt1", text: "因为技术门槛太高。", isCorrect: false, explanation: "牙膏原料技术并不高深。" },
        { id: "opt2", text: "因为市场太小（利基市场），巨头看不上，新进者没规模效应。", isCorrect: true, explanation: "正确。市场总规模有限，容不下第二个玩家。新进入者很难在成本上打败已经折旧完的老大。", trait: "strategic_thinker" }
      ]},
      { id: "q3", text: "【第三关：财务特征】公司几十年没有进行过大的并购或融资，分红率高达 80%，这说明了什么？", options: [
        { id: "opt1", text: "说明公司没有进取心，不想做大。", isCorrect: false, explanation: "做大不一定做强。" },
        { id: "opt2", text: "说明公司是'现金奶牛'，不需要再投入资本就能维持利润。", isCorrect: true, explanation: "正确。赚来的钱没处花（不需要买设备、不需要研发），最好的方式就是分给股东。", trait: "value_investor" }
      ]},
      { id: "q4", text: "【第四关：增长逻辑】既然行业每年只增长 3%，为什么股价能十年十倍？", options: [
        { id: "opt1", text: "靠估值提升（戴维斯双击）和分红再投资的复利。", isCorrect: true, explanation: "正确。3% 的增长 + 5% 的通胀提价 + 4% 的分红回购 = 12% 的年化回报。再加上估值提升，复利惊人。", trait: "compound_interest_believer" },
        { id: "opt2", text: "靠炒作概念。", isCorrect: false, explanation: "这种无聊的公司没概念可炒。" }
      ]},
      { id: "q5", text: "【第五关：持有心态】投资这类'隐形冠军'最难的是什么？", options: [
        { id: "opt1", text: "忍受无聊。", isCorrect: true, explanation: "正确。它不会像科技股那样每天涨停，它像乌龟一样慢，但从不停步。大多数人因为嫌慢而卖飞。", trait: "patient_investor" },
        { id: "opt2", text: "担心暴雷。", isCorrect: false, explanation: "这种公司业务简单，暴雷概率极低。" }
      ]}
    ]
  },
  {
    id: "case-011",
    title: "杠杆之王",
    subtitle: "世界500强地产巨头，大而不倒？",
    difficulty: 2,
    industry: "房地产",
    description: "销售额全国前三。老板豪言要造车、造球场、造水厂。资产负债表极度膨胀。表面上看手握千亿现金，但负债更是天文数字。",
    clues: ["净负债率超过200%。", "发行的美元债利息高达13%。", "商票开始出现逾期传闻。"],
    financials: [
      { year: "T-2", revenue: 3000, revenueGrowth: 40, netIncome: 300, netIncomeGrowth: 30, operatingCashFlow: -100, roe: 20, grossMargin: 25, debtToEquity: 250 },
      { year: "T-1", revenue: 4500, revenueGrowth: 50, netIncome: 400, netIncomeGrowth: 33, operatingCashFlow: -200, roe: 22, grossMargin: 24, debtToEquity: 300 },
      { year: "Current", revenue: 6000, revenueGrowth: 33, netIncome: 500, netIncomeGrowth: 25, operatingCashFlow: -500, roe: 25, grossMargin: 22, debtToEquity: 400 }
    ],
    realIdentity: "中国恒大 (暴雷前)",
    outcome: "债务危机爆发，股债双杀，最终停牌重组。曾经的首富资产归零。",
    keyLesson: "杠杆风险：高杠杆是双刃剑。当融资成本（13%）高于资产回报率时，这种庞氏游戏终将崩盘。关注'利息保障倍数'。",
    questions: [
      { id: "q1", text: "【第一关：杠杆本质】公司的净负债率超过 200%，这意味着什么？", options: [
        { id: "opt1", text: "意味着公司在用 1 块钱的本金做 3 块钱的生意。", isCorrect: true, explanation: "正确。高杠杆是双刃剑。房价涨时利润翻倍，房价跌时亏损也翻倍（直至爆仓）。", trait: "risk_aware" },
        { id: "opt2", text: "意味着公司实力雄厚，银行愿意借钱。", isCorrect: false, explanation: "银行往往是晴天送伞，雨天收伞。" }
      ]},
      { id: "q2", text: "【第二关：融资成本】为什么要借利息高达 13% 的美元债？", options: [
        { id: "opt1", text: "为了国际化战略。", isCorrect: false, explanation: "借口。" },
        { id: "opt2", text: "因为国内银行已经不敢借钱给它了。", isCorrect: true, explanation: "正确。当一家大公司开始借高利贷时，说明它的正规融资渠道已经枯竭，这是流动性危机的确凿证据。", trait: "forensic_accountant" }
      ]},
      { id: "q3", text: "【第三关：利润含金量】账面利润几百亿，为什么还会破产？", options: [
        { id: "opt1", text: "因为利润是纸面的（资产重估/利息资本化），还债需要现金。", isCorrect: true, explanation: "正确。地产公司的利润可以通过'利息资本化'调节，但现金流骗不了人。有利润没现金，就是'假富'。", trait: "cash_flow_king" },
        { id: "opt2", text: "运气不好。", isCorrect: false, explanation: "是必然。" }
      ]},
      { id: "q4", text: "【第四关：多元化陷阱】老板豪言要造车、造球场、造水厂，这说明了什么？", options: [
        { id: "opt1", text: "说明公司战略宏大，寻找第二增长曲线。", isCorrect: false, explanation: "在主业负债累累时搞这些，是自杀。" },
        { id: "opt2", text: "说明主业（地产）已经很难赚钱了，且管理层极度狂妄。", isCorrect: true, explanation: "正确。这种狂妄通常是崩盘的前兆。上帝欲使其灭亡，必先使其疯狂。", trait: "psychologist" }
      ]},
      { id: "q5", text: "【第五关：逃生信号】当商票开始出现逾期传闻时，作为债券或股票持有人，你应该？", options: [
        { id: "opt1", text: "相信大而不倒，政府会救。", isCorrect: false, explanation: "市场化时代，没有谁是大而不倒的。" },
        { id: "opt2", text: "立即清仓，哪怕亏损。", isCorrect: true, explanation: "正确。商票逾期是信用破产的第一张多米诺骨牌。后面紧接着就是债券违约和股价归零。", trait: "prudent_investor" }
      ]}
    ]
  },
  {
    id: "case-012",
    title: "线下之王",
    subtitle: "拥有5000家门店的家电零售霸主，被谁打败了？",
    difficulty: 3,
    industry: "家电零售",
    description: "曾经的A股第一高价股。拥有全国最庞大的线下门店网络。管理层认为'买家电需要体验，电商无法取代'。但财报显示，同店销售额逐年下降。",
    clues: ["存货周转天数变长。", "开始尝试做电商，但左右互搏。", "投资地产试图增厚利润。"],
    financials: [
      { year: "T-2", revenue: 1000, revenueGrowth: 10, netIncome: 50, netIncomeGrowth: 5, operatingCashFlow: 80, roe: 15, grossMargin: 18, debtToEquity: 40 },
      { year: "T-1", revenue: 1050, revenueGrowth: 5, netIncome: 40, netIncomeGrowth: -20, operatingCashFlow: 60, roe: 10, grossMargin: 16, debtToEquity: 50 },
      { year: "Current", revenue: 1000, revenueGrowth: -5, netIncome: -10, netIncomeGrowth: -125, operatingCashFlow: -20, roe: -3, grossMargin: 14, debtToEquity: 60 }
    ],
    realIdentity: "苏宁/国美 (电商冲击期)",
    outcome: "电商的成本效率优势碾压了线下门店。公司虽然转型，但背负沉重的门店包袱，最终失去霸主地位。",
    keyLesson: "范式转移（Paradigm Shift）：当更高效率的商业模式出现时，旧的护城河（门店数量）反而会变成累赘。不要为了便宜买入正在被时代抛弃的巨头。",
    questions: [
      { id: "q1", text: "【第一关：护城河消失】曾经拥有 5000 家店是最大的优势，为什么现在变成了劣势？", options: [
        { id: "opt1", text: "因为房租和人工成本上涨，而客流去了线上。", isCorrect: true, explanation: "正确。当流量入口从线下转移到线上（京东/天猫）时，庞大的门店网络从'资产'变成了沉重的'负债'。", trait: "strategic_thinker" },
        { id: "opt2", text: "因为店面装修太旧了。", isCorrect: false, explanation: "装修再好也没用，这是商业模式的降维打击。" }
      ]},
      { id: "q2", text: "【第二关：财务信号】存货周转天数逐年变长，这意味着什么？", options: [
        { id: "opt1", text: "意味着货卖不动了，正在积压。", isCorrect: true, explanation: "正确。对于零售业，周转率就是生命。周转变慢是衰退的最早信号。", trait: "forensic_accountant" },
        { id: "opt2", text: "意味着公司在备货迎接旺季。", isCorrect: false, explanation: "连续几年变长不可能是备货。" }
      ]},
      { id: "q3", text: "【第三关：盲目转型】公司开始尝试做电商，但又怕冲击线下门店，这种'左右互搏'的结果通常是？", options: [
        { id: "opt1", text: "线上线下双赢。", isCorrect: false, explanation: "这是理想状态，现实往往很残酷。" },
        { id: "opt2", text: "两边都做不好。", isCorrect: true, explanation: "正确。因为基因不同。为了保护线下利益（价格体系），线上往往束手束脚，最后被纯电商打败。", trait: "skeptic" }
      ]},
      { id: "q4", text: "【第四关：投资冲动】公司开始大举投资地产来增厚利润，这说明了什么？", options: [
        { id: "opt1", text: "说明主业已经不行了，只能靠炒房赚钱。", isCorrect: true, explanation: "正确。好公司专注主业。当一家零售公司开始变成地产公司时，离末路就不远了。", trait: "fundamentalist" },
        { id: "opt2", text: "说明公司多元化经营能力强。", isCorrect: false, explanation: "这是不务正业。" }
      ]},
      { id: "q5", text: "【第五关：交易决策】面对这种'困境反转'股（股价跌了很多，且正在转型），应该买入吗？", options: [
        { id: "opt1", text: "值得赌一把，万一转型成功呢？", isCorrect: false, explanation: "胜率极低。大象转身很难。" },
        { id: "opt2", text: "右侧交易，等它真正转型成功证明自己后再买。", isCorrect: true, explanation: "正确。不见兔子不撒鹰。不要为管理层的梦想买单，要为业绩买单。", trait: "prudent_investor" }
      ]}
    ]
  }
];
