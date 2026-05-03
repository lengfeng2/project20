import React from 'react';
import { Row, Col, Card, Statistic, List, Progress, Tag, Avatar } from 'antd';
import {
  FireOutlined,
  TrophyOutlined,
  CalendarOutlined,
  HeartOutlined,
  ArrowUpOutlined,
  ClockCircleOutlined,
  CoffeeOutlined
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import dayjs from 'dayjs';

function Dashboard() {
  const weightChartOption = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value',
      name: '体重(kg)'
    },
    series: [
      {
        data: [72.5, 72.3, 72.1, 71.8, 71.5, 71.3, 71.0],
        type: 'line',
        smooth: true,
        areaStyle: {
          opacity: 0.3
        },
        lineStyle: {
          color: '#1890ff',
          width: 3
        },
        itemStyle: {
          color: '#1890ff'
        }
      }
    ]
  };

  const trainingChartOption = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value',
      name: '时长(分钟)'
    },
    series: [
      {
        data: [60, 45, 90, 30, 60, 120, 45],
        type: 'bar',
        itemStyle: {
          color: '#52c41a',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  };

  const recentActivities = [
    { id: 1, title: '完成胸部训练', time: '今天 08:30', icon: <FireOutlined style={{ color: '#ff4d4f' }} /> },
    { id: 2, title: '预约了瑜伽课程', time: '昨天 19:00', icon: <CalendarOutlined style={{ color: '#1890ff' }} /> },
    { id: 3, title: '获得"坚持不懈"徽章', time: '前天', icon: <TrophyOutlined style={{ color: '#faad14' }} /> },
    { id: 4, title: '记录体重数据', time: '3天前', icon: <HeartOutlined style={{ color: '#52c41a' }} /> }
  ];

  const todayGoals = [
    { name: '有氧运动', current: 45, total: 60, percent: 75 },
    { name: '力量训练', current: 30, total: 30, percent: 100 },
    { name: '饮水', current: 1500, total: 2000, percent: 75 },
    { name: '步数', current: 8500, total: 10000, percent: 85 }
  ];

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>欢迎回来，张三</h1>
        <p>今天是 {dayjs().format('YYYY年MM月DD日 dddd')}，让我们开始健身之旅吧！</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="今日运动时长"
              value={75}
              suffix="分钟"
              prefix={<ClockCircleOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div className="stat-trend up">
              <ArrowUpOutlined /> 比昨天多 15 分钟
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="消耗卡路里"
              value={485}
              suffix="kcal"
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
            <div className="stat-trend up">
              <ArrowUpOutlined /> 目标完成 97%
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="连续打卡"
              value={15}
              suffix="天"
              prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
            <div className="stat-trend up">
              <ArrowUpOutlined /> 创个人新高
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="当前体重"
              value={71.0}
              suffix="kg"
              prefix={<HeartOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
            <div className="stat-trend down">
              <ArrowUpOutlined /> 本周下降 1.5kg
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="体重变化趋势" className="chart-container">
            <ReactECharts option={weightChartOption} style={{ height: 300 }} />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="本周训练时长" className="chart-container">
            <ReactECharts option={trainingChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="今日目标进度" className="dashboard-card">
            <List
              dataSource={todayGoals}
              renderItem={(item) => (
                <List.Item>
                  <div className="goal-progress">
                    <div className="goal-header">
                      <span className="goal-name">{item.name}</span>
                      <span className="goal-percent">{item.percent}%</span>
                    </div>
                    <Progress
                      percent={item.percent}
                      status={item.percent === 100 ? 'success' : 'active'}
                      strokeColor={item.percent === 100 ? '#52c41a' : '#1890ff'}
                    />
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="最近动态" className="dashboard-card">
            <List
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar style={{ backgroundColor: '#f5f5f5', color: '#333' }}>
                        {item.icon}
                      </Avatar>
                    }
                    title={item.title}
                    description={item.time}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Dashboard;
