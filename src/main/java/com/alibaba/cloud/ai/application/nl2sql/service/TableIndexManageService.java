package com.alibaba.cloud.ai.application.nl2sql.service;

import com.alibaba.cloud.ai.application.nl2sql.controller.TableIndexManageController;
import com.alibaba.cloud.ai.application.nl2sql.entity.TableIndexConfig;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;
import java.sql.DatabaseMetaData;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

/**
 * 表索引管理服务
 * 
 * @author liuhongxing
 */
@Slf4j
@Service
public class TableIndexManageService {
    
    @Autowired
    private DataSourceManageService dataSourceManageService;
    
    @Autowired
    private VectorStore vectorStore;
    
    /**
     * 扫描数据库获取所有表
     */
    public List<TableIndexManageController.TableInfo> scanDatabaseTables(Long appId) {
        List<TableIndexManageController.TableInfo> tables = new ArrayList<>();
        
        try {
            DataSource dataSource = dataSourceManageService.getDataSource(appId);
            DatabaseMetaData metaData = dataSource.getConnection().getMetaData();
            
            // 获取所有表
            ResultSet rs = metaData.getTables(null, null, "%", new String[]{"TABLE"});
            while (rs.next()) {
                TableIndexManageController.TableInfo info = new TableIndexManageController.TableInfo();
                info.setTableName(rs.getString("TABLE_NAME"));
                info.setTableComment(rs.getString("REMARKS"));
                
                // 检查是否已建立索引
                info.setIndexed(isTableIndexed(appId, info.getTableName()));
                
                tables.add(info);
            }
            
        } catch (Exception e) {
            log.error("扫描数据库表失败", e);
        }
        
        return tables;
    }
    
    /**
     * 为表建立索引（向量化）
     */
    public void buildTableIndex(Long appId, List<String> tableNames) {
        for (String tableName : tableNames) {
            try {
                // 1. 提取表结构
                TableSchema schema = extractTableSchema(appId, tableName);
                
                // 2. 保存到数据库
                TableIndexConfig config = saveTableIndex(appId, schema);
                
                // 3. 向量化存储
                vectorizeTableSchema(config);
                
                log.info("表索引建立成功: {}", tableName);
            } catch (Exception e) {
                log.error("表索引建立失败: {}", tableName, e);
            }
        }
    }
    
    /**
     * 更新表的业务描述
     */
    public void updateBusinessDescription(Long id, String description) {
        // TODO: 实现业务描述更新
        // 更新后需要重新向量化
    }
    
    /**
     * 获取应用的表索引列表
     */
    public List<TableIndexConfig> listByAppId(Long appId) {
        // TODO: 实现查询逻辑
        return List.of();
    }
    
    /**
     * 删除表索引
     */
    public void deleteTableIndex(Long id) {
        // TODO: 实现删除逻辑
        // 同时删除向量数据
    }
    
    /**
     * 重建表索引
     */
    public void rebuildTableIndex(Long id) {
        // TODO: 实现重建逻辑
    }
    
    /**
     * 检查表是否已建立索引
     */
    private boolean isTableIndexed(Long appId, String tableName) {
        // TODO: 查询数据库
        return false;
    }
    
    /**
     * 提取表结构
     */
    private TableSchema extractTableSchema(Long appId, String tableName) {
        // TODO: 从数据库提取完整的表结构信息
        return new TableSchema();
    }
    
    /**
     * 保存表索引配置
     */
    private TableIndexConfig saveTableIndex(Long appId, TableSchema schema) {
        // TODO: 保存到数据库
        return new TableIndexConfig();
    }
    
    /**
     * 向量化表结构
     */
    private void vectorizeTableSchema(TableIndexConfig config) {
        // 构建向量化文本
        String vectorText = buildVectorText(config);
        
        // 创建Document并存储
        Document document = new Document(vectorText);
        document.getMetadata().put("appId", config.getAppId());
        document.getMetadata().put("tableName", config.getTableName());
        document.getMetadata().put("indexId", config.getId());
        
        vectorStore.add(List.of(document));
        
        log.info("表结构向量化完成: {}", config.getTableName());
    }
    
    /**
     * 构建用于向量化的文本
     */
    private String buildVectorText(TableIndexConfig config) {
        StringBuilder text = new StringBuilder();
        text.append("表名: ").append(config.getTableName()).append("\n");
        text.append("表注释: ").append(config.getTableComment()).append("\n");
        text.append("业务描述: ").append(config.getBusinessDescription()).append("\n");
        text.append("表结构: ").append(config.getSchemaJson());
        return text.toString();
    }
    
    // 内部类
    private static class TableSchema {
        private String tableName;
        private String tableComment;
        private String schemaJson;
    }
}
