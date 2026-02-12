import { BASE_URL } from "../const";

// ==================== 应用管理 ====================

export interface NL2SQLApplication {
  id?: number;
  appName: string;
  appCode?: string; // 改为可选，后端自动生成
  description?: string;
  status?: number; // 0-禁用 1-启用
  // 数据库连接信息（新建应用时使用）
  dsType?: string; // MySQL/PostgreSQL/Oracle
  host?: string;
  port?: number;
  databaseName?: string;
  username?: string;
  password?: string;
  createdBy?: string;
  createdTime?: string;
  updatedTime?: string;
}

// 获取应用列表
export const getApplicationList = async (): Promise<NL2SQLApplication[]> => {
  const response = await fetch(`${BASE_URL}/nl2sql/application/list`);
  const result = await response.json();
  return result.data || [];
};

// 获取应用详情
export const getApplicationDetail = async (id: number): Promise<NL2SQLApplication> => {
  const response = await fetch(`${BASE_URL}/nl2sql/application/detail/${id}`);
  const result = await response.json();
  return result.data;
};

// 创建应用
export const createApplication = async (data: NL2SQLApplication): Promise<NL2SQLApplication> => {
  const response = await fetch(`${BASE_URL}/nl2sql/application/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 更新应用
export const updateApplication = async (data: NL2SQLApplication): Promise<NL2SQLApplication> => {
  const response = await fetch(`${BASE_URL}/nl2sql/application/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 删除应用
export const deleteApplication = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/application/delete/${id}`, {
    method: "DELETE",
  });
};

// 更新应用状态
export const updateApplicationStatus = async (id: number, status: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/application/status/${id}/${status}`, {
    method: "PUT",
  });
};

// ==================== 数据源管理 ====================

export interface DataSourceConfig {
  id?: number;
  appId: number;
  dsName: string;
  dsType: string; // MySQL/PostgreSQL/Oracle
  host: string;
  port: number;
  databaseName: string;
  username: string;
  password: string;
  connectionParams?: string;
  status: number;
  createdTime?: string;
  updatedTime?: string;
}

// 获取数据源列表
export const getDataSourceList = async (appId: number): Promise<DataSourceConfig[]> => {
  const response = await fetch(`${BASE_URL}/nl2sql/datasource/list/${appId}`);
  const result = await response.json();
  return result.data || [];
};

// 创建数据源
export const createDataSource = async (data: DataSourceConfig): Promise<DataSourceConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/datasource/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 更新数据源
export const updateDataSource = async (data: DataSourceConfig): Promise<DataSourceConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/datasource/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 删除数据源
export const deleteDataSource = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/datasource/delete/${id}`, {
    method: "DELETE",
  });
};

// 测试数据源连接
export const testDataSourceConnection = async (data: DataSourceConfig): Promise<boolean> => {
  const response = await fetch(`${BASE_URL}/nl2sql/datasource/test`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 获取数据库表列表
export const getDatabaseTables = async (appId: number): Promise<string[]> => {
  const response = await fetch(`${BASE_URL}/nl2sql/datasource/tables/${appId}`);
  const result = await response.json();
  return result.data || [];
};

// ==================== 表索引管理 ====================

export interface TableIndexConfig {
  id?: number;
  appId: number;
  tableName: string;
  tableComment?: string;
  businessDescription?: string;
  schemaJson?: string;
  vectorIndexed: number; // 0-否 1-是
  vectorId?: string;
  indexTime?: string;
  createdTime?: string;
  updatedTime?: string;
}

// 获取表索引列表
export const getTableIndexList = async (appId: number): Promise<TableIndexConfig[]> => {
  const response = await fetch(`${BASE_URL}/nl2sql/table-index/list/${appId}`);
  const result = await response.json();
  return result.data || [];
};

// 创建表索引
export const createTableIndex = async (data: TableIndexConfig): Promise<TableIndexConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/table-index/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 更新表索引
export const updateTableIndex = async (data: TableIndexConfig): Promise<TableIndexConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/table-index/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 删除表索引
export const deleteTableIndex = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/table-index/delete/${id}`, {
    method: "DELETE",
  });
};

// 同步表结构
export const syncTableSchema = async (appId: number, tableName: string): Promise<TableIndexConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/table-index/sync/${appId}/${tableName}`, {
    method: "POST",
  });
  const result = await response.json();
  return result.data;
};

// 构建向量索引
export const buildVectorIndex = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/table-index/build-vector/${id}`, {
    method: "POST",
  });
};

// ==================== Prompt模板管理 ====================

export interface PromptTemplateConfig {
  id?: number;
  appId: number;
  templateType: string; // INTENT/TABLE_SELECT/SQL_GENERATE/CHART_RECOMMEND
  templateName: string;
  templateContent: string;
  variables?: string;
  isDefault: number; // 0-否 1-是
  createdTime?: string;
  updatedTime?: string;
}

// 获取Prompt模板列表
export const getPromptTemplateList = async (appId: number): Promise<PromptTemplateConfig[]> => {
  const response = await fetch(`${BASE_URL}/nl2sql/prompt/list/${appId}`);
  const result = await response.json();
  return result.data || [];
};

// 根据类型获取Prompt模板
export const getPromptTemplateByType = async (appId: number, type: string): Promise<PromptTemplateConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/prompt/get/${appId}/${type}`);
  const result = await response.json();
  return result.data;
};

// 创建Prompt模板
export const createPromptTemplate = async (data: PromptTemplateConfig): Promise<PromptTemplateConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/prompt/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 更新Prompt模板
export const updatePromptTemplate = async (data: PromptTemplateConfig): Promise<PromptTemplateConfig> => {
  const response = await fetch(`${BASE_URL}/nl2sql/prompt/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 删除Prompt模板
export const deletePromptTemplate = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/prompt/delete/${id}`, {
    method: "DELETE",
  });
};

// ==================== 术语管理 ====================

export interface Terminology {
  id?: number;
  appId: number;
  term: string;
  standardTerm: string;
  description?: string;
  relatedTables?: string;
  relatedFields?: string;
  createdTime?: string;
  updatedTime?: string;
}

// 获取术语列表
export const getTerminologyList = async (appId: number): Promise<Terminology[]> => {
  const response = await fetch(`${BASE_URL}/nl2sql/terminology/list/${appId}`);
  const result = await response.json();
  return result.data || [];
};

// 创建术语
export const createTerminology = async (data: Terminology): Promise<Terminology> => {
  const response = await fetch(`${BASE_URL}/nl2sql/terminology/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 更新术语
export const updateTerminology = async (data: Terminology): Promise<Terminology> => {
  const response = await fetch(`${BASE_URL}/nl2sql/terminology/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  return result.data;
};

// 删除术语
export const deleteTerminology = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/terminology/delete/${id}`, {
    method: "DELETE",
  });
};

// 批量导入术语
export const batchImportTerminology = async (appId: number, data: Terminology[]): Promise<void> => {
  await fetch(`${BASE_URL}/nl2sql/terminology/batch-import/${appId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};
