package com.alibaba.cloud.ai.application.nl2sql.repository;

import com.alibaba.cloud.ai.application.nl2sql.entity.DataSourceConfig;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 数据源配置表 Mapper
 * 
 * @author liuhongxing
 */
@Mapper
public interface DataSourceConfigMapper extends BaseMapper<DataSourceConfig> {
    
    /**
     * 根据应用ID查询数据源列表
     * 使用 MyBatis-Plus 的 QueryWrapper 即可实现，无需 XML
     */
}
