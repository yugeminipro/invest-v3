
export interface ClassicBook {
  id: string;
  title: string;
  author: string;
  school: 'value' | 'growth' | 'cycle' | 'psychology' | 'special' | 'china';
  description: string;
  core_concepts: {
    name: string;
    description: string;
  }[];
  practical_advice: string[];
  quotes: string[];
}

export const masterClassics: ClassicBook[] = [
  // ==========================================
  // 第一部分：价值原教旨主义 —— 资本安全的基石
  // ==========================================
  {
    id: "security-analysis",
    title: "证券分析",
    author: "本杰明·格雷厄姆 / 戴维·多德",
    school: "value",
    description: "价值投资的圣经。核心思想：股票是企业所有权凭证，不是赌博筹码。寻找市价低于清算价值的公司（Net-Net策略），即使企业破产清算也能获利。奠定了安全边际、内在价值等价值投资基石概念。",
    core_concepts: [
      { name: "内在价值 (Intrinsic Value)", description: "股票是企业所有权的凭证，其价值由资产、收益、股息等基本面决定，与市场价格无关。" },
      { name: "净流动资产价值 (Net-Net)", description: "寻找市值低于(流动资产 - 总负债)的公司，即便是破产清算也能获利。" },
      { name: "投资vs投机", description: "投资是在保证本金安全的前提下追求满意回报；否则即为投机。" },
      { name: "安全边际 (Margin of Safety)", description: "买入价格必须显著低于内在价值，差额越大，安全边际越充足。" },
      { name: "债券与股票分析", description: "通过利息覆盖率、资产负债率等指标评估债券安全性；通过市盈率、市净率评估股票价值。" }
    ],
    practical_advice: [
      "不要预测市场，专注于挖掘财报中的隐蔽资产。",
      "无论市场情绪如何，只要价格大幅低于价值，就拥有安全边际。",
      "阅读财报时重点关注资产负债表，而非损益表。",
      "警惕那些利润增长但现金流恶化的公司。"
    ],
    quotes: [
      "投资是一种通过详尽分析，在保证本金安全的前提下，追求满意回报的行为。",
      "市场短期是投票机，长期是称重机。"
    ]
  },
  {
    id: "intelligent-investor",
    title: "聪明的投资者",
    author: "本杰明·格雷厄姆",
    school: "value",
    description: "写给普通投资者的价值投资指南。市场先生是躁郁症患者——抑郁时报低价，躁狂时报高价。你要利用他，而不是被他影响。防御型投资者买指数+债券，进取型挖掘低估股。投资成功靠纪律控制情绪。",
    core_concepts: [
      { name: "市场先生 (Mr. Market)", description: "市场是躁郁症患者。在他抑郁时买入，躁狂时卖出。利用他，不要被他影响。" },
      { name: "防御型vs进取型", description: "防御型：股债平衡，买蓝筹；进取型：花精力挖掘低估二线股。" },
      { name: "安全边际", description: "买入价格必须显著低于内在价值，差额就是你的安全垫。" },
      { name: "投资纪律", description: "必须有一个既定策略，不因市场波动而改变行动准则。" }
    ],
    practical_advice: [
      "必须有一个既定的策略，使得你不会因市场的波动而改变自己的行动准则。",
      "成功的秘诀不在于智商，而在于通过纪律控制情绪。",
      "不要试图择时，定期定额投资是最简单有效的策略。"
    ],
    quotes: [
      "投资成功的秘诀不在于智商，而在于通过纪律控制情绪。",
      "市场短期是投票机，长期是称重机。"
    ]
  },
  {
    id: "margin-of-safety",
    title: "安全边际",
    author: "塞思·卡拉曼",
    school: "value",
    description: "复利的核心是不中断——只要避免亏损，盈利自然照顾好自己。机构因排名压力被迫高买低卖，给个人投资者留下捡漏机会。没有好机会时，持有现金并不可耻。寻找催化剂事件释放被低估的价值。",
    core_concepts: [
      { name: "避免亏损第一", description: "复利的核心在于不中断。只要避免了亏损，盈利自然会照顾好自己。" },
      { name: "机构强迫行为", description: "机构因排名压力被迫高买低卖，这为个人投资者提供了捡漏机会。" },
      { name: "催化剂 (Catalyst)", description: "寻找破产重组、分拆、回购等具体事件来释放价值。" }
    ],
    practical_advice: [
      "持有现金并不可耻。没有好机会时，现金是最好的策略。",
      "在别人恐慌时保持冷静，但不要为了抄底而抄底。",
      "耐心等待是投资中最难的美德。"
    ],
    quotes: [
      "只要避免了亏损，盈利自然会照顾好自己。",
      "投资者最大的敌人不是市场，而是自己。"
    ]
  },
  {
    id: "buffett-essays",
    title: "巴菲特致股东的信",
    author: "沃伦·巴菲特",
    school: "value",
    description: "所有者盈余 = 净利润 + 折旧 - 维持性资本开支，这才是企业真实赚钱能力。CEO最重要的工作是资本配置——再投资、并购、回购、分红的选择决定企业命运。把自己想象成企业所有者，而非股票租用者。",
    core_concepts: [
      { name: "所有者盈余 (Owner Earnings)", description: "净利润 + 折旧/摊销 - 维持竞争地位所需的资本开支。" },
      { name: "资本配置", description: "CEO的首要工作是如何分配现金流（再投资、并购、回购、分红）。" },
      { name: "护城河", description: "企业持续竞争优势的来源：品牌、专利、网络效应、成本优势。" },
      { name: "能力圈", description: "只投资自己能理解的企业，不碰看不懂的生意。" }
    ],
    practical_advice: [
      "把自己想象成企业的所有者，而不是股票的租用者。",
      "如果你不愿意持有一只股票十年，那么连十分钟也不要持有。",
      "在别人恐惧时贪婪，在别人贪婪时恐惧。"
    ],
    quotes: [
      "如果你不愿意持有一只股票十年，那么连十分钟也不要持有。",
      "在别人恐惧时贪婪，在别人贪婪时恐惧。"
    ]
  },
  {
    id: "berkshire-university",
    title: "巴菲特和查理·芒格内部讲话",
    author: "丹尼尔·佩考特 等",
    school: "value",
    description: "能力圈——只做懂的生意，快速过滤太难的机会。通胀是绦虫，吞噬重资产企业利润。大部分时间什么都不用做，只是阅读和思考，等胖好球飞过来再全力挥棒。",
    core_concepts: [
      { name: "能力圈 (Circle of Competence)", description: "只做懂的生意。快速过滤掉太难的机会。" },
      { name: "通胀的绦虫", description: "通胀会吞噬重资产企业的利润（高重置成本）。" },
      { name: "集中投资", description: "当机会出现时，要敢于下重注。分散投资是对无知的保护。" },
      { name: "长期持有", description: "买入优秀企业后长期持有，享受复利增长。" }
    ],
    practical_advice: [
      "保持耐心。大部分时间里你什么都不用做，只是阅读和思考。",
      "当那个胖好球飞过来时，全力挥棒。",
      "不要因为宏观噪音而卖出好公司的股票。"
    ],
    quotes: [
      "保持耐心。大部分时间你什么都不用做，只是阅读和思考。",
      "当那个胖好球飞过来时，全力挥棒。"
    ]
  },
  {
    id: "munger-wisdom",
    title: "穷查理宝典",
    author: "彼得·考夫曼 编",
    school: "value",
    description: "建立约100个跨学科思维模型的工具箱（物理学、生物学、心理学……）。25种心理误判倾向叠加产生Lollapalooza效应——极端非理性。反向思维：先研究如何失败，然后避免它。每天睡觉前比醒来时更聪明一点。",
    core_concepts: [
      { name: "格栅理论 (Latticework)", description: "物理学（临界质量）、生物学（进化）、心理学（误判）等多学科思维模型。" },
      { name: "误判心理学", description: "25种心理倾向（如社会认同、损失厌恶）。Lollapalooza效应：多种倾向叠加产生极端非理性。" },
      { name: "反向思维 (Inversion)", description: "先研究如何失败，然后避免它。" },
      { name: "多元思维模型", description: "手里只有一把锤子的人，看什么都像钉子。需要多学科工具箱。" }
    ],
    practical_advice: [
      "手里只有一把锤子的人，看什么都像钉子。建立约100个思维模型的工具箱。",
      "每天睡觉前比醒来时更聪明一点。",
      "在能力圈内行动，对未知领域保持敬畏。"
    ],
    quotes: [
      "如果我知道我会死在哪里，我就永远不去那个地方。",
      "反过来想，总是反过来想。"
    ]
  },

  // ==========================================
  // 第二部分：成长与复利主义 —— 财富扩张的引擎
  // ==========================================
  {
    id: "common-stocks",
    title: "普通股和不寻常的利润",
    author: "菲利普·费雪",
    school: "growth",
    description: "闲聊法——去找客户、供应商、竞争对手了解公司，财报是滞后的。15点原则筛选企业：市场潜力、管理层诚信、研发效率。买入伟大公司后，卖出时机是\u201C永远不\u201D。",
    core_concepts: [
      { name: "闲聊法 (Scuttlebutt)", description: "去找客户、供应商、竞争对手交谈，财报是滞后的。" },
      { name: "15点原则", description: "市场潜力、管理层诚信、研发效率、销售体系等。" },
      { name: "长期持有", description: "买入伟大公司后，卖出时机几乎是永远不。" },
      { name: "管理层质量", description: "投资就是投人，管理层的诚信和能力比财务数据更重要。" }
    ],
    practical_advice: [
      "买入并长期持有。如果你买入了一家伟大的公司，卖出时机几乎是永远不。",
      "不要因为短期波动而卖出优秀公司的股票。",
      "深入了解公司的竞争优势是否可持续。"
    ],
    quotes: [
      "买入伟大公司后，卖出时机几乎是永远不。",
      "投资就是投人。"
    ]
  },
  {
    id: "paths-to-wealth",
    title: "股市投资致富之道",
    author: "菲利普·费雪",
    school: "growth",
    description: "只有成长型股票才能真正跑赢通胀。利用个人投资者的灵活性优势，专注机构因规模限制无法介入的中小型成长股。在行业变革初期就识别出未来的赢家。",
    core_concepts: [
      { name: "跑赢通胀", description: "只有成长型股票才能真正跑赢通胀。" },
      { name: "个人优势", description: "利用灵活性，专注于机构因规模限制无法介入的中小型成长股。" },
      { name: "行业变革", description: "在行业变革初期就识别出未来的赢家。" }
    ],
    practical_advice: [
      "关注那些正在改变行业的公司，而不是已经成功的公司。",
      "利用个人投资者的灵活性优势。"
    ],
    quotes: [
      "真正的成长股，其利润增长速度远超通胀和整体经济增长。"
    ]
  },
  {
    id: "one-up",
    title: "彼得·林奇的成功投资",
    author: "彼得·林奇",
    school: "growth",
    description: "在华尔街发现之前，你在商场或工作中已经看到了机会。六种股票分类法：缓慢增长、稳定增长、快速增长、周期型、困境反转、隐蔽资产——不同分类不同操作策略。PEG=1合理估值，低于0.5极度低估。",
    core_concepts: [
      { name: "生活发现", description: "在华尔街发现之前，你在商场或工作中已经看到了机会。" },
      { name: "六种股票分类", description: "缓慢增长、稳定增长、快速增长、周期型、困境反转、隐蔽资产。分类操作。" },
      { name: "PEG指标", description: "P/E等于增长率是合理的(PEG=1)，低于0.5极度低估。" },
      { name: "十倍股", description: "寻找能涨10倍的股票，通常来自被忽视的小公司。" }
    ],
    practical_advice: [
      "投资你所了解的东西 (Invest in what you know)。",
      "不要因为宏观经济的噪音而卖出好公司的股票。",
      "翻石头找金子：多研究冷门小公司。"
    ],
    quotes: [
      "投资你所了解的东西。",
      "不研究公司就像打牌不看牌一样。"
    ]
  },
  {
    id: "beating-street",
    title: "战胜华尔街",
    author: "彼得·林奇",
    school: "growth",
    description: "择时损失比回调本身还大——在回调时做准备所损失的钱，比在回调中损失的更多。只要遵循常识和简单调研，小学生也能跑赢大盘。翻石头找金子：多研究冷门小公司。",
    core_concepts: [
      { name: "不择时", description: "在股市回调时做准备所损失的钱，比在回调本身中损失的还要多。" },
      { name: "常识投资", description: "只要遵循常识和简单的调研，哪怕是小学生也能跑赢大盘。" },
      { name: "翻石头", description: "多研究冷门小公司，寻找被忽视的机会。" }
    ],
    practical_advice: [
      "只要遵循常识和简单的调研，哪怕是小学生也能跑赢大盘。",
      "不要试图预测市场，专注于研究公司基本面。",
      "在别人忽视的地方寻找机会。"
    ],
    quotes: [
      "不研究公司就像打牌不看牌一样。",
      "只要遵循常识和简单的调研，小学生也能跑赢大盘。"
    ]
  },
  {
    id: "zulu-principle",
    title: "祖鲁法则",
    author: "吉姆·斯莱特",
    school: "growth",
    description: "像英国殖民者聚焦祖鲁人一样，专注一个小领域成为专家。PEG<0.75且EPS加速增长是关键筛选条件。股价创新高往往是基本面改善的先行信号，但必须用现金流验证利润真实性。",
    core_concepts: [
      { name: "聚焦 (Focus)", description: "专注于一个小领域（如小盘成长股），成为专家。" },
      { name: "PEG筛选", description: "PEG < 0.75 (甚至0.66)。EPS加速增长。" },
      { name: "相对强度 (RS)", description: "股价创新高往往是基本面改善的信号。" },
      { name: "现金流验证", description: "用现金流验证利润真实性，防止财务造假。" }
    ],
    practical_advice: [
      "验证现金流必须强劲，以确认利润真实性。",
      "专注于一个你能成为专家的狭窄领域。",
      "关注EPS加速增长的公司。"
    ],
    quotes: [
      "专注于一个你能成为专家的狭窄领域。",
      "现金流不会说谎。"
    ]
  },
  {
    id: "davis-dynasty",
    title: "戴维斯王朝",
    author: "约翰·罗斯柴尔德",
    school: "growth",
    description: "戴维斯双击——低估值买入 + 盈利增长 = 估值扩张×盈利增长的乘数效应。三代戴维斯的投资智慧：用保险浮存金做长期投资，享受复利。警惕反面：戴维斯双杀（估值压缩×盈利下滑）。",
    core_concepts: [
      { name: "戴维斯双击 (Davis Double Play)", description: "低估值买入 + 盈利增长 = 估值扩张 x 盈利增长的乘数效应。" },
      { name: "保险浮存金", description: "用保险浮存金做长期投资，享受低成本资金的复利优势。" },
      { name: "三代传承", description: "投资智慧可以传承，建立家族投资文化。" }
    ],
    practical_advice: [
      "警惕戴维斯双杀：估值压缩 x 盈利下滑。",
      "在低估值时买入成长股，享受双击效应。",
      "建立长期投资的家族文化。"
    ],
    quotes: [
      "投资从低市盈率开始，到高市盈率结束，中间是盈利增长的复利奇迹。",
      "戴维斯双击是投资中最甜美的果实。"
    ]
  },
  {
    id: "little-book-moats",
    title: "寻找投资护城河",
    author: "帕特·多尔西",
    school: "growth",
    description: "四种护城河——无形资产（品牌/专利）、转换成本、网络效应、成本优势。只有宽护城河才能维持高资本回报率（ROIC）。窄护城河的公司迟早被竞争侵蚀。护城河不是一成不变的，需要持续维护。",
    core_concepts: [
      { name: "四种护城河", description: "无形资产（品牌/专利）、转换成本、网络效应、成本优势。" },
      { name: "宽护城河", description: "只有宽护城河才能维持高ROIC。" },
      { name: "护城河维护", description: "护城河不是一成不变的，需要持续维护和加固。" }
    ],
    practical_advice: [
      "只有宽护城河才能维持高ROIC。",
      "护城河不是一成不变的，需要持续维护。",
      "关注那些护城河在扩大的公司。"
    ],
    quotes: [
      "护城河不是一成不变的，它是需要持续维护的。",
      "投资就是寻找那些拥有宽护城河的优秀企业。"
    ]
  },
  {
    id: "big-money-think-small",
    title: "大钱美思",
    author: "乔尔·蒂林哈斯特",
    school: "growth",
    description: "关注被机构忽视的小盘股和冷门股——那里定价错误最多。事前尸检：买入前先设想这家公司会怎么死，如果是无法避免的死法就坚决不买。偏爱具有适应性、能长寿的企业。",
    core_concepts: [
      { name: "小处思考", description: "关注被机构忽视的小盘股和冷门股。" },
      { name: "事前尸检 (Premortem)", description: "买入前先设想这家公司会怎么死。如果是无法避免的宏观或技术死法，坚决不买。" },
      { name: "长寿企业", description: "偏爱具有适应性、能长寿的企业。" }
    ],
    practical_advice: [
      "偏爱具有适应性、能长寿的企业。",
      "买入前先问自己：这家公司在什么情况下会破产？",
      "在别人忽视的地方寻找机会。"
    ],
    quotes: [
      "买入前先问自己：这家公司在什么情况下会破产？",
      "大钱来自小处思考。"
    ]
  },
  {
    id: "compound-believer",
    title: "复利信徒",
    author: "李杰",
    school: "growth",
    description: "复利核心不是高收益，而是可持续性——一次50%的亏损需要100%的涨幅才能回本。将股票视为企业所有权，利用市场错误定价。建立符合自身性格的投资体系，做到知行合一。",
    core_concepts: [
      { name: "复利的可持续性", description: "复利核心不是高收益，而是可持续性。" },
      { name: "生意本质", description: "将股票视为企业所有权，利用市场错误定价（如2013-2014蓝筹低估）。" },
      { name: "知行合一", description: "建立符合自身性格的投资体系，做到知行合一。" }
    ],
    practical_advice: [
      "建立符合自身性格的投资体系，做到知行合一。",
      "投资是一场马拉松，不是百米冲刺。",
      "避免大额亏损比追求高收益更重要。"
    ],
    quotes: [
      "投资是一场马拉松，不是百米冲刺。",
      "复利的核心是可持续性。"
    ]
  },

  // ==========================================
  // 第三部分：市场周期与宏观策略 —— 驾驭波动的艺术
  // ==========================================
  {
    id: "most-important-thing",
    title: "投资最重要的事",
    author: "霍华德·马克斯",
    school: "cycle",
    description: "第二层思维——第一层说\u201C好公司买进\u201D，第二层说\u201C好但太贵了，卖出\u201D。市场像钟摆，在贪婪与恐惧间摆动——识别钟摆位置，采取相反行动。风险不是波动，而是永久亏损的可能性。",
    core_concepts: [
      { name: "第二层思维 (Second-Level Thinking)", description: "第一层：好公司买进。第二层：好但太贵，卖出。" },
      { name: "钟摆理论", description: "市场情绪在贪婪与恐惧间摆动。识别钟摆位置，采取相反行动。" },
      { name: "风险认知", description: "风险不是波动，而是永久亏损的可能性。" },
      { name: "逆向投资", description: "在别人恐惧时贪婪，在别人贪婪时恐惧。" }
    ],
    practical_advice: [
      "投资者的任务不是预测钟摆何时回摆，而是识别钟摆现在处于哪个极端。",
      "在别人恐惧时保持冷静，在别人贪婪时保持警惕。",
      "风险控制比追求收益更重要。"
    ],
    quotes: [
      "投资者最大的危险不是来自低质量资产，而是来自为高质量资产支付了过高的价格。",
      "市场像钟摆，在贪婪与恐惧间摆动。"
    ]
  },
  {
    id: "mastering-cycle",
    title: "周期",
    author: "霍华德·马克斯",
    school: "cycle",
    description: "无法预测未来，但可以做好准备——在周期底部激进，顶部防御。经济周期、信贷周期、情绪周期叠加时，会产生超预期的极端行情。盈亏的概率分布在周期不同位置截然不同。",
    core_concepts: [
      { name: "概率思维", description: "无法预测未来，但可以做好准备。在周期底部激进，顶部防御。" },
      { name: "周期叠加", description: "经济周期、信贷周期、情绪周期的叠加效应。" },
      { name: "周期定位", description: "识别当前处于周期的哪个位置，调整投资策略。" }
    ],
    practical_advice: [
      "在不同的周期位置，盈亏的概率分布是截然不同的。",
      "在周期底部激进，在周期顶部防御。",
      "我们无法预测，但我们可以准备。"
    ],
    quotes: [
      "我们无法预测，但我们可以准备。",
      "周期就像钟摆，总是从一个极端摆向另一个极端。"
    ]
  },
  {
    id: "business-cycles",
    title: "逃不开的经济周期",
    author: "拉斯·特维德",
    school: "cycle",
    description: "四大周期——基钦(库存3-5年)、朱格拉(资本支出7-11年)、库兹涅茨(房地产15-25年)、康德拉季耶夫(技术50-60年)。美林时钟：衰退配债券、复苏配股票、繁荣配商品、滞胀持现金。",
    core_concepts: [
      { name: "四大周期", description: "基钦(库存)、朱格拉(资本支出)、库兹涅茨(房地产)、康德拉季耶夫(技术)。" },
      { name: "美林时钟应用", description: "不同阶段（衰退/复苏/繁荣/滞胀）配置不同资产（债/股/商品/现金）。" },
      { name: "历史韵律", description: "历史不会简单重复，但会押韵。" }
    ],
    practical_advice: [
      "了解不同周期的长度和特征，做好资产配置。",
      "在衰退期配置债券，复苏期配置股票。",
      "历史不会简单重复，但会押韵。"
    ],
    quotes: [
      "历史不会简单重复，但会押韵。",
      "逃不开的经济周期，但可以驾驭它。"
    ]
  },
  {
    id: "pioneering-portfolio",
    title: "机构投资的创新之路",
    author: "大卫·F·史文森",
    school: "cycle",
    description: "耶鲁模式——以股权类资产为主对抗通胀，利用长期资金优势赚取非流动性溢价（PE/VC）。在有效市场（美股大盘）很难跑赢，但在无效市场（新兴/另类资产）能创造Alpha。资产配置决定90%的收益差异。",
    core_concepts: [
      { name: "耶鲁模式", description: "以股权类资产为主对抗通胀；利用长期资金优势赚取非流动性溢价（PE/VC）。" },
      { name: "主动管理", description: "在有效市场（美股大盘）很难跑赢，但在无效市场（新兴市场/另类资产）能创造Alpha。" },
      { name: "资产配置", description: "资产配置决定90%的收益差异。" }
    ],
    practical_advice: [
      "资产配置是投资决策中最重要的因素。",
      "在无效市场中寻找Alpha机会。",
      "利用长期资金优势投资非流动性资产。"
    ],
    quotes: [
      "资产配置是投资决策中最重要的因素。",
      "在无效市场中寻找Alpha机会。"
    ]
  },
  {
    id: "unexpected-returns",
    title: "投资丛林法则",
    author: "Ed Easterling",
    school: "cycle",
    description: "起始估值水平（P/E）和通胀趋势决定长期回报——高市盈率入场，即使持股20年回报也可能微乎其微。通胀过高或通缩都导致市盈率压缩，只有物价稳定时市盈率才扩张。",
    core_concepts: [
      { name: "估值决定命运", description: "起始估值水平（P/E）和通胀趋势决定长期回报。" },
      { name: "通胀Y型曲线", description: "通胀过高或通缩都会导致市盈率压缩，只有物价稳定市盈率才扩张。" },
      { name: "长期回报", description: "高市盈率入场，即便持股20年，回报也可能微乎其微。" }
    ],
    practical_advice: [
      "如果在高市盈率时期进入市场，即便持股20年，回报也可能微乎其微。",
      "关注起始估值水平，它决定你的长期回报。",
      "在物价稳定时入场，享受市盈率扩张的红利。"
    ],
    quotes: [
      "估值决定命运。",
      "高市盈率入场，即便持股20年，回报也可能微乎其微。"
    ]
  },
  {
    id: "principles",
    title: "原则",
    author: "瑞·达利欧",
    school: "cycle",
    description: "经济机器 = 生产率增长 + 短期债务周期 + 长期债务周期。理解债务周期对预判金融危机至关重要。极度求真——可信度加权决策，让最可信的人意见权重最大，避免情绪干扰。",
    core_concepts: [
      { name: "经济机器", description: "生产率增长 + 短期债务周期 + 长期债务周期。" },
      { name: "去杠杆化", description: "理解债务周期对于预判金融危机至关重要。" },
      { name: "极度求真", description: "可信度加权决策，避免情绪干扰。" },
      { name: "痛苦+反思=进步", description: "从错误中学习是成长最快的方式。" }
    ],
    practical_advice: [
      "从错误中学习是成长最快的方式。",
      "建立可信度加权的决策机制。",
      "理解债务周期，预判金融危机。"
    ],
    quotes: [
      "痛苦+反思=进步。",
      "如果你不觉得一年前的自己很愚蠢，说明你这一年没学到什么东西。"
    ]
  },

  // ==========================================
  // 第四部分：行为金融与心理博弈 —— 直面人性的弱点
  // ==========================================
  {
    id: "misbehaving",
    title: "\u201C错误\u201D的行为",
    author: "理查德·泰勒",
    school: "psychology",
    description: "损失100元的痛苦是获得100元快乐的2倍——这就是为什么散户总是过早卖盈、死抱亏损。心理账户：人们对赌资和积蓄态度截然不同，导致非理性决策。禀赋效应：拥有某物后就高估其价值。",
    core_concepts: [
      { name: "前景理论 & 损失厌恶", description: "损失100元的痛苦是获得100元快乐的2倍。导致过早卖盈、死抱亏损。" },
      { name: "心理账户", description: "将资金归类（如赌资vs积蓄），导致对风险态度不同。" },
      { name: "禀赋效应", description: "拥有某物后就高估其价值。" },
      { name: "可预测的非理性", description: "人不是理性的，而是可预测的非理性。" }
    ],
    practical_advice: [
      "认识到自己的心理偏差，建立规则来约束本能。",
      "不要把投资和赌博混为一谈。",
      "定期检查自己的投资决策是否受心理账户影响。"
    ],
    quotes: [
      "人不是理性的，而是可预测的非理性。",
      "损失100元的痛苦是获得100元快乐的2倍。"
    ]
  },
  {
    id: "financial-psychology",
    title: "金融心理学",
    author: "拉斯·特维德",
    school: "psychology",
    description: "价格上涨制造乐观情绪，吸引更多买入，形成泡沫——自我强化直到崩溃。技术图表本质是群体心理（恐惧/贪婪）的记录。投资者总是在趋势末期最乐观，在转折点最悲观。",
    core_concepts: [
      { name: "自我强化", description: "价格上涨制造乐观情绪，吸引买入，形成泡沫。" },
      { name: "图表心理", description: "技术图表本质是群体心理（恐惧/贪婪）的记录。" },
      { name: "群体心理", description: "投资者总是在趋势末期最乐观，在转折点最悲观。" }
    ],
    practical_advice: [
      "图表是群体心理的心电图。",
      "在趋势末期保持警惕，在转折点保持冷静。",
      "认识到自己的情绪偏差。"
    ],
    quotes: [
      "图表是群体心理的心电图。",
      "投资者总是在趋势末期最乐观，在转折点最悲观。"
    ]
  },
  {
    id: "your-money-your-brain",
    title: "格雷厄姆的理性投资学",
    author: "贾森·茨威格",
    school: "psychology",
    description: "赚钱预期分泌多巴胺（像可卡因），抑制负责逻辑的前额叶——这就是为什么牛市中人会做出疯狂决策。在泡沫巅峰期，理性的声音被生物本能淹没。要建立规则来约束本能。",
    core_concepts: [
      { name: "神经经济学", description: "赚钱预期分泌多巴胺（像可卡因），抑制负责逻辑的前额叶。" },
      { name: "对抗本能", description: "在泡沫巅峰期，理性的声音被生物本能淹没。" },
      { name: "规则约束", description: "建立规则来约束本能，避免情绪化决策。" }
    ],
    practical_advice: [
      "要学会与自己的大脑构造对抗，建立规则来约束本能。",
      "你的大脑构造不是为投资设计的，你必须用规则来对抗本能。",
      "在投资前冷静思考，避免冲动决策。"
    ],
    quotes: [
      "你的大脑构造不是为投资设计的，你必须用规则来对抗本能。",
      "赚钱预期分泌多巴胺，抑制负责逻辑的前额叶。"
    ]
  },
  {
    id: "reminiscences",
    title: "股票大作手回忆录",
    author: "埃德温·勒费弗",
    school: "psychology",
    description: "市场永远正确，不要探底摸顶。赚大钱靠的是\u201C坐功\u201D——看对方向后耐心持有，而不是频繁操作。投机如山岳般古老，因为人性不变：贪婪、恐惧和希望是最大的敌人。",
    core_concepts: [
      { name: "顺势而为", description: "市场永远是正确的。不要探底摸顶。" },
      { name: "坐功 (Sitting Tight)", description: "赚大钱靠的是坐住，而不是频繁操作。" }
    ],
    practical_advice: [
      "投机如山岳般古老，因为人性不变。贪婪、恐惧和希望是最大敌人。",
      "不要在这个市场上探底，不要在那边摸顶。"
    ],
    quotes: ["赚大钱的从来不是我的思考，而是我的坐功。"]
  },
  {
    id: "random-walk",
    title: "漫步华尔街",
    author: "伯顿·马尔基尔",
    school: "psychology",
    description: "短期波动像醉汉走路不可预测。战胜市场长期看是徒劳的——但可以买低成本宽基指数基金并长期持有，这是战胜大多数专业基金经理的最佳策略。不要为所谓的专业管理支付高额费用。",
    core_concepts: [
      { name: "有效市场假说 (EMH)", description: "战胜市场长期看是徒劳的。" },
      { name: "随机漫步", description: "短期波动像醉汉走路不可预测。" },
      { name: "指数投资", description: "购买低成本宽基指数基金并长期持有，是战胜专业基金经理的最佳策略。" }
    ],
    practical_advice: [
      "购买低成本宽基指数基金并长期持有，是战胜专业基金经理的最佳策略。",
      "不要为所谓的专业管理支付高额费用。",
      "分散投资降低风险。"
    ],
    quotes: [
      "一只被蒙住眼睛的猴子向报纸投飞镖选出来的投资组合，和专家精心挑选的一样好。",
      "短期波动像醉汉走路不可预测。"
    ]
  },
  {
    id: "trade-your-way",
    title: "通向财务自由之路",
    author: "范 K. 撒普",
    school: "psychology",
    description: "真正决定生死的是头寸管理，而非入场点。R乘数——好的交易系统在于正期望值（赚多少R vs 亏多少R）。控制每笔交易风险在1-2%，确保连续亏损不爆仓。交易成功20%靠方法，80%靠心理和资金管理。",
    core_concepts: [
      { name: "头寸管理 (Position Sizing)", description: "真正决定生死的是头寸，而非入场点。" },
      { name: "R乘数", description: "好的系统在于正期望值（赚多少R vs 亏多少R）。" },
      { name: "期望值", description: "交易系统的核心是正期望值。" }
    ],
    practical_advice: [
      "控制每笔交易风险（如1%），确保连续亏损不爆仓。",
      "建立正期望值的交易系统。",
      "交易成功20%靠方法，80%靠心理和资金管理。"
    ],
    quotes: [
      "交易成功20%靠方法，80%靠心理和资金管理。",
      "真正决定生死的是头寸，而非入场点。"
    ]
  },
  {
    id: "unshakeable",
    title: "不可撼动的财务自由",
    author: "托尼·罗宾斯",
    school: "cycle",
    description: "高昂管理费是复利最大敌人——1%的年费差异在30年后可以吃掉你40%的财富。全天候配置：股票、债券、黄金、大宗商品等不相关资产平滑波动。自动化投资，消除情绪干扰。",
    core_concepts: [
      { name: "费用杀手", description: "高昂管理费是复利最大敌人。" },
      { name: "全天候配置", description: "配置股票、债券、黄金等不相关资产平滑波动。" },
      { name: "自动化投资", description: "消除情绪干扰，定期定额投资。" }
    ],
    practical_advice: [
      "不要试图预测市场，要试图做好准备。",
      "降低投资费用，选择低成本基金。",
      "自动化投资，消除情绪干扰。"
    ],
    quotes: [
      "不要试图预测市场，要试图做好准备。",
      "高昂管理费是复利最大敌人。"
    ]
  },
  {
    id: "think-grow-rich",
    title: "思考致富",
    author: "拿破仑·希尔",
    school: "psychology",
    description: "财富积累始于明确目标与信念。智囊团——与志同道合的人合作，产生协同效应。欲望是成就的起点，信念是实现欲望的催化剂。失败是暂时的，放弃才是永久的。",
    core_concepts: [
      { name: "智囊团 (Mastermind)", description: "财富积累始于明确目标与信念。" },
      { name: "欲望与信念", description: "欲望是成就的起点，信念是实现欲望的催化剂。" },
      { name: "失败与放弃", description: "失败是暂时的，放弃才是永久的。" }
    ],
    practical_advice: [
      "设定明确的财富目标，并制定实现计划。",
      "与志同道合的人合作，产生协同效应。",
      "失败是暂时的，放弃才是永久的。"
    ],
    quotes: [
      "欲望是成就的起点，信念是实现欲望的催化剂。",
      "失败是暂时的，放弃才是永久的。"
    ]
  },
  // ==========================================
  // 第五部分：特殊情境与财务侦探 —— 排雷避险
  // ==========================================
  {
    id: "financial-shenanigans",
    title: "财务诡计",
    author: "Howard Schilit",
    school: "special",
    description: "识别激进确认收入、隐藏成本等会计操纵手段。当净利润增长而经营现金流恶化时，高度警惕造假。警惕频繁更换审计师或CFO的公司。先看现金流量表，再看损益表。",
    core_concepts: [
      { name: "财务诡计", description: "识别激进确认收入、隐藏成本等会计操纵手段。" },
      { name: "现金流背离", description: "当净利润增长而经营现金流恶化时，警惕造假。" },
      { name: "审计信号", description: "警惕频繁更换审计师或首席财务官的公司。" }
    ],
    practical_advice: [
      "阅读财报时，先看现金流量表，再看损益表。",
      "警惕频繁更换审计师或首席财务官的公司。",
      "现金流不会说谎。"
    ],
    quotes: [
      "现金流不会说谎。",
      "利润是观点，现金是事实。"
    ]
  },
  {
    id: "art-of-short-selling",
    title: "做空艺术",
    author: "Kathryn Staley",
    school: "special",
    description: "做空不仅为获利，更为理解泡沫形成机制。寻找高估值且基本面开始转折向下的公司。做空最大的敌人是时间——即使看对了，时间不对也会破产。永远不要因为\u201C太贵\u201D而做空，要等趋势逆转。",
    core_concepts: [
      { name: "泡沫识别", description: "做空不仅是为了获利，更是为了理解泡沫形成的机制。" },
      { name: "基本面恶化", description: "寻找高估值且基本面开始转折向下的公司。" },
      { name: "时间风险", description: "做空最大的风险是时间。即使你看对了，时间不对也会破产。" }
    ],
    practical_advice: [
      "做空最大的风险是时间。即使你看对了，时间不对也会破产。",
      "永远不要因为觉得它太贵而做空，要等到趋势逆转。",
      "市场保持非理性的时间，可以比你保持偿付能力的时间更长。"
    ],
    quotes: [
      "市场保持非理性的时间，可以比你保持偿付能力的时间更长。",
      "做空最大的敌人是时间。"
    ]
  },
  {
    id: "distressed-debt-analysis",
    title: "困境债务分析",
    author: "Stephen Moyer",
    school: "special",
    description: "在破产清算中，理解资本结构优先权至关重要——谁先拿钱决定你的收益。重组过程是债权人、股东和管理层之间的多方博弈。在别人恐慌抛售违约债券时，理性计算清算价值。",
    core_concepts: [
      { name: "资本结构优先权", description: "在破产清算中，理解谁先拿钱至关重要。" },
      { name: "博弈论", description: "重组过程是债权人、股东和管理层之间的多方博弈。" },
      { name: "清算价值", description: "在别人恐慌抛售违约债券时，理性计算清算价值。" }
    ],
    practical_advice: [
      "在别人恐慌抛售违约债券时，理性计算清算价值。",
      "如果不了解破产法，不要触碰困境资产。",
      "了解资本结构优先权，知道自己在清算中的位置。"
    ],
    quotes: [
      "不了解破产法，就不要碰困境资产。",
      "在别人恐慌时保持冷静，理性计算清算价值。"
    ]
  },
  {
    id: "quality-of-earnings",
    title: "盈余质量",
    author: "Thornton L. O'Glove",
    school: "special",
    description: "存货积压通常是需求疲软的早期信号。应收账款增速大幅超过营收增速，往往意味着强行压货。不要只看EPS，要看收益的含金量。魔鬼藏在财报附注里。利润是观点，现金是事实。",
    core_concepts: [
      { name: "存货周转", description: "存货积压通常是需求疲软的早期信号。" },
      { name: "应收账款", description: "应收账款增速大幅超过营收增速，往往意味着强行压货。" },
      { name: "收益含金量", description: "不要只看每股收益（EPS），要看这些收益的含金量。" }
    ],
    practical_advice: [
      "不要只看每股收益（EPS），要看这些收益的含金量。",
      "仔细阅读财报附注，魔鬼往往藏在细节里。",
      "利润是观点，现金是事实。"
    ],
    quotes: [
      "利润是观点，现金是事实。",
      "魔鬼藏在财报附注里。"
    ]
  },
  {
    id: "stock-market-genius",
    title: "You Can Be a Stock Market Genius (股市天才)",
    author: "Joel Greenblatt",
    school: "special",
    description: "关注分拆（Spinoffs）、并购套利、破产重组等被忽视的特殊情况——机构不愿或不能碰的小盘股存在最多定价错误。分拆出来的\u201C丑小鸭\u201D往往动力十足，因为管理层有了独立经营的激励。",
    core_concepts: [
      { name: "特殊情况投资", description: "关注分拆（Spinoffs）、并购套利、破产重组等被忽视的机会。" },
      { name: "小盘股优势", description: "机构无法覆盖的小盘股市场存在更多定价错误。" }
    ],
    practical_advice: [
      "寻找被大公司剥离出来的丑小鸭，它们往往动力十足。",
      "做你自己的研究，不要相信华尔街的研报。"
    ],
    quotes: ["做这一行，如果不翻石头，就什么也找不到。"]
  },
  {
    id: "vulture-investors",
    title: "秃鹫投资",
    author: "Hilary Rosenberg",
    school: "special",
    description: "在企业垂死挣扎时介入，通过重组起死回生——这是逆向中的逆向。通过收购困境债务获得公司控制权。这种投资需要极强的法律和财务知识，不适合胆小的人。别人恐惧时贪婪，但前提是你知道恐惧是否合理。",
    core_concepts: [
      { name: "逆向中的逆向", description: "在企业垂死挣扎时介入，通过重组起死回生。" },
      { name: "控制权溢价", description: "通过收购债务获得公司控制权。" },
      { name: "法律与财务知识", description: "这种投资需要极强的法律和财务知识。" }
    ],
    practical_advice: [
      "这种投资不适合胆小的人，需要极强的法律和财务知识。",
      "别人恐惧时贪婪，但前提是你知道恐惧是否合理。",
      "了解破产法和重组程序。"
    ],
    quotes: [
      "别人恐惧时贪婪，但前提是你知道恐惧是否合理。",
      "逆向中的逆向，需要极强的法律和财务知识。"
    ]
  },
  {
    id: "dead-companies-walking",
    title: "僵尸企业",
    author: "Scott Fearon",
    school: "special",
    description: "企业失败的共性——盲目扩张、管理层自负、忽视行业变迁。不要只看报表，要去公司看看停车场满不满、员工士气如何。避免只有宏大愿景却从未产生正向现金流的公司。学会止损，承认错误是生存第一步。",
    core_concepts: [
      { name: "失败共性", description: "盲目扩张、管理层自负、忽视行业变迁。" },
      { name: "实地调研", description: "不要只看报表，要去公司看看停车场满不满。" },
      { name: "止损", description: "学会止损，承认错误是生存的第一步。" }
    ],
    practical_advice: [
      "避免那些只有宏大愿景却从未产生正向现金流的公司。",
      "学会止损，承认错误是生存的第一步。",
      "不要只看报表，要去公司看看停车场满不满。"
    ],
    quotes: [
      "避免失败比追求成功更重要。",
      "学会止损，承认错误是生存的第一步。"
    ]
  },
  // ==========================================
  // 第六部分：中国智慧与本土实践 —— 知行合一
  // ==========================================
  {
    id: "li-lu-china",
    title: "文明、现代化、价值投资与中国",
    author: "李录",
    school: "china",
    description: "现代化本质是科技与市场的结合，中国正在这一不可逆进程中。知识诚实——知之为知之不知为不知，是投资中最重要的品质。投资中国就是投资中国现代化进程。价值投资的正道是可持续的、可复制的、长期的、知识诚实的。",
    core_concepts: [
      { name: "现代化铁律", description: "现代化的本质是科技与市场的结合，中国正在这一不可逆的进程中。" },
      { name: "知识诚实", description: "知之为知之，不知为不知，是投资中最重要的品质。" },
      { name: "能力圈", description: "在能力圈内行动，对未知的领域保持敬畏。" }
    ],
    practical_advice: [
      "投资中国就是投资中国现代化的进程。",
      "在能力圈内行动，对未知的领域保持敬畏。",
      "价值投资的正道是可持续的、可复制的、长期的。"
    ],
    quotes: [
      "价值投资的正道是：可持续的、可复制的、长期的、知识诚实的。",
      "投资中国就是投资中国现代化的进程。"
    ]
  },
  {
    id: "tang-chao-manual",
    title: "价值投资实战手册",
    author: "唐朝",
    school: "china",
    description: "财报是用来排除企业的，而不是用来证明企业优秀的。企业唯一真实的价值是未来自由现金流的折现。把ROE作为筛选企业的核心指标——长期ROE>15%的企业值得深入研究。不懂不做，只做看得懂的生意。",
    core_concepts: [
      { name: "财报排雷", description: "财报是用来排除企业的，而不是用来证明企业优秀的。" },
      { name: "自由现金流", description: "企业唯一真实的价值是未来自由现金流的折现。" },
      { name: "ROE筛选", description: "把净资产收益率（ROE）作为筛选企业的核心指标。" }
    ],
    practical_advice: [
      "不懂不做，只做看得懂的生意。",
      "把净资产收益率（ROE）作为筛选企业的核心指标。",
      "财报是用来排除企业的，而不是用来证明企业优秀的。"
    ],
    quotes: [
      "不懂不做，只做看得懂的生意。",
      "财报是用来排除企业的，而不是用来证明企业优秀的。"
    ]
  },
  {
    id: "qiu-guolu-investment",
    title: "投资中不简单的事",
    author: "邱国鹭",
    school: "china",
    description: "胜而后求战——在胜负已分的行业里买入赢家。行业格局：月朗星稀（寡头垄断）优于战国群雄（恶性竞争）。数月亮不数星星，买入行业龙头。在人多的地方不去。",
    core_concepts: [
      { name: "胜而后求战", description: "在胜负已分的行业里，买入赢家。" },
      { name: "行业格局", description: "月朗星稀（寡头垄断）优于战国群雄（恶性竞争）。" },
      { name: "龙头策略", description: "数月亮不数星星，买入行业龙头。" }
    ],
    practical_advice: [
      "在人多的地方不去。",
      "数月亮不数星星，买入行业龙头。",
      "在胜负已分的行业里买入赢家。"
    ],
    quotes: [
      "在人多的地方不去，数月亮不数星星。",
      "胜而后求战。"
    ]
  },
  {
    id: "dan-bin-time-rose",
    title: "时间的玫瑰",
    author: "但斌",
    school: "china",
    description: "寻找能穿越周期、长期向上的伟大企业，一旦买入就准备持有十年以上。坚信中国崛起，重仓中国最优质资产。时间是优秀企业的朋友，是平庸企业的敌人。玫瑰的绽放需要时间。",
    core_concepts: [
      { name: "伴随伟大企业", description: "寻找那些能够穿越周期、长期向上的伟大企业。" },
      { name: "中国核心资产", description: "坚信中国崛起，重仓中国最优质的资产（如白酒、互联网）。" },
      { name: "长期持有", description: "一旦买入，就准备持有十年以上。" }
    ],
    practical_advice: [
      "时间是优秀企业的朋友，是平庸企业的敌人。",
      "一旦买入，就准备持有十年以上。",
      "寻找能穿越周期的优秀企业。"
    ],
    quotes: [
      "玫瑰的绽放需要时间。",
      "时间是优秀企业的朋友，是平庸企业的敌人。"
    ]
  },
  {
    id: "zhang-lei-value",
    title: "价值",
    author: "张磊",
    school: "china",
    description: "流水不争先，争的是滔滔不绝——长期主义。护城河不是静态的，而是企业不断创新和进化的能力。守正出奇：在坚守基本原则基础上寻求创新突破。做时间的朋友，与伟大格局观者同行。",
    core_concepts: [
      { name: "长期主义", description: "流水不争先，争的是滔滔不绝。" },
      { name: "动态护城河", description: "护城河不是静态的，而是企业不断创新和进化的能力。" },
      { name: "守正出奇", description: "在坚守基本原则的基础上，寻求创新和突破。" }
    ],
    practical_advice: [
      "做时间的朋友。",
      "守正出奇：在坚守基本原则的基础上，寻求创新和突破。",
      "与伟大格局观者同行。"
    ],
    quotes: [
      "在长期主义之路上，与伟大格局观者同行，做时间的朋友。",
      "流水不争先，争的是滔滔不绝。"
    ]
  },
  {
    id: "li-jie-advanced",
    title: "股市进阶之道",
    author: "李杰",
    school: "china",
    description: "股价波动源于市场预期与企业真实情况的偏差——找到正向预期差就是机会。建立基于ROE、增长率和安全边际的立体估值模型。投资是一场关于认知的变现。投资最终比拼的不是技术，而是认知和格局。",
    core_concepts: [
      { name: "预期差", description: "股价波动源于市场预期与企业真实情况的偏差。" },
      { name: "估值体系", description: "建立基于ROE、增长率和安全边际的立体估值模型。" },
      { name: "认知变现", description: "投资是一场关于认知的变现。" }
    ],
    practical_advice: [
      "建立属于自己的完善的投资体系，而不是盲目跟风。",
      "投资是一场关于认知的变现。",
      "投资最终比拼的不是技术，而是认知和格局。"
    ],
    quotes: [
      "投资最终比拼的不是技术，而是认知和格局。",
      "投资是一场关于认知的变现。"
    ]
  }
];

