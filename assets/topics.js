// 主题按发表年月倒序生成，正文及短句来自 data.js。
const topics=[
  {
    "title": "协作",
    "desc": "多智能体如何协作",
    "q": "各自做对了，合起来为何出错？",
    "note": "检索资料时，分开探索能找到更多线索。一起写代码时，隔离上下文却可能让两边各定一套接口。两件事的差别在于，一方做的决定会不会改变另一方的前提。",
    "ask": "拆任务之前，能否先列出哪些决定必须一起做？",
    "ids": [
      "political-economy-multi-agent-governance",
      "unprompted-coordination-shared-state",
      "multi-user-agents-worse-together",
      "ai-institutions-cooperation-independent-judgment",
      "society-of-ai-scientists",
      "fold-subagents-context-ownership",
      "shared-memory-access-before-messages",
      "economics-of-intelligence-coordination-threshold",
      "anthropic-multiagent-patterns",
      "emergence-world-5-civilizations",
      "virtual-agent-economies",
      "multi-agent-research",
      "dont-build-multiagents",
      "hutchins-organizing-work-by-adaptation",
      "march-exploration-exploitation-organizational-learning"
    ]
  },
  {
    "title": "记忆",
    "desc": "记忆与检索",
    "q": "哪些细节值得留下？",
    "note": "整理目录能降低读取成本，提前写摘要却可能丢掉下一次任务需要的细节。查数的案例还多了一层难题，旧答案即使找得回来，业务口径也可能已经变了。",
    "ask": "如果笔记只能多留一行，记结论、适用条件，还是回到原始材料的路径？",
    "ids": [
      "unprompted-coordination-shared-state",
      "shared-memory-access-before-messages",
      "jitmem-read-time-memory-curation",
      "grounding-memory-before-writing",
      "filesystem-memory-organization-payoff",
      "anthropic-data-analytics",
      "on-the-job-learning-as-context",
      "openai-in-house-data-agent",
      "context-engineering",
      "lilian-weng-agents"
    ]
  },
  {
    "title": "评测",
    "desc": "能力与证据",
    "q": "答对一次，能证明什么？",
    "note": "同一个正确答案，可能来自理解，也可能来自捷径。换一道题、换一个评分器，或者让模型猜到考试目的，成绩就可能变化。读这些研究时，可以先看作者排除了哪些其他解释。",
    "ask": "如果只能改变一个测试条件，你会改什么来检验模型是否真的学会了？",
    "ids": [
      "evaluation-objective-awareness-production-gap",
      "consciousness-evidence-theory-weights",
      "beyond-prompts-selection-reliability",
      "harness-scanner-shared-semantic-errors",
      "chive-counterfactual-explanations",
      "agent-evaluation-rubrics-expert-disagreement",
      "six-principles-ai-cognitive-evaluation",
      "measuring-ai-reasoning-as-search",
      "general-scales-ai-evaluation",
      "introspection-adapters",
      "agent-evals-measurement-errors",
      "illusion-of-thinking",
      "stop-anthropomorphizing-traces"
    ]
  },
  {
    "title": "分工",
    "desc": "人机分工",
    "q": "人把执行交出去后，还握着哪些决定？",
    "note": "智能体可以接手一整段工作，使用者却可能更频繁地介入。分析任务里，最后签字的人甚至很难察觉，哪些选择早就被排除在外。分工的变化有时先发生在选择方案的那一步。",
    "ask": "把关的位置放在交付前，还是放在列出选项时，更能改变结果？",
    "ids": [
      "goal-clarity-automation-gap",
      "research-sprint-team-visible-evaluation",
      "society-of-ai-scientists",
      "expert-judgment-agent-random-priors",
      "ai-human-loop-understanding-gaps",
      "agent-output-human-attention-bottleneck",
      "future-of-the-firm-ai-org-chart",
      "work-frontier-recurring-task-crossover",
      "genai-cure-intellectual-reach",
      "using-ai-is-managing-people",
      "persistent-returns-to-expertise",
      "when-ai-builds-itself",
      "agents-transforming-work",
      "measuring-agent-autonomy",
      "harness-engineering-codex",
      "measuring-agents-production",
      "ironies-of-automation"
    ]
  },
  {
    "title": "执行",
    "desc": "工具与执行",
    "q": "工具都调用成功了，任务怎么还会失败？",
    "note": "网页上没看见的按钮、接口里缺失的动作、重试后已经改变的状态，都会让局部正确的操作串成错误的结果。检验一条工作流，要回到操作发生的环境看它留下了什么。",
    "ask": "如果不给你看执行报告，单凭外部状态能不能验收任务？",
    "ids": [
      "performance-factory-diagnosis-survives-recovery",
      "tool-success-workflow-failure",
      "browser-agents-choose-observations",
      "mcp-granite-interface-granularity",
      "post-task-workflows-review-before-reuse",
      "agent-ready-data-meaning-calculation-authority",
      "agentic-misalignment-summer-2026",
      "ai-governance-maps-to-architecture",
      "harness-design-long-running-apps",
      "harness-engineering-codex",
      "bitter-lesson-agent-frameworks",
      "fara-7b-computer-use",
      "gemini-robotics-1-5",
      "effective-agents",
      "lilian-weng-agents"
    ]
  },
  {
    "title": "学习",
    "desc": "学习与反馈",
    "q": "做过更多次，怎样才能学得更好？",
    "note": "一次纠正可以改写操作指引，也可以留下训练样本。两种办法都可能提高下一次的成绩，却未必能迁移到陌生任务。要分清学到了什么，得把经验、反馈和新的表现分开观察。",
    "ask": "换掉熟悉的题目和奖励规则，哪些改进还能留下？",
    "ids": [
      "language-compression-human-comprehension",
      "sciencebuddy-procedure-model-learning",
      "spade-adaptive-learning-environments",
      "agent-reinforcement-learning",
      "on-the-job-learning-as-context",
      "sample-efficiency-data-black-hole",
      "rl-sparse-policy-selection",
      "teaching-claude-why-generalization",
      "epiplexity",
      "ai-infra-experience",
      "fara-7b-computer-use",
      "era-of-experience",
      "bitter-lesson",
      "march-exploration-exploitation-organizational-learning"
    ]
  }
]
