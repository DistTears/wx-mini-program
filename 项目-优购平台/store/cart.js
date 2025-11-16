// 购物车store模块
export default {
  // 1.命名空间
  namespaced: true,
  // 2.state数据节点
  state: () => ({
    // 购物车数组
    cart: JSON.parse(uni.getStorageSync('cart') || '[]')
  }),
  // 3.修改方法节点
  mutations: {
    // 加入购物车方法
    addToCart(state, goods) {
      const findResult = state.cart.find(x => x.goods_id === goods.goods_id)
      if (!findResult) {
        state.cart.push(goods)
      } else {
        findResult.goods_count++
      }

      // 持久化存储
      this.commit('m_cart/saveToStorage')
    },
    // 持久化存储方法
    saveToStorage(state) {
      uni.setStorageSync('cart', JSON.stringify(state.cart))
    },
    // 更新商品状态
    updateGoodsState(state, goods) {
      const findResult = state.cart.find(x => x.goods_id === goods.goods_id)
      if (findResult) {
        findResult.goods_state = !findResult.goods_state
      }
      // 持久化存储
      this.commit('m_cart/saveToStorage')
    },
    // 更新商品数量
    updateGoodsCount(state, goods) {
      const findResult = state.cart.find(x => x.goods_id === goods.goods_id)
      if (findResult) {
        findResult.goods_count = goods.goods_count
      }
      // 持久化存储
      this.commit('m_cart/saveToStorage')
    },
    // 删除商品
    removeGoodsById(state, goods_id) {
      state.cart = state.cart.filter(x => x.goods_id !== goods_id)
      // 持久化存储
      this.commit('m_cart/saveToStorage')
    },
    // 全选和反选
    updateAllGoodsState(state,newState){
      state.cart.forEach(x => x.goods_state = newState)
      // 持久化存储
      this.commit('m_cart/saveToStorage')
    }
  },
  // 4.获取方法
  getters: {
    // 统计商品总数
    total(state) {
      let sum = 0
      state.cart.forEach(x => sum += x.goods_count)
      return sum
    },
    // 统计已勾选商品的总数目
    checkedCount(state) {
     return  state.cart.filter(x => x.goods_state).reduce((total, item) => total += item.goods_count, 0)
    },
    // 计算总价格
    checkedGoodsAmount(state){
     return state.cart.filter(x => x.goods_state).reduce((total,item)=>total += item.goods_count * item.goods_price ,0).toFixed(2)
    }
  }
}