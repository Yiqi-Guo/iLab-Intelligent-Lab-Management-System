const app = getApp();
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
// 扫描二维码
function scanCode(){
  let info;
  wx.scanCode({
    onlyFromCamera: true,
    success(res){
      console.log(res);
      let js = res.result;
      info = JSON.parse(js);
      console.log(info)
      if(info.code_type==""&&info.code_type==undefined){
        wx.showToast({
          title:"扫描失败",
          icon:"error",
          duration:"1500"
        })
      }else if(info.code_type=="check_in"){
        let account = app.globalData.logined_account;
        wx.cloud.callFunction({
          name:"checkIn",
          data:{
            info:info,
            account:account
          }
        }).then(res=>{
          console.log(res);
          if(res.result.stats>0){
            wx.showToast({
              title:"签到成功",
              icon:"success",
              duration:"1500"
            })
          }else{
            wx.showToast({
              title:"签到失败",
              icon:"error",
              duration:"1500"
            })
          }
        })
      }else if(info.code_type=="device"){
          console.log("设备查询")
        wx.navigateTo({
          url: '../deviceInfo/index?info='+js,
        })
      }
    }
  })
}
module.exports = {
  formatTime:formatTime,
  scanCode:scanCode,
}

/**
 * 引用方式,在js文件中引用
 * const utils = require('../../utils/utils');
 *  utils.formatTime(timestamp,"Y-M-D h:m:s");
 *  utils.showToast('敬请期待~',1500);
 */





