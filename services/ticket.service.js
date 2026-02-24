const ticketModel = require("../models/ticket.model");

async function getTickets(user) {
  if (user.role_name === 'MANAGER') {
    const data = await ticketModel.getAllTickets();
    return data;
  } else if (user.role_name === 'SUPPORT') {
    const data = await ticketModel.getTicketsAssignedTo(user.id);
    return data;
  } else if (user.role_name === 'USER') {
    const data = await ticketModel.getTicketsByUserId(user.id);
    return data;
  }
}

async function getTicketById(id) {
  const data = await ticketModel.getTicketById(id);
  return data;
}

async function createTicket(ticketData, userId) {
  const newTicket = {
    title: ticketData.title,
    description: ticketData.description,
    priority: ticketData.priority,
    status: 'open',
    created_by: userId
  };
  const data = await ticketModel.createTicket(newTicket);
  return data;
}

async function assignTicket(ticketId, assignToUserId) {
  const data = await ticketModel.assignTicket(ticketId, assignToUserId);
  return data;
}

async function updateTicketStatus(ticketId, status) {
  const data = await ticketModel.updateTicketStatus(ticketId, status);
  return data;
}

async function deleteTicket(id) {
  const data = await ticketModel.deleteTicket(id);
  return data;
}

module.exports = {
  getTickets,
  getTicketById,
  createTicket,
  assignTicket,
  updateTicketStatus,
  deleteTicket
};
