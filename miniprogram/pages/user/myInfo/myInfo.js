// pages/student/myInfo/myInfo.js
let app = getApp();
import Toast from '../../../miniprogram_npm/@vant/weapp/toast/toast';
Page({

  data: {
    active:"myinfo",
    account:'',
    name:'',
    avater:'',
    newPsd:'',//新密码
    reNewPsd:'',//再次输入的新密码
    hideModal: true, //模态框的状态  true-隐藏  false-显示
  },

  onLoad: function () {
    //检测登录状态
    if(app.globalData.logined_account === "" && app.globalData.logined_account == undefined ){
      wx.redirectTo({
        url: '/pages/login/login',
      })
  }else{
      this.setData({
        account:app.globalData.logined_account,
        name:app.globalData.logined_name,
        avater:app.globalData.logined_avater,
      });
  }
  },
  //导航栏跳转
  tabClick:function(e){
    this.setData({ active: e.detail });
    // console.log(e)
    if(e.detail == "affair"){
        wx.reLaunch({
          url: '../index/index',
        })
    }else if(e.detail == "myinfo"){
        wx.navigateTo({
          url: '../myInfo/myInfo',
        })
    }
  },
  //扫一扫
  scan(e){
    let info;
    wx.scanCode({
      onlyFromCamera: true,
      success(res){
        console.log(res);
        let js = res.result;
        info = JSON.parse(js);
        console.log(info)
        if(info.code_type==""&&info.code_type==undefined){
            Toast("无法识别该二维码")
        }else if(info.code_type=="check_in"){
          let account = app.globalData.logined_account;
          wx.cloud.callFunction({
            name:"checkIn",
            data:{
              info:info,
              account:account
            }
          }).then(res=>{
            console.log(res);
            if(res.result.stats.updated>0){
              Toast("签到成功");
            }else{
              Toast("签到失败")
            }
          })
        }else if(info.code_type=="device"){
            console.log("设备查询")
            Toast("查询成功");
          wx.navigateTo({
            url: '../deviceInfo/index?info='+js,
          })
        }
      }
    })
  },

  //修改密码表单提交
  formSubmit(e){
    console.log(e);
    var that = this;
    that.setData({
      newPsd:e.detail.value.newPsd,
      reNewPsd:e.detail.value.reNewPsd
    });
    // console.log("newPsd=>"+that.data.newPsd);
    // console.log("reNewPsd=>"+that.data.reNewPsd);
    if(that.data.newPsd==that.data.reNewPsd){
      let account = app.globalData.logined_account;
      wx.cloud.callFunction({
        name:"userManage",
        data:{
          type:'updatePassword',
          account:that.data.account,
          password:that.data.newPsd
        }
      }).then(
        res=>{
          if(res.result.success){
            wx.showToast({
              title: '修改成功',
              icon:'success'
            });
            this.setData({hideModal: true});
          }
        }
      )
    }else{
      wx.showToast({
        title: '两次密码输入不相同，请重新输入！',
        icon:'error'
    })}
  },

  //模态框取消
  modalCancel(){
    wx.showToast({
      title: '取消修改',
      icon:'none'
    })
    this.setData({
      hideModal:true,
    })
  },

 // 显示遮罩层 
 showModal() {
  var that = this;
  that.setData({
    hideModal: false
  })
  var animation = wx.createAnimation({
    duration: 300, //动画的持续时间 默认400ms 数值越大，动画越慢 数值越小，动画越快 
    timingFunction: 'ease', //动画的效果 默认值是linear 
  })
  this.animation = animation
  setTimeout(function() {
    that.fadeIn(); //调用显示动画 
  }, 200)
},

// 隐藏遮罩层 
hideModal() {
  var that = this;
  var animation = wx.createAnimation({
    duration: 300, //动画的持续时间 默认400ms 数值越大，动画越慢 数值越小，动画越快 
    timingFunction: 'ease', //动画的效果 默认值是linear 
  })
  this.animation = animation
  that.fadeDown(); //调用隐藏动画 
  setTimeout(function() {
    that.setData({
      hideModal: true
    })
  }, 720) //先执行下滑动画，再隐藏模块 
},

//动画集 
fadeIn() {
  this.animation.translateY(0).step()
  this.setData({
    animationData: this.animation.export() //动画实例的export方法导出动画数据传递给组件的animation属性 
  })
},
fadeDown() {
  this.animation.translateY(300).step()
  this.setData({
    animationData: this.animation.export(),
  })},
  //退出登录
  logout(){
    wx.reLaunch({//如果使用其他的方法，在登陆界面会有返回上一级标志
      url: '/pages/login/login',
    });
    //清除账号信息
    app.globalData.logined_account="";
    app.globalData.logined_name="";
  },
  //绑定微信
  bindwx(){
    let that = this;
    let openid;
    let avater;
    const db = wx.cloud.database();
    //获取用户的openid
    wx.cloud.callFunction({
      name:"bindwx",
      data:{
        type:"getOpenid"
      }
    }).then(res=>{
      //console.log(res);
      openid = res.result.openid;
    });
    //获取用户信息
    wx.getUserProfile({
      lang:"zh_CN",
      desc: '您的信息将用于绑定ilab账号',
      success:(userRes)=>{
        //console.log(userRes);
        avater = userRes.userInfo.avatarUrl;//微信头像
        //判断是否已绑定微信账号
        if(app.globalData.logined_openid===""){
          //未绑定,则绑定微信
          wx.cloud.callFunction({
            name:"bindwx",
            data:{
              type:"updateOpenid",
              account:that.data.account,
              _openid:openid
            }
          }).then(bindres=>{
            //console.log(bindres)
            Toast('绑定成功!')
          });
          //修改头像
          wx.cloud.callFunction({
            name:"bindwx",
            data:{
              type:"changeAvater",
              account:that.data.account,
              avater:avater
            }
          });
          that.setData({avater:avater})
        }else{
          //已绑定
          Toast('该账号已绑定，无需重复绑定！');
        }
      }
    });
  },
queryRecord(){
  wx.navigateTo({
    url: '../query/index',
  })
}
})