
//1.导入插件
// import Vue from "vue"
import {createStore} from "vuex"
import moduleCart from "./cart.js"
import moduleUser from './user.js'

// 2.安装插件
// Vue.use(Vuex)

// 3.创建store实例对象
const store = createStore({
  // 挂载模块
  modules:{
    // 购物车模块
    'm_cart' : moduleCart,
    // 用户地址模块
    'm_user' : moduleUser,
  }
  
})

// 4.向外开放store实例
export default store
