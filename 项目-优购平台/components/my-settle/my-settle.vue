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
      <view class="btn-settle">结算({{checkedCount}})</view>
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
      ...mapGetters('m_cart', ['checkedCount', 'total','checkedGoodsAmount']),
      // 是否全选
      isFullCheck() {
        return this.checkedCount === this.total
      }
    },
    data() {
      return {

      };
    },
    // 方法
    methods: {
      ...mapMutations('m_cart', ['updateAllGoodsState']),
      // 全选点击事件
      changeAllState() {
        this.updateAllGoodsState(!this.isFullCheck)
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