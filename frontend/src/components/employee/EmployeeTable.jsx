import React from "react";
import { Table, Button, Avatar, Tag, Space } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { formatDate, getImageUrl } from "../../utils/helpers";

const EmployeeTable = ({
  employees,
  loading,
  pagination,
  onPageChange,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  const columns = [
    {
      title: "Employee ID",
      dataIndex: "employeeId",
      key: "employeeId",
      render: (id) => (
        <span className="font-mono text-sm">{id}</span>
      ),
    },
    {
      title: "Profile",
      dataIndex: "profileImage",
      key: "profileImage",
      render: (img, record) => (
        <Avatar
          src={getImageUrl(img)}
          alt={record.fullName}
          size={40}
        />
      ),
    },
    {
      title: "Full Name",
      dataIndex: "fullName",
      key: "fullName",
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
      render: (name) => (
        <span className="font-medium">{name}</span>
      ),
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
      
    },
    {
      title: "DOB",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
      render: (dob) => formatDate(dob),
    },
    {
      title: "State",
      dataIndex: "state",
      key: "state",
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive, record) => (
        <Tag
          color={isActive ? "green" : "red"}
          className="cursor-pointer"
          onClick={() =>
            onToggleStatus(record._id, isActive)
          }
        >
          {isActive ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      className: "no-print",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            type="link"
            onClick={() => onEdit(record)}
          />
          <Button
            icon={<DeleteOutlined />}
            danger
            type="link"
            onClick={() => onDelete(record._id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-2 print-area">
      <Table
       size="small" 
        rowKey="_id"
        columns={columns}
        dataSource={employees}
        loading={loading}
        pagination={{
          current: pagination.page,
          pageSize: pagination.limit,
          total: pagination.total,
          showSizeChanger: true,
          pageSizeOptions: [5, 10, 20, 50],
          onChange: onPageChange,
          showTotal: (total) =>
            `Total ${total} employees`,
        }}
      />
    </div>
  );
};

export default EmployeeTable;
