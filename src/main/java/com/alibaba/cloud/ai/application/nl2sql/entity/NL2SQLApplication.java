package com.alibaba.cloud.ai.application.nl2sql.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * NL2SQL应用实体
 * 
 * @author liuhongxing
 */
@Data
@TableName("nl2sql_application")
public class NL2SQLApplication {
    
    /**
     * 应用ID
     */
    @TableId(type = IdType.AUTO)
    private Long id;
    
    /**
     * 应用名称
     */
    private String appName;
    
    /**
     * 应用编码（唯一标识）
     */
    private String appCode;
    
    /**
     * 应用描述
     */
    private String description;
    
    /**
     * 状态：0-禁用 1-启用
     */
    private Integer status;
    
    /**
     * 创建人
     */
    private String createdBy;
    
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
