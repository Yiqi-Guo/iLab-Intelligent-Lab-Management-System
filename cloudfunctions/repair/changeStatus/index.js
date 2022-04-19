const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

exports.main=async(event, context) =>{
    console.log(event)
    await db.collection('repairRecord').doc(event.item_id).update({
        data:{//千万不要少了这一层哇！！data：{}
        status:event.status,
        maintainer_account:event.maintainer_account
        }

     
    })
    return {
        success: true
    };
}