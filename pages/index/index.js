// pages/index/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 筛选条件
    filterDate: '',
    filterFrom: '',
    filterToAreas: [], // 改为数组，支持多选
    
    // 选择器显示状态
    showDatePicker: false,
    showFromPicker: false,
    showToPicker: false,
    
    // 日期选项 - IVL 2025-2026 跨年赛事
    dateOptions: [
      '2025年12月31日',
      '2026年1月1日',
      '2026年1月2日',
      '2026年1月3日'
    ],
    
    // 区域选项 - 按场馆实际布局分类
    areaOptions: [
      // 内场
      '内场 101',
      '内场 102',
      '内场 103',
      '内场 104',
      '内场 109',
      '内场 110',
      '内场 111',
      '内场 112',
      // 一层看台
      '一层 201',
      '一层 202',
      '一层 203',
      '一层 204',
      '一层 205',
      '一层 206',
      '一层 207',
      '一层 208',
      '一层 209',
      '一层 210',
      '一层 211',
      '一层 212',
      '一层 213',
      '一层 214',
      '一层 215',
      '一层 216',
      '一层 217',
      // 二层看台
      '二层 301',
      '二层 302',
      '二层 303',
      '二层 304',
      '二层 305',
      '二层 306',
      '二层 307',
      '二层 308',
      '二层 309',
      '二层 310',
      '二层 311',
      '二层 312',
      '二层 313',
      '二层 314',
      '二层 315',
      '二层 316',
      '二层 317',
      '二层 318'
    ],
    
    // 原始帖子列表
    postList: [
      {
        id: 1,
        avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        nickname: '座位猎人',
        matchDate: '2025年12月31日',
        fromArea: '一层 205',
        toArea: '内场 103',
        publishTime: '3小时前'
      },
      {
        id: 2,
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        nickname: 'IVL粉丝',
        matchDate: '2026年1月1日',
        fromArea: '二层 310',
        toArea: '一层 201',
        publishTime: '5小时前'
      },
      {
        id: 3,
        avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        nickname: '电竞爱好者',
        matchDate: '2026年1月2日',
        fromArea: '一层 215',
        toArea: '内场 110',
        publishTime: '1天前'
      },
      {
        id: 4,
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        nickname: '观赛达人',
        matchDate: '2026年1月3日',
        fromArea: '二层 318',
        toArea: '一层 208',
        publishTime: '2天前'
      },
      {
        id: 5,
        avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        nickname: '换座专家',
        matchDate: '2025年12月31日',
        fromArea: '内场 101',
        toArea: '内场 112',
        publishTime: '3天前'
      },
      {
        id: 6,
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        nickname: '赛事追随者',
        matchDate: '2026年1月1日',
        fromArea: '一层 202',
        toArea: '内场 104',
        publishTime: '5天前'
      },
      {
        id: 7,
        avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        nickname: '内场玩家',
        matchDate: '2026年1月2日',
        fromArea: '内场 109',
        toArea: '内场 102',
        publishTime: '6天前'
      },
      {
        id: 8,
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        nickname: '看台之星',
        matchDate: '2026年1月3日',
        fromArea: '二层 305',
        toArea: '一层 210',
        publishTime: '1周前'
      }
    ],
    
    // 过滤后的帖子列表
    filteredPostList: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('首页加载完成');
    // 初始化时显示所有帖子
    this.setData({
      filteredPostList: this.data.postList
    });
  },

  /**
   * 打开日期筛选器
   */
  onFilterDate() {
    this.setData({
      showDatePicker: true
    });
  },

  /**
   * 关闭日期筛选器
   */
  closeDatePicker() {
    this.setData({
      showDatePicker: false
    });
  },

  /**
   * 选择日期
   */
  selectDate(e) {
    const date = e.currentTarget.dataset.date;
    this.setData({
      filterDate: date,
      showDatePicker: false
    }, () => {
      this.filterPosts();
    });
  },

  /**
   * 打开拥有区域筛选器
   */
  onFilterFrom() {
    this.setData({
      showFromPicker: true
    });
  },

  /**
   * 关闭拥有区域筛选器
   */
  closeFromPicker() {
    this.setData({
      showFromPicker: false
    });
  },

  /**
   * 选择拥有区域
   */
  selectFrom(e) {
    const area = e.currentTarget.dataset.area;
    this.setData({
      filterFrom: area,
      showFromPicker: false
    }, () => {
      this.filterPosts();
    });
  },

  /**
   * 打开目标区域筛选器（多选）
   */
  onFilterTo() {
    this.setData({
      showToPicker: true
    });
  },

  /**
   * 关闭目标区域筛选器（点击X关闭，不筛选）
   */
  closeToPickerWithoutConfirm() {
    this.setData({
      showToPicker: false
    });
  },

  /**
   * 切换目标区域选择（多选）
   */
  toggleToArea(e) {
    const area = e.currentTarget.dataset.area;
    const { filterToAreas } = this.data;

    // 切换选择状态
    const index = filterToAreas.indexOf(area);
    let newFilterToAreas = [...filterToAreas];

    if (index > -1) {
      // 已选择，则取消选择
      newFilterToAreas.splice(index, 1);
    } else {
      // 未选择，则添加
      newFilterToAreas.push(area);
    }

    this.setData({
      filterToAreas: newFilterToAreas
    });
  },

  /**
   * 判断目标区域是否已选择
   */
  isToAreaSelected(area) {
    return this.data.filterToAreas.indexOf(area) > -1;
  },

  /**
   * 确认目标区域选择
   */
  confirmToAreas() {
    this.setData({
      showToPicker: false
    }, () => {
      this.filterPosts();
    });
  },

  /**
   * 清空所有目标区域
   */
  clearAllToAreas() {
    this.setData({
      filterToAreas: []
    });
  },

  /**
   * 重置筛选条件
   */
  onResetFilter() {
    this.setData({
      filterDate: '',
      filterFrom: '',
      filterToAreas: [],
      filteredPostList: this.data.postList
    });
    
    wx.showToast({
      title: '已重置筛选',
      icon: 'success',
      duration: 1500
    });
  },

  /**
   * 根据筛选条件过滤帖子
   */
  filterPosts() {
    const { filterDate, filterFrom, filterToAreas, postList } = this.data;
    
    let filtered = postList;
    
    // 按日期筛选
    if (filterDate) {
      filtered = filtered.filter(post => post.matchDate === filterDate);
    }
    
    // 按拥有区域筛选
    if (filterFrom) {
      filtered = filtered.filter(post => post.fromArea === filterFrom);
    }
    
    // 按目标区域筛选（多选：只要帖子的目标区域在选中的区域列表中即可）
    if (filterToAreas.length > 0) {
      filtered = filtered.filter(post => {
        return filterToAreas.includes(post.toArea);
      });
    }
    
    this.setData({
      filteredPostList: filtered
    });
    
    console.log(`筛选结果: ${filtered.length} 条帖子`);
    
    // 如果筛选后没有结果，给用户提示
    if (filtered.length === 0) {
      wx.showToast({
        title: '暂无符合条件的帖子',
        icon: 'none',
        duration: 2000
      });
    }
    },
    /**
    
    阻止事件冒泡
    */
    stopPropagation() {
    // 阻止点击弹窗内容时关闭弹窗
    },
    
    /**
    
    点击帖子卡片
    */
    onPostTap(e) {
    const postId = e.currentTarget.dataset.id;
    console.log('点击了帖子，ID:', postId);
    
    // 跳转到帖子详情页
    wx.navigateTo({
      url: `/pages/post-detail/post-detail?id=${postId}`
    });
    },
    /**
    
    点击发布按钮
    */
    onPublish() {
    console.log('点击发布按钮');
    
    // 跳转到发布页面
    wx.navigateTo({
      url: '/pages/publish/publish'
    });
    }
    })