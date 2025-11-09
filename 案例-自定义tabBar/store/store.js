import {observable,action} from "mobx-miniprogram"

export const store = observable({
    // 数据
    activeIndex: 0,
    info: 2,
    // 计算属性
    //方法
    updateActive:action(function(index){
        this.activeIndex = index
    }),
    updateInfo:action(function(step){
        this.info += step
    })
})