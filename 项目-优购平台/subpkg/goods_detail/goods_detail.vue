<template>
  <view v-if="goodsDetail.goods_name" style="padding-bottom: 50px;">
    <!-- 轮播图区域 -->
    <swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
      <!-- 轮播图项 -->
      <swiper-item v-for="(item,i) in goodsDetail.pics" @click="preview(i)">
        <image :src="item.pics_big" mode=""></image>
      </swiper-item>
    </swiper>
    <!-- 商品信息区域 -->
    <view class="goods-info-box">
      <!-- 价格 -->
      <view class="price">{{goodsDetail.goods_price}}</view>
      <!-- 信息主体-->
      <view class="goods-info-body">
        <!-- 名称 -->
        <view class="goods-name">{{goodsDetail.goods_name}}</view>
        <!-- 收藏图标 -->
        <view class="favi">
          <!-- 图标 -->
          <uni-icons type="star" size="18" color="gray"></uni-icons>
          <!-- 文本 -->
          <text>收藏</text>
        </view>

      </view>
      <!-- 运费 -->
      <view class="yf">快递:免运费</view>
    </view>
    <!-- 商品详情区域 -->
    <rich-text :nodes="goodsDetail.goods_introduce"></rich-text>
    <!-- 底部导航区域 -->
    <view class="goods_nav">
      <uni-goods-nav :fill="true" :options="options" :buttonGroup="buttonGroup" @click="onClick"
        @buttonClick="buttonClick" />
    </view>
  </view>
</template>

<script>
  // 导入vue方法
  import {
    mapState,
    mapMutations,
    mapGetters
  } from "vuex"
  export default {
    // 侦听器
    watch: {
      // 监听total值的变化
      total: {
        handler(newVal) {
          const findResult = this.options.find(x => x.text === '购物车')
          findResult.info = newVal
        },
        immediate: true
      }
    },
    // 计算属性
    computed: {
      ...mapState('m_cart', ['cart']),
      
      ...mapGetters('m_cart', ['total'])
    },
    // 数据节点
    data() {
      return {
        // 商品信息对象
        goodsDetail: {},
        options: [{
          icon: 'shop',
          text: '店铺',
        }, {
          icon: 'cart',
          text: '购物车',
          info: 2
        }],
        buttonGroup: [{
            text: '加入购物车',
            backgroundColor: '#ff0000',
            color: '#fff'
          },
          {
            text: '立即购买',
            backgroundColor: '#ffa200',
            color: '#fff'
          }
        ]
      };
    },
    // 生命周期函数
    onLoad(options) {
      //页面加载
      const goods_id = options.goods_id
      // 获取商品信息对象
      this.getGoodsDetail(goods_id)
    },
    // 方法节点
    methods: {
      ...mapMutations('m_cart', ['addToCart']),

      // 获取商品信息对象方法
      async getGoodsDetail(goods_id) {
        console.log('123',goods_id)
        const {
          data: res
        } = await uni.$http.get('/api/public/v1/goods/detail', {
          goods_id
        })
        if (res.meta.status !== 200) {
          return uni.$showMsg()
        }
        console.log('当前商品信息', res.message)
        // 修改图片底边留白和后缀.webp图片不显示的问题
        res.message.goods_introduce = res.message.goods_introduce.replace(/<img /g, '<img style = "display:block;"')
          .replace(/webp/g, 'jpg')
        this.goodsDetail = res.message
      },
      // 图片预览点击事件
      preview(i) {
        uni.previewImage({
          current: i,
          urls: this.goodsDetail.pics.map(x => x.pics_big)
        })
      },
      // 导航左侧按钮点击处理函数
      onClick(e) {
        console.log('点击了', e)
        if (e.content.text === '购物车') {
          uni.switchTab({
            url: '/pages/cart/cart'
          })
        }
      },
      // 导航右侧按钮点击处理函数
      buttonClick(e) {
        console.log('点击了', e)
        // 点击了加入购物车按钮
        if (e.content.text === '加入购物车') {
          //封装商品数据
          const goods = {
            goods_id: this.goodsDetail.goods_id, // 商品的Id
            goods_name: this.goodsDetail.goods_name, // 商品的名称
            goods_price: this.goodsDetail.goods_price, // 商品的价格
            goods_count: 1, // 商品的数量
            goods_small_logo: this.goodsDetail.goods_small_logo, // 商品的图片
            goods_state: true // 商品的勾选状态
          }
          // 调用方法
          this.addToCart(goods)
        }

      }
    }
  }
</script>

<style lang="scss">
  // 轮番图样式
  swiper {
    height: 750rpx;

    image {
      width: 100%;
      height: 100%;
    }
  }

  // 商品信息样式
  .goods-info-box {
    padding: 10px;
    padding-right: 0;

    .price {
      color: #c00000;
      font-size: 18px;
      margin: 10px 0;

    }

    .goods-info-body {
      display: flex;
      justify-content: space-between;

      .goods-name {
        font-size: 13;
        margin-right: 10px;
      }

      .favi {
        width: 120px;
        font-size: 12px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-left: 1px solid #efefef;
        color: gray;
      }
    }

    .yf {
      margin: 10px 0;
      font-size: 12px;
      color: gray;
    }
  }

  // 底部导航样式
  .goods_nav {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
  }
</style>