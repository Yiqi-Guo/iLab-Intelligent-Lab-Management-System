//在要引用的js文件中
//1.先用require引入：
// var common = require('common.js')  
//2.在js中使用（如）
// Page({
//   helloMINA: function() {
//     common.方法名('MINA')
//   }
// })


//====================================================
function  selectLocation() {
        const columns = [
          {
            text: '计算中心',
            children: [
              {text: '101'},
              {text: '102'},
              {text: '103'},
              {text: '104'},
              {text: '105'},
              {text: '106'},
            ]
          },
          {
            text: '公共实验室',
            children: [
                {text: '101'},
                {text: '102'},
                {text: '103'},
                {text: '104'},
                {text: '105'}
              ]
          },
        ];
    
        return { columns };
}

module.exports.selectLocation=selectLocation
    
