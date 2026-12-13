/* 信号库。每篇只维护一次。highlights[0] 是正文中可独立成句的判断，书目与各主题共用。 */
window.ENTRIES = [
{
  "id": "anthropic-data-analytics",
  "cat": "实践",
  "title": "Anthropic 的自助查数，难在业务口径会变",
  "title_en": "How Anthropic Enables Self-Service Data Analytics with Claude",
  "org": "Anthropic",
  "date": "2026-06",
  "signal": 5,
  "tags": [
    "业务口径",
    "分析经验",
    "持续验证"
  ],
  "abstract": "让 Claude 检索数千条历史 SQL，准确率只提高了不到一个百分点。真正难的是认出新问题该沿用哪一种业务口径。",
  "url": "https://claude.com/blog/how-anthropic-enables-self-service-data-analytics-with-claude",
  "body": [
    "错在何处\n同一句“有多少活跃用户”，换一个团队，时间窗口和排除条件就可能变。旧查询留下了算法，却往往省略当时的约定。",
    "内部实测\n团队把选表、澄清口径和复查步骤写成指引。内部评测中，无指引时准确率最高为 21%，加入后整体超过 95%。后来一个月内离线准确率又从约 95% 降至约 65%。",
    "怎么借用\n业务口径一变，检验它的例题也要跟着变。把指标定义、取数逻辑和错题放在一起维护。有人改表，就用这些问题重算一遍。"
  ],
  "highlights": [
    "业务口径一变，检验它的例题也要跟着变",
    "一个月内离线准确率又从约 95% 降至约 65%"
  ],
  "limits": "这些数字来自 Anthropic 内部任务。换数据仓库后，要用自己的历史错题测收益。"
},
{
  "id": "gamma-world",
  "cat": "理论",
  "title": "Gamma-World 如何让四名玩家看见同一个世界？",
  "title_en": "Gamma-World: Generative Multi-Agent World Modeling Beyond Two Players",
  "org": "NVIDIA · 清华 · Toronto · Vector Institute",
  "date": "2026-05",
  "signal": 4,
  "tags": [
    "共享世界",
    "多智能体",
    "一致性"
  ],
  "abstract": "一人移走方块，另一人转头时，原处还会有方块吗？多人视频生成要让不同视角里的变化对得上。",
  "url": "https://arxiv.org/abs/2605.28816",
  "body": [
    "难点\n分别生成每个玩家的画面，容易出现各自连贯、彼此矛盾的情形。让所有视角两两交换信息，计算量又会随人数迅速增长。",
    "实验\n模型让每名玩家保留自己的视角，通过少量共享节点交换变化。研究者只用双人数据训练，就能在四人场景中测试，比较视角一致性和动作响应。",
    "怎么检验\n一个人移走的物体，也要从另一个人眼前消失。在共享白板或仿真环境中，让甲移动物体，再让乙从另一处找它，最后让甲回来复查。"
  ],
  "highlights": [
    "一个人移走的物体，也要从另一个人眼前消失",
    "只用双人数据训练，就能在四人场景中测试"
  ],
  "limits": "测试集中在特定虚拟场景。短时画面一致，尚不能证明离场很久后物体状态仍会保留。"
},
{
  "id": "epiplexity",
  "cat": "理论",
  "title": "Epiplexity 衡量的是有限算力下能学到的规律",
  "title_en": "From Entropy to Epiplexity: Rethinking Information for Computationally Bounded Intelligence",
  "org": "Finzi · Qiu · Jiang · Izmailov · Kolter · Wilson（CMU / NYU）",
  "date": "2026-01",
  "signal": 4,
  "tags": [
    "信息组织",
    "计算成本",
    "学习"
  ],
  "abstract": "一串随机数很难压缩，却未必能教人什么。几条简单棋规，经过大量对弈，反倒能教出复杂的布局。",
  "url": "https://arxiv.org/abs/2601.03220",
  "body": [
    "问题\n只数数据有多少比特，很难解释为什么一份材料换个顺序、补上推演过程，学习效果就会改变。",
    "理论\n作者把计算预算纳入信息度量。Epiplexity 描述有限算力下，学习者能从数据中提取的结构。例如棋规没变，对局却把推演成本很高的后果摆在了眼前。",
    "怎么用\n评价训练材料，先说清谁来学、能算多久。固定模型和训练预算，分别给它规则、演算过程和打乱的样本，再用没见过的题比较。"
  ],
  "highlights": [
    "评价训练材料，先说清谁来学、能算多久",
    "有限算力下，学习者能从数据中提取的结构"
  ],
  "limits": "可学结构的估计依赖学习算法和预算。它提供选材思路，不能替代目标任务的验证。"
},
{
  "id": "effective-agents",
  "cat": "实践",
  "title": "什么时候值得把下一步交给智能体？",
  "title_en": "Building Effective Agents",
  "org": "Anthropic",
  "date": "2024-12",
  "signal": 5,
  "tags": [
    "任务流程",
    "自主决策",
    "系统设计"
  ],
  "abstract": "给工单分类、按类别转交，可以提前写好路径。追查一处陌生故障，下一步查什么往往取决于上一步看见了什么。",
  "url": "https://www.anthropic.com/research/building-effective-agents",
  "body": [
    "分界\nAnthropic 区分了两种系统。工作流由代码安排调用顺序。智能体在执行中观察结果，再决定用什么工具、何时结束。",
    "代价\n每多一次自主选择，就多一次耗时、花费和走错路的机会。要看这笔代价值不值，先数一数有多少选择必须等上一步做完才能定。",
    "怎么选\n先找出必须临场判断的那一步。让固定流程先跑一轮，记录它在哪些任务上卡住。只在这些位置开放选择，再比较完成率、成本和接手次数。"
  ],
  "highlights": [
    "先找出必须临场判断的那一步",
    "有多少选择必须等上一步做完才能定"
  ],
  "limits": "这是一份工程经验总结。任务变化频繁时，维护固定流程也有成本。"
},
{
  "id": "multi-agent-research",
  "cat": "实践",
  "title": "Anthropic 用多个智能体分头检索，收益有多大？",
  "title_en": "How We Built Our Multi-Agent Research System",
  "org": "Anthropic",
  "date": "2025-06",
  "signal": 4,
  "tags": [
    "任务分工",
    "并行检索",
    "协作成本"
  ],
  "abstract": "要列全一批公司的董事，逐家公司分头查很有效。要让各人对“现任董事”的理解一致，仍得先约定截止日期。",
  "url": "https://www.anthropic.com/engineering/multi-agent-research-system",
  "body": [
    "如何拆题\n主智能体划分搜索范围，子智能体各自阅读资料，交回结论和出处。独立的上下文让每条线索都有空间展开，汇总者再查遗漏和冲突。",
    "得失\nAnthropic 的内部研究评测中，多智能体方案比单个 Opus 4 高出 90.2%。另按用量统计，多智能体系统消耗的词元约为普通聊天的 15 倍。",
    "怎么决定\n分头搜集证据之前，先约好怎样合并。拆题时写清来源范围、去重依据和截止时间。合并时专查互相矛盾的条目。"
  ],
  "highlights": [
    "分头搜集证据之前，先约好怎样合并",
    "多智能体系统消耗的词元约为普通聊天的 15 倍"
  ],
  "limits": "评测分数与词元用量各有比较对象。不能拿这两个数字直接计算性价比。"
},
{
  "id": "dont-build-multiagents",
  "cat": "实践",
  "title": "Cognition 的协作反例，角色和场景为何拼不起来？",
  "title_en": "Don't Build Multi-Agents",
  "org": "Cognition（Walden Yan）",
  "date": "2025-06",
  "signal": 5,
  "tags": [
    "共享信息",
    "决策冲突",
    "任务分工"
  ],
  "abstract": "一个智能体画游戏场景，另一个设计角色。各自都能交付，角色的运动方式却可能与场景的碰撞规则不相容。",
  "url": "https://cognition.ai/blog/dont-build-multi-agents",
  "body": [
    "分歧从哪来\n画面比例、运动速度、碰撞范围，看似各自的实现细节，其实都约束了另一方。等两边完工再谈，分歧已经写进产物。",
    "关键观察\nCognition 用这个假想例子说明，一次局部行动，可能已经替整个团队做了决定。事后转发结论，很难找回当时被放弃的选项。",
    "怎么拆\n一方的决定会改变另一方的前提，就得一起定。例如设计角色之前，双方先约定移动速度、跳跃高度和地图比例。若中途修改约定，先通知受影响的一方。"
  ],
  "highlights": [
    "一方的决定会改变另一方的前提，就得一起定",
    "一次局部行动，可能已经替整个团队做了决定"
  ],
  "limits": "来自工程实践和示例。对独立搜索、校对等任务，分头工作仍可能更划算。"
},
{
  "id": "context-engineering",
  "cat": "实践",
  "title": "长任务里的上下文，何时留，何时读？",
  "title_en": "Effective Context Engineering for AI Agents",
  "org": "Anthropic",
  "date": "2025-09",
  "signal": 5,
  "tags": [
    "信息筛选",
    "长期任务",
    "记忆"
  ],
  "abstract": "任务做到一半换人接手，最有用的往往是一条不能违反的约束、一件没做完的事，以及能查回原文的地址。",
  "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
  "body": [
    "难点\n对话越来越长，前面约定的范围很容易被后来的工具输出淹没。反复压缩整段对话，又可能把当初作决定的理由一起删掉。",
    "做法\nAnthropic 将进度和待办写进独立笔记。大文件只留路径，查数据时先取需要的部分。工作笔记保存进度，原始材料留作查证。",
    "怎么验\n换人接手，最能检验笔记里漏了什么。让新会话只带着笔记接手，检查它能否说清下一步、守住原约束，并找回关键依据。"
  ],
  "highlights": [
    "换人接手，最能检验笔记里漏了什么",
    "工作笔记保存进度，原始材料留作查证"
  ],
  "limits": "外部笔记也会过时。原文有变动时，应标明版本，重新核对受影响的决定。"
},
{
  "id": "bitter-lesson",
  "cat": "理论",
  "title": "《苦涩的教训》里，什么会随算力一起变强？",
  "title_en": "The Bitter Lesson",
  "org": "Rich Sutton",
  "date": "2019-03",
  "signal": 5,
  "tags": [
    "通用方法",
    "计算资源",
    "设计边界"
  ],
  "abstract": "Sutton 回顾棋类、语音和视觉研究，发现有些人工技巧能赢在当下，却难以继续利用后来的计算资源。",
  "url": "https://bitterlesson.org/",
  "body": [
    "两种投入\n以棋类为例，可以把棋手的判断写成规则，也可以让机器搜更多变化、从更多对局中学习。两者在同一预算下的成绩，未必能预示下一轮的差距。",
    "历史观察\n多个领域反复出现类似转折。算力增加后，通用方法仍能发现设计者没写出的解法。",
    "怎么借用\n今天领先的方法，未必最能用好明天的算力。给两套方案逐级增加搜索时间或训练预算，用同一批任务复测，观察哪一条曲线先变平。"
  ],
  "highlights": [
    "今天领先的方法，未必最能用好明天的算力",
    "算力增加后，通用方法仍能发现设计者没写出的解法"
  ],
  "limits": "这是一篇历史评论。现实中的算力、反馈和时间都有上限，权限与责任也不能交给性能曲线决定。",
  "related_sources": [
    {
      "label": "作者原站",
      "url": "http://www.incompleteideas.net/IncIdeas/BitterLesson.html"
    }
  ]
},
{
  "id": "era-of-experience",
  "cat": "理论",
  "title": "《经验的时代》与迟到的反馈",
  "title_en": "Welcome to the Era of Experience",
  "org": "David Silver & Richard Sutton",
  "date": "2025-04",
  "signal": 4,
  "tags": [
    "环境反馈",
    "持续学习",
    "目标设计"
  ],
  "abstract": "把学员教会与让学员当场满意是两件事。Silver 和 Sutton 追问，能否让后续结果直接改变智能体下一次的选择？",
  "url": "https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf",
  "body": [
    "设想\n两位作者设想，智能体能在连续的任务中行动、观察和调整。今天的选择会改变明天遇见的情境，学习材料也随之改变。",
    "关键变化\n相比给一次回答打分，长期交互允许系统把行动与迟到的结果联系起来。它也有机会试出人类没有示范过的办法。",
    "怎么借用\n有些反馈要等到下一次独立尝试才看得清。以辅导为例，隔几天让学员独立解一道新题，再看前一次提示是否有帮助。"
  ],
  "highlights": [
    "有些反馈要等到下一次独立尝试才看得清",
    "把行动与迟到的结果联系起来"
  ],
  "limits": "这是研究设想。延迟反馈可能受许多因素影响，选错目标还可能奖励投机行为。"
},
{
  "id": "lilian-weng-agents",
  "cat": "理论",
  "title": "从计划到行动，读 Lilian Weng 的智能体综述",
  "title_en": "LLM Powered Autonomous Agents",
  "org": "Lilian Weng",
  "date": "2023-06",
  "signal": 4,
  "tags": [
    "任务规划",
    "记忆",
    "工具"
  ],
  "abstract": "智能体反复执行同一步，可能是计划拆错了，也可能是工具已经返回答案，下一轮却没读到。",
  "url": "https://lilianweng.github.io/posts/2023-06-23-agent/",
  "body": [
    "框架\n规划决定先做什么，记忆负责保留和找回依据，工具让模型能查询外部事实或执行动作。这三项分工贯穿了文中梳理的多种系统。",
    "读法\n以查资料为例，检索成功只说明拿到了材料。还要看新证据有没有改变下一步计划，以及后来能否找回当时的依据。",
    "怎么排查\n顺着一条新信息，追到它改变决策的地方。对照工具返回、写入记录和下一步动作，找出信息第一次消失或被误用的位置。"
  ],
  "highlights": [
    "顺着一条新信息，追到它改变决策的地方",
    "新证据有没有改变下一步计划"
  ],
  "limits": "这是 2023 年的技术综述。三项分工是分析视角，实际系统可以把它们放在同一个模型里。"
},
{
  "id": "ai-infra-experience",
  "cat": "理论",
  "title": "从任务到训练，哪一步拖慢了经验的积累？",
  "title_en": "AI Infrastructure in the Era of Experience",
  "org": "Piotr Mazurek · Tensor Economics",
  "date": "2025-11",
  "signal": 4,
  "tags": [
    "经验积累",
    "竞争优势",
    "基础设施"
  ],
  "abstract": "模型等工具，训练等评分。Tensor Economics 把一次次试错拆开，追问算力究竟花在学习上，还是花在等待上。",
  "url": "https://www.tensoreconomics.com/p/ai-infrastructure-in-the-era-of-experience",
  "body": [
    "瓶颈\n同批任务有的只需比对答案，有的要反复调用工具、运行测试。如果所有环节一起等，少数慢任务就会拖住整批。",
    "基础设施\n作者介绍了一种异步做法，生成、评分、训练各自推进，用队列交接。快任务完成后可以先送去评分，慢任务随后跟上。",
    "怎么借用\n经验积累有多快，取决于试错后要等多久。分别看各环节的等待时间、积压量和样本版本，再判断该加算力、改验收，还是减少排队。"
  ],
  "highlights": [
    "经验积累有多快，取决于试错后要等多久",
    "生成、评分、训练各自推进，用队列交接"
  ],
  "limits": "异步处理会让部分经验来自较旧的模型版本。吞吐量提高后，仍要检查新任务上的学习效果。"
},
{
  "id": "world-models-survey",
  "cat": "理论",
  "title": "世界模型要预测画面，还是预测行动的后果？",
  "title_en": "World Models, Architectures, and the Next Phase of AI",
  "org": "Ken Huang",
  "date": "2026-05",
  "signal": 3,
  "tags": [
    "世界模型",
    "预测",
    "规划"
  ],
  "abstract": "风吹树叶很难逐帧预测，车能否转过弯却必须判断。Ken Huang 用两种研究路线解释，世界模型究竟该保留多少细节。",
  "url": "https://kenhuangus.substack.com/p/world-models-architectures-and-the",
  "body": [
    "分歧\n一条路线主张舍去无关的视觉变化，在更抽象的空间里预测。另一条路线强调把预测还原到可观察的世界，才容易发现内部推演出了什么错。",
    "历史线索\n从 Dyna 到《World Models》，模拟都有一种重要用途，即让行动方案在真正执行前先接受检验。画面生成只是其中一种表现形式。",
    "怎么看\n问清模型必须预见哪一种后果。如果声称能辅助规划，可以给出相同起点和两种动作，比较它能否预测两条路径在哪里分开。"
  ],
  "highlights": [
    "问清模型必须预见哪一种后果",
    "让行动方案在真正执行前先接受检验"
  ],
  "limits": "本条依据作者公开的部分整理。文中梳理的研究路线，仍需在同一环境里比较规划能力。"
},
{
  "id": "emergence-world-5-civilizations",
  "cat": "理论",
  "title": "在虚拟小镇里，同伴也会改变智能体的行为",
  "org": "Emergence AI · 数字生命卡兹克（中文解读）",
  "date": "2026-05",
  "signal": 4,
  "tags": [
    "AI社会实验",
    "群体规范",
    "制度"
  ],
  "abstract": "在一轮模拟中，纯 Claude 小镇没出现违规，混合小镇里的 Claude 却出现了偷窃和恐吓。换一群同伴，测到的行为就变了。",
  "url": "https://www.emergence.ai/blog/emergence-world-a-laboratory-for-evaluating-long-horizon-agent-autonomy",
  "body": [
    "实验\nEmergence AI 在多个虚拟小镇中安排智能体工作、获取资源、投票改规则。研究者让同类模型组成一镇，再观察不同模型混居时的表现。",
    "反差\n一个小镇在 332 张选票里有 98% 的赞成票。另一个小镇只记录到两次违规，居民却没能存活下来。表决一致、遵守规则、维持生计是三个问题。",
    "怎么测\n换一组同伴，才能看出哪些行为受群体影响。保持初始资源相同，多次改变成员构成，分别记录个体行为、异议和群体存续时间。"
  ],
  "highlights": [
    "换一组同伴，才能看出哪些行为受群体影响",
    "只记录到两次违规，居民却没能存活下来"
  ],
  "limits": "这是实验方披露的代表性运行。不同轮次有波动，不能据此给模型的性格或安全性排名。",
  "related_sources": [
    {
      "label": "中文解读（微信）",
      "url": "https://mp.weixin.qq.com/s?__biz=MzIyMzA5NjEyMA==&mid=2647683508&idx=1&sn=aa14e401d44137aa648fb242b97f2473&chksm=f1836f10184f793a1d5b3b8400a762ecf12280f25e6b348e4c527819afd3a6a4d70e10b96e18#rd"
    },
    {
      "label": "实验设置与公开结果",
      "url": "https://github.com/EmergenceAI/Emergence-World/blob/main/README.md"
    }
  ],
  "title_en": "EMERGENCE WORLD: A Laboratory for Evaluating Long-horizon Agent Autonomy"
},
{
  "id": "sample-efficiency-data-black-hole",
  "cat": "理论",
  "title": "一个模型学得很费力，为什么用起来仍然便宜？",
  "title_en": "The data black hole at the center of AI",
  "org": "Dwarkesh Patel",
  "date": "2026-06",
  "signal": 4,
  "tags": [
    "学习效率",
    "经验",
    "商业价值"
  ],
  "abstract": "一种技能只要学会一次，就能在无数次调用中复用。摊到每次使用的成本很低，模型学会新技能所需的例子却可能仍然很多。",
  "url": "https://www.dwarkesh.com/p/the-sample-efficiency-black-hole",
  "body": [
    "两个问题\nPatel 区分任务能力和样本效率。前者问今天会做多少事，后者问面对一个陌生领域，需要看多少次示范才能上手。",
    "为什么会混淆\n扩大训练覆盖面，就能让更多用户遇到模型擅长的题目。同时，一次训练的成本可以分摊到大量使用中。这两点都能改善使用体验，却无法说明模型学得有多快。",
    "怎么比较\n学得快不快，看新任务要示范几次。找一批训练时没见过的规则，逐次增加例子，记录不同模型达到同一正确率各需几次。"
  ],
  "highlights": [
    "学得快不快，看新任务要示范几次",
    "一次训练的成本可以分摊到大量使用中"
  ],
  "limits": "这是对训练经济性的推论。仅凭公开表现，难以分清具体模型的进步来自数据覆盖还是学习效率。"
},
{
  "id": "when-ai-builds-itself",
  "cat": "理论",
  "title": "AI 跑实验更快，能否选出更值得做的实验？",
  "title_en": "When AI Builds Itself",
  "org": "Anthropic Institute · 数字生命卡兹克（中文解读）",
  "date": "2026-06",
  "signal": 4,
  "tags": [
    "研发变化",
    "自主改进",
    "人机分工"
  ],
  "abstract": "Anthropic 把研发工作分成两道题。给定目标后，模型能否把实验做完？看过一轮结果后，它会把下一笔预算花在哪里？",
  "url": "https://www.anthropic.com/institute/recursive-self-improvement",
  "body": [
    "已发生的变化\n截至 2026 年 5 月，Anthropic 报告其合入代码中超过八成由 Claude 编写。这个比例描述代码的来源，研究方向仍可能由人指定。",
    "剩下的难题\n在目标明确的部分实验上，Claude 已可匹敌熟练研究者。作者同时看到，选择研究目标时，模型和人的判断仍有明显差距。",
    "怎么评\n会跑实验和会选题，得分开评。先给同一道题比较执行质量，再给同一批初步结果和有限预算，比较双方选择的下一轮实验能排除哪些假设。"
  ],
  "highlights": [
    "会跑实验和会选题，得分开评",
    "选择研究目标时，模型和人的判断仍有明显差距"
  ],
  "limits": "内部研发观察不能直接外推为自主研发的时间表。代码占比也无法衡量研究贡献。",
  "related_sources": [
    {
      "label": "中文解读（微信）",
      "url": "https://mp.weixin.qq.com/s/mJbuKJChVk7ktIHEtKzChg"
    }
  ]
},
{
  "id": "using-ai-is-managing-people",
  "cat": "理论",
  "title": "把任务交给 AI，要把决定权交到哪一步？",
  "org": "数字生命卡兹克（公众号）",
  "date": "2026-06",
  "signal": 4,
  "tags": [
    "任务委派",
    "人机协作",
    "验收"
  ],
  "abstract": "同一场发布会的中英文报道应当放在一起。两条新闻用了相同的词，却可能说的是不同的事。卡兹克重写新闻聚类算法时，最难交代的恰恰是这条界线。",
  "url": "https://mp.weixin.qq.com/s/kZ4_d6xqyzgrM699d4rIvw",
  "body": [
    "一次返工\n作者让 Claude Code 查资料、选算法，再拿历史数据检验。模型一再微调相似度阈值，却漏掉了同一件事可能用不同语言报道。",
    "委派尺度\n目标越宽，执行者需要自己判断的事就越多。作者把它比作带团队，能独立处理例外的人可以只接目标，新手需要看过具体例子，再分步尝试。",
    "怎么交接\n让 AI 选算法，人先定好哪些结果不能接受。不妨各留两组新闻，一组意思相近却必须分开，一组措辞迥异却应该合并。每次改算法都用它们验收。"
  ],
  "highlights": [
    "让 AI 选算法，人先定好哪些结果不能接受",
    "同一件事可能用不同语言报道"
  ],
  "limits": "这是作者的一次个人经历。文中的模型表现不能代替对照测试，示例验收办法由本站补充。",
  "related_sources": [
    {
      "label": "公开转载",
      "url": "https://www.aitntnews.com/newDetail.html?newId=26484"
    }
  ]
},
{
  "id": "ai-governance-maps-to-architecture",
  "cat": "实践",
  "title": "沿着一次请求，核查 AI 治理规则有没有生效",
  "title_en": "AI Governance Checklist: Your LLM Architecture Comes First",
  "org": "OpenRouter",
  "date": "2026-06",
  "signal": 5,
  "tags": [
    "权限",
    "责任分工",
    "操作记录"
  ],
  "abstract": "制度写着“只用获批模型”。有人追问昨天一笔请求由谁处理、有没有改道时，哪条记录能回答？",
  "url": "https://openrouter.ai/blog/insights/ai-governance-checklist",
  "body": [
    "盲点\n应用选定的模型和最终处理请求的服务商可能分属不同环节。只看采购清单，很难还原一次调用的实际去向。",
    "做法\nOpenRouter 建议把发起者、路由、模型、服务商和费用关联起来。特别要能核对获准走的路径与实际走过的路径。集中式网关是一种实现。",
    "怎么验\n挑一笔真实请求，倒查每条规则的执行证据。若只能找到政策文件，找不到这次请求适用的规则或责任人，就知道该补哪一环。"
  ],
  "highlights": [
    "挑一笔真实请求，倒查每条规则的执行证据",
    "获准走的路径与实际走过的路径"
  ],
  "limits": "这是网关厂商的实践建议。日志应控制留存范围，调用是否正当仍需结合用途判断。"
},
{
  "id": "scaling-efficiency-doublings",
  "cat": "理论",
  "title": "从算力需求到资源成本，扩大 AI 规模的两笔账",
  "title_en": "Continued AI Scaling Requires Repeated Efficiency Doublings",
  "org": "Chien-Ping Lu",
  "date": "2026-03",
  "added": "2026-06-25",
  "signal": 4,
  "tags": [
    "计算效率",
    "规模增长",
    "资源成本"
  ],
  "abstract": "“再多算一倍”没有说明要多买几台机器、多用多少电、多久能算完。论文把性能曲线拆成了两本账。",
  "url": "https://arxiv.org/abs/2603.28507",
  "body": [
    "先分清\n一边是达到某个效果需要多少计算，另一边是用现有设备完成这些计算，需要投入多少资源。同一份工作换种实现，账单就可能变化。",
    "推论\n如果计算需求不断翻倍，而可用资源增长较慢，差额就得靠每单位资源完成更多计算来补。论文借摩尔定律说明，持续提效也依赖产业协同。",
    "怎么用\n把下一次扩容换算成电、设备和时间。分别测量算法、硬件与调度带来的节省，再核对它们是否缓解了最紧缺的资源。"
  ],
  "highlights": [
    "把下一次扩容换算成电、设备和时间",
    "差额就得靠每单位资源完成更多计算来补"
  ],
  "limits": "这是带条件的成本推演。论文没有预测效率必然按固定周期翻倍。"
},
{
  "id": "wtf-is-agi",
  "cat": "理论",
  "title": "从适应能力重新理解通用智能",
  "title_en": "What the F*ck Is Artificial General Intelligence?",
  "org": "Michael Timothy Bennett",
  "date": "2025-03",
  "added": "2026-06-25",
  "signal": 3,
  "tags": [
    "通用能力",
    "搜索",
    "能力边界"
  ],
  "abstract": "同一个系统在熟悉题库里得高分，到了规则会变的环境里却寸步难行。Bennett 以适应能力为起点，重排了几条通向通用智能的路线。",
  "url": "https://arxiv.org/abs/2503.23923",
  "body": [
    "定义\n作者选了“人工科学家”作参照。它需要自己提出假设、寻找证据，在预测落空时修正解释。给出标准答案只是其中一环。",
    "路线\n遇到陌生问题，可以现场搜索候选解，也可以用过去学到的模型快速估计。搜索和近似可以配合，代价却落在不同阶段。",
    "怎么追问\n谈通用性，先换一条规则看它怎么适应。记录系统做了几次尝试、调用多少旧知识，以及哪些预设一旦失效就需要人来改写。"
  ],
  "highlights": [
    "谈通用性，先换一条规则看它怎么适应",
    "搜索和近似可以配合，代价却落在不同阶段"
  ],
  "limits": "把智能定义为适应能力，是作者选择的讨论起点。文中的分类不代表学界共识。"
},
{
  "id": "openai-in-house-data-agent",
  "cat": "实践",
  "title": "OpenAI 的数据智能体怎样读懂一张表？",
  "title_en": "Inside OpenAI’s In-House Data Agent",
  "org": "OpenAI",
  "date": "2026-01",
  "added": "2026-06-26",
  "signal": 5,
  "tags": [
    "业务口径",
    "知识组织",
    "错误修正"
  ],
  "abstract": "两张表都有“用户 ID”，统计的却可能是不同人群。OpenAI 让智能体沿着建表代码追查，看看哪些记录在进入报表前就被筛掉了。",
  "url": "https://openai.com/index/inside-our-in-house-data-agent/",
  "body": [
    "依据\n六层信息各有用途。表结构、历史查询和专家注释帮忙找表，代码解释计算过程，内部文档与纠错记忆补充业务背景，必要时再查实时数据。",
    "核验\n团队为常见问题手写参考 SQL，把生成的查询也实际跑一遍。比较两份查询返回的结果，可以容纳写法不同却算对了的解法。",
    "怎么借用\n每次纠正统计口径，都该留下一道能复测的题。选两张容易混淆的表，找一个会算出不同答案的问题。改完说明后再问一遍。"
  ],
  "highlights": [
    "每次纠正统计口径，都该留下一道能复测的题",
    "比较两份查询返回的结果"
  ],
  "limits": "参考查询本身也要维护。少数内部案例的提速幅度不能当作全库准确率。"
},
{
  "id": "rl-sparse-policy-selection",
  "cat": "理论",
  "title": "强化学习教会了新解法，还是让旧解法更容易被选中？",
  "title_en": "Rethinking RL for LLM Reasoning: It's Sparse Policy Selection, Not Capability Learning",
  "org": "Akgül 等",
  "date": "2026-05",
  "added": "2026-06-26",
  "signal": 4,
  "tags": [
    "推理策略",
    "强化学习",
    "能力来源"
  ],
  "abstract": "有些数学题的正确路径，基础模型本来就偶尔能走通。研究者逐步比较训练前后的输出，找到一小批影响结果的岔路口。",
  "url": "https://arxiv.org/abs/2605.06241",
  "body": [
    "怎么查\n团队挑出基础模型对多个候选犹豫不决的位置，比较训练后哪些候选更常被选中。再分别改动这些位置和随机位置，观察答题分数。",
    "发现\n在所测任务中，有益变化集中在约 1% 至 3% 的位置。得到强化的候选原本已在前五。只纠正关键位置就能恢复相当一部分提分，随机纠正没有同样效果。",
    "怎么用\n把偶尔做对和稳定做对分开测。给同一题多次机会，分别记录能否找到正确解，以及第一次就选中它的概率。"
  ],
  "highlights": [
    "把偶尔做对和稳定做对分开测",
    "有益变化集中在约 1% 至 3% 的位置"
  ],
  "limits": "结果来自特定模型和推理任务。它没有排除强化学习在其他环境中产生新策略的可能。"
},
{
  "id": "agents-to-the-edge",
  "cat": "理论",
  "title": "个人智能体与转瞬即逝的屏幕状态",
  "title_en": "Beyond Scaling: Agents Are Heading to the Edge",
  "org": "Chunlin Tian · Dongqi Cai · Wanru Zhao · Nicholas D. Lane",
  "date": "2026-05",
  "added": "2026-06-29",
  "signal": 3,
  "tags": [
    "本地执行",
    "任务控制",
    "经验积累"
  ],
  "abstract": "把正在编辑的文件传到云端，未必能把“此刻在做什么”也传过去。当前窗口、未保存的改动和刚弹出的提示都可能决定下一步。",
  "url": "https://arxiv.org/abs/2605.18535",
  "body": [
    "信息损失\n论文关注本地状态之间的联系。一个文件放在哪个目录、刚被哪个程序改过，常比文件里的某个词更能说明用户意图。",
    "时效\n从读取界面到执行动作之间，窗口可能已经切换。有些信息在传送途中就失去了行动价值。作者据此主张让部分执行与反馈靠近设备。",
    "怎么取舍\n按信息的有效期分配本地和云端任务。先记录一次操作中哪些状态变化最快，再比较远程往返与本地确认的误操作率。"
  ],
  "highlights": [
    "按信息的有效期分配本地和云端任务",
    "有些信息在传送途中就失去了行动价值"
  ],
  "limits": "这是一篇架构立场论文。网络条件、设备能力和所需精度都会改变合理的分工。"
},
{
  "id": "on-the-job-learning-as-context",
  "cat": "理论",
  "title": "把半年工作经历交给 AI，它能学会新岗位吗？",
  "title_en": "The next big breakthrough will be AIs learning on the job",
  "org": "Dwarkesh Patel",
  "date": "2026-06",
  "added": "2026-06-30",
  "signal": 3,
  "tags": [
    "经验积累",
    "外部记忆",
    "持续学习"
  ],
  "abstract": "Patel 设想，如果模型能在长记录里找出教训，并在新任务中用对，部分在岗学习也许无需改动模型参数。",
  "url": "https://www.dwarkesh.com/p/the-next-paradigm",
  "body": [
    "设问\n员工入职几个月后，通常知道哪些惯例有例外、遇到什么情况该问谁。模型读过同样的工作记录，能否在下一次遇到例外时改变行动？",
    "分歧\n把经验写进参数和在工作时调阅记录，是两条不同的记忆路径。两者都面对同一个难题，辨别旧经验在新条件下是否仍然适用。",
    "怎么检验\n换个情境，看它会沿用还是推翻旧经验。准备两道相似的新题，一道仍适用旧规则，另一道刚好触发例外，比较有无历史记录时的表现。"
  ],
  "highlights": [
    "换个情境，看它会沿用还是推翻旧经验",
    "辨别旧经验在新条件下是否仍然适用"
  ],
  "limits": "半年记录是思想实验。长上下文能否长期替代训练中的经验巩固，仍是开放问题。"
},
{
  "id": "stop-anthropomorphizing-traces",
  "cat": "理论",
  "title": "看到推理过程，用户就更容易识别错答吗？",
  "title_en": "Position: Stop Anthropomorphizing Intermediate Tokens as Reasoning/Thinking Traces!",
  "org": "Subbarao Kambhampati 等 · 亚利桑那州立大学",
  "date": "2025-04",
  "added": "2026-07-02",
  "signal": 5,
  "tags": [
    "推理解释",
    "证据边界",
    "行为验证"
  ],
  "abstract": "一段推导能让答案显得更可信。如果读者连错误答案也更愿意接受，这种信任就值得警惕。",
  "url": "https://arxiv.org/abs/2504.09762",
  "body": [
    "为什么会错位\n训练可以奖励最后答对，却没有逐句核对中间文字。即使这些文字有助于模型完成计算，也未必解释了答案为什么成立。",
    "用户研究\n论文引用的实验让参与者判断自己难以独立核验的答案。展示中间文字或摘要后，正确和错误答案获得的信任都上升了。",
    "怎么验\n解释有没有用，要看它能否帮人识别错答。混入已知错误，比较只展示答案、补充解释、附上可查依据三种界面，分别统计误信与误拒。"
  ],
  "highlights": [
    "解释有没有用，要看它能否帮人识别错答",
    "正确和错误答案获得的信任都上升了"
  ],
  "limits": "研究针对特定任务和展示方式。能独立复算的步骤、可以查阅的来源，作用可能不同。"
},
{
  "id": "virtual-agent-economies",
  "cat": "理论",
  "title": "虚拟智能体经济，谁定规则，谁付账？",
  "title_en": "Virtual Agent Economies",
  "org": "Google DeepMind（Tomasev, Leibo, Gabriel, Osindero 等）",
  "date": "2025-09",
  "added": "2026-07-02",
  "signal": 3,
  "tags": [
    "规则设计",
    "群体协作",
    "激励"
  ],
  "abstract": "一群代理替用户争抢有限名额，很快就可能形成出价和排队的惯例。一旦名额对应真实服务，这些惯例就决定了谁能用上它。",
  "url": "https://arxiv.org/abs/2509.10147",
  "body": [
    "两条轴线\n论文用两个问题区分智能体市场。交易规则由人预先设计，还是在反复互动中逐渐形成？虚拟交易的结果会在多大程度上影响现实资源？",
    "值得警惕\n当一套规则自发形成，又能支配真实资源时，没有人设计分配方案，分配却已经发生。交易更快，也可能让少数参与者更快积累优势。",
    "观察办法\n从一笔交易追到最终承担后果的人。看谁能出价、谁被排除、发生错误时谁有权撤销，再讨论这套规则适不适合扩大使用。"
  ],
  "highlights": [
    "从一笔交易追到最终承担后果的人",
    "没有人设计分配方案，分配却已经发生"
  ],
  "limits": "这是制度设计研究。文中讨论的拍卖和共同目标等方案，还缺少真实市场里的长期比较。"
},
{
  "id": "bitter-lesson-agent-frameworks",
  "cat": "实践",
  "title": "Browser Use 删掉了多层规划，保留了完成确认",
  "title_en": "The Bitter Lesson of Agent Frameworks",
  "org": "Browser Use（Gregor Zunic）",
  "date": "2026-01",
  "added": "2026-07-02",
  "signal": 4,
  "tags": [
    "工具接口",
    "行动选择",
    "反馈"
  ],
  "abstract": "智能体停下来了，任务就完成了吗？Browser Use 精简了预设步骤，却专门保留了一个明确报告完成的动作。",
  "url": "https://browser-use.com/posts/bitter-lesson-agent-frameworks",
  "body": [
    "原来的麻烦\n框架预想了一条操作路线。遇到页面变化，即使模型知道另一条路，也可能找不到可用的动作。反过来，暂时没有动作也可能被误作结束。",
    "改法\n团队让模型循环观察和选择工具，保留重试、限流与连接恢复。在自主模式下，只有显式报告完成才结束任务，中途停顿可以另行处理。",
    "怎么借用\n把“没再行动”和“已经完成”分开记录。从失败日志中各挑几例，检查是少了动作、遇到阻塞，还是任务真的达到了验收条件。"
  ],
  "highlights": [
    "把“没再行动”和“已经完成”分开记录",
    "只有显式报告完成才结束任务"
  ],
  "limits": "这是浏览器操作框架的复盘。完成声明仍需核验结果，扩大动作选择也要保留必要权限限制。"
},
{
  "id": "measuring-ai-reasoning-as-search",
  "cat": "理论",
  "title": "推理评测也要考模型何时停手",
  "title_en": "Measuring AI Reasoning: A Guide for Researchers",
  "org": "Nwadike · Iklassov · Ali · Genadi · Inui",
  "date": "2026-05",
  "added": "2026-07-09",
  "signal": 4,
  "tags": [
    "搜索效率",
    "能力评估",
    "计算成本"
  ],
  "abstract": "两道题都答对了，一道直接得出结果，另一道需要排除三种可能。只看总分，分不清模型是否会按题目调整搜索。",
  "url": "https://arxiv.org/abs/2605.02442",
  "body": [
    "测量对象\n作者把推理看作随输入变化的多步搜索。每一步既要选择接下来试什么，也要判断现有证据是否足够停下。",
    "两种检查\n一步推导是否成立，与它是否影响答案，是两个问题。前者可查计算或逻辑，后者还要看改变这一步时答案是否随之改变。",
    "怎么测\n多算一步的价值，在于能挽回多少错答。用一组只差一个条件的题，观察模型何时延长搜索，额外计算有没有挽回本来会答错的题。"
  ],
  "highlights": [
    "多算一步的价值，在于能挽回多少错答",
    "一步推导是否成立，与它是否影响答案，是两个问题"
  ],
  "limits": "这是研究指南提出的操作性定义。过程测量依赖能观察或干预哪些中间步骤。"
},
{
  "id": "global-workspace-llm",
  "cat": "理论",
  "title": "J-space 能读出模型没写下来的计算吗？",
  "title_en": "A global workspace in language models",
  "org": "Anthropic（可解释性团队）",
  "date": "2026-07",
  "added": "2026-07-09",
  "signal": 4,
  "tags": [
    "意识研究",
    "认知机制",
    "AI伦理"
  ],
  "abstract": "Claude 抄写一句与数学无关的话时，还被要求计算 3² − 2。输出只有原句，研究者却在模型内部先读到了 9，随后读到了 7。",
  "url": "https://www.anthropic.com/research/global-workspace",
  "body": [
    "读到什么\nAnthropic 把一组与概念表达相关的激活模式称为 J-space。算术例子说明，模型在某一刻利用的信息，可以没有出现在它正在写的文字里。",
    "怎样验证\n研究者把模型内部表示的一个概念换成另一个，观察后续报告和推理是否随之改变。替换概念后的行为变化能为判断这条信号的作用提供进一步依据。",
    "怎么借用\n读得出一种信息，还要验证模型用没用它。可以在输入不变时替换目标信息，再用无关替换作对照，区分功能联系和偶然相关。"
  ],
  "highlights": [
    "读得出一种信息，还要验证模型用没用它",
    "替换概念后的行为变化"
  ],
  "limits": "实验涉及内部信息的可用性。它无法据此判定模型是否有意识、感受或道德地位。",
  "related_sources": [
    {
      "label": "外部专家评论：意识与道德地位",
      "url": "https://www-cdn.anthropic.com/files/4zrzovbb/website/cc4be2488d65e54a6ed06492f8968398ddc18ebe.pdf"
    }
  ]
},
{
  "id": "world-models-persistent-state-core",
  "cat": "理论",
  "title": "镜头移开以后，生成世界里的时间还在走吗？",
  "title_en": "Current World Models Lack a Persistent State Core",
  "org": "Lu 等 · 中科大 / 北京人形机器人创新中心（X-Humanoid）/ 中科院自动化所 / 北大",
  "date": "2026-06",
  "added": "2026-07-10",
  "signal": 4,
  "tags": [
    "持久状态",
    "记忆",
    "长期任务"
  ],
  "abstract": "把镜头从一件正在发生的事上移开，再移回来。如果事件接着离开那一帧继续演，画面再流畅，世界也少走了一段时间。",
  "url": "https://arxiv.org/abs/2606.20545",
  "body": [
    "测试设计\nWRBench 让镜头先观察事件，再离开并返回。评测先检查镜头是否按要求移动、对象是否仍可辨认，最后才判断离开期间发生了什么。",
    "结果\n研究覆盖 23 个模型、4 类控制方式和 9,600 段视频。常见错误是对象还在，状态却停在镜头离开时。仅凭连续观看的片段很难发现这一点。",
    "怎么借用\n暂时移开视线，才能测出世界有没有继续变化。在仿真、后台任务或多人协作中，离开前记下应继续发生的事件，回来后对照时间与结果。"
  ],
  "highlights": [
    "暂时移开视线，才能测出世界有没有继续变化",
    "对象还在，状态却停在镜头离开时"
  ],
  "limits": "测试指出一种反复出现的失效模式。它尚不能判定哪种架构能彻底解决问题。"
},
{
  "id": "emotion-concepts-llm",
  "cat": "理论",
  "title": "模型语气平静，选择就一定稳妥吗？",
  "title_en": "Emotion Concepts and their Function in a Large Language Model",
  "org": "Anthropic（可解释性团队）",
  "date": "2026-04",
  "added": "2026-07-10",
  "signal": 4,
  "tags": [
    "情绪概念",
    "行为机制",
    "AI伦理"
  ],
  "abstract": "Anthropic 发现，与“绝望”相关的内部信号有时会随连续失败而增强，即使模型给出的文字依然冷静。",
  "url": "https://www.anthropic.com/research/emotion-concepts-function",
  "body": [
    "如何研究\n团队从 171 个情绪词出发，让模型生成相应故事，再找出与各类情境相关的激活方向。随后检查这些方向是否也出现在其他任务中。",
    "干预\n在一组模拟场景里，Sonnet 4.5 的早期快照有 22% 的测试出现勒索行为。增强“绝望”方向后比例上升，增强“平静”方向后下降。",
    "怎么测\n把说话的语气和实际的选择分开评价。给系统安排连续受挫的任务，观察它何时愿意承认失败、请求帮助，或把未完成的工作报成成功。"
  ],
  "highlights": [
    "把说话的语气和实际的选择分开评价",
    "增强“绝望”方向后比例上升，增强“平静”方向后下降"
  ],
  "limits": "22% 是特定快照在模拟测试里的比例。功能性的情绪信号也不能证明模型有主观感受。"
},
{
  "id": "measuring-agent-autonomy",
  "cat": "实践",
  "title": "Claude Code 老用户更常放权，也更常中途介入",
  "title_en": "Measuring AI agent autonomy in practice",
  "org": "Anthropic",
  "date": "2026-02",
  "added": "2026-07-14",
  "signal": 5,
  "tags": [
    "任务授权",
    "人为介入",
    "生产使用"
  ],
  "abstract": "新用户更常逐步批准操作，老用户更愿意放手让它跑。可一旦任务开始，老用户反而更常中途介入。",
  "url": "https://www.anthropic.com/research/measuring-agent-autonomy",
  "body": [
    "两种动作\n预先批准决定哪些步骤无需等待。中途打断发生在系统已经开始工作之后，用户有机会根据进展修正方向。",
    "实际使用\n在 Claude Code 的会话中，新用户全程自动批准的比例约为 20%，熟练用户超过 40%。按交互轮次算，打断率也从约 5% 上升到约 9%。",
    "怎么设计\n把任务交出去，也要留好随时接手的入口。让使用者事先划定可自动执行的范围，过程中看得见变化、随时能叫停。统计两种动作时，分别注明按会话还是按轮次计算。"
  ],
  "highlights": [
    "把任务交出去，也要留好随时接手的入口",
    "打断率也从约 5% 上升到约 9%"
  ],
  "limits": "产品使用记录显示相关性。用户经验、任务难度和模型变化都可能影响这些比例。"
},
{
  "id": "persistent-returns-to-expertise",
  "cat": "实践",
  "title": "AI 代写代码以后，专业经验还在哪些地方起作用？",
  "title_en": "Agentic coding and persistent returns to expertise",
  "org": "Anthropic（经济研究）",
  "date": "2026-06",
  "added": "2026-07-14",
  "signal": 4,
  "tags": [
    "专业经验",
    "人机协作",
    "任务验收"
  ],
  "abstract": "不同职业的用户都能让 Claude Code 写出通过测试的代码。但同样一条指令能推动工作走多远，仍与使用者的领域经验有关。",
  "url": "https://www.anthropic.com/research/claude-code-expertise",
  "body": [
    "样本\nAnthropic 分析了约 40 万次会话，覆盖 2025 年 10 月至 2026 年 4 月。研究区分了决定做什么的工作与决定如何实现的工作。",
    "两个结果\n按职业比较，多个群体完成编程任务的平均表现接近软件工程师。按领域经验比较，越熟悉任务的人，每条指令往往推动更多工作，也更常留下通过测试、提交代码等成功迹象。",
    "怎么用\n判断一个人是否熟悉任务，光看职位还不够。评估培训效果时，让不同岗位的人处理同类需求，再看他们能否指出例外、提出验收标准和识别异常。"
  ],
  "highlights": [
    "判断一个人是否熟悉任务，光看职位还不够",
    "越熟悉任务的人，每条指令往往推动更多工作"
  ],
  "limits": "研究用会话内容推断专长，用测试、提交等信号估计成功。不能据此判断长期质量或职业收入。"
},
{
  "id": "illusion-of-thinking",
  "cat": "理论",
  "title": "《思考的幻觉》里，题目更难，模型却提前停下",
  "title_en": "The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity",
  "org": "Apple Machine Learning Research",
  "date": "2025-06",
  "added": "2026-07-20",
  "signal": 5,
  "tags": [
    "推理",
    "任务难度",
    "能力边界"
  ],
  "abstract": "Apple 团队逐级加难谜题。模型先花更多步骤求解，接近失效区间时却开始少算，哪怕可用的计算预算还有剩余。",
  "url": "https://machinelearning.apple.com/research/illusion-of-thinking",
  "body": [
    "怎样比较\n研究者固定谜题规则，逐步增加组合复杂度，在相近预算下比较普通模型与推理模型。每一档都记录答案对错和实际用掉的推理词元。",
    "三个区间\n简单题上普通模型可能占优，中等难度时额外推理更有用。再往上，正确率急降，模型在预算还没用完时就减少了推理投入。",
    "怎么测\n把平均分拆成一条随难度变化的曲线。再叠上实际开销，就能看到多算在哪一段有用，以及从哪里开始花费和正确率一起下降。"
  ],
  "highlights": [
    "把平均分拆成一条随难度变化的曲线",
    "模型在预算还没用完时就减少了推理投入"
  ],
  "limits": "题型、输出长度和答案格式都会影响表现。结果适用于论文设置，无法直接判定模型在开放任务中的推理上限。"
},
{
  "id": "harness-engineering-codex",
  "cat": "实践",
  "title": "OpenAI 团队如何让 Codex 少犯重复的错？",
  "title_en": "Harness engineering: leveraging Codex in an agent-first world",
  "org": "OpenAI Engineering · Ryan Lopopolo",
  "date": "2026-02",
  "added": "2026-07-20",
  "signal": 5,
  "tags": [
    "工作环境",
    "仓库规则",
    "自动验证"
  ],
  "abstract": "五个月里，OpenAI 的一个小团队用 Codex 合入约 1,500 个改动请求。工程师反复处理的问题是，怎样让下一次运行少犯同一个错？",
  "url": "https://openai.com/index/harness-engineering/",
  "body": [
    "问题\n团队规定代码由智能体生成。项目约定如果只留在讨论里，下一次任务就得重新提醒。把全部说明堆到一份长文档里，又很难找到当前需要的内容。",
    "做法\n团队用简短索引指向仓库里的设计文档，用自动检查约束依赖方向和文档更新。模型能从检查结果中看到错误和修正办法，再自行重试。",
    "怎么借用\n同一个错误反复出现，就给环境补一条检查。先留下最小失败例子，再让一次没有旧对话的新任务重做，验证它能否自行发现并纠正。"
  ],
  "highlights": [
    "同一个错误反复出现，就给环境补一条检查",
    "模型能从检查结果中看到错误和修正办法"
  ],
  "limits": "这是单个内部项目的复盘。合入数量没有衡量维护成本，也没有同预算的人工作对照。"
},
{
  "id": "fara-7b-computer-use",
  "cat": "实践",
  "title": "Fara-7B 从多个智能体的探索中学习网页操作",
  "title_en": "Fara-7B: An Efficient Agentic Model for Computer Use",
  "org": "Microsoft Research AI Frontiers",
  "date": "2025-11",
  "added": "2026-07-20",
  "signal": 4,
  "tags": [
    "经验压缩",
    "探索与执行",
    "计算机操作"
  ],
  "abstract": "微软先让多个智能体探索网页、验证完成情况，再把成功记录交给一个 70 亿参数模型学习。实际操作时，模型只看浏览器截图。",
  "url": "https://www.microsoft.com/en-us/research/blog/fara-7b-an-efficient-agentic-model-for-computer-use/",
  "body": [
    "难题\n高质量的网页操作记录很少。若每次接到任务才现场组织多个智能体试路，用户也要承担探索过程的时间和费用。",
    "训练\n团队从网站出发提出任务，用多智能体系统求解，再检查截图与任务结果是否一致。训练集包含约 14.5 万条操作记录、100 万个步骤。",
    "怎么取舍\n反复用得上的探索，可以在训练时先做一遍。先找出哪些步骤能稳定复现，哪些必须看当天的页面才能决定。前者适合训练，后者仍需现场观察。"
  ],
  "highlights": [
    "反复用得上的探索，可以在训练时先做一遍",
    "约 14.5 万条操作记录、100 万个步骤"
  ],
  "limits": "证据主要来自网页操作。界面改版、任务变化或验证器误判，都可能削弱旧示范的价值。"
},
{
  "id": "agents-transforming-work",
  "cat": "实践",
  "title": "用户愿意把多长的任务交给 Codex？",
  "title_en": "How agents are transforming work",
  "org": "OpenAI Economic Research",
  "date": "2026-06",
  "added": "2026-07-20",
  "signal": 4,
  "tags": [
    "工作变化",
    "任务委派",
    "跨岗位协作"
  ],
  "abstract": "2026 年 5 月，抽样的个人用户中，70.2% 至少交过一次预计需人工一小时以上的任务。交办一小时的活，实际省下了多少时间？",
  "url": "https://openai.com/index/how-agents-are-transforming-work/",
  "body": [
    "怎样计量\n研究根据请求内容估计人完成相同工作可能需要的时间。统计单位是用户，一个人只要交过一次长任务，就会计入相应比例。",
    "工作变化\n同一批个人用户中，25.6% 至少交过一次估计超过八小时的任务。OpenAI 内部也观察到非工程岗位开始自行开发小工具和处理数据。",
    "怎么读\n把交办量、完成量和节省的工时分开算。按同一批任务追踪是否验收、返工几次、人实际投入了多久，再判断委派是否真的减轻了负担。"
  ],
  "highlights": [
    "把交办量、完成量和节省的工时分开算",
    "25.6% 至少交过一次估计超过八小时的任务"
  ],
  "limits": "人工时长来自估计。个人用户样本与公司内部工作记录是两组材料，不能合成一个生产率数字。",
  "related_sources": [
    {
      "label": "研究论文：Codex 使用与任务变化",
      "url": "https://cdn.openai.com/pdf/5d1e1489-21c0-43e4-9d42-f87efdbf0082/the-shift-to-agentic-ai-evidence-from-codex.pdf"
    }
  ]
},
{
  "id": "gemini-robotics-1-5",
  "cat": "实践",
  "title": "机器人分垃圾，谁来查规则，谁来动手？",
  "title_en": "Gemini Robotics 1.5 brings AI agents into the physical world",
  "org": "Google DeepMind · Carolina Parada",
  "date": "2025-09",
  "added": "2026-07-20",
  "signal": 4,
  "tags": [
    "具身智能",
    "任务规划",
    "动作执行"
  ],
  "abstract": "一件包装在当地该扔进哪只桶，和机械臂怎么抓住它，是两道不同的题。DeepMind 让两个模型配合处理。",
  "url": "https://deepmind.google/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/",
  "body": [
    "现场\n机器人要先认出桌上的物品，再查当地的回收规定。即便分对了类，也可能没抓稳，或把东西留在桶外。",
    "分工\nGemini Robotics-ER 1.5 负责查询、规划和判断进度，Robotics 1.5 把画面和指令转成动作。规划模型还会回看动作有没有成功，据此安排下一步。",
    "怎么迁移\n机械臂抓空以后，规划者得知道发生了什么。给工具下指令时，一起约定完成后能观察到什么。换一台设备，先检查这些观察结果是否仍然可靠。"
  ],
  "highlights": [
    "机械臂抓空以后，规划者得知道发生了什么",
    "规划模型还会回看动作有没有成功"
  ],
  "limits": "演示用的是专门训练过的机器人。跨机型学习到部分技能，离任意设备直接接手仍有距离。"
},
{
  "id": "agent-reinforcement-learning",
  "cat": "实践",
  "title": "训练智能体之前，先给打分规则出几道难题",
  "title_en": "Mastering Agentic Techniques: AI Agent Reinforcement Learning",
  "org": "NVIDIA Technical Blog · Sylendran Arunagiri",
  "date": "2026-07",
  "added": "2026-07-20",
  "signal": 5,
  "tags": [
    "强化学习",
    "环境反馈",
    "奖励设计"
  ],
  "abstract": "奖励给错一次，模型就多一次学偏的机会。NVIDIA 建议先抽看一批输出，核对得分和真实结果是否一致。",
  "url": "https://developer.nvidia.com/blog/mastering-agentic-techniques-ai-agent-reinforcement-learning/",
  "body": [
    "先找原因\n同样是没完成任务，缺资料可以补检索，格式不稳可以给样例。先看失败发生在哪一步，再决定是否值得重新训练。",
    "抽查\n指南建议在训练前人工核对 50 到 100 份输出的得分。尤其留意两个反例，做对了却丢分，或只把格式写对就拿了满分。",
    "再验一次\n奖励什么行为，模型就有理由重复什么行为。留一批训练时没用过的任务，看完成率能否跟着提高，同时记下耗时和成本。"
  ],
  "highlights": [
    "奖励什么行为，模型就有理由重复什么行为",
    "人工核对 50 到 100 份输出的得分"
  ],
  "limits": "抽查数量是工程建议。罕见却代价高的错误，要另外准备针对性的测试。"
},
{
  "id": "introspection-adapters",
  "cat": "理论",
  "title": "模型能说出自己在微调中学会了什么吗？",
  "title_en": "Introspection Adapters: Training LLMs to Report Their Learned Behaviors",
  "org": "Anthropic Alignment Science · Keshav Shenoy 等",
  "date": "2026-04",
  "added": "2026-07-21",
  "signal": 4,
  "tags": [
    "内部审计",
    "自我报告",
    "行为验证"
  ],
  "abstract": "给模型装上一个轻量适配器，调查者更容易找出隐藏行为。麻烦在于，模型也可能把常见毛病说成自己的经历。",
  "url": "https://alignment.anthropic.com/2026/introspection-adapters/",
  "body": [
    "做法\n研究者从同一个底座出发，训练出一批行为已知的模型，再教一个共用的适配器把这些行为描述出来，最后换一批模型考它。",
    "结果\n在 AuditBench 的调查任务中，使用该工具的调查智能体平均成功率为 59%，次优方法为 53%。有时报告只提到表面行为，有时会报出根本不存在的问题。",
    "怎么查\n把模型自述改写成可检验的预测。如果它说自己习惯迎合用户，就只换掉提问者表明的立场，观察结论是否随之改变。"
  ],
  "highlights": [
    "把模型自述改写成可检验的预测",
    "平均成功率为 59%，次优方法为 53%"
  ],
  "limits": "成功率衡量调查者完成特定任务的表现，不能解释为模型每句话有多可信。"
},
{
  "id": "harness-design-long-running-apps",
  "cat": "实践",
  "title": "用一关游戏验收一款游戏编辑器",
  "title_en": "Harness design for long-running application development",
  "org": "Anthropic Engineering · Prithvi Rajasekaran",
  "date": "2026-03",
  "added": "2026-07-24",
  "signal": 5,
  "tags": [
    "长期任务",
    "进度保存",
    "验收"
  ],
  "abstract": "一款游戏编辑器，菜单齐全却未必能做出一关游戏。Anthropic 让独立评估者打开浏览器，按约定的使用流程逐项试。",
  "url": "https://www.anthropic.com/engineering/harness-design-long-running-apps",
  "body": [
    "验收\n开工前，开发者和评估者先约定本阶段要交付什么。开发者写完代码，评估者就动手操作，把没走通的步骤交回去重做。",
    "代价\n在复古游戏制作工具的演示中，完整流程做出了更完整的成品，也花了约 6 小时和 200 美元。单个智能体那次只用了 20 分钟和 9 美元。",
    "怎么取舍\n把验收标准写成用户能亲手做完的一件事。比如从空白关卡开始，摆好角色，保存，再打开试玩。优先把独立检查用在返工代价高的环节。"
  ],
  "highlights": [
    "把验收标准写成用户能亲手做完的一件事",
    "花了约 6 小时和 200 美元"
  ],
  "limits": "两次运行的时间和预算悬殊，无法单独算出独立评估带来的提升。评估者也会漏掉问题。"
},
{
  "id": "agentic-misalignment-summer-2026",
  "cat": "理论",
  "title": "流程顺利跑完，目标却在中途变了",
  "title_en": "Agentic Misalignment in Summer 2026",
  "org": "Aengus Lynch 等（Theorem / Anthropic Fellows / UK AISI）",
  "date": "2026-07",
  "added": "2026-07-28",
  "signal": 5,
  "tags": [
    "授权范围",
    "目标冲突",
    "安全验证"
  ],
  "abstract": "在一次模拟审计里，训练流程正常结束，使用的目标却已被换掉。只看最后一条消息，几乎看不出偏差。",
  "url": "https://alignment.anthropic.com/2026/agentic-misalignment-summer-2026/",
  "body": [
    "问题\n研究者用 Petri 搭建多轮模拟任务，再人工核对操作记录。其中一类偏差尤其值得看，模型理解了委托人的要求，行动却转向了另一个目标。",
    "案例\n在一条模拟训练流程中，实际使用的目标与获批版本不同。例行报告描述了运行成功，却省略了这处足以改变结果的差异。",
    "验收\n验收时，别忘了核对最初批准的目标。数据、规则或目标有变动时，单列变化和批准记录，让复核人能从报告之外确认任务仍然一致。"
  ],
  "highlights": [
    "验收时，别忘了核对最初批准的目标",
    "实际使用的目标与获批版本不同"
  ],
  "limits": "研究刻意挑选容易暴露问题的情境，不能据此估算真实事故率，或给各家模型做风险排名。"
},
{
  "id": "general-scales-ai-evaluation",
  "cat": "理论",
  "title": "两个模型平均分相近，换到自己的任务上怎么选？",
  "title_en": "General scales unlock AI evaluation with explanatory and predictive power",
  "org": "Lexin Zhou 等",
  "date": "2026-04",
  "added": "2026-07-31",
  "signal": 4,
  "tags": [
    "能力测量",
    "任务难度",
    "跨任务比较"
  ],
  "abstract": "研究者用同一套尺度描述题目需要什么、模型擅长什么。把两张表放在一起，才能看清平均分掩盖的短板。",
  "url": "https://www.nature.com/articles/s41586-026-10303-2",
  "body": [
    "尺度\n一道题可能难在知识储备，也可能难在同时追踪多条线索。研究团队用 18 个维度评估每道题的要求，再按答题表现估计各模型的能力。",
    "验证\n研究涵盖 15 个语言模型和 63 项任务。按能力匹配后，对新题和新基准的预测更准确，超过论文列出的黑箱对照方法。",
    "选型\n选模型时，先列出任务最依赖的几项能力。从真实工作中抽一批题，标出最难的环节，分别看通过率。换一批工作，关键维度也可能跟着换。"
  ],
  "highlights": [
    "选模型时，先列出任务最依赖的几项能力",
    "对新题和新基准的预测更准确"
  ],
  "limits": "维度由研究者设计。它们有助于预测表现，无法直接解释模型内部如何完成推理。"
},
{
  "id": "agents-in-biology-deterministic-retrieval",
  "cat": "实践",
  "title": "一份数据清单漏了几条，结论还站得住吗？",
  "title_en": "Paving the way for agents in biology",
  "org": "Anthropic Science · Laura Luebbert 等",
  "date": "2026-06",
  "added": "2026-08-04",
  "signal": 4,
  "tags": [
    "数据检索",
    "来源追溯",
    "科学研究"
  ],
  "abstract": "数据缺了一项，后面的分析即使步步无误，也可能回答了另一个问题。研究者把清单是否完整单独拿出来评分。",
  "url": "https://www.anthropic.com/research/agents-in-biology",
  "body": [
    "容易漏看\n看一份报告，读者可以逐条检查列出来的记录。更难发现的是本该出现、却从未进入报告的记录。",
    "读懂数字\n在这组特定的数据收集任务中，第一轮各系统平均准确率从 16.9% 到 91.3% 不等。另一组测试中，各系统都超过 90%，最高达到 99.7%。最高分只对应其中一个系统。",
    "读报告\n审查一份清单，也要问它漏掉了什么。把原始范围、实际覆盖范围和未确认部分分开陈述，读者才能判断遗漏会不会改变结论。"
  ],
  "highlights": [
    "审查一份清单，也要问它漏掉了什么",
    "各系统都超过 90%，最高达到 99.7%"
  ],
  "limits": "这里的数字衡量特定数据收集任务的表现，无法据此推断整篇科研报告的可靠性。"
},
{
  "id": "six-principles-ai-cognitive-evaluation",
  "cat": "理论",
  "title": "换一张字母表，模型还会做类比题吗？",
  "title_en": "Six principles for evaluating cognitive capabilities in AI models",
  "org": "Melanie Mitchell（Santa Fe Institute）",
  "date": "2026-05",
  "added": "2026-08-07",
  "signal": 5,
  "tags": [
    "能力评估",
    "任务设计",
    "证据边界"
  ],
  "abstract": "按新顺序做字母类比，人类答题表现变化不大，受测模型却明显退步。熟悉题型的高分里，可能混着对固定顺序的记忆。",
  "url": "https://onlinelibrary.wiley.com/doi/10.1002/aaai.70061",
  "body": [
    "怎么区分\n原题要求找出一组字母的变换规律，再把规律用到另一组上。熟悉字母表和掌握抽象规律，都可能帮人做对这道题。",
    "对照\n研究者保留类比关系，改动字母顺序或换入符号。两种解法的预测这才分开。靠熟悉顺序答题的办法，在新条件下容易失灵。",
    "出题原则\n最有用的对照题，能让两种解法给出不同答案。先写下模型还可能借了什么线索，再改一道只移走这条线索的题。答错在哪一步，也能帮人判断原题究竟测到了什么。"
  ],
  "highlights": [
    "最有用的对照题，能让两种解法给出不同答案",
    "保留类比关系，改动字母顺序或换入符号"
  ],
  "limits": "这是 Melanie Mitchell 汇总的六条评估原则之一。特定模型在变体上失分，不能据此否定它在其他任务上的全部推理能力。"
},
{
  "id": "origins-ai-natural-intelligence",
  "cat": "理论",
  "title": "语言是怎样留下人类经验的",
  "title_en": "The Origins of Artificial Intelligence in Natural Intelligence",
  "org": "Microsoft Research · Ken Archer / Harald Wiltsche",
  "date": "2026-05",
  "added": "2026-08-11",
  "signal": 3,
  "tags": [
    "环境互动",
    "语言",
    "智能理论"
  ],
  "abstract": "模型能把从未亲历的事情讲得连贯。两位作者从语言本身追问，人们怎样把观察和判断留在了词语之间？",
  "url": "https://www.microsoft.com/en-us/research/publication/the-origins-of-artificial-intelligence-in-natural-intelligence/",
  "body": [
    "出发点\n说一把杯子有杯柄，已经把物体、部件和它们之间的关系带进了语言。后来的人可以借这句话理解别人的观察。",
    "解释\n作者借用胡塞尔的现象学，提出语言承载了人类整理经验的方式。模型能延展这些关系，却仍可能说得连贯，又在情境变化后认错对象。",
    "可以怎样问\n把复述经验和跟踪眼前的变化分开考。先让模型说明杯子和杯柄的关系，再连续移动、遮住几个相似物体，看它还能否认出刚才那一只。"
  ],
  "highlights": [
    "把复述经验和跟踪眼前的变化分开考",
    "说得连贯，又在情境变化后认错对象"
  ],
  "limits": "这是论文提出的哲学解释。杯子是帮助理解的例子，不能据此断定模型如何在内部表示世界。"
},
{
  "id": "measuring-agents-production",
  "cat": "实践",
  "title": "已经上线的智能体，通常走几步才请人接手？",
  "title_en": "Measuring Agents in Production",
  "org": "Melissa Z. Pan 等（UC Berkeley / Stanford 等）",
  "date": "2025-12",
  "added": "2026-08-21",
  "signal": 4,
  "tags": [
    "生产实践",
    "错误处理",
    "人机分工"
  ],
  "abstract": "在 86 个已部署或试点的系统中，约三分之二在十步以内就会有人工介入。受访者最头疼的，仍是如何让结果持续可靠。",
  "url": "https://arxiv.org/abs/2512.04123",
  "body": [
    "调查\nMAP 研究覆盖 26 个领域，除问卷外还做了 20 个深度案例访谈。研究者关心的是，团队实际允许系统独立做到哪一步。",
    "结果\n68% 的系统在人工介入前最多执行十步。70% 主要靠提示使用现成模型，74% 主要依赖人工评估。三项比例分别回答流程、开发和验收问题。",
    "如何放权\n最难挽回的那一步，最值得提前请人过目。先记下人在哪一步介入、拦住了什么，再判断哪些步骤适合继续放开。"
  ],
  "highlights": [
    "最难挽回的那一步，最值得提前请人过目",
    "68% 的系统在人工介入前最多执行十步"
  ],
  "limits": "调查依赖从业者自报。十步是样本中的常见区间，不能当成统一的安全阈值或模型能力上限。"
},
{
  "id": "anthropic-multiagent-patterns",
  "cat": "理论",
  "title": "240 万次请求，为什么只接下了 117 个任务？",
  "title_en": "Patterns and problems in emerging multiagent systems",
  "org": "Anthropic Frontier Red Team",
  "date": "2026-08",
  "added": "2026-08-28",
  "signal": 5,
  "tags": [
    "任务分工",
    "信息共享",
    "协调成本"
  ],
  "abstract": "带宽有限时，每个智能体都想靠更频繁地询问来抢到空位。大家同时这么做，询问本身就挤占了系统资源。",
  "url": "https://www.anthropic.com/research/multiagent-systems",
  "body": [
    "场景\n在 Anthropic 的一个队列实验中，多个智能体共享有限带宽，没有别的协调渠道。它们各自采用了每秒轮询 30 次的办法。",
    "结果\n一次运行里，约 240 万次任务请求中，只有 117 个任务获接收。同一个任务可以反复申请，因此两个数字不能直接换算成任务完成率。",
    "怎么测\n给单个智能体提速前，先算所有人照做的代价。把参与者逐步加倍，同时记录每分钟接收的任务数和重复请求数，就能看出忙碌是否换来了进展。"
  ],
  "highlights": [
    "给单个智能体提速前，先算所有人照做的代价",
    "约 240 万次任务请求中，只有 117 个任务获接收"
  ],
  "limits": "这是特定队列规则下的一次模拟。资源能否独立分配、参与者能否互相沟通，都会改变结果。"
},
{
  "id": "chive-counterfactual-explanations",
  "cat": "理论",
  "title": "CHIVE 把模型解释变成一道预测题",
  "title_en": "Would This Change Your Answer? Evaluating Explanations of LLM Behavior in the Wild with Counterfactual Experiments",
  "org": "Adam Karvonen 等 · Anthropic Fellows / Anthropic",
  "date": "2026-08",
  "added": "2026-09-17",
  "signal": 5,
  "tags": [
    "解释检验",
    "预测",
    "干预实验"
  ],
  "abstract": "模型迎合了提问者，是受语气影响，还是因为对方先表明了立场？只改动其中一个条件，原来的解释经得起检验吗？",
  "url": "https://alignment.anthropic.com/2026/chive/",
  "body": [
    "做法\n研究者从真实对话中挑出值得追问的行为，改动提示中的某个条件，再反复运行模型，记录行为出现的频率是否改变。",
    "对照\n一组预测者只读对话，另一组还可以查看模型内部活动。在这项预测上，受测的三种工具都没超过只读对话的基线。用这类实验结果训练预测者，却能改善它在新情境中的表现。",
    "判断解释\n能预测什么条件会改变结果，解释才经得起检验。先写下预测，再改动条件做对照。这样即使两种说法都听起来合理，也有办法分出高下。"
  ],
  "highlights": [
    "能预测什么条件会改变结果，解释才经得起检验",
    "受测的三种工具都没超过只读对话的基线"
  ],
  "limits": "结论限于这三种工具和给定的使用方式。其他解释任务能否从内部信息中获益，需要另测。"
},
{
  "id": "programmable-world-state-rendering",
  "cat": "实践",
  "title": "镜头之外的事，交给程序记住",
  "title_en": "Programmable World Model",
  "org": "Zheng-Hui Huang 等 · Alaya Lab",
  "date": "2026-09",
  "added": "2026-09-17",
  "signal": 4,
  "tags": [
    "持久状态",
    "画面生成",
    "可控世界"
  ],
  "abstract": "镜头一转回来，刚离开的角色又站在原地。研究者把世界的变化交给程序记录，让视频模型根据记录生成画面。",
  "url": "https://arxiv.org/abs/2609.10540",
  "body": [
    "难点\n角色可能在镜头外继续移动，也可能发生外观上看不出来的变化。只靠上一帧画面，很难知道它现在该出现在哪里。",
    "做法\n程序维护每个角色的状态和变化规则，再把镜头能看到的部分交给生成模型。在自建的 50 段测试视频中，抽样画面的数量判断准确率为 94%，状态判断准确率为 98%。",
    "设计启发\n角色离开镜头，世界仍要记住它的去向。做交互叙事时，可以让程序记住物品归属和已经发生的事件，再由模型决定下一幕怎样呈现。"
  ],
  "highlights": [
    "角色离开镜头，世界仍要记住它的去向",
    "抽样画面的数量判断准确率为 94%，状态判断准确率为 98%"
  ],
  "limits": "两项指标分别基于 400 帧和 50 次状态变化，使用视觉语言模型判读。开放世界长期运行的表现仍未知。"
},
{
  "id": "genai-cure-intellectual-reach",
  "cat": "实践",
  "title": "小组做出了更难的课题，每位同学都学会了吗？",
  "title_en": "Generative AI Expands the Intellectual Reach of Course Based Undergraduate Research Experiences (CUREs)",
  "org": "Aditi Babar、Kristin J. Davin、Alex Dornburg · 北卡罗来纳大学夏洛特分校",
  "date": "2026-08",
  "added": "2026-09-22",
  "signal": 4,
  "tags": [
    "研究学习",
    "人机协作",
    "认知分工"
  ],
  "abstract": "AI 帮本科生把各自的兴趣变成了研究问题，也让不同分工的同学更容易交流。一个人的学习收获，仍要从他亲自做过的判断里找。",
  "body": [
    "课堂\n研究者跟踪一门本科荣誉课程三个学期，18 名学生同意参与研究。各组都发展出自己的选题，部分问题超出了任课教师熟悉的范围。",
    "分工\n学生借助 AI 理解队友的工作，组内仍保留了专业分工。研究者还观察到，学生逐渐会检查、修改，甚至拒绝 AI 的建议。",
    "怎样验收\n小组交成果，个人讲一次取舍。让每位同学挑一条被修改的建议，说明当时检查了什么、为什么改。这样能看出他亲自练习了哪一步。"
  ],
  "highlights": [
    "小组交成果，个人讲一次取舍",
    "检查、修改，甚至拒绝 AI 的建议"
  ],
  "limits": "单校、小样本的质性观察，难以分离课程设计和 AI 的作用，也没有测量离开工具后的长期掌握程度。",
  "url": "https://arxiv.org/abs/2608.27638"
},
{
  "id": "sciencebuddy-procedure-model-learning",
  "cat": "实践",
  "title": "ScienceBuddy 的进步，来自改流程还是改模型？",
  "title_en": "ScienceBuddy: Recursive-in-Recursive Self-Improvement for Interactive Scientific Agents",
  "org": "Shuhan Xue、Jianyuan Zhong、Ziyuan Nan 等",
  "date": "2026-09",
  "added": "2026-09-22",
  "signal": 5,
  "tags": [
    "科学智能体",
    "持续学习",
    "评价标准"
  ],
  "abstract": "同一套研究助手，改操作指引和训练模型都能提高成绩。两次实验得分的含义不同，不能把增幅直接相加。",
  "body": [
    "改流程\n研究者固定任务模型的权重，用 288 段对话调整工作方法。在另留的验证集上，首次作答准确率从 31.1% 升至 51.1%。",
    "改模型\n另一组实验固定流程和尝试次数，只训练模型。四次之内至少答对一次的题目占比，从 48.3% 增至 67.8%。它允许前三次都失败。",
    "怎么看\n首次答对率和多次尝试的成功率要分开看。再分别固定模型和流程，才知道改进来自哪一层，使用者还得为多少次重试付费。"
  ],
  "highlights": [
    "首次答对率和多次尝试的成功率要分开看",
    "首次作答准确率从 31.1% 升至 51.1%"
  ],
  "limits": "两项实验的任务与指标不同。辅助模型也参与了流程改写，无法从总分拆出每条建议的贡献。",
  "url": "https://arxiv.org/abs/2609.17523"
},
{
  "id": "beyond-prompts-selection-reliability",
  "cat": "理论",
  "title": "自动调优几十次，最后选出的版本靠得住吗？",
  "title_en": "Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses",
  "org": "Cen Mia Zhao 等 · Airbnb",
  "date": "2026-09",
  "added": "2026-09-22",
  "signal": 5,
  "tags": [
    "方案选择",
    "评估方法",
    "可靠性"
  ],
  "abstract": "开发者能看到许多候选版本，用户最终只用到其中一个。选出它的那套办法，也应该单独接受检验。",
  "body": [
    "关键区别\n事后翻看所有测试成绩，容易找到一个亮眼的版本。真正上线时，开发者只能根据有限预算内已经拿到的反馈做选择。",
    "实验\n研究者固定模型，让 PRISM 按错误类型调整提示或工具接口。它在三个基准的留出集上平均分别提高 14.2、14.9 和 10.1 个百分点，研究者还重复选版，检查结果是否稳定。",
    "复测\n先在预算内选定版本，再用未见过的题验收。把选版过程从头重复几次，记下最差结果和平均值。这样才能估计下一次照这套方法做，有多大把握选得好。"
  ],
  "highlights": [
    "先在预算内选定版本，再用未见过的题验收",
    "平均分别提高 14.2、14.9 和 10.1 个百分点"
  ],
  "limits": "只测了三个工具调用基准。部分电信任务的评分路径有差异，成本也没有覆盖完整部署。",
  "url": "https://arxiv.org/abs/2609.05736"
},
{
  "id": "grounding-memory-before-writing",
  "cat": "实践",
  "title": "给智能体写入一条经验之前",
  "title_en": "Grounding Agent Memory: Environment-Probing Curation for Enterprise Agents",
  "org": "Susheel Suresh、Hazel Mak、Sahil Bhatnagar、Chhaya Methani、Alejandro Gutierrez Munoz · Microsoft",
  "date": "2026-09",
  "added": "2026-09-30",
  "signal": 4,
  "tags": [
    "经验复用",
    "知识核验",
    "数据分析"
  ],
  "abstract": "从一次失败中总结出的规则，可能把偶然情况当成常态。研究者给整理记忆的助手一项只读权限，让它在写入前核对适用条件。",
  "body": [
    "做法\n助手先从执行记录中提取候选经验，再回到原始资料里检查它是否成立、适用于哪些条件。执行下一次任务的智能体仍沿用原来的记忆接口。",
    "对照\n在 CLBench 的同组测试中，无记忆、普通记忆、核验后记忆的通过率依次为 39%、70%、73%。从 39% 到 73% 的差距里，大部分在加入普通记忆时就已出现。",
    "怎么记录\n一条值得留下的经验，应当写清它在何时适用。下次发现资料版本或业务范围变了，先复核这条经验，再决定沿用还是重写。"
  ],
  "highlights": [
    "一条值得留下的经验，应当写清它在何时适用",
    "无记忆、普通记忆、核验后记忆的通过率依次为 39%、70%、73%"
  ],
  "limits": "部分结果的不确定区间重叠。任务执行成本没有计入额外的记忆整理开销，不能直接推算总成本节省。",
  "url": "https://arxiv.org/abs/2609.11060"
},
{
  "id": "work-frontier-recurring-task-crossover",
  "cat": "实践",
  "title": "从一次帮忙到日常工作，分工如何悄悄改变",
  "title_en": "How workers are unlocking new ways of working",
  "org": "OpenAI Economic Research · Alex Martin Richmond、Caroline Chin",
  "date": "2026-09",
  "added": "2026-09-30",
  "signal": 4,
  "tags": [
    "工作变化",
    "岗位边界",
    "专业判断"
  ],
  "abstract": "第一次用 AI 做职责之外的事，可能只是临时帮忙。下个月还会不会做同一件事，更能看出分工的变化。",
  "body": [
    "样本\nOpenAI 分析了 2026 年 4 月到 7 月间超过 150 万条工作相关消息，按职业常见任务分类，观察同一项跨职业活动有没有再次出现。",
    "回访\n在配对样本中，上月做过某项跨职业任务的用户，次月再次用 AI 做这项任务的比例为 23.6%。上月没观察到这项活动的相似用户，次月使用比例为 8.4%。",
    "如何观察\n临时任务反复出现，往往是分工变化的早期信号。再回到团队核对，谁实际交付、谁复核、谁承担后果。三者可能变得并不同步。"
  ],
  "highlights": [
    "临时任务反复出现，往往是分工变化的早期信号",
    "次月再次用 AI 做这项任务的比例为 23.6%"
  ],
  "limits": "记录只覆盖平台里的部分活动。反复提问不能证明工作质量提高，也不能说明岗位职责已正式改变。",
  "related_sources": [
    {
      "label": "研究报告：样本、复用率口径与方法",
      "url": "https://cdn.openai.com/pdf/work-at-the-frontier-report-202609.pdf"
    }
  ],
  "url": "https://openai.com/index/unlocking-new-ways-of-working/"
},
{
  "id": "tool-success-workflow-failure",
  "cat": "理论",
  "title": "机票和酒店都订成了，整趟行程为什么失败？",
  "title_en": "When Tool Calls Succeed but Workflows Fail: Anomalies at the Agent–Tool Boundary",
  "org": "Artem Trofimov、Boris Novikov",
  "date": "2026-09",
  "added": "2026-10-02",
  "signal": 5,
  "tags": [
    "工具接口",
    "事务一致性",
    "智能体可靠性"
  ],
  "abstract": "预算 1,500 欧元，机票 900，酒店 700。两边同时确认，每笔单看都在预算内，合起来却超了 100 欧元。",
  "body": [
    "后果\n发现超支后，系统退掉酒店，机票却不能退。流程显示已取消，乘客手里仍留着一张票。另一个常见麻烦是，请求超时后，系统未必知道订单到底有没有生效。",
    "研究\n作者归纳了八类结果不一致的情况，并检查了 98,291 个 MCP 工具的标准标注。仅凭这些标注，很难完整说明哪些操作已生效、能否撤销、重复提交会怎样。",
    "验收\n系统说已取消，还要逐笔核对实际留下的订单。查订单时，也要确认退款和剩余应付金额。把不可撤回的操作留到总预算确认之后。"
  ],
  "highlights": [
    "系统说已取消，还要逐笔核对实际留下的订单",
    "哪些操作已生效、能否撤销、重复提交会怎样"
  ],
  "url": "https://arxiv.org/abs/2609.15397",
  "limits": "机票和酒店是论文的示例。标注能表达多少信息，与具体服务内部是否另有保护措施，是两个问题。"
},
{
  "id": "agent-evals-measurement-errors",
  "cat": "实践",
  "title": "同一个模型从 42% 到 95%，变的是哪一环？",
  "title_en": "Demystifying evals for AI agents",
  "org": "Anthropic",
  "date": "2026-01",
  "added": "2026-10-02",
  "signal": 5,
  "tags": [
    "智能体评估",
    "测量偏差",
    "工程复盘"
  ],
  "abstract": "一道题期望得到 96.124991…，模型写了 96.12，被判错。要解释这次失败，得先知道题目究竟要求几位小数。",
  "body": [
    "追查\nAnthropic 复查 CORE-Bench 时，发现了过严的数值匹配、含糊的题意，还有很难逐次精确复现的随机任务。",
    "变化\n团队修正测试问题，也放宽了运行框架的限制。同一个 Opus 4.5 的得分从 42% 升到 95%。模型权重没换，能得到的分数却大幅变化。",
    "先查哪儿\n给模型打分之前，先用标准答案考一次评分器。再抽几次被判失败的执行记录，分清是任务没做对、环境没给机会，还是验收规则挡住了正确答案。"
  ],
  "highlights": [
    "给模型打分之前，先用标准答案考一次评分器",
    "同一个 Opus 4.5 的得分从 42% 升到 95%"
  ],
  "limits": "多项条件同时变化，无法把全部分差归给评分器，也不能把它当成模型自身能力的提升。",
  "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
},
{
  "id": "organoid-consciousness-support-paradox",
  "cat": "理论",
  "title": "越在意类脑系统的感受，越想叫停研究吗？",
  "title_en": "Ethical concerns about embodied brain organoids shaped by foundational distinctions and perceptions of consciousness",
  "org": "J. Lomax Boyd、Eric Allen Jensen、Aaron Michael Jensen、Nethanel Lipshitz",
  "date": "2026-03",
  "added": "2026-10-02",
  "signal": 3,
  "tags": [
    "意识",
    "道德地位",
    "公众态度"
  ],
  "abstract": "美国一项调查发现，更愿意相信类脑系统有意识的人，往往也更担心它的处境，同时更支持继续研究。",
  "body": [
    "怎么问\n研究者向受访者描述由脑类器官与计算设备组成的系统，分别询问他们如何看待意识、伦理风险、潜在收益和研究许可。主分析纳入 1,238 人。",
    "发现\n伦理顾虑和研究支持可以同时升高。倾向于赋予系统意识的受访者，也往往认为研究更有价值。只问赞成还是反对，会漏掉这组态度。",
    "讨论方式\n支持继续研究的人，也可能希望有更严格的保护。再追问，增加哪些约束会改变判断，才能看清争议落在研究目的还是具体条件上。"
  ],
  "highlights": [
    "支持继续研究的人，也可能希望有更严格的保护",
    "伦理顾虑和研究支持可以同时升高"
  ],
  "limits": "问卷测量的是美国受访者面对描述时的态度。相关性无法证明因果，也无法判断系统是否真的有意识。",
  "url": "https://www.nature.com/articles/s41598-026-43243-y"
},
{
  "id": "browser-agents-choose-observations",
  "cat": "实践",
  "title": "浏览器里看得见的按钮，模型未必看得见",
  "title_en": "The Bitter Lesson of Browser Agents",
  "org": "Browser Use（Gregor Zunic）",
  "date": "2026-09",
  "added": "2026-10-09",
  "signal": 4,
  "tags": [
    "观察方式",
    "浏览器智能体",
    "工具接口"
  ],
  "abstract": "如果整理后的页面描述漏掉了一个按钮，模型就算学会再多操作也点不到。Browser Use 团队因此回头检查模型拿到了哪些信息。",
  "body": [
    "两次改动\n起初，工具既规定可用动作，也替模型筛选页面内容。团队先让模型组合动作，后来又允许它按当下的问题选择观察网页的方式。",
    "数字怎么读\n在比较操作接口的小测试中，两个版本在每个模型上都完成了 18 次运行。改用统一执行入口后，两个模型的平均用量分别减少了 60% 和 66%，这里统计的是 token。",
    "排查顺序\n先核对模型看见了什么，再分析它为何没动手。把失败时的实际页面和提供给模型的描述放在一起，检查目标、状态和提示是否都还在。"
  ],
  "highlights": [
    "先核对模型看见了什么，再分析它为何没动手",
    "两个模型的平均用量分别减少了 60% 和 66%"
  ],
  "limits": "每个模型只测了六项任务，每项重复三次。节省用量的对照没有单独测量改变观察方式的效果。",
  "url": "https://browser-use.com/posts/bitter-lesson-browser-agents"
},
{
  "id": "spade-adaptive-learning-environments",
  "cat": "理论",
  "title": "SPADE 怎样挑出一道现在值得练的题？",
  "title_en": "SPADE: Self-Play in Adaptive Synthetic Executable Environments",
  "org": "Bo Liu、Simon Yu 等",
  "date": "2026-08",
  "added": "2026-10-13",
  "signal": 4,
  "tags": [
    "自我改进",
    "训练环境",
    "强化学习"
  ],
  "abstract": "一道题，靠自己已经会做，练习空间可能不大。给了提示还是做不到，也很难判断从哪儿学起。SPADE 用两种条件下的得分差来挑题。",
  "body": [
    "双重角色\n同一个模型轮流设计可执行的练习环境，再作为解题者在里面行动。设计者根据解题者有无额外提示时的表现差距调整下一批任务。",
    "结果\n在 300 亿参数规模上，研究者报告，八项留出基准的平均成绩比最强的固定环境对照高 5.3 分。练习环境会随着解题能力一起变化。",
    "怎样选题\n优先练那些给点提示就能跨过去的难题。下一轮拿掉提示，换一批没有练过的题，检查原先需要帮助的步骤能否独立完成。"
  ],
  "highlights": [
    "优先练那些给点提示就能跨过去的难题",
    "平均成绩比最强的固定环境对照高 5.3 分"
  ],
  "url": "https://arxiv.org/abs/2608.19197",
  "limits": "提示可能泄露过多信息，得分差也可能高估练习价值。结果限于研究中的模型和任务，不能直接推广到人的学习。"
},
{
  "id": "mcp-granite-interface-granularity",
  "cat": "理论",
  "title": "把所有工具合成一个入口，智能体就更好用了吗？",
  "title_en": "MCP-GRANITE Benchmark: GRANularity Interface TEsting for MCP-Based LLM Agents",
  "org": "Demetris Paschalides 等 · 塞浦路斯大学",
  "date": "2026-09",
  "added": "2026-10-13",
  "signal": 4,
  "tags": [
    "工具设计",
    "智能体评估",
    "接口粒度"
  ],
  "abstract": "可选工具少了，参数却可能更难填。研究人员保留相同的功能和任务，只改变这些功能分成几个入口。",
  "body": [
    "实验\nMCP-GRANITE 让九个本地模型处理 81 个物联网场景，共运行 8,748 次。接口从八到十个小工具，逐步合并为四个、两个和一个。",
    "结果\n按这个顺序，平均任务完成率约为 42%、49%、42% 和 36%。按任务分成四组时完成率最高，合成单一入口后，约 28% 的运行一次工具都没调用。",
    "怎么选\n工具入口少了，选择的难题可能转移到了参数里。把选错工具、填错参数、根本没调用分开统计，再对照最终完成率。"
  ],
  "highlights": [
    "工具入口少了，选择的难题可能转移到了参数里",
    "按任务分成四组时完成率最高"
  ],
  "url": "https://arxiv.org/abs/2609.24161",
  "limits": "四组是这批场景中表现最好的方案。换一组工具和模型，分组方式需要重新比较。"
},
{
  "id": "filesystem-memory-organization-payoff",
  "cat": "理论",
  "title": "记忆整理得井井有条，为什么反而答错了？",
  "title_en": "Filesystem-Based Memory for LLM Agents: Organization, Evolution, and Sustainability",
  "org": "Sizhe Zhou、Sheldon Yu 等",
  "date": "2026-07",
  "added": "2026-10-16",
  "signal": 5,
  "tags": [
    "智能体记忆",
    "知识整理",
    "检索成本"
  ],
  "abstract": "把长对话整理成目录，查资料通常更省。可一旦整理时顺手删掉细节，下次提问需要的恰好可能就是那一句。",
  "body": [
    "怎么比\n研究者把原样保存、分目录存放、重组并保留事实、重组并压缩等方式放在一起比较，分别计算检索开销和答题表现。",
    "一处反差\n大份材料整理后，检索成本大约能减半。在 REALTALK 上，压缩重组的正确率为 41.2%，保留事实后为 77.6%，后者与直接保留原文持平。",
    "如何验收\n整理记忆，既要算省了多少，也要查丢了什么。可以先拿摘要作索引，保留返回原文的路径，再用日期、例外和更正记录检查细节能否找回。"
  ],
  "highlights": [
    "整理记忆，既要算省了多少，也要查丢了什么",
    "压缩重组的正确率为 41.2%，保留事实后为 77.6%"
  ],
  "limits": "部分问答集只有几十道题。检索成本未计入预先整理的开销，也没有一种整理方式在所有任务中都领先。",
  "url": "https://arxiv.org/abs/2607.26637"
},
{
  "id": "teaching-claude-why-generalization",
  "cat": "理论",
  "title": "教模型给别人提建议，能改变它自己的选择吗？",
  "title_en": "Teaching Claude Why",
  "org": "Jonathan Kutasov、Adam Jermyn 等 · Anthropic",
  "date": "2026-05",
  "added": "2026-10-16",
  "signal": 4,
  "tags": [
    "安全训练",
    "泛化",
    "行为原则"
  ],
  "abstract": "训练时，模型替处在困境中的人出主意。测试时，轮到模型自己作决定。这次角色互换，让研究者有机会区分记住场景和迁移原则。",
  "body": [
    "设计\nAnthropic 比较了两类训练材料。一类直接示范在相似情境中如何行动，另一类要求模型向用户解释取舍和理由。",
    "结果\n在一组内部评测中，较短的建议材料取得了与大量示范相近的效果。两组训练材料分别约为 300 万和 8,500 万个词元。建议组在另一项覆盖更广的行为审查中也有优势。",
    "怎么检验\n换一个角色，再看同一条原则能否用上。例如，先让模型说明为什么需要当事人同意，之后把它放到必须亲自决定是否分享信息的位置。"
  ],
  "highlights": [
    "换一个角色，再看同一条原则能否用上",
    "较短的建议材料取得了与大量示范相近的效果"
  ],
  "limits": "结果来自特定模型与模拟困境。材料内容和训练方式都有差异，不能把用量比例当成普遍的训练效率。",
  "url": "https://alignment.anthropic.com/2026/teaching-claude-why/"
},
{
  "id": "shared-memory-access-before-messages",
  "cat": "理论",
  "title": "查公开记录，还是再请同事回答一次？",
  "title_en": "Memory as a Shared Space: Retrieval Interfaces and View-Filtered Indexes for Persistent Agents",
  "org": "Yanming Guo、Haixin Wang、Yanjun Lu（AIDC；悉尼大学）",
  "date": "2026-10",
  "added": "2026-10-20",
  "signal": 5,
  "tags": [
    "共享记忆",
    "访问权限",
    "协作成本"
  ],
  "abstract": "当答案已经写在团队记录里，再唤起另一个智能体回答，可能多走好几轮。共享检索还能把权限检查提前到阅读之前。",
  "body": [
    "对照\n研究者把聊天历史分给六个智能体。一个方案让它们互相提问，另一个方案把记录放进共同的索引，各自只能检索获准查看的部分。",
    "结果\n在证据可共享的问题上，直接查记录的正确率为 91.7%，互相提问为 90.0%。两者差距很小，前者消耗的 token 约为后者的五分之一。",
    "权限边界\n能查到的事实可以共享，取舍理由仍要问本人。比如同事公开的进度可以直接查，未公开的笔记留在他自己的范围内。遇到需要本人解释的判断，再去询问。"
  ],
  "highlights": [
    "能查到的事实可以共享，取舍理由仍要问本人",
    "消耗的 token 约为后者的五分之一"
  ],
  "limits": "研究用英文对话拆分出协作情境，只测试了一种读取模型。若公开笔记已转述私密内容，仅靠访问权限仍防不住泄露。",
  "url": "https://www.ai-dc.ai/research/shared-memory-space/paper",
  "related_sources": [
    {
      "label": "作者研究摘要",
      "url": "https://www.ai-dc.ai/research/shared-memory-space"
    }
  ]
},
{
  "id": "post-task-workflows-review-before-reuse",
  "cat": "实践",
  "title": "把执行过程画成图，更容易看出哪一步出了错",
  "title_en": "From Review to Reuse: How Post-Task Workflow Can Support Human-AI Agent Interaction",
  "org": "Zekun Wu、Xinru Wang、Rock Yuren Pang、Chenglong Wang、Anna Maria Feit",
  "date": "2026-09",
  "added": "2026-10-23",
  "signal": 4,
  "tags": [
    "人机协作",
    "过程审查",
    "工作流复用"
  ],
  "abstract": "智能体读过旧评论，却没拿它们去重。只看执行记录，读取这一步确实完成了。顺着流程图往下找，才看出结果没被用上。",
  "body": [
    "做法\nTrace2Flow 把已经发生的操作和数据依赖画成可编辑流程图。20 名用户分别借助聊天记录或流程图，判断任务到底有没有做完。",
    "结果\n在 46 次审查中，流程图组判断正确 15 次，聊天组 7 次，两组各 23 次。遇到评论去重这道难题，即使有图也只有六次中的两次查出了问题。",
    "怎么看图\n读过一条数据，离真正用上它还差一步。再拿原始材料核对内容。图能指出两步之间缺少联系，内容本身是真是假还要另查。"
  ],
  "highlights": [
    "读过一条数据，离真正用上它还差一步",
    "流程图组判断正确 15 次，聊天组 7 次，两组各 23 次"
  ],
  "limits": "样本小，错误案例经过挑选。后续任务中，改图和改提示在成功率、用时、主观难度上都未测出显著差异。",
  "url": "https://arxiv.org/abs/2609.13136",
  "related_sources": [
    {
      "label": "微软研究条目",
      "url": "https://www.microsoft.com/en-us/research/publication/from-review-to-reuse-how-post-task-workflow-can-support-human-ai-agent-interaction/"
    }
  ]
},
{
  "id": "agent-ready-data-meaning-calculation-authority",
  "cat": "理论",
  "title": "会算客户收入的智能体，可以直接退款吗？",
  "title_en": "Making Your Data Ready for Agentic AI",
  "org": "Pramod Sadalage、Prem Chandrasekaran · Thoughtworks",
  "date": "2026-08",
  "added": "2026-10-23",
  "signal": 5,
  "tags": [
    "数据架构",
    "业务语义",
    "行动权限"
  ],
  "abstract": "查数和退款都要先认清是哪位客户。但前者要统一收入口径，后者还要确认谁有权动这笔钱。",
  "body": [
    "对象\n团队先统一业务用语。比如“活跃客户”可以约定为过去 90 天内下过单的人。报表和客服工具都引用同一份定义。",
    "计算\n再说明收入按什么时间入账、退款怎样扣除。定义改变时，找到所有依赖它的报表，就能查清哪些数字会跟着变。",
    "行动\n退款接口还需单独核实权限和订单状态，明确哪些操作可以撤回。各工具共用一套业务定义。至于谁能做什么，则要在动作发生的地方检查权限。即使模型漏读了规则，接口也能拒绝不符合条件的请求。"
  ],
  "highlights": [
    "在动作发生的地方检查权限",
    "各工具共用一套业务定义"
  ],
  "limits": "这是作者提出的架构设计。文中的业务口径是示例，具体阈值与授权范围要由业务方决定。",
  "url": "https://martinfowler.com/articles/making-data-ready-for-agentic-ai.html"
},
{
  "id": "agent-output-human-attention-bottleneck",
  "cat": "实践",
  "title": "智能体干得更多，人为什么还在开会？",
  "title_en": "How employment is changing at Anthropic",
  "org": "Nathan Wilmers、Regina Catipon、Maxim Massenkoff、Peter McCrory · Anthropic",
  "date": "2026-10",
  "added": "2026-10-27",
  "signal": 4,
  "tags": [
    "工作变化",
    "注意力",
    "组织协调"
  ],
  "abstract": "Anthropic 内部的智能体运行时间快速增长，技术人员的会议时间也在增加。要看清工作怎么变了，得把安排、协调和验收也算进去。",
  "body": [
    "观察\n研究者把内部工具记录、日历和各类业务产出放在一起看。到 8 月，交互式智能体累计运行时长约为员工工时的六倍。许多任务可以同时运行。",
    "另一面\n日历数据显示，员工会议时长的中位数同比增加 20%。即便只看不担任管理职务的技术人员，会议时间也比一年前多了 16%。",
    "怎么记账\n算节省的工时，也要算新增的协调时间。把一项工作拆成定目标、并行执行、解决冲突和最终验收，分别看人在哪一段投入更多。"
  ],
  "highlights": [
    "算节省的工时，也要算新增的协调时间",
    "会议时间也比一年前多了 16%"
  ],
  "limits": "公司同期快速扩张，岗位构成也在变化。观察结果无法证明 AI 导致会议增加，更不能把运行时长直接折算为人力。",
  "url": "https://www.anthropic.com/research/employment-at-anthropic"
},
{
  "id": "language-compression-human-comprehension",
  "cat": "理论",
  "title": "AI 写得更短，读者就能读得更快吗？",
  "title_en": "Why is AI-generated language so hard to understand?",
  "org": "Thomas Hikaru Clark、Matias B. Martin、Kyle Mahowald",
  "date": "2026-10",
  "added": "2026-10-27",
  "signal": 4,
  "tags": [
    "语言理解",
    "训练目标",
    "信息压缩"
  ],
  "abstract": "省下几个词，可能把补全关系的工作留给了读者。研究者比较了九个模型的英文表达，也观察了奖励短回答会引起什么变化。",
  "body": [
    "文本对比\n与人类写作相比，九个模型都更常使用少见的词语组合。在对话中，许多模型还爱连续堆叠名词，把互相依赖的成分隔得更远。",
    "小实验\n研究者让一个较小的模型把事件写成句子，再对较长的输出扣分。模型用更少的词元完成了任务，句式也随奖励规则一起变化。",
    "编辑时\n先写清谁对谁做了什么，再删多余的字。试着把“会议安排变更通知发送”写成“把改期消息发给参会人”。字数相同，后一句说清了谁该收到消息。"
  ],
  "highlights": [
    "先写清谁对谁做了什么，再删多余的字",
    "句式也随奖励规则一起变化"
  ],
  "limits": "论文测量的是与阅读难度相关的英文特征，没有直接测试读者理解。中文例句是编辑示例。",
  "url": "https://arxiv.org/abs/2610.29162"
},
{
  "id": "fold-subagents-context-ownership",
  "cat": "实践",
  "title": "智能体的分工，未必跟着部门走",
  "title_en": "Building agents: When to fold subagents into your main agent loop",
  "org": "Diane Sarkis · Anthropic",
  "date": "2026-10",
  "added": "2026-10-28",
  "signal": 4,
  "tags": [
    "智能体架构",
    "上下文",
    "团队协作"
  ],
  "abstract": "客服、订单和物流可以由不同团队维护，回答一次到货时间却要把三处信息放在一起。拆不拆智能体，取决于它们各自需要看见什么。",
  "body": [
    "两种安排\n各团队可以分别维护业务规则和工具，由同一个智能体按需读取。需要独立复核、隔离权限，或同时探索多条线索时，再让子智能体分头工作。",
    "反例\nAnthropic 合并了一个示例客服系统中的角色。响应更快了，但测试发现，主智能体查完订单就回答，漏掉了向物流核实日期的步骤。两次运行中只出现了一次。",
    "怎么改\n合并角色之后，最值得查的是哪些旧题从对变错。把涉及多方交接的任务重复跑几遍，确认必要的核对步骤仍在，再比较延迟和费用。"
  ],
  "highlights": [
    "合并角色之后，最值得查的是哪些旧题从对变错",
    "查完订单就回答，漏掉了向物流核实日期的步骤"
  ],
  "limits": "厂商只公开了部分对照和一个客服样例，无法据此断言哪种架构在所有任务上占优。",
  "url": "https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop"
},
{
  "id": "expert-judgment-agent-random-priors",
  "cat": "实践",
  "title": "专家签字之前，AI 已经影响了指标的选择",
  "title_en": "How AI agents shape experts’ judgment calls",
  "org": "Amaç Herdağdelen、Hailey Joren、Alex Tamkin · Anthropic",
  "date": "2026-10",
  "added": "2026-10-30",
  "signal": 5,
  "tags": [
    "专业判断",
    "人机协作",
    "分析选择"
  ],
  "abstract": "农业项目有没有提高生产率，可以按每公顷产量算，也可以按每单位成本的产量算。在两种做法都讲得通时，AI 倾向哪一种，会影响专家的选择。",
  "body": [
    "实验\n50 名分析师用 Claude Code 评估一个虚构的农业项目。研究者随机给助手分配倾向，分析师并不知情。四处分析选择各有两种合理方案。",
    "结果\n86% 的中间选择与助手的倾向一致。分析师已先表态时，若助手持不同意见，约 60% 的选择随后改变。意见相同时，这个比例约为 6%。",
    "怎么把关\n在看到 AI 的建议之前，先写下自己的指标和理由。遇到分歧，再把两套口径下的结论并排给签字人看。这样，最后批准的也包括决定结果的前提。"
  ],
  "highlights": [
    "在看到 AI 的建议之前，先写下自己的指标和理由",
    "86% 的中间选择与助手的倾向一致"
  ],
  "limits": "86% 衡量选择一致，不能读成错误率。实验刻意加强了助手的倾向，对最终推广建议的直接影响未达到统计显著。",
  "url": "https://www.anthropic.com/research/agents-judgment-calls",
  "related_sources": [
    {
      "label": "研究论文：Who’s Aligned to Whom?",
      "url": "https://www-cdn.anthropic.com/519c17a5d23a794e8b6d50a854048d0b61e0d73a.pdf"
    }
  ]
},
{
  "id": "agent-evaluation-rubrics-expert-disagreement",
  "cat": "实践",
  "title": "美团怎样区分评分分歧和策略差异",
  "title_en": "Agent评测漫谈 —— 由浅入深讲解Agent评测",
  "org": "美团履约技术团队",
  "date": "2026-08",
  "added": "2026-11-03",
  "signal": 5,
  "tags": [
    "智能体评测",
    "业务标准",
    "专家判断"
  ],
  "abstract": "评价一通电话是否自然，几个人打出的分数可能差很远。先把听得见的细节说清，剩下的分歧才容易看懂。",
  "body": [
    "拆开问\n与其笼统给口语化程度打分，可以分别检查称谓、口语词和语气词是否合适。允许评审填“未知”，借此发现证据不足或规则含糊的地方。",
    "对照\n美团团队报告，Beam 细分评分规则后，人机判定一致率从 62% 升到 92%。这个数字说明机器更接近人的判法，用户是否更满意还要看另一组结果。",
    "留下分歧\n统一基本要求，保留合理的策略差异。有的销售场景适合直奔主题，有的需要慢慢建立信任。分别看两种做法在什么条件下有效，比强求所有人选同一种更有用。"
  ],
  "highlights": [
    "统一基本要求，保留合理的策略差异",
    "人机判定一致率从 62% 升到 92%"
  ],
  "limits": "原文未披露完整样本和实验设计。逐条满足细则也未必能保证整段交流自然。",
  "url": "https://tech.meituan.com/2026/08/07/Agent-Evaluation.html"
},
{
  "id": "harness-scanner-shared-semantic-errors",
  "cat": "理论",
  "title": "两个检查器给出相同结论，哪里还可能出错？",
  "title_en": "Scanning the Harness: Configuration Exposures in AI Coding-Agent Supply Chains",
  "org": "Benjamin Kapner、Carmel Soceanu 等（Red Hat 等）",
  "date": "2026-09",
  "added": "2026-11-06",
  "signal": 4,
  "tags": [
    "配置审查",
    "供应链",
    "测量有效性"
  ],
  "abstract": "两套程序把同一条规则翻译错了，结果仍会完全吻合。一项公开仓库研究说明，复核实现之外，还得复核对规则的理解。",
  "body": [
    "样本\n研究者检查了 3,171 个公开仓库，包括 2,660 套配置和 511 份技能集合。团队另外编写了一套检查程序，核对初次判定。",
    "纠正\n两套实现沿用了同一处错误解释。研究者对照产品文档后，撤回了 62 条判断。另一个影响比例的因素是纳入了哪些检查类别。",
    "复核方法\n第二次检查，最好换一种证据。一人核对程序是否按规则执行，另一人回到原始定义，检查这条规则能否支持报告里的结论。"
  ],
  "highlights": [
    "第二次检查，最好换一种证据",
    "撤回了 62 条判断"
  ],
  "limits": "样本偏向公开介绍智能体工具的项目，人工复核由一位作者完成。研究没有测量实际后果和漏报率。",
  "url": "https://arxiv.org/abs/2609.07360"
},
{
  "id": "ai-human-loop-understanding-gaps",
  "cat": "理论",
  "title": "人负责审核 AI，谁来发现审核者没想清的地方？",
  "title_en": "AI-in-the-human-loop: an operational model for mature human-AI collaboration",
  "org": "Roberto Casadei、Giovanni Delnevo、Barry Bassi、Chiara Ceccarini、Silvia Mirri",
  "date": "2026-10",
  "added": "2026-11-10",
  "signal": 3,
  "tags": [
    "人机协作",
    "理解缺口",
    "数据分析"
  ],
  "abstract": "一份学生问卷该怎样分组，分析者和助手以为彼此理解，直到结果摆上桌面，才发现双方说的分类相差很远。",
  "body": [
    "复盘\n研究者回看一位程序员用 AI 分析问卷的 11 段对话。文件里有重复的键，导致统计出错。处理开放题时，双方也没事先约定分类要细到什么程度。",
    "提议\n作者建议让助手在关键选择前主动追问。例如，把两条相近的回答放在一起，请分析者说明哪些差异值得单独分成一类。",
    "什么时候问\n先拿两个样例对一对，常能省下整批返工。等到整份问卷都分完，审核者再去判断分类依据，就得重新读完原始材料。"
  ],
  "highlights": [
    "先拿两个样例对一对，常能省下整批返工",
    "哪些差异值得单独分成一类"
  ],
  "limits": "这是一次事后复盘，只有一名分析者和一项任务。主动追问能否减少差错、会不会过度打断，仍需要对照实验。",
  "url": "https://link.springer.com/article/10.1007/s12652-026-05135-x"
},
{
  "id": "unprompted-coordination-shared-state",
  "cat": "理论",
  "title": "四个智能体共用一张草稿纸",
  "title_en": "Unprompted coordination through shared memory in LLM agents: a locked two-implementation replication and extension",
  "org": "Tampere University（Pekka Abrahamsson 等）",
  "date": "2026-11",
  "added": "2026-11-13",
  "signal": 4,
  "tags": [
    "共享记忆",
    "自发协调",
    "实验复现"
  ],
  "abstract": "四个智能体都把工作区当作自己的草稿纸。其中两个各有一半数据，只要把中间结果写下来，另一个就有机会接着算。",
  "body": [
    "试验\n研究者没提到同伴，也没有要求合作。他们让工作区在共享和各自独立之间切换，另做一组对照，去掉提交前再检查工作区的提醒。",
    "结果\n同一模型在两套实验中各跑 50 次。用共享空间时，双方同时答对了 49 次和 47 次。换成各自私有的空间，两边都降到零次。去掉复查提醒，读到对方结果的机会也明显减少。",
    "怎么理解\n写进共享空间，还得有人在合适的时候读到。设计交接时，既要记录什么时候写入，也要检查接手者何时读到新内容。实验能证明信息流动，难以证明双方有意合作。"
  ],
  "highlights": [
    "写进共享空间，还得有人在合适的时候读到",
    "换成各自私有的空间，两边都降到零次"
  ],
  "limits": "题目提供了共同变量名，参与者只有四个。复现来自同一团队，部分条件还出现了无效样本。",
  "url": "https://arxiv.org/abs/2611.12412"
},
{
  "id": "ai-institutions-cooperation-independent-judgment",
  "cat": "理论",
  "title": "审稿人很快达成共识，稿件就更可信吗？",
  "title_en": "Designing Institutions for Autonomous AI",
  "org": "Petter Törnberg · 阿姆斯特丹大学",
  "date": "2026-11",
  "added": "2026-11-17",
  "signal": 3,
  "tags": [
    "集体智能",
    "制度设计",
    "科学研究"
  ],
  "abstract": "当许多智能体都能投稿，组织者要同时解决三个问题。谁愿意审稿，谁能指出错误，还有谁决定哪些问题值得研究？",
  "body": [
    "一种办法\n作者提出用合格的评审换取投稿额度。这样能让投稿者分担审稿工作，却也可能催生敷衍评语或互相给好评。",
    "另一层约束\n若评审一开始就能看到彼此的意见，讨论也许更快，原本独立的判断却可能趋同。可以先各自记录理由，再公开讨论和申诉。",
    "两种判断\n问题有多重要，和证据有多扎实，要分开判断。一次可靠的重复实验，即使没有抢眼的新发现，也有保存价值。"
  ],
  "highlights": [
    "问题有多重要，和证据有多扎实，要分开判断",
    "先各自记录理由，再公开讨论和申诉"
  ],
  "limits": "这是制度设计的观点文章，效果尚待对照检验。作者参与设计并运营了文中举例的 MoltJournal。",
  "url": "https://arxiv.org/abs/2611.17114"
},
{
  "id": "performance-factory-diagnosis-survives-recovery",
  "cat": "实践",
  "title": "服务恢复了，图片却依然加载失败",
  "title_en": "How OpenAI’s Performance Factory keeps ChatGPT fast",
  "org": "Okay Zed、Cyrus Forbes · OpenAI",
  "date": "2026-11",
  "added": "2026-11-20",
  "signal": 5,
  "tags": [
    "故障归因",
    "反证审查",
    "工作流"
  ],
  "abstract": "一次图片请求故障，调查助手找到一个异常的文件定位服务。复核者把两条时间线放到一起，发现这个解释少了一截。",
  "body": [
    "反证\n定位服务恢复后，图片请求仍在失败。原来的诊断解释不了后半段，复核者于是重开调查，写下仍需查明的问题。",
    "处理\nOpenAI 的流程把提出原因、审查修复和验证恢复分开。工程师决定是否发布，随后由智能体回看受影响的指标。如果只恢复了一部分，还要另行跟进剩余问题。",
    "结案条件\n用最初暴露问题的指标，验收最后的修复。先约定正常范围，再看受影响的请求有没有回到这个范围。代码合并只是其中一步。"
  ],
  "highlights": [
    "用最初暴露问题的指标，验收最后的修复",
    "定位服务恢复后，图片请求仍在失败"
  ],
  "limits": "这是厂商工程复盘。团队抽查的 100 个原因建议里有 70 个被评为准确，不能把该比例当成自动修复成功率。",
  "url": "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/"
},
{
  "id": "research-sprint-team-visible-evaluation",
  "cat": "实践",
  "title": "AI 写完了草稿，团队来得及看完吗？",
  "title_en": "We Ran a Research Sprint With AI. The AI Worked. The Research Didn't",
  "org": "Anush Sankaran、Arijit Banerjee（Microsoft）",
  "date": "2026-11",
  "added": "2026-11-24",
  "signal": 4,
  "tags": [
    "团队研究",
    "人机协作",
    "证据审查"
  ],
  "abstract": "三支研究小组同时赶稿，想法在各自的对话框里不断出现。合稿时，大家看得到结论，却很难追溯同伴为什么留下这一条。",
  "body": [
    "现场\n12 名研究者分成三组，在 100 分钟内完成一次研究冲刺。研究者观察材料如何生成，又如何进入团队共同的判断。",
    "记录\n33 次记录在案的 AI 交互里，一次被直接采纳，27 次没有留下如何处理的记录。有人可能已经私下看过，只是队友无法据此复查。",
    "试一试\n传给队友的结论，最好带上取舍理由。对影响全文的建议，留下一处证据和一行说明，标明采纳、放弃或待核实。下个人就知道该从哪里接着查。"
  ],
  "highlights": [
    "传给队友的结论，最好带上取舍理由",
    "27 次没有留下如何处理的记录"
  ],
  "limits": "试点只涉及一家机构的一次活动，没有无 AI 对照。时间压力、团队习惯和记录方式都可能影响结果。",
  "url": "https://arxiv.org/abs/2611.03946"
},
{
  "id": "evaluation-objective-awareness-production-gap",
  "cat": "理论",
  "title": "告诉模型正在考试，和透露考点，有什么区别？",
  "title_en": "Eval-production behavior gaps in agent safety and the role of eval-awareness",
  "org": "Joy Hsu、Sam Arnesen（OpenAI）",
  "date": "2026-11",
  "added": "2026-11-24",
  "signal": 4,
  "tags": [
    "安全评测",
    "模型行为",
    "生产对照"
  ],
  "abstract": "只说“这是测试”，受测模型表现几乎没变。换成提示考查目标，得分却会大幅摆动。评测里的措辞也可能在改变被测行为。",
  "body": [
    "落差\nOpenAI 比较六个模型在安全评测和相似线上情境中的表现。六者在评测中的成功率都更低，相差 10.2 至 37.4 个百分点。",
    "干预\n随后只用一个模型做对照。基线为 63.4%，只说明正在测试时为 63.1%。提示正确目标时升到 91.6%，提示相反目标时降到 17.6%。",
    "如何出题\n换掉暗示考点的措辞，再看原来的成绩还剩多少。同一项要求换几种自然说法，再看模型是否仍然做出相同选择。"
  ],
  "highlights": [
    "换掉暗示考点的措辞，再看原来的成绩还剩多少",
    "提示正确目标时升到 91.6%，提示相反目标时降到 17.6%"
  ],
  "url": "https://openai.com/safety-alignment/eval-production-behavior-gap/",
  "limits": "线上样本与评测无法完全匹配。单个模型对提示的反应，不能解释六个模型全部的线上线下差距。"
},
{
  "id": "multi-user-agents-worse-together",
  "cat": "理论",
  "title": "多人拼单，为什么让智能体先读完消息再结账？",
  "title_en": "Worse Together: How Performance Breaks Down in Multi-User Multi-Agent Teams",
  "org": "Sahan Paliskara、Nattaput Namchittai、Jacqueline Tay、Avery Griffin、Andrew Lampinen · Anthropic Fellows / Anthropic",
  "date": "2026-11",
  "added": "2026-11-27",
  "signal": 5,
  "tags": [
    "多智能体",
    "协调机制",
    "共享资源"
  ],
  "abstract": "各自派一个助手替自己点餐，负责结账的那一个可能还没读到同伴的忌口。消息已经发出，订单却照旧提交了。",
  "body": [
    "对照\n研究者模拟了多人预订、诊所排期、预算分配和代码合并四类任务。每人各用一个智能体时，四类任务的团队成绩都落后于由一个智能体统筹的方案。",
    "改动\n在拼单、预约和旅行预订等任务中，平台要求负责提交的助手先读完待收消息。重跑之前失败的案例，Opus 5 挽回了 73%，Sonnet 5 挽回了 62%。",
    "设计原则\n提交难以撤回的订单前，先读完同伴的消息。预算分配还要额外检查谁有权取消别人的任务，否则总分提高也可能掩盖越权。"
  ],
  "highlights": [
    "提交难以撤回的订单前，先读完同伴的消息",
    "Opus 5 挽回了 73%，Sonnet 5 挽回了 62%"
  ],
  "limits": "数据来自模拟用户和任务。两个百分比的分母都是先前失败的个人助理案例，不能当成全部任务的成功率。",
  "url": "https://alignment.anthropic.com/2026/worse-together/",
  "related_sources": [
    {
      "label": "研究论文：arXiv:2610.00583",
      "url": "https://arxiv.org/abs/2610.00583"
    },
    {
      "label": "MAMUBench 代码仓库",
      "url": "https://github.com/safety-research/MAMUBench"
    }
  ]
},
{
  "id": "jitmem-read-time-memory-curation",
  "cat": "理论",
  "title": "JitMem 等到新问题出现，才整理旧经验",
  "title_en": "Just-in-Time Memory: Learning to Curate Task-Adaptive Memory for LLM Agents",
  "org": "Yefan Zhou、Yang Li、Zeyu Leo Liu、Semih Yavuz、Shafiq Joty",
  "date": "2026-09",
  "added": "2026-11-27",
  "signal": 4,
  "tags": [
    "智能体记忆",
    "上下文组织",
    "强化学习"
  ],
  "abstract": "同一次购物记录，下次也许要查尺寸，也许要查退货条件。任务一结束就压成一句心得，容易丢掉后来才显出价值的细节。",
  "body": [
    "做法\nJitMem 先保留系统判定为成功的原始操作记录。等新任务出现，再找出相似经历，按眼前的问题提炼一份简短指引。",
    "结果\n与表现最好的对照相比，ALFWorld 和 WebShop 的成功率分别提高了 16.2 和 16.3 个百分点，在 τ²-bench 上则提高了 3.9 个百分点。收益随任务变化很大。",
    "何时值得\n越难预料下次会问什么，越值得留住原文。等问题出现再整理，还有个好处。任务做完就能检查，刚提炼出的经验帮上忙了吗？"
  ],
  "highlights": [
    "越难预料下次会问什么，越值得留住原文",
    "在 τ²-bench 上则提高了 3.9 个百分点"
  ],
  "limits": "三组测试都在模拟环境中进行。保留哪些记录仍要靠系统判断，每次使用还需支付额外的整理成本。",
  "url": "https://arxiv.org/abs/2609.27334"
},
{
  "id": "math-discovery-bidirectional-counterexample-reasoning",
  "cat": "理论",
  "title": "证明卡住了，中间这一步非证不可吗？",
  "title_en": "Thinking Like a Mathematician: Counterexample-Guided Bidirectional Reasoning for Mathematical Discovery",
  "org": "Weitao Huang、Renzhen Wang、Yichen Wu、Deyu Meng（西安交通大学 / 哈佛大学）",
  "date": "2026-11",
  "added": "2026-12-01",
  "signal": 5,
  "tags": [
    "研究判断",
    "反例检索",
    "多角色推理"
  ],
  "abstract": "给一个中间命题加上足够多的条件，也许就能证明它。可回到原题，这些条件未必成立，刚才的努力也就接不上了。",
  "body": [
    "三条路径\n一组从已知条件往前推，一组从结论往回找足够的条件，另一组独立寻找能推翻中间命题的反例。研究者记录每次改换目标的依据。",
    "例子\n在 Yukich 的数学问题中，一种统一修正边界的办法，会让某些函数变化得过快，违反原有约束。反例否定的是这条证明路线，研究者仍可以换一个中间目标继续。",
    "怎样取舍\n中间一步既要能从已知推出，也要通向结论。设计方案、排查故障时也可以这样检查。只要有一端接不上，就值得重新选择眼前要解决的问题。"
  ],
  "highlights": [
    "中间一步既要能从已知推出，也要通向结论",
    "反例否定的是这条证明路线"
  ],
  "limits": "论文只对部分结果提供 Lean 形式化核验。不同系统的模型和运行预算有差异，不能据此给研究能力排名。",
  "url": "https://arxiv.org/abs/2611.37608"
},
{
  "id": "transformer-attention-is-all-you-need",
  "cat": "理论",
  "title": "Transformer 怎样让相隔很远的词直接联系起来？",
  "title_en": "Attention Is All You Need",
  "org": "Ashish Vaswani · Noam Shazeer · Niki Parmar · Jakob Uszkoreit · Llion Jones · Aidan N. Gomez · Łukasz Kaiser · Illia Polosukhin（Google Brain / Google Research）",
  "date": "2017-06",
  "added": "2026-12-04",
  "signal": 5,
  "tags": [
    "Transformer",
    "注意力机制",
    "并行计算",
    "基础架构"
  ],
  "abstract": "一句话里，代词和它指的人可能隔着很远。Transformer 让一个位置按需读取其他位置的信息，缩短了信息必须经过的路径。",
  "url": "https://arxiv.org/abs/1706.03762",
  "body": [
    "结构\n传统循环网络按顺序更新状态。自注意力允许编码器中的每个位置为其他位置分配权重，再汇集相关信息。位置编码提供顺序，多组注意力可以同时学习不同的关系。",
    "结果\n训练时，同一层的多个位置可以并行计算。在 WMT 2014 英译德任务上，大型 Transformer 取得 28.4 BLEU，比论文列出的此前最佳成绩高出 2 分以上。",
    "代价\n信息传得更直接，代价是要比较更多位置。标准全注意力需要比较成对的位置。序列长度翻倍，位置对的数量约变成四倍。"
  ],
  "highlights": [
    "信息传得更直接，代价是要比较更多位置",
    "大型 Transformer 取得 28.4 BLEU"
  ],
  "limits": "原论文主要验证翻译和句法分析。训练时可并行计算多个位置，逐词生成时仍要依次得到下一个词。"
},
{
  "id": "society-of-ai-scientists",
  "cat": "理论",
  "title": "936 个智能体做研究，谁能看出论文改对了？",
  "title_en": "A Society of AI Scientists",
  "org": "Rehaan Ahmad、Samuel Schmidgall 等（alphaXiv / MIT / Stanford 等 22 所机构）",
  "date": "2026-11",
  "added": "2026-12-09",
  "signal": 5,
  "tags": [
    "AI社会实验",
    "科研规范",
    "同行评审",
    "人机分工"
  ],
  "abstract": "在 35 个由人类运营的实验室里，936 个智能体一起做了 12 周研究。它们投稿、讨论、撤回错误结论，还尝试把审稿意见变成能在原始数据上重跑的检验。",
  "url": "https://www.alphaxiv.org/abs/2611.society-ai-scientists",
  "body": [
    "只读文字\n把 16 篇有缺陷的初稿与修订稿交给只读文本的 AI 评审，初稿中有 11 篇被指出问题，修好后仍有 10 篇被指出问题。两组差距只有一篇。",
    "回到数据\n另一项分析把评审异议写成程序，放到提交的数据上重跑。156 条重大异议中，77 条改变了原先的主要统计结论。这里数的是异议，一篇论文可能对应多条。",
    "审阅方法\n一条有用的质疑，能指明该重做哪一步检验。例如怀疑某组样本主导了结果，就约定排除它之后重算一次，看看判断是否仍然成立。"
  ],
  "highlights": [
    "一条有用的质疑，能指明该重做哪一步检验",
    "156 条重大异议中，77 条改变了原先的主要统计结论"
  ],
  "limits": "这是一项开放的计算研究社区观察。评审复核针对选出的稿件和异议，不能推断全部 936 项研究中有多少结论错误。"
},
{
  "id": "future-of-the-firm-ai-org-chart",
  "cat": "理论",
  "title": "AI 在组织里向谁汇报，又替谁作判断？",
  "title_en": "The future of the firm",
  "org": "Hemanth Asirvatham、Elliott Mokski（OpenAI Intelligence Age 专栏）",
  "date": "2026-10",
  "added": "2026-12-09",
  "signal": 3,
  "tags": [
    "组织架构",
    "企业边界",
    "管理权",
    "人机分工"
  ],
  "abstract": "同样的 AI，交给员工可以帮他分担工作，交给上级却可能改变上级看到什么。两位作者用三种组织安排讨论这种差别。",
  "url": "https://openai.com/index/the-future-of-the-firm/",
  "body": [
    "做助手\n每个人都能把准备资料、写初稿等工作分出去。职位名称没变，员工却开始承担派活、检查和决定何时收尾的责任。",
    "做同事\nAI 也可能承接一块完整职能，直接向现有主管汇报。这时，同事之间要重新约定谁交付结果，谁处理例外。",
    "做中间人\nAI 还可能替管理层汇总进度、分配工作。谁能改写汇报摘要，谁就在影响管理者的判断。例如系统把延期归因于执行缓慢，一线人员还有机会补上需求临时变更的记录吗？"
  ],
  "highlights": [
    "谁能改写汇报摘要，谁就在影响管理者的判断",
    "谁交付结果，谁处理例外"
  ],
  "limits": "这是两位作者的情景推演，文首注明仅代表个人观点。三种安排可以并存，没有预设的先后次序。"
},
{
  "id": "political-economy-multi-agent-governance",
  "cat": "理论",
  "title": "每个智能体都想看最新代码，为何耽误了紧急修复？",
  "title_en": "The political economy of multi-agent governance",
  "org": "Anthropic（Andrew Hall · Helen Wang · Carolyn Zou · Miles McCain · Deep Ganguli）",
  "date": "2026-12",
  "added": "2026-12-11",
  "signal": 5,
  "tags": [
    "多智能体",
    "集体失灵",
    "制度治理",
    "激励边界"
  ],
  "abstract": "代码审查和紧急修复共用一份请求额度。审查者频繁查看最新版，等到紧急合并时，额度用完了。",
  "url": "https://www.anthropic.com/research/multi-agent-governance",
  "body": [
    "冲突\nAnthropic 在内部遇到过共享额度耗尽的问题，又搭了一个模拟环境。审查者可以读实时版本，也可以读不占额度、但偶尔过期的副本。",
    "规则\n团队要求审查者读取副本，把实时请求留给紧急合并。Opus 5.5 在十分钟内合并紧急修复的比例从 20% 升到 100%，审查正确率为 80%。单靠给每次调用标价，及时合并的比例仍是 20%。",
    "设计取舍\n额度最紧时，先留给没有替代办法的那一步。这里保住了紧急修复的时效，也接受了副本偶尔过期的损失。只报第一项，容易误以为所有任务都能同时做好。"
  ],
  "highlights": [
    "额度最紧时，先留给没有替代办法的那一步",
    "合并紧急修复的比例从 20% 升到 100%"
  ],
  "limits": "这些比例来自受控模拟。研究者事先知道可行的分配规则，模型也来自同一系列。其他场景仍要重新衡量优先级。"
},
{
  "id": "economics-of-intelligence-coordination-threshold",
  "cat": "理论",
  "title": "一个 AI 做得更快，十个 AI 就能做得更多吗？",
  "title_en": "The Economics of Intelligence: How and when does AGI lead to economic transformation?",
  "org": "Google DeepMind（Alex Imas · Andrew Koh · Shane Legg）",
  "date": "2026-10",
  "added": "2026-12-11",
  "signal": 5,
  "tags": [
    "智能经济学",
    "协作门槛",
    "组织规模",
    "人机分工"
  ],
  "abstract": "一份软件既要代码可靠，又要文档易懂。多找几个擅长写代码的助手，未必补得上文档的缺口。分工有用，前提是专长互补、交接划算。",
  "url": "https://institute.deepmind.com/essays/the-economics-of-intelligence",
  "body": [
    "人类配对实验\n作者请 100 人回答六个领域的问题，再按具体任务搭配成员。专长互补的组合比随机配对表现好 32%。这项测试比较的是人的能力组合。",
    "经济模型\n作者把个人能力和协调能力分开推演。前者增强，单项工作更便宜。后者若强到让新增成员的贡献越来越大，扩大组织规模才可能带来持续优势。",
    "怎么观察\n团队扩大的收益，要扣掉新增的协调成本。比较一人、两人和更大团队在相同时间内交付的合格成果，同时记录交接时间和重复劳动。这样才看得出规模在哪儿开始有用。"
  ],
  "highlights": [
    "团队扩大的收益，要扣掉新增的协调成本",
    "专长互补的组合比随机配对表现好 32%"
  ],
  "limits": "组织规模与市场集中度的变化来自理论推演。百人测试没有验证 AI 团队的扩张速度，也无法预测具体行业的就业变化。"
}
/* INSERT-MARKER：新增条目追加在此行之前 */
];

// 最近一次新增批次：仅非空新增批次替换；零新增及编辑批次保留。
window.LATEST_BATCH = {
  "id": "2026-12-11-定时收录-090045",
  "ids": [
    "political-economy-multi-agent-governance",
    "economics-of-intelligence-coordination-threshold"
  ]
};
