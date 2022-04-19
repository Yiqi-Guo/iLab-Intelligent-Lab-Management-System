// pages/user/query/index.js
import Dialog from '../../../miniprogram_npm/@vant/weapp/dialog/dialog';
import Toast from '../../../miniprogram_npm/@vant/weapp/toast/toast';
const app = getApp();
Page({
	data: {
		account:"",
		class:"",
		name:"",
		reservations:[],//预约记录 5条
		Max_limit:5,//每页条数
		max:1,//最大页数
		min:1,//最小页数
		currentPage:1,//当前页数
		value1:0,
		options1:[
				{text:"开放实验室",value:0,icon:""},
				{text:"非开放实验室",value:1,icon:""},
			],
		states:["预约失败","预约成功","已取消","未核销","已完成"],
		switches:["预约成功","已取消","未核销","已完成"],//选中状态
		switchState:[false,true,true,true,true],
		columns:['8:00-10:00','10:00-12:00','13:00-15:00','15:00-17:00','18:00-20:00'],
	},
	
	onLoad: function (options) {
		this.setData({
			account:app.globalData.logined_account,
			class:app.globalData.logined_class,
			name:app.globalData.logined_name,
		});
		this.loadData(1);
	},
	typeChange(e){
		console.log(e);
		this.setData({value1:e.detail})
		this.reSetPage();
		this.loadData(1);
	},
	onConfirm() {
		this.selectComponent('#item').toggle();
		let i=0;
		let temp =[];
		let s = this.data.states;
		let ss = this.data.switchState;
		for(i=1;i<=ss.length;i++){
			if(ss[i]){
				temp.push(s[i]);
			}
		};
		this.setData({switches:temp});
		this.reSetPage();
		this.loadData(1);
	},
	onSwitch1Change(e) {
		let t = this.data.switchState;
		t[1]=e.detail;
		this.setData({switchState: t });
	},
	onSwitch2Change(e) {
		let t = this.data.switchState;
		t[2]=e.detail;
		this.setData({ switchState: t});
	},
	onSwitch3Change(e) {
		let t = this.data.switchState;
		t[3]=e.detail;
		this.setData({ switchState: t });
	},
	onSwitch4Change(e) {
		let t = this.data.switchState;
		t[4]=e.detail;
		this.setData({ switchState: t});
	},
	loadData(currentPage){//为当前页数
		let i = currentPage-1;
		let ss = this.data.switches;
		let index = this.data.value1;
		let that = this,account=app.globalData.logined_account;
		let db = wx.cloud.database(),Max_limit=this.data.Max_limit;
		let _ = db.command;
		let coll = ['reservation_s','reservation_t']
		db.collection(coll[index]).skip(i*Max_limit).limit(Max_limit).where({
			user_account:account,
			reserve_state:_.in(ss)
		}).orderBy('date','desc').get().then(res=>{
			console.log(res)
			let max=Math.ceil(res.data.length/Max_limit);
			if(max==0) max=1;
			that.setData({reservations:res.data,max:max})
		});
		
	},
	reSetPage(){
		this.setData({currrentPage:1})
	},
	minusChange(){
		let t = this.data.currentPage;
		if(t>1){
			this.setData({
				currentPage:t-1
			});
			this.loadData(t-1);
		}
	},
	plusChange(){
		let t = this.data.currentPage;
		if(t<this.data.max){
			this.setData({
				currentPage:t+1
			});
			this.loadData(t+1);
		}
	},
	cancelBook(e){
		console.log(e);
		let id = e.target.dataset.id;
		let s = e.target.dataset.s;
		let type = this.data.value1;
		let that = this;
		if(s=="预约成功" && type===0){
			Dialog.confirm({
				message:"确认取消预约吗？",
			}).then(res=>{
				console.log(res)
				wx.cloud.callFunction({
					name:"reservation",
					data:{
						type:"cancel_s",
						id:id
					}
				}).then(res=>{
					that.loadData(1);
					Toast('取消成功！');
				})
			}).catch(err=>{
				console.log("点击了取消按钮!")
			})
		}
	}
})