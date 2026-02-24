const db = require("../db/mysql");

// Get all tickets
async function getAllTickets() {
  const [data] = await db.query("SELECT * FROM tickets");
  return data;
}

// Get tickets by user ID (for users to see their own tickets)
async function getTicketsByUserId(userId) {
  const [data] = await db.query("SELECT * FROM tickets WHERE created_by = ?", [userId]);
  return data;
}


async function getTicketsAssignedTo(userId) {
  const [data] = await db.query("SELECT * FROM tickets WHERE assigned_to = ?", [userId]);
  return data;
}


async function getTicketById(id) {
  const [data] = await db.query("SELECT * FROM tickets WHERE id = ?", [id]);
  return data[0];
}


async function createTicket(ticketData) {
  const [data] = await db.query(
    "INSERT INTO tickets (title, description, priority, status, created_by) VALUES (?, ?, ?, ?, ?)",
    [ticketData.title, ticketData.description, ticketData.priority, ticketData.status || 'open', ticketData.created_by]
  );
  return data.insertId;
}


async function assignTicket(ticketId, userId) {
  const [data] = await db.query(
    "UPDATE tickets SET assigned_to = ? WHERE id = ?",
    [userId, ticketId]
  );
  return data.affectedRows;
}


async function updateTicketStatus(ticketId, status) {
  const [data] = await db.query(
    "UPDATE tickets SET status = ? WHERE id = ?",
    [status, ticketId]
  );
  return data.affectedRows;
}

async function deleteTicket(id) {
  const [data] = await db.query("DELETE FROM tickets WHERE id = ?", [id]);
  return data.affectedRows;
}

module.exports = {
  getAllTickets,
  getTicketsByUserId,
  getTicketsAssignedTo,
  getTicketById,
  createTicket,
  assignTicket,
  updateTicketStatus,
  deleteTicket
};
