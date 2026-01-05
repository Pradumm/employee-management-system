import Employee from '../models/Employee.js';
import { successResponse, errorResponse } from '../utils/response.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getAllEmployees = async (req, res) => {
    try {
        const { search, gender, isActive, page = 1, limit = 10 } = req.query;

        // Build query
        const query = {};

        // Search by name
        if (search) {
            query.$or = [
                { fullName: { $regex: search, $options: 'i' } },
                { employeeId: { $regex: search, $options: 'i' } },
            ];
        }

        // Filter by gender
        if (gender && gender !== 'all') {
            query.gender = gender;
        }

        // Filter by active status
        if (isActive !== undefined && isActive !== 'all') {
            query.isActive = isActive === 'true';
        }

        // Pagination
        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        const skip = (pageNum - 1) * limitNum;

        // Execute query
        const employees = await Employee.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum);

        const total = await Employee.countDocuments(query);

        return successResponse(res, {
            employees,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                pages: Math.ceil(total / limitNum),
            },
        }, 'Employees fetched successfully');
    } catch (error) {
        console.error('Get employees error:', error);
        return errorResponse(res, error.message || 'Failed to fetch employees', 500, error);
    }
};

// Get Employee Statistics
export const getEmployeeStats = async (req, res) => {
    try {
        const total = await Employee.countDocuments();
        const active = await Employee.countDocuments({ isActive: true });
        const inactive = await Employee.countDocuments({ isActive: false });

        const genderStats = await Employee.aggregate([
            {
                $group: {
                    _id: '$gender',
                    count: { $sum: 1 },
                },
            },
        ]);

        return successResponse(res, {
            total,
            active,
            inactive,
            genderStats,
        }, 'Statistics fetched successfully');
    } catch (error) {
        console.error('Get stats error:', error);
        return errorResponse(res, error.message || 'Failed to fetch statistics', 500, error);
    }
};

// Get Single Employee
export const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;

        const employee = await Employee.findById(id);
        if (!employee) {
            return errorResponse(res, 'Employee not found', 404);
        }

        return successResponse(res, employee, 'Employee fetched successfully');
    } catch (error) {
        console.error('Get employee error:', error);
        return errorResponse(res, error.message || 'Failed to fetch employee', 500, error);
    }
};

// Create Employee
export const createEmployee = async (req, res) => {
    try {
        const { fullName, gender, dateOfBirth, state, isActive } = req.body;

        // Validation
        if (!fullName || !gender || !dateOfBirth || !state) {
            return errorResponse(res, 'All required fields must be provided', 400);
        }

        // Handle file upload
        let profileImage = null;
        if (req.file) {
            profileImage = `/uploads/${req.file.filename}`;
        }

        // Create employee
        const employee = await Employee.create({
            fullName,
            gender,
            dateOfBirth,
            state,
            profileImage,
            isActive: isActive !== undefined ? isActive : true,
        });

        return successResponse(res, employee, 'Employee created successfully', 201);
    } catch (error) {
        console.error('Create employee error:', error);

        // Delete uploaded file if error occurs
        if (req.file) {
            const filePath = path.join(__dirname, '../../uploads', req.file.filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        return errorResponse(res, error.message || 'Failed to create employee', 500, error);
    }
};

// Update Employee
export const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { fullName, gender, dateOfBirth, state, isActive } = req.body;

        const employee = await Employee.findById(id);
        if (!employee) {
            return errorResponse(res, 'Employee not found', 404);
        }

        // Handle new file upload
        let profileImage = employee.profileImage;
        if (req.file) {
            // Delete old image if exists
            if (employee.profileImage) {
                const oldImagePath = path.join(__dirname, '../../', employee.profileImage);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            profileImage = `/uploads/${req.file.filename}`;
        }

        // Update employee
        employee.fullName = fullName || employee.fullName;
        employee.gender = gender || employee.gender;
        employee.dateOfBirth = dateOfBirth || employee.dateOfBirth;
        employee.state = state || employee.state;
        employee.profileImage = profileImage;
        employee.isActive = isActive !== undefined ? isActive : employee.isActive;

        await employee.save();

        return successResponse(res, employee, 'Employee updated successfully');
    } catch (error) {
        console.error('Update employee error:', error);
        return errorResponse(res, error.message || 'Failed to update employee', 500, error);
    }
};

// Delete Employee
export const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;

        const employee = await Employee.findById(id);
        if (!employee) {
            return errorResponse(res, 'Employee not found', 404);
        }

        // Delete profile image if exists
        if (employee.profileImage) {
            const imagePath = path.join(__dirname, '../../', employee.profileImage);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Employee.findByIdAndDelete(id);

        return successResponse(res, null, 'Employee deleted successfully');
    } catch (error) {
        console.error('Delete employee error:', error);
        return errorResponse(res, error.message || 'Failed to delete employee', 500, error);
    }
};
