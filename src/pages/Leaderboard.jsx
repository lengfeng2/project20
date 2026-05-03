import React, { useState } from 'react';
import { Card, List, Avatar, Tag, Statistic, Row, Col, Tabs, Button, Space, Tooltip, Empty, Divider } from 'antd';
import { TrophyOutlined, FireOutlined, ThunderboltOutlined, StarOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { TabPane } = Tabs;

const mockLeaderboardData = {
  streak: [
    { rank: 1, name: '健身达人', avatar: '达', streak: 100, points: 2500 },
    { rank: 2, name: '运动狂人', avatar: '运', streak: 85, points: 2125 },
    { rank: 3, name: '张三', avatar: '张', streak: 15, points: 375 },
    { rank: 4, name: '李四', avatar: '李', streak: 12, points: 300 },
    { rank: 5, name: '王五', avatar: '王', streak: 10, points: 250 },
    { rank: 6, name: '赵六', avatar: '赵', streak: 8, points: 200 },
    { rank: 7, name: '钱七', avatar: '钱', streak: 7, points: 175 },
    { rank: 8, name: '孙八', avatar: '孙', streak: 5, points: 125 },
    { rank: 9, name: '周九', avatar: '周', streak: 4, points: 100 },
    { rank: 10, name: '吴十', avatar: '吴', streak: 3, points: 75 }
  ],
  calories: [
    { rank: 1, name: '健身达人', avatar: '达', value: 15000, unit: 'kcal', points: 3000 },
    { rank: 2, name: '运动狂人', avatar: '运', value: 12500, unit: 'kcal', points: 2500 },
    { rank: 3, name: '张三', avatar: '张', value: 4500, unit: 'kcal', points: 900 },
    { rank: 4, name: '李四', avatar: '李', value: 3800, unit: 'kcal', points: 760 },
    { rank: 5, name: '王五', avatar: '王', value: 3200, unit: 'kcal', points: 640 },
    { rank: 6, name: '赵六', avatar: '赵', value: 2800, unit: 'kcal', points: 560 },
    { rank: 7, name: '钱七', avatar: '钱', value: 2200, unit: 'kcal', points: 440 },
    { rank: 8, name: '孙八', avatar: '孙', value: 1800, unit: 'kcal', points: 360 },
    { rank: 9, name: '周九', avatar: '周', value: 1500, unit: 'kcal', points: 300 },
    { rank: 10, name: '吴十', avatar: '吴', value: 1200, unit: 'kcal', points: 240 }
  ],
  duration: [
    { rank: 1, name: '健身达人', avatar: '达', value: 5000, unit: '分钟', points: 2500 },
    { rank: 2, name: '运动狂人', avatar: '运', value: 4200, unit: '分钟', points: 2100 },
    { rank: 3, name: '张三', avatar: '张', value: 1500, unit: '分钟', points: 750 },
    { rank: 4, name: '李四', avatar: '李', value: 1200, unit: '分钟', points: 600 },
    { rank: 5, name: '王五', avatar: '王', value: 1000, unit: '分钟', points: 500 },
    { rank: 6, name: '赵六', avatar: '赵', value: 900, unit: '分钟', points: 450 },
    { rank: 7, name: '钱七', avatar: '钱', value: 750, unit: '分钟', points: 375 },
    { rank: 8, name: '孙八', avatar: '孙', value: 600, unit: '分钟', points: 300 },
    { rank: 9, name: '周九', avatar: '周', value: 500, unit: '分钟', points: 250 },
    { rank: 10, name: '吴十', avatar: '吴', value: 400, unit: '分钟', points: 200 }
  ],
  badges: [
    { rank: 1, name: '健身达人', avatar: '达', value: 25, unit: '个', points: 2500 },
    { rank: 2, name: '运动狂人', avatar: '运', value: 20, unit: '个', points: 2000 },
    { rank: 3, name: '张三', avatar: '张', value: 8, unit: '个', points: 800 },
    { rank: 4, name: '李四', avatar: '李', value: 6, unit: '个', points: 600 },
    { rank: 5, name: '王五', avatar: '王', value: 5, unit: '个', points: 500 },
    { rank: 6, name: '赵六', avatar: '赵', value: 4, unit: '个', points: 400 },
    { rank: 7, name: '钱七', avatar: '钱', value: 3, unit: '个', points: 300 },
    { rank: 8, name: '孙八', avatar: '孙', value: 2, unit: '个', points: 200 },
    { rank: 9, name: '周九', avatar: '周', value: 2, unit: '个', points: 200 },
    { rank: 10, name: '吴十', avatar: '吴', value: 1, unit: '个', points: 100 }
  ]
};

function Leaderboard() {
  const [activeTab, setActiveTab] = useState('streak');
  const [activePeriod, setActivePeriod] = useState('week');

  const getCurrentData = () => {
    return mockLeaderboardData[activeTab] || [];
  };

  const getMyRank = () => {
    const data = getCurrentData();
    return data.findIndex(item => item.name === '张三');
  };

  const myRankIndex = getMyRank();
  const currentData = getCurrentData();

  const getTabConfig = (tab) => {
    const configs = {
      streak: {
        title: '连续打卡榜',
        icon: <FireOutlined />,
        unit: '天',
        color: '#faad14'
      },
      calories: {
        title: '消耗卡路里榜',
        icon: <ThunderboltOutlined />,
        unit: 'kcal',
        color: '#ff4d4f'
      },
      duration: {
        title: '运动时长榜',
        icon: <CalendarOutlined />,
        unit: '分钟',
        color: '#1890ff'
      },
      badges: {
        title: '徽章收集榜',
        icon: <TrophyOutlined />,
        unit: '个',
        color: '#722ed1'
      }
    };
    return configs[tab] || configs.streak;
  };

  const getPeriodConfig = (period) => {
    const configs = {
      week: '本周',
      month: '本月',
      all: '全部'
    };
    return configs[period] || '本周';
  };

  const getRankClass = (rank) => {
    if (rank === 1) return 'top-1';
    if (rank === 2) return 'top-2';
    if (rank === 3) return 'top-3';
    return 'other';
  };

  const topThree = currentData.slice(0, 3);
  const others = currentData.slice(3);

  const currentConfig = getTabConfig(activeTab);

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>排行榜</h1>
        <p>和其他健身爱好者一起比拼，激发运动动力</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="我的排名"
              value={myRankIndex >= 0 ? myRankIndex + 1 : '-'}
              suffix={`/ ${currentData.length}`}
              prefix={<StarOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="我的积分"
              value={myRankIndex >= 0 ? currentData[myRankIndex].points : 0}
              prefix={<TrophyOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="当前榜单"
              value={getPeriodConfig(activePeriod)}
              prefix={currentConfig.icon}
              valueStyle={{ color: currentConfig.color }}
            />
          </Card>
        </Col>
      </Row>

      <Card 
        style={{ marginTop: 16 }}
        title={
          <Space>
            {currentConfig.icon}
            <span>{currentConfig.title}</span>
          </Space>
        }
        extra={
          <Space>
            <Button.Group>
              <Button 
                type={activePeriod === 'week' ? 'primary' : 'default'}
                onClick={() => setActivePeriod('week')}
              >
                本周
              </Button>
              <Button 
                type={activePeriod === 'month' ? 'primary' : 'default'}
                onClick={() => setActivePeriod('month')}
              >
                本月
              </Button>
              <Button 
                type={activePeriod === 'all' ? 'primary' : 'default'}
                onClick={() => setActivePeriod('all')}
              >
                全部
              </Button>
            </Button.Group>
          </Space>
        }
      >
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          centered
        >
          <TabPane 
            tab={<span><FireOutlined /> 连续打卡</span>} 
            key="streak" 
          />
          <TabPane 
            tab={<span><ThunderboltOutlined /> 消耗卡路里</span>} 
            key="calories" 
          />
          <TabPane 
            tab={<span><CalendarOutlined /> 运动时长</span>} 
            key="duration" 
          />
          <TabPane 
            tab={<span><TrophyOutlined /> 徽章收集</span>} 
            key="badges" 
          />
        </Tabs>

        <Divider style={{ margin: '24px 0' }}>
          <Tag color="#faad14" style={{ fontSize: 16, padding: '4px 16px' }}>
            🏆 前三名
          </Tag>
        </Divider>

        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          {topThree.map((item, index) => (
            <Col xs={24} sm={8} key={item.rank}>
              <Card 
                className="rank-item"
                style={{ 
                  border: `2px solid ${index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32'}`,
                  background: index === 0 ? 'linear-gradient(135deg, #fffbe6, #ffe58f)' :
                              index === 1 ? 'linear-gradient(135deg, #f5f5f5, #e8e8e8)' :
                              'linear-gradient(135deg, #fff7e6, #ffd591)'
                }}
              >
                <div className={`rank-number ${getRankClass(item.rank)}`} style={{ fontSize: 24, fontWeight: 700 }}>
                  {item.rank}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                    <Avatar 
                      size={48} 
                      style={{ 
                        backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32',
                        fontWeight: 700,
                        fontSize: 20
                      }}
                    >
                      {item.avatar}
                    </Avatar>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 16 }}>
                        {item.name}
                        {item.name === '张三' && <Tag color="blue" style={{ marginLeft: 8 }}>我</Tag>}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 16, color: '#666' }}>
                    <span>
                      <strong style={{ color: currentConfig.color }}>
                        {activeTab === 'streak' ? item.streak : item.value}
                      </strong> {activeTab === 'streak' ? '天' : item.unit}
                    </span>
                    <span>
                      积分: <strong style={{ color: '#faad14' }}>{item.points}</strong>
                    </span>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        <Divider style={{ margin: '24px 0' }}>
          <Tag color="#1890ff">第4-10名</Tag>
        </Divider>

        <List
          dataSource={others}
          renderItem={(item) => (
            <List.Item className="rank-item">
              <div className={`rank-number ${getRankClass(item.rank)}`}>
                {item.rank}
              </div>
              <Avatar 
                size={40} 
                style={{ 
                  backgroundColor: item.name === '张三' ? '#1890ff' : '#d9d9d9',
                  marginRight: 12
                }}
              >
                {item.avatar}
              </Avatar>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontWeight: 600 }}>{item.name}</span>
                  {item.name === '张三' && <Tag color="blue" style={{ marginLeft: 8 }}>我</Tag>}
                </div>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#666' }}>
                  <span>
                    {activeTab === 'streak' ? item.streak : item.value} {activeTab === 'streak' ? '天' : item.unit}
                  </span>
                  <span>积分: {item.points}</span>
                </div>
              </div>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}

export default Leaderboard;
