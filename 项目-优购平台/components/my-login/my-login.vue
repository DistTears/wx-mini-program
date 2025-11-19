<template>
  <view class="login-container">
    <!-- 图标 -->
    <uni-icons type="contact-filled" size="100" color="#AFAFAF"></uni-icons>
    <!-- 按钮 -->
    <button type="primary" class="btn-login" open-type="getUserInfo" @getuserinfo="getUserInfo">一键登录</button>
    <!-- 提示盒子 -->
    <view class="tips-text">登录后尽享更多权益</view>
  </view>
</template>

<script>
  import {
    mapState,
    mapGetters,
    mapMutations
  } from 'vuex'
  export default {
    name: "my-login",
    // 计算属性
    computed: {
      ...mapState('m_user', ['userinfo','redirectInfo'])
    },
    data() {
      return {

      };
    },
    // 方法
    methods: {
      ...mapMutations('m_user', ['updateUserinfo', 'updateToken','updateRedirectInfo']),
      // 按钮点击事件
      getUserInfo(e) {
        console.log('用户信息获取', e.detail)
        // 判断是否获取用户信息成功
        if (e.detail.errMsg === 'getUserInfo:fail auth deny') return uni.$showMsg('您取消了登录授权！')
        // 获取用户信息成功， e.detail.userInfo 就是用户的基本信息
        // console.log(e.detail.userInfo)

        // 3. 将用户的基本信息存储到 vuex 中
        this.updateUserinfo(e.detail.userInfo)
        // 获取登录成功后的 Token 字符串
        this.getToken(e.detail)
      },
      // 调用登录接口，换取永久的 token
      getToken(info) {
        // 调用微信登录接口
        uni.login({
          provider: 'univerify',
          univerifyStyle: {
            fullScreen: true
          },
          fail: (err) => {
            return uni.$showError('登录失败！')
          },
          success: async (res) => {
            console.log('成功', res)
            // 判断是否 uni.login() 调用失败
            if (res.errMsg !== 'login:ok') return uni.$showError('登录失败！')
            // 准备参数对象
            const query = {
              code: res.code,
              encryptedData: info.encryptedData,
              iv: info.iv,
              rawData: info.rawData,
              signature: info.signature
            }

            // 换取 token
            const {
              data: loginResult
            } = await uni.$http.post('/api/public/v1/users/wxlogin', query)
            console.log('登录信息', loginResult)
            // 由于api限制，此处直接通过即可
            // if (loginResult.meta.status !== 200) return uni.$showMsg('登录失败！')
            // 2. 更新 vuex 中的 token
            this.updateToken('Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjIzLCJpYXQiOjE1NjQ3MzAwNzksImV4cCI6MTAwMTU2NDczMDA3OH0.YPt-XeLnjV-_1ITaXGY2FhxmCe4NvXuRnRB8OMCfnPo')
            //loginResult.message.token
            
            // 页面重定向
            this.navigateBack()
          }
        })



      },
      // 页面重定向事件
      navigateBack(){
        if(this.redirectInfo && this.redirectInfo.openType === 'switchTab'){
          uni.switchTab({
            url:this.redirectInfo.from,
            complete: () =>{
              this.updateRedirectInfo(null)
            }
          })
        }
      }
    }
  }
</script>

<style lang="scss">
  // 登录大盒子样式
  .login-container {
    height: 750rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: #f8f8f8;
    position: relative;
    overflow: hidden;

    &::after {
      display: block;
      position: absolute;
      width: 100%;
      height: 40px;
      left: 0;
      bottom: 0;
      background-color: white;
      border-radius: 100%;
      transform: translateY(50%);
    }

    .btn-login {
      width: 90%;
      border-radius: 100px;
      margin: 15px 0;
      background-color: #c00000;
    }

    .tips-text {
      font-size: 12px;
      color: gray;
    }
  }
</style>