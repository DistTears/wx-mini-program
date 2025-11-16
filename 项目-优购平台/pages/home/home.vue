<template>
  <view>
    <!-- 搜索模块 -->
    <view class="search-box">
      <my-search @click="gotoSearch"></my-search>
    </view>
    <!-- 轮播图模块 -->
    <swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
      <swiper-item  v-for="(item,i) in swiperList" :key="i">
        <navigator class="swiper-item" :url="'/subpkg/goods_detail/goods_detail?goods_id=' + item.goods_id">
          <image :src="item.image_src"></image>
        </navigator>
      </swiper-item>
    </swiper>
    <!-- 导航栏模块 -->
    <view class="nav-list">
      <view class="nav-item" v-for="(item,i) in navList" :key="i" @click="navClickHandler(item)">
        <image :src="item.image_src" class="nav-img"></image>
      </view>
    </view>
    <!-- 楼层模块 -->
    <view class="floor-list">
      <view class="floor-item" v-for="(item,i) in floorList" :key="i">
        <!-- 标题 -->
        <image :src="item.floor_title.image_src" class="floor-title"></image>
        <!-- 图片 -->
        <view class="floor-img-box">
          <!-- 左图片 -->
          <navigator class="left-img-box" :url="item.product_list[0].url">
            <image :src="item.product_list[0].image_src" mode="widthFix" :style="{width:item.product_list[0].image_width + 'rpx'}"></image>
          </navigator>
          <!-- 右图片 -->
          <view class="right-img-box">
            <navigator class="right-img-item" v-for="(item2,i2) in item.product_list" :key="i2" :url="item2.url" >
              <image v-if="i2 !== 0" :src="item2.image_src" mode="widthFix" :style="{width:item2.image_width +'rpx'}"></image>
            </navigator>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
// 导入自己封装的 mixin 模块
import badgeMix from '@/mixins/tabbar-badge.js'

export default {
  // 将 badgeMix 混入到当前的页面中进行使用
  mixins: [badgeMix],
    // 数据存放
    data() {
      return {
        // 轮播图数据
        swiperList:[],
        // 导航栏数据
        navList:[],
        // 楼层数据
        floorList:[]
      };
    },
    // 生命周期函数
    onLoad() {
      // 获取轮播图数据
      this.getSwiperList()
      // 获取导航栏数据
      this.getNavList()
      // 获取楼层数据
      this.getFloorList()
    },
    // 方法
    methods:{
      // 获取轮播图数据
      async getSwiperList(){
        const {data:res} = await uni.$http.get('/api/public/v1/home/swiperdata')
        // 请求失败
        if(res.meta.status !== 200){
          // 给出提示
         return uni.$showMsg()
        }
        // 请求成功
        this.swiperList = res.message
        console.log('轮播图数据',res.message)
        uni.$showMsg('数据请求成功!')
      },
      // 获取导航栏数据
      async getNavList() {
        const {data:res} = await uni.$http.get('/api/public/v1/home/catitems')
        // 请求失败
        if(res.meta.status !== 200){
          //给出提示
          return uni.$showMsg()
        }
        //请求成功
        this.navList = res.message
        console.log('导航栏数据',res.message)
        
      },
      // 导航栏事件处理
      navClickHandler(item){
        if(item.name === '分类'){
          uni.switchTab({
            url:'/pages/cate/cate'
          })
        }
      },
      // 获取楼层数据
      async getFloorList(){
        const {data : res} = await uni.$http.get('/api/public/v1/home/floordata')
        // 请求失败
        if(res.meta.status !== 200){
          return uni.$showMsg()
        }
        // 在赋值数据之前对url进行处理
        res.message.forEach(floor =>{
          floor.product_list.forEach(
          prod => {
                prod.url = '/subpkg/goods_list/goods_list?' + prod.navigator_url.split('?')[1]
              }
          )
        })
        // 请求成功
        this.floorList = res.message
        console.log('楼层数据',res.message)
      },
      // 搜索跳转方法
        gotoSearch(){
        uni.navigateTo({
          url:'/subpkg/search/search'
        })
      }
    }
  }
</script>

<style lang="scss">
  // 搜索吸顶样式
  .search-box{
    position: sticky;
    top: 0;
    z-index: 999;
  }
  // 轮番图样式
  swiper {
    height: 330rpx;
    .swiper-item,
    image {
      width: 100%;
      height: 100%
    }
  }
  // 导航栏样式
  .nav-list {
    display: flex;
    justify-content: space-around;
    margin:15px 0px;
    .nav-img{
      width: 128rpx;
      height: 140rpx;
    }
  }
  // 楼层样式
  .floor-list{
    .floor-item{
      // 标题
      .floor-title{
        width: 100%;
        height: 60rpx;
        display: flex;
      }
      // 图片
      .floor-img-box{
        display: flex;
        padding: 10rpx;
        .right-img-box{
          display: flex;
          flex-wrap: wrap;
          justify-content: space-around;
        }
        
      }
      
    }
  }
</style>