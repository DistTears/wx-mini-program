// pages/14数据绑定/14.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    //   创建普通数据
    info: '123456',
    // 创建图像动态属性
    imgSrc: '/image/1.png',
    //创建10以内的随机数
    randomNum1:Math.random() * 10,
    // 创建100以内的随机数
    randomNum2:Math.random().toFixed(2)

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