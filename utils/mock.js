// 模拟数据服务
export const mockData = {
  // 最近更新
  recentUpdates: [
    {
      id: 1,
      title: "响应式企业官网模板",
      category: "web-design",
      createTime: "2024-04-03",
      views: 1250,
      likes: 89,
      collects: 45,
      image: "/static/images/web1.jpg",
      description: "基于Vue3+Element Plus的响应式企业官网模板，支持多端适配"
    },
    {
      id: 2,
      title: "电商后台管理系统",
      category: "web-design",
      createTime: "2024-04-02",
      views: 980,
      likes: 76,
      collects: 38,
      image: "/static/images/web2.jpg",
      description: "完整的电商后台管理系统，包含订单、商品、用户管理模块"
    },
    {
      id: 3,
      title: "在线图书管理系统",
      category: "graduation",
      createTime: "2024-04-01",
      views: 2100,
      likes: 156,
      collects: 89,
      image: "/static/images/grad1.jpg",
      description: "基于Spring Boot+Vue的图书管理系统毕业设计"
    },
    {
      id: 4,
      title: "校园二手交易平台",
      category: "graduation",
      createTime: "2024-03-30",
      views: 1850,
      likes: 134,
      collects: 72,
      image: "/static/images/grad2.jpg",
      description: "微信小程序+Java后端，校园二手物品交易平台"
    }
  ],

  // 热度最高
  hotItems: [
    {
      id: 5,
      title: "智能停车场管理系统",
      category: "graduation",
      createTime: "2024-03-15",
      views: 5600,
      likes: 423,
      collects: 215,
      image: "/static/images/grad3.jpg",
      description: "基于物联网的智能停车场管理系统，支持车牌识别"
    },
    {
      id: 6,
      title: "个人博客系统",
      category: "web-design",
      createTime: "2024-03-10",
      views: 4200,
      likes: 312,
      collects: 178,
      image: "/static/images/web3.jpg",
      description: "简洁优雅的个人博客系统，支持Markdown编辑"
    },
    {
      id: 7,
      title: "在线考试系统",
      category: "graduation",
      createTime: "2024-03-05",
      views: 3800,
      likes: 289,
      collects: 156,
      image: "/static/images/grad4.jpg",
      description: "支持多种题型的在线考试系统，自动评分"
    },
    {
      id: 8,
      title: "外卖订餐小程序",
      category: "graduation",
      createTime: "2024-02-28",
      views: 3500,
      likes: 267,
      collects: 134,
      image: "/static/images/grad5.jpg",
      description: "仿美团外卖的订餐小程序，包含商家端和用户端"
    }
  ],

  // 网页设计列表
  webDesignList: [
    {
      id: 1,
      title: "响应式企业官网模板",
      createTime: "2024-04-03",
      views: 1250,
      likes: 89,
      collects: 45,
      image: "/static/images/web1.jpg",
      description: "基于Vue3+Element Plus的响应式企业官网模板",
      tags: ["Vue3", "响应式", "企业官网"],
      content: "详细内容..."
    },
    {
      id: 2,
      title: "电商后台管理系统",
      createTime: "2024-04-02",
      views: 980,
      likes: 76,
      collects: 38,
      image: "/static/images/web2.jpg",
      description: "完整的电商后台管理系统",
      tags: ["Vue3", "Element Plus", "后台管理"],
      content: "详细内容..."
    },
    {
      id: 6,
      title: "个人博客系统",
      createTime: "2024-03-10",
      views: 4200,
      likes: 312,
      collects: 178,
      image: "/static/images/web3.jpg",
      description: "简洁优雅的个人博客系统",
      tags: ["博客", "Markdown", "响应式"],
      content: "详细内容..."
    },
    {
      id: 9,
      title: "在线教育平台前端",
      createTime: "2024-02-20",
      views: 2100,
      likes: 156,
      collects: 89,
      image: "/static/images/web4.jpg",
      description: "在线教育平台前端界面",
      tags: ["教育", "视频", "课程"],
      content: "详细内容..."
    },
    {
      id: 10,
      title: "社交论坛网站",
      createTime: "2024-02-15",
      views: 1800,
      likes: 134,
      collects: 67,
      image: "/static/images/web5.jpg",
      description: "社区论坛网站前端",
      tags: ["论坛", "社区", "社交"],
      content: "详细内容..."
    }
  ],

  // 毕业设计列表
  graduationList: [
    {
      id: 3,
      title: "在线图书管理系统",
      createTime: "2024-04-01",
      views: 2100,
      likes: 156,
      collects: 89,
      image: "/static/images/grad1.jpg",
      description: "基于Spring Boot+Vue的图书管理系统",
      tags: ["Spring Boot", "Vue", "图书管理"],
      content: "详细内容..."
    },
    {
      id: 4,
      title: "校园二手交易平台",
      createTime: "2024-03-30",
      views: 1850,
      likes: 134,
      collects: 72,
      image: "/static/images/grad2.jpg",
      description: "微信小程序+Java后端二手交易平台",
      tags: ["微信小程序", "Java", "电商"],
      content: "详细内容..."
    },
    {
      id: 5,
      title: "智能停车场管理系统",
      createTime: "2024-03-15",
      views: 5600,
      likes: 423,
      collects: 215,
      image: "/static/images/grad3.jpg",
      description: "基于物联网的智能停车场管理系统",
      tags: ["物联网", "车牌识别", "智能停车"],
      content: "详细内容..."
    },
    {
      id: 7,
      title: "在线考试系统",
      createTime: "2024-03-05",
      views: 3800,
      likes: 289,
      collects: 156,
      image: "/static/images/grad4.jpg",
      description: "支持多种题型的在线考试系统",
      tags: ["考试", "自动评分", "题库"],
      content: "详细内容..."
    },
    {
      id: 8,
      title: "外卖订餐小程序",
      createTime: "2024-02-28",
      views: 3500,
      likes: 267,
      collects: 134,
      image: "/static/images/grad5.jpg",
      description: "仿美团外卖的订餐小程序",
      tags: ["外卖", "小程序", "订餐"],
      content: "详细内容..."
    },
    {
      id: 11,
      title: "医院预约挂号系统",
      createTime: "2024-02-10",
      views: 2900,
      likes: 198,
      collects: 103,
      image: "/static/images/grad6.jpg",
      description: "医院在线预约挂号系统",
      tags: ["医疗", "预约", "挂号"],
      content: "详细内容..."
    }
  ]
}

// 用户数据
export const userMockData = {
  isLoggedIn: false,
  userInfo: null
}
