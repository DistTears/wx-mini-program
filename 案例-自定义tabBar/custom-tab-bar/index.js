// custom-tab-bar/index.js
import {storeBindingsBehavior} from "mobx-miniprogram-bindings"
import {store} from "../store/store"
Component({
    behaviors:[storeBindingsBehavior],
    storeBindings:{
        store,
        fields:{
            active:'activeIndex',
            info:'info'
        },
        actions:{
            updateActive:'updateActive'
        }
    },
    options:{
        "styleIsolation":"shared"
    },
    // 数据监听器
    observers:{
        'info':function(val){
            this.setData({
                'list[1].info' : val
            })
        }
    },
  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    list: [
        {
            "pagePath": "/pages/home/home",
            "text": "首页",
            "iconPath": "/image/tabs/home.png",
            "selectedIconPath": "/image/tabs/home-active.png",
            "info":0
        },
        {
          "pagePath": "/pages/message/message",
          "text": "消息",
          "iconPath": "/image/tabs/message.png",
          "selectedIconPath": "/image/tabs/message-active.png",
          "info":2
      },
      {
          "pagePath": "/pages/contact/contact",
          "text": "联系我们",
          "iconPath": "/image/tabs/contact.png",
          "selectedIconPath": "/image/tabs/contact-active.png",
          "info":0
      }
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onChange(event) {
        // 更新全局active属性
        this.updateActive(event.detail)
        // tabBar的跳转：
        wx.switchTab({
          url: this.data.list[event.detail].pagePath,
        })
      },
  }
})