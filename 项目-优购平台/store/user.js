export default {
  // 命名空间
  namespaced: true,
  // 数据节点
  state: () => ({
    address: JSON.parse(uni.getStorageSync('address') || '{}')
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