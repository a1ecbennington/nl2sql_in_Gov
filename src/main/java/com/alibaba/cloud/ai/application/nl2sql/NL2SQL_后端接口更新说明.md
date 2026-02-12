# NL2SQL 后端接口更新说明

## 📅 更新时间
2026-02-12

## 🎯 更新目标
根据前端新建应用的需求，修改后端接口，实现：
1. 根据数据库连接信息创建应用
2. 自动生成 appCode 作为应用唯一标识
3. 创建应用时自动创建数据源
4. 完善应用列表查询接口

---

## ✅ 完成的功能

### 1️⃣ 创建请求DTO类
**文件：** `CreateApplicationRequest.java`

```java
public class CreateApplicationRequest {
    private String appName;        // 应用名称
    private String description;    // 应用描述
    private String dsType;         // 数据库类型：MySQL/PostgreSQL/Oracle
    private String host;           // 主机地址
    private Integer port;          // 端口
    private String databaseName;   // 数据库名
    private String username;       // 用户名
    private String password;       // 密码
}
```

### 2️⃣ 完善应用管理服务
**文件：** `ApplicationManageService.java`

#### 新增方法：

##### `createApplicationWithDataSource(CreateApplicationRequest request)`
- ✅ 自动生成 appCode（格式：`app_yyyyMMddHHmmss_随机6位`）
- ✅ 创建应用记录
- ✅ 自动创建数据源配置
- ✅ 使用事务保证一致性

##### `generateAppCode()`
- ✅ 生成唯一的应用编码
- ✅ 格式：`app_20260212115714_abc123`

#### 完善方法：

##### `createApplication(NL2SQLApplication application)`
- ✅ 如果没有 appCode，自动生成
- ✅ 验证 appCode 唯一性
- ✅ 设置默认值

##### `updateApplication(NL2SQLApplication application)`
- ✅ 参数校验
- ✅ 不允许修改 appCode
- ✅ 更新应用信息

##### `deleteApplication(Long id)`
- ✅ 删除应用
- ✅ 级联删除关联的数据源
- ✅ 使用事务保证一致性

##### `getApplicationById(Long id)`
- ✅ 根据ID查询应用
- ✅ 异常处理

##### `listApplications()`
- ✅ 查询所有应用
- ✅ 按创建时间倒序排列

##### `updateStatus(Long id, Integer status)`
- ✅ 更新应用状态（启用/禁用）

### 3️⃣ 完善应用管理控制器
**文件：** `ApplicationManageController.java`

#### 修改接口：

##### `POST /api/nl2sql/application/create`
**请求参数：**
```json
{
  "appName": "销售数据分析",
  "description": "用于分析销售数据",
  "dsType": "MySQL",
  "host": "192.168.1.100",
  "port": 3306,
  "databaseName": "sales_db",
  "username": "root",
  "password": "StrongPwd_123!"
}
```

**响应数据：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 123,
    "appName": "销售数据分析",
    "appCode": "app_20260212115714_abc123",
    "description": "用于分析销售数据",
    "status": 1,
    "createdBy": "system",
    "createdTime": "2026-02-12T11:57:14",
    "updatedTime": "2026-02-12T11:57:14"
  }
}
```

**功能：**
- ✅ 参数校验（必填字段）
- ✅ 自动生成 appCode
- ✅ 创建应用和数据源
- ✅ 异常处理

##### `GET /api/nl2sql/application/list`
**响应数据：**
```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": 123,
      "appName": "销售数据分析",
      "appCode": "app_20260212115714_abc123",
      "description": "用于分析销售数据",
      "status": 1,
      "createdBy": "system",
      "createdTime": "2026-02-12T11:57:14",
      "updatedTime": "2026-02-12T11:57:14"
    }
  ]
}
```

**功能：**
- ✅ 查询所有应用
- ✅ 按创建时间倒序排列
- ✅ 异常处理

##### 其他接口完善：
- ✅ `PUT /api/nl2sql/application/update` - 更新应用
- ✅ `DELETE /api/nl2sql/application/delete/{id}` - 删除应用
- ✅ `GET /api/nl2sql/application/detail/{id}` - 获取应用详情
- ✅ `PUT /api/nl2sql/application/status/{id}/{status}` - 更新应用状态

---

## 📁 修改的文件

```
src/main/java/com/alibaba/cloud/ai/application/nl2sql/
├── entity/
│   └── CreateApplicationRequest.java          # ✅ 新建
├── service/
│   └── ApplicationManageService.java          # ✅ 完善
└── controller/
    └── ApplicationManageController.java       # ✅ 完善
```

**总计：1 个新建文件 + 2 个修改文件**

---

## 🔄 核心流程

### 创建应用流程

```
前端提交表单
  ↓
POST /api/nl2sql/application/create
  ↓
参数校验
  ↓
生成 appCode (app_20260212115714_abc123)
  ↓
创建应用记录
  ↓
创建数据源配置
  ↓
返回应用信息（包含 appCode）
  ↓
前端跳转到后台管理页面
```

### appCode 生成规则

```java
格式：app_yyyyMMddHHmmss_随机6位

示例：
- app_20260212115714_abc123
- app_20260212120530_xyz789

