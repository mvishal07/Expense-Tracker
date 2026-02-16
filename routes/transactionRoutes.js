const router = require('express').Router(); 

const auth = require('../middleware/auth'); 

const controller = require('../controller/transactionController'); 

router.post('/', auth, controller.addTransaction);
router.get('/', auth, controller.getTransactions);
router.put('/:id', auth, controller.updateTransaction);
router.delete('/:id', auth, controller.deleteTransaction);

module.exports = router;