const book_s=require('./book/single/index');
const book_t=require('./book/teacher/index');
const cancel_s=require('./cancel/single/index');
const cancel_t=require('./cancel/teacher/index');
// 云函数入口函数
exports.main = async (event, context) => {
    switch(event.type){
        case 'book_s':
            return await book_s.main(event,context);
        case 'book_t':
            return await book_t.main(event,context);
        case 'cancel_s':
            return await cancel_s.main(event,context);
        case 'cancel_t':
            return await cancel_t.main(event,context);
    }
}