import Toast from '../../../miniprogram_npm/@vant/weapp/toast/toast';
const utils = require('../../../utils/utils');
const app = getApp();
const picker = require('../../../utils/picker');

Page({
data:{
    account:'',
    class:'',
    activeTab:"affair",//导航栏
    slider_activeKey:0,
    buildings:[],
    buildingIndex:0,
    cbuild:"",
    cCapcity:0,
    Max_limit:5,//每一页条数
    max:1,//最大页数
    min:1,//最小页数
    currentPage:1,//当前页数
    labs:[],//当前5个实验室
    lab_type:0,//选中实验室类型
    no:0,//选中实验室号
    min_date:null,
    max_date:null,
    active:0,//steps激活下标
    steps: [
        {text: '选择时间'},
        {text: '审核'},
        {text: '预约成功'},
    ],
    popshow:false,//预约框
    checking:true,//是否审核中
    checkRes:false,//审核结果
    datepop:false,//日期选择器
    timepop:false,//时间段选择器
    seatpop:false,//作为号选择器
    
    columns:['8:00-10:00','10:00-12:00','13:00-15:00','15:00-17:00','18:00-20:00'],
    seatcol:[],
    time_s:'',
    date:"",
    time:0,//时间段下标
    seat:"",
    footer:null,
    lst:["","","","","",""],

},
onShow(e){
    wx.hideHomeButton();
  },
  
onLoad(){
    let t = new Date().getTime() + 24*60*60*1000;
    let c_date = t;
    t = new Date().getTime() + 7*24*60*60*1000;
    let m_date=t;

    if(app.globalData.logined_account!=""&&app.globalData.logined_account!=undefined){
        this.setData({
            account:app.globalData.logined_account,
            class:app.globalData.logined_class,
            min_date:c_date,
            max_date:m_date
        });
        this.loadBuilding();    
    }
    else{
        wx.reLaunch({
            url: '/pages/login/login',
        })
    }
    
},
onReady(){
    this.setData({footer: () => wx.createSelectorQuery().select('#footer'),});
},
onPullDownRefresh(){
    Toast.loading({
        message:"刷新中...",
        forbidClick:true,
        loadingType:"spinner",
        duration:1000
    }),
    this.loadBuilding();
},
onShow(){
    let that = this;
    wx.getStorage({
        key:"buildings",
        success(res){
            if(res.data.length != 0) that.setData({buildings:res.data})
            else{
                that.loadBuilding();
            }
        }
    });
},
loadBuilding(e){
    let  db = wx.cloud.database();
    let that = this;
    let max_limit = this.data.Max_limit;
    db.collection('building').get().then(res=>{
        //console.log(res);
        if(res.data.length == 0){
            Toast("数据加载失败！");
        }else{
            that.setData({
                buildings:res.data,
                max:Math.ceil(res.data[0].labs/max_limit),//向上取整
            });
            that.loadLabs(res.data[0].name),
            wx.setStorage({
                key:"buildings",
                data:res.data
            })
        }
    })
},
loadLabs(buildName){
    let  db = wx.cloud.database();
    let that = this;
    let i = this.data.currentPage-1;
    let Max_limit = this.data.Max_limit;
    db.collection('lab').skip(i*Max_limit).limit(Max_limit).where({position:buildName})
    .get().then(res=>{
        //console.log(res.data);
        that.setData({labs:res.data})
    })
},
minusChange(){
    let t = this.data.currentPage;
    let index = this.data.buildingIndex;
    let n = this.data.buildings[index].name;
    if(t>1){
        this.setData({
            currentPage:t-1
        });
        this.loadLabs(n);
    }
},
plusChange(){
    let t = this.data.currentPage;
    let index = this.data.buildingIndex;
    let n = this.data.buildings[index].name;
    if(t<this.data.max){
        this.setData({
            currentPage:t+1
        });
        this.loadLabs(n);
    }
},
onChange(e){
    //console.log(e) 
    this.setData({
        buildingIndex:e.detail,
        max:Math.ceil(this.data.buildings[e.detail].labs/5),
        currentPage:1
    });
    this.loadLabs(this.data.buildings[e.detail].name);
},
// 点击预约按钮
book(e){
    this.setData({
        active:0,
        popshow:false,//预约框
        checking:true,//是否审核中
        checkRes:false,//审核结果
        datepop:false,//日期选择器
        timepop:false,//时间段选择器
        seatpop:false,//作为号选择器
        seatcol:[],
        time_s:'',
        date:"",
        time:0,//时间段下标
        seat:"",
    })
    let that = this;
    let db = wx.cloud.database();
    const _ = db.command;
    let c = this.data.class;
    let build = e.currentTarget.dataset.building;
    let lt = e.currentTarget.dataset.lab_type;
    let n = e.currentTarget.dataset.no;
    this.setData({cCapcity:e.currentTarget.dataset.capacity})
    //先判断是否在黑名单中
    db.collection('blacklist').where({
        account:that.data.account
    }).get().then(res=>{
        if(res.data.length != 0){
            Toast("对不起，因"+res.data[0].reason+"，你已进入黑名单，无法预约！")
        }else{
            if(c=="学生" && lt==1){
                Toast("学生用户不能预约非公共实验室，请联系任课老师预约！");
            }else{
                that.setData({
                    popshow:true,
                    active:0,
                    no:n,
                    lab_type:lt,
                    cbuild:build,
                });
                console.log("验证通过，可以预约")
            }
        }        
    });
    
},
// 日期选择
dateSelect(){
    console.log("点击了日期选择按钮")
    this.setData({datepop:true});
},
dateSelectConfirm(e){
    //console.log(e)
    let d = new Date(e.detail);
    let t = utils.formatTime(d,"Y-M-D");
    console.log(t);
    this.setData({datepop:false,date:t});

},
dateSelectClose(){
    this.setData({datepop:false})
},
// 时间段选择
timeSelect(){
    let lt = this.data.lab_type;
    let db = wx.cloud.database();
    let that = this;
    let i =0;
    if(that.data.date==""){
        Toast("请先选择预约日期！")
    }
    else if(lt==1){//教师整个预约
        db.collection('reservation_t').where({
            date:that.data.date,
            building:that.data.cbuild,
            no:that.data.no,
            reserve_state:"预约成功"
        }).get().then(res=>{
            if(res.data.length>=5){
                Toast("当天所有时间段已约满，请更换预约日期！")
            }else{
                let str,arr;
                for(i=0;i<res.data.length;i++){
                    arr.push(i+1);
                }
                if(res.data.length>1){
                    str = arr.join("、");
                    Toast("当天第"+str+"个时间段已约，请勿预约！")
                }else if(res.data.length==1){
                    Toast("当天第"+arr[0]+"个时间段已约，请勿预约！")
                }
                this.setData({timepop:true});
            }
        })
    }else{
        this.setData({timepop:true});
    }
    
},
timeSelectClose(){
    this.setData({timepop:false})
},
onTimeChange(e){
    this.setData({
        time:e.detail.index,
        time_s:e.detail.value,
        timepop:false
    })
},
onTimeCancel(){
    this.setData({timepop:false})
},
//座位号选择
seatSelect(){
    let that =this;
    let db=wx.cloud.database();
    let i =0;
    let capacity = this.data.cCapcity;//实验室座位数
    let breakdowns=[];//设备损坏的座位号
    let occupiedseats=[];//已占用座位序号
    let seats = [];
    let _ = db.command;
    if(that.data.date=="" || that.data.time_s==""){
        Toast("请先选择日期和时间!")
    }else{
        //查询故障座位
        db.collection('repairRecord').where({
            building:that.data.cbuild,
            no:that.data.no,
            state:_.lt(3),
        }).get().then(res=>{
            for(i=0;i<res.data.length;i++){
                breakdowns.put(res.data[i].seat);
            }
        });

        //查询已预约位置
        db.collection('reservation_s').where({
            position:that.data.cbuild,
            no:that.data.no,//预约实验室号
            date:that.data.date,//预约日期
            time:that.data.time,//时间段
            reserve_state:"预约成功"
        }).get().then(res=>{
            for(i=0;i<res.data.length;i++){
                occupiedseats.push(res.data[i].seat)
            }
        });
        for(i=1;i<=capacity;i++){
            let p = breakdowns.indexOf(i)==-1;
            let q = occupiedseats.indexOf(i)==-1;
            if(p && q){
                seats.push(i);
            }
        };
        console.log(seats);
        if(seats.length==0){
            Toast("该时间段已无余量，请预约其他时间段！");
        }else{
            that.setData({seatcol:seats,seatpop:true,}) 
        }
    }
    
},
onSeatChange(e){
    this.setData({
        seat:e.detail.value,
        seatpop:false
    })
},
onSeatCancel(){
    this.setData({seatpop:false})
},
onSeatPopClose(){
    this.setData({
        seatpop:false,
    })
},
//提交预约
submit(e){
    console.log(e);
    let that = this;
    let lt = e.detail.value.lab_type;
    let building = e.detail.value.building;
    let date = e.detail.value.date;
    let no = e.detail.value.no;
    let time = e.detail.value.timeIndex;
    let user_account =this.data.account;
    let user_name = app.globalData.logined_name;
    let user_class = this.data.class;
    if(lt==0){
        let seat = e.detail.value.seat;
        // 跳转到审核
        this.setData({active:1});
        // 查询当天这个时间段和位置是否已有预约，有则拒绝
        let db = wx.cloud.database();
        db.collection('reservation_s').where({
            date:date,
            no:no,
            building:building,
            time:time,
            seat:seat
        }).get().then(res=>{
            if(res.data.length>0){
                that.setData({
                    checking:false,
                    checkRes:false
                });
            }else{//预约成功
                wx.cloud.callFunction({
                    name:"reservation",
                    data:{
                        type:'book_s',
                        account:user_account,
                        name:user_name,
                        class:user_class,
                        no:no,
                        building:building,
                        seat:seat,
                        date:date,
                        time:time,
                    }
                }).then(res=>{
                    that.setData({checkRes:true,checking:false,active:2});
                })
            }
        })
    }else{
        this.setData({active:1});
        let db = wx.cloud.database();
        db.collection('reservation_t').where({
            date:date,
            no:no,
            building:building,
            time:time,
        }).get().then(res=>{
            if(res.data.length>0){
                that.setData({
                    checking:false,
                    checkRes:false
                });
            }else{//预约成功
                wx.cloud.callFunction({
                    name:"reservation",
                    data:{
                        type:'book_t',
                        account:user_account,
                        name:user_name,
                        class:user_class,
                        no:no,
                        building:building,
                        date:date,
                        time:time,
                    }
                }).then(res=>{
                    that.setData({checkRes:true,checking:false,active:2});
                })
            }
        })
    }
},
//预约弹窗关闭
onPopClose(){
    this.setData({
        active:0,
        popshow:false,
        checking:true,
        checkRes:false,
    })
},
//导航栏
tabClick:function(e){
    this.setData({ activeTab: e.detail });
    // console.log(e)
    if(e.detail == "affair"){
        wx.reLaunch({
            url: '../index/index',
        })
    }else if(e.detail == "myinfo"){
        wx.navigateTo({
            url: '../myInfo/myInfo',
        })
    }

},
  //提交报修表
  addFunction(e){
    console.log(e);
    let that=this;
    let info = e.detail.value;
    wx.cloud.callFunction({
      name:"reportRepair",
      data:{
        /* 
          通过数组的方法,把表单中用户输入的数据传入数据库中
        */
        type:"submit",
        account:that.data.account,
        building: info.repair_building,
        no : info.repair_no,
        title : info.repair_title,
        description : info.repair_description,
        seat:info.seat,
        prob_type:info.repair_prob_type,
        prob_img:''//在写了上传图片组件以后可以改成info.repair_img
      }
    }).then(res=>{
        //  console.log(res);
        that.reset();
          Toast.success('提交成功！\n维护员正在快马加鞭赶来~');
      })
  },
  reset(){
      this.setData({
        lst:["","","","","",""]
      })
  }
})