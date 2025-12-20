Page({
  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatarUrl: 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0',
      nickname: '座位交换用户',
      userId: 'IVL20241220001'
    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('个人中心页面加载');
  },

  /**
   * 点击修改按钮
   */
  onEditProfile() {
    console.log('edit profile');
    wx.showToast({
      title: '编辑功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 点击我的帖子
   */
  onMyPosts() {
    console.log('我的帖子');
    wx.showToast({
      title: '我的帖子功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 点击关于我们
   */
  onAbout() {
    console.log('关于我们');
    wx.showToast({
      title: '关于我们功能开发中',
      icon: 'none',
      duration: 2000
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})