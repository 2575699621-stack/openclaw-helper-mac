# OpenClaw 远程助手 - Windows 版

学员端 GUI 应用，用于远程诊断和修复。

## 功能

- ✅ 一键连接到管理端
- ✅ 自动获取设备信息（IP、用户名、系统版本等）
- ✅ 显示 frp 分配的端口号
- ✅ 生成 SSH 连接命令
- ✅ 一键复制信息

## 快速开始

### 安装依赖

```bash
cd openclaw-helper-win
npm install
```

### 运行（开发模式）

```bash
npm run dev
```

### 打包（生产版本）

```bash
npm install electron-builder --save-dev
npm run build
```

## 项目结构

```
openclaw-helper-win/
├── main.js                  # Electron 主进程
├── preload.js               # 预加载脚本
├── package.json
├── renderer/
│   ├── index.html           # 主界面
│   ├── app.js               # 渲染进程逻辑
│   └── style.css            # 样式
├── services/
│   ├── device-info.js       # 设备信息获取
│   └── frpc-manager.js      # frpc 管理（当前为模拟模式）
└── bin/                     # frpc 可执行文件（待添加）
    ├── frpc.exe
    └── frpc.ini
```

## 当前状态

**✅ 已完成：**
- 基础 UI 界面
- 设备信息获取
- 模拟连接功能（用于测试）

**⏳ 待完成：**
- 集成真实 frpc 客户端
- SSH 服务检测和启动
- 配置文件管理
- 打包和分发

## 测试说明

当前为**本地测试版本**，使用模拟模式：
- 点击"连接到管理端"会模拟连接（延迟 1.5 秒）
- 随机生成一个端口号（10000-20000）
- 不需要真实的 frps 服务器

## 下一步

1. 下载 frpc Windows 版本
2. 配置真实的服务器地址和 token
3. 测试真实连接
4. 打包成 .exe 安装程序
