import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, DatePicker, Modal, Form, message, Popconfirm, Tag, Card, Row, Col, Statistic, List } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CoffeeOutlined, FireOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import ReactECharts from 'echarts-for-react';

const { Search } = Input;
const { Option } = Select;

const mockData = [
  {
    id: 1,
    date: '2024-01-20',
    mealType: '早餐',
    foodName: '燕麦粥 + 鸡蛋 + 牛奶',
    calories: 450,
    protein: 25,
    carbs: 50,
    fat: 15,
    notes: '营养均衡的早餐'
  },
  {
    id: 2,
    date: '2024-01-20',
    mealType: '午餐',
    foodName: '鸡胸肉沙拉 + 糙米饭',
    calories: 550,
    protein: 40,
    carbs: 45,
    fat: 12,
    notes: '高蛋白低脂'
  },
  {
    id: 3,
    date: '2024-01-20',
    mealType: '晚餐',
    foodName: '清蒸鱼 + 蔬菜 + 红薯',
    calories: 400,
    protein: 30,
    carbs: 35,
    fat: 10,
    notes: '清淡晚餐'
  },
  {
    id: 4,
    date: '2024-01-19',
    mealType: '早餐',
    foodName: '全麦面包 + 牛油果 + 咖啡',
    calories: 380,
    protein: 15,
    carbs: 40,
    fat: 20,
    notes: '健康脂肪'
  },
  {
    id: 5,
    date: '2024-01-19',
    mealType: '午餐',
    foodName: '牛肉盖饭',
    calories: 650,
    protein: 35,
    carbs: 60,
    fat: 25,
    notes: '碳水充足'
  }
];

