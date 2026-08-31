const { ConsumptionSummaryRequest } = require('../../core/application/dtos/requests/ConsumptionSummaryRequest');
const { ConsumptionSummaryResponse } = require('../../core/application/dtos/responses/ConsumptionSummaryResponse');

class ConsumptionController {
  constructor({ getConsumptionSummary }) {
    this.getConsumptionSummary = getConsumptionSummary;
  }

  async summary(req, res) {
    const input = ConsumptionSummaryRequest.fromRequest(req.query);
    const summary = await this.getConsumptionSummary.execute({ userId: req.user.id, ...input });
    res.json({ data: ConsumptionSummaryResponse.fromEntity(summary) });
  }
}

module.exports = { ConsumptionController };
