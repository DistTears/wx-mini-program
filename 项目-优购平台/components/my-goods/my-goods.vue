<template>
  <view>
    <!-- 商品项盒子 -->
    <view class="goods-item" >
      <!-- 左侧区域盒子 -->
      <view class="goods-item-left">
        <!-- 单选框 -->
        <radio :checked="goods.goods_state" color="#c00000" v-if="showRadio" @click="radioChangeHandler"></radio>
        <!-- 图片 -->
        <image class="goods-pic" :src="goods.goods_small_logo || defaultPic"></image>
      </view>
      <!-- 右侧区域盒子 -->
      <view class="goods-item-right">
        <!-- 标题 -->
        <view class="goods-name" @click="checkedGoods">{{goods.goods_name}}</view>
        <!-- 其他元素 -->
        <view class="goods-info-box">
          <!-- 价格 -->
          <view class="goods-price">{{goods.goods_price.toFixed(2)}}</view>
          <!-- 计算盒子 -->
          <uni-number-box :value="goods.goods_count" :min="1" v-if="showNum" @change="numChangeHandler"></uni-number-box>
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
      },
      // 是否显示单选框
      showRadio:{
        type:Boolean,
        default:false
      },
      // 是否显示计算盒子
      showNum:{
        type:Boolean,
        default:false
      }
    },
    // 数据节点
    data() {
      return {
        // 默认图片
        defaultPic:'https://img3.doubanio.com/f/movie/8dd0c794499fe925ae2ae89ee30cd225750457b4/pics/movie/celebrity-default-medium.png'
      };
    },
    // 方法
    methods:{
      radioChangeHandler(){
        this.$emit('radio-change',{
          goods_id : this.goods.goods_id,
          goods_state: this.goods.goods_state
        })
      },
      // 商品数量点击
      numChangeHandler(val){
        this.$emit('num-change',{
          goods_id : this.goods.goods_id,
          goods_count: +val
        })
      },
      //商品点击
      checkedGoods(){
        this.$emit('click',{
          goods_id:this.goods.goods_id
        })
      }
    }
    
  }
</script>

<style lang="scss">
  // 商品项样式
  .goods-item{
    width: 750rpx;
    box-sizing: border-box;
    display: flex;
    padding: 10px 5px;
    border-bottom: 1px solid #f0f0f0;
    .goods-item-left{
      margin-right: 5px;
      display: flex;
      justify-content: space-between;
      align-items: center;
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
      flex:1;
      .goods-name{
        font-size: 13px;
      }
      .goods-info-box{
        display: flex;
        align-items: center;
        justify-content:space-between;
        .goods-price{
          font-size: 16px;
          color: #c00000;
        }
      }
    }
  }
</style>