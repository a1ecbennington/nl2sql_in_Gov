package com.alibaba.cloud.ai.application.nl2sql.entity;

import lombok.Data;

/**
 * 创建应用请求DTO
 * 
 * @author liuhongxing
 */
@Data
public class CreateApplicationRequest {
    
    /**
     * 应用名称
     */
    private String appName;
    
    /**
     * 应用描述
     */
    private String description;
    
    /**
     * 数据库类型：MySQL/PostgreSQL/Oracle
     */
    private String dsType;
    
    /**
     * 主机地址
     */
    private String host;
    
    /**
     * 端口
     */
    private Integer port;
    
    /**
     * 数据库名
     */
    private String databaseName;
    
    /**
     * 用户名
     */
    private String username;
    
    /**
     * 密码
     */
    private String password;
}
