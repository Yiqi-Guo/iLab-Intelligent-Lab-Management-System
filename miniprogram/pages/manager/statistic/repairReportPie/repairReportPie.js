// pages/manager/statistic/repairReportPie/repairReportPi.js
import * as echarts from '../../../../ec-canvas/echarts.js';

function initChart(canvas, width, height,dpr) {
    const chart = echarts.init(canvas, null, {
      width: width,
      height: height,
      devicePixelRatio: dpr
    });
    canvas.setChart(chart);
  
    var option = {
        backgroundColor: "#ffffff",
        title:{
          left:'center',
          show:true,
          text:'设备报修类型统计'
        },
        tooltip:{
          show:true,
          trigger: 'item'
        },
        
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
             {name:'电脑系统文件损坏',value:20},
             {name:'示波器短路',value:30},
             {name:'万用表烧坏',value:47},
             {name:'其他',value:3}
        ]
     }]
    };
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