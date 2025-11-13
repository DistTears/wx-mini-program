<template>
  <view>
    <view class="goods-list">
      <view v-for="(goods,i) in goodsList" :key="i" @click="gotoDetail(goods)">
        <my-goods :goods="goods"></my-goods>
      </view>
    </view>

  </view>
</template>

<script>
  export default {
    // 数据节点
    data() {
      return {
        // 创建获取数据所需要的参数对象
        queryObj:{
          query: '',//关键字
          cid:'',//分类id
          pagenum: 1,//页码值
          pagesize: 10,//每页的数据
        },
        // 商品数据列表
        goodsList: [],
        //商品总数
        total: 0,
        //节流阀
        isLoading: false
      };
    },
    // 生命周期函数
    onLoad(options){
      // 页面加载
      // 获取并赋值页面参数
      this.queryObj.query = options.query || ''
      this.queryObj.cid = options.cid || ''
      // 获取商品数据列表
      this.getGoodsList()
    },
    onReachBottom(){
      // 数据加载完毕判断
      if(this.queryObj.pagenum * this.queryObj.pagesize >= this.total){
        return uni.$showMsg('没有更多数据了！')
      }
      // 节流阀判断
      if(this.isLoading){
        return
      }
      // 上拉触底
      this.queryObj.pagenum += 1
      this.getGoodsList()
    },
    onPullDownRefresh(){
        // 下拉更新
        this.queryObj.pagenum = 1,
        this.isLoading = false,
        this.goodsList = [],
        this.total = 0,
        // 重置数据
        this.getGoodsList(()=>{
          uni.stopPullDownRefresh()
        })
    },
    // 方法
    methods:{
      // 商品数据列表获取
      async getGoodsList(cb){
        // 开启节流阀
        this.isLoading = true
        const {data : res} = await uni.$http.get('/api/public/v1/goods/search', this.queryObj)
     
 
        if(res.meta.status !== 200) {
          return uni.$showMsg()
        }
        console.log('商品列表',res.message)
        this.goodsList = [...this.goodsList,...res.message.goods]
        this.total = res.message.total
        //关闭节流阀
        this.isLoading = false
        // 停止loading效果
        cb && cb()
       
        
      },
      // 点击商品项处理方法
      gotoDetail(item){
        uni.navigateTo({
          url:'/subpkg/goods_detail/goods_detail?goods_id=' + item.goods_id
        })
      }
    },
   
  }
</script>

<style lang="scss">

</style>