const router = require('express').Router();
const { asyncHandler } = require('../shared/http');
const { authenticate } = require('./middleware/auth');
const { createRequirePermission } = require('./middleware/requirePermission');
const { RegisterDevice } = require('../core/application/use-cases/device/RegisterDevice');
const { ListUserDevices } = require('../core/application/use-cases/device/ListUserDevices');
const { PostgresDeviceRepository } = require('../core/infrastructure/repositories/postgres/PostgresDeviceRepository');
const { DeviceController } = require('./controllers/DeviceController');
const { PostgresPermissionChecker } = require('../core/infrastructure/security/PostgresPermissionChecker');

const deviceRepository = new PostgresDeviceRepository();
const deviceController = new DeviceController({
  registerDevice: new RegisterDevice({ deviceRepository }),
  listUserDevices: new ListUserDevices({ deviceRepository })
});
const requirePermission = createRequirePermission({
  permissionChecker: new PostgresPermissionChecker()
});

router.use(authenticate);
router.post('/', requirePermission('devices.manage'), asyncHandler((req, res) => deviceController.register(req, res)));
router.get('/', asyncHandler((req, res) => deviceController.list(req, res)));

module.exports = router;
