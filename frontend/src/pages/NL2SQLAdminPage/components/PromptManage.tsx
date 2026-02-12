import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  message,
  Tag,
  Row,
  Col,
  Typography,
} from "antd";
import {
  EditOutlined,
  SaveOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import {
  getPromptTemplateList,
  getPromptTemplateByType,
  updatePromptTemplate,
  PromptTemplateConfig,
} from "../../../api/nl2sql";

const { TextArea } = Input;
const { Title, Paragraph, Text } = Typography;

interface PromptManageProps {
  appId: number;
}

const PROMPT_TYPES = [
  {
    value: "INTENT",
    label: "意图理解",
    description: "理解用户的查询意图，判断是否需要查询数据库",
    color: "blue",
  },
  {
    value: "TABLE_SELECT",
    label: "表选择",
    description: "根据用户问题选择相关的数据库表",
    color: "green",
  },
  {
    value: "SQL_GENERATE",
    label: "SQL生成",
    description: "根据用户问题和表结构生成SQL查询语句",
    color: "orange",
  },
  {
    value: "CHART_RECOMMEND",
    label: "图表推荐",
    description: "根据查询结果推荐合适的图表类型",
    color: "purple",
  },
];

const PromptManage: React.FC<PromptManageProps> = ({ appId }) => {
  const [selectedType, setSelectedType] = useState("INTENT");
  const [currentPrompt, setCurrentPrompt] = useState<PromptTemplateConfig | null>(null);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadPromptByType(selectedType);
  }, [appId, selectedType]);

  const loadPromptByType = async (type: string) => {
    setLoading(true);
    try {
      const data = await getPromptTemplateByType(appId, type);
      setCurrentPrompt(data);
      form.setFieldsValue(data);
    } catch (error) {
      console.error("加载Prompt模板失败", error);
      // 如果没有找到，创建一个空的
      const emptyPrompt: PromptTemplateConfig = {
        appId,
        templateType: type,
        templateName: PROMPT_TYPES.find((t) => t.value === type)?.label || type,
        templateContent: "",
        isDefault: 0,
      };
      setCurrentPrompt(emptyPrompt);
      form.setFieldsValue(emptyPrompt);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      await updatePromptTemplate({
        ...currentPrompt,
        ...values,
      });
      message.success("保存成功");
      setEditing(false);
      loadPromptByType(selectedType);
    } catch (error) {
      message.error("保存失败");
    }
  };

  const handleReset = () => {
    form.setFieldsValue(currentPrompt);
    setEditing(false);
  };

  const currentTypeInfo = PROMPT_TYPES.find((t) => t.value === selectedType);

  return (
    <div>
      <Row gutter={16}>
        {/* 左侧：Prompt类型选择 */}
        <Col span={6}>
          <Card title="Prompt 类型" size="small">
            <Space direction="vertical" style={{ width: "100%" }}>
              {PROMPT_TYPES.map((type) => (
                <Card
                  key={type.value}
                  size="small"
                  hoverable
                  style={{
                    cursor: "pointer",
                    border:
                      selectedType === type.value
                        ? "2px solid #1890ff"
                        : "1px solid #d9d9d9",
                  }}
                  onClick={() => setSelectedType(type.value)}
                >
                  <Space direction="vertical" size={4}>
                    <Tag color={type.color}>{type.label}</Tag>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {type.description}
                    </Text>
                  </Space>
                </Card>
              ))}
            </Space>
          </Card>
        </Col>

        {/* 右侧：Prompt编辑器 */}
        <Col span={18}>
          <Card
            title={
              <Space>
                <Tag color={currentTypeInfo?.color}>{currentTypeInfo?.label}</Tag>
                <span>{currentTypeInfo?.description}</span>
              </Space>
            }
            extra={
              <Space>
                {editing ? (
                  <>
                    <Button icon={<ReloadOutlined />} onClick={handleReset}>
                      重置
                    </Button>
                    <Button
                      type="primary"
                      icon={<SaveOutlined />}
                      onClick={handleSave}
                    >
                      保存
                    </Button>
                  </>
                ) : (
                  <Button
                    type="primary"
                    icon={<EditOutlined />}
                    onClick={() => setEditing(true)}
                  >
                    编辑
                  </Button>
                )}
              </Space>
            }
            loading={loading}
          >
            <Form form={form} layout="vertical">
              <Form.Item
                label="模板名称"
                name="templateName"
                rules={[{ required: true, message: "请输入模板名称" }]}
              >
                <Input
                  placeholder="请输入模板名称"
                  disabled={!editing}
                />
              </Form.Item>

              <Form.Item
                label="Prompt 内容"
                name="templateContent"
                rules={[{ required: true, message: "请输入Prompt内容" }]}
                tooltip="支持使用变量占位符，如 {user_question}, {table_schema} 等"
              >
                <TextArea
                  rows={15}
                  placeholder="请输入Prompt模板内容，可以使用变量占位符"
                  disabled={!editing}
                  style={{ fontFamily: "monospace" }}
                />
              </Form.Item>

              <Form.Item
                label="变量定义（JSON）"
                name="variables"
                tooltip="定义Prompt中使用的变量及其说明"
              >
                <TextArea
                  rows={4}
                  placeholder='例如: {"user_question": "用户的问题", "table_schema": "表结构信息"}'
                  disabled={!editing}
                  style={{ fontFamily: "monospace" }}
                />
              </Form.Item>
            </Form>

            {/* 使用说明 */}
            <Card
              size="small"
              title="💡 使用说明"
              style={{ marginTop: 16, background: "#f6f8fa" }}
            >
              <Paragraph style={{ marginBottom: 8 }}>
                <Text strong>变量占位符：</Text>在Prompt中使用 {"{变量名}"} 的形式引用变量
              </Paragraph>
              <Paragraph style={{ marginBottom: 8 }}>
                <Text strong>常用变量：</Text>
                <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                  <li><Text code>{"{user_question}"}</Text> - 用户的原始问题</li>
                  <li><Text code>{"{table_schema}"}</Text> - 相关表的结构信息</li>
                  <li><Text code>{"{terminology}"}</Text> - 专业术语词典</li>
                  <li><Text code>{"{history}"}</Text> - 历史对话上下文</li>
                </ul>
              </Paragraph>
            </Card>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PromptManage;
