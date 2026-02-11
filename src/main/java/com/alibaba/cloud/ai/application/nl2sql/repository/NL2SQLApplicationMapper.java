package com.alibaba.cloud.ai.application.nl2sql.repository;

import com.alibaba.cloud.ai.application.nl2sql.entity.NL2SQLApplication;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

/**
 * NL2SQL应用表 Mapper
 * 
 * @author liuhongxing
 */
@Mapper
public interface NL2SQLApplicationMapper extends BaseMapper<NL2SQLApplication> {
    // BaseMapper 已提供基础的 CRUD 方法：
    // - insert(T entity)
    // - deleteById(Serializable id)
    // - updateById(T entity)
    // - selectById(Serializable id)
    // - selectList(Wrapper<T> queryWrapper)
    // 等等...
    
    // 如果需要自定义查询，可以在这里添加方法
}
