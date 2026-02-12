# NL2SQL 应用管理前端页面

## 📋 功能概述

本模块为 NL2SQL 项目提供了完整的应用管理前端界面，包括：

1. **应用列表页面** - 管理所有 NL2SQL 应用
2. **应用管理后台** - 配置单个应用的详细设置
   - 数据源配置
   - 表索引管理
   - Prompt 模板配置
   - 专业术语管理

## 🚀 快速开始

### 访问入口

1. **左侧菜单底部** - 点击数据库图标进入应用列表
2. **直接访问** - `http://localhost:5173/#/nl2sql-apps`

### 使用流程

```
1. 新建应用
   ↓
2. 配置数据源
   ↓
3. 同步表结构 & 构建索引
   ↓
4. 配置 Prompt 模板
   ↓
5. 添加专业术语
   ↓
6. 开始使用 NL2SQL 对话
```

## 📁 文件结构

```
frontend/src/
├── api/
│   └── nl2sql.ts                          # NL2SQL API 接口定义
├── pages/
│   ├── NL2SQLApplicationListPage/         # 应用列表页面
│   │   ├── index.tsx
│   │   └── style.ts
│   └── NL2SQLAdminPage/                   # 应用管理后台
│       ├── index.tsx
│       ├── style.ts
│       └── components/
│           ├── DataSourceManage.tsx       # 数据源管理
│           ├── TableIndexManage.tsx       # 表索引管理
│           ├── PromptManage.tsx           # Prompt 配置
│           └── TerminologyManage.tsx      # 术语管理
└── App.tsx                                # 路由配置
```

## 🎯 页面功能详解

### 1. 应用列表页面 (`/nl2sql-apps`)

**功能：**
- ✅ 查看所有 NL2SQL 应用
- ✅ 新建应用
- ✅ 编辑应用信息
- ✅ 删除应用
- ✅ 启用/禁用应用
- ✅ 进入应用管理后台

**字段说明：**
- **应用名称**：应用的显示名称
- **应用编码**：唯一标识符，只能包含字母、数字、下划线和横线
- **描述**：应用的详细说明
- **状态**：启用/禁用

### 2. 数据源配置 (`/nl2sql-admin/:appId` - 数据源标签页)

**功能：**
- ✅ 添加数据源
- ✅ 编辑数据源配置
- ✅ 测试数据库连接
- ✅ 删除数据源

**支持的数据库类型：**
- MySQL
- PostgreSQL
- Oracle

**配置项：**
- 数据源名称
- 数据库类型
- 主机地址
- 端口
- 数据库名
- 用户名
- 密码
- 连接参数（JSON 格式）

### 3. 表索引管理 (`/nl2sql-admin/:appId` - 表索引标签页)

**功能：**
- ✅ 查看所有表索引
- ✅ 新建表索引
- ✅ 编辑表信息
- ✅ 同步表结构（从数据库）
- ✅ 构建向量索引
- ✅ 删除表索引

**配置项：**
- **表名**：数据库表名（可从数据库自动获取）
- **表注释**：表的中文说明
- **业务描述**：详细的业务含义描述，帮助 AI 理解
- **表结构 JSON**：字段结构信息
- **向量索引状态**：是否已构建向量索引

**操作说明：**
- **同步**：从数据库同步最新的表结构
- **构建索引**：为表构建向量索引，用于智能表选择

### 4. Prompt 配置 (`/nl2sql-admin/:appId` - Prompt 标签页)

**功能：**
- ✅ 配置不同阶段的 Prompt 模板
- ✅ 使用变量占位符
- ✅ 实时编辑和保存

**Prompt 类型：**

| 类型 | 说明 | 用途 |
|------|------|------|
| **意图理解** | INTENT | 理解用户的查询意图，判断是否需要查询数据库 |
| **表选择** | TABLE_SELECT | 根据用户问题选择相关的数据库表 |
| **SQL生成** | SQL_GENERATE | 根据用户问题和表结构生成SQL查询语句 |
| **图表推荐** | CHART_RECOMMEND | 根据查询结果推荐合适的图表类型 |

**变量占位符：**
- `{user_question}` - 用户的原始问题
- `{table_schema}` - 相关表的结构信息
- `{terminology}` - 专业术语词典
- `{history}` - 历史对话上下文

**示例 Prompt：**
```
你是一个专业的SQL生成助手。

用户问题：{user_question}

相关表结构：
{table_schema}

专业术语：
{terminology}

请根据以上信息生成准确的SQL查询语句。
```

### 5. 术语管理 (`/nl2sql-admin/:appId` - 术语标签页)

**功能：**
- ✅ 添加专业术语
- ✅ 编辑术语映射
- ✅ 批量导入术语（JSON）
- ✅ 导出术语（JSON）
- ✅ 删除术语

**配置项：**
- **术语**：用户可能使用的说法（如：销售额、营业额）
- **标准术语**：数据库中的标准字段名（如：sales_amount）
- **术语说明**：详细说明
- **关联表名**：相关的表（逗号分隔）
- **关联字段**：相关的字段（逗号分隔）

