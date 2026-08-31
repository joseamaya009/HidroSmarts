class DeviceRepository {
  async register() { throw new Error('DeviceRepository.register no implementado'); }

  async findByUserId() { throw new Error('DeviceRepository.findByUserId no implementado'); }
}

module.exports = { DeviceRepository };
