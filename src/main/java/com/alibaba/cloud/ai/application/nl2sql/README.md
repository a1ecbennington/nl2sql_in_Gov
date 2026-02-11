# NL2SQL 多租户应用架构设计

## 📋 概述

本模块实现了一个完整的 **NL2SQL 多租户 SaaS 应用**，支持：
- 多应用实例管理
- 独立数据源配置
- 可视化管理后台
- 灵活的 Prompt 配置
- 知识库和术语词典
- 自然语言转 SQL 对话

## 🏗️ 架构设计

### 核心模块

```
nl2sql/
├── controller/          # REST API 控制器
│   ├── ApplicationManageController.java      # 应用管理
│   ├── DataSourceManageController.java       # 数据源管理
│   ├── TableIndexManageController.java       # 表索引管理
│   ├── PromptManageController.java           # Prompt模板管理
│   ├── TerminologyManageController.java      # 术语词典管理
│   └── NL2SQLQueryController.java            # NL2SQL查询
│
├── service/             # 业务逻辑服务
│   ├── ApplicationManageService.java
│   ├── DataSourceManageService.java
│   ├── TableIndexManageService.java
│   ├── PromptManageService.java
│   └── TerminologyManageService.java
│
├── engine/              # NL2SQL核心引擎
│   └── NL2SQLEngine.java                     # 查询执行引擎
│
├── entity/              # 实体类
│   ├── NL2SQLApplication.java                # 应用实体
│   ├── DataSourceConfig.java                 # 数据源配置
│   ├── TableIndexConfig.java                 # 表索引配置
│   ├── PromptTemplateConfig.java             # Prompt模板
│   └── Terminology.java                      # 术语词典
│
├── repository/          # 数据访问层（待实现）
├── config/              # 配置类（待实现）
└── tools/               # 工具类（待实现）
```

## 🔄 NL2SQL 执行流程

```mermaid
sequenceDiagram
    participant User as 用户
    participant API as NL2SQLQueryController
    participant Engine as NL2SQLEngine
    participant Prompt as PromptManageService
    participant Term as TerminologyManageService
    participant Index as TableIndexManageService
    participant Vector as VectorStore
    participant LLM as ChatClient
    participant DS as DataSourceManageService
    participant DB as 用户数据库

    User->>API: 发送查询请求
    API->>Engine: executeQuery()
    
    Engine->>Term: 匹配术语
    Term-->>Engine: 返回匹配的术语
    
    Engine->>Prompt: 获取意图识别Prompt
    Prompt-->>Engine: 返回Prompt模板
    Engine->>LLM: 识别意图
    LLM-->>Engine: 返回意图结果
    
    Engine->>Vector: 检索相关表
    Vector-->>Engine: 返回候选表
    Engine->>LLM: 选择表（Function Calling）
    LLM-->>Engine: 返回选中的表
    
    Engine->>Index: 获取表Schema
    Index-->>Engine: 返回表结构
    
    Engine->>Prompt: 获取SQL生成Prompt
    Prompt-->>Engine: 返回Prompt模板
    Engine->>LLM: 生成SQL
    LLM-->>Engine: 返回SQL
    
    Engine->>Engine: 验证SQL安全性
    
    Engine->>DS: 获取数据源连接
    DS-->>Engine: 返回DataSource
    Engine->>DB: 执行SQL
    DB-->>Engine: 返回查询结果
    
    Engine->>LLM: 推荐图表类型
    LLM-->>Engine: 返回图表配置
    
    Engine-->>API: 返回完整结果
    API-->>User: 返回结果和图表
```

## 📊 数据库设计

### 核心表结构

#### 1. nl2sql_application（应用表）
```sql
CREATE TABLE nl2sql_application (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    app_name VARCHAR(100) NOT NULL,
    app_code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    status TINYINT DEFAULT 1,
    created_by VARCHAR(50),
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### 2. nl2sql_datasource（数据源配置表）
```sql
CREATE TABLE nl2sql_datasource (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    app_id BIGINT NOT NULL,
    ds_name VARCHAR(100) NOT NULL,
    ds_type VARCHAR(20) NOT NULL,
    host VARCHAR(100) NOT NULL,
    port INT NOT NULL,
    database_name VARCHAR(100) NOT NULL,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    connection_params TEXT,
    status TINYINT DEFAULT 1,
    FOREIGN KEY (app_id) REFERENCES nl2sql_application(id) ON DELETE CASCADE
);
```

#### 3. nl2sql_table_index（表索引配置表）
```sql
CREATE TABLE nl2sql_table_index (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    app_id BIGINT NOT NULL,
    table_name VARCHAR(100) NOT NULL,
    table_comment VARCHAR(500),
    business_description TEXT,
    schema_json TEXT NOT NULL,
    vector_indexed TINYINT DEFAULT 0,
    vector_id VARCHAR(100),
    index_time DATETIME,
    UNIQUE KEY uk_app_table (app_id, table_name)
);
```

#### 4. nl2sql_prompt_template（Prompt模板配置表）
```sql
CREATE TABLE nl2sql_prompt_template (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    app_id BIGINT NOT NULL,
    template_type VARCHAR(50) NOT NULL,  -- INTENT/TABLE_SELECT/SQL_GENERATE/CHART_RECOMMEND
    template_name VARCHAR(100) NOT NULL,
    template_content TEXT NOT NULL,
    variables JSON,
    is_default TINYINT DEFAULT 0,
    UNIQUE KEY uk_app_type_name (app_id, template_type, template_name)
);
```

#### 5. nl2sql_terminology（专业术语词典表）
```sql
CREATE TABLE nl2sql_terminology (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    app_id BIGINT NOT NULL,
    term VARCHAR(100) NOT NULL,
    standard_term VARCHAR(100) NOT NULL,
    description TEXT,
    related_tables VARCHAR(500),
    related_fields VARCHAR(500),
    UNIQUE KEY uk_app_term (app_id, term)
);
```

#### 6. nl2sql_query_history（查询历史表）
```sql
CREATE TABLE nl2sql_query_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    app_id BIGINT NOT NULL,
    user_id VARCHAR(50),
    query_text TEXT NOT NULL,
    selected_tables VARCHAR(500),
    generated_sql TEXT,
    execution_status VARCHAR(20),
    result_rows INT,
    execution_time INT,
    error_message TEXT,
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🎯 使用流程

