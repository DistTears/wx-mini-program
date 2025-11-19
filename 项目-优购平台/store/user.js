export default {
  // 命名空间
  namespaced: true,
  // 数据节点
  state: () => ({
    address: JSON.parse(uni.getStorageSync('address') || '{}'),
    // token字符串
    token: uni.getStorageSync('token') || '',
    // 用户信息
    userinfo : JSON.parse(uni.getStorageSync('userinfo') || '{}'),
    // 页面重定向
    redirectInfo:{}
  }),
  // 修改方法
  mutations: {
    // 更新地址数据
    updateAddress(state,address) {
      state.address = address
      this.commit('m_user/saveAddressToStore')
    },
    // 持久化存储
    saveAddressToStore(state){
      uni.setStorageSync('address',JSON.stringify(state.address))
    },
    // 更新token的方法
    updateToken(state,token){
      state.token = token
      this.commit('m_user/saveTokenToStore')
    },
    // token持久化存储
    saveTokenToStore(state){
      uni.setStorageSync('token',JSON.stringify(state.token))
    },
    // 更新userinfo方法
    updateUserinfo(state,info){
      state.userinfo = info
      this.commit('m_user/saveUserinfoToStore')
    },
    // 本地存储用户信息
    saveUserinfoToStore(state){
      uni.setStorageSync('userinfo',JSON.stringify(state.userinfo))
    },
    // 更新页面重定向
    updateRedirectInfo(state,info){
      state.redirectInfo = info
    }
  },
  // 获取方法
  getters: {
    // 收货详细地址的计算属性
    addstr(state) {
      if (!state.address.provinceName) return ''

      // 拼接 省，市，区，详细地址 的字符串并返回给用户
      return state.address.provinceName + state.address.cityName + state.address.countyName + state.address.detailInfo
    }
  }
}