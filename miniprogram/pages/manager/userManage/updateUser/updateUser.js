// pages/manager/userManage/updateUser/updateUser.js
Page({

	data: {
		getState:false,
		account:"",//账号
		name:"",
		class:"",
		user:{
			account:"",
			name:"",
			class:"",
		},
		array: ["学生", "教师","维护员"],
		index: 0,
	},
	bindchangeInput(e){
		this.setData({account:e.detail.value})
	},
	bindPickerChange(e){
		this.setData({
			index:e.detail.value,
			class:this.data.array[e.detail.value]
		});
	},
	inputName(e){
		this.setData({name:e.detail.value})
	},
	getUser() {
		const db = wx.cloud.database();
		let that = this;
		db.collection('users').where({
			account: that.data.account
		}).get().then(res => {
			if (res.data.length === 0) {
				wx.showToast({
					title: '无该用户',
					icon: "error"
				});
				that.setData({
					getState: false,
				});
			} else {
				console.log("btn查询=>");
				console.log(res);
				that.setData({
					user: {
						account: res.data[0].account,
						name: res.data[0].name,
						class: res.data[0].class,
					},
					getState: true
				});
				switch (res.data[0].class) {
					case "教师":
						this.setData({index:1});
						break;
					case "巡检员":
						this.setData({index:2});
						break;
					case "维护员":
						this.setData({index:2});
						break;
					default://默认学生
						this.setData({index:0});
						break;

				};
			}
		});
	},
	update(){
		let that = this;
		console.log(that.data.name + "\t"+that.data.class);

		wx.cloud.callFunction({
			name:"userManage",
			data:{
				type:'updateInfo',
				account:that.data.account,
				name:that.data.name,
				class:that.data.class,
			}
		}).then(res=>{
			console.log("更新信息，返回的res=>");
			console.log(res);
			wx.showToast({
			  title: '修改成功',
			})
			this.setData({
				getState:false,
			});
		})
	}

})