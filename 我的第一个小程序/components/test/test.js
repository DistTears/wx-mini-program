// components/test/test.js
  //   导入behavior
  const myBehavior =  require("../../behaviors/my-behaviors")
Component({
    // 挂在behavior
    behaviors:[myBehavior],
  /**
   * 组件的属性列表
   */
  properties: {
    //   接受传过来的值
    // 完整方法
    max:{
        type:Number,
        value:10
    },
    // 简化写法
    max:Number,
    // 接收父传过来的数据
    count:Number
  },
  options:{
    //   设置多插槽
      multipleSlots:true
  },

  /**
   * 组件的初始数据
   */
  data: {
    //   创建数据
    count:0,
    // 实现数据监听器
    n1:0,
    n2:0,
    sum:0,
    
  },


  /**
   * 组件的方法列表
   */
  methods: {
    //   按钮的事件点击
    addCount(){
        this.setData({
            count:this.data.count + 1,
            // 也可以修改properties属性中定义的值
            max:this.properties.max + 1
        })
        // 调用自定义方法
        this._showToast()
        // 调用父类传递的方法
        this.triggerEvent("sync",{value:this.properties.count})
    },
    // 创建自定义方法
    _showToast(){
        wx.showToast({
          title: 'count的值是' + this.data.count,
        })
    },
    addN1(){
        this.setData({
            n1:this.data.n1 + 1
        })
    },
    addN2(){
        this.setData({
            n2:this.data.n2 + 1
        })
    }
   
  },
   // 监听器
   observers:{
    "n1,n2":function(new1,new2){
        this.setData({
            sum: new1 + new2
        })
    }
},
// 旧方法创建生命周期函数(不再演示，已经被取消)
//新方法创建生命周期函数
lifetimes:{
    created(){
        console.log("created函数执行")
    },
    attached(){
        console.log("attached函数执行")
    },
    detached(){
        console.log("detached函数执行")
    }
}
})