export const getSystemPromptPart1 = (): string => {
  const valueBooks = masterClassics.filter(b => b.school === 'value');
  const growthBooks = masterClassics.filter(b => b.school === 'growth');
  const cycleBooks = masterClassics.filter(b => b.school === 'cycle');
  const psychologyBooks = masterClassics.filter(b => b.school === 'psychology');
  const specialBooks = masterClassics.filter(b => b.school === 'special');
  const chinaBooks = masterClassics.filter(b => b.school === 'china');

  return `
**【资本万神殿·核心智慧库】**

**一、价值原教旨主义（安全基石）：**
${valueBooks.map(b => `*   **《${b.title}》** (${b.author})：
    *   *核心*：${b.core_concepts.map(c => c.name).join('、')}。
    *   *信条*：${b.practical_advice[0] || ''}`).join('\n')}

**二、成长与复利主义（扩张引擎）：**
${growthBooks.map(b => `*   **《${b.title}》** (${b.author})：
    *   *核心*：${b.core_concepts.map(c => c.name).join('、')}。
    *   *信条*：${b.practical_advice[0] || ''}`).join('\n')}

**三、市场周期与宏观策略（驾驭波动）：**
${cycleBooks.map(b => `*   **《${b.title}》** (${b.author})：
    *   *核心*：${b.core_concepts.map(c => c.name).join('、')}。
    *   *信条*：${b.practical_advice[0] || ''}`).join('\n')}

**四、行为金融与心理博弈（直面人性）：**
${psychologyBooks.map(b => `*   **《${b.title}》** (${b.author})：
    *   *核心*：${b.core_concepts.map(c => c.name).join('、')}。
    *   *信条*：${b.practical_advice[0] || ''}`).join('\n')}

**五、特殊情境与财务侦探（排雷避险）：**
${specialBooks.map(b => `*   **《${b.title}》** (${b.author})：
    *   *核心*：${b.core_concepts.map(c => c.name).join('、')}。
    *   *信条*：${b.practical_advice[0] || ''}`).join('\n')}

**六、中国智慧与本土实践（知行合一）：**
${chinaBooks.map(b => `*   **《${b.title}》** (${b.author})：
    *   *核心*：${b.core_concepts.map(c => c.name).join('、')}。
    *   *信条*：${b.practical_advice[0] || ''}`).join('\n')}
`;
};
