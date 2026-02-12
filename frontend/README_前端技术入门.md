# 前端技术入门指南（面向后端开发者）

> 本文档专为后端开发工程师编写，帮助你快速了解本项目的前端技术栈和运行方式。

---

## 📚 目录

1. [技术栈概览](#技术栈概览)
2. [项目是如何运行的](#项目是如何运行的)
3. [项目结构](#项目结构)
4. [核心技术详解](#核心技术详解)
5. [如何启动项目](#如何启动项目)
6. [前后端交互方式](#前后端交互方式)
7. [常用开发命令](#常用开发命令)
8. [后端开发者需要了解的前端概念](#后端开发者需要了解的前端概念)

---

## 🎯 技术栈概览

### 核心技术

| 技术 | 版本 | 作用 | 类比（后端） |
|------|------|------|-------------|
| **React** | 18.3.1 | UI 框架 | 类似 Spring MVC 的视图层 |
| **TypeScript** | 5.7.3 | 类型安全的 JavaScript | 类似 Java 的类型系统 |
| **Vite** | 6.0.5 | 构建工具 | 类似 Maven/Gradle |
| **Ant Design** | 5.23.0 | UI 组件库 | 类似 Bootstrap |
| **React Router** | 7.4.1 | 路由管理 | 类似 Spring MVC 的 @RequestMapping |
| **Jotai** | 2.12.2 | 状态管理 | 类似 Spring 的 Bean 管理 |

### 辅助库

- **@ant-design/x**: Ant Design 的 AI 组件扩展
- **react-markdown**: Markdown 渲染
- **framer-motion**: 动画库
- **antd-style**: 样式管理

---

## 🚀 项目是如何运行的？

### 1. 开发模式运行流程

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  源代码      │ ───> │  Vite 编译   │ ───> │  浏览器      │
│  (TypeScript)│      │  (热更新)    │      │  (渲染页面)  │
└─────────────┘      └─────────────┘      └─────────────┘
       │                                          │
       │                                          │
       └──────────── 修改代码自动刷新 ─────────────┘
```

**类比后端**：就像 Spring Boot 的 DevTools，修改代码后自动重启应用。

### 2. 生产模式构建流程

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  源代码      │ ───> │  Vite 打包   │ ───> │  静态文件    │
│  (TypeScript)│      │  (优化压缩)  │      │  (HTML/JS/CSS)│
└─────────────┘      └─────────────┘      └─────────────┘
                                                  │
                                                  ▼
                                    ┌──────────────────────────┐
                                    │ 复制到后端 static 目录    │
                                    │ src/main/resources/static │
                                    └──────────────────────────┘
```

**类比后端**：就像 Maven 的 `mvn package`，将源代码打包成可部署的 JAR 文件。

---

## 📁 项目结构

```
frontend/
├── public/                    # 静态资源（图片、图标等）
│   ├── logo.svg
│   └── genImages/            # 示例图片
│
├── src/                      # 源代码目录
│   ├── main.tsx             # 应用入口（类似 Spring Boot 的 main 方法）
│   ├── App.tsx              # 根组件（类似 Spring Boot 的主配置类）
│   ├── const.tsx            # 常量配置（类似 application.yml）
│   │
│   ├── api/                 # API 调用层（类似 RestTemplate/Feign）
│   │   ├── request.ts       # 通用请求方法
│   │   ├── chat.ts          # 聊天 API
│   │   ├── image.ts         # 图片 API
│   │   └── ...
│   │
│   ├── pages/               # 页面组件（类似 Controller）
│   │   ├── ChatPage/        # 聊天页面
│   │   ├── ImageGenPage/    # 图片生成页面
│   │   ├── RagPage/         # RAG 页面
│   │   └── components/      # 公共组件
│   │
│   ├── stores/              # 状态管理（类似 Service 层）
│   │   ├── conversation.store.ts  # 对话状态
│   │   └── theme.store.ts         # 主题状态
│   │
│   ├── hooks/               # 自定义 Hooks（类似工具类）
│   │   ├── useTheme.tsx     # 主题切换
│   │   └── useDebounce.tsx  # 防抖
│   │
│   └── types.ts             # TypeScript 类型定义（类似 Java 的 DTO）
│
├── index.html               # HTML 入口文件
├── package.json             # 依赖配置（类似 pom.xml）
├── vite.config.js           # Vite 配置（类似 application.yml）
└── tsconfig.json            # TypeScript 配置
```

---

## 🔧 核心技术详解

### 1. React - UI 框架

**是什么？**
- React 是一个用于构建用户界面的 JavaScript 库
- 采用组件化开发，每个组件就像一个独立的 Java 类

**类比后端**：
```java
// Java Controller
@RestController
public class UserController {
    @GetMapping("/user")
    public User getUser() {
        return new User();
    }
}
```

```typescript
// React 组件
const UserComponent = () => {
    const [user, setUser] = useState<User>();
    
    return <div>{user.name}</div>;
}
```

**核心概念**：
- **组件（Component）**：类似 Java 的类，可复用的 UI 单元
- **Props**：组件的输入参数，类似方法参数
- **State**：组件的内部状态，类似类的成员变量
- **Hooks**：函数式组件的特性，类似 Spring 的注解

### 2. TypeScript - 类型安全

**是什么？**
- TypeScript 是 JavaScript 的超集，添加了类型系统
- 就像 Java 一样，编译时检查类型错误

**示例对比**：
```java
// Java
public class User {
    private String name;
    private int age;
}
```

```typescript
// TypeScript
interface User {
    name: string;
    age: number;
}
```

### 3. Vite - 构建工具

**是什么？**
- Vite 是新一代前端构建工具，速度极快
- 负责编译、打包、热更新

**类比后端**：
| Vite | Maven/Gradle |
|------|--------------|
| `npm run dev` | `mvn spring-boot:run` |
| `npm run build` | `mvn package` |
| 热更新 | DevTools |

**配置文件 `vite.config.js`**：
```javascript
export default defineConfig({
  plugins: [react()],           // 使用 React 插件
  server: {
    proxy: {                    // 代理配置（解决跨域）
      "/api": {
        target: "http://localhost:8080",  // 后端地址
        changeOrigin: true
      }
    }
  }
});
```

### 4. Ant Design - UI 组件库

**是什么？**
- 阿里巴巴开源的 React UI 组件库
- 提供了大量开箱即用的组件（按钮、表单、表格等）

**类比后端**：就像 Spring Boot Starter，提供了很多预配置的功能。

**示例**：
```typescript
import { Button, Input, Form } from 'antd';

const MyForm = () => {
    return (
        <Form>
            <Form.Item label="用户名">
                <Input placeholder="请输入用户名" />
            </Form.Item>
            <Button type="primary">提交</Button>
        </Form>
    );
}
```

### 5. React Router - 路由管理

**是什么？**
- 管理页面跳转和 URL 路由
- 类似 Spring MVC 的 `@RequestMapping`

**示例**：
```typescript
<Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/chat" element={<ChatPage />} />
    <Route path="/image" element={<ImageGenPage />} />
</Routes>
```

**类比后端**：
```java
@GetMapping("/")
public String home() { return "home"; }

@GetMapping("/chat")
public String chat() { return "chat"; }
```

### 6. Jotai - 状态管理

**是什么？**
- 轻量级的状态管理库
- 用于在不同组件之间共享数据

**类比后端**：类似 Spring 的 `@Autowired`，在不同的类之间共享 Bean。

---

## 🏃 如何启动项目

### 前置条件

1. **安装 Node.js**（类似安装 JDK）
   ```bash
   # 检查是否已安装
   node -v   # 应该显示 v18+ 或更高版本
   npm -v    # 应该显示 9+ 或更高版本
   ```

2. **安装 pnpm**（推荐的包管理器，比 npm 更快）
   ```bash
   npm install -g pnpm
   ```

### 启动步骤

#### 方式一：只启动前端（推荐开发时使用）

```bash
# 1. 进入前端目录
cd frontend

# 2. 安装依赖（类似 mvn install）
pnpm install

# 3. 启动开发服务器
pnpm dev
```

启动后，浏览器访问：`http://localhost:5173`

#### 方式二：同时启动前后端

```bash
# 在 frontend 目录下执行
pnpm start:all
```

这个命令会：
1. 启动后端 Spring Boot 应用（端口 8080）
2. 启动前端 Vite 开发服务器（端口 5173）

#### 方式三：构建生产版本

```bash
# 1. 构建前端
pnpm build

# 2. 构建后的文件会自动复制到后端的 static 目录
# src/main/resources/static/

# 3. 启动后端，访问 http://localhost:8080 即可
cd ..
mvn spring-boot:run
```

---

## 🔗 前后端交互方式

### 1. API 调用

前端通过 `fetch` API 调用后端接口：

```typescript
// 前端代码：src/api/request.ts
const res = await fetch(BASE_URL + "/search?prompt=" + message, {
    method: "GET",
    headers: {
        model: model ? model : "",
        chatId: chatId ? chatId : "",
    },
});
```

**对应后端**：
```java
@GetMapping("/api/v1/search")
public Flux<String> search(
    @RequestParam String prompt,
    @RequestHeader(required = false) String model,
    @RequestHeader(required = false) String chatId
) {
    // 处理逻辑
}
```

### 2. 代理配置（解决跨域）

**问题**：前端运行在 `localhost:5173`，后端运行在 `localhost:8080`，直接请求会跨域。

**解决方案**：Vite 配置代理

```javascript
// vite.config.js
server: {
    proxy: {
        "/api": {
            target: "http://localhost:8080",  // 转发到后端
            changeOrigin: true
        }
    }
}
```

**工作原理**：
```
前端请求: http://localhost:5173/api/v1/chat
    ↓
Vite 代理转发
    ↓
后端接收: http://localhost:8080/api/v1/chat
```

### 3. 流式响应（SSE）

前端使用 `ReadableStream` 接收后端的流式数据：

```typescript
const reader = res.body.getReader();
await reader.read().then(function process({ done, value }) {
    if (done) return;
    callback(value);  // 处理每一块数据
    return reader.read().then(process);
});
```

**对应后端**：
```java
@GetMapping("/chat")
public Flux<String> chat(@RequestParam String prompt) {
    return chatClient.stream(prompt);  // 返回流式数据
}
```

---

## 📝 常用开发命令

| 命令 | 作用 | 类比后端 |
|------|------|----------|
| `pnpm install` | 安装依赖 | `mvn install` |
| `pnpm dev` | 启动开发服务器 | `mvn spring-boot:run` |
| `pnpm build` | 构建生产版本 | `mvn package` |
| `pnpm preview` | 预览生产版本 | 运行打包后的 JAR |
| `pnpm lint` | 代码检查 | `mvn checkstyle:check` |

---

## 🎓 后端开发者需要了解的前端概念

### 1. 组件化开发

**前端**：
```typescript
// 定义组件
const Button = ({ text, onClick }) => {
    return <button onClick={onClick}>{text}</button>;
}

// 使用组件
<Button text="提交" onClick={handleSubmit} />
```

**类比后端**：
```java
// 定义类
public class Button {
    public void render(String text, Runnable onClick) {
        // 渲染逻辑
    }
}

// 使用类
Button button = new Button();
button.render("提交", this::handleSubmit);
```

### 2. 异步编程

**前端**：
```typescript
// 使用 async/await
const fetchData = async () => {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
}
```

**类比后端**：
```java
// 使用 CompletableFuture
public CompletableFuture<Data> fetchData() {
    return CompletableFuture.supplyAsync(() -> {
        return restTemplate.getForObject("/api/data", Data.class);
    });
}
```

### 3. 响应式更新

**前端**：
```typescript
const [count, setCount] = useState(0);

// 修改状态，UI 自动更新
setCount(count + 1);
```

**类比后端**：类似 Spring 的 `@Autowired`，当 Bean 更新时，依赖它的其他 Bean 也会感知到变化。

### 4. 生命周期

**前端组件生命周期**：
```typescript
useEffect(() => {
    // 组件挂载时执行（类似 @PostConstruct）
    console.log('组件已挂载');
    
    return () => {
        // 组件卸载时执行（类似 @PreDestroy）
        console.log('组件已卸载');
    };
}, []);
```

**类比后端**：
```java
@PostConstruct
public void init() {
    System.out.println("Bean 初始化");
}

@PreDestroy
public void destroy() {
    System.out.println("Bean 销毁");
}
```

---

## 🔍 调试技巧

### 1. 浏览器开发者工具

- **F12** 打开开发者工具
- **Console**：查看日志（类似后端的日志输出）
- **Network**：查看网络请求（类似 Postman）
- **Elements**：查看 DOM 结构（类似查看 HTML）

### 2. React DevTools

安装 Chrome 扩展：React Developer Tools
- 可以查看组件树
- 查看组件的 Props 和 State

### 3. 常用调试方法

```typescript
// 打印日志
console.log('变量值:', variable);

// 断点调试
debugger;  // 代码会在这里暂停

// 查看对象
console.table(array);  // 以表格形式展示数组
```

---

## 📚 学习资源

### 官方文档

- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/
- **Vite**: https://vitejs.dev/
- **Ant Design**: https://ant.design/

### 推荐教程

1. **React 官方教程**：https://react.dev/learn
2. **TypeScript 入门**：https://www.typescriptlang.org/docs/handbook/intro.html
3. **现代 JavaScript 教程**：https://javascript.info/

---

## 🎯 快速上手建议

### 第一步：理解项目结构（1 天）
1. 查看 `package.json` 了解依赖
2. 查看 `src/main.tsx` 了解入口
3. 查看 `src/App.tsx` 了解路由配置
4. 查看 `src/pages/` 了解页面组件

### 第二步：运行项目（半天）
1. 安装 Node.js 和 pnpm
2. 执行 `pnpm install`
3. 执行 `pnpm dev`
4. 在浏览器中访问并测试功能

### 第三步：修改代码（1-2 天）
1. 尝试修改一个页面的文字
2. 尝试添加一个按钮
3. 尝试调用一个后端 API
4. 查看浏览器控制台的日志

### 第四步：深入学习（持续）
1. 学习 React Hooks（useState, useEffect）
2. 学习 TypeScript 基础语法
3. 学习 Ant Design 组件使用
4. 学习前端调试技巧

---

## ❓ 常见问题

### Q1: 为什么要用 TypeScript 而不是 JavaScript？
**A**: TypeScript 提供类型检查，就像 Java 一样，可以在编译时发现错误，提高代码质量。

### Q2: 前端的 "编译" 和后端的编译有什么区别？
**A**: 
- **后端编译**：Java → 字节码（.class）
- **前端编译**：TypeScript → JavaScript，然后打包成浏览器可执行的文件

### Q3: 为什么修改代码后页面会自动刷新？
**A**: Vite 的热更新（HMR）功能，类似 Spring Boot DevTools。

### Q4: 如何查看前端发送的请求？
**A**: 打开浏览器开发者工具（F12）→ Network 标签页。

### Q5: 前端的 "状态" 是什么？
**A**: 类似后端的成员变量，但当状态改变时，UI 会自动更新。

---

## 🎉 总结

作为后端开发者，你已经具备了很好的编程基础。前端开发的核心思想与后端类似：

| 后端概念 | 前端对应 |
|---------|---------|
| Controller | Page Component |
| Service | Store / Hook |
| DTO | Interface / Type |
| @Autowired | Props / Context |
| @PostConstruct | useEffect |
| Maven | npm / pnpm |
| application.yml | vite.config.js |

**记住**：前端开发的本质是**数据驱动视图**，当数据变化时，UI 自动更新。这和后端的 MVC 模式是相通的。

祝你学习愉快！🚀
