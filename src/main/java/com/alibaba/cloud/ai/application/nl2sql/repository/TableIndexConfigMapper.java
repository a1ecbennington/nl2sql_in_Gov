package com.alibaba.cloud.ai.application.nl2sql.repository;

import com.alibaba.cloud.ai.application.nl2sql.entity.TableIndexConfig;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

/**
 * 表索引配置表 Mapper
 * 
 * @author liuhongxing
 */
@Mapper
public interface TableIndexConfigMapper extends BaseMapper<TableIndexConfig> {
}
