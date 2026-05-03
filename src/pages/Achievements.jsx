import React, { useState } from 'react';
import { Card, Row, Col, Tag, Statistic, Tabs, Progress, Tooltip, Modal, Descriptions, Divider, Space } from 'antd';
import { TrophyOutlined, FireOutlined, CheckCircleOutlined, ClockCircleOutlined, StarOutlined, ThunderboltOutlined, HeartOutlined, CoffeeOutlined, CalendarOutlined, UserOutlined } from '@ant-design/icons';

const { TabPane } = Tabs;

const mockBadges = [
  {
    id: 1,
    name: '初次尝试',
    description: '完成第一次运动',
    category: '入门',
    icon: <CheckCircleOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-01',
    rarity: 'common'
  },
  {
    id: 2,
    name: '坚持不懈',
    description: '连续打卡7天',
    category: '坚持',
    icon: <FireOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-07',
    rarity: 'uncommon'
  },
  {
    id: 3,
    name: '健身达人',
    description: '连续打卡30天',
    category: '坚持',
    icon: <TrophyOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-20',
    rarity: 'rare'
  },
  {
    id: 4,
    name: '早起鸟儿',
    description: '在早上6点前完成打卡',
    category: '习惯',
    icon: <ClockCircleOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-05',
    rarity: 'uncommon'
  },
  {
    id: 5,
    name: '卡路里杀手',
    description: '一天消耗超过1000卡路里',
    category: '挑战',
    icon: <ThunderboltOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-12',
    rarity: 'rare'
  },
  {
    id: 6,
    name: '马拉松精神',
    description: '单次跑步超过10公里',
    category: '挑战',
    icon: <StarOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-15',
    rarity: 'epic'
  },
  {
    id: 7,
    name: '力量王者',
    description: '完成100次力量训练',
    category: '力量',
    icon: <ThunderboltOutlined />,
    unlocked: false,
    progress: 45,
    target: 100,
    rarity: 'legendary'
  },
  {
    id: 8,
    name: '健康饮食',
    description: '连续记录饮食30天',
    category: '饮食',
    icon: <CoffeeOutlined />,
    unlocked: false,
    progress: 15,
    target: 30,
    rarity: 'rare'
  },
  {
    id: 9,
    name: '完美体态',
    description: 'BMI达到正常范围并保持30天',
    category: '健康',
    icon: <HeartOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-18',
    rarity: 'epic'
  },
  {
    id: 10,
    name: '全能选手',
    description: '完成所有类型的运动',
    category: '综合',
    icon: <UserOutlined />,
    unlocked: false,
    progress: 80,
    target: 100,
    rarity: 'legendary'
  },
  {
    id: 11,
    name: '年度健身者',
    description: '全年坚持健身300天',
    category: '年度',
    icon: <CalendarOutlined />,
    unlocked: false,
    progress: 15,
    target: 300,
    rarity: 'legendary'
  },
  {
    id: 12,
    name: '社交达人',
    description: '邀请5位好友加入健身',
    category: '社交',
    icon: <UserOutlined />,
    unlocked: true,
    unlockedDate: '2024-01-10',
    rarity: 'uncommon'
  }
];

