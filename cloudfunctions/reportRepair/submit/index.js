const cloud = require('wx-server-sdk')

cloud.init({
    env: cloud.DYNAMIC_CURRENT_ENV
  });

const db=cloud.database();

exports.main=async(event, context) =>{
    var info={};
    let thumbb="cloud://cloud1-9gt3f8sg3eb9877c.636c-cloud1-9gt3f8sg3eb9877c-1308751575/icon/硬件.png";	//默认硬件故障
    if(event.prob_type==="软件故障") {thumbb="cloud://cloud1-9gt3f8sg3eb9877c.636c-cloud1-9gt3f8sg3eb9877c-1308751575/icon/软件故障.png"};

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