<template>
  <view>
    <!-- 商品项盒子 -->
    <view class="goods-item">
      <!-- 左侧区域盒子 -->
      <view class="goods-item-left">
        <!-- 图片 -->
        <image class="goods-pic" :src="goods.goods_small_logo || defaultPic"></image>
      </view>
      <!-- 右侧区域盒子 -->
      <view class="goods-item-right">
        <!-- 标题 -->
        <view class="goods-name">{{goods.goods_name}}</view>
        <!-- 其他元素 -->
        <view class="goods-info-box">
          <!-- 价格 -->
          <view class="goods-price">{{goods.goods_price.toFixed(2)}}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    name:"my-goods",
    // 参数节点
    props:{
      // 商品信息对象
      goods:{
        type: Object,
        default: {}
      }
    },
    // 数据节点
    data() {
      return {
        // 默认图片
        defaultPic:'https://img3.doubanio.com/f/movie/8dd0c794499fe925ae2ae89ee30cd225750457b4/pics/movie/celebrity-default-medium.png'
      };
    },
    // 生命周期函数
    
  }
</script>

<style lang="scss">
  // 商品项样式
  .goods-item{
    display: flex;
    padding: 10px 5px;
    border-bottom: 1px solid #f0f0f0;
    .goods-item-left{
      margin-right: 5px;
      .goods-pic{
        width: 100px;
        height: 100px;
        display: block;
      }
    }
    .goods-item-right{
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .goods-name{
        font-size: 13px;
      }
      .goods-info-box{
        .goods-price{
          font-size: 16px;
          color: #c00000;
        }
      }
    }
  }
</style>