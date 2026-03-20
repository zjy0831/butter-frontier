# 角色功能清单 (Role Feature List)

本文档基于 `/prd/user-segments.md` 的角色定义，总结了各角色在 **Contract Lifecycle Management (合同全生命周期管理)** 体系中的功能需求。

## 0. 系统自动化 (System Automation)

以下功能由系统自动执行，不依赖人工操作：

1.  **签署提醒 (Auto Reminders)**：当合同未签署时，自动发送提醒通知给员工。
2.  **到期预警 (Expiry Alerts)**：提前识别即将到期的合同（如 T-60），自动生成续签待办任务。
3.  **离职归档 (Auto Archiving)**：检测到员工离职后，自动安全归档或删除合同文件。
4.  **日志记录 (Audit Logging)**：自动记录所有合同版本的变更历史及文件的访问/下载操作。

---

## 1. Service / Admin Side (服务与管理端)

### 1.1 SD / OC (Service Delivery / Operation Center)

1.  **自动生成合同 (Auto-Drafting)**：基于入职或续签请求，自动生成合同草稿，减少人工起草错误。
2.  **发起业务申请 (Initiate Request)**：直接发起合同变更或补充协议申请，快速响应业务需求。
3.  **收到到期提醒 (Receive Expiry Alerts)**：及时收到合同到期预警，主动规划续签流程。
4.  **跨客户管理 (Multi-Client View)**：查看所有负责客户的合同状态，统一管理交付进度。
5.  **批量下载 (Batch Download)**：批量下载员工合同文件，用于离线存档或审计。

### 1.2 SD / OC Leader

1.  **查看健康度 (Health Analysis)**：查看合同续签率和到期分布，评估整体交付风险。
2.  **分析趋势 (Trend Analysis)**：通过仪表盘分析合同过期趋势，辅助资源规划。

### 1.3 Project Manager

1.  **配置模板 (Template Config)**：配置不同国家和业务类型（EOR/GPO）的合同模板与适用规则。
2.  **发布版本 (Publish Rules)**：管理模板版本，确保系统自动生成正确的法律文书。

### 1.4 Project Manager Leader

_(享有通用查询权限)_

### 1.5 Supporter

1.  **查询合同 (View Contract)**：拥有只读权限，查询合同记录以辅助排查系统问题。

### 1.6 Product Manager

1.  **配置生成规则 (Generation Logic)**：定义合同字段映射与生成逻辑。

### 1.7 BIPO Internal Auditor

1.  **查看版本历史 (Version History)**：查看合同模板及员工合同的历史变更记录。
2.  **审查访问日志 (Access Logs)**：审查合同文件的访问与下载记录，追溯数据操作行为。

### 1.8 Third-party Auditor

1.  **合规抽查 (Compliance Check)**：在授权范围内，查阅部分合同文件与审计日志。

---

## 2. Client Side (客户侧)

### 2.1 HR (Human Resources)

1.  **发起合同申请 (Request Contract)**：为员工发起入职合同或变更协议申请。
2.  **查看合同记录 (View Records)**：按项目或地区筛选查看名下员工的合同详情。
3.  **收到到期提醒 (Receive Expiry Alerts)**：接收员工合同即将到期的通知，安排续签。
4.  **批量下载 (Batch Download)**：批量下载员工合同，用于内部存档。
5.  **查看变更记录 (Change History)**：查看员工合同的历史版本与修改痕迹。

### 2.2 HR Leader

1.  **查看合规概览 (Compliance Overview)**：查看全球合同的续签率与合规风险分布。
2.  **审批关键条款 (Approve Terms)**：对非标条款或高风险合同进行最终审批。

### 2.3 Candidate

1.  **签署合同 (Sign Contract)**：收到签署通知后，在线查看并签署入职合同。

### 2.4 Employee (EOR)

1.  **签署补充协议 (Sign Amendments)**：在线签署合同变更或补充协议。
2.  **下载已签合同 (Download Signed Doc)**：随时查阅并下载自己已签署的合同文件。
3.  **收到签署提醒 (Sign Reminder)**：在待签署任务超时前收到通知提醒。

### 2.5 Employee (GPO)

1.  **查看劳动合同 (View Contract)**：查阅已签署的劳动合同（如有托管）。

### 2.6 Contractor

1.  **签署服务协议 (Sign Service Agreement)**：在线签署服务协议或SOW（工作说明书）。
2.  **下载协议文件 (Download Agreement)**：查阅并下载已签署的服务协议。

### 2.7 Visa Applicant

_(通常不涉及核心劳动合同签署，主要涉及签证申请文件)_

### 2.8 Audit Consultant

1.  **合规抽查 (Compliance Check)**：在授权范围内，查阅部分合同文件进行合规审计。

### 2.9 Client Administrator

1.  **分配内部权限 (Client Permissions)**：管理客户内部不同 HR 对合同数据的查看权限。
