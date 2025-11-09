// pages/27数据请求-get和post/27.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
//   实现GET按钮的点击事件
getUser(e){
    // 调用request发送get请求
    wx.request({
      url: 'https://applet-base-api-t.itheima.net/api/get',
      method:'GET',
      data:{
          name:'zs',
          age:20,
      },
      success:(res)=>{
          console.log(res.data)
      }
    })
},
//   实现POST按钮的点击事件
postUser(e){
    // 调用request发送get请求
    wx.request({
      url: 'https://applet-base-api-t.itheima.net/api/post',
      method:'POST',
      data:{
          name:'1s',
          gender:'男'
      },
      success:(res)=>{
          console.log(res.data)
      }
    })
},

  /**
   * 生命周期函数--监听页面加载
   * 在这里可以在页面加载的时候就获取数据
   */
  onLoad(options) {
      this.getUser()
      this.postUser()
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