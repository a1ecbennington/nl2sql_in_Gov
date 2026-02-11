package com.alibaba.cloud.ai.application.nl2sql.repository;

import com.alibaba.cloud.ai.application.nl2sql.entity.PromptTemplateConfig;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

/**
 * Prompt模板配置表 Mapper
 * 
 * @author liuhongxing
 */
@Mapper
public interface PromptTemplateConfigMapper extends BaseMapper<PromptTemplateConfig> {
}
