-- NL2SQL 元数据库初始化脚本
-- 数据库版本: 1.0.0
-- 创建时间: 2026-02-05

-- ============================================
-- 0. 创建数据库
-- ============================================
-- NL2SQL元数据库
CREATE DATABASE IF NOT EXISTS nl2sql_meta 
    DEFAULT CHARACTER SET utf8mb4 
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE nl2sql_meta;

-- ============================================
-- 1. 应用表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_application (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '应用ID',
    app_name VARCHAR(100) NOT NULL COMMENT '应用名称',
    app_code VARCHAR(50) UNIQUE NOT NULL COMMENT '应用编码',
    description TEXT COMMENT '应用描述',
    status TINYINT DEFAULT 1 COMMENT '状态：0-禁用 1-启用',
    created_by VARCHAR(50) COMMENT '创建人',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_app_code (app_code),
    INDEX idx_status (status),
    INDEX idx_created_time (created_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='NL2SQL应用表';

-- ============================================
-- 2. 数据源配置表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_datasource (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '数据源ID',
    app_id BIGINT NOT NULL COMMENT '应用ID',
    ds_name VARCHAR(100) NOT NULL COMMENT '数据源名称',
    ds_type VARCHAR(20) NOT NULL COMMENT '数据库类型：MySQL/PostgreSQL/Oracle',
    host VARCHAR(100) NOT NULL COMMENT '主机地址',
    port INT NOT NULL COMMENT '端口',
    database_name VARCHAR(100) NOT NULL COMMENT '数据库名',
    username VARCHAR(100) NOT NULL COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码（加密存储）',
    connection_params TEXT COMMENT '额外连接参数JSON',
    status TINYINT DEFAULT 1 COMMENT '状态：0-禁用 1-启用',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (app_id) REFERENCES nl2sql_application(id) ON DELETE CASCADE,
    INDEX idx_app_id (app_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='数据源配置表';

-- ============================================
-- 3. 表索引配置表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_table_index (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '索引ID',
    app_id BIGINT NOT NULL COMMENT '应用ID',
    table_name VARCHAR(100) NOT NULL COMMENT '表名',
    table_comment VARCHAR(500) COMMENT '表注释',
    business_description TEXT COMMENT '业务描述',
    schema_json TEXT NOT NULL COMMENT '表结构JSON',
    vector_indexed TINYINT DEFAULT 0 COMMENT '是否已向量化：0-否 1-是',
    vector_id VARCHAR(100) COMMENT '向量存储ID',
    index_time DATETIME COMMENT '索引时间',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    UNIQUE KEY uk_app_table (app_id, table_name),
    INDEX idx_app_id (app_id),
    INDEX idx_vector_indexed (vector_indexed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='表索引配置表';

-- ============================================
-- 4. Prompt模板配置表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_prompt_template (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '模板ID',
    app_id BIGINT NOT NULL COMMENT '应用ID',
    template_type VARCHAR(50) NOT NULL COMMENT '模板类型：INTENT/TABLE_SELECT/SQL_GENERATE/CHART_RECOMMEND',
    template_name VARCHAR(100) NOT NULL COMMENT '模板名称',
    template_content TEXT NOT NULL COMMENT 'Prompt模板内容',
    variables JSON COMMENT '模板变量定义',
    is_default TINYINT DEFAULT 0 COMMENT '是否默认模板：0-否 1-是',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    UNIQUE KEY uk_app_type_name (app_id, template_type, template_name),
    INDEX idx_app_type (app_id, template_type),
    INDEX idx_is_default (is_default)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Prompt模板配置表';

-- ============================================
-- 5. 知识库配置表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_knowledge_config (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '知识ID',
    app_id BIGINT NOT NULL COMMENT '应用ID',
    knowledge_type VARCHAR(50) NOT NULL COMMENT '知识类型：BUSINESS_TERM/FIELD_MAPPING/QUERY_EXAMPLE',
    knowledge_name VARCHAR(100) NOT NULL COMMENT '知识名称',
    knowledge_content TEXT NOT NULL COMMENT '知识内容',
    vector_indexed TINYINT DEFAULT 0 COMMENT '是否已向量化：0-否 1-是',
    vector_id VARCHAR(100) COMMENT '向量存储ID',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_app_type (app_id, knowledge_type),
    INDEX idx_vector_indexed (vector_indexed)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='知识库配置表';

-- ============================================
-- 6. 专业术语词典表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_terminology (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '术语ID',
    app_id BIGINT NOT NULL COMMENT '应用ID',
    term VARCHAR(100) NOT NULL COMMENT '术语（用户可能使用的说法）',
    standard_term VARCHAR(100) NOT NULL COMMENT '标准术语（数据库中的标准字段名或表名）',
    description TEXT COMMENT '术语说明',
    related_tables VARCHAR(500) COMMENT '关联表名，逗号分隔',
    related_fields VARCHAR(500) COMMENT '关联字段，逗号分隔',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    UNIQUE KEY uk_app_term (app_id, term),
    INDEX idx_app_id (app_id),
    INDEX idx_standard_term (standard_term)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='专业术语词典表';

-- ============================================
-- 7. 查询历史表
-- ============================================
CREATE TABLE IF NOT EXISTS nl2sql_query_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '历史ID',
    app_id BIGINT NOT NULL COMMENT '应用ID',
    user_id VARCHAR(50) COMMENT '用户ID',
    query_text TEXT NOT NULL COMMENT '用户查询',
    selected_tables VARCHAR(500) COMMENT '选中的表',
    generated_sql TEXT COMMENT '生成的SQL',
    execution_status VARCHAR(20) COMMENT '执行状态：SUCCESS/FAILED/REJECTED',
    result_rows INT COMMENT '结果行数',
    execution_time INT COMMENT '执行耗时(ms)',
    error_message TEXT COMMENT '错误信息',
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_app_user (app_id, user_id),
    INDEX idx_app_status (app_id, execution_status),
    INDEX idx_created_time (created_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='查询历史表';

-- ============================================
-- 8. 插入默认Prompt模板
-- ============================================

-- 意图识别模板
INSERT INTO nl2sql_prompt_template (app_id, template_type, template_name, template_content, is_default) VALUES
(0, 'INTENT', '默认意图识别模板', 
'你是一个专业的数据分析助手，需要理解用户的查询意图。

用户查询：{query}

可用的专业术语：
{terminologies}

请分析用户的查询意图，识别：
1. 查询类型（统计、查询、分析等）
2. 时间范围
3. 关键指标
4. 筛选条件

返回JSON格式：
{
  "intentType": "查询类型",
  "timeRange": "时间范围",
  "metrics": ["指标1", "指标2"],
  "filters": {"字段": "条件"}
}', 1);

-- 表选择模板
INSERT INTO nl2sql_prompt_template (app_id, template_type, template_name, template_content, is_default) VALUES
(0, 'TABLE_SELECT', '默认表选择模板',
'你是一个数据库专家，需要根据用户查询选择合适的数据表。

用户查询：{query}
用户意图：{intent}

可用的表：
{tables}

请选择最相关的表（可以多选），返回JSON格式：
{
  "selectedTables": ["table1", "table2"],
  "reason": "选择理由"
}', 1);

-- SQL生成模板
INSERT INTO nl2sql_prompt_template (app_id, template_type, template_name, template_content, is_default) VALUES
(0, 'SQL_GENERATE', '默认SQL生成模板',
'你是一个SQL专家，需要根据用户查询生成标准SQL。

用户查询：{query}
用户意图：{intent}

可用表结构：
{schemas}

要求：
1. 只生成SELECT语句
2. 使用标准SQL语法
3. 添加必要的WHERE、JOIN、GROUP BY等子句
4. 限制返回结果不超过1000条
5. 使用表的中文注释理解业务含义

返回JSON格式：
{
  "sql": "生成的SQL语句",
  "explanation": "SQL说明"
}', 1);

-- 图表推荐模板
INSERT INTO nl2sql_prompt_template (app_id, template_type, template_name, template_content, is_default) VALUES
(0, 'CHART_RECOMMEND', '默认图表推荐模板',
'你是一个数据可视化专家，需要推荐最合适的图表类型。

用户查询：{query}
数据列：{columns}
数据行数：{rowCount}
数据示例：{sampleData}

可选图表类型：
- table: 表格（适合详细数据）
- line: 折线图（适合趋势分析）
- bar: 柱状图（适合对比分析）
- pie: 饼图（适合占比分析）
- scatter: 散点图（适合相关性分析）
- area: 面积图（适合累积趋势）

返回JSON格式：
{
  "chartType": "图表类型",
  "xAxis": "X轴字段",
  "yAxis": "Y轴字段",
  "reason": "推荐理由"
}', 1);

-- ============================================
-- 9. 插入示例数据（可选）
-- ============================================

-- 示例应用
INSERT INTO nl2sql_application (app_name, app_code, description, created_by) VALUES
('示例销售分析应用', 'demo_sales', '这是一个演示用的销售数据分析应用', 'admin');

-- 示例术语
INSERT INTO nl2sql_terminology (app_id, term, standard_term, description, related_tables, related_fields) VALUES
(1, '销售额', 'total_amount', '订单总金额', 'orders', 'amount'),
(1, '订单量', 'order_count', '订单数量', 'orders', 'id'),
(1, '客户', 'customer', '购买客户', 'customers', 'customer_name');

-- ============================================
-- 完成
-- ============================================
