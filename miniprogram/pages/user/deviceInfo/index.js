// pages/user/deviceInfo/index.js
Page({

	data: {
		building:"",
		no:"",
		seat:0,
		device_type:"",
		price:"",
		buy_date:""
	},

	onLoad: function (options) {
		let obj = JSON.parse(options.info);
		let that = this;
		console.log(obj)
		this.setData({
			building:obj.building,
			no:obj.no,
			seat:obj.seat,
			device_type:obj.device_type,
			price:obj.price,
			buy_date:obj.buy_date
		});


	},


})