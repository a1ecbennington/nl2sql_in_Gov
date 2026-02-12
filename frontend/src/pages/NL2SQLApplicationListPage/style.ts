import { createStyles } from "antd-style";

export const useStyle = createStyles(({ token, css }) => ({
  container: css`
    min-height: 100vh;
    background: ${token.colorBgLayout};
  `,
  topBar: css`
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 16px 24px;
    background: ${token.colorBgContainer};
    border-bottom: 1px solid ${token.colorBorderSecondary};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  `,
  content: css`
    padding: 24px;
  `,
  header: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
    padding: 24px;
    background: ${token.colorBgContainer};
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  `,
  title: css`
    margin: 0;
    font-size: 28px;
    font-weight: 600;
    color: ${token.colorText};
  `,
  subtitle: css`
    margin: 4px 0 0 0;
    font-size: 14px;
    color: ${token.colorTextSecondary};
  `,
  appCard: css`
    height: 100%;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }
    
    .ant-card-body {
      padding: 20px;
    }
    
    .ant-card-actions {
      background: ${token.colorBgContainer};
      border-top: 1px solid ${token.colorBorderSecondary};
      
      > li {
        margin: 8px 0;
      }
    }
  `,
  cardHeader: css`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 12px;
  `,
  cardTitle: css`
    font-size: 18px;
    font-weight: 600;
    color: ${token.colorText};
  `,
  cardCode: css`
    margin-bottom: 12px;
  `,
  cardDescription: css`
    min-height: 60px;
    margin-bottom: 12px;
    color: ${token.colorTextSecondary};
    font-size: 14px;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  `,
  cardFooter: css`
    padding-top: 12px;
    border-top: 1px solid ${token.colorBorderSecondary};
    font-size: 12px;
    color: ${token.colorTextTertiary};
  `,
  pagination: css`
    display: flex;
    justify-content: center;
    margin-top: 32px;
    padding: 24px;
    background: ${token.colorBgContainer};
    border-radius: 8px;
  `,
}));
