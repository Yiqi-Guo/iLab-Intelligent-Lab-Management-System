
const getOpenid = require('./getOpenid/index');
const updateOpenid = require('./updateOpenid/index');
const changeAvater = require('./changeAvater/index');

// bindwx,微信绑定需要的云函数
exports.main = async (event, context) => {
  switch (event.type) {
    case 'getOpenid':
      return await getOpenid.main(event, context);
    case 'updateOpenid':
      return await updateOpenid.main(event, context);
    case 'changeAvater':
      return await changeAvater.main(event, context);
  }
};