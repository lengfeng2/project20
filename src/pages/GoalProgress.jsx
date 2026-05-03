import React, { useState } from 'react';
import { Card, Row, Col, Progress, Button, Tag, Modal, Form, Input, InputNumber, Select, DatePicker, message, List, Statistic, Divider, Space } from 'antd';
import { PlusOutlined, FlagOutlined, FireOutlined, TrophyOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import ReactECharts from 'echarts-for-react';

const { Option } = Select;

const mockGoals = [
  {
    id: 1,
    name: '减重目标',
    type: 'weight',
    description: '3个月内减重5公斤',
    targetValue: 5,
    currentValue: 3.5,
    unit: 'kg',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    status: 'in_progress',
    priority: 'high'
  },
  {
    id: 2,
    name: '运动时长目标',
    type: 'duration',
    description: '每周运动时长达到300分钟',
    targetValue: 300,
    currentValue: 240,
    unit: '分钟/周',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    status: 'in_progress',
    priority: 'medium'
  },
  {
    id: 3,
    name: '体脂率目标',
    type: 'bodyFat',
    description: '体脂率降到15%以下',
    targetValue: 15,
    currentValue: 18.5,
    unit: '%',
    startDate: '2024-01-01',
    endDate: '2024-06-30',
    status: 'in_progress',
    priority: 'high'
  },
  {
    id: 4,
    name: '连续打卡目标',
    type: 'streak',
    description: '连续打卡30天',
    targetValue: 30,
    currentValue: 15,
    unit: '天',
    startDate: '2024-01-05',
    endDate: '2024-02-04',
    status: 'in_progress',
    priority: 'medium'
  },
  {
    id: 5,
    name: '肌肉增长目标',
    type: 'muscle',
    description: '半年内增长2公斤肌肉',
    targetValue: 2,
    currentValue: 0.8,
    unit: 'kg',
    startDate: '2024-01-01',
    endDate: '2024-06-30',
    status: 'in_progress',
    priority: 'medium'
  }
];

function GoalProgress() {
  const [goals, setGoals] = useState(mockGoals);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const progressChartOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['目标值', '当前值']
    },
    xAxis: {
      type: 'category',
      data: goals.map(g => g.name)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '目标值',
        type: 'bar',
        data: goals.map(g => g.targetValue),
        itemStyle: {
          color: '#d9d9d9',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '当前值',
        type: 'bar',
        data: goals.map(g => g.currentValue),
        itemStyle: {
          color: '#1890ff',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'high': 'red',
      'medium': 'orange',
      'low': 'green'
    };
    return colors[priority] || 'default';
  };

  const getPriorityText = (priority) => {
    const texts = {
      'high': '高优先级',
      'medium': '中优先级',
      'low': '低优先级'
    };
    return texts[priority] || priority;
  };

  const getStatusColor = (status) => {
    const colors = {
      'completed': 'success',
      'in_progress': 'processing',
      'failed': 'error'
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status) => {
    const texts = {
      'completed': '已完成',
      'in_progress': '进行中',
      'failed': '未达成'
    };
    return texts[status] || status;
  };

  const calculateProgress = (current, target) => {
    const progress = (current / target) * 100;
    return Math.min(100, Math.max(0, progress));
  };

  const handleAdd = () => {
    setEditingGoal(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    form.setFieldsValue({
      ...goal,
      startDate: goal.startDate ? dayjs(goal.startDate) : null,
      endDate: goal.endDate ? dayjs(goal.endDate) : null
    });
    setModalVisible(true);
  };

  const handleDelete = (id) => {
    setGoals(goals.filter(g => g.id !== id));
    message.success('目标已删除');
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      setLoading(true);
      setTimeout(() => {
        if (editingGoal) {
          setGoals(goals.map(g => 
            g.id === editingGoal.id 
              ? {
                  ...g,
                  ...values,
                  startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : g.startDate,
                  endDate: values.endDate ? values.endDate.format('YYYY-MM-DD') : g.endDate
                }
              : g
          ));
          message.success('目标已更新');
        } else {
          const newGoal = {
            ...values,
            id: Date.now(),
            status: 'in_progress',
            currentValue: 0,
            startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
            endDate: values.endDate ? values.endDate.format('YYYY-MM-DD') : dayjs().add(30, 'day').format('YYYY-MM-DD')
          };
          setGoals([newGoal, ...goals]);
          message.success('目标已添加');
        }
        setModalVisible(false);
        setLoading(false);
      }, 500);
    });
  };

  const completedGoals = goals.filter(g => g.status === 'completed').length;
  const totalGoals = goals.length;
  const overallProgress = Math.round((completedGoals / totalGoals) * 100);

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>目标进度</h1>
        <p>设定健身目标，追踪完成进度</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="总目标数"
              value={totalGoals}
              prefix={<FlagOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="已完成"
              value={completedGoals}
              suffix={`/ ${totalGoals}`}
              prefix={<TrophyOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="完成率"
              value={overallProgress}
              suffix="%"
              prefix={<FireOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="目标完成情况对比" className="chart-container" style={{ marginTop: 16 }}>
        <ReactECharts option={progressChartOption} style={{ height: 300 }} />
      </Card>

      <div style={{ marginTop: 16, marginBottom: 16, textAlign: 'right' }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          新增目标
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        {goals.map(goal => {
          const progress = calculateProgress(goal.currentValue, goal.targetValue);
          const daysRemaining = dayjs(goal.endDate).diff(dayjs(), 'day');
          
          return (
            <Col xs={24} lg={12} key={goal.id}>
              <Card 
                className="stat-card"
                actions={[
                  <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(goal)}>编辑</Button>,
                  <Button type="link" danger icon={<DeleteOutlined />} onClick={() => handleDelete(goal.id)}>删除</Button>
                ]}
              >
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <h3 style={{ margin: 0, fontSize: 18 }}>{goal.name}</h3>
                    <Space>
                      <Tag color={getPriorityColor(goal.priority)}>
                        {getPriorityText(goal.priority)}
                      </Tag>
                      <Tag color={getStatusColor(goal.status)}>
                        {getStatusText(goal.status)}
                      </Tag>
                    </Space>
                  </div>
                  <p style={{ color: '#666', margin: 0, marginBottom: 16 }}>{goal.description}</p>
                  
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ color: '#666' }}>
                        进度: {goal.currentValue} / {goal.targetValue} {goal.unit}
                      </span>
                      <span style={{ color: '#1890ff', fontWeight: 600 }}>
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <Progress
                      percent={progress}
                      status={progress >= 100 ? 'success' : 'active'}
                      strokeColor={progress >= 100 ? '#52c41a' : '#1890ff'}
                      strokeWidth={12}
                    />
                  </div>

                  <Divider style={{ margin: '12px 0' }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: 12 }}>
                    <Space>
                      <ClockCircleOutlined />
                      <span>开始: {goal.startDate}</span>
                    </Space>
                    <Space>
                      <FlagOutlined />
                      <span>截止: {goal.endDate} {daysRemaining > 0 ? `(剩余${daysRemaining}天)` : daysRemaining === 0 ? '(今天截止)' : '(已过期)'}</span>
                    </Space>
                  </div>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Modal
        title={editingGoal ? '编辑目标' : '新增目标'}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
        width={600}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          className="form-modal"
        >
          <Form.Item
            name="name"
            label="目标名称"
            rules={[{ required: true, message: '请输入目标名称' }]}
          >
            <Input placeholder="例如：减重目标" />
          </Form.Item>

          <Form.Item
            name="type"
            label="目标类型"
            rules={[{ required: true, message: '请选择目标类型' }]}
          >
            <Select placeholder="请选择目标类型">
              <Option value="weight">体重目标</Option>
              <Option value="bodyFat">体脂率目标</Option>
              <Option value="muscle">肌肉增长目标</Option>
              <Option value="duration">运动时长目标</Option>
              <Option value="streak">连续打卡目标</Option>
              <Option value="other">其他目标</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="description"
            label="目标描述"
            rules={[{ required: true, message: '请输入目标描述' }]}
          >
            <Input.TextArea rows={2} placeholder="详细描述您的目标" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="targetValue"
                label="目标值"
                rules={[{ required: true, message: '请输入目标值' }]}
              >
                <InputNumber style={{ width: '100%' }} min={0} placeholder="目标值" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="currentValue"
                label="当前值"
                rules={[{ required: true, message: '请输入当前值' }]}
              >
                <InputNumber style={{ width: '100%' }} min={0} placeholder="当前值" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="unit"
                label="单位"
                rules={[{ required: true, message: '请输入单位' }]}
              >
                <Input placeholder="例如：kg, %, 分钟" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="startDate"
                label="开始日期"
                rules={[{ required: true, message: '请选择开始日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="endDate"
                label="截止日期"
                rules={[{ required: true, message: '请选择截止日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="priority"
            label="优先级"
            rules={[{ required: true, message: '请选择优先级' }]}
          >
            <Select placeholder="请选择优先级">
              <Option value="high">高优先级</Option>
              <Option value="medium">中优先级</Option>
              <Option value="low">低优先级</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default GoalProgress;
