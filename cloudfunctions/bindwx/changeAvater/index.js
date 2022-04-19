const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database();


exports.main = async (event, context) => {
  await db.collection('users').where({
    account:event.account
  }).update({
    data: {
      avater:event.avater
    }
  });
  return {
    success: true
  };
};