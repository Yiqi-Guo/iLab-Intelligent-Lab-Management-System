// pages/register/register.js
Page({
	data: {
		disabled: true,
		checkResult: false,
		index: 0,
		accountState: true,
		switchState: false,
		account: "",
		pwd: "",
		name: "",
	},
	accountBlur(e) {
		if (this.data.account == "") {
			this.setData({
				account: e.detail.value
			})
		} else if (this.data.account != "" && e.detail.value != this.data.account) {
			this.setData({
				account: e.detail.value
			})
		}
	},
	nameBlur(e) {
		if (this.data.name == "") {
			this.setData({
				name: e.detail.value
			})
		} else if (this.data.name != "" && e.detail.value != this.data.name) {
			this.setData({
				name: e.detail.value
			})
		}
	},

	check() {
		let that = this;
		//验证user表中存在并且未注册
		const db = wx.cloud.database();
		db.collection("users").where({
			account: that.data.account,
			name: that.data.name
		}).get({
			success(res) {
				console.log("账号存在验证==>" + res.data)
				//  无此用户
				if (res.data.length === 0) {
					that.setData({
						disabled: true
					})
					wx.showToast({
						title: '验证失败！',
						icon: "error",
					})
				} else if (res.data[0].register === true) { //已注册，则报错
					wx.showToast({
						title: '该账号已注册',
						icon: "error"
					});
				} else {
					console.log("账号状态验证通过！")
					that.setData({
						disabled: false,
						checkResult: true
					})
				}
			},
		})
	},
	pwdStore(e) {
		if (this.data.pwd != "") {
			if (e.detail.value != this.data.pwd) {
				this.setData({
					switchState: false
				})
			}
		}
		this.setData({
			pwd: e.detail.value
		});
	},
	// 密码正则表达式检验
	pwdCheck(e) {
		if (!(/(^\w{6,20}$)/.test(e.detail.value))) {
			this.setData({
				switchState: false
			})
			wx.showToast({
				title: '密码格式错误',
				icon: 'error',
				duration: 1500
			});
		} else if (this.data.pwd === e.detail.value) {
			this.setData({
				switchState: true
			})
			console.log("密码验证通过!")
			this.check()
		} else {
			this.setData({
				switchState: false
			})
			wx.showToast({
				title: '密码不一致!',
				icon: "error",
			});
		}
	},
	//表单提交
	formSubmit(e) {
		if (!this.data.checkResult) {
			wx.showToast({
				title: '验证失败！',
				icon: "error"
			})
		} else {
			wx.cloud.callFunction({
				//云函数名称
				name: "userManage",
				//参数
				data: {
					type: "userRegister",
					account: e.detail.value.account,
					password: e.detail.value.password,
				}
			}).then(res => {
				console.log(res);
				if (res.result.stats.updated != 0) {
					wx.showToast({
						title: '注册成功!',
						icon: "success"
					})
					setTimeout(function(){
						wx.reLaunch({
							url: "../login/login",
						})
					}, 1000);
				}
			}).catch(console.error)
		}

	}
})