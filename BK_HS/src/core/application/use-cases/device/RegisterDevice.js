const { Device } = require('../../../domain/entities/Device');

class RegisterDevice {
  constructor({ deviceRepository }) {
    this.deviceRepository = deviceRepository;
  }

  async execute({ userId, code, name, type, manufacturer, model, alertThreshold }) {
    if (!userId) throw new Error('El usuario autenticado es obligatorio');
    const device = Device.create({ code, name, type, manufacturer, model, alertThreshold });
    return this.deviceRepository.register(device, userId);
  }
}

module.exports = { RegisterDevice };
