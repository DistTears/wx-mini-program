// pages/contact/contact.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    //   创建颜色数组
    colorList:[],
    // 节流阀，默认是开启的
    isLoading:false
  },
//   获取颜色数据方法
getColor(){
    // 关闭节流阀
    this.setData({
        isLoading:true
    })
    // 新增loading效果
    wx.showLoading({
      title: '数据加载中...',
    })
    // 发送网络请求
    wx.request({
      url: 'https://applet-base-api-t.itheima.net/api/color',
      "method":"GET",
      "success":({data:res})=>{
          this.setData({
              colorList:[...this.data.colorList,...res.data]
          })
      },
    //   无论获取成功还是失败都手动关闭loading效果
    "complete":()=>{
        wx.hideLoading()
        // 开启节流阀
        this.setData({
            isLoading:false
        })
    },
    })
},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    //   页面加载时获取颜色数据
    this.getColor()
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
    //   当节流阀开启的时候，不再获取数据
    if(this.data.isLoading){
        return
    }
      this.getColor()
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})