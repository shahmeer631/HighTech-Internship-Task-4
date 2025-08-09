const express = require('express');
const { getAuthors, getAuthor } = require('../controllers/authorController');

const router = express.Router();

router.route('/').get(getAuthors);
router.route('/:id').get(getAuthor);

module.exports = router;