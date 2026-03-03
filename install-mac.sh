#!/bin/bash
# OpenClaw Helper macOS 安装脚本

echo "🦞 OpenClaw 远程助手 - macOS 安装"
echo "================================"

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未检测到 Node.js，请先安装："
    echo "   brew install node"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"

# 创建项目目录
PROJECT_DIR="$HOME/openclaw-helper"
echo "📁 创建项目目录: $PROJECT_DIR"
mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR"

# 创建 package.json
echo "📝 创建 package.json..."
cat > package.json << 'EOF'
{
  "name": "openclaw-helper",
  "version": "0.1.0",
  "description": "OpenClaw 远程助手 - 学员端",
  "main": "main.js",
  "scripts": {
    "start": "electron .",
    "dev": "electron . --dev"
  },
  "keywords": ["openclaw", "remote", "helper"],
  "author": "",
  "license": "MIT",
  "devDependencies": {
    "electron": "^28.0.0"
  }
}
EOF

# 安装依赖
echo "📦 安装依赖..."
npm install

echo ""
echo "✅ 安装完成！"
echo ""
echo "📋 下一步："
echo "1. 将项目文件复制到: $PROJECT_DIR"
echo "2. 运行: cd $PROJECT_DIR && npm start"
echo ""
