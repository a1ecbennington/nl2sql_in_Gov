import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  message,
  Tag,
  Popconfirm,
  Row,
  Col,
  Pagination,
  Empty,
  Tooltip,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SettingOutlined,
  DatabaseOutlined,
  CommentOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  BulbOutlined,
  BulbFilled,
  GithubOutlined,
  LinkOutlined,
  SnippetsOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import {
  getApplicationList,
  createApplication,
  updateApplication,
  deleteApplication,
  updateApplicationStatus,
  NL2SQLApplication,
} from "../../api/nl2sql";
import { useStyle } from "./style";
import { useTheme } from "../../hooks/useTheme";

const NL2SQLApplicationListPage: React.FC = () => {
  const { styles } = useStyle();
  const navigate = useNavigate();
  const { actualTheme, toggleTheme } = useTheme();
  const isDark = actualTheme === "dark";
  const [applications, setApplications] = useState<NL2SQLApplication[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingApp, setEditingApp] = useState<NL2SQLApplication | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [form] = Form.useForm();

  // 加载应用列表
  const loadApplications = async () => {
    setLoading(true);
    try {
      const data = await getApplicationList();
      setApplications(data);
    } catch (error) {
      message.error("加载应用列表失败");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  // 打开新建/编辑对话框
  const handleOpenModal = (app?: NL2SQLApplication) => {
    if (app) {
      setEditingApp(app);
      form.setFieldsValue(app);
    } else {
      setEditingApp(null);
      form.resetFields();
      // 新建应用时设置默认值
      form.setFieldsValue({ 
        status: 1,
        dsType: 'MySQL',
        port: 3306
      });
    }
    setModalVisible(true);
  };

  // 保存应用
  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editingApp) {
        await updateApplication({ ...editingApp, ...values });
        message.success("更新成功");
        setModalVisible(false);
        loadApplications();
      } else {
        const newApp = await createApplication(values);
        message.success("创建成功");
        setModalVisible(false);
        // 新建应用后跳转到后台管理页面
        navigate(`/nl2sql-admin/${newApp.id}`);
      }
    } catch (error) {
      message.error("保存失败");
    }
  };

  // 删除应用
  const handleDelete = async (id: number) => {
    try {
      await deleteApplication(id);
      message.success("删除成功");
      loadApplications();
    } catch (error) {
      message.error("删除失败");
    }
  };

  // 切换应用状态
  const handleToggleStatus = async (id: number, status: number) => {
    try {
      await updateApplicationStatus(id, status ? 0 : 1);
      message.success("状态更新成功");
      loadApplications();
    } catch (error) {
      message.error("状态更新失败");
    }
  };

  // 进入应用管理后台
  const handleManage = (app: NL2SQLApplication) => {
    navigate(`/nl2sql-admin/${app.id}`);
  };

  // 去使用应用（跳转到对话页面）
  const handleUse = (app: NL2SQLApplication) => {
    navigate(`/chat?appId=${app.id}`);
  };

  // 计算当前页显示的应用
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentApplications = applications.slice(startIndex, endIndex);

  return (
    <div className={styles.container}>
      {/* 顶部工具栏 */}
      <div className={styles.topBar}>
        <Space>
          <Tooltip title={isDark ? "切换到亮色模式" : "切换到暗色模式"}>
            <Button
              icon={isDark ? <BulbFilled /> : <BulbOutlined />}
              onClick={toggleTheme}
            />
          </Tooltip>
          <Tooltip title="spring-ai-alibaba-examples">
            <a
              href="https://github.com/springaialibaba/spring-ai-alibaba-examples"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button icon={<SnippetsOutlined />} />
            </a>
          </Tooltip>
          <Tooltip title="spring-ai-alibaba">
            <a
              href="https://github.com/alibaba/spring-ai-alibaba"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button icon={<GithubOutlined />} />
            </a>
          </Tooltip>
          <Tooltip title="官方文档">
            <a
              href="https://java2ai.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button icon={<LinkOutlined />} />
            </a>
          </Tooltip>
        </Space>
      </div>

      {/* 内容区域 */}
      <div className={styles.content}>
      <div className={styles.header}>
        <Space>
          <DatabaseOutlined style={{ fontSize: 32, color: "#1890ff" }} />
          <div>
            <h1 className={styles.title}>NL2SQL 应用中心</h1>
            <p className={styles.subtitle}>创建和管理您的自然语言转SQL应用</p>
          </div>
        </Space>
        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => handleOpenModal()}
        >
          新建应用
        </Button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "100px 0" }}>
          <Space direction="vertical" size="large">
            <DatabaseOutlined style={{ fontSize: 64, color: "#1890ff" }} spin />
            <span>加载中...</span>
          </Space>
        </div>
      ) : currentApplications.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="暂无应用，点击上方按钮创建第一个应用"
          style={{ padding: "100px 0" }}
        />
      ) : (
        <>
          <Row gutter={[24, 24]}>
            {currentApplications.map((app) => (
              <Col key={app.id} xs={24} sm={12} md={12} lg={8} xl={6}>
                <Card
                  className={styles.appCard}
                  hoverable
                  actions={[
                    <Button
                      type="link"
                      icon={<CommentOutlined />}
                      onClick={() => handleUse(app)}
                    >
                      去使用
                    </Button>,
                    <Button
                      type="link"
                      icon={<SettingOutlined />}
                      onClick={() => handleManage(app)}
                    >
                      去管理
                    </Button>,
                  ]}
                >
                  <div className={styles.cardHeader}>
                    <Space>
                      <DatabaseOutlined
                        style={{ fontSize: 24, color: "#1890ff" }}
                      />
                      <div className={styles.cardTitle}>{app.appName}</div>
                    </Space>
                    <Space size={4}>
                      {app.status === 1 ? (
                        <Tag icon={<CheckCircleOutlined />} color="success">
                          启用
                        </Tag>
                      ) : (
                        <Tag icon={<CloseCircleOutlined />} color="default">
                          禁用
                        </Tag>
                      )}
                      <Popconfirm
                        title="确定要删除这个应用吗？"
                        onConfirm={() => handleDelete(app.id!)}
                        okText="确定"
                        cancelText="取消"
                      >
                        <Button
                          type="text"
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                        />
                      </Popconfirm>
                      <Button
                        type="text"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => handleOpenModal(app)}
                      />
                    </Space>
                  </div>
                  <div className={styles.cardCode}>
                    <Tag color="blue">{app.appCode}</Tag>
                  </div>
                  <div className={styles.cardDescription}>
                    {app.description || "暂无描述"}
                  </div>
                  <div className={styles.cardFooter}>
                    创建于 {app.createdTime?.substring(0, 10) || "-"}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          {applications.length > pageSize && (
            <div className={styles.pagination}>
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={applications.length}
                onChange={setCurrentPage}
                showTotal={(total) => `共 ${total} 个应用`}
                showSizeChanger={false}
              />
            </div>
          )}
        </>
      )}
      </div>

      <Modal
        title={editingApp ? "编辑应用" : "新建应用"}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          {editingApp ? (
            // 编辑模式：显示应用基本信息
            <>
              <Form.Item
                label="应用名称"
                name="appName"
                rules={[{ required: true, message: "请输入应用名称" }]}
              >
                <Input placeholder="请输入应用名称" />
              </Form.Item>
              <Form.Item
                label="应用编码"
                name="appCode"
              >
                <Input disabled placeholder="应用编码（自动生成）" />
              </Form.Item>
              <Form.Item label="应用描述" name="description">
                <Input.TextArea
                  rows={4}
                  placeholder="请输入应用描述"
                />
              </Form.Item>
              <Form.Item
                label="状态"
                name="status"
                valuePropName="checked"
                getValueFromEvent={(checked) => (checked ? 1 : 0)}
                getValueProps={(value) => ({ checked: value === 1 })}
              >
                <Switch checkedChildren="启用" unCheckedChildren="禁用" />
              </Form.Item>
            </>
          ) : (
            // 新建模式：显示数据库连接信息
            <>
              <Form.Item
                label="应用名称"
                name="appName"
                rules={[{ required: true, message: "请输入应用名称" }]}
              >
                <Input placeholder="例如：销售数据分析" />
              </Form.Item>
              <Form.Item
                label="数据库类型"
                name="dsType"
                rules={[{ required: true, message: "请选择数据库类型" }]}
              >
                <Select placeholder="请选择数据库类型">
                  <Select.Option value="MySQL">MySQL</Select.Option>
                  <Select.Option value="PostgreSQL">PostgreSQL</Select.Option>
                  <Select.Option value="Oracle">Oracle</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item
                label="数据库地址"
                name="host"
                rules={[{ required: true, message: "请输入数据库地址" }]}
              >
                <Input placeholder="例如：localhost 或 192.168.1.100" />
              </Form.Item>
              <Form.Item
                label="端口"
                name="port"
                rules={[{ required: true, message: "请输入端口" }]}
              >
                <InputNumber
                  placeholder="例如：3306"
                  min={1}
                  max={65535}
                  style={{ width: '100%' }}
                />
              </Form.Item>
              <Form.Item
                label="数据库名"
                name="databaseName"
                rules={[{ required: true, message: "请输入数据库名" }]}
              >
                <Input placeholder="例如：sales_db" />
              </Form.Item>
              <Form.Item
                label="用户名"
                name="username"
                rules={[{ required: true, message: "请输入用户名" }]}
              >
                <Input placeholder="例如：root" />
              </Form.Item>
              <Form.Item
                label="密码"
                name="password"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password placeholder="请输入数据库密码" />
              </Form.Item>
              <Form.Item label="应用描述" name="description">
                <Input.TextArea
                  rows={3}
                  placeholder="请输入应用描述（可选）"
                />
              </Form.Item>
            </>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default NL2SQLApplicationListPage;
