Page({

	data: {
		account: "", //待查找的用户账号
		user: {
			account: '',
			name: '',
			class: '',
			register: false,
		},
		getState: false,
	},
	inputChange(e) {
		this.setData({
			account: e.detail.value,
			getState:false
		});
	},
	getUser() {
		let that = this;
		const db = wx.cloud.database();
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
				//console.log("btn查询=>");
				console.log(res);
				that.setData({
					user: {
						account: res.data[0].account,
						name: res.data[0].name,
						class: res.data[0].class,
						register: res.data[0].register
					}
				});
				that.setData({getState: true});
				console.log(that.data.getState)
			}
		});
	},
	deleteUser(e) {
		let username = this.data.user.name;
		let acc = this.data.user.account;
		let that = this;
		wx.showModal({ 
			title: '警告',
			content: '是否删除用户'+ username +"!",
			confirmColor:"#FF0000",
			success(res) {
				if (res.confirm) { //点击确认按钮
					wx.cloud.callFunction({
						name:"userManage",
						data:{
							type:'deleteUser',
							account:acc
						}
					}).then(res=>{
						// console.log("删除结果=>");
						// console.log(res);
						that.setData({getState:false});
						wx.showToast({
						  title: '已删除!',
						});
					})
				}
			}
		})
	}

})