const express = require('express');
const routerTicket = express.Router();
const ticketService = require('../services/ticket.service');
const commentService = require('../services/comments.service');
const { verifyToken, authorizeRole } = require('../middleware/auth');


routerTicket.get('/', verifyToken, authorizeRole('USER', 'MANAGER', 'SUPPORT'), async (req, res) => {
  const tickets = await ticketService.getTickets(req.user);
  res.send(tickets);
});

routerTicket.post('/', verifyToken, authorizeRole('USER', 'MANAGER'), async (req, res) => {
  const ticketId = await ticketService.createTicket(req.body, req.user.id);
  res.send({ ticketId });
});



routerTicket.get('/:id', verifyToken, async (req, res) => {
  const ticket = await ticketService.getTicketById(req.params.id);
  res.send(ticket);
});


routerTicket.patch('/:id/assign', verifyToken, authorizeRole('MANAGER', 'SUPPORT'), async (req, res) => {
  res.send();
});

routerTicket.patch('/:id/status', verifyToken, authorizeRole('MANAGER', 'SUPPORT'), async (req, res) => {
  res.send();
});

routerTicket.delete('/:id', verifyToken, authorizeRole('MANAGER'), async (req, res) => {
  res.send();
});

routerTicket.get('/:id/comments', verifyToken, async (req, res) => {
  const comments = await commentService.getCommentsByTicketId(req.params.id, req.user);
  res.send(comments);
});

module.exports = routerTicket;