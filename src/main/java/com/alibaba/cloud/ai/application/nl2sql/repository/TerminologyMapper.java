package com.alibaba.cloud.ai.application.nl2sql.repository;

import com.alibaba.cloud.ai.application.nl2sql.entity.Terminology;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Mapper;

/**
 * 专业术语词典表 Mapper
 * 
 * @author liuhongxing
 */
@Mapper
public interface TerminologyMapper extends BaseMapper<Terminology> {
}
