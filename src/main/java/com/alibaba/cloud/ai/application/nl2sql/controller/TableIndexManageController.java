package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
import com.alibaba.cloud.ai.application.nl2sql.entity.TableIndexConfig;
import com.alibaba.cloud.ai.application.nl2sql.service.TableIndexManageService;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 表索引管理控制器
 * 
 * @author liuhongxing
 */
@Slf4j
@RestController
@RequestMapping("/api/nl2sql/table-index")
public class TableIndexManageController {
    
    @Autowired
    private TableIndexManageService tableIndexManageService;
    
    /**
     * 扫描数据库获取所有表
     */
    @GetMapping("/scan/{appId}")
    public Result<List<TableInfo>> scanTables(@PathVariable Long appId) {
        log.info("扫描应用数据库表: appId={}", appId);
        List<TableInfo> tables = tableIndexManageService.scanDatabaseTables(appId);
        return Result.success(tables);
    }
    
    /**
     * 为表建立索引（向量化）
     */
    @PostMapping("/build")
    public Result<Void> buildIndex(@RequestBody BuildIndexRequest request) {
        log.info("为表建立索引: appId={}, tables={}", 
                request.getAppId(), request.getTableNames());
        tableIndexManageService.buildTableIndex(request.getAppId(), request.getTableNames());
        return Result.success();
    }
    
    /**
     * 更新表的业务描述
     */
    @PutMapping("/update-description")
    public Result<Void> updateDescription(@RequestBody TableIndexConfig config) {
        log.info("更新表业务描述: id={}, tableName={}", 
                config.getId(), config.getTableName());
        tableIndexManageService.updateBusinessDescription(
                config.getId(), config.getBusinessDescription());
        return Result.success();
    }
    
    /**
     * 获取应用的表索引列表
     */
    @GetMapping("/list/{appId}")
    public Result<List<TableIndexConfig>> listTableIndexes(@PathVariable Long appId) {
        List<TableIndexConfig> indexes = tableIndexManageService.listByAppId(appId);
        return Result.success(indexes);
    }
    
    /**
     * 删除表索引
     */
    @DeleteMapping("/delete/{id}")
    public Result<Void> deleteIndex(@PathVariable Long id) {
        log.info("删除表索引: {}", id);
        tableIndexManageService.deleteTableIndex(id);
        return Result.success();
    }
    
    /**
     * 重建表索引
     */
    @PostMapping("/rebuild/{id}")
    public Result<Void> rebuildIndex(@PathVariable Long id) {
        log.info("重建表索引: {}", id);
        tableIndexManageService.rebuildTableIndex(id);
        return Result.success();
    }
    
    // ========== 请求/响应对象 ==========
    
    @Data
    public static class BuildIndexRequest {
        private Long appId;
        private List<String> tableNames;
    }
    
    @Data
    public static class TableInfo {
        private String tableName;
        private String tableComment;
        private Integer columnCount;
        private Boolean indexed;
    }
}
