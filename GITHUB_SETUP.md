# GitHub 上传指导 / GitHub Upload Guide

## 🚀 将Hello Storage DApp上传到GitHub

### 步骤1：初始化Git仓库 / Step 1: Initialize Git Repository

在项目根目录运行以下命令：
```bash
# 初始化Git仓库
git init

# 添加所有文件到暂存区
git add .

# 创建第一次提交
git commit -m "Initial commit: Hello Storage DApp with modern UI"
```

### 步骤2：创建GitHub仓库 / Step 2: Create GitHub Repository

1. 访问 [GitHub.com](https://github.com)
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `hello-storage-dapp`
   - **Description**: `A minimal full-stack Web3 DApp with modern UI - 一个具有现代UI的最小化全栈Web3去中心化应用`
   - 选择 **Public** 或 **Private**
   - **不要**勾选 "Add a README file"（我们已经有了）
   - 点击 "Create repository"

### 步骤3：连接本地仓库到GitHub / Step 3: Connect Local Repository to GitHub

```bash
# 添加远程仓库（替换YOUR_USERNAME为您的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/hello-storage-dapp.git

# 推送到GitHub
git branch -M main
git push -u origin main
```

### 步骤4：验证上传 / Step 4: Verify Upload

1. 访问您的GitHub仓库页面
2. 确认所有文件都已上传
3. README.md应该自动显示项目介绍

## 🔧 项目配置说明 / Project Configuration

### 端口配置 / Port Configuration
- 前端默认运行在端口 **7897**
- 开发命令：`npm run dev`（自动使用7897端口）
- 生产命令：`npm run start`（自动使用7897端口）

### 环境变量 / Environment Variables
- 在`.env`文件中配置您的私钥和Infura URL
- `.env`文件已添加到`.gitignore`，不会被上传到GitHub

## 📁 项目结构 / Project Structure

```
hello-storage-dapp/
├── .gitignore                    # Git忽略文件
├── LICENSE                       # MIT许可证
├── README.md                     # 项目说明（双语）
├── CONTRIBUTING.md               # 贡献指南
├── GITHUB_SETUP.md              # GitHub设置指南（本文件）
├── simple-storage/               # Hardhat后端
│   ├── contracts/SimpleStorage.sol
│   ├── scripts/deploy.js
│   ├── hardhat.config.js
│   ├── package.json
│   └── env.example
└── simple-storage-frontend/      # Next.js前端
    ├── pages/index.tsx
    ├── pages/_app.tsx
    ├── lib/wagmi.ts
    ├── abi/SimpleStorage.json
    ├── styles/globals.css
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── tsconfig.json
```

## 🌟 项目特色 / Project Features

- ✅ **现代化UI** - Tailwind CSS + 响应式设计
- ✅ **双语界面** - 中英文支持
- ✅ **完整工作流** - 从合约到前端的完整Web3开发流程
- ✅ **开箱即用** - 所有代码完整，无需占位符
- ✅ **端口7897** - 前端运行在指定端口
- ✅ **GitHub就绪** - 包含所有必要的配置文件

## 🚀 快速开始 / Quick Start

### 克隆项目后：
```bash
# 后端设置
cd simple-storage
npm install
cp env.example .env
# 编辑.env文件
npm run compile
npm run deploy:sepolia

# 前端设置
cd ../simple-storage-frontend
npm install
# 更新合约地址
npm run dev
```

### 访问应用：
- 前端地址：http://localhost:7897
- 确保MetaMask连接到Sepolia测试网

## 📝 后续操作 / Next Steps

1. **更新合约地址**：部署合约后，更新前端代码中的`CONTRACT_ADDRESS`
2. **配置环境变量**：在`.env`文件中填入您的私钥和Infura URL
3. **测试功能**：连接钱包，存储和检索数字
4. **分享项目**：将GitHub链接分享给其他人

## 🎉 完成！

您的Hello Storage DApp现在已经成功上传到GitHub，并且配置为在端口7897运行！

---

**Happy coding! 🚀 / 编码愉快！🚀**

