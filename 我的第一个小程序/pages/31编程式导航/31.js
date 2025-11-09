// pages/31编程式导航/31.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
//   实现按钮点击，可以跳转到tabBar页面
  gotoMsg(e){
      wx.switchTab({
        url: '/pages/25全局配置-tabBar/25',
      })
  },
  //   实现按钮点击，可以跳转到非tabBar页面
  gotoMsg2(e){
    wx.navigateTo({
      url: '/pages/27数据请求-get和post/27',
    })
},

  //   实现按钮点击，可以回退
  gotoMsg2(e){
    wx.navigateBack({
        delta:1
    })
},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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