// pages/home/home.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    //   轮播图数据数组
    swiperList:[],
    // 九宫格数据数组
    gridList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    //   页面加载的时候调用
    this.getSwiperList()
    this.getGridList()
  },

//   获取轮番图中的数据
getSwiperList(e){
    wx.request({
      url: 'https://applet-base-api-t.itheima.net/slides',
      method:"GET",
      success:(res)=>{
         this.setData({
             swiperList:res.data
         })
      }
    })
},
// 获取九宫格数据
getGridList(e){
    wx.request({
      url: 'https://applet-base-api-t.itheima.net/categories',
      method:"GET",
      success:(res)=>{
          this.setData({
              gridList:res.data
          })
      }
    })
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