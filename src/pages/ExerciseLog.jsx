import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, DatePicker, Modal, Form, message, Popconfirm, Tag, Card, Row, Col, Statistic } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, FireOutlined, ClockCircleOutlined, TrophyOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import ReactECharts from 'echarts-for-react';

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

const mockData = [
  {
    id: 1,
    date: '2024-01-20',
    exerciseType: '跑步',
    category: '有氧运动',
    duration: 45,
    calories: 450,
    intensity: '中高强度',
    notes: '晨跑，感觉状态不错',
    createTime: '2024-01-20 08:30'
  },
  {
    id: 2,
    date: '2024-01-19',
    exerciseType: '力量训练',
    category: '力量训练',
    duration: 60,
    calories: 350,
    intensity: '高强度',
    notes: '胸部训练，卧推突破PR',
    createTime: '2024-01-19 16:00'
  },
  {
    id: 3,
    date: '2024-01-18',
    exerciseType: '游泳',
    category: '有氧运动',
    duration: 40,
    calories: 400,
    intensity: '中强度',
    notes: '自由泳1000米',
    createTime: '2024-01-18 19:00'
  },
  {
    id: 4,
    date: '2024-01-17',
    exerciseType: '瑜伽',
    category: '拉伸',
    duration: 30,
    calories: 150,
    intensity: '低强度',
    notes: '放松拉伸，缓解肌肉酸痛',
    createTime: '2024-01-17 20:00'
  },
  {
    id: 5,
    date: '2024-01-16',
    exerciseType: 'HIIT',
    category: '有氧运动',
    duration: 25,
    calories: 300,
    intensity: '高强度',
    notes: '高强度间歇训练',
    createTime: '2024-01-16 07:30'
  }
];

