const {createPool}=require('mysql2/promise');

const db = createPool({
    host:'localhost',
    user:'root',
    password:'',
    database:'ticket_system'
})

module.exports=db;