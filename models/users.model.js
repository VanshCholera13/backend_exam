const db = require("../db/mysql");

async function getall_useer(){
    const [data,fields]= await db.query("SELECT * FROM users"); 
    return data;
  }
async function getByID_user(id){
    const [data,fields]= await db.query("SELECT * FROM users WHERE id=?", [id]); 
    return data[0];
  }
async function insert_user(formdata){
    const [data,fields]= await db.query("INSERT INTO users (name,email,password,role_id) VALUES (?,?,?,?)", [formdata.name,formdata.email,formdata.password,formdata.role_id]);
    return data.insertId;
  }
async function update_user(id,formdata){
    const [data,fields]= await db.query("UPDATE users SET name=?, email=?, password=?, role_id=? WHERE id=?", [formdata.name,formdata.email,formdata.password,formdata.role_id,id]);
    return data.affectedRows;
  }
async function delete_user(id){
    const [data,fields]= await db.query("DELETE FROM users WHERE id=?", [id]);
    return data.affectedRows;
  }
async function login(email,password){
    const [data,fields]= await db.query(
      "SELECT * FROM users WHERE email=? AND password=?", 
      [email,password]
    );
    return data[0];
  }

module.exports={
    getall_useer,
    getByID_user,
    insert_user,
    update_user,
    delete_user,
    login,
};