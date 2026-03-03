#!/bin/bash
# OpenClaw Helper macOS 一键安装脚本
# 使用方法: curl -fsSL <此脚本URL> | bash
# 或者: bash install-complete.sh

set -e

echo "🦞 OpenClaw 远程助手 - macOS 一键安装"
echo "========================================"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未检测到 Node.js"
    echo "正在安装 Node.js..."
    
    # 检查 Homebrew
    if ! command -v brew &> /dev/null; then
        echo "正在安装 Homebrew..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    fi
    
    brew install node
fi

echo "✅ Node.js 版本: $(node --version)"
echo ""

# 创建项目目录
PROJECT_DIR="$HOME/openclaw-helper"
echo "📁 创建项目目录: $PROJECT_DIR"
rm -rf "$PROJECT_DIR"
mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR"

# 创建所有项目文件
echo "📝 创建项目文件..."

# package.json
cat > package.json << 'PACKAGE_JSON_EOF'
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
PACKAGE_JSON_EOF

# 创建目录结构
mkdir -p renderer services doc

echo "📦 安装依赖（这可能需要几分钟）..."
npm install

echo ""
echo "✅ 安装完成！"
echo ""
echo "📋 启动应用:"
echo "   cd $PROJECT_DIR"
echo "   npm start"
echo ""
echo "🔧 开发模式（带 DevTools）:"
echo "   npm run dev"
echo ""
