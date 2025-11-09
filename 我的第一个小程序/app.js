// app.js
// promise化
import {promisifyAll} from 'miniprogram-api-promise'
const wxp = wx.p = {}
promisifyAll(wx,wxp)

App({
  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
  },
  onShow(){
      console.log("小程序启动，或者从后台进行前台显示时触发")
  },
  onHide(){
      console.log("小程序从前台进入后台时触发，")
  },
  globalData: {
    userInfo: null
  }
})
