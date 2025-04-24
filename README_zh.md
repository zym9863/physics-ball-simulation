# 物理小球模拟

[English](README.md) | [中文](README_zh.md)

一个使用 Three.js 和 Cannon.js 构建的 3D 物理小球模拟。

## 功能特点

- 具有重力和碰撞检测的实时物理模拟
- 带有动态光照的交互式 3D 环境
- 可调节的物理参数（重力、弹性）
- 现代化 UI 和直观的控制界面
- 适应各种屏幕尺寸的响应式设计

## 使用的技术

- **Three.js** - 3D 图形库
- **Cannon.js** - 物理引擎
- **JavaScript (ES6+)** - 编程语言
- **Vite** - 构建工具和开发服务器

## 开始使用

### 前提条件

- Node.js (v14 或更高版本)
- npm 或 yarn

### 安装步骤

1. 克隆仓库：
   ```
   git clone https://github.com/zym9863/physics-ball-simulation.git
   cd physics-ball-simulation
   ```

2. 安装依赖：
   ```
   npm install
   ```

3. 启动开发服务器：
   ```
   npm start
   ```

4. 打开浏览器并导航至：
   ```
   http://localhost:5173
   ```

## 如何使用

- **添加小球**：点击"添加小球"按钮向模拟中添加一个新小球
- **重置**：点击"重置"按钮清除所有小球并重新开始
- **重力**：调整重力滑块以改变重力大小
- **弹性**：调整弹性滑块以改变小球的弹跳程度
- **相机控制**：点击并拖动以旋转相机视角
- **与小球互动**：点击小球以对其施加力

## 自定义设置

您可以自定义模拟的各个方面：

- 在 CSS 变量中更改配色方案
- 在 JavaScript 代码中修改物理参数
- 添加新功能或控制以增强模拟效果

## 许可证

本项目采用 MIT 许可证 - 详情请参阅 LICENSE 文件。

## 致谢

- Three.js 社区提供的优秀 3D 库
- Cannon.js 团队开发的物理引擎
- Font Awesome 提供的图标
