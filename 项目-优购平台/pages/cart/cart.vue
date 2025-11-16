<template>
  <view class="container" v-if="cart.length !== 0">
    <!-- 收获地址区域 -->
    <my-address></my-address>
    <!-- 标题区域 -->
    <view class="cart-title">
      <!-- 图标 -->
      <uni-icons type="shop" size="18"></uni-icons>
      <!-- 文本 -->
      <text class="cart-title-text">购物车</text>
    </view>
    <!-- 商品列表区域 -->
    <uni-swipe-action>
      <block v-for="(goods,i) in cart" :key="i" >
        <uni-swipe-action-item :right-options="options" @click="swipeActionClickHandler(goods)">
          <my-goods :goods="goods" :show-num="true" :show-radio="true" @radio-change="radioChangeHandler"
            @num-change="numChangeHandler"
             @click="checkedGoods"
            ></my-goods>
        </uni-swipe-action-item>
      </block>
    </uni-swipe-action>
    <!-- 结算区域 -->
    <my-settle></my-settle>




  </view>
  <!-- 购物车为空区域 -->
  <view class="empty-cart" v-else>
    <!-- 图片 -->
    <image class="empty-img" src="/static/cart_empty@2x.png"></image>
    <!-- 文本 -->
    <text class="tip-text">空空如也~</text>
  </view>
</template>

<script>
  // 导入自己封装的 mixin 模块
  import badgeMix from '@/mixins/tabbar-badge.js'
  import {
    mapState,
    mapMutations,
    mapGetters
  } from 'vuex'

  export default {

    // 将 badgeMix 混入到当前的页面中进行使用
    mixins: [badgeMix],
    // 计算属性
    computed: {
      ...mapState('m_cart', ['cart'])
    },
    data() {
      return {
        // 滑动删除按钮配置
        options:[
          {
            text:'删除',
            style:{
              backgroundColor: '#c00000'
            }
          }
        ]
      };
    },
    // 方法
    methods: {
      ...mapMutations('m_cart', ['updateGoodsState', 'updateGoodsCount','removeGoodsById']),
      // 单选框点击
      radioChangeHandler(e) {
        console.log('单选框点击', e)
        this.updateGoodsState(e)
      },
      // 商品数量点击
      numChangeHandler(e) {
        console.log('商品数量点击', e)
        this.updateGoodsCount(e)
      },
      // 滑动删除事件
      swipeActionClickHandler(goods){
        console.log('商品删除',goods)
        this.removeGoodsById(goods.goods_id)
      },
      // 点击商品处理事件
      checkedGoods(item){
        uni.navigateTo({
          url: '/subpkg/goods_detail/goods_detail?goods_id=' + item.goods_id
        })
      }
    }
  }
</script>

<style lang="scss">
  // 最外区域盒子
  .container{
    padding-bottom: 50px;
  }
  // 标题区域
  .cart-title {
    height: 40px;
    display: flex;
    align-items: center;
    font-size: 14px;
    margin-left: 5px;
    border-bottom: 1px solid #efefef;

    .cart-title-text {
      margin-left: 10px;
    }
  }
  // 空购物车样式
  .empty-cart{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 150px;
    .empty-img{
      width: 90px;
      height: 90px;
    }
    .tip-text{
      font-size: 12px;
      color: gray;
      margin-top: 15px;
    }
  }
</style>