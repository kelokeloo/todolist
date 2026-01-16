# TodoList App

一个基于 React 19 + TypeScript + Vite + Zustand + TailwindCSS 的待办事项应用。

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Zustand** - 状态管理
- **TailwindCSS** - 样式框架
- **LocalStorage** - 数据持久化

## 项目结构

```
todolist/
├── src/
│   ├── components/        # React 组件
│   │   ├── TodoForm.tsx   # 添加任务表单
│   │   ├── TodoList.tsx   # 任务列表
│   │   └── TodoItem.tsx   # 单个任务项
│   ├── store/             # Zustand store
│   │   └── todoStore.ts   # 任务状态管理
│   ├── types/             # TypeScript 类型定义
│   │   └── todo.ts        # Todo 类型
│   ├── utils/             # 工具函数
│   │   └── storage.ts     # LocalStorage 封装
│   ├── App.tsx            # 主应用组件
│   ├── main.tsx           # 应用入口
│   └── index.css          # 全局样式（Tailwind）
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 功能特性

- 添加待办事项
- 标记完成/未完成
- 编辑任务内容
- 删除任务
- 数据持久化到 LocalStorage
- 区分待完成和已完成任务
- 显示完成进度
- 清除已完成任务

## 快速开始

### 安装依赖

由于你的 npm 配置了无法访问的 registry，请先切换到官方源：

```bash
npm config set registry https://registry.npmjs.org/
```

然后安装依赖：

```bash
cd todolist
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 使用说明

1. **添加任务**：在输入框中输入任务内容，点击"添加"按钮或按回车键
2. **标记完成**：点击任务左侧的复选框
3. **编辑任务**：点击"编辑"按钮，修改后点击"保存"
4. **删除任务**：点击"删除"按钮
5. **清除已完成**：点击底部的"清除已完成任务"链接

数据会自动保存到浏览器的 LocalStorage 中，刷新页面不会丢失。
