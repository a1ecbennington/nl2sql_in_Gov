package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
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
@RequestMapping("/api/nl2sql/application")
public class ApplicationManageController {
    
    @Autowired
    private ApplicationManageService applicationManageService;
    
    /**
     * 创建应用
     */
    @PostMapping("/create")
    public Result<NL2SQLApplication> createApplication(@RequestBody NL2SQLApplication application) {
        log.info("创建NL2SQL应用: {}", application.getAppName());
        NL2SQLApplication created = applicationManageService.createApplication(application);
        return Result.success(created);
    }
    
    /**
     * 更新应用
     */
    @PutMapping("/update")
    public Result<NL2SQLApplication> updateApplication(@RequestBody NL2SQLApplication application) {
        log.info("更新NL2SQL应用: {}", application.getId());
        NL2SQLApplication updated = applicationManageService.updateApplication(application);
        return Result.success(updated);
    }
    
    /**
     * 删除应用
     */
    @DeleteMapping("/delete/{id}")
    public Result<Void> deleteApplication(@PathVariable Long id) {
        log.info("删除NL2SQL应用: {}", id);
        applicationManageService.deleteApplication(id);
        return Result.success();
    }
    
    /**
     * 获取应用详情
     */
    @GetMapping("/detail/{id}")
    public Result<NL2SQLApplication> getApplication(@PathVariable Long id) {
        NL2SQLApplication application = applicationManageService.getApplicationById(id);
        return Result.success(application);
    }
    
    /**
     * 获取应用列表
     */
    @GetMapping("/list")
    public Result<List<NL2SQLApplication>> listApplications() {
        List<NL2SQLApplication> applications = applicationManageService.listApplications();
        return Result.success(applications);
    }
    
    /**
     * 启用/禁用应用
     */
    @PutMapping("/status/{id}/{status}")
    public Result<Void> updateStatus(@PathVariable Long id, @PathVariable Integer status) {
        log.info("更新应用状态: id={}, status={}", id, status);
        applicationManageService.updateStatus(id, status);
        return Result.success();
    }
}
