import React, { useEffect, useState } from "react";
import {
  Card,
  Tabs,
  Button,
  Space,
  message,
  PageHeader,
  Breadcrumb,
} from "antd";
import {
  ArrowLeftOutlined,
  DatabaseOutlined,
  TableOutlined,
  FileTextOutlined,
  BookOutlined,
  CommentOutlined,
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { getApplicationDetail, NL2SQLApplication } from "../../api/nl2sql";
import DataSourceManage from "./components/DataSourceManage";
import TableIndexManage from "./components/TableIndexManage";
import PromptManage from "./components/PromptManage";
import TerminologyManage from "./components/TerminologyManage";
import { useStyle } from "./style";

const NL2SQLAdminPage: React.FC = () => {
  const { styles } = useStyle();
  const navigate = useNavigate();
  const { appId } = useParams<{ appId: string }>();
  const [application, setApplication] = useState<NL2SQLApplication | null>(null);
  const [activeTab, setActiveTab] = useState("datasource");

  useEffect(() => {
    if (appId) {
      loadApplication(parseInt(appId));
    }
  }, [appId]);

  const loadApplication = async (id: number) => {
    try {
      const data = await getApplicationDetail(id);
      setApplication(data);
    } catch (error) {
      message.error("加载应用信息失败");
    }
  };

  // 去使用应用（跳转到对话页面）
  const handleUse = () => {
    navigate(`/chat?appId=${appId}`);
  };

  const tabItems = [
    {
      key: "datasource",
      label: (
        <span>
          <DatabaseOutlined />
          数据源配置
        </span>
      ),
      children: <DataSourceManage appId={parseInt(appId!)} />,
    },
    {
      key: "table-index",
      label: (
        <span>
          <TableOutlined />
          表索引管理
        </span>
      ),
      children: <TableIndexManage appId={parseInt(appId!)} />,
    },
    {
      key: "prompt",
      label: (
        <span>
          <FileTextOutlined />
          Prompt 配置
        </span>
      ),
      children: <PromptManage appId={parseInt(appId!)} />,
    },
    {
      key: "terminology",
      label: (
        <span>
          <BookOutlined />
          术语管理
        </span>
      ),
      children: <TerminologyManage appId={parseInt(appId!)} />,
    },
  ];

  return (
    <div className={styles.container}>
      <Card>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {/* 面包屑导航和操作按钮 */}
          <div className={styles.headerWrapper}>
            <Space>
              <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate("/nl2sql-apps")}
              >
                返回应用列表
              </Button>
              <Breadcrumb
                items={[
                  { title: "NL2SQL应用" },
                  { title: application?.appName || "应用管理" },
                ]}
              />
            </Space>
            <Button
              type="primary"
              icon={<CommentOutlined />}
              onClick={handleUse}
            >
              去使用
            </Button>
          </div>

          {/* 应用信息 */}
          {application && (
            <div className={styles.appInfo}>
              <h2>
                <DatabaseOutlined style={{ marginRight: 8, color: "#1890ff" }} />
                {application.appName}
              </h2>
              <p style={{ color: "#666", marginTop: 8 }}>
                {application.description || "暂无描述"}
              </p>
            </div>
          )}

          {/* 管理标签页 */}
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            size="large"
          />
        </Space>
      </Card>
    </div>
  );
};

export default NL2SQLAdminPage;