组成：
- 前缀：app_
- 时间戳：20260212115714 (年月日时分秒)
- 分隔符：_
- 随机字符：abc123 (6位小写字母+数字)
```

---

## 🎯 核心改进

1. ✅ **自动生成 appCode** - 避免用户输入错误
2. ✅ **一键创建** - 应用和数据源同时创建
3. ✅ **事务保证** - 创建失败自动回滚
4. ✅ **参数校验** - 必填字段验证
5. ✅ **异常处理** - 友好的错误提示
6. ✅ **级联删除** - 删除应用时清理关联数据

---

## 📝 数据库表结构

### nl2sql_application 表

```sql
CREATE TABLE `nl2sql_application` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '应用ID',
  `app_name` VARCHAR(100) NOT NULL COMMENT '应用名称',
  `app_code` VARCHAR(100) NOT NULL UNIQUE COMMENT '应用编码（唯一标识）',
  `description` VARCHAR(500) COMMENT '应用描述',
  `status` TINYINT DEFAULT 1 COMMENT '状态：0-禁用 1-启用',
  `created_by` VARCHAR(50) COMMENT '创建人',
  `created_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_app_code` (`app_code`),
  KEY `idx_status` (`status`),
  KEY `idx_created_time` (`created_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='NL2SQL应用表';
```

### nl2sql_datasource 表

```sql
CREATE TABLE `nl2sql_datasource` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '数据源ID',
  `app_id` BIGINT NOT NULL COMMENT '应用ID',
  `ds_name` VARCHAR(100) NOT NULL COMMENT '数据源名称',
  `ds_type` VARCHAR(20) NOT NULL COMMENT '数据库类型：MySQL/PostgreSQL/Oracle',
  `host` VARCHAR(100) NOT NULL COMMENT '主机地址',
  `port` INT NOT NULL COMMENT '端口',
  `database_name` VARCHAR(100) NOT NULL COMMENT '数据库名',
  `username` VARCHAR(100) NOT NULL COMMENT '用户名',
  `password` VARCHAR(200) NOT NULL COMMENT '密码（加密存储）',
  `connection_params` TEXT COMMENT '额外连接参数JSON',
  `status` TINYINT DEFAULT 1 COMMENT '状态：0-禁用 1-启用',
  `created_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_app_id` (`app_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='NL2SQL数据源配置表';
```

---

## 🧪 测试示例

### 1. 创建应用

```bash
curl -X POST http://localhost:8080/api/nl2sql/application/create \
  -H "Content-Type: application/json" \
  -d '{
    "appName": "销售数据分析",
    "description": "用于分析销售数据",
    "dsType": "MySQL",
    "host": "192.168.1.100",
    "port": 3306,
    "databaseName": "sales_db",
    "username": "root",
    "password": "StrongPwd_123!"
  }'
```

### 2. 获取应用列表

```bash
curl http://localhost:8080/api/nl2sql/application/list
```

### 3. 获取应用详情

```bash
curl http://localhost:8080/api/nl2sql/application/detail/123
```

### 4. 更新应用

```bash
curl -X PUT http://localhost:8080/api/nl2sql/application/update \
  -H "Content-Type: application/json" \
  -d '{
    "id": 123,
    "appName": "销售数据分析（更新）",
    "description": "更新后的描述",
    "status": 1
  }'
```

### 5. 更新应用状态

```bash
# 禁用应用
curl -X PUT http://localhost:8080/api/nl2sql/application/status/123/0

# 启用应用
curl -X PUT http://localhost:8080/api/nl2sql/application/status/123/1
```

### 6. 删除应用

```bash
curl -X DELETE http://localhost:8080/api/nl2sql/application/delete/123
```

---

## ⚠️ 注意事项

### 1. 数据库表需要创建
确保数据库中已创建 `nl2sql_application` 和 `nl2sql_datasource` 表。

### 2. MyBatis-Plus 配置
确保 MyBatis-Plus 已正确配置，包括：
- 自动填充配置（`MyBatisMetaObjectHandler`）
- 分页插件配置（`MyBatisPlusConfig`）

### 3. 密码加密
当前密码是明文存储，生产环境需要实现加密：
```java
private String encryptPassword(String password) {
    // TODO: 使用 AES 等加密算法
    return password;
}
```

### 4. 事务配置
确保 Spring 事务管理器已配置：
```java
@EnableTransactionManagement
```

### 5. 异常处理
建议添加全局异常处理器：
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(Exception.class)
    public Result<Void> handleException(Exception e) {
        log.error("系统异常", e);
        return Result.error("系统异常: " + e.getMessage());
    }
}
```

---

## 🚀 后续优化建议

1. ✅ **密码加密** - 使用 AES 加密存储密码
2. ✅ **连接池管理** - 优化数据源连接池配置
3. ✅ **缓存优化** - 应用列表添加缓存
4. ✅ **权限控制** - 添加用户权限验证
5. ✅ **审计日志** - 记录操作日志
6. ✅ **数据校验** - 添加更详细的参数校验
7. ✅ **单元测试** - 编写单元测试用例

---

## 📚 相关文档

- [MyBatis-Plus 官方文档](https://baomidou.com/)
- [Spring Boot 事务管理](https://docs.spring.io/spring-boot/docs/current/reference/html/data.html#data.sql.jpa-and-spring-data)
- [HikariCP 连接池配置](https://github.com/brettwooldridge/HikariCP)

---

## 🎉 总结

本次更新完成了以下核心功能：

1. ✅ 根据数据库连接信息创建应用
2. ✅ 自动生成唯一的 appCode
3. ✅ 创建应用时自动创建数据源
4. ✅ 完善应用列表查询接口
5. ✅ 添加参数校验和异常处理
6. ✅ 使用事务保证数据一致性

**前后端接口已完全对接，可以开始测试！** 🚀
