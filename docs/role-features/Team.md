# Epic：Team 组织与权限管理（Role – Feature 映射）

本文档定义了 Team Epic 下各角色的 **Role – Feature** 能力清单，用于指导 **产品设计 / 架构评审 / 权限模型设计 / Roadmap 拆分**。

# 1. Service / Admin Side

## 1.1 System Administrator

### 功能清单

1. **Team 生命周期管理**
   - 创建 / 编辑 / 归档 Service / Admin Side 的 Team
   - 定义 Team 类型（Local SD、OC、PM、Management 等）
   - 维护 Team 的业务边界与管理范围

2. **Team Leader 分配**
   - 为每个 Team 指定一个或多个 Team Leader
   - 区分 SD Leader、OC Leader、Country Head 等不同级别负责人
   - 维护 Team Leader 的权限边界

3. **Team Member 管理**
   - 为用户分配 Team 归属
   - 允许一个用户属于多个 Team（如 Product Manager 同时属于 Management）
   - 批量调整用户的 Team 归属

4. **Team 作为权限筛选视图**
   - 在权限分配时使用 Team 快速筛选人群
   - 基于 Team 批量查看或调整成员权限状态
   - 通过 Team 视图判断用户"现在属于哪个组织单元"

---

## 1.2 Project Manager（PM）

### 功能清单

1. **基于 Team 的项目配置**
   - 在 Project 配置中通过 Team 视图筛选合适人选
   - 快速定位 Local SD / OC 团队成员
   - 减少项目人员配置的错误率

## 1.3 Team Leader（可能是SD / OC Leader、PM Leader）

### 功能清单

1. **Team Member 管理**
   - 管理被分配给我的 Team
   - 添加/批量添加我的Team Member
   - 允许一个用户属于多个 Team（如 Product Manager 同时属于 Management）

---

# 2. Client Side

## 2.1 Client Administrator

### 功能清单

1. **客户 Team 管理**
   - 创建 / 编辑 / 管理 Client Side 的 Team
   - 定义 HR、Finance、Business Team 等客户组织结构
   - 为每个 Team 指定 Team Leader

2. **Team Member 管理**
   - 为客户用户分配 Team 归属
   - 管理 HR Team、Admin Team 等不同类型组织
   - 维护 Team Leader 与成员的层级关系

3. **权限分配与 Team 筛选**
   - 基于 Team 为客户用户分配系统功能权限
   - 通过 Team 视图快速筛选目标人群
   - 统一查看成员的角色与权限分布

## 2.2 Team Leader（可能是HR Leader）

### 功能清单

1. **Team Member 管理**
   - 管理被分配给我的 Team
   - 添加/批量添加我的Team Member
   - 允许一个用户属于多个 Team

---

## 2.3 HR Leader

### 功能清单

1. **基于Team的HR管理**
   - 通过 Team 视图快速筛选 HR 团队成员，方便管理 HR 团队成员

---
