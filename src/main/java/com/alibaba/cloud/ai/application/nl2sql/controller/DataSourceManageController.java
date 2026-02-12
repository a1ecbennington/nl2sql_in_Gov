package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
import com.alibaba.cloud.ai.application.nl2sql.entity.DataSourceConfig;
import com.alibaba.cloud.ai.application.nl2sql.service.DataSourceManageService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 数据源管理控制器
 * 
 * @author liuhongxing
 */
@Slf4j
@RestController
@RequestMapping("/api/nl2sql/datasource")
public class DataSourceManageController {
    
    @Autowired
    private DataSourceManageService dataSourceManageService;
    
    /**
     * 添加数据源
     */
    @PostMapping("/add")
    public Result<DataSourceConfig> addDataSource(@RequestBody DataSourceConfig config) {
        log.info("添加数据源: appId={}, dsName={}", config.getAppId(), config.getDsName());
        DataSourceConfig created = dataSourceManageService.addDataSource(config);
        return Result.success(created);
    }
    
    /**
     * 更新数据源
     */
    @PutMapping("/update")
    public Result<DataSourceConfig> updateDataSource(@RequestBody DataSourceConfig config) {
        log.info("更新数据源: id={}", config.getId());
        DataSourceConfig updated = dataSourceManageService.updateDataSource(config);
        return Result.success(updated);
    }
    
    /**
     * 删除数据源
     */
    @DeleteMapping("/delete/{id}")
    public Result<Void> deleteDataSource(@PathVariable Long id) {
        log.info("删除数据源: {}", id);
        dataSourceManageService.deleteDataSource(id);
        return Result.success();
    }
    
    /**
     * 获取应用的数据源列表
     */
    @GetMapping("/list/{appId}")
    public Result<List<DataSourceConfig>> listDataSources(@PathVariable Long appId) {
        List<DataSourceConfig> dataSources = dataSourceManageService.listByAppId(appId);
        return Result.success(dataSources);
    }
    
    /**
     * 测试数据源连接
     */
    @PostMapping("/test")
    public Result<String> testConnection(@RequestBody DataSourceConfig config) {
        log.info("测试数据源连接: {}", config.getDsName());
        boolean success = dataSourceManageService.testConnection(config);
        return success ? Result.success("连接成功") : Result.failed("连接失败");
    }
}
