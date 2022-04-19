const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const _ = db.command;

// 用戶注冊
exports.main = async (event,context) => {
	//注冊后修改user
    return await db.collection('users').where({
		account:event.account
	}).update({
      data: {
		  password:event.password,
		  register:true
	  },
	  success:function(){
		  wx.showToast({
			title: '注册成功',
			duration:1000,
		  })
	  },
	  fail:function(){
		  wx.showToast({
			title: '注册失败!',
			duration:1000,
		  })
	  }
    });

};