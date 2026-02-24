const db = require("../db/mysql");


async function getCommentsByTicketId(ticketId) {
  const [data] = await db.query("SELECT * FROM comments WHERE ticket_id = ? ORDER BY created_at DESC", [ticketId]);
  return data;
}


async function getCommentById(id) {
  const [data] = await db.query("SELECT * FROM comments WHERE id = ?", [id]);
  return data[0];
}


async function createComment(commentData) {
  const [data] = await db.query(
    "INSERT INTO comments (ticket_id, user_id, content) VALUES (?, ?, ?)",
    [commentData.ticket_id, commentData.user_id, commentData.content]
  );
  return data.insertId;
}


async function updateComment(id, content) {
  const [data] = await db.query(
    "UPDATE comments SET content = ? WHERE id = ?",
    [content, id]
  );
  return data.affectedRows;
}


async function deleteComment(id) {
  const [data] = await db.query("DELETE FROM comments WHERE id = ?", [id]);
  return data.affectedRows;
}

module.exports = {
  getCommentsByTicketId,
  getCommentById,
  createComment,
  updateComment,
  deleteComment
};
