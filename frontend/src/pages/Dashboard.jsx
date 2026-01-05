import React, { useState, useEffect } from 'react';
import { message } from 'antd';
import EmployeeStats from '../components/employee/EmployeeStats';
import EmployeeFilters from '../components/employee/EmployeeFilters';
import EmployeeTable from '../components/employee/EmployeeTable';
import EmployeeForm from '../components/employee/EmployeeForm';
import { employeeService } from '../services/employee.service';
import { showConfirm } from '../components/common/ConfirmModal';
import Button from '../components/common/Button';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0, genderStats: [] });
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [filters, setFilters] = useState({
    search: '',
    gender: 'all',
    isActive: 'all',
    page: 1,
    limit: 10,
  });

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
  });


  // Fetch employees
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeeService.getAll(filters);

      setEmployees(response.data.employees);

      setPagination({
        total: response.data.pagination.total,
        page: response.data.pagination.page,
        limit: response.data.pagination.limit,
      });
    } catch (error) {
      message.error(
        error.response?.data?.message || 'Failed to fetch employees'
      );
    } finally {
      setLoading(false);
    }
  };


  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const response = await employeeService.getStats();
      setStats(response.data);
    } catch (error) {
      message.error('Failed to fetch statistics');
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchStats();
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setIsFormOpen(true);
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append('fullName', values.fullName);
      formData.append('gender', values.gender);
      formData.append('dateOfBirth', values.dateOfBirth);
      formData.append('state', values.state);
      formData.append('isActive', values.isActive.toString());

      if (values.profileImage) {
        formData.append('profileImage', values.profileImage);
      }

      if (selectedEmployee) {
        await employeeService.update(selectedEmployee._id, formData);
        message.success('Employee updated successfully');
      } else {
        await employeeService.create(formData);
        message.success('Employee added successfully');
      }

      setIsFormOpen(false);
      setSelectedEmployee(null);
      fetchEmployees();
      fetchStats();
    } catch (error) {
      message.error(error.response?.data?.message || 'Operation failed');
      throw error;
    }
  };

  const handleDeleteEmployee = (id) => {
    showConfirm({
      title: 'Delete Employee',
      content: 'Are you sure you want to delete this employee? This action cannot be undone.',
      onOk: async () => {
        try {
          await employeeService.delete(id);
          message.success('Employee deleted successfully');
          fetchEmployees();
          fetchStats();
        } catch (error) {
          message.error(error.response?.data?.message || 'Failed to delete employee');
        }
      },
    });
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      const formData = new FormData();
      formData.append('isActive', (!currentStatus).toString());

      await employeeService.update(id, formData);
      message.success(`Employee ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
      fetchEmployees();
      fetchStats();
    } catch (error) {
      message.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const handlePrint = async () => {
    await fetchEmployees();
    setTimeout(() => {
      window.print();
    }, 300);
  };


  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg sm:text-base lg:text-2xl  2xl:text-3xl font-bold text-gray-800">Employee Dashboard</h1>
          <p className="text-xs md:text-sm p-0  m-0 text-gray-500 ">Manage your workforce efficiently</p>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Print Button */}

          <Button
            type="default"
            htmlType="button"
            // loading={loading}
            onClick={handlePrint}
            block
            size=""
            icon={
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
            }
          >
            Print
          </Button>


          <Button
            type="primary"
            htmlType="button"
            onClick={handleAddEmployee}
            block
            size=""
            icon={
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            }
          >
            Add Employee
          </Button>




        </div>

      </div>

      {/* Statistics */}
      <EmployeeStats
        total={stats.total}
        active={stats.active}
        inactive={stats.inactive}
        loading={statsLoading}
      />

      {/* Filters */}
      <EmployeeFilters onFilterChange={handleFilterChange} />

      {/* Employee Table */}
      <EmployeeTable
        employees={employees}
        loading={loading}
        pagination={pagination}
        onPageChange={(page, pageSize) =>
          setFilters((prev) => ({
            ...prev,
            page,
            limit: pageSize,
          }))
        }
        onEdit={handleEditEmployee}
        onDelete={handleDeleteEmployee}
        onToggleStatus={handleToggleStatus}
      />


      {/* Employee Form Modal */}
      {isFormOpen && (
        <EmployeeForm
          employee={selectedEmployee}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setSelectedEmployee(null);
          }}
        />
      )}


    </div>
  );
};

export default Dashboard;