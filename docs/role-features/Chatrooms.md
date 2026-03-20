# 角色功能清单 (Role Feature List)

本文档基于 `/prd/user-segments.md` 的角色定义，总结了各角色在 **Chatrooms (智能协作中枢)** 体系中的功能需求。

## 0. 通用功能 (Common Features)

以下功能适用于平台上的 **Chatroom User**（包括 SD/OC、HR、Candidate/Employee/Contractor/Visa Applicant）：

1.  **成员查看 (Member List)**：查看聊天室成员列表与在线状态。
2.  **消息状态 (Message Status)**：查看消息的已读/未读状态。
3.  **未读提醒 (Unread Badge)**：在 Request 列表、导航菜单、Homepage 等入口查看未读消息计数。
4.  **AI 问答 (AI FAQ)**：根据上下文接收 AI 推荐的常见问题集，并支持反馈（有用/无用）。
5.  **AI 摘要 (AI Summary)**：一键生成对话摘要，查看核心内容、关键决策与待办事项。
6.  **信息标记 (Info Marking)**：对关键信息（如决策点、重要日期）进行标记。
7.  **进展摘要 (Progress Summary)**：查看 AI 定期生成的进展摘要。
8.  **观察通知 (Observer Notice)**：知晓当前聊天室是否有 Leader 以观察员身份在场。

---

## 1. Service / Admin Side (服务与管理端)

### 1.1 SD / OC (Service Delivery / Operation Center)

1.  **自动建群 (Auto Create)**：Request 创建时自动创建聊天室并同步相关人员。
2.  **成员同步 (Member Sync)**：Request 参与者变更时自动同步聊天室成员。
3.  **协作邀请 (Invite Colleague)**：手动邀请有权限的同事加入聊天室协作。
4.  **实时沟通 (Real-time Comm)**：发送文本、图片、文件，支持 @提及 (Mention) 特定成员。
5.  **私密沟通 (Private Chat)**：创建独立的私密聊天室以讨论敏感信息。
6.  **历史回溯 (History Access)**：查看已归档聊天室的历史记录（只读）。
7.  **便捷入口 (Quick Access)**：通过 Request 详情页、导航菜单、Homepage 快速进入聊天室。
8.  **知识沉淀 (Knowledge Capture)**：将对话手动或经 AI 提示保存为"知识卡片"，支持自动标签。
9.  **知识应用 (Knowledge Usage)**：通过搜索或 AI 推送快速查找并发送知识卡片以解答问题。
10. **视图切换 (View Switching)**：在聊天窗口快速切换查看"知识卡片"列表。

### 1.2 SD / OC Leader

1.  **观察员模式 (Observer Mode)**：以非干扰的只读权限进入下属的聊天室。
2.  **全局视野 (Full Visibility)**：查看聊天室的完整历史记录和实时消息。
3.  **坏味道监测 (Bad Smell Detection)**：接收 AI 生成的服务质量报告（重复问题、流程卡点、负面情绪）。
4.  **质量监督 (Quality Supervision)**：基于坏味道报告识别培训需求或流程优化机会。

### 1.9 System Administrator (系统管理员)

1.  **自动归档 (Auto Archive)**：Request 完成后自动归档聊天室。
2.  **策略配置 (Policy Config)**：配置归档策略与规则。
3.  **权限管理 (Permission Mgmt)**：配置 Observer 观察员权限与可观察范围。

---

## 2. Client Side (客户侧)

### 2.1 HR (Human Resources)

1.  **自动建群 (Auto Create)**：Request 创建时自动创建聊天室并同步成员。
2.  **手动建群 (Manual Create)**：自定义创建 Chatroom 与 SD/OC 进行业务咨询。
3.  **协作邀请 (Invite Colleague)**：手动邀请有权限的同事加入。
4.  **实时沟通 (Real-time Comm)**：发送文本、图片、文件，支持 @提及 (Mention)。
5.  **私密沟通 (Private Chat)**：创建私密聊天室。
6.  **历史回溯 (History Access)**：查看已归档聊天室的历史记录。
7.  **便捷入口 (Quick Access)**：通过 Request 详情页、导航菜单快速进入聊天室。
8.  **知识沉淀 (Knowledge Capture)**：将对话保存为"知识卡片"（如适用）。
9.  **知识应用 (Knowledge Usage)**：搜索与查看知识卡片。

### 2.2 HR Leader

1.  **观察员模式 (Observer Mode)**：以非干扰的只读权限进入下属的聊天室。
2.  **全局视野 (Full Visibility)**：查看聊天室的完整历史记录和实时消息。

### 2.3 Candidate

_(享有通用功能)_

### 2.4 Employee (EOR)

_(享有通用功能)_

### 2.5 Employee (GPO)

_(享有通用功能)_

### 2.6 Contractor

_(享有通用功能)_

### 2.7 Visa Applicant

_(享有通用功能)_
