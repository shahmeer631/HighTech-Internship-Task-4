const User = require('../models/User');
const Post = require('../models/Post');

// @desc    Get all authors
// @route   GET /api/authors
// @access  Public
exports.getAuthors = async (req, res, next) => {
  try {
    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await User.countDocuments();

    const query = User.find().select('name email role createdAt').skip(startIndex).limit(limit);

    // Executing query
    const authors = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: authors.length,
      pagination,
      data: authors
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single author
// @route   GET /api/authors/:id
// @access  Public
exports.getAuthor = async (req, res, next) => {
  try {
    const author = await User.findById(req.params.id).select('name email role createdAt');

    if (!author) {
      return res.status(404).json({
        success: false,
        error: `Author not found with id of ${req.params.id}`
      });
    }

    // Get author's posts
    const posts = await Post.find({ author: req.params.id }).select('title createdAt');

    res.status(200).json({
      success: true,
      data: {
        author,
        posts
      }
    });
  } catch (err) {
    next(err);
  }
};