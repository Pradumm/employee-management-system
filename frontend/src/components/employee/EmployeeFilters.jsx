import React, { useState, useEffect } from "react";
import { Input, Select, Button, Row, Col, Space } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";

const { Option } = Select;

const EmployeeFilters = ({ onFilterChange }) => {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [isActive, setIsActive] = useState("all");

  // Debounced filter change
  useEffect(() => {
    const timer = setTimeout(() => {
      onFilterChange({ search, gender, isActive });
    }, 500);

    return () => clearTimeout(timer);
  }, [search, gender, isActive]);

  const handleReset = () => {
    setSearch("");
    setGender("all");
    setIsActive("all");
  };

  const showReset =
    search || gender !== "all" || isActive !== "all";

  return (
    <div className="bg-white py-2 rounded px-3 shadow-md">
      <Row gutter={16} align="middle">
        {/* Search */}
        <Col xs={24} md={10}>
          <Input
            size="large"
            allowClear
            placeholder="Search by name or ID"
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        {/* Gender */}
        <Col xs={24} md={5}>
          <Select
            size="large"
            value={gender}
            onChange={setGender}
            className="w-full"
          >
            <Option value="all">All Gender</Option>
            <Option value="Male">Male</Option>
            <Option value="Female">Female</Option>
            <Option value="Other">Other</Option>
          </Select>
        </Col>

        {/* Status */}
        <Col xs={24} md={5}>
          <Select
            size="large"
            value={isActive}
            onChange={setIsActive}
            className="w-full"
          >
            <Option value="all">All Status</Option>
            <Option value="true">Active</Option>
            <Option value="false">Inactive</Option>
          </Select>
        </Col>

        {/* Reset Button */}
        <Col xs={24} md={4} className="text-right">
          {showReset && (
            <Button
              size="large"
              icon={<ReloadOutlined />}
              onClick={handleReset}
            >
              Reset
            </Button>
          )}
        </Col>
      </Row>
     </div>
  );
};

export default EmployeeFilters;
