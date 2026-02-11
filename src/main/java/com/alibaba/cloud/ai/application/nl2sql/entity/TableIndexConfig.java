package com.alibaba.cloud.ai.application.nl2sql.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 表索引配置实体
 * 
 * @author liuhongxing
 */
@Data
@TableName("nl2sql_table_index")
public class TableIndexConfig {
    
    /**
     * 索引ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;
    
    /**
     * 应用ID
     */
    private Long appId;
    
    /**
     * 表名
     */
    private String tableName;
    
    /**
     * 表注释
     */
    private String tableComment;
    
    /**
     * 业务描述
     */
    private String businessDescription;
    
    /**
     * 表结构JSON
     */
    private String schemaJson;
    
    /**
     * 是否已向量化：0-否 1-是
     */
    private Integer vectorIndexed;
    
    /**
     * 向量存储ID
     */
    private String vectorId;
    
    /**
     * 索引时间
     */
    private LocalDateTime indexTime;
    
    /**
     * 创建时间
     */
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdTime;
    
    /**
     * 更新时间
     */
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedTime;
}
