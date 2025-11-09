// components/test56/test56.js
import { storeBindingsBehavior} from "mobx-miniprogram-bindings"
import {store} from "../../store/store"
Component({
    behaviors:[storeBindingsBehavior],
    storeBindings:{
        store,
        fields:{
            numA:'numA',
            numB:'numB',
            sum:'sum',
          
        },
        actions:{
            updateNumB:'updateNumB'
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

  },


  /**
   * 组件的方法列表
   */
  methods: {
      //   实现按钮的tap事件处理函数
btnHandler2(e){
    this.updateNumB(e.target.dataset.step)
}
  }
})