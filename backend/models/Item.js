const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      maxlength: [120, 'Item name cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    reportType: {
      type: String,
      required: [true, 'Report type is required'],
      enum: {
        values: ['Lost', 'Found'],
        message: 'Report type must be either Lost or Found',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: [
          'Electronics',
          'ID Card',
          'Books',
          'Bags',
          'Accessories',
          'Other',
        ],
        message:
          'Category must be one of: Electronics, ID Card, Books, Bags, Accessories, Other',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [200, 'Location cannot exceed 200 characters'],
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      maxlength: [100, 'Student name cannot exceed 100 characters'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      maxlength: [50, 'Roll number cannot exceed 50 characters'],
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
      match: [EMAIL_REGEX, 'Please provide a valid contact email address'],
    },
    status: {
      type: String,
      enum: {
        values: ['Open', 'Claimed', 'Returned'],
        message: 'Status must be one of: Open, Claimed, Returned',
      },
      default: 'Open',
    },
  },
  {
    timestamps: true,
    collection: 'items',
  }
);

itemSchema.index({ itemName: 'text' });
itemSchema.index({ reportType: 1, category: 1, status: 1 });

module.exports = mongoose.model('Item', itemSchema);
