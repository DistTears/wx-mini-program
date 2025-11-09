// pages/16事件传参和数据同步/16.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
      count:0,
      msg:'你好'
  },
//   创建按钮监听事件
changeCount(e){
    // 重新设置count的值
    this.setData({
        count:this.data.count + e.target.dataset.info
    })
},
// 创建文本框监听事件
inputHandler(e){
  this.setData({
      msg:e.detail.value
  })
    console.log(e.detail.value)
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