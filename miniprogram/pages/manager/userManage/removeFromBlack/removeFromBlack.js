// pages/manager/userManage/removeFromBlack/removeFromBlack.js
import Toast from '../../../../miniprogram_npm/@vant/weapp/toast/toast';

Page({
	data: {
		blacklist:[],
		exsit:false,
	},
	onLoad(){
		this.loadData();
	},
	onShow: function () {
		let that = this;
		//先读缓存
		wx.getStorage({
			key:"blacklist",
			success(res){
				if(res.data.length!=0) that.setData({blacklist:res.data});
				else{
					that.loadData();
				}
			}
		})
		
	},
	loadData(){
		let db = wx.cloud.database();
		let that = this;
		db.collection('blacklist').get().then(res=>{
			//console.log(res),
			if(res.data.length!=0) {
				that.setData({
					blacklist:res.data,
					exsit:true
				})
			}else{
				that.setData({
					blacklist:res.data,
					exsit:false
				})
			}
			//设置缓存
			wx.setStorage({
				key:"blacklist",
				data:res.data
			})
		})
	},
	onPullDownRefresh(){
		Toast.loading({
			message:"刷新中...",
			forbidClick:true,
			loadingType:"spinner",
			duration:1000
		}),
		this.loadData();
	},
	remove(e){
		//console.log(e);
		let username = e.currentTarget.dataset.name;
		let acc = e.currentTarget.dataset.account;
		let that = this;
		wx.showModal({ 
			title: '警告',
			content: '是否将用户'+ username +"移出黑名单!",
			success(res) {
				if (res.confirm) { //点击确认按钮
					wx.cloud.callFunction({
						name:"userManage",
						data:{
							type:'removeFromBlack',
							account:acc
						}
					}).then(res=>{
						wx.startPullDownRefresh();
					})
				}
			}
		})
	}
})