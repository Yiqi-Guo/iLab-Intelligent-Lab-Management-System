// pages/login/login.js  111
const app = getApp();
import Toast from '../../miniprogram_npm/@vant/weapp/toast/toast';

Page({
  data: {
    account: '',
    password: ''
  },

  submitForm(e) {
    let that = this;
    const db = wx.cloud.database(); //调取数据库
    //console.log("account=>" + e.detail.value.account + "\n" + "pwd=>" + e.detail.value.password);
    db.collection('users').where({ //设置要查询的表以及查询条件
      account: e.detail.value.account,
      password: e.detail.value.password
    }).get({ //查询数据
      success(res) { //成功后res即为返回的数据 res.data是一个数组，包含所有查询到的记录
        //console.log(res);
        if (res.data.length == 0) { //没有查询到目标
          Toast.fail('用户名或密码错误!');
        } else { //登陆成功 根据用户类型跳转到相应的界面
          Toast.success('登录成功！');
          //console.log(res);
          that.login(res);
        }
      }
    })
  },
  //登录函数
  login(res){
    //设置全局变量(用以检测用户的登录情况)
    app.globalData.logined_account = res.data[0].account;
    app.globalData.logined_name = res.data[0].name;
    app.globalData.logined_openid = res.data[0]._openid;
    app.globalData.logined_avater = res.data[0].avater;
    app.globalData.logined_class = res.data[0].class;
    //页面跳转
    if (res.data[0].class == "学生") { 
      wx.reLaunch({
        url: "/pages/user/index/index",
      })
    }
    else if (res.data[0].class == "教师") { 
      wx.reLaunch({
        url: "/pages/user/index/index",
      })
    }
    else if (res.data[0].class == "管理员") {
      wx.reLaunch({
        url: "/pages/manager/index/index",
      })
    }
    else if (res.data[0].class == "维护员") {
      wx.reLaunch({
        url: "/pages/maintainer/index/index",
      })
    };
  },
  //使用微信登录
  wxlogin(){
    let openId;
    let that = this;
    const db = wx.cloud.database();
    //获取openId
    wx.cloud.callFunction({
      name:"bindwx",
      data:{
        type:"getOpenid"
      }
    }).then(res=>{
      console.log(res);
      openId=res.result.openid;
      db.collection('users').where({
        _openid:openId
      }).get().then(queryRes=>{
        console.log(queryRes);
        if(queryRes.data.length ===1){//登录
          Toast.success('登录成功!')
          that.login(queryRes);
        }else{
          Toast.fail('未绑定，请使用账号密码登录后绑定!')
        }
      })
    });
  },
  //忘记密码，注册界面 跳转
  pageChange(e) {
    let choice = e.target.dataset.choice;
    // console.log(choice);
    if (choice === "forget") {
      wx.navigateTo({
        url: '../forget/forget',
      })
    } else if (choice === "reg") {
      wx.navigateTo({
        url: '../register/register',
      })
    }
  }
})