function ExerciseLog() {
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [dateRange, setDateRange] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: mockData.length
  });

  const chartOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['运动时长', '消耗卡路里']
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: [
      {
        type: 'value',
        name: '时长(分钟)',
        position: 'left'
      },
      {
        type: 'value',
        name: '卡路里(kcal)',
        position: 'right'
      }
    ],
    series: [
      {
        name: '运动时长',
        type: 'bar',
        data: [45, 60, 40, 30, 25, 90, 45],
        itemStyle: {
          color: '#1890ff',
          borderRadius: [4, 4, 0, 0]
        },
        yAxisIndex: 0
      },
      {
        name: '消耗卡路里',
        type: 'line',
        data: [450, 350, 400, 150, 300, 500, 280],
        smooth: true,
        lineStyle: {
          color: '#ff4d4f',
          width: 3
        },
        itemStyle: {
          color: '#ff4d4f'
        },
        yAxisIndex: 1
      }
    ]
  };

  const handleTableChange = (pag) => {
    setPagination({
      ...pagination,
      current: pag.current,
      pageSize: pag.pageSize
    });
  };

  const handleAdd = () => {
    setEditingItem(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record) => {
    setEditingItem(record);
    form.setFieldsValue({
      ...record,
      date: record.date ? dayjs(record.date) : null
    });
    setModalVisible(true);
  };

  const handleDelete = (id) => {
    setLoading(true);
    setTimeout(() => {
      setData(data.filter(item => item.id !== id));
      message.success('删除成功');
      setLoading(false);
    }, 500);
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      setLoading(true);
      setTimeout(() => {
        if (editingItem) {
          setData(data.map(item => 
            item.id === editingItem.id 
              ? { 
                  ...item, 
                  ...values, 
                  date: values.date ? values.date.format('YYYY-MM-DD') : item.date,
                  createTime: dayjs().format('YYYY-MM-DD HH:mm')
                }
              : item
          ));
          message.success('更新成功');
        } else {
          const newItem = {
            ...values,
            id: Date.now(),
            date: values.date ? values.date.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
            createTime: dayjs().format('YYYY-MM-DD HH:mm')
          };
          setData([newItem, ...data]);
          message.success('添加成功');
        }
        setModalVisible(false);
        setLoading(false);
      }, 500);
    });
  };

  const filteredData = data.filter(item => {
    const matchSearch = item.exerciseType.toLowerCase().includes(searchText.toLowerCase()) ||
                       item.notes.toLowerCase().includes(searchText.toLowerCase());
    const matchCategory = !categoryFilter || item.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const totalCalories = data.reduce((sum, item) => sum + item.calories, 0);
  const totalDuration = data.reduce((sum, item) => sum + item.duration, 0);
  const totalSessions = data.length;

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix()
    },
    {
      title: '运动类型',
      dataIndex: 'exerciseType',
      key: 'exerciseType',
      width: 120
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      width: 120,
      filters: [
        { text: '有氧运动', value: '有氧运动' },
        { text: '力量训练', value: '力量训练' },
        { text: '拉伸', value: '拉伸' }
      ],
      onFilter: (value, record) => record.category === value,
      render: (category) => {
        const colors = {
          '有氧运动': 'blue',
          '力量训练': 'red',
          '拉伸': 'green'
        };
        return <Tag color={colors[category] || 'default'}>{category}</Tag>;
      }
    },
    {
      title: '时长(分钟)',
      dataIndex: 'duration',
      key: 'duration',
      width: 120,
      sorter: (a, b) => a.duration - b.duration
    },
    {
      title: '消耗卡路里',
      dataIndex: 'calories',
      key: 'calories',
      width: 120,
      sorter: (a, b) => a.calories - b.calories,
      render: (calories) => (
        <span style={{ color: '#ff4d4f', fontWeight: 600 }}>{calories} kcal</span>
      )
    },
    {
      title: '强度',
      dataIndex: 'intensity',
      key: 'intensity',
      width: 100,
      render: (intensity) => {
        const colors = {
          '低强度': 'green',
          '中强度': 'blue',
          '中高强度': 'orange',
          '高强度': 'red'
        };
        return <Tag color={colors[intensity] || 'default'}>{intensity}</Tag>;
      }
    },
    {
      title: '备注',
      dataIndex: 'notes',
      key: 'notes',
      width: 200,
      ellipsis: true
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这条运动日志吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>运动日志</h1>
        <p>记录您的每一次运动，追踪健身进度</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="总运动次数"
              value={totalSessions}
              prefix={<TrophyOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="总运动时长"
              value={totalDuration}
              suffix="分钟"
              prefix={<ClockCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="总消耗卡路里"
              value={totalCalories}
              suffix="kcal"
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="本周运动趋势" className="chart-container" style={{ marginTop: 16 }}>
        <ReactECharts option={chartOption} style={{ height: 300 }} />
      </Card>

      <Card className="search-box" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8} md={6}>
            <Search
              placeholder="搜索运动类型或备注"
              prefix={<SearchOutlined />}
              allowClear
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={8} md={5}>
            <Select
              placeholder="运动分类"
              allowClear
              style={{ width: '100%' }}
              onChange={setCategoryFilter}
            >
              <Option value="有氧运动">有氧运动</Option>
              <Option value="力量训练">力量训练</Option>
              <Option value="拉伸">拉伸</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={5}>
            <RangePicker
              style={{ width: '100%' }}
              onChange={(dates) => setDateRange(dates)}
            />
          </Col>
          <Col xs={24} md={8} style={{ textAlign: 'right' }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              新增日志
            </Button>
          </Col>
        </Row>
      </Card>

      <div className="table-container">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          loading={loading}
          onChange={handleTableChange}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`
          }}
          scroll={{ x: 1200 }}
        />
      </div>

      <Modal
        title={editingItem ? '编辑运动日志' : '新增运动日志'}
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
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="date"
                label="运动日期"
                rules={[{ required: true, message: '请选择运动日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="exerciseType"
                label="运动类型"
                rules={[{ required: true, message: '请输入运动类型' }]}
              >
                <Input placeholder="例如：跑步、游泳、力量训练" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="category"
                label="运动分类"
                rules={[{ required: true, message: '请选择运动分类' }]}
              >
                <Select placeholder="请选择运动分类">
                  <Option value="有氧运动">有氧运动</Option>
                  <Option value="力量训练">力量训练</Option>
                  <Option value="拉伸">拉伸</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="intensity"
                label="运动强度"
                rules={[{ required: true, message: '请选择运动强度' }]}
              >
                <Select placeholder="请选择运动强度">
                  <Option value="低强度">低强度</Option>
                  <Option value="中强度">中强度</Option>
                  <Option value="中高强度">中高强度</Option>
                  <Option value="高强度">高强度</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="duration"
                label="运动时长(分钟)"
                rules={[{ required: true, message: '请输入运动时长' }]}
              >
                <Input type="number" placeholder="请输入运动时长" min={1} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="calories"
                label="消耗卡路里(kcal)"
                rules={[{ required: true, message: '请输入消耗卡路里' }]}
              >
                <Input type="number" placeholder="请输入消耗卡路里" min={0} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="notes"
            label="备注"
          >
            <Input.TextArea rows={3} placeholder="请输入运动感受或备注" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default ExerciseLog;
