const router = require('express').Router();
const { asyncHandler } = require('../shared/http');
const { authenticate } = require('./middleware/auth');
const { createRequirePermission } = require('./middleware/requirePermission');
const { GetConsumptionSummary } = require('../core/application/use-cases/consumption/GetConsumptionSummary');
const { PostgresConsumptionRepository } = require('../core/infrastructure/repositories/postgres/PostgresConsumptionRepository');
const { ConsumptionController } = require('./controllers/ConsumptionController');
const { PostgresPermissionChecker } = require('../core/infrastructure/security/PostgresPermissionChecker');

const consumptionRepository = new PostgresConsumptionRepository();
const consumptionController = new ConsumptionController({
  getConsumptionSummary: new GetConsumptionSummary({ consumptionRepository })
});
const requirePermission = createRequirePermission({
  permissionChecker: new PostgresPermissionChecker()
});

router.use(authenticate);
router.get('/summary', requirePermission('consumption.read'), asyncHandler((req, res) => consumptionController.summary(req, res)));

module.exports = router;
