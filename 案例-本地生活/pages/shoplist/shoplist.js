// pages/shoplist/shoplist.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    //   保存导航栏中传递到参数
      query:{},
    //   创建渲染列表所需的数据节点
    shopList:[],
    page:1,
    pageSize:10,
    total:0,
    // 节流数据节点
    isLoading:false
  },

//   获取商品列表数据的方法
getShopList(cb){
    // 节流
    this.setData({
        isLoading:true
    })
    // 展示上拉触底loading效果
    wx.showLoading({
      title: '数据加载中',
    })
    // 发送数据请求
    wx.request({
      url: `https://applet-base-api-t.itheima.net/categories/${this.data.query.id}/shops`,
      method:"GET",
      data:{
          _page:this.data.page,
          _limit:this.data.pageSize
      },
      success:(res)=>{
          console.log("商品列表数据",res)
        //   赋值商品列表数据
        this.setData({
            shopList:[...this.data.shopList,...res.data],
            total:res.header['X-Total-Count'] - 0
        })
      },
      complete:(res)=>{
        //   隐藏上拉触底loading效果
        wx.hideLoading(),
        // 节流
        this.setData({
            isLoading:false
        })
        // 指定的关闭下拉刷新
        cb && cb()
      }
    })
},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    //   获取导航栏中传递的参数
    console.log("查看导航栏中的参数",options)
    this.setData({
        query: options
    })
    //页面加载初始化数据
    this.getShopList()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    //   设置标题
    wx.setNavigationBarTitle({
      title: this.data.query.title,
    })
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
    //   重置数据，并重新渲染
    this.setData({
        page:1,
        total:0,
        shopList:[]
    })
    this.getShopList(()=>{
        wx.stopPullDownRefresh()
    })
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    if(this.data.pageSize * this.data.page >= this.data.total ){
        wx.showToast({
          title: '没有更多数据了',
        })
        return
    }
      if(this.data.isLoading){
          return
      }
    
    //   更新数据节点，再重新渲染
    this.setData({
        page:this.data.page + 1,
    })
    this.getShopList()
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})