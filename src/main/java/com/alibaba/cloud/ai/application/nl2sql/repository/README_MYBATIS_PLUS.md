# MyBatis-Plus 使用说明

本项目使用 **MyBatis-Plus** 作为持久层框架，无需编写 XML 配置文件即可完成大部分数据库操作。

## 1. 为什么使用 MyBatis-Plus？

### 优势：
- **零 XML 配置**：通过注解和 BaseMapper 提供基础 CRUD 操作
- **强大的条件构造器**：LambdaQueryWrapper 提供类型安全的查询
- **自动填充**：自动处理创建时间、更新时间等字段
- **分页插件**：内置分页支持
- **代码生成器**：可快速生成 Entity、Mapper、Service 代码

### 与传统 MyBatis 的对比：
| 特性 | MyBatis | MyBatis-Plus |
|------|---------|--------------|
| XML 配置 | 必需 | 可选 |
| 基础 CRUD | 需手写 | 自动提供 |
| 条件查询 | 手写 SQL | 条件构造器 |
| 分页 | 需插件 | 内置支持 |

## 2. 项目结构

```
nl2sql/
├── entity/              # 实体类（带 @TableName 注解）
├── repository/          # Mapper 接口（继承 BaseMapper）
├── service/            # 业务服务层
└── config/             # MyBatis-Plus 配置
    ├── MyBatisPlusConfig.java          # 配置类
    └── MyBatisMetaObjectHandler.java   # 自动填充处理器
```

## 3. Entity 实体类注解

```java
@Data
@TableName("nl2sql_datasource")  // 指定表名
public class DataSourceConfig {
    
    @TableId(type = IdType.AUTO)  // 主键自增
    private Long id;
    
    private Long appId;
    private String dsName;
    
    @TableField(fill = FieldFill.INSERT)  // 插入时自动填充
    private LocalDateTime createdTime;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)  // 插入和更新时自动填充
    private LocalDateTime updatedTime;
}
```

## 4. Mapper 接口

```java
@Mapper
public interface DataSourceConfigMapper extends BaseMapper<DataSourceConfig> {
    // BaseMapper 已提供以下方法：
    // - insert(T entity)
    // - deleteById(Serializable id)
    // - updateById(T entity)
    // - selectById(Serializable id)
    // - selectList(Wrapper<T> queryWrapper)
    // - selectPage(Page<T> page, Wrapper<T> queryWrapper)
    // 等等...
}
```

## 5. Service 层使用示例

### 5.1 基础 CRUD 操作

```java
@Service
public class DataSourceManageService {
    
    @Autowired
    private DataSourceConfigMapper mapper;
    
    // 插入
    public void add(DataSourceConfig config) {
        mapper.insert(config);  // 自动填充 createdTime 和 updatedTime
    }
    
    // 更新
    public void update(DataSourceConfig config) {
        mapper.updateById(config);  // 自动更新 updatedTime
    }
    
    // 删除
    public void delete(Long id) {
        mapper.deleteById(id);
    }
    
    // 根据 ID 查询
    public DataSourceConfig getById(Long id) {
        return mapper.selectById(id);
    }
}
```

### 5.2 条件查询（推荐使用 LambdaQueryWrapper）

```java
// 查询某个应用下所有启用的数据源
public List<DataSourceConfig> listByAppId(Long appId) {
    LambdaQueryWrapper<DataSourceConfig> wrapper = new LambdaQueryWrapper<>();
    wrapper.eq(DataSourceConfig::getAppId, appId)           // WHERE app_id = ?
           .eq(DataSourceConfig::getStatus, 1)              // AND status = 1
           .orderByDesc(DataSourceConfig::getCreatedTime);  // ORDER BY created_time DESC
    return mapper.selectList(wrapper);
}

// 模糊查询
public List<DataSourceConfig> searchByName(String name) {
    LambdaQueryWrapper<DataSourceConfig> wrapper = new LambdaQueryWrapper<>();
    wrapper.like(DataSourceConfig::getDsName, name);  // WHERE ds_name LIKE '%name%'
    return mapper.selectList(wrapper);
}

// 复杂条件查询
public List<DataSourceConfig> complexQuery(Long appId, String type, Integer status) {
    LambdaQueryWrapper<DataSourceConfig> wrapper = new LambdaQueryWrapper<>();
    wrapper.eq(DataSourceConfig::getAppId, appId)
           .eq(DataSourceConfig::getDsType, type)
           .in(DataSourceConfig::getStatus, 0, 1)  // WHERE status IN (0, 1)
           .ge(DataSourceConfig::getCreatedTime,   // AND created_time >= ?
               LocalDateTime.now().minusDays(30));
    return mapper.selectList(wrapper);
}
```

