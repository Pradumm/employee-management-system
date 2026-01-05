import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      unique: true,
      trim: true,
      immutable: true, // cannot be changed once set
    },

    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },

    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: ['Male', 'Female', 'Other'],
    },

    dateOfBirth: {
      type: Date,
      required: [true, 'Date of birth is required'],
      validate: {
        validator(value) {
          const today = new Date();
          let age = today.getFullYear() - new Date(value).getFullYear();
          const m = today.getMonth() - new Date(value).getMonth();
          if (m < 0 || (m === 0 && today.getDate() < new Date(value).getDate())) {
            age--;
          }
          return age >= 18 && age <= 100;
        },
        message: 'Employee must be between 18 and 100 years old',
      },
    },

    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },

    profileImage: {
      type: String,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Auto-generate employeeId
 * Format: EMP-YYYY-0001
 * NOTE: No `next()` because this is async middleware
 */
employeeSchema.pre('save', async function () {
  if (!this.isNew || this.employeeId) return;

  const year = new Date().getFullYear();

  const lastEmployee = await mongoose
    .model('Employee')
    .findOne({}, { employeeId: 1 })
    .sort({ createdAt: -1 })
    .lean();

  let nextNumber = 1;

  if (lastEmployee?.employeeId) {
    const lastSeq = parseInt(lastEmployee.employeeId.split('-')[2], 10);
    nextNumber = lastSeq + 1;
  }

  this.employeeId = `EMP-${year}-${String(nextNumber).padStart(4, '0')}`;
});

// Indexes
employeeSchema.index({ fullName: 'text' });
employeeSchema.index({ employeeId: 1 });
employeeSchema.index({ isActive: 1 });

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;
