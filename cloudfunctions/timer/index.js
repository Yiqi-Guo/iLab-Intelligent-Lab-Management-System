const cloud = require('wx-server-sdk')
cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

const formatNumber = n => {
    n = n.toString()
    return n[1] ? n : '0' + n
  }
  
  /** 
  * 时间戳转化为年 月 日 时 分 秒 
  * number: 传入时间戳 
  * format：返回格式，支持自定义，但参数必须与formateArr里保持一致 
  */
  function formatTime(date, format) {
  
    var formateArr = ['Y', 'M', 'D', 'h', 'm', 's'];
    var returnArr = [];
    returnArr.push(date.getFullYear());
    returnArr.push(formatNumber(date.getMonth() + 1));
    returnArr.push(formatNumber(date.getDate()));
  
    returnArr.push(formatNumber(date.getHours()));
    returnArr.push(formatNumber(date.getMinutes()));
    returnArr.push(formatNumber(date.getSeconds()));
  
    for (var i in returnArr) {
        format = format.replace(formateArr[i], returnArr[i]);
    }
    return format;
  }

exports.main = async (event, context) => {
    let d = new Date();
    let date = formatTime(d,"Y-M-D")
    var time='0',hour=d.getHours();
    if(hour>=10) time='1';
     if(hour>=13) time='2';
     if(hour>=15) time='3';
     if(hour>=18) time='4';
    //教师预约
    await db.collection('reservation_t').where({
        date:date,
        time:time,
        reserve_state:"预约成功"
    }).update({
        data:{
            reserve_state:"未核销"
        }
    }).then(res=>{
        console.log(res);
    });
    //学生预约
   await db.collection('reservation_s').where({   //更新到达时间的预约状态
    date:date,
    time:time,
    reserve_state:"预约成功"
   }).update({
       data:{reserve_state:"未核销"}    //未核销，需学生到场核销
   }).then(res=>{
       console.log(res);
   })
    return {
        success: true
    }
}