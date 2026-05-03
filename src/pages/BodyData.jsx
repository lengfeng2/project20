import React, { useState } from 'react';
import { Table, Button, Space, Input, Select, DatePicker, Modal, Form, message, Popconfirm, Tag, Card, Row, Col, Statistic, Descriptions, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, HeartOutlined, FireOutlined, UserOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import ReactECharts from 'echarts-for-react';

const { Search } = Input;
const { Option } = Select;

const mockData = [
  {
    id: 1,
    date: '2024-01-20',
    weight: 71.0,
    height: 175,
    bmi: 23.2,
    bodyFat: 18.5,
    muscleMass: 32.5,
    waist: 82,
    hip: 95,
    chest: 100,
    notes: '晨测'
  },
  {
    id: 2,
    date: '2024-01-13',
    weight: 71.5,
    height: 175,
    bmi: 23.4,
    bodyFat: 19.0,
    muscleMass: 32.3,
    waist: 83,
    hip: 95,
    chest: 100,
    notes: '每周记录'
  },
  {
    id: 3,
    date: '2024-01-06',
    weight: 72.0,
    height: 175,
    bmi: 23.5,
    bodyFat: 19.5,
    muscleMass: 32.0,
    waist: 84,
    hip: 96,
    chest: 100,
    notes: '每周记录'
  },
  {
    id: 4,
    date: '2024-01-01',
    weight: 72.5,
    height: 175,
    bmi: 23.7,
    bodyFat: 20.0,
    muscleMass: 31.8,
    waist: 85,
    hip: 96,
    chest: 101,
    notes: '年初记录'
  }
];

function BodyData() {
  const [data, setData] = useState(mockData);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: mockData.length
  });

  const latestData = data[0];
  const previousData = data[1];

  const weightChartOption = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: data.map(item => item.date).reverse()
    },
    yAxis: {
      type: 'value',
      name: '体重(kg)'
    },
    series: [
      {
        name: '体重',
        data: data.map(item => item.weight).reverse(),
        type: 'line',
        smooth: true,
        areaStyle: {
          opacity: 0.3
        },
        lineStyle: {
          color: '#1890ff',
          width: 3
        },
        itemStyle: {
          color: '#1890ff'
        },
        markPoint: {
          data: [
            { type: 'max', name: '最大值' },
            { type: 'min', name: '最小值' }
          ]
        }
      }
    ]
  };

  const bodyCompositionOption = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: 0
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
          formatter: '{b}: {c}%'
        },
        data: [
          { value: latestData.bodyFat, name: '体脂', itemStyle: { color: '#ff4d4f' } },
          { value: latestData.muscleMass / latestData.weight * 100, name: '肌肉', itemStyle: { color: '#52c41a' } },
          { value: 100 - latestData.bodyFat - (latestData.muscleMass / latestData.weight * 100), name: '其他', itemStyle: { color: '#d9d9d9' } }
        ]
      }
    ]
  };

  const calculateChange = (current, previous) => {
    if (!previous) return { value: 0, trend: 'none' };
    const change = previous - current;
    return {
      value: Math.abs(change).toFixed(1),
      trend: change > 0 ? 'down' : change < 0 ? 'up' : 'none'
    };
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
      const bmi = values.weight / Math.pow(values.height / 100, 2);
      values.bmi = parseFloat(bmi.toFixed(1));
      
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
    return !searchText || item.notes.toLowerCase().includes(searchText.toLowerCase());
  });

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { category: '偏瘦', color: 'blue' };
    if (bmi < 24) return { category: '正常', color: 'green' };
    if (bmi < 28) return { category: '偏胖', color: 'orange' };
    return { category: '肥胖', color: 'red' };
  };

  const bmiInfo = getBMICategory(latestData.bmi);

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix()
    },
    {
      title: '体重(kg)',
      dataIndex: 'weight',
      key: 'weight',
      width: 100,
      sorter: (a, b) => a.weight - b.weight
    },
    {
      title: '身高(cm)',
      dataIndex: 'height',
      key: 'height',
      width: 100
    },
    {
      title: 'BMI',
      dataIndex: 'bmi',
      key: 'bmi',
      width: 100,
      render: (bmi) => {
        const info = getBMICategory(bmi);
        return (
          <Space>
            <span style={{ fontWeight: 600 }}>{bmi}</span>
            <Tag color={info.color}>{info.category}</Tag>
          </Space>
        );
      }
    },
    {
      title: '体脂率(%)',
      dataIndex: 'bodyFat',
      key: 'bodyFat',
      width: 100
    },
    {
      title: '肌肉量(kg)',
      dataIndex: 'muscleMass',
      key: 'muscleMass',
      width: 100
    },
    {
      title: '腰围(cm)',
      dataIndex: 'waist',
      key: 'waist',
      width: 100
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
            title="确定要删除这条身体数据吗？"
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

  const weightChange = calculateChange(latestData.weight, previousData?.weight);
  const bodyFatChange = calculateChange(latestData.bodyFat, previousData?.bodyFat);

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>身体数据</h1>
        <p>追踪您的身体变化，了解健身效果</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="最新身体数据" className="stat-card">
            <Descriptions column={2} bordered>
              <Descriptions.Item label="体重">
                <Space>
                  <span style={{ fontSize: 24, fontWeight: 600 }}>{latestData.weight}</span>
                  <span>kg</span>
                  {weightChange.trend !== 'none' && (
                    <Tag color={weightChange.trend === 'down' ? 'green' : 'red'}>
                      {weightChange.trend === 'down' ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
                      {weightChange.value}kg
                    </Tag>
                  )}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="身高">
                <span style={{ fontSize: 18, fontWeight: 600 }}>{latestData.height}</span> cm
              </Descriptions.Item>
              <Descriptions.Item label="BMI">
                <Space>
                  <span style={{ fontSize: 18, fontWeight: 600 }}>{latestData.bmi}</span>
                  <Tag color={bmiInfo.color}>{bmiInfo.category}</Tag>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="体脂率">
                <Space>
                  <span style={{ fontSize: 18, fontWeight: 600 }}>{latestData.bodyFat}</span>%
                  {bodyFatChange.trend !== 'none' && (
                    <Tag color={bodyFatChange.trend === 'down' ? 'green' : 'red'}>
                      {bodyFatChange.trend === 'down' ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
                      {bodyFatChange.value}%
                    </Tag>
                  )}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="肌肉量">
                <span style={{ fontSize: 18, fontWeight: 600 }}>{latestData.muscleMass}</span> kg
              </Descriptions.Item>
              <Descriptions.Item label="腰围">
                <span style={{ fontSize: 18, fontWeight: 600 }}>{latestData.waist}</span> cm
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="身体成分分析" className="stat-card">
            <ReactECharts option={bodyCompositionOption} style={{ height: 250 }} />
          </Card>
        </Col>
      </Row>

      <Card title="体重变化趋势" className="chart-container" style={{ marginTop: 16 }}>
        <ReactECharts option={weightChartOption} style={{ height: 300 }} />
      </Card>

      <Card className="search-box" style={{ marginTop: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={16}>
            <Search
              placeholder="搜索备注"
              prefix={<SearchOutlined />}
              allowClear
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={8} style={{ textAlign: 'right' }}>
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
          scroll={{ x: 1000 }}
        />
      </div>

      <Modal
        title={editingItem ? '编辑身体数据' : '新增身体数据'}
        open={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
        width={700}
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
                label="测量日期"
                rules={[{ required: true, message: '请选择测量日期' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="height"
                label="身高(cm)"
                rules={[{ required: true, message: '请输入身高' }]}
              >
                <Input type="number" placeholder="请输入身高" min={50} max={250} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="weight"
                label="体重(kg)"
                rules={[{ required: true, message: '请输入体重' }]}
              >
                <Input type="number" placeholder="体重" min={20} max={300} step={0.1} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="bodyFat"
                label="体脂率(%)"
                rules={[{ required: true, message: '请输入体脂率' }]}
              >
                <Input type="number" placeholder="体脂率" min={0} max={100} step={0.1} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="muscleMass"
                label="肌肉量(kg)"
                rules={[{ required: true, message: '请输入肌肉量' }]}
              >
                <Input type="number" placeholder="肌肉量" min={0} max={200} step={0.1} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="waist"
                label="腰围(cm)"
              >
                <Input type="number" placeholder="腰围" min={30} max={200} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="hip"
                label="臀围(cm)"
              >
                <Input type="number" placeholder="臀围" min={50} max={200} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="chest"
                label="胸围(cm)"
              >
                <Input type="number" placeholder="胸围" min={50} max={200} />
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

export default BodyData;
