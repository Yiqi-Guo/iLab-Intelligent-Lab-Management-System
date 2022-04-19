// pages/manager/statistic/statistic.js

Page({

    /**
     * 页面的初始数据
     */
    data: {
      activeName: '',
    },


    onChange(event) {
      this.setData({
        activeName: event.detail,
      });
    },
  
})