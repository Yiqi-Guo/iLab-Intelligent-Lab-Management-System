const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

exports.main=async(event, context) =>{
    try{
       return await db.collection('reservation_s').doc(event.id).update({
         data:{
           reserve_state:"已取消"
         }
       })
    }catch(e){console.log(e)}
    
}