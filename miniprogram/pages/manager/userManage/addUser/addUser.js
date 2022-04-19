const app = getApp();
Page({
  data: {
    checkRes:false,
    array: ["学生", "教师","维护员"],
    index: 0,
    inputContent: {"account":"","name":"","class":""}
  },
  onLoad () {
  }, 
  bindPickerChange (e) {
    this.setData({
      index: e.detail.value,
    })
  },
  //安全检验
	check() {
		let that = this;
		const db = wx.cloud.database();
		db.collection("users").where({
			account: that.data.inputContent["account"],
		}).get({
			success(res) {
				console.log("账号存在验证==>" + res.data)
				//  无此用户
				if (res.data.length === 0) {
          that.setData({checkRes:true});
				} else {
          wx.showToast({
            title: '账号已存在',
          });
          that.setData({checkRes:false});
				}
			},
		})
	},
  bindchangeInput (e) {
    this.data.inputContent[e.currentTarget.id] = e.detail.value;
    console.log(this.data.inputContent[e.currentTarget.id]);
    this.check();
  },
  add(){
    let that = this;
    if(this.data.checkRes){
      wx.cloud.callFunction({
        name:"userManage",
        data:{
          type:'createUser',
          account:that.data.inputContent["account"],
          name:that.data.inputContent["name"],
          class:that.data.array[that.data.index]
        }
      }).then(res=>{
        console.log(res);
        if(res.result.success){
          wx.showToast({
            title: '添加成功！',
          });
          that.setData({
            inputContent: {"account":"","name":"","class":""}
          });
        }
      }).catch(console.error);
    };

  }

})