### 5.3 分页查询

```java
public Page<DataSourceConfig> pageQuery(int pageNum, int pageSize, Long appId) {
    Page<DataSourceConfig> page = new Page<>(pageNum, pageSize);
    LambdaQueryWrapper<DataSourceConfig> wrapper = new LambdaQueryWrapper<>();
    wrapper.eq(DataSourceConfig::getAppId, appId);
    return mapper.selectPage(page, wrapper);
}
```

### 5.4 统计查询

```java
// 统计数量
public Long countByAppId(Long appId) {
    LambdaQueryWrapper<DataSourceConfig> wrapper = new LambdaQueryWrapper<>();
    wrapper.eq(DataSourceConfig::getAppId, appId);
    return mapper.selectCount(wrapper);
}
```

## 6. 常用条件构造器方法

| 方法 | 说明 | 示例 |
|------|------|------|
| `eq` | 等于 = | `eq(Entity::getField, value)` |
| `ne` | 不等于 <> | `ne(Entity::getField, value)` |
| `gt` | 大于 > | `gt(Entity::getField, value)` |
| `ge` | 大于等于 >= | `ge(Entity::getField, value)` |
| `lt` | 小于 < | `lt(Entity::getField, value)` |
| `le` | 小于等于 <= | `le(Entity::getField, value)` |
| `like` | 模糊查询 LIKE | `like(Entity::getField, value)` |
| `in` | IN 查询 | `in(Entity::getField, list)` |
| `isNull` | IS NULL | `isNull(Entity::getField)` |
| `isNotNull` | IS NOT NULL | `isNotNull(Entity::getField)` |
| `orderByAsc` | 升序排序 | `orderByAsc(Entity::getField)` |
| `orderByDesc` | 降序排序 | `orderByDesc(Entity::getField)` |

## 7. 何时需要 XML？

大部分情况下不需要 XML，但以下场景建议使用 XML：

1. **复杂的多表关联查询**
2. **需要动态 SQL 的复杂业务逻辑**
3. **性能要求极高的查询（需要手动优化 SQL）**

如需使用 XML，在 `resources/mapper/` 目录下创建对应的 XML 文件：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" 
    "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<mapper namespace="com.alibaba.cloud.ai.application.nl2sql.repository.DataSourceConfigMapper">
    
    <select id="customQuery" resultType="DataSourceConfig">
        SELECT * FROM nl2sql_datasource
        WHERE app_id = #{appId}
        AND status = 1
    </select>
    
</mapper>
```

## 8. 配置说明

### 8.1 application.yml 配置

```yaml
mybatis-plus:
  # Mapper XML 文件位置（如果使用 XML）
  mapper-locations: classpath:mapper/**/*.xml
  # 实体类包路径
  type-aliases-package: com.alibaba.cloud.ai.application.nl2sql.entity
  configuration:
    # 开启驼峰命名转换
    map-underscore-to-camel-case: true
    # 打印 SQL 日志（开发环境）
    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
```

### 8.2 MyBatisPlusConfig 配置类

```java
@Configuration
@MapperScan("com.alibaba.cloud.ai.application.nl2sql.repository")
public class MyBatisPlusConfig {
    
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
        // 分页插件
        interceptor.addInnerInterceptor(new PaginationInnerInterceptor(DbType.MYSQL));
        return interceptor;
    }
}
```

## 9. 总结

- ✅ **推荐使用 MyBatis-Plus**：简化开发，提高效率
- ✅ **无需 XML**：BaseMapper + LambdaQueryWrapper 满足 90% 的需求
- ✅ **类型安全**：Lambda 表达式避免字段名拼写错误
- ✅ **自动填充**：时间字段自动维护
- ⚠️ **复杂查询**：可选择性使用 XML 或自定义 SQL

## 10. 参考资料

- [MyBatis-Plus 官方文档](https://baomidou.com/)
- [条件构造器文档](https://baomidou.com/pages/10c804/)
- [代码生成器文档](https://baomidou.com/pages/779a6e/)