### 1. 创建应用

```bash
POST /api/nl2sql/application/create
{
  "appName": "销售数据分析",
  "appCode": "sales_analysis",
  "description": "销售数据的自然语言查询应用"
}
```

### 2. 配置数据源

```bash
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
```

### 3. 扫描并建立表索引

```bash
# 扫描数据库表
GET /api/nl2sql/table-index/scan/1

# 为选中的表建立索引
POST /api/nl2sql/table-index/build
{
  "appId": 1,
  "tableNames": ["orders", "products", "customers"]
}
```

### 4. 配置 Prompt 模板

```bash
POST /api/nl2sql/prompt/create
{
  "appId": 1,
  "templateType": "SQL_GENERATE",
  "templateName": "默认SQL生成模板",
  "templateContent": "你是一个SQL专家...",
  "isDefault": 1
}
```

### 5. 配置专业术语

```bash
POST /api/nl2sql/terminology/add
{
  "appId": 1,
  "term": "销售额",
  "standardTerm": "total_amount",
  "description": "订单总金额",
  "relatedTables": "orders",
  "relatedFields": "amount"
}
```

### 6. 开始对话查询

```bash
POST /api/nl2sql/query/execute
{
  "appId": 1,
  "userId": "user123",
  "query": "查询最近7天的销售额"
}
```

## 🔧 配置说明

### application-dev.yml 配置

```yaml
nl2sql:
  enabled: true
  
  # 元数据库配置
  metadata:
    datasource:
      url: jdbc:mysql://localhost:3306/nl2sql_meta
      username: root
      password: ${DB_PASSWORD}
  
  # 向量数据库配置（复用现有配置）
  vector-store:
    enabled: true
  
  # 安全配置
  security:
    max-rows: 1000
    query-timeout: 30
    password-encryption-key: ${ENCRYPTION_KEY}
  
  # 默认Prompt模板路径
  default-prompts:
    intent: classpath:/prompts/nl2sql/intent.txt
    table-select: classpath:/prompts/nl2sql/table-select.txt
    sql-generate: classpath:/prompts/nl2sql/sql-generate.txt
    chart-recommend: classpath:/prompts/nl2sql/chart-recommend.txt
```

## 📝 待实现功能

### Phase 1 - 基础功能（当前）
- [x] 实体类定义
- [x] Controller 接口定义
- [x] Service 骨架
- [x] NL2SQL 引擎框架
- [ ] Repository 数据访问层
- [ ] 数据库初始化脚本

### Phase 2 - 核心功能
- [ ] 数据源动态连接池管理
- [ ] 表 Schema 自动提取
- [ ] 向量化索引建立
- [ ] Prompt 模板渲染
- [ ] 术语匹配和替换
- [ ] SQL 生成和验证
- [ ] SQL 执行和结果解析

### Phase 3 - 高级功能
- [ ] 图表自动推荐
- [ ] 查询历史记录
- [ ] 查询统计分析
- [ ] 多表 JOIN 优化
- [ ] SQL 执行计划分析
- [ ] 查询结果缓存

### Phase 4 - 前端界面
- [ ] 应用管理页面
- [ ] 数据源配置页面
- [ ] 表索引管理页面
- [ ] Prompt 配置页面
- [ ] 术语词典管理页面
- [ ] NL2SQL 对话界面

## 🔒 安全性考虑

1. **SQL 注入防护**
   - 只允许 SELECT 查询
   - 禁止 DROP、DELETE、UPDATE 等危险操作
   - 使用 JSqlParser 验证 SQL 语法

2. **数据源隔离**
   - 每个应用独立的数据源连接
   - 使用只读账号连接
   - 连接池大小限制

3. **密码加密**
   - 数据源密码加密存储
   - 使用 AES 加密算法

4. **查询限制**
   - 最大返回行数限制（1000行）
   - 查询超时限制（30秒）
   - 并发查询数限制

## 📚 参考资料

- [Spring AI 文档](https://docs.spring.io/spring-ai/reference/)
- [阿里云百炼文档](https://help.aliyun.com/zh/model-studio/)
- [JSqlParser](https://github.com/JSQLParser/JSqlParser)
- [HikariCP](https://github.com/brettwooldridge/HikariCP)

## 👥 贡献者

- liuhongxing - 架构设计和初始实现

## 📄 License

Apache License 2.0
