// pages/manager/userManage/addToBlack/addToBlack.js
const app = getApp();
Page({
	data: {
		user:{},
		checkRes: false,
		checkB: false,
		inputContent: {
			"account": "",
			"reason": ""
		}
	},

	bindchangeInput(e) {
		this.data.inputContent[e.currentTarget.id] = e.detail.value;
		console.log(this.data.inputContent[e.currentTarget.id]);
		this.check();
		this.checkBlack();
		console.log("checkRes="+this.data.checkRes);
		console.log("checkB="+this.data.checkB);
	},
	//安全检验
	check() {
		let that = this;
		const db = wx.cloud.database();
		db.collection("users").where({
			account: that.data.inputContent["account"]
		}).get({
			success(res) {
				console.log("账号存在验证==>" + res.data.length)
				if (res.data.length === 0) { //  无此用户
					that.setData({
						checkRes: false
					});
					wx.showToast({
						icon:"error",
						title: '无该用户',
						duration:600,
					})
				} else {
					that.setData({checkRes:true,user:res.data[0]});
				}
			}
		});
	},
	checkBlack() {
		let that = this;
		const db = wx.cloud.database();
		db.collection('blacklist').where({
			account:that.data.inputContent['account']
		}).get({
			success(res) {
				console.log("黑名单用户查询=>"+res.data.length)
				if (res.data.length === 0) {
					that.setData({//不在黑名单
						checkB: false
					});
				} else {//已在黑名单中
					wx.showToast({
					  title: '已在黑名单！',
					});
					that.setData({
						checkB: true
					});
				};
			}
		});
	},
	add() {
		let that = this;
		if (this.data.checkRes && !this.data.checkB) {
			wx.cloud.callFunction({
				name: "userManage",
				data: {
					type: 'addToBlack',
					account: that.data.inputContent["account"],
					reason: that.data.inputContent["reason"],
					name:that.data.user.name,
					class:that.data.user.class
				}
			}).then(res => {
				console.log(res);
				if (res.result.success) {
					wx.showToast({
						title: '已移入黑名单！',
					});
					that.setData({
						inputContent: {
							"account": "",
							"reason": "",
						}
					});
				}
			}).catch(console.error);
		};

	}

})