import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  message,
  Popconfirm,
  Upload,
  Tag,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import {
  getTerminologyList,
  createTerminology,
  updateTerminology,
  deleteTerminology,
  batchImportTerminology,
  Terminology,
} from "../../../api/nl2sql";

interface TerminologyManageProps {
  appId: number;
}

const TerminologyManage: React.FC<TerminologyManageProps> = ({ appId }) => {
  const [terminologies, setTerminologies] = useState<Terminology[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTerm, setEditingTerm] = useState<Terminology | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadTerminologies();
  }, [appId]);

  const loadTerminologies = async () => {
    setLoading(true);
    try {
      const data = await getTerminologyList(appId);
      setTerminologies(data);
    } catch (error) {
      message.error("加载术语列表失败");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (term?: Terminology) => {
    if (term) {
      setEditingTerm(term);
      form.setFieldsValue(term);
    } else {
      setEditingTerm(null);
      form.resetFields();
      form.setFieldsValue({ appId });
    }
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingTerm) {
        await updateTerminology({ ...editingTerm, ...values });
        message.success("更新成功");
      } else {
        await createTerminology({ ...values, appId });
        message.success("创建成功");
      }
      setModalVisible(false);
      loadTerminologies();
    } catch (error) {
      message.error("保存失败");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTerminology(id);
      message.success("删除成功");
      loadTerminologies();
    } catch (error) {
      message.error("删除失败");
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(terminologies, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `terminology_${appId}_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    message.success("导出成功");
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        await batchImportTerminology(appId, data);
        message.success("导入成功");
        loadTerminologies();
      } catch (error) {
        message.error("导入失败，请检查文件格式");
      }
    };
    reader.readAsText(file);
    return false; // 阻止自动上传
  };

  const columns = [
    {
      title: "术语",
      dataIndex: "term",
      key: "term",
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "标准术语",
      dataIndex: "standardTerm",
      key: "standardTerm",
      render: (text: string) => <Tag color="green">{text}</Tag>,
    },
    {
      title: "说明",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
    },
    {
      title: "关联表",
      dataIndex: "relatedTables",
      key: "relatedTables",
      render: (text: string) =>
        text ? (
          <Space size={4}>
            {text.split(",").map((t, i) => (
              <Tag key={i} color="cyan">
                {t.trim()}
              </Tag>
            ))}
          </Space>
        ) : (
          "-"
        ),
    },
    {
      title: "关联字段",
      dataIndex: "relatedFields",
      key: "relatedFields",
      render: (text: string) =>
        text ? (
          <Space size={4}>
            {text.split(",").map((f, i) => (
              <Tag key={i} color="purple">
                {f.trim()}
              </Tag>
            ))}
          </Space>
        ) : (
          "-"
        ),
    },
    {
      title: "操作",
      key: "action",
      width: 150,
      render: (_: any, record: Terminology) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个术语吗？"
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
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleOpenModal()}
          >
            新建术语
          </Button>
          <Upload beforeUpload={handleImport} showUploadList={false}>
            <Button icon={<UploadOutlined />}>批量导入</Button>
          </Upload>
          <Button icon={<DownloadOutlined />} onClick={handleExport}>
            导出术语
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={terminologies}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showTotal: (total) => `共 ${total} 条术语`,
        }}
      />

      <Modal
        title={editingTerm ? "编辑术语" : "新建术语"}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="术语"
            name="term"
            rules={[{ required: true, message: "请输入术语" }]}
            tooltip="用户可能使用的说法"
          >
            <Input placeholder="例如：销售额、营业额" />
          </Form.Item>

          <Form.Item
            label="标准术语"
            name="standardTerm"
            rules={[{ required: true, message: "请输入标准术语" }]}
            tooltip="数据库中的标准字段名或表名"
          >
            <Input placeholder="例如：sales_amount" />
          </Form.Item>

          <Form.Item
            label="术语说明"
            name="description"
            tooltip="详细说明这个术语的含义和用法"
          >
            <Input.TextArea
              rows={3}
              placeholder="例如：表示商品销售的总金额，单位为元"
            />
          </Form.Item>

          <Form.Item
            label="关联表名"
            name="relatedTables"
            tooltip="多个表名用英文逗号分隔"
          >
            <Input placeholder="例如：orders, sales_records" />
          </Form.Item>

          <Form.Item
            label="关联字段"
            name="relatedFields"
            tooltip="多个字段名用英文逗号分隔"
          >
            <Input placeholder="例如：amount, total_price" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TerminologyManage;
