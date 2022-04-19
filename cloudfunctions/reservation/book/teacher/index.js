const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

exports.main=async(event, context) =>{
    let createTime = db.serverDate();
    await db.collection('reservation_t').add({
        data:{
            createTime:createTime,
            user_account:event.account,
            user_name:event.name,
            user_class:event.class,
            no:event.no,
            building:event.building,
            date:event.date,
            time:event.time,
            reserve_state:"预约成功"
        }
    })
    return {
        success: true
    };
}