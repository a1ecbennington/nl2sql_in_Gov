package com.alibaba.cloud.ai.application.nl2sql.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 专业术语词典实体
 * 
 * @author liuhongxing
 */
@Data
@TableName("nl2sql_terminology")
public class Terminology {
    
    /**
     * 术语ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;
    
    /**
     * 应用ID
     */
    private Long appId;
    
    /**
     * 术语（用户可能使用的说法）
     */
    private String term;
    
    /**
     * 标准术语（数据库中的标准字段名或表名）
     */
    private String standardTerm;
    
    /**
     * 术语说明
     */
    private String description;
    
    /**
     * 关联表名，逗号分隔
     */
    private String relatedTables;
    
    /**
     * 关联字段，逗号分隔
     */
    private String relatedFields;
    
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
