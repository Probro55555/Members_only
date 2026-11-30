const bcrypt = require("bcryptjs");

const pool = require("./pool");

async function add_user (first,last,username,password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query("Insert into users (first_name,last_name,username,user_password) VALUES ($1,$2,$3,$4)",
        [first,last,username,hashedPassword],

    );

}

async function update_membership(userid) {
    
    await pool.query("Update users set mem_status = True where user_id = $1",[userid]);
    

}

async function create_message(userid,title,text) {
    await pool.query("Insert into messages(title,message_text,user_id) Values ($1,$2,$3)",[title,text,userid]);
}

async function get_messages() {
    const {rows}  = await pool.query("select * from messages inner join users on users.user_id = messages.user_id");
    return rows;
}

async function delete_message(message_id) {
    await pool.query("delete from messages where message_id = $1",[message_id]);
}

module.exports = {
    add_user,
    update_membership,
    create_message,
    get_messages,
    delete_message
};