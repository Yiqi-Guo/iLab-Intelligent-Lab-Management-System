const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

exports.main=async(event, context) =>{
    var info={};
    info.createTime = db.serverDate();
    info.user_account=event.account;
    info.user_name=event.name;
    info.user_class = event.class;
    info.no=event.no;
    info.building=event.building;
    info.seat=event.seat;
    info.date=event.date;
    info.time=event.time;
    info.reserve_state="预约成功";
    await db.collection('reservation_s').add({
        data:info
    })
    return {
        success: true
    };
}