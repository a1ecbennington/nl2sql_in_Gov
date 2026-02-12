import { createStyles } from "antd-style";

export const useStyle = createStyles(({ token, css }) => ({
  container: css`
    padding: 24px;
    min-height: 100vh;
    background: ${token.colorBgLayout};
  `,
  headerWrapper: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,
  appInfo: css`
    padding: 16px 0;
    border-bottom: 1px solid ${token.colorBorder};
    
    h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
  `,
}));
