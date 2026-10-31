import React from 'react';
import { Card, Table, Tag } from 'antd';
import './Activity.css';

const ActivityLogs = () => {
 
  const columns = [
    {
      title: 'Admin Name',
      dataIndex: 'adminName',
      key: 'adminName',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      render: (action) => <Tag color="blue">{action}</Tag>,
    },
    {
      title: 'Details',
      dataIndex: 'details',
      key: 'details',
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
  ];


  const data = [
    {
      key: '1',
      adminName: 'You (Owner)',
      action: 'Added Product',
      details: 'Added Leather Handbag',
      time: '10:30 AM',
    },
    {
      key: '2',
      adminName: 'John',
      action: 'Login',
      details: 'Logged into admin panel',
      time: '09:15 AM',
    },
  ];

  return (
    <div className="logs-container">
      <h2>Admin Activity Logs</h2>
      <p className="logs-subtitle">Check recent store activities here.</p>

      <Card className="activity-card" variant="borderless">
        <Table dataSource={data} columns={columns} pagination={false} />
      </Card>
    </div>
  );
};

export default ActivityLogs;