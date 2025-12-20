// pages/post-detail/post-detail.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    postId: null,
    postDetail: null,
    showApplyModal: false,
    showTargetPicker: false,
    
    // 申请表单
    applyForm: {
      targetArea: '',
      myArea: '',
      myContact: '',
      message: ''
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const postId = options.id;
    this.setData({ postId });
    this.loadPostDetail(postId);
  },

  /**
   * 加载帖子详情
   */
  loadPostDetail(postId) {
    wx.showLoading({
      title: '加载中...',
      mask: true
    });

    // TODO: 这里应该调用后端接口获取帖子详情
    // 现在使用 mock 数据
    setTimeout(() => {
      const mockData = {
        id: postId,
        avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        nickname: '座位猎人',
        matchDate: '2025年12月31日',
        fromArea: '一层 205',
        toAreas: ['内场 103', '内场 104', '内场 110'],
        contact: 'wx_ivl2025',
        remark: '本人持有一层205座位，视野不错但想换到内场体验氛围。座位在第8排，靠近过道，进出方便。如果您有内场座位愿意换到一层，欢迎联系！可小幅补差价。',
        publishTime: '3小时前'
      };

      wx.hideLoading();
      this.setData({
        postDetail: mockData
      });
    }, 800);
  },

  /**
   * 复制联系方式
   */
  copyContact() {
    wx.setClipboardData({
      data: this.data.postDetail.contact,
      success: () => {
        wx.showToast({
          title: '已复制联系方式',
          icon: 'success'
        });
      }
    });
  },

  /**
   * 联系用户
   */
  contactUser() {
    const contact = this.data.postDetail.contact;
    
    wx.showModal({
      title: '联系方式',
      content: `联系方式：${contact}\n\n点击"复制"可复制到剪贴板`,
      confirmText: '复制',
      cancelText: '取消',
      confirmColor: '#667eea',
      success: (res) => {
        if (res.confirm) {
          this.copyContact();
        }
      }
    });
  },

  /**
   * 打开申请换座弹窗
   */
  applySwap() {
    this.setData({
      showApplyModal: true,
      applyForm: {
        targetArea: '',
        myArea: '',
        myContact: '',
        message: ''
      }
    });
  },

  /**
   * 关闭申请弹窗
   */
  closeApplyModal() {
    this.setData({
      showApplyModal: false
    });
  },

  /**
   * 显示目标区域选择器
   */
  showTargetPicker() {
    this.setData({
      showTargetPicker: true
    });
  },

  /**
   * 关闭目标区域选择器
   */
  closeTargetPicker() {
    this.setData({
      showTargetPicker: false
    });
  },

  /**
   * 选择目标区域
   */
  selectTargetArea(e) {
    const area = e.currentTarget.dataset.area;
    this.setData({
      'applyForm.targetArea': area,
      showTargetPicker: false
    });
  },

  /**
   * 输入我的座位
   */
  onMyAreaInput(e) {
    this.setData({
      'applyForm.myArea': e.detail.value
    });
  },

  /**
   * 输入联系方式
   */
  onMyContactInput(e) {
    this.setData({
      'applyForm.myContact': e.detail.value
    });
  },

  /**
   * 输入留言
   */
  onMessageInput(e) {
    this.setData({
      'applyForm.message': e.detail.value
    });
  },

  /**
   * 阻止事件冒泡
   */
  stopPropagation() {
    // 阻止点击弹窗内容时关闭弹窗
  },

  /**
   * 验证申请表单
   */
  validateApplyForm() {
    const { targetArea, myArea, myContact } = this.data.applyForm;

    if (!targetArea) {
      wx.showToast({
        title: '请选择想换的座位',
        icon: 'none'
      });
      return false;
    }

    if (!myArea) {
      wx.showToast({
        title: '请输入您的座位信息',
        icon: 'none'
      });
      return false;
    }

    if (!myContact) {
      wx.showToast({
        title: '请输入联系方式',
        icon: 'none'
      });
      return false;
    }

    if (myContact.length < 5) {
      wx.showToast({
        title: '请输入有效的联系方式',
        icon: 'none'
      });
      return false;
    }

    return true;
  },

  /**
   * 提交申请
   */
  submitApply() {
    // 验证表单
    if (!this.validateApplyForm()) {
      return;
    }

    wx.showLoading({
      title: '提交中...',
      mask: true
    });

    // TODO: 这里应该调用后端接口提交申请
    setTimeout(() => {
      wx.hideLoading();

      console.log('申请数据:', {
        postId: this.data.postId,
        ...this.data.applyForm
      });

      // 提交成功
      wx.showToast({
        title: '申请已提交',
        icon: 'success',
        duration: 2000
      });

      // 关闭弹窗
      this.setData({
        showApplyModal: false
      });

      // 延迟返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 2000);
    }, 1500);
  },

  /**
   * 分享
   */
  onShareAppMessage() {
    return {
      title: `换座需求：${this.data.postDetail.fromArea} → ${this.data.postDetail.toAreas.join('/')}`,
      path: `/pages/post-detail/post-detail?id=${this.data.postId}`
    };
  }

})