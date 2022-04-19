// pages/test/test.js
Page({

	data: {
		building:{
			name:"公共实验中心",
			address:"南校区",
			description:"承担大学物理电路基础实验教学任务",
			phone:"021-345678"
		},
		value:5,
		active:0,
		nextState:true,
		steps: [
			{text: '选择时间'},
			{text: '提交预约'},
			{text: '预约审核'},
			{text: '预约成功'},
		  ],
		
	},
	last(e){
		let index =this.data.active;
		if(index>1){
			this.setData({active:index-1})
		}
	},
	next(e){
		let index =this.data.active;
		let max = this.data.steps.length;
		if(this.data.nextState && index<max){
			this.setData({active:index+1})
		}
	},
	acceptMaintain(e){
		let db = wx.cloud.database();
		let that = this;

		wx.cloud.callFunction({
			name:"repair",//云函数名
			data:{//数据
				type:"accept",//我们是一个云函数下分包写了几个函数，要多传一个type，告诉云函数调用这个函数
				item_id:that.data.item_id,
				status:2
			}
		}).then(res=>{
			//成功后代码
		})
	}
})