**导入格式示例：**
```json
[
  {
    "term": "销售额",
    "standardTerm": "sales_amount",
    "description": "商品销售的总金额",
    "relatedTables": "orders,sales_records",
    "relatedFields": "amount,total_price"
  },
  {
    "term": "客户",
    "standardTerm": "customer",
    "description": "购买商品的用户",
    "relatedTables": "customers,orders",
    "relatedFields": "customer_id,customer_name"
  }
]
```

## 🔌 API 接口

所有 API 接口定义在 `src/api/nl2sql.ts` 中，包括：

### 应用管理
- `GET /api/nl2sql/application/list` - 获取应用列表
- `GET /api/nl2sql/application/detail/:id` - 获取应用详情
- `POST /api/nl2sql/application/create` - 创建应用
- `PUT /api/nl2sql/application/update` - 更新应用
- `DELETE /api/nl2sql/application/delete/:id` - 删除应用
- `PUT /api/nl2sql/application/status/:id/:status` - 更新应用状态

### 数据源管理
- `GET /api/nl2sql/datasource/list/:appId` - 获取数据源列表
- `POST /api/nl2sql/datasource/create` - 创建数据源
- `PUT /api/nl2sql/datasource/update` - 更新数据源
- `DELETE /api/nl2sql/datasource/delete/:id` - 删除数据源
- `POST /api/nl2sql/datasource/test` - 测试连接
- `GET /api/nl2sql/datasource/tables/:appId` - 获取数据库表列表

### 表索引管理
- `GET /api/nl2sql/table-index/list/:appId` - 获取表索引列表
- `POST /api/nl2sql/table-index/create` - 创建表索引
- `PUT /api/nl2sql/table-index/update` - 更新表索引
- `DELETE /api/nl2sql/table-index/delete/:id` - 删除表索引
- `POST /api/nl2sql/table-index/sync/:appId/:tableName` - 同步表结构
- `POST /api/nl2sql/table-index/build-vector/:id` - 构建向量索引

### Prompt 模板管理
- `GET /api/nl2sql/prompt/list/:appId` - 获取 Prompt 列表
- `GET /api/nl2sql/prompt/get/:appId/:type` - 根据类型获取 Prompt
- `POST /api/nl2sql/prompt/create` - 创建 Prompt
- `PUT /api/nl2sql/prompt/update` - 更新 Prompt
- `DELETE /api/nl2sql/prompt/delete/:id` - 删除 Prompt

### 术语管理
- `GET /api/nl2sql/terminology/list/:appId` - 获取术语列表
- `POST /api/nl2sql/terminology/create` - 创建术语
- `PUT /api/nl2sql/terminology/update` - 更新术语
- `DELETE /api/nl2sql/terminology/delete/:id` - 删除术语
- `POST /api/nl2sql/terminology/batch-import/:appId` - 批量导入术语

## 🎨 UI 组件

使用 Ant Design 5.x 组件库：
- `Table` - 数据表格
- `Form` - 表单
- `Modal` - 对话框
- `Card` - 卡片
- `Tabs` - 标签页
- `Button` - 按钮
- `Tag` - 标签
- `Space` - 间距
- `Tooltip` - 提示

## 🔧 开发说明

### 添加新功能

1. **添加 API 接口**：在 `src/api/nl2sql.ts` 中定义
2. **创建组件**：在 `src/pages/NL2SQLAdminPage/components/` 中创建
3. **更新路由**：在 `src/App.tsx` 中添加路由
4. **更新菜单**：在 `src/pages/components/FunctionMenu/` 中添加菜单项

### 样式定制

使用 `antd-style` 进行样式定制：

```typescript
import { createStyles } from "antd-style";

export const useStyle = createStyles(({ token, css }) => ({
  container: css`
    padding: 24px;
    background: ${token.colorBgLayout};
  `,
}));
```

### 状态管理

使用 React Hooks 进行本地状态管理：
- `useState` - 组件状态
- `useEffect` - 副作用
- `useNavigate` - 路由导航

## 📝 注意事项

1. **数据源密码**：编辑数据源时，密码字段留空表示不修改
2. **应用编码**：创建后不可修改，请谨慎填写
3. **向量索引**：构建向量索引需要一定时间，请耐心等待
4. **术语导入**：导入的 JSON 文件必须符合格式要求
5. **Prompt 变量**：使用 `{变量名}` 格式，确保变量名正确

## 🐛 常见问题

**Q: 测试连接失败？**
A: 检查数据库地址、端口、用户名、密码是否正确，确保数据库服务正常运行。

**Q: 同步表结构失败？**
A: 确保已正确配置数据源，并且数据源状态为启用。

**Q: 向量索引构建失败？**
A: 检查表结构是否完整，确保后端向量化服务正常运行。

**Q: 术语导入失败？**
A: 检查 JSON 文件格式是否正确，确保所有必填字段都已填写。

## 🚀 后续优化

- [ ] 添加应用克隆功能
- [ ] 支持表字段级别的注释编辑
- [ ] Prompt 模板版本管理
- [ ] 术语智能推荐
- [ ] 数据源连接池配置
- [ ] 表索引批量操作
- [ ] 导出配置为 YAML/JSON
- [ ] 应用配置导入导出

## 📞 技术支持

如有问题，请联系开发团队或提交 Issue。
