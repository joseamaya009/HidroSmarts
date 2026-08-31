class ListUserDevices {
  constructor({ deviceRepository }) {
    this.deviceRepository = deviceRepository;
  }

  execute(userId) {
    if (!userId) throw new Error('El usuario autenticado es obligatorio');
    return this.deviceRepository.findByUserId(userId);
  }
}

module.exports = { ListUserDevices };
