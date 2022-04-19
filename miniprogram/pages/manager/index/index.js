let app = getApp();
import Toast from '../../../miniprogram_npm/@vant/weapp/toast/toast';
Page({
    data:{
        account:'',
        array:[
            "疫情期间，注意消杀！",
            "当前共有0个报修未受理！",
            "当前共有0个维修结果未审核",
            "服务师生，助力教学!",
            "当前共有0个非开放实验室预约未完成",
            "当前共有0个开放实验预约未完成",
        ],

    },

    //界面跳转
    statistic(e){//数据查询
        wx.navigateTo({
          url: '../statistic/index/index',
        })
    },
    reservationCheck(e){//预约审核
        wx.navigateTo({
          url: '#',
        })
    },
    userManage(e){//人员管理
        wx.navigateTo({
          url: '../userManage/main/main',
        })
    },

    onLoad(e){
        if(app.globalData.logined_account !== "" && app.globalData.logined_account != undefined ){
            //console.log(app.globalData.logined_account);
            this.setData({account:app.globalData.logined_account}); 
            this.loadData();      
        }else{
            wx.navigateTo({
                url: '/pages/login/login',
              })
        }
    },

    addUser(){
        wx.navigateTo({
            url: '../addUser/addUser',
        })
    },
    loadData(){
        let arr = this.data.array;
        let db = wx.cloud.database();
        let _ = db.command;
        db.collection("repairRecord").where({
            status:_.in([1,3])
        }).get().then(res=>{
            let l = res.data.length;
            let c1=0,c2=0,i=0;
            for(i=0;i<l;i++){
                if(res.data[i].status===1){
                    c1+=1;
                }else if(res.data[i].status===3){
                    c2+=1;
                }
            }
            let str = "当前共有"+c1+"条报修未受理！";
            arr[1] = str;
            str = "当前共有"+c2+"条维修完成未审核！";
            arr[2] = str;
        });
        db.collection("reservation_t").where({
            reserve_state:"预约成功"
        }).get().then(res=>{
            let l = res.data.length;
            arr[4]="当前共有"+l+"个非开放实验室预约未完成";
        });
        db.collection("reservation_s").where({
            reserve_state:"预约成功"
        }).get().then(res=>{
            let l = res.data.length;
            arr[5]="当前共有"+l+"个开放实验室预约未完成";
        });
        this.setData({array:arr});
    },
    onPullDownRefresh(){
      Toast.loading({
          message:"刷新中...",
          forbidClick:true,
          loadingType:"circular",
          duration:1000
      }),
      this.loadData();
  }
});