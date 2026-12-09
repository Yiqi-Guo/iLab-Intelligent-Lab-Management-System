const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

exports.main=async(event, context) =>{
    var info={};
    let thumbb="cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/硬件.png";	//默认硬件故障
    if(event.prob_type==="软件故障") {thumbb="cloud://YOUR_CLOUD_ENV_ID.YOUR_STORAGE_BUCKET_ID/icon/软件故障.png"};

    info.reportTime = db.serverDate();
    info.account=event.account;
    info.description=event.description;
    info.seat = event.seat;
    info.no=event.no;
    info.building=event.building;
    info.prob_img=event.prob_img;
    info.prob_type=event.prob_type;
    info.status=1;
    info.title=event.title;
    info.maintainer_account='';
    info.thumb=thumbb;
    await db.collection('repairRecord').add({
        data:info
    })
    return {
        success: true
    };
}