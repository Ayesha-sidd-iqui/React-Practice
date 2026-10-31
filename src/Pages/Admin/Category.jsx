import { useState } from "react";
import {
  Card,
  Table,
  Button,
  Tag,
  Space,
  Modal,
  Form,
  Input,
  Image,
  Typography,
  Row,
  Col,
  Statistic,
  Popconfirm,
  message,
} from "antd";

import {
  AppstoreOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

import men from "../../assets/men.jpg";
import women from "../../assets/women.jpg";
import kids from "../../assets/kids.jpg";
import accessories from "../../assets/accesories.jpg";
import shoes from "../../assets/shoes.jpg";
import bags from "../../assets/bags.jpg";
import skincare from "../../assets/skincare.jpg";

const initialCategories = [
  {
    id: 1,
    name: "Men",
    image: men,
    products: [],
  },
  {
    id: 2,
    name: "Women",
    image: women,
    products: [],
  },
  {
    id: 3,
    name: "Kids",
    image: kids,
    products: [],
  },
  {
    id: 4,
    name: "Accessories",
    image: accessories,
    products: [],
  },
  {
    id: 5,
    name: "Shoes",
    image: shoes,
    products: [],
  },
  {
    id: 6,
    name: "Bags",
    image: bags,
    products: [],
  },
  {
    id: 7,
    name: "SkinCare",
    image: skincare,
    products: [],
  },
];

function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [form] = Form.useForm();

  const totalProducts = categories.reduce(
    (total, category) => total + category.products.length,
    0
  );

  const openAddModal = () => {
    setEditingCategory(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);

    form.setFieldsValue({
      name: category.name,
      image: category.image,
    });

    setModalOpen(true);
  };

  const saveCategory = (values) => {
    const categoryName = values.name.trim();

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === categoryName.toLowerCase() &&
        category.id !== editingCategory?.id
    );

    if (duplicate) {
      message.error("This category already exists");
      return;
    }

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategory.id
            ? {
                ...category,
                name: categoryName,
                image: values.image.trim(),
              }
            : category
        )
      );

      message.success("Category updated successfully");
    } else {
      const newCategory = {
        id: Date.now(),
        name: categoryName,
        image: values.image.trim(),
        products: [],
      };

      setCategories((previous) => [...previous, newCategory]);

      message.success("Category added successfully");
    }

    setModalOpen(false);
    form.resetFields();
  };

  const deleteCategory = (id) => {
    setCategories((previous) =>
      previous.filter((category) => category.id !== id)
    );

    if (selectedCategory?.id === id) {
      setSelectedCategory(null);
    }

    message.success("Category deleted successfully");
  };

  const columns = [
    {
      title: "Category",
      key: "category",
      render: (_, record) => (
        <Space size="middle">
          <Image
            src={record.image}
            width={55}
            height={55}
            style={{
              objectFit: "cover",
              borderRadius: 8,
            }}
            preview={false}
            fallback="https://placehold.co/100x100?text=Category"
          />

          <Typography.Text strong>
            {record.name}
          </Typography.Text>
        </Space>
      ),
    },
    {
      title: "Total Products",
      key: "products",
      render: (_, record) => (
        <Tag color={record.products.length > 0 ? "blue" : "default"}>
          {record.products.length} Products
        </Tag>
      ),
    },
    {
      title: "Stock Units",
      key: "stock",
      render: (_, record) =>
        record.products.reduce(
          (total, product) => total + (product.stock || 0),
          0
        ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space wrap>
          <Button
            icon={<EyeOutlined />}
            onClick={() => setSelectedCategory(record)}
          >
            View
          </Button>

          <Button
            icon={<EditOutlined />}
            onClick={() => openEditModal(record)}
          />

          <Popconfirm
            title="Delete this category?"
            description="This will remove the category from this page."
            okText="Delete"
            cancelText="Cancel"
            onConfirm={() => deleteCategory(record.id)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const productColumns = [
    {
      title: "Product Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `Rs. ${Number(price).toLocaleString()}`,
    },
    {
      title: "Stock Quantity",
      dataIndex: "stock",
      key: "stock",
      render: (stock) => (
        <Tag color={stock > 0 ? "green" : "red"}>
          {stock > 0 ? `${stock} in stock` : "Out of stock"}
        </Tag>
      ),
    },
  ];

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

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
            <AppstoreOutlined /> Categories Management
          </Typography.Title>

          <Typography.Text type="secondary">
            Manage categories and view their products.
          </Typography.Text>
        </Col>

        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openAddModal}
          >
            Add Category
          </Button>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12}>
          <Card>
            <Statistic
              title="Total Categories"
              value={categories.length}
              prefix={<AppstoreOutlined />}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12}>
          <Card>
            <Statistic
              title="Total Products"
              value={totalProducts}
              prefix={<ShoppingOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card>
        <Input.Search
          placeholder="Search categories..."
          allowClear
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{
            maxWidth: 350,
            marginBottom: 20,
          }}
        />

        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredCategories}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 750 }}
        />
      </Card>

      <Modal
        title={editingCategory ? "Edit Category" : "Add Category"}
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        okText="Save"
        destroyOnHidden
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={saveCategory}
        >
          <Form.Item
            name="name"
            label="Category Name"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Please enter category name",
              },
            ]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>

          <Form.Item
            name="image"
            label="Category Image URL"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Please enter image URL",
              },
            ]}
          >
            <Input placeholder="Enter image URL" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={`${selectedCategory?.name || ""} - Products`}
        open={Boolean(selectedCategory)}
        onCancel={() => setSelectedCategory(null)}
        footer={null}
        width={750}
        destroyOnHidden
      >
        {selectedCategory && (
          <>
            <Space
              align="center"
              size="middle"
              style={{ marginBottom: 20 }}
            >
              <Image
                src={selectedCategory.image}
                width={75}
                height={75}
                style={{
                  objectFit: "cover",
                  borderRadius: 8,
                }}
                fallback="https://placehold.co/100x100?text=Category"
              />

              <div>
                <Typography.Title level={4}>
                  {selectedCategory.name}
                </Typography.Title>

                <Typography.Text type="secondary">
                  {selectedCategory.products.length} products assigned
                </Typography.Text>
              </div>
            </Space>

            <Table
              rowKey="id"
              columns={productColumns}
              dataSource={selectedCategory.products}
              pagination={false}
              scroll={{ x: 500 }}
              locale={{
                emptyText: "No products assigned to this category yet.",
              }}
            />
          </>
        )}
      </Modal>
    </div>
  );
}

export default Categories;