import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, DatePicker, Modal, Form, message, Popconfirm, Tag, Card, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, FilterOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Search } = Input;
const { Option } = Select;

const mockData = [
  {
    id: 1,
    name: '胸部训练计划',
    type: '力量训练',
    description: '包含卧推、飞鸟、夹胸等动作，全面锻炼胸部肌群',
    difficulty: '中级',
    duration: 60,
    status: 'active',
    createTime: '2024-01-15'
  },
  {
    id: 2,
    name: '背部训练计划',
    type: '力量训练',
    description: '引体向上、划船、硬拉等动作，打造完美背部',
    difficulty: '高级',
    duration: 75,
    status: 'active',
    createTime: '2024-01-12'
  },
  {
    id: 3,
    name: '腿部训练计划',
    type: '力量训练',
    description: '深蹲、腿举、腿弯举等动作，强化下肢力量',
    difficulty: '中级',
    duration: 60,
    status: 'inactive',
    createTime: '2024-01-10'
  },
  {
    id: 4,
    name: '有氧减脂计划',
    type: '有氧运动',
    description: '跑步、骑车、椭圆机等有氧运动，高效燃脂',
    difficulty: '初级',
    duration: 45,
    status: 'active',
    createTime: '2024-01-08'
  },
  {
    id: 5,
    name: 'HIIT高强度间歇',
    type: '有氧运动',
    description: '高强度间歇训练，短时间内高效燃脂',
    difficulty: '高级',
    duration: 30,
    status: 'active',
    createTime: '2024-01-05'
  }
];

function TrainingPlan() {
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: mockData.length
  });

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
      createTime: record.createTime ? dayjs(record.createTime) : null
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
              ? { ...item, ...values, createTime: values.createTime ? values.createTime.format('YYYY-MM-DD') : item.createTime }
              : item
          ));
          message.success('更新成功');
        } else {
          const newItem = {
            ...values,
            id: Date.now(),
            createTime: values.createTime ? values.createTime.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD')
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
    const matchSearch = item.name.toLowerCase().includes(searchText.toLowerCase()) ||
                       item.description.toLowerCase().includes(searchText.toLowerCase());
    const matchType = !typeFilter || item.type === typeFilter;
    const matchStatus = !statusFilter || item.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const columns = [
    {
      title: '计划名称',
      dataIndex: 'name',
      key: 'name',
      width: 180
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      filters: [
        { text: '力量训练', value: '力量训练' },
        { text: '有氧运动', value: '有氧运动' }
      ],
      onFilter: (value, record) => record.type === value
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      width: 100,
      render: (difficulty) => {
        let color = 'green';
        if (difficulty === '中级') color = 'gold';
        if (difficulty === '高级') color = 'red';
        return <Tag color={color}>{difficulty}</Tag>;
      }
    },
    {
      title: '时长(分钟)',
      dataIndex: 'duration',
      key: 'duration',
      width: 120
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {status === 'active' ? '启用' : '停用'}
        </Tag>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 120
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
            title="确定要删除这个训练计划吗？"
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
        <h1>训练计划</h1>
        <p>管理您的健身训练计划，制定科学的锻炼方案</p>
      </div>

      <Card className="search-box">
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8} md={6}>
            <Search
              placeholder="搜索计划名称或描述"
              prefix={<SearchOutlined />}
              allowClear
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={8} md={5}>
            <Select
              placeholder="训练类型"
              allowClear
              style={{ width: '100%' }}
              onChange={setTypeFilter}
            >
              <Option value="力量训练">力量训练</Option>
              <Option value="有氧运动">有氧运动</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={5}>
            <Select
              placeholder="状态"
              allowClear
              style={{ width: '100%' }}
              onChange={setStatusFilter}
            >
              <Option value="active">启用</Option>
              <Option value="inactive">停用</Option>
            </Select>
          </Col>
          <Col xs={24} md={8} style={{ textAlign: 'right' }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              新增计划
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
          scroll={{ x: 1000 }}
        />
      </div>

      <Modal
        title={editingItem ? '编辑训练计划' : '新增训练计划'}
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
            label="计划名称"
            rules={[{ required: true, message: '请输入计划名称' }]}
          >
            <Input placeholder="请输入计划名称" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="训练类型"
                rules={[{ required: true, message: '请选择训练类型' }]}
              >
                <Select placeholder="请选择训练类型">
                  <Option value="力量训练">力量训练</Option>
                  <Option value="有氧运动">有氧运动</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="difficulty"
                label="难度等级"
                rules={[{ required: true, message: '请选择难度等级' }]}
              >
                <Select placeholder="请选择难度等级">
                  <Option value="初级">初级</Option>
                  <Option value="中级">中级</Option>
                  <Option value="高级">高级</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="duration"
                label="训练时长(分钟)"
                rules={[{ required: true, message: '请输入训练时长' }]}
              >
                <Input type="number" placeholder="请输入训练时长" min={1} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="状态"
                rules={[{ required: true, message: '请选择状态' }]}
              >
                <Select placeholder="请选择状态">
                  <Option value="active">启用</Option>
                  <Option value="inactive">停用</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="计划描述"
            rules={[{ required: true, message: '请输入计划描述' }]}
          >
            <Input.TextArea rows={3} placeholder="请输入计划描述" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default TrainingPlan;
