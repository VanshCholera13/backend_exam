const express = require('express');
const routerComments = express.Router();
const commentService = require('../services/comments.service');
const { verifyToken, authorizeRole } = require('../middleware/auth');

routerComments.patch('/:id', verifyToken, async (req, res) => {
  const { content } = req.body;
  if (!content) {
    return res.send();
  }
  
  const result = await commentService.updateComment(req.params.id, content, req.user);
  if (result === 0) {
    return res.send();
  }
  
  res.send();
});

routerComments.delete('/:id', verifyToken, async (req, res) => {
  const result = await commentService.deleteComment(req.params.id, req.user);
  if (result === 0) {
    return res.send();
  }
  
  res.send();
});

module.exports = routerComments;