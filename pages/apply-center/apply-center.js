// pages/apply-center/apply-center.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    currentTab: 0,
    
    receivedList: [
      {
        id: 1,
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        nickname: 'IVL粉丝',
        matchDate: '2026年1月1日',
        targetArea: '一层 205',
        theirArea: '二层 310',
        theirContact: 'wx_ivlfan2025',
        message: '您好，我的座位在二层视野也不错，想换到一层体验一下，期待与您交换！',
        applyTime: '2小时前',
        status: 'pending'
      },
      {
        id: 2,
        avatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        nickname: '电竞爱好者',
        matchDate: '2025年12月31日',
        targetArea: '内场 103',
        theirArea: '一层 215',
        theirContact: 'wx123456',
        message: '我有一层215的座位，希望能换到内场，可以小幅补差价！',
        applyTime: '5小时前',
        status: 'approved'
      },
      {
        id: 3,
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        nickname: '看台之星',
        matchDate: '2026年1月2日',
        targetArea: '内场 110',
        theirArea: '二层 305',
        theirContact: '',
        message: '',
        applyTime: '1天前',
        status: 'rejected'
      }
    ],
    
    sentList: [
      {
        id: 101,
        targetAvatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        targetNickname: '座位猎人',
        matchDate: '2025年12月31日',
        targetArea: '内场 103',
        myArea: '一层 201',
        targetContact: 'wx_hunter888',
        message: '您好，我非常想换到内场感受现场氛围，期待您的回复！',
        applyTime: '3小时前',
        status: 'approved'
      },
      {
        id: 102,
        targetAvatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132',
        targetNickname: '观赛达人',
        matchDate: '2026年1月3日',
        targetArea: '一层 208',
        myArea: '二层 318',
        targetContact: '',
        message: '想换到一层，方便进出，谢谢！',
        applyTime: '6小时前',
        status: 'pending'
      },
      {
        id: 103,
        targetAvatar: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0?wx_fmt=jpeg',
        targetNickname: '换座专家',
        matchDate: '2026年1月1日',
        targetArea: '内场 112',
        myArea: '一层 202',
        targetContact: '',
        message: '',
        applyTime: '1天前',
        status: 'rejected'
      }
    ],
    
    receivedCount: 0,
    sentCount: 0,
    
    showApproveModal: false,
    currentApproveId: null
  },

  onLoad: function(options) {
    this.loadApplyData();
  },

  onShow: function() {
    this.loadApplyData();
  },

  loadApplyData: function() {
    const receivedCount = this.data.receivedList.filter(item => item.status === 'pending').length;
    const sentCount = this.data.sentList.filter(item => item.status === 'pending').length;
    
    this.setData({
      receivedCount: receivedCount,
      sentCount: sentCount
    });
  },

  switchTab: function(e) {
    const tab = parseInt(e.currentTarget.dataset.tab);
    this.setData({
      currentTab: tab
    });
  },

  copyContact: function(e) {
    const contact = e.currentTarget.dataset.contact;
    wx.setClipboardData({
      data: contact,
      success: function() {
        wx.showToast({
          title: '已复制联系方式',
          icon: 'success'
        });
      }
    });
  },

  handleReject: function(e) {
    const id = e.currentTarget.dataset.id;
    const that = this;
    
    wx.showModal({
      title: '确认拒绝',
      content: '确定要拒绝这个换座申请吗？',
      confirmColor: '#667eea',
      success: function(res) {
        if (res.confirm) {
          that.rejectApply(id);
        }
      }
    });
  },

  rejectApply: function(id) {
    const that = this;
    wx.showLoading({
      title: '处理中...',
      mask: true
    });

    setTimeout(function() {
      wx.hideLoading();
      
      const receivedList = that.data.receivedList.map(function(item) {
        if (item.id === id) {
          item.status = 'rejected';
        }
        return item;
      });

      that.setData({ 
        receivedList: receivedList
      });
      that.loadApplyData();

      wx.showToast({
        title: '已拒绝申请',
        icon: 'success'
      });
    }, 1000);
  },

  handleApprove: function(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({
      showApproveModal: true,
      currentApproveId: id
    });
  },

  closeApproveModal: function() {
    this.setData({
      showApproveModal: false,
      currentApproveId: null
    });
  },

  confirmApprove: function() {
    const id = this.data.currentApproveId;
    const that = this;
    
    wx.showLoading({
      title: '处理中...',
      mask: true
    });

    setTimeout(function() {
      wx.hideLoading();
      
      const receivedList = that.data.receivedList.map(function(item) {
        if (item.id === id) {
          item.status = 'approved';
        }
        return item;
      });

      that.setData({ 
        receivedList: receivedList,
        showApproveModal: false,
        currentApproveId: null
      });
      that.loadApplyData();

      wx.showToast({
        title: '已同意换座',
        icon: 'success',
        duration: 2000
      });
    }, 1000);
  },

  handleCancel: function(e) {
    const id = e.currentTarget.dataset.id;
    const that = this;
    
    wx.showModal({
      title: '确认取消',
      content: '确定要取消这个换座申请吗？',
      confirmColor: '#667eea',
      success: function(res) {
        if (res.confirm) {
          that.cancelApply(id);
        }
      }
    });
  },

  cancelApply: function(id) {
    const that = this;
    wx.showLoading({
      title: '处理中...',
      mask: true
    });

    setTimeout(function() {
      wx.hideLoading();
      
      const sentList = that.data.sentList.filter(function(item) {
        return item.id !== id;
      });

      that.setData({ 
        sentList: sentList
      });
      that.loadApplyData();

      wx.showToast({
        title: '已取消申请',
        icon: 'success'
      });
    }, 1000);
  },

  stopPropagation: function() {
    // 阻止事件冒泡
  }

})