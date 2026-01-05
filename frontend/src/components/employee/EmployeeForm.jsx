import React, { useState } from 'react';
import {
  Form,
  Input,
  Select,
  DatePicker,
  Checkbox,
  Modal,
  Button,
} from 'antd';

import dayjs from 'dayjs';

import { INDIAN_STATES } from '../../utils/constants';
import ImageUpload from '../common/ImageUpload';

const { Option } = Select;

const EmployeeForm = ({ employee, onSubmit, onCancel }) => {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const initialValues = {
    fullName: employee?.fullName || '',
    gender: employee?.gender || undefined,
    dateOfBirth: employee?.dateOfBirth
      ? dayjs(employee.dateOfBirth)
      : null,
    state: employee?.state || undefined,
    isActive: employee?.isActive ?? true,
  };

  const handleFinish = async (values) => {
    try {
      setIsSubmitting(true);

      const payload = {
        ...values,
        dateOfBirth: values.dateOfBirth.format('YYYY-MM-DD'),
        profileImage,
      };

      await onSubmit(payload);
    } catch (err) {
      console.error('Form submit error:', err);
    }
    finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      open
      footer={null}
      onCancel={onCancel}
      width={720}
      destroyOnClose
      title={employee ? 'Edit Employee' : 'Add New Employee'}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={handleFinish}
      >
        {/* Profile Image */}
        <Form.Item label="Profile Image">
          <ImageUpload
            value={profileImage}
            onChange={setProfileImage}
            existingImage={employee?.profileImage}
          />
        </Form.Item>

        {/* Full Name */}
        <Form.Item
          label="Full Name"
          name="fullName"
          rules={[
            { required: true, message: 'Full name is required' },
            { min: 2, message: 'Name must be at least 2 characters' },
            { max: 100, message: 'Name cannot exceed 100 characters' },
          ]}
        >
          <Input placeholder="Enter full name" />
        </Form.Item>

        {/* Gender + DOB */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Gender */}
          <Form.Item
            label="Gender"
            name="gender"
            rules={[
              { required: true, message: 'Gender is required' },
            ]}
          >
            <Select placeholder="Select gender">
              <Option value="Male">Male</Option>
              <Option value="Female">Female</Option>
              <Option value="Other">Other</Option>
            </Select>
          </Form.Item>

          {/* Date of Birth */}
          <Form.Item
            label="Date of Birth"
            name="dateOfBirth"
            rules={[
              { required: true, message: 'Date of birth is required' },
              {
                validator: (_, value) => {
                  if (!value) return Promise.resolve();
                  const age = dayjs().diff(value, 'year');
                  if (age < 18) {
                    return Promise.reject(
                      new Error('Employee must be at least 18 years old')
                    );
                  }
                  if (age > 100) {
                    return Promise.reject(
                      new Error('Age must be below 100 years')
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <DatePicker
              style={{ width: '100%' }}
              disabledDate={(current) =>
                current && current > dayjs().subtract(18, 'year')
              }
              defaultPickerValue={dayjs().subtract(25, 'year')}
            />
          </Form.Item>
        </div>

        {/* State */}
        <Form.Item
          label="State"
          name="state"
          rules={[
            { required: true, message: 'State is required' },
          ]}
        >
          <Select placeholder="Select state">
            {INDIAN_STATES.map((state) => (
              <Option key={state} value={state}>
                {state}
              </Option>
            ))}
          </Select>
        </Form.Item>

        {/* Active */}
        <Form.Item
          name="isActive"
          valuePropName="checked"
        >
          <Checkbox>Active Employee</Checkbox>
        </Form.Item>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button onClick={onCancel}>
            Cancel
          </Button>

          <Button
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
          >
            {employee ? 'Update Employee' : 'Add Employee'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default EmployeeForm;
