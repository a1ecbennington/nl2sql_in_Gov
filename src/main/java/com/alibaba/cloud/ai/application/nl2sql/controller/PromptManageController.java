package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
import com.alibaba.cloud.ai.application.nl2sql.entity.PromptTemplateConfig;
import com.alibaba.cloud.ai.application.nl2sql.service.PromptManageService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Prompt模板管理控制器
 * 
 * @author liuhongxing
 */
@Slf4j
@RestController
@RequestMapping("/api/nl2sql/prompt")
public class PromptManageController {
    
    @Autowired
    private PromptManageService promptManageService;
    
    /**
     * 创建Prompt模板
     */
    @PostMapping("/create")
    public Result<PromptTemplateConfig> createTemplate(@RequestBody PromptTemplateConfig template) {
        log.info("创建Prompt模板: appId={}, type={}, name={}", 
                template.getAppId(), template.getTemplateType(), template.getTemplateName());
        PromptTemplateConfig created = promptManageService.createTemplate(template);
        return Result.success(created);
    }
    
    /**
     * 更新Prompt模板
     */
    @PutMapping("/update")
    public Result<PromptTemplateConfig> updateTemplate(@RequestBody PromptTemplateConfig template) {
        log.info("更新Prompt模板: id={}", template.getId());
        PromptTemplateConfig updated = promptManageService.updateTemplate(template);
        return Result.success(updated);
    }
    
    /**
     * 删除Prompt模板
     */
    @DeleteMapping("/delete/{id}")
    public Result<Void> deleteTemplate(@PathVariable Long id) {
        log.info("删除Prompt模板: {}", id);
        promptManageService.deleteTemplate(id);
        return Result.success();
    }
    
    /**
     * 获取应用的Prompt模板列表
     */
    @GetMapping("/list/{appId}")
    public Result<List<PromptTemplateConfig>> listTemplates(@PathVariable Long appId) {
        List<PromptTemplateConfig> templates = promptManageService.listByAppId(appId);
        return Result.success(templates);
    }
    
    /**
     * 获取指定类型的Prompt模板
     */
    @GetMapping("/list/{appId}/{templateType}")
    public Result<List<PromptTemplateConfig>> listTemplatesByType(
            @PathVariable Long appId, 
            @PathVariable String templateType) {
        List<PromptTemplateConfig> templates = 
                promptManageService.listByAppIdAndType(appId, templateType);
        return Result.success(templates);
    }
    
    /**
     * 设置默认模板
     */
    @PutMapping("/set-default/{id}")
    public Result<Void> setDefaultTemplate(@PathVariable Long id) {
        log.info("设置默认Prompt模板: {}", id);
        promptManageService.setDefaultTemplate(id);
        return Result.success();
    }
    
    /**
     * 获取默认模板
     */
    @GetMapping("/default/{appId}/{templateType}")
    public Result<PromptTemplateConfig> getDefaultTemplate(
            @PathVariable Long appId,
            @PathVariable String templateType) {
        PromptTemplateConfig template = 
                promptManageService.getDefaultTemplate(appId, templateType);
        return Result.success(template);
    }
}
