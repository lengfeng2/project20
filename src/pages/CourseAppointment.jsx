import React, { useState } from 'react';
import { Card, Row, Col, Button, Tag, message, Modal, Select, DatePicker, TimePicker, Input, Form, List, Statistic, Empty, Space, Popconfirm, Tabs } from 'antd';
import { PlusOutlined, CalendarOutlined, ClockCircleOutlined, UserOutlined, DeleteOutlined, CheckCircleOutlined, CloseCircleOutlined, FireOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Option } = Select;
const { TabPane } = Tabs;

const mockCourses = [
  {
    id: 1,
    name: '动感单车',
    instructor: '王教练',
    category: '有氧运动',
    description: '高强度有氧训练，快速燃脂',
    duration: 45,
    maxParticipants: 20,
    currentParticipants: 15,
    date: '2024-01-22',
    time: '09:00',
    location: '动感单车房',
    difficulty: '中级',
    calories: 400
  },
  {
    id: 2,
    name: '瑜伽放松',
    instructor: '李教练',
    category: '拉伸放松',
    description: '舒缓身心，改善柔韧性',
    duration: 60,
    maxParticipants: 15,
    currentParticipants: 8,
    date: '2024-01-22',
    time: '18:00',
    location: '瑜伽室',
    difficulty: '初级',
    calories: 150
  },
  {
    id: 3,
    name: '力量训练',
    instructor: '张教练',
    category: '力量训练',
    description: '全身力量训练，增肌塑形',
    duration: 60,
    maxParticipants: 10,
    currentParticipants: 6,
    date: '2024-01-23',
    time: '10:00',
    location: '力量训练区',
    difficulty: '高级',
    calories: 350
  },
  {
    id: 4,
    name: '有氧舞蹈',
    instructor: '刘教练',
    category: '有氧运动',
    description: '跟随音乐律动，快乐燃脂',
    duration: 50,
    maxParticipants: 25,
    currentParticipants: 20,
    date: '2024-01-23',
    time: '19:00',
    location: '舞蹈室',
    difficulty: '初级',
    calories: 380
  },
  {
    id: 5,
    name: 'HIIT训练',
    instructor: '王教练',
    category: '有氧运动',
    description: '高强度间歇训练，高效燃脂',
    duration: 30,
    maxParticipants: 15,
    currentParticipants: 12,
    date: '2024-01-24',
    time: '08:00',
    location: '多功能训练区',
    difficulty: '高级',
    calories: 450
  },
  {
    id: 6,
    name: '普拉提',
    instructor: '李教练',
    category: '拉伸放松',
    description: '核心力量训练，改善体态',
    duration: 55,
    maxParticipants: 12,
    currentParticipants: 5,
    date: '2024-01-24',
    time: '17:00',
    location: '普拉提室',
    difficulty: '中级',
    calories: 200
  }
];

const mockMyAppointments = [
  {
    id: 101,
    courseId: 1,
    courseName: '动感单车',
    instructor: '王教练',
    date: '2024-01-22',
    time: '09:00',
    location: '动感单车房',
    status: 'confirmed',
    bookedAt: '2024-01-20 14:30'
  },
  {
    id: 102,
    courseId: 2,
    courseName: '瑜伽放松',
    instructor: '李教练',
    date: '2024-01-22',
    time: '18:00',
    location: '瑜伽室',
    status: 'confirmed',
    bookedAt: '2024-01-21 10:15'
  }
];