function Achievements() {
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const getRarityColor = (rarity) => {
    const colors = {
      'common': '#d9d9d9',
      'uncommon': '#52c41a',
      'rare': '#1890ff',
      'epic': '#722ed1',
      'legendary': '#faad14'
    };
    return colors[rarity] || '#d9d9d9';
  };

  const getRarityText = (rarity) => {
    const texts = {
      'common': '普通',
      'uncommon': '优秀',
      'rare': '稀有',
      'epic': '史诗',
      'legendary': '传说'
    };
    return texts[rarity] || '普通';
  };

  const handleBadgeClick = (badge) => {
    setSelectedBadge(badge);
    setModalVisible(true);
  };

  const unlockedBadges = mockBadges.filter(b => b.unlocked);
  const lockedBadges = mockBadges.filter(b => !b.unlocked);
  const totalBadges = mockBadges.length;
  const unlockedCount = unlockedBadges.length;
  const progress = Math.round((unlockedCount / totalBadges) * 100);

  const categories = [...new Set(mockBadges.map(b => b.category))];

  const getCategoryBadges = (category) => {
    return mockBadges.filter(b => b.category === category);
  };

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>成就徽章</h1>
        <p>收集徽章，见证您的健身之旅</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="已解锁徽章"
              value={unlockedCount}
              suffix={`/ ${totalBadges}`}
              prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="收集进度"
              value={progress}
              suffix="%"
              prefix={<StarOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="待解锁"
              value={lockedBadges.length}
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: 16 }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span>总体收集进度</span>
            <span style={{ color: '#1890ff', fontWeight: 600 }}>{progress}%</span>
          </div>
          <Progress
            percent={progress}
            strokeColor={{
              '0%': '#108ee9',
              '100%': '#87d068',
            }}
            strokeWidth={14}
          />
        </div>
      </Card>

      <Tabs defaultActiveKey="all" style={{ marginTop: 16 }}>
        <TabPane tab="全部徽章" key="all">
          <Row gutter={[16, 16]}>
            {mockBadges.map(badge => (
              <Col xs={12} sm={8} md={6} key={badge.id}>
                <Tooltip title={badge.description}>
                  <Card
                    hoverable
                    className="badge-item"
                    onClick={() => handleBadgeClick(badge)}
                    style={{ 
                      opacity: badge.unlocked ? 1 : 0.6,
                      filter: badge.unlocked ? 'none' : 'grayscale(100%)'
                    }}
                  >
                    <div 
                      className="badge-icon"
                      style={{ color: getRarityColor(badge.rarity) }}
                    >
                      {badge.icon}
                    </div>
                    <div className="badge-name">
                      {badge.name}
                    </div>
                    <div className="badge-desc">
                      <Tag color={getRarityColor(badge.rarity)}>
                        {getRarityText(badge.rarity)}
                      </Tag>
                    </div>
                    {!badge.unlocked && (
                      <div style={{ marginTop: 8 }}>
                        <Progress 
                          percent={Math.round((badge.progress / badge.target) * 100)} 
                          size="small"
                          showInfo={false}
                        />
                        <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                          {badge.progress}/{badge.target}
                        </div>
                      </div>
                    )}
                  </Card>
                </Tooltip>
              </Col>
            ))}
          </Row>
        </TabPane>

        <TabPane tab="已解锁" key="unlocked">
          <Row gutter={[16, 16]}>
            {unlockedBadges.map(badge => (
              <Col xs={12} sm={8} md={6} key={badge.id}>
                <Tooltip title={badge.description}>
                  <Card
                    hoverable
                    className="badge-item"
                    onClick={() => handleBadgeClick(badge)}
                  >
                    <div 
                      className="badge-icon"
                      style={{ color: getRarityColor(badge.rarity) }}
                    >
                      {badge.icon}
                    </div>
                    <div className="badge-name">
                      {badge.name}
                    </div>
                    <div className="badge-desc">
                      <Tag color={getRarityColor(badge.rarity)}>
                        {getRarityText(badge.rarity)}
                      </Tag>
                    </div>
                    <div style={{ fontSize: 12, color: '#52c41a', marginTop: 8 }}>
                      <CheckCircleOutlined /> 解锁于 {badge.unlockedDate}
                    </div>
                  </Card>
                </Tooltip>
              </Col>
            ))}
          </Row>
        </TabPane>

        <TabPane tab="待解锁" key="locked">
          <Row gutter={[16, 16]}>
            {lockedBadges.map(badge => (
              <Col xs={12} sm={8} md={6} key={badge.id}>
                <Tooltip title={badge.description}>
                  <Card
                    hoverable
                    className="badge-item"
                    onClick={() => handleBadgeClick(badge)}
                    style={{ 
                      opacity: 0.6,
                      filter: 'grayscale(100%)'
                    }}
                  >
                    <div 
                      className="badge-icon"
                      style={{ color: getRarityColor(badge.rarity) }}
                    >
                      {badge.icon}
                    </div>
                    <div className="badge-name">
                      {badge.name}
                    </div>
                    <div className="badge-desc">
                      <Tag color={getRarityColor(badge.rarity)}>
                        {getRarityText(badge.rarity)}
                      </Tag>
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <Progress 
                        percent={Math.round((badge.progress / badge.target) * 100)} 
                        size="small"
                      />
                      <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                        进度: {badge.progress}/{badge.target}
                      </div>
                    </div>
                  </Card>
                </Tooltip>
              </Col>
            ))}
          </Row>
        </TabPane>
      </Tabs>

      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: selectedBadge ? getRarityColor(selectedBadge.rarity) : '#333', fontSize: 24 }}>
              {selectedBadge?.icon}
            </span>
            <span>{selectedBadge?.name}</span>
            <Tag color={selectedBadge ? getRarityColor(selectedBadge.rarity) : 'default'}>
              {selectedBadge ? getRarityText(selectedBadge.rarity) : ''}
            </Tag>
            {selectedBadge?.unlocked ? (
              <Tag color="success" icon={<CheckCircleOutlined />}>已解锁</Tag>
            ) : (
              <Tag color="warning" icon={<ClockCircleOutlined />}>待解锁</Tag>
            )}
          </div>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={500}
      >
        {selectedBadge && (
          <div>
            <Descriptions column={1} bordered>
              <Descriptions.Item label="徽章名称">{selectedBadge.name}</Descriptions.Item>
              <Descriptions.Item label="分类">{selectedBadge.category}</Descriptions.Item>
              <Descriptions.Item label="稀有度">
                <Tag color={getRarityColor(selectedBadge.rarity)}>
                  {getRarityText(selectedBadge.rarity)}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="描述">{selectedBadge.description}</Descriptions.Item>
              {selectedBadge.unlocked && (
                <Descriptions.Item label="解锁日期">{selectedBadge.unlockedDate}</Descriptions.Item>
              )}
            </Descriptions>

            {!selectedBadge.unlocked && (
              <div style={{ marginTop: 24 }}>
                <Divider>解锁进度</Divider>
                <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <span>当前进度</span>
                  <span style={{ color: '#1890ff', fontWeight: 600 }}>
                    {selectedBadge.progress}/{selectedBadge.target}
                  </span>
                </div>
                <Progress
                  percent={Math.round((selectedBadge.progress / selectedBadge.target) * 100)}
                  strokeColor="#1890ff"
                  strokeWidth={12}
                />
                <div style={{ marginTop: 12, color: '#666', fontSize: 14 }}>
                  还需完成 {selectedBadge.target - selectedBadge.progress} 次
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Achievements;
