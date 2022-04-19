// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
})

const db=cloud.database();

exports.main = async (event, context) => {
    if(event.info.lab_type==1){
        try{
            return await db.collection('reservation_t').where({
              user_account:event.account,
              reserve_state:"预约成功",
              building:event.info.building,
              no:event.info.no
            }).update({
                data:{
                  reserve_state:"已完成"
                }
              })
        }catch(e){console.log(e)}
    }
    else{
        try{
            return await db.collection('reservation_s').where({
              user_account:event.account,
              reserve_state:"预约成功",
              building:event.info.building,
              no:event.info.no
            }).update({
                data:{
                  reserve_state:"已完成"
                }
              })
        }catch(e){console.log(e)}
    }
}