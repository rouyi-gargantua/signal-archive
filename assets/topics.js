// 主题只维护串读说明和顺序。篇目正文及短句统一来自 data.js。
const topics=[
  {
    "title": "协作",
    "desc": "多智能体如何协作",
    "q": "各自做对了，合起来为何出错？",
    "note": "检索资料时，分开探索能找到更多线索。一起写代码时，隔离上下文却可能让两边各定一套接口。两件事的差别在于，一方做的决定会不会改变另一方的前提。",
    "ask": "拆任务之前，能否先列出哪些决定必须一起做？",
    "ids": [
      "multi-agent-research",
      "dont-build-multiagents",
      "fold-subagents-context-ownership",
      "anthropic-multiagent-patterns",
      "unprompted-coordination-shared-state",
      "shared-memory-access-before-messages",
      "multi-user-agents-worse-together",
      "political-economy-multi-agent-governance",
      "emergence-world-5-civilizations",
      "virtual-agent-economies",
      "ai-institutions-cooperation-independent-judgment",
      "society-of-ai-scientists",
      "economics-of-intelligence-coordination-threshold"
    ]
  },
  {
    "title": "记忆",
    "desc": "记忆与检索",
    "q": "哪些细节值得留下？",
    "note": "整理目录能降低读取成本，提前写摘要却可能丢掉下一次任务需要的细节。查数的案例还多了一层难题，旧答案即使找得回来，业务口径也可能已经变了。",
    "ask": "如果笔记只能多留一行，记结论、适用条件，还是回到原始材料的路径？",
    "ids": [
      "filesystem-memory-organization-payoff",
      "jitmem-read-time-memory-curation",
      "context-engineering",
      "grounding-memory-before-writing",
      "openai-in-house-data-agent",
      "anthropic-data-analytics",
      "on-the-job-learning-as-context",
      "lilian-weng-agents",
      "shared-memory-access-before-messages",
      "unprompted-coordination-shared-state"
    ]
  },
  {
    "title": "评测",
    "desc": "能力与证据",
    "q": "答对一次，能证明什么？",
    "note": "同一个正确答案，可能来自理解，也可能来自捷径。换一道题、换一个评分器，或者让模型猜到考试目的，成绩就可能变化。读这些研究时，可以先看作者排除了哪些其他解释。",
    "ask": "如果只能改变一个测试条件，你会改什么来检验模型是否真的学会了？",
    "ids": [
      "six-principles-ai-cognitive-evaluation",
      "general-scales-ai-evaluation",
      "measuring-ai-reasoning-as-search",
      "illusion-of-thinking",
      "stop-anthropomorphizing-traces",
      "chive-counterfactual-explanations",
      "introspection-adapters",
      "consciousness-evidence-theory-weights",
      "agent-evals-measurement-errors",
      "agent-evaluation-rubrics-expert-disagreement",
      "beyond-prompts-selection-reliability",
      "evaluation-objective-awareness-production-gap",
      "harness-scanner-shared-semantic-errors"
    ]
  },
  {
    "title": "分工",
    "desc": "人机分工",
    "q": "人把执行交出去后，还握着哪些决定？",
    "note": "智能体可以接手一整段工作，使用者却可能更频繁地介入。分析任务里，最后签字的人甚至很难察觉，哪些选择早就被排除在外。分工的变化有时先发生在选择方案的那一步。",
    "ask": "把关的位置放在交付前，还是放在列出选项时，更能改变结果？",
    "ids": [
      "using-ai-is-managing-people",
      "measuring-agent-autonomy",
      "measuring-agents-production",
      "persistent-returns-to-expertise",
      "expert-judgment-agent-random-priors",
      "ai-human-loop-understanding-gaps",
      "research-sprint-team-visible-evaluation",
      "when-ai-builds-itself",
      "society-of-ai-scientists",
      "agents-transforming-work",
      "work-frontier-recurring-task-crossover",
      "genai-cure-intellectual-reach",
      "agent-output-human-attention-bottleneck",
      "harness-engineering-codex",
      "future-of-the-firm-ai-org-chart"
    ]
  },
  {
    "title": "执行",
    "desc": "工具与执行",
    "q": "工具都调用成功了，任务怎么还会失败？",
    "note": "网页上没看见的按钮、接口里缺失的动作、重试后已经改变的状态，都会让局部正确的操作串成错误的结果。检验一条工作流，要回到操作发生的环境看它留下了什么。",
    "ask": "如果不给你看执行报告，单凭外部状态能不能验收任务？",
    "ids": [
      "tool-success-workflow-failure",
      "browser-agents-choose-observations",
      "bitter-lesson-agent-frameworks",
      "mcp-granite-interface-granularity",
      "effective-agents",
      "lilian-weng-agents",
      "gemini-robotics-1-5",
      "fara-7b-computer-use",
      "harness-engineering-codex",
      "harness-design-long-running-apps",
      "agent-ready-data-meaning-calculation-authority",
      "ai-governance-maps-to-architecture",
      "agentic-misalignment-summer-2026",
      "post-task-workflows-review-before-reuse",
      "performance-factory-diagnosis-survives-recovery"
    ]
  },
  {
    "title": "学习",
    "desc": "学习与反馈",
    "q": "做过更多次，怎样才能学得更好？",
    "note": "一次纠正可以改写操作指引，也可以留下训练样本。两种办法都可能提高下一次的成绩，却未必能迁移到陌生任务。要分清学到了什么，得把经验、反馈和新的表现分开观察。",
    "ask": "换掉熟悉的题目和奖励规则，哪些改进还能留下？",
    "ids": [
      "era-of-experience",
      "ai-infra-experience",
      "on-the-job-learning-as-context",
      "sciencebuddy-procedure-model-learning",
      "agent-reinforcement-learning",
      "spade-adaptive-learning-environments",
      "rl-sparse-policy-selection",
      "fara-7b-computer-use",
      "teaching-claude-why-generalization",
      "language-compression-human-comprehension",
      "epiplexity",
      "sample-efficiency-data-black-hole",
      "bitter-lesson"
    ]
  }
]
