package com.alibaba.cloud.ai.application.nl2sql.controller;

import com.alibaba.cloud.ai.application.entity.result.Result;
import com.alibaba.cloud.ai.application.nl2sql.entity.Terminology;
import com.alibaba.cloud.ai.application.nl2sql.service.TerminologyManageService;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 专业术语管理控制器
 * 
 * @author liuhongxing
 */
@Slf4j
@RestController
@RequestMapping("/api/nl2sql/terminology")
public class TerminologyManageController {
    
    @Autowired
    private TerminologyManageService terminologyManageService;
    
    /**
     * 添加术语
     */
    @PostMapping("/add")
    public Result<Terminology> addTerminology(@RequestBody Terminology terminology) {
        log.info("添加术语: appId={}, term={}", 
                terminology.getAppId(), terminology.getTerm());
        Terminology created = terminologyManageService.addTerminology(terminology);
        return Result.success(created);
    }
    
    /**
     * 批量导入术语
     */
    @PostMapping("/batch-import")
    public Result<Integer> batchImport(@RequestBody BatchImportRequest request) {
        log.info("批量导入术语: appId={}, count={}", 
                request.getAppId(), request.getTerminologies().size());
        int count = terminologyManageService.batchImport(
                request.getAppId(), request.getTerminologies());
        return Result.success(count);
    }
    
    /**
     * 更新术语
     */
    @PutMapping("/update")
    public Result<Terminology> updateTerminology(@RequestBody Terminology terminology) {
        log.info("更新术语: id={}", terminology.getId());
        Terminology updated = terminologyManageService.updateTerminology(terminology);
        return Result.success(updated);
    }
    
    /**
     * 删除术语
     */
    @DeleteMapping("/delete/{id}")
    public Result<Void> deleteTerminology(@PathVariable Long id) {
        log.info("删除术语: {}", id);
        terminologyManageService.deleteTerminology(id);
        return Result.success();
    }
    
    /**
     * 获取应用的术语列表
     */
    @GetMapping("/list/{appId}")
    public Result<List<Terminology>> listTerminologies(@PathVariable Long appId) {
        List<Terminology> terminologies = terminologyManageService.listByAppId(appId);
        return Result.success(terminologies);
    }
    
    /**
     * 搜索术语
     */
    @GetMapping("/search/{appId}")
    public Result<List<Terminology>> searchTerminologies(
            @PathVariable Long appId,
            @RequestParam String keyword) {
        List<Terminology> terminologies = 
                terminologyManageService.searchByKeyword(appId, keyword);
        return Result.success(terminologies);
    }
    
    // ========== 请求对象 ==========
    
    @Data
    public static class BatchImportRequest {
        private Long appId;
        private List<TerminologyItem> terminologies;
    }
    
    @Data
    public static class TerminologyItem {
        private String term;
        private String standardTerm;
        private String description;
        private String relatedTables;
        private String relatedFields;
    }
}