function DietLog() {
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [mealTypeFilter, setMealTypeFilter] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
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
      data: ['蛋白质', '碳水化合物', '脂肪']
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value',
      name: '克(g)'
    },
    series: [
      {
        name: '蛋白质',
        type: 'bar',
        data: [80, 95, 85, 100, 90, 110, 85],
        itemStyle: {
          color: '#52c41a',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '碳水化合物',
        type: 'bar',
        data: [180, 200, 170, 190, 185, 210, 175],
        itemStyle: {
          color: '#1890ff',
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '脂肪',
        type: 'bar',
        data: [50, 55, 48, 52, 47, 60, 45],
        itemStyle: {
          color: '#faad14',
          borderRadius: [4, 4, 0, 0]
        }
      }
    ]
  };

  const todayCalories = data
    .filter(item => item.date === dayjs().format('YYYY-MM-DD'))
    .reduce((sum, item) => sum + item.calories, 0);

  const todayProtein = data
    .filter(item => item.date === dayjs().format('YYYY-MM-DD'))
    .reduce((sum, item) => sum + item.protein, 0);

  const todayMeals = data.filter(item => item.date === dayjs().format('YYYY-MM-DD'));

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
                  date: values.date ? values.date.format('YYYY-MM-DD') : item.date
                }
              : item
          ));
          message.success('更新成功');
        } else {
          const newItem = {
            ...values,
            id: Date.now(),
            date: values.date ? values.date.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD')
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
    const matchSearch = item.foodName.toLowerCase().includes(searchText.toLowerCase()) ||
                       item.notes.toLowerCase().includes(searchText.toLowerCase());
    const matchMealType = !mealTypeFilter || item.mealType === mealTypeFilter;
    const matchDate = !selectedDate || item.date === selectedDate.format('YYYY-MM-DD');
    return matchSearch && matchMealType && matchDate;
  });

  const getMealTypeColor = (mealType) => {
    const colors = {
      '早餐': 'green',
      '午餐': 'blue',
      '晚餐': 'orange',
      '加餐': 'purple'
    };
    return colors[mealType] || 'default';
  };

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix()
    },
    {
      title: '餐次',
      dataIndex: 'mealType',
      key: 'mealType',
      width: 80,
      filters: [
        { text: '早餐', value: '早餐' },
        { text: '午餐', value: '午餐' },
        { text: '晚餐', value: '晚餐' },
        { text: '加餐', value: '加餐' }
      ],
      onFilter: (value, record) => record.mealType === value,
      render: (mealType) => (
        <Tag color={getMealTypeColor(mealType)}>{mealType}</Tag>
      )
    },
    {
      title: '食物名称',
      dataIndex: 'foodName',
      key: 'foodName',
      width: 200
    },
    {
      title: '热量(kcal)',
      dataIndex: 'calories',
      key: 'calories',
      width: 100,
      sorter: (a, b) => a.calories - b.calories,
      render: (calories) => (
        <span style={{ color: '#ff4d4f', fontWeight: 600 }}>{calories}</span>
      )
    },
    {
      title: '蛋白质(g)',
      dataIndex: 'protein',
      key: 'protein',
      width: 100,
      render: (protein) => <span style={{ color: '#52c41a' }}>{protein}</span>
    },
    {
      title: '碳水(g)',
      dataIndex: 'carbs',
      key: 'carbs',
      width: 80,
      render: (carbs) => <span style={{ color: '#1890ff' }}>{carbs}</span>
    },
    {
      title: '脂肪(g)',
      dataIndex: 'fat',
      key: 'fat',
      width: 80,
      render: (fat) => <span style={{ color: '#faad14' }}>{fat}</span>
    },
    {
      title: '备注',
      dataIndex: 'notes',
      key: 'notes',
      width: 150,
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
            title="确定要删除这条饮食记录吗？"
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
        <h1>饮食日志</h1>
        <p>记录您的每日饮食，保持健康的饮食习惯</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12}>
          <Card title="今日摄入统计">
            <Row gutter={16}>
              <Col span={12}>
                <Statistic
                  title="总热量"
                  value={todayCalories}
                  suffix="kcal"
                  prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
                  valueStyle={{ color: '#ff4d4f' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="蛋白质"
                  value={todayProtein}
                  suffix="g"
                  prefix={<CoffeeOutlined style={{ color: '#52c41a' }} />}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24} sm={12}>
          <Card title="今日餐食记录">
            <List
              dataSource={todayMeals}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Tag color={getMealTypeColor(item.mealType)}>{item.mealType}</Tag>}
                    title={item.foodName}
                    description={`${item.calories} kcal | 蛋白质: ${item.protein}g`}
                  />
                </List.Item>
              )}
              locale={{ emptyText: '今日暂无记录' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="本周营养摄入趋势" className="chart-container" style={{ marginTop: 16 }}>
        <ReactECharts option={chartOption} style={{ height: 300 }} />
      </Card>

      <Card className="search-box" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8} md={6}>
            <Search
              placeholder="搜索食物名称或备注"
              prefix={<SearchOutlined />}
              allowClear
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={8} md={5}>
            <Select
              placeholder="餐次类型"
              allowClear
              style={{ width: '100%' }}
              onChange={setMealTypeFilter}
            >
              <Option value="早餐">早餐</Option>
              <Option value="午餐">午餐</Option>
              <Option value="晚餐">晚餐</Option>
              <Option value="加餐">加餐</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={5}>
            <DatePicker
              placeholder="选择日期"
              style={{ width: '100%' }}
              onChange={(date) => setSelectedDate(date)}
              allowClear
            />
          </Col>
          <Col xs={24} md={8} style={{ textAlign: 'right' }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              新增记录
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
        title={editingItem ? '编辑饮食记录' : '新增饮食记录'}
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
                label="日期"
                rules={[{ required: true, message: '请选择日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="mealType"
                label="餐次"
                rules={[{ required: true, message: '请选择餐次' }]}
              >
                <Select placeholder="请选择餐次">
                  <Option value="早餐">早餐</Option>
                  <Option value="午餐">午餐</Option>
                  <Option value="晚餐">晚餐</Option>
                  <Option value="加餐">加餐</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="foodName"
            label="食物名称"
            rules={[{ required: true, message: '请输入食物名称' }]}
          >
            <Input placeholder="例如：燕麦粥 + 鸡蛋 + 牛奶" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={6}>
              <Form.Item
                name="calories"
                label="热量(kcal)"
                rules={[{ required: true, message: '请输入热量' }]}
              >
                <Input type="number" placeholder="热量" min={0} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="protein"
                label="蛋白质(g)"
                rules={[{ required: true, message: '请输入蛋白质' }]}
              >
                <Input type="number" placeholder="蛋白质" min={0} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="carbs"
                label="碳水(g)"
                rules={[{ required: true, message: '请输入碳水' }]}
              >
                <Input type="number" placeholder="碳水" min={0} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="fat"
                label="脂肪(g)"
                rules={[{ required: true, message: '请输入脂肪' }]}
              >
                <Input type="number" placeholder="脂肪" min={0} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="notes"
            label="备注"
          >
            <Input.TextArea rows={2} placeholder="备注信息" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default DietLog;
