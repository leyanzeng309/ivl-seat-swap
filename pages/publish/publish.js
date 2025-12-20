// pages/publish/publish.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 表单数据
    formData: {
      matchDate: '',
      fromArea: '',
      toAreas: [], // 改为数组，支持多选
      contact: '',
      remark: ''
    },

    // 选择器显示状态
    showDatePicker: false,
    showFromPicker: false,
    showToPicker: false,

    // 日期选项
    dateOptions: [
      '2025年12月31日',
      '2026年1月1日',
      '2026年1月2日',
      '2026年1月3日'
    ],

    // 内场区域
    innerAreaOptions: [
      '内场 101', '内场 102', '内场 103', '内场 104',
      '内场 109', '内场 110', '内场 111', '内场 112'
    ],

    // 一层看台
    floor1AreaOptions: [
      '一层 201', '一层 202', '一层 203', '一层 204', '一层 205',
      '一层 206', '一层 207', '一层 208', '一层 209', '一层 210',
      '一层 211', '一层 212', '一层 213', '一层 214', '一层 215',
      '一层 216', '一层 217'
    ],

    // 二层看台
    floor2AreaOptions: [
      '二层 301', '二层 302', '二层 303', '二层 304', '二层 305',
      '二层 306', '二层 307', '二层 308', '二层 309', '二层 310',
      '二层 311', '二层 312', '二层 313', '二层 314', '二层 315',
      '二层 316', '二层 317', '二层 318'
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('发布页面加载');
  },

  /**
   * 显示日期选择器
   */
  showDatePicker() {
    this.setData({
      showDatePicker: true
    });
  },

  /**
   * 关闭日期选择器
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
      'formData.matchDate': date,
      showDatePicker: false
    });
  },

  /**
   * 显示拥有区域选择器
   */
  showFromPicker() {
    this.setData({
      showFromPicker: true
    });
  },

  /**
   * 关闭拥有区域选择器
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
      'formData.fromArea': area,
      showFromPicker: false
    });
  },

  /**
   * 显示目标区域选择器
   */
  showToPicker() {
    this.setData({
      showToPicker: true
    });
  },

  /**
   * 关闭目标区域选择器
   */
  closeToPicker() {
    this.setData({
      showToPicker: false
    });
  },

  /**
   * 切换目标区域选择（多选）
   */
  toggleToArea(e) {
    const area = e.currentTarget.dataset.area;
    const { fromArea, toAreas } = this.data.formData;

    // 不能选择与拥有区域相同的座位
    if (area === fromArea) {
      wx.showToast({
        title: '不能选择拥有的座位',
        icon: 'none',
        duration: 1500
      });
      return;
    }

    // 切换选择状态
    const index = toAreas.indexOf(area);
    let newToAreas = [...toAreas];

    if (index > -1) {
      // 已选择，则取消选择
      newToAreas.splice(index, 1);
    } else {
      // 未选择，则添加
      newToAreas.push(area);
    }

    this.setData({
      'formData.toAreas': newToAreas
    });
  },

  /**
   * 判断区域是否已选择
   */
  isAreaSelected(area) {
    return this.data.formData.toAreas.indexOf(area) > -1;
  },

  /**
   * 确认目标区域选择
   */
  confirmToAreas() {
    const { toAreas } = this.data.formData;
    
    if (toAreas.length === 0) {
      wx.showToast({
        title: '请至少选择一个目标区域',
        icon: 'none'
      });
      return;
    }

    this.setData({
      showToPicker: false
    });
  },

  /**
   * 清空所有目标区域
   */
  clearAllToAreas() {
    this.setData({
      'formData.toAreas': []
    });
  },

  /**
   * 移除单个目标区域标签
   */
  removeToArea(e) {
    const area = e.currentTarget.dataset.area;
    const { toAreas } = this.data.formData;
    const index = toAreas.indexOf(area);

    if (index > -1) {
      let newToAreas = [...toAreas];
      newToAreas.splice(index, 1);
      this.setData({
        'formData.toAreas': newToAreas
      });
    }
  },

  /**
   * 输入联系方式
   */
  onContactInput(e) {
    this.setData({
      'formData.contact': e.detail.value
    });
  },

  /**
   * 输入备注
   */
  onRemarkInput(e) {
    this.setData({
      'formData.remark': e.detail.value
    });
  },

  /**
   * 阻止事件冒泡
   */
  stopPropagation() {
    // 阻止点击弹窗内容时关闭弹窗
  },

  /**
   * 表单验证
   */

  validateForm() {
    const { matchDate, fromArea, toAreas, contact } = this.data.formData;
    if (!matchDate) {
      wx.showToast({
        title: '请选择比赛日期',
        icon: 'none'
      });
      return false;
    }
    
    if (!fromArea) {
      wx.showToast({
        title: '请选择您拥有的座位',
        icon: 'none'
      });
      return false;
    }
    
    if (toAreas.length === 0) {
      wx.showToast({
        title: '请至少选择一个想换的座位',
        icon: 'none'
      });
      return false;
    }
    
    if (!contact) {
      wx.showToast({
        title: '请输入联系方式',
        icon: 'none'
      });
      return false;
    }
    
    // 验证联系方式格式（简单验证）
    if (contact.length < 5) {
      wx.showToast({
        title: '请输入有效的联系方式',
        icon: 'none'
      });
      return false;
    }
    
    return true;
    },
    /**
    
    提交发布
    */
    onSubmit() {
    // 验证表单
    if (!this.validateForm()) {
    return;
    }
    
    // 显示加载提示
    wx.showLoading({
      title: '发布中...',
      mask: true
    });
    
    // 模拟发布请求
    setTimeout(() => {
      wx.hideLoading();
    
      // TODO: 这里应该调用后端接口保存数据
      console.log('发布数据:', this.data.formData);
    
      // 发布成功提示
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 2000
      });
    
      // 延迟返回首页
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        });
      }, 2000);
    }, 1500);
    },
    /**
    
    取消发布
    */
    onCancel() {
    const { matchDate, fromArea, toAreas, contact, remark } = this.data.formData;
    
    // 如果有填写内容，提示确认
    if (matchDate || fromArea || toAreas.length > 0 || contact || remark) {
      wx.showModal({
        title: '确认取消',
        content: '您填写的内容将不会保存，确定要取消吗？',
        confirmColor: '#667eea',
        success: (res) => {
          if (res.confirm) {
            wx.navigateBack();
          }
        }
      });
    } else {
      wx.navigateBack();
    }
    }
    })