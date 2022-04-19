// pages/manager/userManage/main/main.js
let app = getApp();

Page({
    data: {
        list: [
            {
                id: 'view',
                name: '用户管理',
                open: false,
                pages: [{path:'addUser',text:'添加用户'},{path:'deleteUser',text:'删除用户'},{path:'updateUser',text:'修改信息'}]
			},
			{
                id: 'blackList',
                name: '黑名单管理',
                open: false,
                pages: [{path:'removeFromBlack',text:'查看与移出黑名单'},{path:'addToBlack',text:'移入黑名单'}]
            }
        ]
    },
    widgetsToggle: function (e) {
        var id = e.currentTarget.id, list = this.data.list;
        for (var i = 0, len = list.length; i < len; ++i) {
            if (list[i].id == id) {
                list[i].open = !list[i].open;
            } else {
                list[i].open = false;
            }
        }
        this.setData({
            list: list
        });
    }
});
