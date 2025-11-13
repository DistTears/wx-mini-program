<template>
  <view>
    <!-- 搜索框模块 -->
    <view class="search-box">
      <uni-search-bar @input="input" radius="100" cancel-button="none"></uni-search-bar>
    </view>
    <!-- 搜索列表模块 -->
    <view class="sugg-list" v-if="searchList.length!== 0">
      <view class="sugg-item" v-for="(item,i) in searchList" :key="i" @click="gotoDetail(item.goods_id)">
        <view class="goods-name">{{item.goods_name}}</view>
        <uni-icons type="arrowright" size="16px"></uni-icons>
      </view>
    </view>
    <!-- 搜索历史模块 -->
    <view class="history-box" v-else>
      <!-- 标题 -->
      <view class="history-title">
        <!-- 文本 -->
        <text>搜索历史</text>
        <!-- 图标 -->
        <uni-icons type="trash" size="20" @click="cleanHistoryList"></uni-icons>
      </view>
      <view class="history-list">
        <!-- 标签 -->
        <uni-tag :text="item" v-for="(item,i) in historys" :key="i" @click="gotoGoodsList(item)"></uni-tag>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    // 数据节点
    data() {
      return {
        // 延时器
        timer: null,
        // 关键字
        kw: '',
        // 关键字数据列表
        searchList:[],
        // 搜索历史数据列表
        historyList:[]
      };
    },
    // 生命周期函数
    onLoad(){
      // 加载本地搜索历史
      this.historyList = JSON.parse(uni.getStorageSync('kw') || '[]')
    },
    // 计算属性
    computed:{
      historys(){
        return [...this.historyList].reverse()
      }
    },
    // 方法节点
    methods:{
      // 输入栏输入事件处理
      input(e){
        // 每次输入清除延时器
        clearTimeout(this.timer)
        // 创建新的延时器
        this.timer = setTimeout(()=>{
          // 获取关键字
          this.kw = e
          console.log('关键字',this.kw)
          // 获取关键字数据列表
          this.getSearchList()
        },500)
      },
      // 获取关键字数据事件处理
      async getSearchList(){
        if(this.kw === ''){
          this.searchList = []
          return
        }
        const {data : res} = await uni.$http.get('/api/public/v1/goods/qsearch', { query: this.kw })
        // 请求失败
        if(res.meta.status !== 200){
          return uni.$showMsg()
        }
        // 请求成功
        this.searchList = res.message
        console.log('关键字数据列表',res.message)
        // 调用保存历史方法
        this.saveSearchHstory()
      },
      // 数据列表跳转事件处理
      gotoDetail(goods_id){
        uni.navigateTo({
          url:'/subpkg/goods_detail/goods_detail?goods_id=' + goods_id
        })
      },
      // 保存历史方法
      saveSearchHstory(){
        // 转为set去重复
      const set =   new Set(this.historyList)
      set.delete(this.kw)
      set.add(this.kw)
      // set转数组
      this.historyList = Array.from(set)
      // 持久化本地
      uni.setStorageSync('kw',JSON.stringify(this.historyList))
      },
      // 清空历史记录
      cleanHistoryList(){
        this.historyList = [],
        uni.setStorageSync('kw','[]')
      },
      // 搜索历史跳转商品列表方法
      gotoGoodsList(kw){
        uni.navigateTo({
          url:'/subpkg/goods_list/goods_list?query=' + kw
        })
      }
    }
  }
</script>

<style lang="scss">
  // 设置吸顶效果
  .search-box{
    position: sticky;
    top:0;
    z-index: 999;
  }
  // 数据列表样式
  .sugg-list{
    padding: 0 5px;
    .sugg-item{
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      padding: 13px 0;
      border-bottom: 2px solid #efefef;
      .goods-name{
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-right: 3px;
      }
    }
  }
  // 搜索历史样式
  .history-box{
    padding: 0 5px;
    .history-title{
      display: flex;
      justify-content: space-between;
      height: 40px;
      font-size: 15px;
      border-bottom: 1px solid #efefef;
      align-items: center;
    }
    .history-list{
      display: flex;
      flex-wrap: wrap;
      .uni-tag{
        margin: 5px 5px 0 0;
        
      }
    }
  }
</style>