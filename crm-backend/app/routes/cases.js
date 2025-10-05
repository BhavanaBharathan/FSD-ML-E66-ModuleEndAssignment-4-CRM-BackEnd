const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createCase,
  getCases,
  getCase,
  updateCase,
  deleteCase
} = require('../controllers/caseController');

router.use(auth);

router.route('/')
  .get(getCases)
  .post(createCase);

router.route('/:id')
  .get(getCase)
  .patch(updateCase)
  .delete(deleteCase);

module.exports = router;
