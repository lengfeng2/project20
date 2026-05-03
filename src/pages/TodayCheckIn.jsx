import React, { useState } from 'react';
import { Card, Button, Row, Col, List, Tag, message, Statistic, Progress, Divider } from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FireOutlined,
  TrophyOutlined,
  HeartOutlined,
  CoffeeOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';

function TodayCheckIn() {
  const [checked, setChecked] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [todayTasks, setTodayTasks] = useState([
    { id: 1, name: '晨跑 5公里', duration: 30, calories: 300, completed: true, category: '有氧运动' },
    { id: 2, name: '胸部力量训练', duration: 45, calories: 250, completed: false, category: '力量训练' },
    { id: 3, name: '拉伸放松', duration: 15, calories: 50, completed: false, category: '拉伸' },
    { id: 4, name: '饮水 2000ml', duration: 0, calories: 0, completed: true, category: '健康习惯' }
  ]);

  const handleCheckIn = () => {
    if (!checked) {
      setChecked(true);
      setCheckInTime(dayjs().format('HH:mm:ss'));
      message.success('打卡成功！继续保持！');
    }
  };

  const toggleTask = (id) => {
    setTodayTasks(todayTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedTasks = todayTasks.filter(task => task.completed).length;
  const totalTasks = todayTasks.length;
  const completionRate = Math.round((completedTasks / totalTasks) * 100);

  const totalCalories = todayTasks
    .filter(task => task.completed)
    .reduce((sum, task) => sum + task.calories, 0);

  const totalDuration = todayTasks
    .filter(task => task.completed && task.duration > 0)
    .reduce((sum, task) => sum + task.duration, 0);

  const getCategoryTag = (category) => {
    const colors = {
      '有氧运动': 'blue',
      '力量训练': 'red',
      '拉伸': 'green',
      '健康习惯': 'purple'
    };
    return <Tag color={colors[category] || 'default'}>{category}</Tag>;
  };

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>今日打卡</h1>
        <p>记录今天的健身情况，坚持就是胜利！</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card className="today-checkin">
            <h2 style={{ marginBottom: 16 }}>
              {checked ? '今日已打卡' : '今日打卡'}
            </h2>
            
            <Button
              type="primary"
              size="large"
              className={`checkin-btn ${checked ? 'checked' : ''}`}
              icon={<CheckCircleOutlined style={{ fontSize: 48, marginBottom: 8 }} />}
              onClick={handleCheckIn}
              disabled={checked}
            >
              <div style={{ marginTop: 8 }}>
                {checked ? '已打卡' : '立即打卡'}
              </div>
            </Button>

            {checkInTime && (
              <div className="checkin-info">
                <p>打卡时间：{checkInTime}</p>
                <p>连续打卡：15 天</p>
              </div>
            )}
          </Card>

          <Card title="今日统计" style={{ marginTop: 16 }}>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic
                  title="完成任务"
                  value={completedTasks}
                  suffix={`/ ${totalTasks}`}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="消耗热量"
                  value={totalCalories}
                  suffix="kcal"
                  valueStyle={{ color: '#ff4d4f' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="运动时长"
                  value={totalDuration}
                  suffix="分钟"
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
            </Row>

            <Divider />

            <div>
              <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <span>今日完成率</span>
                <span style={{ color: '#1890ff', fontWeight: 600 }}>{completionRate}%</span>
              </div>
              <Progress
                percent={completionRate}
                status={completionRate === 100 ? 'success' : 'active'}
                strokeColor={completionRate === 100 ? '#52c41a' : '#1890ff'}
                strokeWidth={12}
              />
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="今日任务列表" extra={<Tag color="blue">{completedTasks}/{totalTasks}</Tag>}>
            <List
              dataSource={todayTasks}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button
                      type={item.completed ? 'primary' : 'default'}
                      icon={item.completed ? <CheckCircleOutlined /> : <ClockCircleOutlined />}
                      onClick={() => toggleTask(item.id)}
                      size="small"
                    >
                      {item.completed ? '已完成' : '标记完成'}
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: item.completed ? '#f6ffed' : '#fff1f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {item.completed ? (
                          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 20 }} />
                        ) : (
                          <ClockCircleOutlined style={{ color: '#faad14', fontSize: 20 }} />
                        )}
                      </div>
                    }
                    title={
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ 
                          textDecoration: item.completed ? 'line-through' : 'none',
                          color: item.completed ? '#999' : '#333'
                        }}>
                          {item.name}
                        </span>
                        {getCategoryTag(item.category)}
                      </div>
                    }
                    description={
                      <div style={{ color: '#666' }}>
                        {item.duration > 0 && <span style={{ marginRight: 16 }}><ClockCircleOutlined /> {item.duration}分钟</span>}
                        {item.calories > 0 && <span><FireOutlined /> {item.calories}kcal</span>}
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>

          <Card title="快捷打卡" style={{ marginTop: 16 }}>
            <Row gutter={[16, 16]}>
              <Col xs={12} sm={6}>
                <Card hoverable style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <ThunderboltOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
                  <div>跑步</div>
                </Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card hoverable style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <FireOutlined style={{ fontSize: 32, color: '#ff4d4f', marginBottom: 8 }} />
                  <div>力量训练</div>
                </Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card hoverable style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <HeartOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
                  <div>瑜伽</div>
                </Card>
              </Col>
              <Col xs={12} sm={6}>
                <Card hoverable style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <CoffeeOutlined style={{ fontSize: 32, color: '#722ed1', marginBottom: 8 }} />
                  <div>饮水</div>
                </Card>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default TodayCheckIn;
