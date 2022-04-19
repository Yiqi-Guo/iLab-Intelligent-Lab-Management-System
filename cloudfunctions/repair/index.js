const changeStatus=require('./changeStatus/index');
const complete=require('./complete/index');

// 云函数入口函数
exports.main = async (event, context) => {
    switch(event.type){
        case 'changeStatus':
            return await changeStatus.main(event,context);
        case 'complete':
            return await complete.main(event,context);
    }
}