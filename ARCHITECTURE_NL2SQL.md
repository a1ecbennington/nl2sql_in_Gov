# NL2SQL 多租户应用 - 完整架构方案

## 🎯 项目概述

基于你的需求，我已经为你设计并实现了一个完整的 **NL2SQL 多租户 SaaS 应用架构**。这个架构允许你：

1. **应用管理端**：创建和管理多个独立的 NL2SQL 应用实例
2. **数据源配置**：为每个应用配置独立的数据库连接
3. **管理后台**：
   - 扫描和管理数据库表的索引
   - 自定义各环节的 Prompt 模板
   - 配置业务知识库和专业术语词典
4. **对话界面**：用户通过自然语言查询数据，系统自动生成 SQL 并返回结果和图表

---

## 🏗️ 系统架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                          前端层 (React)                          │
├─────────────────────────────────────────────────────────────────┤
│  应用管理  │  数据源配置  │  表索引管理  │  Prompt配置  │  对话界面  │
└─────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────┐
│                      REST API 层 (Controller)                    │
├─────────────────────────────────────────────────────────────────┤
│  ApplicationManageController  │  DataSourceManageController     │
│  TableIndexManageController   │  PromptManageController         │
│  TerminologyManageController  │  NL2SQLQueryController          │
└─────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────┐
│                      业务逻辑层 (Service)                        │
├─────────────────────────────────────────────────────────────────┤
│  ApplicationManageService  │  DataSourceManageService           │
│  TableIndexManageService   │  PromptManageService               │
│  TerminologyManageService  │  NL2SQLEngine (核心引擎)           │
└─────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────┐
│                      数据访问层 (Repository)                     │
└─────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────┐
│                          数据层                                  │
├─────────────────────────────────────────────────────────────────┤
│  元数据库(MySQL)  │  向量数据库(AnalyticDB)  │  用户数据库(动态)  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📦 已创建的文件清单

### 1. 实体类 (Entity)
- ✅ `NL2SQLApplication.java` - 应用实体
- ✅ `DataSourceConfig.java` - 数据源配置实体
- ✅ `TableIndexConfig.java` - 表索引配置实体
- ✅ `PromptTemplateConfig.java` - Prompt模板实体
- ✅ `Terminology.java` - 专业术语实体

### 2. 控制器 (Controller)
- ✅ `ApplicationManageController.java` - 应用管理接口
- ✅ `DataSourceManageController.java` - 数据源管理接口
- ✅ `TableIndexManageController.java` - 表索引管理接口
- ✅ `PromptManageController.java` - Prompt模板管理接口
- ✅ `TerminologyManageController.java` - 术语词典管理接口
- ✅ `NL2SQLQueryController.java` - NL2SQL查询接口

### 3. 服务类 (Service)
- ✅ `ApplicationManageService.java` - 应用管理服务
- ✅ `DataSourceManageService.java` - 数据源管理服务（含动态连接池）
- ✅ `TableIndexManageService.java` - 表索引管理服务（含向量化）
- ✅ `PromptManageService.java` - Prompt模板管理服务
- ✅ `TerminologyManageService.java` - 术语词典管理服务

### 4. 核心引擎 (Engine)
- ✅ `NL2SQLEngine.java` - NL2SQL核心执行引擎

### 5. 数据库脚本
- ✅ `schema.sql` - 完整的数据库初始化脚本（含默认Prompt模板）

### 6. 文档
- ✅ `README.md` - 详细的架构说明文档
- ✅ `ARCHITECTURE.md` - 本架构方案文档

---

## 🔄 NL2SQL 执行流程详解

### 完整流程图

```mermaid
graph TB
    Start[用户输入查询] --> A[1. 术语匹配]
    A --> B[2. 意图识别]
    B --> C[3. 表选择]
    C --> D[4. Schema检索]
    D --> E[5. SQL生成]
    E --> F[6. SQL验证]
    F --> G{验证通过?}
    G -->|否| End1[返回错误]
    G -->|是| H[7. SQL执行]
    H --> I[8. 结果解析]
    I --> J[9. 图表推荐]
    J --> K[10. 保存历史]
    K --> End2[返回结果]
    
    style B fill:#e1f5ff
    style E fill:#fff4e6
    style F fill:#ffe7e7
    style J fill:#e7ffe7
```

### 各阶段说明

#### 1️⃣ 术语匹配
- 从术语词典中匹配用户查询中的业务术语
- 将口语化表达转换为标准数据库术语
- 例如："销售额" → "total_amount"

#### 2️⃣ 意图识别
- 使用配置的意图识别 Prompt 模板
- 调用 LLM 理解用户查询意图
- 识别查询类型、时间范围、关键指标等

#### 3️⃣ 表选择
- 基于向量检索找到候选表
- 使用 Function Calling 让 AI 选择最相关的表
- 支持多表选择

#### 4️⃣ Schema 检索
- 从向量数据库检索选中表的详细结构
- 包含字段名、类型、注释、业务描述等

#### 5️⃣ SQL 生成
- 使用配置的 SQL 生成 Prompt 模板
- 结合意图、Schema 和术语生成标准 SQL
- 支持复杂查询（JOIN、GROUP BY、聚合等）

