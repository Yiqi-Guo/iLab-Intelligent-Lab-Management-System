const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

//修改密码
exports.main = async (event, context) => {
  await db.collection('users').where({
    account:event.account
  }).update({
    data: {
      password:event.password
    }
  });
  return {
    success: true
  };
};
