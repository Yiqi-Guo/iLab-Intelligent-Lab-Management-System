// pages/forget/forget.js
Page({
	data: {
		account: "",
		username: "",
		class: "学生",
		password: "",
		checkState: true,
		array: ["学生", "教师", "维护员"],
		index: 0
	},
	accountChange(e) {
		this.setData({
			account: e.detail.value
		});
	},
	usernameChange(e) {

		this.setData({
			username: e.detail.value
		});
	},
	//picker滚动选择器
	bindPickerChange(e) {
		console.log(e);
		this.setData({
			index: e.detail.value,
			class: this.data.array[e.detail.value]
		});
	},
	//信息检查
	check() {
		const db = wx.cloud.database();
		let that = this;
		console.log(that.data.account + "\t" + that.data.username + "\t" + that.data.index + "\t" + that.data.class);
		db.collection("users").where({
			account: that.data.account,
			name: that.data.username,
			class: that.data.class
		}).get({
			success(res) {
				console.log(res);
				if (res.data.length === 0) {
					that.setData({
						checkState: false
					});
					wx.showToast({
						title: '信息错误',
						icon: "error",
						duration: 1000
					});
				} else if (!res.data[0].register) {
					that.setData({
						checkState: false
					})
					wx.showToast({
							title: '未注册！',
							icon: "error"
						}),
						setTimeout(function () {
							wx.navigateTo({
								url: '/pages/register/register',
							})
						}, 300)
				} else {
					that.setData({
						checkState: true
					})
				}
			}
		})
	},
	// 密码正则表达式检验
	pwdCheck(e) {
		if (!(/(^\w{6,20}$)/.test(e.detail.value))) {
			this.setData({
				checkState: false
			});
			wx.showToast({
				title: '密码格式错误',
				icon: 'error',
				duration: 500
			});
		} else {
			this.setData({
				password: e.detail.value
			})
		}
	},
	formSubmit(e) {
		let that = this;
		this.check();
		if (that.data.checkState) {
			wx.cloud.callFunction({
				name: "userManage",
				data: {
					type: "updatePassword",
					account: that.data.account,
					password: that.data.password
				},
				success(res) {
					wx.showToast({
						title: '修改成功',
						icon: "success"
					})
					setTimeout(function () {
						wx.navigateTo({
							url: "/pages/login/login",
						})
					}, 300)
					//修改成功		
					console.log(res.data);
				},
				fail() {
					console.error;
				}
			})
		}
	}

})
