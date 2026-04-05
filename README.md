# 若冰代码手册

基于 uni-app + Vue 3 的网页设计与毕业设计资源小程序

## 技术栈

- **前端框架**: uni-app + Vue 3 + TypeScript
- **样式**: CSS3 + Flexbox + Grid
- **状态管理**: Composition API
- **本地存储**: uni.setStorageSync

## 功能模块

### 首页
- 全局搜索
- Banner 轮播
- 最近更新列表
- 热度最高排行榜

### 网页设计
- 模糊搜索
- 标签筛选
- 列表展示（创建时间、浏览量、点赞量、收藏量）
- 详情页跳转

### 毕业设计
- 模糊搜索
- 标签筛选
- 列表展示
- 详情页跳转

### 我的
- 登录/注册
- 个人信息
- 收藏管理
- 关于我们
- 版本更新

## 运行项目

```bash
# 安装依赖
npm install

# 运行 H5 版本
npm run dev:h5

# 运行微信小程序
npm run dev:mp-weixin

# 构建 H5
npm run build:h5

# 构建微信小程序
npm run build:mp-weixin
```

## 项目结构

```
ruobing-code-manual/
├── pages/              # 页面目录
│   ├── index/         # 首页
│   ├── web-design/    # 网页设计模块
│   ├── graduation-project/  # 毕业设计模块
│   ├── profile/       # 我的
│   ├── detail/        # 详情页
│   ├── login/         # 登录页
│   ├── register/      # 注册页
│   └── about/         # 关于我们
├── static/            # 静态资源
├── utils/             # 工具函数
├── pages.json         # 页面路由配置
├── manifest.json      # 应用配置
└── vite.config.js    # Vite 配置
```

## License

MIT
