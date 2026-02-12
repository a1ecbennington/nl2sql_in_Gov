package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
import com.alibaba.cloud.ai.application.nl2sql.engine.NL2SQLEngine;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * NL2SQL查询控制器
 * 
 * @author liuhongxing
 */
@Slf4j
@RestController
@RequestMapping("/api/nl2sql/query")
public class NL2SQLQueryController {
    
    @Autowired
    private NL2SQLEngine nl2sqlEngine;
    
    /**
     * 执行NL2SQL查询
     */
    @PostMapping("/execute")
    public Result<NL2SQLEngine.QueryResult> executeQuery(@RequestBody QueryRequest request) {
        log.info("收到NL2SQL查询请求: appId={}, query={}", 
                request.getAppId(), request.getQuery());
        
        // 构建引擎请求
        NL2SQLEngine.QueryRequest engineRequest = new NL2SQLEngine.QueryRequest();
        engineRequest.setAppId(request.getAppId());
        engineRequest.setUserId(request.getUserId());
        engineRequest.setQuery(request.getQuery());
        
        // 执行查询
        NL2SQLEngine.QueryResult result = nl2sqlEngine.executeQuery(engineRequest);
        
        if (result.isSuccess()) {
            return Result.success(result);
        } else {
            return Result.failed(result.getMessage());
        }
    }
    
    /**
     * 获取查询历史
     */
    @GetMapping("/history/{appId}")
    public Result<Object> getQueryHistory(
            @PathVariable Long appId,
            @RequestParam(required = false) String userId,
            @RequestParam(defaultValue = "1") Integer page,
            @RequestParam(defaultValue = "20") Integer pageSize) {
        // TODO: 实现查询历史获取
        return Result.success();
    }
    
    /**
     * 获取查询统计
     */
    @GetMapping("/statistics/{appId}")
    public Result<QueryStatistics> getStatistics(@PathVariable Long appId) {
        // TODO: 实现查询统计
        return Result.success(new QueryStatistics());
    }
    
    // ========== 请求/响应对象 ==========
    
    @Data
    public static class QueryRequest {
        private Long appId;
        private String userId;
        private String query;
    }
    
    @Data
    public static class QueryStatistics {
        private Long totalQueries;
        private Long successQueries;
        private Long failedQueries;
        private Double avgExecutionTime;
    }
}
