const db = require('../config/db.js');

module.exports = {
    findAll : async () => {
    const [rows] = await db.query("SELECT * from users");
    return rows;
    },

    findById : async (id) => {
        const [rows] = await db.query("select * from users where id = ?", [id]);
        return rows[0];
    },

    findByEmail : async(email) => {
        const [rows] = await db.query('select * from users where email = ?', [email])
    },

    findIdByEmail : async(email) => {
        const [rows] = db.query('select id from users where email = ?', [email]);
        return rows[0];
    },

    create : async ({nickname, email, passwordHash}) => {
        const [result] = await db.query("insert into users (nickname, email , passwordHash) values (?, ?, ?)", [user.nickname, user.email, user.passwordHash]);
        return result[0];
     },

     update : async ( id, {nickname, email, passwordHash} ) => {
        if(exists(id)){
            const result = await db.query("update users set nickname = ?, email = ?, passwordHash = ? where id = ?", [ nickanme, email , passwordHash, id]);
            return result;
        }
        throw new Error(`User with id ${id} does not exist`);
    },

     delete : async (id) => {
        const result = await db.query("delete from users where id = ?", [id]);
        return result;
     },

     deleteByEmail: async (email) => {
        const result = await db.query('delete from users where email = ?', [email]);
     },

     exists : async (id) => {
        const [rows] = await db.query("select * from users where id = ?", [id]);
        return rows.length > 0;
     }

}