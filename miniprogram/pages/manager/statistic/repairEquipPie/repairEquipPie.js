// pages/manager/statistic/repairEquipPie/repairEquipPie.js
import * as echarts from '../../../../ec-canvas/echarts.js';
// const app = getApp();

function initChart(canvas, width, height,dpr) {
    const chart = echarts.init(canvas, null, {
      width: width,
      height: height,
      devicePixelRatio: dpr
    });
    canvas.setChart(chart);
  
    var option = {
      title:{
        show:true,
        left:'center',
        text:'不同种类设备故障次数统计'
      },
      tooltip:{
        show:true,
        trigger: 'item'
      },
        backgroundColor: "#ffffff",
     series:[{
           label: {
               normal: {
                 fontSize: 14
               }
             },
            type:'pie',
            center:['50%','50%'],
            radius: ['20%', '40%'],
         data:[
             {name:'个人计算机',value:77},
             {name:'投影仪',value:22},
             {name:'其他',value:1}
         ]
        }]};
    chart.setOption(option);
    return chart;
  }
  
  Page({
    data: {
      ec: {
        onInit: initChart
      }
    },
    onReady() {
    }
  });