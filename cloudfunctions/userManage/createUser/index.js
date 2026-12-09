const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

//添加用戶
exports.main = async (event, context) => {
  //教师、巡检员、维护员默认头像
  let ava = "cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/男老师头像.png";
  if(event.class==="学生") ava="cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/学生头像.png";
  if(event.class==="维护员") ava="cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/维护员头像.png";

  await db.collection('users').add({
    data: {
      account: event.account,
      name: event.name,
      class: event.class,
      register: false,
      _openid:"",
      avater:ava
    }
  });
  return {
    success: true
  };
};