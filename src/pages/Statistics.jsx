import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Tabs, Select, DatePicker, Space, Tag, List, Divider } from 'antd';

const { TabPane } = Tabs;
import { FireOutlined, CalendarOutlined, TrophyOutlined, HeartOutlined, CoffeeOutlined, UserOutlined, ArrowUpOutlined, ArrowDownOutlined, ClockCircleOutlined } from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import dayjs from 'dayjs';

const { Option } = Select;
const { RangePicker } = DatePicker;

function Statistics() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('week');

  const weightTrendOption = {
    tooltip: {
      trigger: 'axis',
      formatter: '{b}<br/>体重: {c}kg'
    },
    xAxis: {
      type: 'category',
      data: ['1月1日', '1月5日', '1月10日', '1月15日', '1月20日', '1月25日', '1月30日']
    },
    yAxis: {
      type: 'value',
      name: '体重(kg)',
      min: 70,
      max: 75
    },
    series: [
      {
        name: '体重',
        data: [74.5, 73.8, 73.2, 72.5, 71.8, 71.2, 71.0],
        type: 'line',
        smooth: true,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(24, 144, 255, 0.3)' },
              { offset: 1, color: 'rgba(24, 144, 255, 0.05)' }
            ]
          }
        },
        lineStyle: {
          color: '#1890ff',
          width: 3
        },
        itemStyle: {
          color: '#1890ff'
        },
        markLine: {
          data: [
            { type: 'average', name: '平均值' },
            { yAxis: 68, name: '目标体重', lineStyle: { color: '#52c41a' } }
          ]
        }
      }
    ]
  };

  const trainingDurationOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: ['有氧运动', '力量训练', '拉伸放松']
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
        name: '有氧运动',
        type: 'bar',
        stack: 'total',
        data: [45, 0, 40, 0, 30, 60, 45],
        itemStyle: {
          color: '#1890ff',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '力量训练',
        type: 'bar',
        stack: 'total',
        data: [0, 60, 0, 45, 30, 60, 0],
        itemStyle: {
          color: '#ff4d4f',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '拉伸放松',
        type: 'bar',
        stack: 'total',
        data: [15, 15, 15, 15, 15, 20, 15],
        itemStyle: {
          color: '#52c41a',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  };

  const caloriesBurnedOption = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['1月1日', '1月8日', '1月15日', '1月22日', '1月29日']
    },
    yAxis: {
      type: 'value',
      name: '卡路里(kcal)'
    },
    series: [
      {
        name: '消耗卡路里',
        data: [2800, 3200, 3500, 4000, 4200],
        type: 'line',
        smooth: true,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(255, 77, 79, 0.3)' },
              { offset: 1, color: 'rgba(255, 77, 79, 0.05)' }
            ]
          }
        },
        lineStyle: {
          color: '#ff4d4f',
          width: 3
        },
        itemStyle: {
          color: '#ff4d4f'
        }
      }
    ]
  };

  const bodyCompositionOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c}% ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center'
    },
    series: [
      {
        name: '身体成分',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}\n{c}%'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        data: [
          { value: 45, name: '肌肉', itemStyle: { color: '#52c41a' } },
          { value: 18.5, name: '体脂', itemStyle: { color: '#ff4d4f' } },
          { value: 25, name: '水分', itemStyle: { color: '#1890ff' } },
          { value: 11.5, name: '其他', itemStyle: { color: '#d9d9d9' } }
        ]
      }
    ]
  };

  const workoutDistributionOption = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: 0
    },
    series: [
      {
        name: '运动分布',
        type: 'pie',
        radius: '60%',
        data: [
          { value: 35, name: '跑步', itemStyle: { color: '#1890ff' } },
          { value: 30, name: '力量训练', itemStyle: { color: '#ff4d4f' } },
          { value: 15, name: '游泳', itemStyle: { color: '#52c41a' } },
          { value: 10, name: '瑜伽', itemStyle: { color: '#722ed1' } },
          { value: 10, name: '其他', itemStyle: { color: '#faad14' } }
        ],
        label: {
          show: true,
          formatter: '{b}: {c}%'
        }
      }
    ]
  };

  const weeklyCaloriesOption = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value',
      name: '卡路里(kcal)'
    },
    series: [
      {
        name: '摄入',
        data: [1800, 2000, 1900, 2100, 1850, 2200, 1950],
        type: 'bar',
        itemStyle: {
          color: '#722ed1',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '消耗',
        data: [525, 400, 500, 350, 420, 800, 400],
        type: 'bar',
        itemStyle: {
          color: '#ff4d4f',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  };

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>数据统计</h1>
        <p>全面分析您的健身数据，了解训练效果</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="本周运动时长"
              value={375}
              suffix="分钟"
              prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div className="stat-trend up">
              <ArrowUpOutlined /> 比上周多 45 分钟
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="本周消耗卡路里"
              value={3395}
              suffix="kcal"
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
            <div className="stat-trend up">
              <ArrowUpOutlined /> 目标完成 113%
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="体重变化"
              value={-3.5}
              suffix="kg"
              prefix={<HeartOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
            <div className="stat-trend up">
              <ArrowDownOutlined /> 本月下降
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="运动次数"
              value={6}
              suffix="次"
              prefix={<TrophyOutlined style={{ color: '#722ed1' }} />}
              valueStyle={{ color: '#722ed1' }}
            />
            <div className="stat-trend up">
              <ArrowUpOutlined /> 比上周多 1 次
            </div>
          </Card>
        </Col>
      </Row>

      <Card 
        style={{ marginTop: 16 }}
        extra={
          <Space>
            <Select value={dateRange} onChange={setDateRange} style={{ width: 120 }}>
              <Option value="week">本周</Option>
              <Option value="month">本月</Option>
              <Option value="quarter">本季度</Option>
              <Option value="year">本年</Option>
            </Select>
            <RangePicker />
          </Space>
        }
      >
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="概览" key="overview">
            <Row gutter={[16, 16]}>
              <Col xs={24} lg={12}>
                <Card title="体重变化趋势" className="chart-container">
                  <ReactECharts option={weightTrendOption} style={{ height: 350 }} />
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="本周训练时长统计" className="chart-container">
                  <ReactECharts option={trainingDurationOption} style={{ height: 350 }} />
                </Card>
              </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
              <Col xs={24} lg={12}>
                <Card title="卡路里消耗趋势" className="chart-container">
                  <ReactECharts option={caloriesBurnedOption} style={{ height: 350 }} />
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="身体成分分析" className="chart-container">
                  <ReactECharts option={bodyCompositionOption} style={{ height: 350 }} />
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="运动分析" key="workout">
            <Row gutter={[16, 16]}>
              <Col xs={24} lg={12}>
                <Card title="运动类型分布" className="chart-container">
                  <ReactECharts option={workoutDistributionOption} style={{ height: 350 }} />
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="每日训练时长" className="chart-container">
                  <ReactECharts option={trainingDurationOption} style={{ height: 350 }} />
                </Card>
              </Col>
            </Row>

            <Card title="运动统计详情" style={{ marginTop: 16 }}>
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="总运动次数"
                      value={156}
                      suffix="次"
                      prefix={<CalendarOutlined />}
                    />
                  </Card>
                </Col>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="平均每次时长"
                      value={80}
                      suffix="分钟"
                      prefix={<ClockCircleOutlined />}
                    />
                  </Card>
                </Col>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="最常运动日"
                      value="周六"
                      prefix={<CalendarOutlined />}
                    />
                  </Card>
                </Col>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="最爱运动"
                      value="跑步"
                      prefix={<FireOutlined />}
                    />
                  </Card>
                </Col>
              </Row>
            </Card>
          </TabPane>

          <TabPane tab="营养分析" key="nutrition">
            <Row gutter={[16, 16]}>
              <Col xs={24} lg={12}>
                <Card title="本周卡路里摄入与消耗" className="chart-container">
                  <ReactECharts option={weeklyCaloriesOption} style={{ height: 350 }} />
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="营养目标达成情况">
                  <List>
                    <List.Item>
                      <List.Item.Meta
                        title="每日热量摄入"
                        description={
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                              <span>平均: 1970 kcal</span>
                              <Tag color="green">达标</Tag>
                            </div>
                            <Progress percent={98} strokeColor="#52c41a" />
                          </div>
                        }
                      />
                    </List.Item>
                    <List.Item>
                      <List.Item.Meta
                        title="蛋白质摄入"
                        description={
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                              <span>平均: 85g</span>
                              <Tag color="orange">接近达标</Tag>
                            </div>
                            <Progress percent={85} strokeColor="#faad14" />
                          </div>
                        }
                      />
                    </List.Item>
                    <List.Item>
                      <List.Item.Meta
                        title="碳水化合物摄入"
                        description={
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                              <span>平均: 185g</span>
                              <Tag color="green">达标</Tag>
                            </div>
                            <Progress percent={92} strokeColor="#52c41a" />
                          </div>
                        }
                      />
                    </List.Item>
                    <List.Item>
                      <List.Item.Meta
                        title="脂肪摄入"
                        description={
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                              <span>平均: 55g</span>
                              <Tag color="blue">偏低</Tag>
                            </div>
                            <Progress percent={68} strokeColor="#1890ff" />
                          </div>
                        }
                      />
                    </List.Item>
                    <List.Item>
                      <List.Item.Meta
                        title="饮水量"
                        description={
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                              <span>平均: 1800ml</span>
                              <Tag color="orange">待提高</Tag>
                            </div>
                            <Progress percent={90} strokeColor="#faad14" />
                          </div>
                        }
                      />
                    </List.Item>
                  </List>
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="身体数据" key="body">
            <Row gutter={[16, 16]}>
              <Col xs={24} lg={12}>
                <Card title="体重变化趋势" className="chart-container">
                  <ReactECharts option={weightTrendOption} style={{ height: 350 }} />
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="身体成分分析" className="chart-container">
                  <ReactECharts option={bodyCompositionOption} style={{ height: 350 }} />
                </Card>
              </Col>
            </Row>

            <Card title="身体数据对比" style={{ marginTop: 16 }}>
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="当前体重"
                      value={71.0}
                      suffix="kg"
                      valueStyle={{ color: '#1890ff' }}
                    />
                    <div style={{ marginTop: 8, fontSize: 12, color: '#52c41a' }}>
                      <ArrowDownOutlined /> 较上月下降 3.5kg
                    </div>
                  </Card>
                </Col>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="BMI"
                      value={23.2}
                      valueStyle={{ color: '#52c41a' }}
                    />
                    <Tag color="green" style={{ marginTop: 8 }}>正常范围</Tag>
                  </Card>
                </Col>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="体脂率"
                      value={18.5}
                      suffix="%"
                      valueStyle={{ color: '#722ed1' }}
                    />
                    <div style={{ marginTop: 8, fontSize: 12, color: '#52c41a' }}>
                      <ArrowDownOutlined /> 较上月下降 1.5%
                    </div>
                  </Card>
                </Col>
                <Col xs={24} sm={6}>
                  <Card bordered={false}>
                    <Statistic
                      title="肌肉量"
                      value={32.5}
                      suffix="kg"
                      valueStyle={{ color: '#ff4d4f' }}
                    />
                    <div style={{ marginTop: 8, fontSize: 12, color: '#52c41a' }}>
                      <ArrowUpOutlined /> 较上月增加 0.8kg
                    </div>
                  </Card>
                </Col>
              </Row>
            </Card>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
}

export default Statistics;
