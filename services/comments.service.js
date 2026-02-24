const commentModel = require("../models/comments.model");
const ticketModel = require("../models/ticket.model");

async function getCommentsByTicketId(ticketId, user) {
  const data = await commentModel.getCommentsByTicketId(ticketId);
  return data;
}

async function createComment(ticketId, content, user) {
  const commentData = {
    ticket_id: ticketId,
    user_id: user.id,
    content: content
  };
  const data = await commentModel.createComment(commentData);
  return data;
}

async function updateComment(commentId, content, user) {
  const data = await commentModel.updateComment(commentId, content);
  return data;
}

async function deleteComment(commentId, user) {
  const data = await commentModel.deleteComment(commentId);
  return data;
}

module.exports = {
  getCommentsByTicketId,
  createComment,
  updateComment,
  deleteComment
};
