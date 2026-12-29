const mongoose = require('mongoose');
const Item = require('../models/Item');

const VALID_REPORT_TYPES = ['Lost', 'Found'];
const VALID_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const VALID_STATUSES = ['Open', 'Claimed', 'Returned'];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Create a new lost/found item report
// @route   POST /api/items
const createItem = async (req, res, next) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    // Initial status is always enforced as "Open" by the backend
    const newItem = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    return res.status(201).json({
      success: true,
      message: 'Item report submitted successfully.',
      data: newItem,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get all item reports with optional search and filtering
// @route   GET /api/items
const getAllItems = async (req, res, next) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = {
        $regex: escapeRegex(search.trim()),
        $options: 'i',
      };
    }

    if (reportType && reportType !== 'All') {
      if (!VALID_REPORT_TYPES.includes(reportType)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid reportType filter. Allowed values: Lost, Found.',
        });
      }
      filter.reportType = reportType;
    }

    if (category && category !== 'All') {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: `Invalid category filter. Allowed values: ${VALID_CATEGORIES.join(', ')}.`,
        });
      }
      filter.category = category;
    }

    if (status && status !== 'All') {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status filter. Allowed values: Open, Claimed, Returned.',
        });
      }
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Get a single item report by ID
// @route   GET /api/items/:id
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format.',
      });
    }

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update item details or status
// @route   PUT /api/items/:id
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format.',
      });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one valid field to update.',
      });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Item report updated successfully.',
      data: updatedItem,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Delete an item report
// @route   DELETE /api/items/:id
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format.',
      });
    }

    const deletedItem = await Item.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Item report deleted successfully.',
      data: deletedItem,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