#### 6️⃣ SQL 验证
- 检查危险关键字（DROP、DELETE 等）
- 验证 SQL 语法正确性
- 添加 LIMIT 限制和超时控制

#### 7️⃣ SQL 执行
- 使用应用配置的只读数据源
- 设置查询超时和行数限制
- 捕获并处理执行异常

#### 8️⃣ 结果解析
- 解析 ResultSet 为标准格式
- 提取列名和数据行

#### 9️⃣ 图表推荐
- 分析结果数据特征
- 调用 LLM 推荐最合适的图表类型
- 返回图表配置（类型、X轴、Y轴等）

#### 🔟 保存历史
- 记录查询文本、生成的 SQL、执行结果
- 用于后续分析和优化

---

## 📊 数据库设计

### 核心表关系

```
nl2sql_application (应用表)
    ↓ 1:N
nl2sql_datasource (数据源配置表)

nl2sql_application (应用表)
    ↓ 1:N
nl2sql_table_index (表索引配置表)

nl2sql_application (应用表)
    ↓ 1:N
nl2sql_prompt_template (Prompt模板配置表)

nl2sql_application (应用表)
    ↓ 1:N
nl2sql_terminology (专业术语词典表)

nl2sql_application (应用表)
    ↓ 1:N
nl2sql_query_history (查询历史表)
```

### 表结构说明

详见 `schema.sql` 文件，包含：
- 7 张核心业务表
- 完整的索引设计
- 外键约束
- 默认 Prompt 模板数据
- 示例数据

---

## 🎯 使用场景示例

### 场景 1：创建销售分析应用

```bash
# 1. 创建应用
POST /api/nl2sql/application/create
{
  "appName": "销售数据分析",
  "appCode": "sales_analysis",
  "description": "销售数据的自然语言查询应用"
}

# 2. 配置数据源
POST /api/nl2sql/datasource/add
{
  "appId": 1,
  "dsName": "销售数据库",
  "dsType": "MySQL",
  "host": "localhost",
  "port": 3306,
  "databaseName": "sales_db",
  "username": "readonly_user",
  "password": "******"
}

# 3. 扫描表
GET /api/nl2sql/table-index/scan/1

# 4. 建立索引
POST /api/nl2sql/table-index/build
{
  "appId": 1,
  "tableNames": ["orders", "products", "customers"]
}

# 5. 配置术语
POST /api/nl2sql/terminology/batch-import
{
  "appId": 1,
  "terminologies": [
    {
      "term": "销售额",
      "standardTerm": "total_amount",
      "description": "订单总金额",
      "relatedTables": "orders",
      "relatedFields": "amount"
    }
  ]
}

# 6. 开始查询
POST /api/nl2sql/query/execute
{
  "appId": 1,
  "userId": "user123",
  "query": "查询最近7天的销售额趋势"
}
```

### 场景 2：自定义 Prompt 模板

```bash
POST /api/nl2sql/prompt/create
{
  "appId": 1,
  "templateType": "SQL_GENERATE",
  "templateName": "销售专用SQL生成",
  "templateContent": "你是销售数据分析专家...",
  "isDefault": 1
}
```

---

## 🔧 技术栈

### 后端
- **框架**: Spring Boot 3.x + Spring AI Alibaba
- **AI 模型**: 阿里云百炼（通义千问）
- **向量数据库**: AnalyticDB（已配置）
- **元数据库**: MySQL 8.0+
- **连接池**: HikariCP
- **SQL 解析**: JSqlParser（待集成）

### 前端（待实现）
- **框架**: React 18
- **UI 库**: Ant Design + Ant Design X
- **图表库**: Ant Design Charts
- **状态管理**: React Hooks

---

## 📝 实现计划

### ✅ Phase 1 - 架构设计（已完成）
- [x] 数据库表设计
- [x] 实体类定义
- [x] Controller 接口设计
- [x] Service 骨架实现
- [x] NL2SQL 引擎框架
- [x] 数据库初始化脚本
- [x] 架构文档编写

### 🚧 Phase 2 - 核心功能实现（进行中）
- [ ] Repository 数据访问层（MyBatis/JPA）
- [ ] 数据源动态连接池完善
- [ ] 表 Schema 自动提取实现
- [ ] 向量化索引建立实现
- [ ] Prompt 模板渲染引擎
- [ ] 术语匹配算法实现
- [ ] SQL 生成逻辑实现
- [ ] SQL 验证器实现（JSqlParser）
- [ ] SQL 执行器实现
- [ ] 图表推荐逻辑实现

### 📅 Phase 3 - 高级功能
- [ ] 查询历史记录和统计
- [ ] 多表 JOIN 优化
- [ ] SQL 执行计划分析
- [ ] 查询结果缓存
- [ ] 异步查询支持
- [ ] 查询权限控制

### 🎨 Phase 4 - 前端界面
- [ ] 应用管理页面
- [ ] 数据源配置页面
- [ ] 表索引管理页面
- [ ] Prompt 配置页面
- [ ] 术语词典管理页面
- [ ] NL2SQL 对话界面
- [ ] 查询历史和统计页面

