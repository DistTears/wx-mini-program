<template>
  <view>
    <!-- 搜索模块 -->
    <my-search @click="gotoSearch"></my-search>
    <!-- 分类模块 -->
    <view class="scroll-view-container">
      <!-- 左滚动区域 -->
      <scroll-view class="left-scroll-view" :style="{height:wh +'px'}" scroll-y="true" >
        <block v-for="(item,i) in cateList" :key="i">
          <view :class="['left-scroll-view-item',i === active ? 'active': '']" @click="activeChanged(i)">{{item.cat_name}}</view>
        </block>
      </scroll-view>
      <!-- 右滚动区域 -->
      <scroll-view class="right-scroll-view" :style="{height:wh + 'px'} " scroll-y="true" :scroll-top="scrollTop" >
         <!-- 二级分类标题区域 -->
        <view class="cate-lv2" v-for="(item2,i2) in cateLevel2" :key="i2">      
          <view class="cate-lv2-title">/ {{item2.cat_name}} /</view>
          <!-- 三级分类图片区域 -->
          <view class="cate-lv3-list">
            <navigator class="cate-lv3-item" v-for="(item3,i3) in item2.children" :key="i3" :url="`/subpkg/goods_list/goods_list?query=${item3.cat_name}`">
              <!-- 图片 -->
              <image :src="item3.cat_icon"></image>
              <!-- 文本 -->
              <text>{{item3.cat_name}}</text>
            </navigator>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
// 导入自己封装的 mixin 模块
import badgeMix from '@/mixins/tabbar-badge.js'

export default {
  // 将 badgeMix 混入到当前的页面中进行使用
  mixins: [badgeMix],
    data() {
      return {
        // 分类数据列表
        cateList: [],
        // 二级分类数据列表
        cateLevel2:[],
        // 本机可用屏幕高度
        wh: 0,
        // 被选中的索引
        active: 0,
        // 滚动条到顶距离
        scrollTop: 0
      };
    },
    // 生命周期函数
    onLoad() {
      // 获取分类列表数据
      this.getCateList()
      // 获取本机可用屏幕高度
      const sysInfo = uni.getSystemInfoSync()
      console.log('本机信息', sysInfo)
      // 赋值
      this.wh = sysInfo.windowHeight - 50

    },
    // 方法
    methods: {
      // 实现获取分类列表数据
      async getCateList() {
        const {
          data: res
        } = await uni.$http.get('/api/public/v1/categories')
        // 请求失败
        if (res.meta.status !== 200) {
          return uni.$showMsg()
        }
        // 请求成功
        this.cateList = res.message
        console.log('分类数据', res.message)
        // 为二级数据列表赋值
        this.cateLevel2 = res.message[0].children
      },
      // 点击事件处理
      activeChanged(i){
        this.active = i
        // 为二级数据列表重新赋值
        this.cateLevel2 = this.cateList[i].children,
        // 重置scrollTop的值
        this.scrollTop = this.scrollTop ? 0 : 0.1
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
  // 分类模块样式
  .scroll-view-container {
    display: flex;
    // 左侧滚动区域样式
    .left-scroll-view {
      width: 120px;
    }

    // 左侧滚动项样式
    .left-scroll-view-item {
      background-color: #F7F7F7;
      line-height: 60px;
      text-align: center;
      font-size: 12px;
      // 激活项样式
      &.active{
        background-color: #FFFFFF;
        position: relative;
        // 激活时前方的红线
        &::before{
          content: '';
          display: block;
          width: 3px;
          height: 30px;
          background-color: #C00000;
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
        }
      }
    }
    // 右侧滚动区域
    .right-scroll-view{
      background-color: #FFFFFF;
      // 二级分类标题
      .cate-lv2-title{
        font-size: 12px;
        font-weight: bold;
        text-align: center;
        padding: 15px 0;
      }
      // 三级分类
      .cate-lv3-list{
        display: flex;
        flex-wrap: wrap;
        .cate-lv3-item{
          width: 33.3%;
          margin-bottom: 10px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          image{
            width: 60px;
            height: 60px;
          }
          text{
            font-size: 12px;
          }
        }
      }
    }
  }
</style>