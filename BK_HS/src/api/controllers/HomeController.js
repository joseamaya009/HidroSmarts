const { HomeResponse } = require('../../core/application/dtos/responses/HomeResponse');
const { CreateHomeRequest } = require('../../core/application/dtos/requests/CreateHomeRequest');
const { HomeMemberResponse } = require('../../core/application/dtos/responses/HomeMemberResponse');
const { AddHomeMemberRequest } = require('../../core/application/dtos/requests/AddHomeMemberRequest');
const { ChangeHomeMemberRoleRequest } = require('../../core/application/dtos/requests/ChangeHomeMemberRoleRequest');
const { AnswerHomeMembershipRequest } = require('../../core/application/dtos/requests/AnswerHomeMembershipRequest');
const { HomeMembershipRequestResponse } = require('../../core/application/dtos/responses/HomeMembershipRequestResponse');

class HomeController {
  constructor({ createHome, listUserHomes, getHome, listHomeMembers, addHomeMember, changeHomeMemberRole, removeHomeMember, requestHomeMembership, answerHomeMembership, listHomeMembershipRequests }) {
    this.createHome = createHome;
    this.listUserHomes = listUserHomes;
    this.getHome = getHome;
    this.listHomeMembers = listHomeMembers;
    this.addHomeMember = addHomeMember;
    this.changeHomeMemberRole = changeHomeMemberRole;
    this.removeHomeMember = removeHomeMember;
    this.requestHomeMembership = requestHomeMembership;
    this.answerHomeMembership = answerHomeMembership;
    this.listHomeMembershipRequests = listHomeMembershipRequests;
  }

  async create(req, res) {
    const input = CreateHomeRequest.fromRequest(req.body);
    const home = await this.createHome.execute({
      userId: req.user.id,
      ...input
    });

    res.status(201).json({ data: HomeResponse.fromEntity(home) });
  }

  async list(req, res) {
    const homes = await this.listUserHomes.execute(req.user.id);
    res.json({ data: homes.map(HomeResponse.fromEntity) });
  }

  async get(req, res) {
    const home = await this.getHome.execute({ userId: req.user.id, homeId: req.params.homeId });
    res.json({ data: HomeResponse.fromEntity(home) });
  }

  async members(req, res) {
    const members = await this.listHomeMembers.execute({ userId: req.user.id, homeId: req.params.homeId });
    res.json({ data: members.map(HomeMemberResponse.fromRow) });
  }

  async addMember(req, res) {
    const input = AddHomeMemberRequest.fromRequest(req.body);
    const member = await this.addHomeMember.execute({
      userId: req.user.id,
      homeId: req.params.homeId,
      ...input
    });
    res.status(201).json({ data: HomeMemberResponse.fromRow(member) });
  }

  async changeMemberRole(req, res) {
    const input = ChangeHomeMemberRoleRequest.fromRequest(req.body);
    const member = await this.changeHomeMemberRole.execute({
      userId: req.user.id,
      homeId: req.params.homeId,
      memberUserId: req.params.memberUserId,
      ...input
    });
    res.json({ data: HomeMemberResponse.fromRow(member) });
  }

  async removeMember(req, res) {
    await this.removeHomeMember.execute({ userId: req.user.id, homeId: req.params.homeId, memberUserId: req.params.memberUserId });
    res.status(204).send();
  }

  async requestMembership(req, res) {
    const request = await this.requestHomeMembership.execute({ userId: req.user.id, homeId: req.params.homeId });
    res.status(201).json({ data: HomeMembershipRequestResponse.fromRow(request) });
  }

  async answerMembership(req, res) {
    const input = AnswerHomeMembershipRequest.fromRequest(req.body);
    const request = await this.answerHomeMembership.execute({ userId: req.user.id, requestId: req.params.requestId, ...input });
    res.json({ data: HomeMembershipRequestResponse.fromRow(request) });
  }

  async listMembershipRequests(req, res) {
    const requests = await this.listHomeMembershipRequests.execute({ userId: req.user.id, homeId: req.params.homeId });
    res.json({ data: requests.map(HomeMembershipRequestResponse.fromRow) });
  }
}

module.exports = { HomeController };
