import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  message,
  Tag,
  Popconfirm,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import {
  getDataSourceList,
  createDataSource,
  updateDataSource,
  deleteDataSource,
  testDataSourceConnection,
  DataSourceConfig,
} from "../../../api/nl2sql";

interface DataSourceManageProps {
  appId: number;
}

const DataSourceManage: React.FC<DataSourceManageProps> = ({ appId }) => {
  const [dataSources, setDataSources] = useState<DataSourceConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingDs, setEditingDs] = useState<DataSourceConfig | null>(null);
  const [testLoading, setTestLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadDataSources();
  }, [appId]);

  const loadDataSources = async () => {
    setLoading(true);
    try {
      const data = await getDataSourceList(appId);
      setDataSources(data);
    } catch (error) {
      message.error("加载数据源列表失败");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (ds?: DataSourceConfig) => {
    if (ds) {
      setEditingDs(ds);
      form.setFieldsValue(ds);
    } else {
      setEditingDs(null);
      form.resetFields();
      form.setFieldsValue({ appId, status: 1, dsType: "MySQL", port: 3306 });
    }
    setModalVisible(true);
  };

  const handleTestConnection = async () => {
    try {
      const values = await form.validateFields();
      setTestLoading(true);
      const result = await testDataSourceConnection({ ...values, appId });
      if (result) {
        message.success("连接测试成功！");
      } else {
        message.error("连接测试失败，请检查配置");
      }
    } catch (error) {
      message.error("连接测试失败");
    } finally {
      setTestLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingDs) {
        await updateDataSource({ ...editingDs, ...values });
        message.success("更新成功");
      } else {
        await createDataSource({ ...values, appId });
        message.success("创建成功");
      }
      setModalVisible(false);
      loadDataSources();
    } catch (error) {
      message.error("保存失败");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteDataSource(id);
      message.success("删除成功");
      loadDataSources();
    } catch (error) {
      message.error("删除失败");
    }
  };

  const columns = [
    {
      title: "数据源名称",
      dataIndex: "dsName",
      key: "dsName",
    },
    {
      title: "数据库类型",
      dataIndex: "dsType",
      key: "dsType",
      render: (type: string) => <Tag color="blue">{type}</Tag>,
    },
    {
      title: "主机地址",
      dataIndex: "host",
      key: "host",
    },
    {
      title: "端口",
      dataIndex: "port",
      key: "port",
    },
    {
      title: "数据库名",
      dataIndex: "databaseName",
      key: "databaseName",
    },
    {
      title: "用户名",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      render: (status: number) =>
        status === 1 ? (
          <Tag icon={<CheckCircleOutlined />} color="success">
            启用
          </Tag>
        ) : (
          <Tag icon={<CloseCircleOutlined />} color="default">
            禁用
          </Tag>
        ),
    },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: DataSourceConfig) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个数据源吗？"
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
          新建数据源
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={dataSources}
        rowKey="id"
        loading={loading}
        pagination={false}
      />

      <Modal
        title={editingDs ? "编辑数据源" : "新建数据源"}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        width={700}
        footer={[
          <Button key="test" loading={testLoading} onClick={handleTestConnection}>
            测试连接
          </Button>,
          <Button key="cancel" onClick={() => setModalVisible(false)}>
            取消
          </Button>,
          <Button key="submit" type="primary" onClick={handleSave}>
            保存
          </Button>,
        ]}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="数据源名称"
            name="dsName"
            rules={[{ required: true, message: "请输入数据源名称" }]}
          >
            <Input placeholder="请输入数据源名称" />
          </Form.Item>

          <Form.Item
            label="数据库类型"
            name="dsType"
            rules={[{ required: true, message: "请选择数据库类型" }]}
          >
            <Select>
              <Select.Option value="MySQL">MySQL</Select.Option>
              <Select.Option value="PostgreSQL">PostgreSQL</Select.Option>
              <Select.Option value="Oracle">Oracle</Select.Option>
            </Select>
          </Form.Item>

          <Space style={{ width: "100%" }}>
            <Form.Item
              label="主机地址"
              name="host"
              rules={[{ required: true, message: "请输入主机地址" }]}
              style={{ flex: 1 }}
            >
              <Input placeholder="例如: localhost" />
            </Form.Item>

            <Form.Item
              label="端口"
              name="port"
              rules={[{ required: true, message: "请输入端口" }]}
            >
              <InputNumber placeholder="3306" min={1} max={65535} />
            </Form.Item>
          </Space>

          <Form.Item
            label="数据库名"
            name="databaseName"
            rules={[{ required: true, message: "请输入数据库名" }]}
          >
            <Input placeholder="请输入数据库名" />
          </Form.Item>

          <Space style={{ width: "100%" }}>
            <Form.Item
              label="用户名"
              name="username"
              rules={[{ required: true, message: "请输入用户名" }]}
              style={{ flex: 1 }}
            >
              <Input placeholder="请输入用户名" />
            </Form.Item>

            <Form.Item
              label="密码"
              name="password"
              rules={[{ required: !editingDs, message: "请输入密码" }]}
              style={{ flex: 1 }}
            >
              <Input.Password
                placeholder={editingDs ? "留空则不修改" : "请输入密码"}
              />
            </Form.Item>
          </Space>

          <Form.Item label="连接参数（JSON）" name="connectionParams">
            <Input.TextArea
              rows={3}
              placeholder='例如: {"useSSL": false, "serverTimezone": "UTC"}'
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DataSourceManage;
