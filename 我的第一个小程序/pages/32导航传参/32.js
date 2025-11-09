// pages/32导航传参/32.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
//   编程式导航传参
  gotoInfo(e){
      wx.navigateTo({
        url: '/pages/30声明式导航/30?name=zs&age=20',
      })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    //   接受来自导航栏的参数
      console.log(options)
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