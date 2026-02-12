package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
import com.alibaba.cloud.ai.application.nl2sql.entity.CreateApplicationRequest;
import com.alibaba.cloud.ai.application.nl2sql.entity.NL2SQLApplication;
import com.alibaba.cloud.ai.application.nl2sql.service.ApplicationManageService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * NL2SQL应用管理控制器
 * 
 * @author liuhongxing
 */
@Slf4j
@RestController
@RequestMapping("/api/v1/nl2sql/application")
public class ApplicationManageController {
    
    @Autowired
    private ApplicationManageService applicationManageService;
    
    /**
     * 创建应用（新版：根据数据库连接信息创建）
     */
    @PostMapping("/create")
    public Result<NL2SQLApplication> createApplication(@RequestBody CreateApplicationRequest request) {
        log.info("创建NL2SQL应用: {}", request.getAppName());
        
        // 参数校验
        if (request.getAppName() == null || request.getAppName().trim().isEmpty()) {
            return Result.failed("应用名称不能为空");
        }
        if (request.getDsType() == null || request.getDsType().trim().isEmpty()) {
            return Result.failed("数据库类型不能为空");
        }
        if (request.getHost() == null || request.getHost().trim().isEmpty()) {
            return Result.failed("数据库地址不能为空");
        }
        if (request.getPort() == null) {
            return Result.failed("端口不能为空");
        }
        if (request.getDatabaseName() == null || request.getDatabaseName().trim().isEmpty()) {
            return Result.failed("数据库名不能为空");
        }
        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            return Result.failed("用户名不能为空");
        }
        if (request.getPassword() == null || request.getPassword().trim().isEmpty()) {
            return Result.failed("密码不能为空");
        }
        
        try {
            NL2SQLApplication created = applicationManageService.createApplicationWithDataSource(request);
            return Result.success(created);
        } catch (Exception e) {
            log.error("创建应用失败", e);
            return Result.failed("创建应用失败: " + e.getMessage());
        }
    }
    
    /**
     * 更新应用
     */
    @PutMapping("/update")
    public Result<NL2SQLApplication> updateApplication(@RequestBody NL2SQLApplication application) {
        log.info("更新NL2SQL应用: {}", application.getId());
        
        if (application.getId() == null) {
            return Result.failed("应用ID不能为空");
        }
        
        try {
            NL2SQLApplication updated = applicationManageService.updateApplication(application);
            return Result.success(updated);
        } catch (Exception e) {
            log.error("更新应用失败", e);
            return Result.failed("更新应用失败: " + e.getMessage());
        }
    }
    
    /**
     * 删除应用
     */
    @DeleteMapping("/delete/{id}")
    public Result<Void> deleteApplication(@PathVariable Long id) {
        log.info("删除NL2SQL应用: {}", id);
        
        try {
            applicationManageService.deleteApplication(id);
            return Result.success();
        } catch (Exception e) {
            log.error("删除应用失败", e);
            return Result.failed("删除应用失败: " + e.getMessage());
        }
    }
    
    /**
     * 获取应用详情
     */
    @GetMapping("/detail/{id}")
    public Result<NL2SQLApplication> getApplication(@PathVariable Long id) {
        log.info("获取NL2SQL应用详情: {}", id);
        try {
            NL2SQLApplication application = applicationManageService.getApplicationById(id);
            return Result.success(application);
        } catch (Exception e) {
            log.error("获取应用详情失败", e);
            return Result.failed("获取应用详情失败: " + e.getMessage());
        }
    }
    
    /**
     * 获取应用列表
     */
    @GetMapping("/list")
    public Result<List<NL2SQLApplication>> listApplications() {
        log.info("获取NL2SQL应用列表");
        try {
            List<NL2SQLApplication> applications = applicationManageService.listApplications();
            return Result.success(applications);
        } catch (Exception e) {
            log.error("获取应用列表失败", e);
            return Result.failed("获取应用列表失败: " + e.getMessage());
        }
    }
    
    /**
     * 启用/禁用应用
     */
    @PutMapping("/status/{id}/{status}")
    public Result<Void> updateStatus(@PathVariable Long id, @PathVariable Integer status) {
        log.info("更新应用状态: id={}, status={}", id, status);
        
        if (status != 0 && status != 1) {
            return Result.failed("状态值只能是0或1");
        }
        
        try {
            applicationManageService.updateStatus(id, status);
            return Result.success();
        } catch (Exception e) {
            log.error("更新应用状态失败", e);
            return Result.failed("更新应用状态失败: " + e.getMessage());
        }
    }
}
