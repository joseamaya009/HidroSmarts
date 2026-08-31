const { DeviceResponse } = require('../../core/application/dtos/responses/DeviceResponse');
const { RegisterDeviceRequest } = require('../../core/application/dtos/requests/RegisterDeviceRequest');

class DeviceController {
  constructor({ registerDevice, listUserDevices }) {
    this.registerDevice = registerDevice;
    this.listUserDevices = listUserDevices;
  }

  async register(req, res) {
    const input = RegisterDeviceRequest.fromRequest(req.body);
    const device = await this.registerDevice.execute({
      userId: req.user.id,
      ...input
    });

    res.status(201).json({ data: DeviceResponse.fromEntity(device) });
  }

  async list(req, res) {
    const devices = await this.listUserDevices.execute(req.user.id);
    res.json({ data: devices.map(DeviceResponse.fromEntity) });
  }
}

module.exports = { DeviceController };
