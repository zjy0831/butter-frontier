# 角色功能清单 (Role Feature List)

本文档总结了各角色在项目权限管理体系中的功能需求。

## Service / Admin Side (服务与管理端)
### 1. OC Leader / SD Leader

1. **业务操作权限配置**：在项目中为 SD、OC、HR、OC Leader、SD Leader 等角色配置 Request 内部不同动作的操作权限。
2. **业务查看权限配置**：在项目中为 SD、OC、HR、OC Leader、SD Leader 等角色配置 Request 内部不同内容的查看权限。

---

### 2. SD / OC / SD Leader / OC Leader

1. **授权内容查看**：根据权限配置，查看指派的 Request 内部相关授权内容。
2. **授权业务处理**：根据权限配置，处理指派的 Request 内部相关授权动作（如填写表单、上传文件、确认状态）。

### 3.Project Manager / Project Manager Leader

1. **业务操作权限配置**：在项目中为 SD、OC、HR、OC Leader、SD Leader 等角色配置 Request 内部不同动作的操作权限。
2. **业务查看权限配置**：在项目中为 SD、OC、HR、OC Leader、SD Leader 等角色配置 Request 内部不同内容的查看权限。

---
## 2. Client 端 (客户门户)

### 2.1 HR Leader

1. **团队权限分配**：在项目中为下属 HR 配置 Request 内容的处理、查看和发起权限，管理团队分工。
2. **授权内容查看**：根据权限配置，查看所有或授权范围内的 Request 内部相关授权内容。
3. **授权业务处理**：根据权限配置，处理所有或授权范围内的 Request 内部相关授权动作。

---

### 2.2 HR (Human Resources)

1. **授权内容查看**：根据权限配置，查看所有或授权范围内的 Request 内部相关授权内容。
2. **授权业务处理**：根据权限配置，处理所有或授权范围内的 Request 内部相关授权动作。

---

## 3.Talent 端 (人才门户)

### 3.1 Candidate / Employee / Contractor / Visa Applicant

1. **个人任务查看**：查看被明确分配的 Request 内部相关授权内容。
2. **个人任务处理**：处理被明确分配的 Request 内部相关授权动作（如提交信息、签署文件）。
3. **隐私保护**：仅能查看和操作与自身直接相关的内容，无法访问其他内部节点信息。
