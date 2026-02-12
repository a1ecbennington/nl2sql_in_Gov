package com.alibaba.cloud.ai.application.nl2sql.service;

import com.alibaba.cloud.ai.application.nl2sql.entity.CreateApplicationRequest;
import com.alibaba.cloud.ai.application.nl2sql.entity.DataSourceConfig;
import com.alibaba.cloud.ai.application.nl2sql.entity.NL2SQLApplication;
import com.alibaba.cloud.ai.application.nl2sql.repository.DataSourceConfigMapper;
import com.alibaba.cloud.ai.application.nl2sql.repository.NL2SQLApplicationMapper;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Random;

/**
 * 应用管理服务
 * 
 * @author liuhongxing
 */
@Slf4j
@Service
public class ApplicationManageService {
    
    @Autowired
    private NL2SQLApplicationMapper applicationMapper;
    
    @Autowired
    private DataSourceConfigMapper dataSourceConfigMapper;
    
    @Autowired
    private DataSourceManageService dataSourceManageService;
    
    /**
     * 创建应用（根据前端请求）
     */
    @Transactional(rollbackFor = Exception.class)
    public NL2SQLApplication createApplicationWithDataSource(CreateApplicationRequest request) {
        log.info("创建NL2SQL应用: {}", request.getAppName());
        
        // 1. 自动生成 appCode
        String appCode = generateAppCode();
        log.info("生成应用编码: {}", appCode);
        
        // 2. 创建应用
        NL2SQLApplication application = new NL2SQLApplication();
        application.setAppName(request.getAppName());
        application.setAppCode(appCode);
        application.setDescription(request.getDescription());
        application.setStatus(1); // 默认启用
        application.setCreatedBy("system");
        
        applicationMapper.insert(application);
        log.info("应用创建成功，ID: {}", application.getId());
        
        // 3. 自动创建数据源
        DataSourceConfig dataSource = new DataSourceConfig();
        dataSource.setAppId(application.getId());
        dataSource.setDsName(request.getAppName() + "_数据源");
        dataSource.setDsType(request.getDsType());
        dataSource.setHost(request.getHost());
        dataSource.setPort(request.getPort());
        dataSource.setDatabaseName(request.getDatabaseName());
        dataSource.setUsername(request.getUsername());
        dataSource.setPassword(request.getPassword());
        dataSource.setStatus(1); // 默认启用

        dataSourceManageService.addDataSource(dataSource);
        log.info("数据源创建成功，ID: {}", dataSource.getId());
        
        return application;
    }

    /**
     * 更新应用
     */
    public NL2SQLApplication updateApplication(NL2SQLApplication application) {
        if (application.getId() == null) {
            throw new RuntimeException("应用ID不能为空");
        }
        
        // 不允许修改 appCode
        NL2SQLApplication existing = applicationMapper.selectById(application.getId());
        if (existing == null) {
            throw new RuntimeException("应用不存在: " + application.getId());
        }
        application.setAppCode(existing.getAppCode());
        
        applicationMapper.updateById(application);
        log.info("应用更新成功: id={}", application.getId());
        
        return application;
    }
    
    /**
     * 删除应用
     */
    @Transactional(rollbackFor = Exception.class)
    public void deleteApplication(Long id) {
        log.info("删除应用: id={}", id);
        
        // 1. 删除应用
        applicationMapper.deleteById(id);
        
        // 2. 删除关联的数据源
        LambdaQueryWrapper<DataSourceConfig> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.eq(DataSourceConfig::getAppId, id);
        dataSourceConfigMapper.delete(queryWrapper);
        
        // TODO: 删除关联的表索引、Prompt模板、术语等
        
        log.info("应用删除成功: id={}", id);
    }
    
    /**
     * 根据ID获取应用
     */
    public NL2SQLApplication getApplicationById(Long id) {
        NL2SQLApplication application = applicationMapper.selectById(id);
        if (application == null) {
            throw new RuntimeException("应用不存在: " + id);
        }
        return application;
    }
    
    /**
     * 获取应用列表
     */
    public List<NL2SQLApplication> listApplications() {
        LambdaQueryWrapper<NL2SQLApplication> queryWrapper = new LambdaQueryWrapper<>();
        queryWrapper.orderByDesc(NL2SQLApplication::getCreatedTime);
        return applicationMapper.selectList(queryWrapper);
    }
    
    /**
     * 更新应用状态
     */
    public void updateStatus(Long id, Integer status) {
        NL2SQLApplication application = new NL2SQLApplication();
        application.setId(id);
        application.setStatus(status);
        applicationMapper.updateById(application);
        log.info("应用状态更新成功: id={}, status={}", id, status);
    }
    
    /**
     * 生成应用编码
     * 格式：app_yyyyMMddHHmmss_随机6位字符
     */
    private String generateAppCode() {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"));
        String randomStr = generateRandomString(6);
        return "app_" + timestamp + "_" + randomStr;
    }
    
    /**
     * 生成随机字符串
     */
    private String generateRandomString(int length) {
        String chars = "abcdefghijklmnopqrstuvwxyz0123456789";
        Random random = new Random();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < length; i++) {
            sb.append(chars.charAt(random.nextInt(chars.length())));
        }
        return sb.toString();
    }
}
