// components/test/test.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {

  },
//   设置正则表达式
options:{
    //满足该正则表达式的都属于纯数据字段
    pureDataPattern:/^_/
},

  /**
   * 组件的初始数据
   */
  data: {
    //   创建_rgb对象
    _rgb:{
        r:0,
        g:0,
        b:0
    },
    // 创建color字符串
    fullColor:'0,0,0'
  },

  /**
   * 组件的方法列表
   */
  methods: {
    //   实现按钮点击事件
    changeR(){
        this.setData({
            '_rgb.r':this.data._rgb.r + 5 > 255?255 : this.data._rgb.r + 5
        })
    },
    changeB(){
        this.setData({
            '_rgb.b':this.data._rgb.b + 5 > 255?255 : this.data._rgb.b + 5
        })
    },
    changeG(){
        this.setData({
            '_rgb.g':this.data._rgb.g + 5 > 255?255 : this.data._rgb.g + 5
        })
    },
    randomColor(){
        this.setData({
            '_rgb.r' : Math.floor(Math.random() * 256),
            '_rgb.g' : Math.floor(Math.random() * 256),
            '_rgb.b' : Math.floor(Math.random() * 256)
        })
    }
  },
//   添加监听事件
observers:{
    "_rgb.**":function(obj){
        this.setData({
            fullColor:`${obj.r},${obj.g},${obj.b}`
        })
    }
},
// 页面生命周期函数
pageLifetimes:{
    show(){
     this.randomColor()
    }
}
})