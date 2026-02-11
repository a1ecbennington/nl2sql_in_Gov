package com.alibaba.cloud.ai.application.nl2sql.service;

import com.alibaba.cloud.ai.application.nl2sql.entity.DataSourceConfig;
import com.alibaba.cloud.ai.application.nl2sql.repository.DataSourceConfigMapper;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 数据源管理服务
 * 
 * @author liuhongxing
 */
@Slf4j
@Service
public class DataSourceManageService {
    
    @Autowired
    private DataSourceConfigMapper dataSourceConfigMapper;
    
    /**
     * 数据源连接池缓存 appId -> DataSource
     */
    private final Map<Long, DataSource> dataSourceCache = new ConcurrentHashMap<>();
    
    /**
     * 添加数据源
     */
    public DataSourceConfig addDataSource(DataSourceConfig config) {
        // 1. 加密密码
        config.setPassword(encryptPassword(config.getPassword()));
        
        // 2. 保存配置
        dataSourceConfigMapper.insert(config);
        
        // 3. 测试连接
        if (!testConnection(config)) {
            log.warn("数据源连接测试失败: {}", config.getDsName());
        }
        
        return config;
    }
    
    /**
     * 更新数据源
     */
    public DataSourceConfig updateDataSource(DataSourceConfig config) {
        // 加密密码
        if (config.getPassword() != null) {
            config.setPassword(encryptPassword(config.getPassword()));
        }
        
        // 更新配置
        dataSourceConfigMapper.updateById(config);
        
        // 清除缓存的连接池
        dataSourceCache.remove(config.getAppId());
        
        return config;
    }
    
    /**
     * 删除数据源
     */
    public void deleteDataSource(Long id) {
        // 查询数据源配置
        DataSourceConfig config = dataSourceConfigMapper.selectById(id);
        if (config != null) {
            // 删除配置
            dataSourceConfigMapper.deleteById(id);
            // 清除缓存
            dataSourceCache.remove(config.getAppId());
        }
    }
    
    /**
     * 根据应用ID获取数据源列表
     */
    public List<DataSourceConfig> listByAppId(Long appId) {
        // 使用 MyBatis-Plus 的 LambdaQueryWrapper 进行查询
        LambdaQueryWrapper<DataSourceConfig> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(DataSourceConfig::getAppId, appId)
                   .eq(DataSourceConfig::getStatus, 1) // 只查询启用的数据源
                   .orderByDesc(DataSourceConfig::getCreatedTime);
        return dataSourceConfigMapper.selectList(queryWrapper);
    }
    
    /**
     * 测试数据源连接
     */
    public boolean testConnection(DataSourceConfig config) {
        try {
            DataSource dataSource = createDataSource(config);
            try (Connection conn = dataSource.getConnection()) {
                return conn.isValid(5);
            }
        } catch (Exception e) {
            log.error("数据源连接测试失败", e);
            return false;
        }
    }
    
    /**
     * 获取应用的数据源连接
     */
    public DataSource getDataSource(Long appId) {
        return dataSourceCache.computeIfAbsent(appId, id -> {
            // TODO: 从数据库加载配置并创建DataSource
            DataSourceConfig config = loadDataSourceConfig(id);
            return createDataSource(config);
        });
    }
    
    /**
     * 创建数据源连接池
     */
    private DataSource createDataSource(DataSourceConfig config) {
        HikariConfig hikariConfig = new HikariConfig();
        hikariConfig.setJdbcUrl(buildJdbcUrl(config));
        hikariConfig.setUsername(config.getUsername());
        hikariConfig.setPassword(decryptPassword(config.getPassword()));
        hikariConfig.setReadOnly(true); // 只读连接
        hikariConfig.setMaximumPoolSize(5);
        hikariConfig.setConnectionTimeout(5000);
        hikariConfig.setIdleTimeout(300000);
        
        return new HikariDataSource(hikariConfig);
    }
    
    /**
     * 构建JDBC URL
     */
    private String buildJdbcUrl(DataSourceConfig config) {
        return String.format("jdbc:%s://%s:%d/%s",
                config.getDsType().toLowerCase(),
                config.getHost(),
                config.getPort(),
                config.getDatabaseName());
    }
    
    /**
     * 加载数据源配置
     */
    private DataSourceConfig loadDataSourceConfig(Long appId) {
        // 从数据库加载第一个启用的数据源
        LambdaQueryWrapper<DataSourceConfig> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(DataSourceConfig::getAppId, appId)
                   .eq(DataSourceConfig::getStatus, 1)
                   .last("LIMIT 1");
        return dataSourceConfigMapper.selectOne(queryWrapper);
    }
    
    /**
     * 加密密码
     */
    private String encryptPassword(String password) {
        // TODO: 实现密码加密（可使用 AES 等加密算法）
        return password;
    }
    
    /**
     * 解密密码
     */
    private String decryptPassword(String encryptedPassword) {
        // TODO: 实现密码解密
        return encryptedPassword;
    }
}
