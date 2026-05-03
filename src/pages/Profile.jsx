import React, { useState } from 'react';
import { Card, Row, Col, Avatar, Descriptions, Tag, Button, Space, Modal, Form, Input, InputNumber, Select, DatePicker, Upload, message, Statistic, Divider, List } from 'antd';
import { UserOutlined, EditOutlined, CameraOutlined, TrophyOutlined, FireOutlined, CalendarOutlined, StarOutlined, HeartOutlined, FlagOutlined, ThunderboltOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Option } = Select;
const { TextArea } = Input;

const mockProfile = {
  id: 1,
  username: '张三',
  nickname: '健身达人',
  email: 'zhangsan@example.com',
  phone: '138****8888',
  avatar: '',
  gender: 'male',
  birthday: '1990-01-15',
  height: 175,
  weight: 71.0,
  targetWeight: 68.0,
  joinDate: '2023-06-15',
  level: '高级会员',
  bio: '热爱健身，坚持运动，追求健康生活方式。',
  fitnessGoal: '增肌减脂',
  activityLevel: '每周5-6次',
  totalWorkouts: 156,
  totalCalories: 45680,
  totalDuration: 12450,
  streakDays: 15,
  badges: 8
};

function Profile() {
  const [profile, setProfile] = useState(mockProfile);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    form.setFieldsValue({
      ...profile,
      birthday: profile.birthday ? dayjs(profile.birthday) : null
    });
    setEditModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      setLoading(true);
      setTimeout(() => {
        setProfile({
          ...profile,
          ...values,
          birthday: values.birthday ? values.birthday.format('YYYY-MM-DD') : profile.birthday
        });
        message.success('个人信息更新成功');
        setEditModalVisible(false);
        setLoading(false);
      }, 500);
    });
  };

  const uploadProps = {
    name: 'avatar',
    showUploadList: false,
    beforeUpload: (file) => {
      const isImage = file.type.startsWith('image/');
      if (!isImage) {
        message.error('只能上传图片文件!');
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error('图片大小不能超过2MB!');
        return false;
      }
      // 模拟上传成功
      message.success('头像上传成功');
      return false;
    }
  };

  const getGenderTag = (gender) => {
    if (gender === 'male') return <Tag color="blue">男</Tag>;
    if (gender === 'female') return <Tag color="pink">女</Tag>;
    return <Tag>未设置</Tag>;
  };

  return (
    <div className="pages-container">
      <div className="page-header">
        <h1>个人中心</h1>
        <p>管理您的个人信息和健身设置</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card className="profile-container">
            <div className="profile-header">
              <Upload {...uploadProps}>
                <Avatar 
                  size={100} 
                  icon={<UserOutlined />}
                  className="profile-avatar"
                  style={{ cursor: 'pointer', backgroundColor: '#1890ff' }}
                />
                <div style={{ position: 'absolute', bottom: 0, right: 0, fontSize: 20, color: '#1890ff' }}>
                  <CameraOutlined />
                </div>
              </Upload>
              <div className="profile-info">
                <h2>{profile.nickname}</h2>
                <p>@{profile.username}</p>
                <div style={{ marginTop: 8 }}>
                  <Tag color="gold">{profile.level}</Tag>
                  {getGenderTag(profile.gender)}
                </div>
              </div>
            </div>

            <Divider />

            <List>
              <List.Item>
                <List.Item.Meta 
                  avatar={<CalendarOutlined style={{ fontSize: 18, color: '#1890ff' }} />}
                  title="加入时间"
                  description={profile.joinDate}
                />
              </List.Item>
              <List.Item>
                <List.Item.Meta 
                  avatar={<FlagOutlined style={{ fontSize: 18, color: '#52c41a' }} />}
                  title="健身目标"
                  description={profile.fitnessGoal}
                />
              </List.Item>
              <List.Item>
                <List.Item.Meta 
                  avatar={<FireOutlined style={{ fontSize: 18, color: '#ff4d4f' }} />}
                  title="运动频率"
                  description={profile.activityLevel}
                />
              </List.Item>
            </List>

            <Divider />

            <p style={{ color: '#666', lineHeight: 1.6 }}>
              {profile.bio}
            </p>

            <Button 
              type="primary" 
              block 
              icon={<EditOutlined />}
              onClick={handleEdit}
              style={{ marginTop: 16 }}
            >
              编辑资料
            </Button>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="总运动次数"
                  value={profile.totalWorkouts}
                  prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
                  valueStyle={{ color: '#ff4d4f' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="总消耗卡路里"
                  value={profile.totalCalories}
                  suffix="kcal"
                  prefix={<ThunderboltOutlined style={{ color: '#faad14' }} />}
                  valueStyle={{ color: '#faad14' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="总运动时长"
                  value={Math.round(profile.totalDuration / 60)}
                  suffix="小时"
                  prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="收集徽章"
                  value={profile.badges}
                  suffix="个"
                  prefix={<TrophyOutlined style={{ color: '#722ed1' }} />}
                  valueStyle={{ color: '#722ed1' }}
                />
              </Card>
            </Col>
          </Row>

          <Card title="身体数据" style={{ marginTop: 16 }}>
            <Descriptions column={2} bordered>
              <Descriptions.Item label="身高">
                {profile.height} cm
              </Descriptions.Item>
              <Descriptions.Item label="当前体重">
                <span style={{ color: '#1890ff', fontWeight: 600 }}>{profile.weight} kg</span>
              </Descriptions.Item>
              <Descriptions.Item label="目标体重">
                {profile.targetWeight} kg
              </Descriptions.Item>
              <Descriptions.Item label="距离目标">
                <Tag color={profile.weight > profile.targetWeight ? 'orange' : 'green'}>
                  {profile.weight > profile.targetWeight 
                    ? `还需减重 ${(profile.weight - profile.targetWeight).toFixed(1)} kg`
                    : '已达成目标'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="BMI">
                <Space>
                  <span style={{ fontWeight: 600 }}>
                    {(profile.weight / Math.pow(profile.height / 100, 2)).toFixed(1)}
                  </span>
                  <Tag color="green">正常</Tag>
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="连续打卡">
                <Space>
                  <span style={{ color: '#faad14', fontWeight: 600 }}>{profile.streakDays}</span>
                  <span>天</span>
                  <Tag color="gold">创纪录!</Tag>
                </Space>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          <Card title="账户信息" style={{ marginTop: 16 }}>
            <Descriptions column={2}>
              <Descriptions.Item label="邮箱">
                {profile.email}
              </Descriptions.Item>
              <Descriptions.Item label="手机号">
                {profile.phone}
              </Descriptions.Item>
              <Descriptions.Item label="性别">
                {getGenderTag(profile.gender)}
              </Descriptions.Item>
              <Descriptions.Item label="生日">
                {profile.birthday || '未设置'}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>

      <Modal
        title="编辑个人资料"
        open={editModalVisible}
        onOk={handleModalOk}
        onCancel={() => setEditModalVisible(false)}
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
                name="nickname"
                label="昵称"
                rules={[{ required: true, message: '请输入昵称' }]}
              >
                <Input placeholder="请输入昵称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="gender"
                label="性别"
              >
                <Select placeholder="请选择性别">
                  <Option value="male">男</Option>
                  <Option value="female">女</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="birthday"
                label="生日"
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="phone"
                label="手机号"
              >
                <Input placeholder="请输入手机号" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="height"
                label="身高(cm)"
                rules={[{ required: true, message: '请输入身高' }]}
              >
                <InputNumber style={{ width: '100%' }} min={50} max={250} placeholder="身高" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="weight"
                label="当前体重(kg)"
                rules={[{ required: true, message: '请输入体重' }]}
              >
                <InputNumber style={{ width: '100%' }} min={20} max={300} step={0.1} placeholder="体重" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="targetWeight"
                label="目标体重(kg)"
              >
                <InputNumber style={{ width: '100%' }} min={20} max={300} step={0.1} placeholder="目标体重" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="fitnessGoal"
                label="健身目标"
              >
                <Select placeholder="请选择健身目标">
                  <Option value="增肌">增肌</Option>
                  <Option value="减脂">减脂</Option>
                  <Option value="增肌减脂">增肌减脂</Option>
                  <Option value="保持健康">保持健康</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="activityLevel"
            label="运动频率"
          >
            <Select placeholder="请选择运动频率">
              <Option value="每周1-2次">每周1-2次</Option>
              <Option value="每周3-4次">每周3-4次</Option>
              <Option value="每周5-6次">每周5-6次</Option>
              <Option value="每天">每天</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="bio"
            label="个人简介"
          >
            <TextArea rows={3} placeholder="介绍一下自己..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default Profile;
