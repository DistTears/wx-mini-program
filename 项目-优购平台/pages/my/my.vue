<template>
  <view class="container">
    <!-- 登录区域 -->
    <my-login v-if="!token"></my-login>
    <!-- 信息区域 -->
    <my-userinfo v-else></my-userinfo>
  </view>
</template>

<script>
// 导入自己封装的 mixin 模块
import badgeMix from '@/mixins/tabbar-badge.js'
import {mapState,mapGetters,mapMutations} from 'vuex'

export default {
  // 将 badgeMix 混入到当前的页面中进行使用
  mixins: [badgeMix],
  // 计算属性
  computed:{
    ...mapState('m_user',['token'])
  },
    data() {
      return {
        
      };
    }
  }
</script>

<style lang="scss">
.container{
  height: 100%;
}
</style>