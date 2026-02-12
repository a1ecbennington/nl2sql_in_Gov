import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  message,
  Tag,
  Popconfirm,
  Select,
  Tooltip,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SyncOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import {
  getTableIndexList,
  createTableIndex,
  updateTableIndex,
  deleteTableIndex,
  syncTableSchema,
  buildVectorIndex,
  getDatabaseTables,
  TableIndexConfig,
} from "../../../api/nl2sql";

interface TableIndexManageProps {
  appId: number;
}

const TableIndexManage: React.FC<TableIndexManageProps> = ({ appId }) => {
  const [tableIndexes, setTableIndexes] = useState<TableIndexConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingIndex, setEditingIndex] = useState<TableIndexConfig | null>(null);
  const [availableTables, setAvailableTables] = useState<string[]>([]);
  const [syncLoading, setSyncLoading] = useState<number | null>(null);
  const [buildLoading, setBuildLoading] = useState<number | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadTableIndexes();
    loadAvailableTables();
  }, [appId]);

  const loadTableIndexes = async () => {
    setLoading(true);
    try {
      const data = await getTableIndexList(appId);
      setTableIndexes(data);
    } catch (error) {
      message.error("加载表索引列表失败");
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableTables = async () => {
    try {
      const tables = await getDatabaseTables(appId);
      setAvailableTables(tables);
    } catch (error) {
      console.error("加载数据库表列表失败", error);
    }
  };

  const handleOpenModal = (index?: TableIndexConfig) => {
    if (index) {
      setEditingIndex(index);
      form.setFieldsValue(index);
    } else {
      setEditingIndex(null);
      form.resetFields();
      form.setFieldsValue({ appId, vectorIndexed: 0 });
    }
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingIndex) {
        await updateTableIndex({ ...editingIndex, ...values });
        message.success("更新成功");
      } else {
        await createTableIndex({ ...values, appId });
        message.success("创建成功");
      }
      setModalVisible(false);
      loadTableIndexes();
    } catch (error) {
      message.error("保存失败");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTableIndex(id);
      message.success("删除成功");
      loadTableIndexes();
    } catch (error) {
      message.error("删除失败");
    }
  };

  const handleSync = async (tableName: string) => {
    try {
      setSyncLoading(tableIndexes.find((t) => t.tableName === tableName)?.id || null);
      await syncTableSchema(appId, tableName);
      message.success("同步成功");
      loadTableIndexes();
    } catch (error) {
      message.error("同步失败");
    } finally {
      setSyncLoading(null);
    }
  };

  const handleBuildVector = async (id: number) => {
    try {
      setBuildLoading(id);
      await buildVectorIndex(id);
      message.success("向量索引构建成功");
      loadTableIndexes();
    } catch (error) {
      message.error("向量索引构建失败");
    } finally {
      setBuildLoading(null);
    }
  };

  const columns = [
    {
      title: "表名",
      dataIndex: "tableName",
      key: "tableName",
      render: (text: string) => <Tag color="cyan">{text}</Tag>,
    },
    {
      title: "表注释",
      dataIndex: "tableComment",
      key: "tableComment",
      ellipsis: true,
    },
    {
      title: "业务描述",
      dataIndex: "businessDescription",
      key: "businessDescription",
      ellipsis: true,
    },
    {
      title: "向量索引",
      dataIndex: "vectorIndexed",
      key: "vectorIndexed",
      render: (indexed: number) =>
        indexed === 1 ? (
          <Tag icon={<CheckCircleOutlined />} color="success">
            已构建
          </Tag>
        ) : (
          <Tag icon={<CloseCircleOutlined />} color="default">
            未构建
          </Tag>
        ),
    },
    {
      title: "索引时间",
      dataIndex: "indexTime",
      key: "indexTime",
      render: (time: string) => time?.substring(0, 19) || "-",
    },
    {
      title: "操作",
      key: "action",
      width: 300,
      render: (_: any, record: TableIndexConfig) => (
        <Space>
          <Tooltip title="同步表结构">
            <Button
              size="small"
              icon={<SyncOutlined />}
              loading={syncLoading === record.id}
              onClick={() => handleSync(record.tableName)}
            >
              同步
            </Button>
          </Tooltip>
          <Tooltip title="构建向量索引">
            <Button
              size="small"
              icon={<ThunderboltOutlined />}
              loading={buildLoading === record.id}
              onClick={() => handleBuildVector(record.id!)}
              disabled={record.vectorIndexed === 1}
            >
              构建索引
            </Button>
          </Tooltip>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个表索引吗？"
            onConfirm={() => handleDelete(record.id!)}
            okText="确定"
            cancelText="取消"
          >
            <Button size="small" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => handleOpenModal()}
        >
          新建表索引
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={tableIndexes}
        rowKey="id"
        loading={loading}
        pagination={false}
      />

      <Modal
        title={editingIndex ? "编辑表索引" : "新建表索引"}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="表名"
            name="tableName"
            rules={[{ required: true, message: "请选择或输入表名" }]}
          >
            {availableTables.length > 0 ? (
              <Select
                showSearch
                placeholder="请选择表名"
                options={availableTables.map((t) => ({ label: t, value: t }))}
              />
            ) : (
              <Input placeholder="请输入表名" />
            )}
          </Form.Item>

          <Form.Item label="表注释" name="tableComment">
            <Input placeholder="请输入表注释" />
          </Form.Item>

          <Form.Item
            label="业务描述"
            name="businessDescription"
            tooltip="详细描述这个表的业务含义，有助于AI理解"
          >
            <Input.TextArea
              rows={4}
              placeholder="例如：用户信息表，存储系统所有用户的基本信息，包括姓名、手机号、邮箱等"
            />
          </Form.Item>

          <Form.Item
            label="表结构JSON"
            name="schemaJson"
            tooltip="表的字段结构信息，JSON格式"
          >
            <Input.TextArea
              rows={6}
              placeholder='例如: [{"name": "id", "type": "bigint", "comment": "主键ID"}, ...]'
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TableIndexManage;
