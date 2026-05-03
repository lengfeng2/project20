import React, { useState } from 'react';
import { Layout, Menu, Dropdown, Avatar, Button, message } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  BarChartOutlined,
  ProfileOutlined,
  TrophyOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  ClockCircleOutlined,
  CoffeeOutlined,
  HeartOutlined,
  FlagOutlined,
  ScheduleOutlined,
  FireOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined
} from '@ant-design/icons';

const { Sider, Content, Header } = Layout;

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '首页数据看板' },
  { key: '/training-plan', icon: <ScheduleOutlined />, label: '训练计划' },
  { key: '/today-checkin', icon: <CheckCircleOutlined />, label: '今日打卡' },
  { key: '/exercise-log', icon: <BarChartOutlined />, label: '运动日志' },
  { key: '/diet-log', icon: <CoffeeOutlined />, label: '饮食日志' },
  { key: '/body-data', icon: <HeartOutlined />, label: '身体数据' },
  { key: '/goal-progress', icon: <FlagOutlined />, label: '目标进度' },
  { key: '/course-appointment', icon: <CalendarOutlined />, label: '课程预约' },
  { key: '/fitness-calendar', icon: <ClockCircleOutlined />, label: '健身日历' },
  { key: '/achievements', icon: <TrophyOutlined />, label: '成就徽章' },
  { key: '/leaderboard', icon: <FireOutlined />, label: '排行榜' },
  { key: '/profile', icon: <UserOutlined />, label: '个人中心' },
  { key: '/statistics', icon: <BarChartOutlined />, label: '数据统计' }
];

function MainLayout({ onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  const handleUserMenuClick = ({ key }) => {
    if (key === 'profile') {
      navigate('/profile');
    } else if (key === 'settings') {
      message.info('系统设置功能开发中...');
    }
  };

  const userMenu = (
    <Menu onClick={handleUserMenuClick}>
      <Menu.Item key="profile" icon={<ProfileOutlined />}>
        个人设置
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingOutlined />}>
        系统设置
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={onLogout}>
        退出登录
      </Menu.Item>
    </Menu>
  );

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        className="layout-sider"
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={200}
      >
        <div className="logo">
          {collapsed ? '健身' : '健身打卡管理系统'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ borderRight: 0 }}
        />
      </Sider>
      <Layout className="layout-content">
        <Header className="layout-header">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', width: 64, height: 64 }}
          />
          <div className="header-right">
            <Dropdown overlay={userMenu} placement="bottomRight">
              <div className="user-info">
                <Avatar icon={<UserOutlined />} />
                <span>张三</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className="layout-main">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}

export default MainLayout;
