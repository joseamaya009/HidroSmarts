const { Device } = require('../../../domain/entities/Device');
const { withTransaction } = require('../../../../infrastructure/db');
const { DeviceRepository } = require('../../../application/ports/repositories/DeviceRepository');

class PostgresDeviceRepository extends DeviceRepository {
  async register(device, userId) {
    const deviceId = await withTransaction(userId, async (client) => {
      const result = await client.query(
        `SELECT device.fn_register_device($1::varchar, $2::varchar, $3::varchar, $4::varchar, $5::varchar, $6::decimal) AS device_id`,
        [device.code, device.name, device.type, device.manufacturer, device.model, device.alertThreshold]
      );
      return result.rows[0].device_id;
    });

    return new Device({ ...device, id: deviceId });
  }

  async findByUserId(userId) {
    const result = await withTransaction(userId, (client) => client.query(
      `SELECT DISTINCT d.device_id, d.code, d.name, d.type, d.manufacturer,
              d.model, d.umbral_alerta, d.status, d.firmware_version,
              d.last_connection_at
         FROM device.device d
         JOIN home.home_device hd ON hd.device_id = d.device_id
         JOIN home.home_user hu ON hu.home_id = hd.home_id
        WHERE hu.user_account_id = $1::uuid
          AND hd.status = 'Active'
        ORDER BY d.created_at DESC`,
      [userId]
    ));

    return result.rows.map((row) => new Device({
      id: row.device_id,
      code: row.code,
      name: row.name,
      type: row.type,
      manufacturer: row.manufacturer,
      model: row.model,
      alertThreshold: row.umbral_alerta,
      status: row.status,
      firmwareVersion: row.firmware_version,
      lastConnectionAt: row.last_connection_at
    }));
  }
}

module.exports = { PostgresDeviceRepository };
