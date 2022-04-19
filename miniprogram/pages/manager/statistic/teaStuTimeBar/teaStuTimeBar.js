// pages/manager/statistic/teaStuTimePie/teaStuTimePie.js
import * as echarts from '../../../../ec-canvas/echarts.js';

function initChart(canvas, width, height,dpr) {

    const chart = echarts.init(canvas, null, {
      width: width,
      height: height,
      devicePixelRatio: dpr
    });
    canvas.setChart(chart);
  
    var option = {
      // option 每个属性是一类组件
      // 如果有多个同类组件，那么就是个数组
      title:{
        show:true,
        left:'center',
        text:'教师及学生预约时间段统计'
      },
      grid: {
        show:true,
        left: 20,
        right: 35,
        bottom: 15,
        top: 85,
        containLabel: true
      },
      //图例
      legend:{
        top:30,
        data: ['教师', '学生']
      },
      //提示框组件
      tooltip: {
        trigger: 'axis',
        axisPointer: {            // 坐标轴指示器，坐标轴触发有效
          show:true,
          type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'|'cross' 十字准星指示器
        },
        //是否将 tooltip 框限制在图表的区域内
        confine: true
      },
      xAxis: [
        {
          name:'预约次数',
          nameLocation:'mid',
          nameTextStyle: { //在name值存在下，设置name的样式
            // color: '#FFBE46',
            // fontStyle: 'normal',
            // fontWeight: 'bold',
          },
          type: 'value',
          axisLine: {
            lineStyle: {
              color: '#999'
            }
          },
          axisLabel: {
            color: '#666'
          }
        }
      ],
     
        yAxis: [
          {
            name:'时间段',
            nameLocation:'end',
            type: 'category',
            axisTick: { show: false },
            data:['1','2','3','4','5'],
            axisLine: {
              lineStyle: {
                color: '#999'
              }
            },
            axisLabel: {
              color: '#666'
            }
          }
        ],

        //系列 有学生老师两种
     series:[
         {  name:'教师',
             type:'bar',
             label: {//显示具体数值的标签
              normal: {
                show: true,
                position: 'inside'
              }
            },
             data:[1,5,9,45,12]
        },{
            name:'学生',
            type:'bar',
            label: {
              normal: {
                show: true,
                position: 'inside'
              }
            },
            data:[15,7,7,1,5]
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
      setTimeout(function () {
        // 获取 chart 实例的方式
        // console.log(chart)
      }, 2000);
    }
  });