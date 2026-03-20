# Epic：Organization Chart 组织结构可视化（Role – Feature 映射）

本文档定义了 Organization Chart Epic 下各角色的 **Role – Feature** 能力清单，用于指导 **产品设计 / 架构评审 / 组织建模 / Roadmap 拆分**。

# 1. Service / Admin Side

## 1.1 System Administrator

### 功能清单

1. **组织结构只读访问**
   - 查看 HRMS 同步的 BIPO 员工组织层级与汇报线信息
   - 理解每个员工的管理范围与上下游关系
   - 浏览完整的企业组织结构图

2. **Org Chart 作为权限筛选视图**
   - 在分配系统权限或角色时，使用 Org Chart 快速筛选特定部门或汇报线下的人员
   - 基于组织层级批量查看或调整成员权限状态
   - 通过 Org Chart 视图准确判断人员的管理范围

---

## 1.2 Project Manager（PM）

### 功能清单

1. **基于 Org Chart 的项目人员配置**
   - 在 Project 配置中通过 Org Chart 快速定位某个负责人或其团队成员
   - 理解候选人的管理范围与职责边界
   - 减少项目人员配置的错误率

---

# 2. Client Side

## 2.1 Client Administrator

### 功能清单

1. **客户组织结构维护**
   - 管理客户企业所有员工的组织结构与汇报线信息
   - 创建 / 编辑 / 删除组织层级关系
   - 确保系统内组织关系与公司实际情况一致

2. **汇报关系管理**
   - 为员工指定直接汇报上级
   - 维护多层级组织结构（CEO → Department → Team → Member）
   - 处理组织架构调整的汇报线变更

3. **Org Chart 作为权限筛选视图**
   - 基于 Org Chart 为客户员工分配系统访问权限
   - 通过组织层级快速筛选特定部门或负责人下的员工
   - 按汇报线批量配置权限

4. **组织数据导出**
   - 导出客户企业组织结构数据
   - 生成组织架构报告用于内部管理
   - 分析组织结构与系统权限的匹配度

---

## 2.2 HR Leader

### 功能清单

1. **基于Org Chart的HR管理**
   - 通过 Org Chart 视图快速筛选 HR 团队成员，方便管理 HR 团队成员
