# IVL Seat Swap（IVL 座位互换小程序）

一个基于 **微信小程序 + 微信云开发** 的座位互换与信息协调平台，用于帮助用户发布、浏览和管理座位互换相关信息。

---

## 📌 项目简介

IVL Seat Swap 是一款微信小程序，主要功能包括：

- 浏览当前可交换的座位信息
- 发布座位互换申请
- 查看和管理个人发布的帖子
- 管理个人信息（头像、昵称等）

本项目采用 **前端 + 云开发后端** 的方式实现，前后端逻辑清晰，适合小程序课程设计 / 团队协作开发。

---

## 🛠 技术栈

- **前端**
  - 微信小程序（WXML / WXSS / JavaScript）
- **后端**
  - 微信云开发
    - 云函数
    - 云数据库
    - 云存储
- **版本控制**
  - Git
  - GitHub

---

## 🚀 本地运行方式

- **1️⃣ 克隆项目**
  - git clone https://github.com/leyanzeng309/ivl-seat-swap.git
- **2️⃣ 打开微信开发者工具**
  - 选择 导入项目

  - 项目目录选择 ivl-seat-swap

  - AppID：

  - 开发者本人使用自己的 AppID

  - 其他协作者可选择「测试号」或「不使用 AppID（仅本地开发）」

- **3️⃣ 运行**
  - 直接点击 编译

  - 使用模拟器或真机预览

---

## 📂 项目结构说明

```text
ivl-seat-swap/
│
├─ app.js                 # 小程序入口逻辑
├─ app.json               # 全局配置（页面注册等）
├─ app.wxss               # 全局样式
│
├─ pages/
│  ├─ index/              # 首页（座位浏览 / 入口）
│  ├─ apply-center/       # 申请中心（发布 / 申请座位）
│  └─ profile/            # 个人中心
│
├─ components/
│  └─ navigation-bar/     # 自定义导航栏组件
│
├─ project.config.json    # 微信开发者工具配置
├─ project.private.config.json
└─ sitemap.json
