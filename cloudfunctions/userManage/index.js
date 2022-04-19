const createUser = require('./createUser/index');
const deleteUser = require('./deleteUser/index');
const updatePassword = require('./updateUser/index');
const updateInfo = require('./updateUser/updateInfo');
const userRegister = require('./userRegister/index');
const addToBlack = require('./addToBlack/addToBlack');
const removeFromBlack = require('./removeFromBlack/removeFromBlack');

// 云函数入口函数
exports.main = async (event, context) => {
  switch (event.type) {
    case 'createUser':
      return await createUser.main(event, context);
    case 'deleteUser':
      return await deleteUser.main(event, context);
    case 'updatePassword':
      return await updatePassword.main(event, context);
    case 'updateInfo':
      return await updateInfo.main(event, context);
    case 'userRegister':
      return await userRegister.main(event, context);
    case 'addToBlack':
      return await addToBlack.main(event, context);
    case 'removeFromBlack':
      return await removeFromBlack.main(event,context);
  }
};
