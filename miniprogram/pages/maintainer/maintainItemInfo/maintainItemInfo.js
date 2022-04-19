// pages/maintainer/maintainItemInfo/maintainItemInfo.js
// const utils = require('../../../utils/utils');
let app = getApp();
const { default: Toast } = require("../../../miniprogram_npm/@vant/weapp/toast/toast");


Page({

    /**
     * 页面的初始数据
     */
    data: {
      item_id:'-1',
      item:{},
      account:''//当前维护员自己的账号
      
    },

    //认领维修任务
    acceptMaintain(e){
		let that = this;
		wx.cloud.callFunction({
			name:"repair",//云函数名
			data:{//要传的数据
				type:"changeStatus",//我们是一个云函数下分包写了几个函数，要多传一个type，告诉云函数调用这个函数
				item_id:that.data.item_id,
        status:2,//已认领
        maintainer_account:that.data.account
			}
		}).then(res=>{
          //  console.log(res);
            Toast.success('认领成功！\n快去维修吧~');
                setTimeout(function(){
                    wx.redirectTo({
                    url: '../maintenanceInfo/maintenanceInfo'
                  })},700)
		})
    },
     //取消维修任务
     cancelMaintain(e){
		let that = this;
		wx.cloud.callFunction({
			name:"repair",//云函数名
			data:{//数据
				type:"changeStatus",//我们是一个云函数下分包写了几个函数，要多传一个type，告诉云函数调用这个函数
				item_id:that.data.item_id,
        status:1,//待维修
        maintainer_account:''
			}
		}).then(res=>{
          //  console.log(res);
            Toast.success('取消成功！\n请重新认领报修任务！');
                setTimeout(function(){
                    wx.redirectTo({
                    url: '../maintenanceInfo/maintenanceInfo'
                  })},700)
		})
    },
    //完成维修任务
    completeMaintain(e){
    let that = this;
    // console.log(new Date())
		wx.cloud.callFunction({
			name:"repair",//云函数名
			data:{//数据
				type:"complete",//我们是一个云函数下分包写了几个函数，要多传一个type，告诉云函数调用这个函数
				item_id:that.data.item_id,
        status:3//审核中
			}
		}).then(res=>{
          //  console.log(res);
            Toast.success('已提交！\n等待管理员审核维修结果...');
                setTimeout(function(){
                    wx.redirectTo({
                    url: '../maintenanceInfo/maintenanceInfo'
                  })},700)
		})
	},

    

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        let  db = wx.cloud.database();
        let that = this;

       // console.log(options);
       this.setData({
           item_id:options.item_id,
            account:app.globalData.logined_account
       })
      // console.log(that.data.account)
       //注意用_id查找需要用.doc
        db.collection('repairRecord').doc(this.data.item_id).get().then(res=>{
            //   console.log(res);
            res.data.reportTime=res.data.reportTime.toLocaleString();//时间格式
            if(res.data.completeTime){res.data.completeTime=res.data.completeTime.toLocaleString();}
               that.setData({
                   item:res.data,
                })
           })
       },

})