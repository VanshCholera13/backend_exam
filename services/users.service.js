const { getall_useer , getByID_user, insert_user, update_user, delete_user, login, getRoleById } = require("../models/users.model");

async function getallusers() {
    const data = await getall_useer();
    return data;
  }
 async function getuserbyid(id) {
   const data = await getByID_user(id);
    return data;
  }
async function insertuser(formdata) {
    const data = await insert_user(formdata);
    return data;
  }
async function updateuser(id,formdata) {
    const data = await update_user(id,formdata);
    return data;
  }
async function deleteuser(id) {
    const data = await delete_user(id);
    return data;
  }
async function loginuser(email, password) {
    const user = await login(email, password);
    if (!user) {
      throw new Error('Invalid email or password');
    }}
 module.exports={
    getallusers,
    getuserbyid,
    insertuser,
    updateuser,
    deleteuser,
    loginuser
};