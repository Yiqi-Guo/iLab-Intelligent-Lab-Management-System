const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

//删除用戶
exports.main = async (event, context) => {
  await db.collection('blacklist').where({
    account:event.account
  }).remove();
};