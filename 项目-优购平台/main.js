// 导入$http顶级对象
import {
  $http
} from "@escook/request-miniprogram"
// 配置新的网络请求
uni.$http = $http
// 配置请求根路径
$http.baseUrl = 'https://api-hmugo-web.itheima.net'

// 封装提示弹窗
uni.$showMsg = function(title = '数据请求失败!', duration = 1500) {
  uni.showToast({
    title,
    duration,
    icon: 'none'
  })
}

// #ifndef VUE3
import Vue from 'vue'
import App from './App'
// 导入store实例
// import store from "./store/store.js"

// 配置请求拦截器
$http.beforeRequest = function(options) {
  if (options.url.indexOf('/my/') !== -1) {
    // 为请求头添加身份认证字段
    options.header = {
      // 字段的值可以直接从 vuex 中进行获取
      Authorization: store.state.m_user.token,
    }
  }
  // 显示loading效果
  uni.showLoading({
    title: '数据加载中'
  })

}
// 配置响应拦截器
$http.afterRequest = function(options) {
  // 隐藏loading效果
  uni.hideLoading()
}

Vue.config.productionTip = false

App.mpType = 'app'

const app = new Vue({
  ...App,
  // 挂载store
  store
})
app.$mount()
// #endif

// #ifdef VUE3
import {
  createSSRApp
} from 'vue'
import store from '@/store/store.js'
import App from './App.vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(store)
  return {
    app
  }
}
// #endif