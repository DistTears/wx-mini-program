<template>
  <view>
    <!-- 结算区域盒子 -->
    <view class="my-settle-container">
      <!-- 全选盒子 -->
      <label class="radio" @click="changeAllState">
        <radio :checked="isFullCheck" color="#c00000" /><text>全选</text>
      </label>
      <!-- 合计盒子 -->
      <view class="amount-box">合计:<text class="amount">￥{{checkedGoodsAmount}}</text></view>
      <!-- 结算按钮盒子 -->
      <view class="btn-settle" @click="settlement">结算({{checkedCount}})</view>
    </view>
  </view>
</template>

<script>
  import {
    mapState,
    mapGetters,
    mapMutations
  } from "vuex"
  export default {
    name: "my-settle",
    // 计算属性
    computed: {
      ...mapGetters('m_cart', ['checkedCount', 'total', 'checkedGoodsAmount']),
      ...mapGetters('m_user', ['addstr']),
      ...mapState('m_user', ['token', 'redirectInfo']),
      ...mapState('m_cart', ['cart']),
      // 是否全选
      isFullCheck() {
        return this.checkedCount === this.total
      }
    },
    data() {
      return {
        // 默认倒计时
        seconds: 3,
        // 定时器id
        timer: null
      };
    },
    // 方法
    methods: {
      ...mapMutations('m_cart', ['updateAllGoodsState']),
      ...mapMutations('m_user', ['updateRedirectInfo']),
      // 全选点击事件
      changeAllState() {
        this.updateAllGoodsState(!this.isFullCheck)
      },
      // 结算按钮点击事件
      settlement() {
        // 判断商品是否选择
        if (!this.checkedCount) return uni.$showMsg('未选择商品！')
        // 判断地址是否选择
        if (!this.addstr) return uni.$showMsg('未选择地址！')
        //判断是否登录
        // if(!this.token) return uni.$showMsg('未登录！')
        if (!this.token) return this.delayNavigate()

        // 微信支付
        this.payOrder()
      },
      // 展示倒计时事件
      showTips(n) {
        uni.showToast({
          icon: 'none',
          title: '请登录后再结算！' + n + ' 秒后自动跳转到登录页',
          mask: true,
          duration: 1500
        })
      },
      // 自动跳转事件
      delayNavigate() {
        // 初始化默认事件
        this.seconds = 3
        // 调用一次展示
        this.showTips(this.seconds)
        // 设置定时器
        this.timer = setInterval(() => {
          this.seconds--
          // 对事件<=0进行判断
          if (this.seconds <= 0) {
            // 清除定时器
            clearInterval(this.timer)
            // 跳转页面
            uni.switchTab({
              url: '/pages/my/my',
              success: (res) => {
                this.updateRedirectInfo({
                  openType: 'switchTab',
                  from: '/pages/cart/cart'
                })
              }
            })
            return
          }
          this.showTips(this.seconds)
        }, 1000)
      },
      // 微信支付
      async payOrder() {
        // 1. 创建订单
        // 1.1 组织订单的信息对象
        const orderInfo = {
          // 开发期间，注释掉真实的订单价格，
          // order_price: this.checkedGoodsAmount,
          // 写死订单总价为 1 分钱
          order_price: 0.01,
          consignee_addr: this.addstr,
          goods: this.cart.filter(x => x.goods_state).map(x => ({
            goods_id: x.goods_id,
            goods_number: x.goods_count,
            goods_price: x.goods_price
          }))
        }
        // 1.2 发起请求创建订单
        const {
          data: res
        } = await uni.$http.post('/api/public/v1/my/orders/create', orderInfo)
        if (res.meta.status !== 200) return uni.$showMsg('创建订单失败！')
        // 1.3 得到服务器响应的“订单编号”
        const orderNumber = res.message.order_number

        // 2. 订单预支付
        // 2.1 发起请求获取订单的支付信息
        const {
          data: res2
        } = await uni.$http.post('/api/public/v1/my/orders/req_unifiedorder', {
          order_number: orderNumber
        })
        // 2.2 预付订单生成失败
        if (res2.meta.status !== 200) return uni.$showError('预付订单生成失败！')
        // 2.3 得到订单支付相关的必要参数
        const payInfo = res2.message.pay

        // 3. 发起微信支付
        // 3.1 调用 uni.requestPayment() 发起微信支付
        const [err, succ] = await uni.requestPayment(payInfo)
        // 3.2 未完成支付
        if (err) return uni.$showMsg('订单未支付！')
        // 3.3 完成了支付，进一步查询支付的结果
        const {
          data: res3
        } = await uni.$http.post('/api/public/v1/my/orders/chkOrder', {
          order_number: orderNumber
        })
        // 3.4 检测到订单未支付
        if (res3.meta.status !== 200) return uni.$showMsg('订单未支付！')
        // 3.5 检测到订单支付完成
        uni.showToast({
          title: '支付完成！',
          icon: 'success'
        })
      }

    }
  }
</script>

<style lang="scss">
  // 最外层盒子样式
  .my-settle-container {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50px;
    background-color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-left: 5px;
    font-size: 14px;

    .radio {
      display: flex;
      align-items: center;

    }

    .amount-box {
      .amount {
        color: #c00000;
        font-weight: bold;
      }
    }

    .btn-settle {
      height: 50px;
      min-width: 100px;
      background-color: #c00000;
      color: white;
      line-height: 50px;
      text-align: center;
      padding: 0 10px;

    }

  }
</style>