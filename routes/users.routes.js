const exppress = require('express');
const { getallusers , getuserbyid , insertuser, updateuser, deleteuser, loginuser} = require('../services/users.service');
const { verifyToken, authorizeRole } = require('../middleware/auth');
const routerUser = exppress.Router();
const app= exppress();


routerUser.post('/login', async(req, res) => {
  const { email, password } = req.body;
  const data = await loginuser(email, password);
  res.send(data);
});


routerUser.get('/', verifyToken, authorizeRole('MANAGER', 'SUPPORT'), async (req, res) => {
  const data = await getallusers();
  res.send(data);
});


routerUser.get('/:id', verifyToken, async (req, res) => {
  if (req.user.id != req.params.id && req.user.role_name !== 'MANAGER') {
    return res.send({ message: 'Access denied' });
  }
  const data = await getuserbyid(req.params.id);
  res.send(data);
});


routerUser.post('/', verifyToken, authorizeRole('MANAGER'), async(req, res) => {
  const data = await insertuser(req.body);
  res.send(data);
});


routerUser.patch('/:id', verifyToken, async (req, res) => {
  if (req.user.id != req.params.id && req.user.role_name !== 'MANAGER') {
    return res.send({ message: 'Access denied' });
  }
  const data = await updateuser(req.params.id,req.body);
  res.send("Updated ID: "+data); 
});


routerUser.delete('/:id', verifyToken, authorizeRole('MANAGER'), async (req, res) => {
  const data = await deleteuser(req.params.id);
  res.send(data);
});

module.exports = routerUser;