import { useState } from "react";
import {
  Card,
  Table,
  Tag,
  Button,
  Input,
  Space,
  Modal,
  Typography,
  Row,
  Col,
  Statistic,
  Popconfirm,
  message,
} from "antd";

import {
  MessageOutlined,
  EyeOutlined,
  DeleteOutlined,
  MailOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

const initialQueries = [
  {
    id: 1,
    name: "Ali Ahmed",
    email: "ali@example.com",
    subject: "Order Delivery",
    query: "I placed an order but have not received a delivery update.",
    date: "2026-10-10",
    status: "Unread",
  },
  {
    id: 2,
    name: "Sara Khan",
    email: "sara@example.com",
    subject: "Product Availability",
    query: "Will this product be available in another size?",
    date: "2026-10-10",
    status: "Read",
  },
  {
    id: 3,
    name: "Ahmed Raza",
    email: "ahmed@example.com",
    subject: "Return Request",
    query: "I want to ask about your return policy.",
    date: "2026-10-09",
    status: "Unread",
  },
];

function CustomerQueries() {
  const [queries, setQueries] = useState(initialQueries);
  const [search, setSearch] = useState("");
  const [selectedQuery, setSelectedQuery] = useState(null);

  const unreadCount = queries.filter(
    (item) => item.status === "Unread"
  ).length;

  const markAsRead = (id) => {
    setQueries((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: "Read" } : item
      )
    );

    setSelectedQuery((previous) =>
      previous?.id === id ? { ...previous, status: "Read" } : previous
    );
  };

  const deleteQuery = (id) => {
    setQueries((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSelectedQuery((previous) =>
      previous?.id === id ? null : previous
    );

    message.success("Query deleted");
  };

  const filteredQueries = queries.filter((item) =>
    [
      item.name,
      item.email,
      item.subject,
      item.query,
    ].some((value) =>
      value.toLowerCase().includes(search.toLowerCase())
    )
  );

  const columns = [
    {
      title: "Customer",
      key: "customer",
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Typography.Text strong>
            {record.name}
          </Typography.Text>
          <Typography.Text type="secondary">
            {record.email}
          </Typography.Text>
        </Space>
      ),
    },
    {
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
    },
    {
      title: "Message",
      dataIndex: "query",
      key: "query",
      render: (text) => (
        <Typography.Text ellipsis style={{ maxWidth: 220 }}>
          {text}
        </Typography.Text>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Unread" ? "orange" : "green"}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space wrap>
          <Button
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedQuery(record);
              markAsRead(record.id);
            }}
          >
            View
          </Button>

          <Popconfirm
            title="Delete this query?"
            onConfirm={() => deleteQuery(record.id)}
            okText="Delete"
            cancelText="Cancel"
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Row
        justify="space-between"
        align="middle"
        gutter={[16, 16]}
        style={{ marginBottom: 24 }}
      >
        <Col>
          <Typography.Title level={2}>
            <MessageOutlined /> Customer Queries
          </Typography.Title>

          <Typography.Text type="secondary">
            View and manage messages received through Contact Us.
          </Typography.Text>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12}>
          <Card>
            <Statistic
              title="Total Queries"
              value={queries.length}
              prefix={<MailOutlined />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12}>
          <Card>
            <Statistic
              title="Unread Queries"
              value={unreadCount}
              prefix={<MessageOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card>
        <Input.Search
          placeholder="Search name, email, subject or message..."
          allowClear
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ maxWidth: 400, marginBottom: 20 }}
        />

        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredQueries}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 900 }}
          locale={{ emptyText: "No customer queries found." }}
        />
      </Card>

      <Modal
        title="Customer Query Details"
        open={Boolean(selectedQuery)}
        onCancel={() => setSelectedQuery(null)}
        footer={[
          <Button
            key="close"
            onClick={() => setSelectedQuery(null)}
          >
            Close
          </Button>,
        ]}
      >
        {selectedQuery && (
          <Space direction="vertical" size="middle" style={{ width: "100%" }}>
            <Typography.Text strong>
              Customer Name
            </Typography.Text>
            <Typography.Text>
              {selectedQuery.name}
            </Typography.Text>

            <Typography.Text strong>
              Email
            </Typography.Text>
            <Typography.Text>
              {selectedQuery.email}
            </Typography.Text>

            <Typography.Text strong>
              Subject
            </Typography.Text>
            <Typography.Text>
              {selectedQuery.subject}
            </Typography.Text>

            <Typography.Text strong>
              Message
            </Typography.Text>
            <Card size="small">
              {selectedQuery.query}
            </Card>

            <Typography.Text type="secondary">
              Received: {selectedQuery.date}
            </Typography.Text>

            <Tag color="green">
              <CheckCircleOutlined /> Read
            </Tag>

            <Button
              type="primary"
              block
              onClick={() =>
                window.location.href = `mailto:${selectedQuery.email}?subject=${encodeURIComponent(
                  "Re: " + selectedQuery.subject
                )}`
              }
            >
              Reply by Email
            </Button>
          </Space>
        )}
      </Modal>
    </div>
  );
}

export default CustomerQueries;