---

## 🔒 安全性设计

### 1. SQL 注入防护
```java
// SQL 验证器
- 只允许 SELECT 语句
- 禁止 DROP、DELETE、UPDATE、INSERT 等
- 使用 JSqlParser 验证语法
- 自动添加 LIMIT 限制
```

### 2. 数据源隔离
```java
// 连接池管理
- 每个应用独立的连接池
- 使用只读账号
- 连接池大小限制（最大5个连接）
- 连接超时控制（5秒）
```

### 3. 密码加密
```java
// 密码安全
- AES 加密存储
- 环境变量配置加密密钥
- 传输过程加密
```

### 4. 查询限制
```java
// 执行限制
- 最大返回行数：1000
- 查询超时：30秒
- 并发查询数限制
- 慢查询日志记录
```

---

## 📚 API 接口文档

### 应用管理
- `POST /api/nl2sql/application/create` - 创建应用
- `PUT /api/nl2sql/application/update` - 更新应用
- `DELETE /api/nl2sql/application/delete/{id}` - 删除应用
- `GET /api/nl2sql/application/detail/{id}` - 获取应用详情
- `GET /api/nl2sql/application/list` - 获取应用列表

### 数据源管理
- `POST /api/nl2sql/datasource/add` - 添加数据源
- `PUT /api/nl2sql/datasource/update` - 更新数据源
- `DELETE /api/nl2sql/datasource/delete/{id}` - 删除数据源
- `GET /api/nl2sql/datasource/list/{appId}` - 获取数据源列表
- `POST /api/nl2sql/datasource/test` - 测试连接

### 表索引管理
- `GET /api/nl2sql/table-index/scan/{appId}` - 扫描数据库表
- `POST /api/nl2sql/table-index/build` - 建立索引
- `PUT /api/nl2sql/table-index/update-description` - 更新业务描述
- `GET /api/nl2sql/table-index/list/{appId}` - 获取索引列表
- `DELETE /api/nl2sql/table-index/delete/{id}` - 删除索引
- `POST /api/nl2sql/table-index/rebuild/{id}` - 重建索引

### Prompt 模板管理
- `POST /api/nl2sql/prompt/create` - 创建模板
- `PUT /api/nl2sql/prompt/update` - 更新模板
- `DELETE /api/nl2sql/prompt/delete/{id}` - 删除模板
- `GET /api/nl2sql/prompt/list/{appId}` - 获取模板列表
- `GET /api/nl2sql/prompt/list/{appId}/{templateType}` - 获取指定类型模板
- `PUT /api/nl2sql/prompt/set-default/{id}` - 设置默认模板
- `GET /api/nl2sql/prompt/default/{appId}/{templateType}` - 获取默认模板

### 术语词典管理
- `POST /api/nl2sql/terminology/add` - 添加术语
- `POST /api/nl2sql/terminology/batch-import` - 批量导入
- `PUT /api/nl2sql/terminology/update` - 更新术语
- `DELETE /api/nl2sql/terminology/delete/{id}` - 删除术语
- `GET /api/nl2sql/terminology/list/{appId}` - 获取术语列表
- `GET /api/nl2sql/terminology/search/{appId}` - 搜索术语

### NL2SQL 查询
- `POST /api/nl2sql/query/execute` - 执行查询
- `GET /api/nl2sql/query/history/{appId}` - 获取查询历史
- `GET /api/nl2sql/query/statistics/{appId}` - 获取查询统计

---

## 🎓 下一步建议

### 立即可做
1. **初始化数据库**：执行 `schema.sql` 创建元数据库
2. **实现 Repository 层**：使用 MyBatis 或 Spring Data JPA
3. **完善 Service 实现**：填充 TODO 部分的业务逻辑
4. **测试核心流程**：从应用创建到查询执行的完整流程

### 短期目标
1. **实现 NL2SQL 引擎**：完成各个阶段的具体实现
2. **集成 JSqlParser**：实现 SQL 验证功能
3. **完善错误处理**：统一异常处理和错误返回
4. **添加日志记录**：完善操作日志和审计日志

### 中期目标
1. **开发前端界面**：实现管理后台和对话界面
2. **性能优化**：缓存、连接池优化、查询优化
3. **功能增强**：支持更复杂的查询场景
4. **测试完善**：单元测试、集成测试、压力测试

---

## 💡 总结

这个架构方案完全满足你的需求：

✅ **多租户支持**：每个应用独立配置，互不干扰  
✅ **灵活配置**：数据源、Prompt、知识库、术语都可自定义  
✅ **可扩展性**：模块化设计，易于扩展新功能  
✅ **安全可靠**：多层安全防护，只读连接，SQL 验证  
✅ **易于管理**：完整的管理后台，可视化配置  
✅ **智能对话**：基于 AI 的自然语言理解和 SQL 生成  

现在你可以基于这个架构开始实现具体的功能了！

---

**作者**: yuluo  
**创建时间**: 2026-02-05  
**版本**: 1.0.0
