const { ConsumptionSummary } = require('../../../domain/entities/ConsumptionSummary');
const { withTransaction } = require('../../../../infrastructure/db');

class PostgresConsumptionRepository {
  async calculateSummary({ userId, homeId, from, to }) {
    const result = await withTransaction(userId, (client) => client.query(
      `SELECT * FROM consumption.fn_calculate_consumption($1::uuid, $2::date, $3::date)`,
      [homeId, from, to]
    ));
    const row = result.rows[0] || {};
    return new ConsumptionSummary({
      homeId,
      from,
      to,
      totalM3: row.total_m3,
      totalLiters: row.total_liters,
      totalCost: row.total_cost,
      readingCount: row.reading_count
    });
  }
}

module.exports = { PostgresConsumptionRepository };
