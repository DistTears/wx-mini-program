// 导入observable和action方法
import {observable,action} from "mobx-miniprogram"
// 导出实例对象
export const store = observable({
    // 数据字段
    numA: 1,
    numB: 1,
    // 计算属性
    get sum(){
        return this.numA + this.numB
    },
    // 提供修改数据的方法
    updateNumA:action(function(step){
        this.numA += step
    }),
    updateNumB:action(function(step){
        this.numB += step
    })
})