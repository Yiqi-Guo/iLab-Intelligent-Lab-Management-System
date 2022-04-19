const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

//添加用戶
exports.main = async (event, context) => {
  await db.collection('blacklist').add({
    data: { 
	  account: event.account,
    reason:event.reason,
    name:event.name,
    class:event.class
    }
  });
  return {
    success: true
  };
};