import React, { useState } from 'react';
import { Calendar, Card, Badge, Modal, List, Tag, Button, Space, Statistic, Row, Col, message } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, CalendarOutlined, FireOutlined, TrophyOutlined, CoffeeOutlined, HeartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const mockEvents = {
  '2024-01-20': [
    { type: 'workout', title: '跑步 5公里', time: '07:00', status: 'completed' },
    { type: 'appointment', title: '动感单车课程', time: '09:00', status: 'confirmed' },
    { type: 'meal', title: '早餐记录', time: '08:00', status: 'completed' }
  ],
  '2024-01-21': [
    { type: 'workout', title: '力量训练 - 胸部', time: '16:00', status: 'completed' },
    { type: 'meal', title: '午餐记录', time: '12:30', status: 'completed' },
    { type: 'bodyData', title: '体重测量', time: '07:30', status: 'completed' }
  ],
  '2024-01-22': [
    { type: 'appointment', title: '动感单车课程', time: '09:00', status: 'confirmed' },
    { type: 'appointment', title: '瑜伽放松', time: '18:00', status: 'confirmed' },
    { type: 'workout', title: '计划 - 有氧运动', time: '17:00', status: 'pending' }
  ],
  '2024-01-23': [
    { type: 'appointment', title: '力量训练课程', time: '10:00', status: 'confirmed' },
    { type: 'appointment', title: '有氧舞蹈', time: '19:00', status: 'confirmed' }
  ],
  '2024-01-24': [
    { type: 'appointment', title: 'HIIT训练', time: '08:00', status: 'confirmed' },
    { type: 'appointment', title: '普拉提', time: '17:00', status: 'confirmed' }
  ],
  '2024-01-25': [
    { type: 'workout', title: '计划 - 休息日', time: '', status: 'pending' }
  ]
};

function FitnessCalendar() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvents, setSelectedEvents] = useState([]);

  const getEventIcon = (type) => {
    switch (type) {
      case 'workout':
        return <FireOutlined style={{ color: '#ff4d4f' }} />;
      case 'appointment':
        return <CalendarOutlined style={{ color: '#1890ff' }} />;
      case 'meal':
        return <CoffeeOutlined style={{ color: '#722ed1' }} />;
      case 'bodyData':
        return <HeartOutlined style={{ color: '#52c41a' }} />;
      default:
        return <ClockCircleOutlined />;
    }
  };

  const getStatusTag = (status) => {
    switch (status) {
      case 'completed':
        return <Tag color="success" icon={<CheckCircleOutlined />}>已完成</Tag>;
      case 'confirmed':
        return <Tag color="blue" icon={<CalendarOutlined />}>已预约</Tag>;
      case 'pending':
        return <Tag color="orange" icon={<ClockCircleOutlined />}>待进行</Tag>;
      default:
        return <Tag>未知</Tag>;
    }
  };

  const dateCellRender = (value) => {
    const dateStr = value.format('YYYY-MM-DD');
    const events = mockEvents[dateStr] || [];
    
    const completedCount = events.filter(e => e.status === 'completed').length;
    const confirmedCount = events.filter(e => e.status === 'confirmed').length;
    const pendingCount = events.filter(e => e.status === 'pending').length;

    return (
      <ul className="events" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {completedCount > 0 && (
          <li>
            <Badge status="success" text={`${completedCount}项已完成`} />
          </li>
        )}
        {confirmedCount > 0 && (
          <li>
            <Badge status="processing" text={`${confirmedCount}项已预约`} />
          </li>
        )}
        {pendingCount > 0 && (
          <li>
            <Badge status="warning" text={`${pendingCount}项待进行`} />
          </li>
        )}
      </ul>
    );
  };

  const onSelect = (value) => {
    setSelectedDate(value);
    const dateStr = value.format('YYYY-MM-DD');
    const events = mockEvents[dateStr] || [];
    setSelectedEvents(events);
    setModalVisible(true);
  };

  const onPanelChange = (value, mode) => {
    console.log(value.format('YYYY-MM-DD'), mode);
  };

  const handleCheckIn = () => {
    message.success('今日打卡成功！');
  };

  const todayEvents = mockEvents[dayjs().format('YYYY-MM-DD')] || [];
  const todayCompleted = todayEvents.filter(e => e.status === 'completed').length;
  const todayTotal = todayEvents.length;

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>健身日历</h1>
        <p>查看和管理您的健身日程安排</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={18}>
          <Card className="calendar-container">
            <Calendar
              cellRender={dateCellRender}
              onSelect={onSelect}
              onPanelChange={onPanelChange}
              fullscreen={true}
            />
          </Card>
        </Col>

        <Col xs={24} lg={6}>
          <Card title="今日概览" style={{ marginBottom: 16 }}>
            <Statistic
              title="今日日期"
              value={dayjs().format('YYYY年MM月DD日')}
              valueStyle={{ fontSize: 16, color: '#333' }}
            />
            
            <div style={{ marginTop: 16 }}>
              <Statistic
                title="今日任务进度"
                value={todayCompleted}
                suffix={`/ ${todayTotal}`}
                prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
                valueStyle={{ color: '#faad14' }}
              />
            </div>

            <div style={{ marginTop: 16 }}>
              <Button 
                type="primary" 
                block 
                size="large"
                icon={<CheckCircleOutlined />}
                onClick={handleCheckIn}
              >
                今日打卡
              </Button>
            </div>
          </Card>

          <Card title="今日安排">
            {todayEvents.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px 0', color: '#999' }}>
                今日暂无安排
              </div>
            ) : (
              <List
                dataSource={todayEvents}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={getEventIcon(item.type)}
                      title={
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span>{item.title}</span>
                          {getStatusTag(item.status)}
                        </div>
                      }
                      description={item.time ? `时间: ${item.time}` : '全天'}
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>

          <Card title="快捷操作" style={{ marginTop: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button block icon={<FireOutlined />} onClick={() => navigate('/exercise-log')}>添加运动记录</Button>
              <Button block icon={<CoffeeOutlined />} onClick={() => navigate('/diet-log')}>添加饮食记录</Button>
              <Button block icon={<HeartOutlined />} onClick={() => navigate('/body-data')}>添加身体数据</Button>
              <Button block icon={<CalendarOutlined />} onClick={() => navigate('/course-appointment')}>预约课程</Button>
            </Space>
          </Card>
        </Col>
      </Row>

      <Modal
        title={`${selectedDate.format('YYYY年MM月DD日')} 日程详情`}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {selectedEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
            该日期暂无安排
          </div>
        ) : (
          <List
            dataSource={selectedEvents}
            renderItem={(item) => (
              <List.Item
                actions={[
                  item.status === 'pending' ? (
                    <Button type="link" size="small">标记完成</Button>
                  ) : null
                ].filter(Boolean)}
              >
                <List.Item.Meta
                  avatar={
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: item.status === 'completed' ? '#f6ffed' : '#e6f7ff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18
                    }}>
                      {getEventIcon(item.type)}
                    </div>
                  }
                  title={
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 600 }}>{item.title}</span>
                      {getStatusTag(item.status)}
                    </div>
                  }
                  description={
                    <div style={{ color: '#666' }}>
                      {item.time && <span style={{ marginRight: 16 }}><ClockCircleOutlined /> {item.time}</span>}
                      <span>
                        {item.type === 'workout' ? '运动' : 
                         item.type === 'appointment' ? '课程预约' :
                         item.type === 'meal' ? '饮食记录' : '身体数据'}
                      </span>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Modal>
    </div>
  );
}

export default FitnessCalendar;