function CourseAppointment() {
  const [courses, setCourses] = useState(mockCourses);
  const [myAppointments, setMyAppointments] = useState(mockMyAppointments);
  const [loading, setLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDate, setFilterDate] = useState(null);
  const [filterInstructor, setFilterInstructor] = useState('');

  const getCategoryColor = (category) => {
    const colors = {
      '有氧运动': 'blue',
      '力量训练': 'red',
      '拉伸放松': 'green',
      '舞蹈': 'purple'
    };
    return colors[category] || 'default';
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      '初级': 'green',
      '中级': 'orange',
      '高级': 'red'
    };
    return colors[difficulty] || 'default';
  };

  const getStatusColor = (status) => {
    const colors = {
      'confirmed': 'success',
      'cancelled': 'error',
      'completed': 'default'
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status) => {
    const texts = {
      'confirmed': '已预约',
      'cancelled': '已取消',
      'completed': '已完成'
    };
    return texts[status] || status;
  };

  const filteredCourses = courses.filter(course => {
    const matchCategory = !filterCategory || course.category === filterCategory;
    const matchDate = !filterDate || course.date === filterDate.format('YYYY-MM-DD');
    const matchInstructor = !filterInstructor || course.instructor.includes(filterInstructor);
    return matchCategory && matchDate && matchInstructor;
  });

  const handleBookCourse = (course) => {
    const alreadyBooked = myAppointments.some(
      a => a.courseId === course.id && a.status === 'confirmed'
    );
    
    if (alreadyBooked) {
      message.warning('您已预约过该课程');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newAppointment = {
        id: Date.now(),
        courseId: course.id,
        courseName: course.name,
        instructor: course.instructor,
        date: course.date,
        time: course.time,
        location: course.location,
        status: 'confirmed',
        bookedAt: dayjs().format('YYYY-MM-DD HH:mm')
      };
      setMyAppointments([newAppointment, ...myAppointments]);
      setCourses(courses.map(c => 
        c.id === course.id 
          ? { ...c, currentParticipants: c.currentParticipants + 1 }
          : c
      ));
      message.success('预约成功！');
      setLoading(false);
    }, 500);
  };

  const handleCancelAppointment = (appointmentId, courseId) => {
    setLoading(true);
    setTimeout(() => {
      setMyAppointments(myAppointments.map(a => 
        a.id === appointmentId ? { ...a, status: 'cancelled' } : a
      ));
      setCourses(courses.map(c => 
        c.id === courseId 
          ? { ...c, currentParticipants: Math.max(0, c.currentParticipants - 1) }
          : c
      ));
      message.success('已取消预约');
      setLoading(false);
    }, 500);
  };

  const confirmedCount = myAppointments.filter(a => a.status === 'confirmed').length;
  const totalCourses = courses.length;

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>课程预约</h1>
        <p>预约健身课程，开启专业训练</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12}>
          <Card>
            <Statistic
              title="可预约课程"
              value={totalCourses}
              prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12}>
          <Card>
            <Statistic
              title="我的预约"
              value={confirmedCount}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      <Card className="search-box" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8}>
            <Select
              placeholder="课程类型"
              allowClear
              style={{ width: '100%' }}
              onChange={setFilterCategory}
            >
              <Option value="有氧运动">有氧运动</Option>
              <Option value="力量训练">力量训练</Option>
              <Option value="拉伸放松">拉伸放松</Option>
              <Option value="舞蹈">舞蹈</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8}>
            <DatePicker
              placeholder="选择日期"
              style={{ width: '100%' }}
              onChange={setFilterDate}
              allowClear
            />
          </Col>
          <Col xs={24} sm={8}>
            <Input
              placeholder="搜索教练"
              value={filterInstructor}
              onChange={(e) => setFilterInstructor(e.target.value)}
              prefix={<UserOutlined />}
              allowClear
            />
          </Col>
        </Row>
      </Card>

      <Tabs defaultActiveKey="courses" style={{ marginTop: 16 }}>
        <TabPane tab="可预约课程" key="courses">
          {filteredCourses.length === 0 ? (
            <Empty description="暂无符合条件的课程" />
          ) : (
            <Row gutter={[16, 16]}>
              {filteredCourses.map(course => {
                const isBooked = myAppointments.some(
                  a => a.courseId === course.id && a.status === 'confirmed'
                );
                const isFull = course.currentParticipants >= course.maxParticipants;
                
                return (
                  <Col xs={24} lg={12} key={course.id}>
                    <Card className="appointment-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                        <div>
                          <h3 className="course-name" style={{ margin: 0, marginBottom: 8 }}>
                            {course.name}
                          </h3>
                          <Space>
                            <Tag color={getCategoryColor(course.category)}>{course.category}</Tag>
                            <Tag color={getDifficultyColor(course.difficulty)}>{course.difficulty}</Tag>
                          </Space>
                        </div>
                        <Tag color={isFull ? 'red' : 'green'}>
                          {course.currentParticipants}/{course.maxParticipants}人
                        </Tag>
                      </div>

                      <div className="course-info" style={{ marginBottom: 12 }}>
                        <Space wrap>
                          <span><UserOutlined /> {course.instructor}</span>
                          <span><CalendarOutlined /> {course.date}</span>
                          <span><ClockCircleOutlined /> {course.time}</span>
                          <span><FireOutlined /> 消耗{course.calories}kcal</span>
                        </Space>
                      </div>

                      <p style={{ color: '#666', marginBottom: 16 }}>{course.description}</p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ color: '#666' }}>地点: {course.location}</span>
                          <span style={{ marginLeft: 16, color: '#666' }}>时长: {course.duration}分钟</span>
                        </div>
                        <Space>
                          {isBooked ? (
                            <Tag color="success" icon={<CheckCircleOutlined />}>
                              已预约
                            </Tag>
                          ) : isFull ? (
                            <Tag color="red" icon={<CloseCircleOutlined />}>
                              已满员
                            </Tag>
                          ) : (
                            <Button 
                              type="primary" 
                              onClick={() => handleBookCourse(course)}
                              loading={loading}
                            >
                              预约课程
                            </Button>
                          )}
                        </Space>
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
        </TabPane>

        <TabPane tab="我的预约" key="my">
          {myAppointments.length === 0 ? (
            <Empty description="暂无预约记录" />
          ) : (
            <List
              dataSource={myAppointments}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    item.status === 'confirmed' ? (
                      <Popconfirm
                        title="确定要取消预约吗？"
                        onConfirm={() => handleCancelAppointment(item.id, item.courseId)}
                        okText="确定"
                        cancelText="取消"
                      >
                        <Button type="link" danger icon={<DeleteOutlined />}>
                          取消预约
                        </Button>
                      </Popconfirm>
                    ) : null
                  ].filter(Boolean)}
                >
                  <List.Item.Meta
                    avatar={
                      <div style={{
                        width: 50,
                        height: 50,
                        borderRadius: 8,
                        backgroundColor: item.status === 'confirmed' ? '#e6f7ff' : '#f5f5f5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <CalendarOutlined 
                          style={{ 
                            fontSize: 24, 
                            color: item.status === 'confirmed' ? '#1890ff' : '#999' 
                          }} 
                        />
                      </div>
                    }
                    title={
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ 
                          textDecoration: item.status === 'cancelled' ? 'line-through' : 'none',
                          color: item.status === 'cancelled' ? '#999' : '#333'
                        }}>
                          {item.courseName}
                        </span>
                        <Tag color={getStatusColor(item.status)}>
                          {getStatusText(item.status)}
                        </Tag>
                      </div>
                    }
                    description={
                      <div style={{ color: '#666' }}>
                        <Space wrap>
                          <span><UserOutlined /> {item.instructor}</span>
                          <span><CalendarOutlined /> {item.date}</span>
                          <span><ClockCircleOutlined /> {item.time}</span>
                          <span>📍 {item.location}</span>
                        </Space>
                        <div style={{ marginTop: 4, fontSize: 12 }}>
                          预约时间: {item.bookedAt}
                        </div>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </TabPane>
      </Tabs>
    </div>
  );
}

export default CourseAppointment;
