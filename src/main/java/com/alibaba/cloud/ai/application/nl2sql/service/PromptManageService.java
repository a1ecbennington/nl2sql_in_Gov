package com.alibaba.cloud.ai.application.nl2sql.service;

import com.alibaba.cloud.ai.application.nl2sql.entity.PromptTemplateConfig;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Prompt模板管理服务
 * 
 * @author liuhongxing
 */
@Service
public class PromptManageService {
    
    /**
     * 创建Prompt模板
     */
    public PromptTemplateConfig createTemplate(PromptTemplateConfig template) {
        // TODO: 实现模板创建逻辑
        return template;
    }
    
    /**
     * 更新Prompt模板
     */
    public PromptTemplateConfig updateTemplate(PromptTemplateConfig template) {
        // TODO: 实现模板更新逻辑
        return template;
    }
    
    /**
     * 删除Prompt模板
     */
    public void deleteTemplate(Long id) {
        // TODO: 实现模板删除逻辑
    }
    
    /**
     * 获取应用的所有模板
     */
    public List<PromptTemplateConfig> listByAppId(Long appId) {
        // TODO: 实现查询逻辑
        return List.of();
    }
    
    /**
     * 获取指定类型的模板列表
     */
    public List<PromptTemplateConfig> listByAppIdAndType(Long appId, String templateType) {
        // TODO: 实现查询逻辑
        return List.of();
    }
    
    /**
     * 设置默认模板
     */
    public void setDefaultTemplate(Long id) {
        // TODO: 实现设置默认模板逻辑
        // 1. 将同类型的其他模板设为非默认
        // 2. 将当前模板设为默认
    }
    
    /**
     * 获取默认模板
     */
    public PromptTemplateConfig getDefaultTemplate(Long appId, String templateType) {
        // TODO: 实现查询默认模板逻辑
        return new PromptTemplateConfig();
    }
}
