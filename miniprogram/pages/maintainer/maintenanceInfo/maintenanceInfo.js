// pages/maintainer/maintenanceInfo/maintenanceInfo.js
// import Notify from '@vant/weapp/notify/notify';
const app = getApp();
Page({

    /**
     * 页面的初始数据
     */
    data: {
        activeKey: 0,
        reportStatus:0,//1:待维修  2：已认领  3：审核中  4：已维修
        maintenanceList:[],
        url:'',
        account:'',
        field:''
    },

    //查询当前维护员擅长领域
    getField(){
        let  db = wx.cloud.database();
        let that = this;
            db.collection('maintainer').where({account:this.data.account}).get().then(res=>{
                //console.log(res.data);
                that.setData({
                    field:res.data[0].field
                })
                // console.log(that.data.field);
            })
    },

    //跳转至报修条目的具体信息页面
    maintainItemInfo(e){
       // console.log(e);
        this.setData({
            url: "../maintainItemInfo/maintainItemInfo?item_id="+e.currentTarget.dataset.item._id
        })
        wx.redirectTo({
            url: this.data.url
          })
    },
    
    loadMaintainList(reportStatus){
        let  db = wx.cloud.database();
        let that = this;
      //注意 status是number类型的！！！不是string！！！
        if(reportStatus==0){
            db.collection('repairRecord').get().then(res=>{
               // console.log(res.data);
                that.setData({maintenanceList:res.data})
            
        })}else{
        db.collection('repairRecord').where({status:reportStatus})
        .get().then(res=>{
            //console.log(res);
            that.setData({maintenanceList:res.data});
            //console.log(that.data.maintenanceList)
        })
        }
    },

    onChange(e) {
        //console.log(e);
        this.setData({
            reportStatus:e.detail,
        });
       this.loadMaintainList(this.data.reportStatus);
      },

         /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
              //获取当前登录的用户信息
        this.setData({
            account:app.globalData.logined_account,
          });
         // console.log(this.data.account)
        this.getField();
         //console.log(this.data.field)
        this.loadMaintainList(this.data.reportStatus);
    },

})