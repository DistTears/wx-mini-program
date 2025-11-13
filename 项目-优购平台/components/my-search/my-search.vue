<template>
  <view>
    <!-- 外层容器 -->
    <view class="my-search-container" :style="{backgroundColor:bgcolor}" @click="searchBoxHandler">
      <!-- 内层容器 -->
      <view class="my-search-box" :style="{borderRadius:radius+'px'}">
        <!-- 图标 -->
        <uni-icons type="search" size="17px"></uni-icons>
        <!-- 文本 -->
        <text class="placeholder">搜索</text>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    name:"my-search",
    props:{
      bgcolor:{
        type:String,
        default:'#C00000'
      },
      radius:{
        type:Number,
        default:15
      }
    },
    data() {
      return {
        
      };
    },
    // 方法
    methods:{
      // 跳转点击事件处理
      searchBoxHandler(){
        this.$emit('click')
      }
    }
  }
</script>

<style lang="scss">
  // 外层容器样式
  .my-search-container{
    // background-color: #C00000;
    height: 50px;
    padding: 0 10px;
    display: flex;
    justify-content: center;
    // 内层容器样式
    .my-search-box{
      height: 36px;
      background-color: #ffffff;
      // border-radius: 15px;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      // 文本样式
      .placeholder{
        font-size: 15px;
        margin-right: 5px;
      }
    }
  }
</style>