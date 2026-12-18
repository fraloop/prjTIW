const db = require("../confing/db.js")
module.exports = {
    findAll : async () =>{
        const [rows] = await db.query("select * from expense_groups");
        return rows;
    },

    findById : async(id) => {
        const [result] = await db.query('select * from expense_groups where id = ?', [id])
        return result[0] ?? null; 
    },

    findByOwnerId : async(created_by_id) => {
        const [result] = await db.query('select * from expense_groups where created_by_id = ?', [created_by_id]);
        return result;
    },

    findByName : async(name) => {
        const [result] = await db.query("SELECT * FROM expense_groups where name = ?", [name]);
        return result;
    },

    exists : async(id) => {
        const [result] = await db.query('select * from expense_groups where id = ?', [id]);
        return result.length > 0;
    },

    existsByOnwerAndName : async(created_by_id, name) => {
        const [result] = await db.query('select * from expense_groups where created_by_id = ? and name = ? ', [created_by_id,name])
        return result.length > 0;

    },

    create : async ({name, created_by_id}) => {
        const connection = await db.getConnection()
        try{
            await connection.beginTransaction()
            const [result] = await connection.query("insert into expense_groups(name, created_by_id) values ( ?, ?)", [name,created_by_id]);
            const [result2] = await connection.query("INSERT INTO members_group(user_id, group_id, role) values ( ? , ? , 'ADMIN' )", [created_by_id, result.insertId])
            await connection.commit();

           // return {groupId : result.insertId, adminId: result2.insertId};
           //for now there's no reason to use the meberId in memberController so I'll return only the groupId (insertId)
           return result.insertId;
        }catch(err){
            await connection.rollback()
            throw err;
        }
        finally{
            connection.release();
        }
    },

    update : async(id, {name, created_by_id}) => {
        if(await this.exists(id)){
            const result = await db.query("update expense_groups set name = ?, created_by_id = ? where id = ?", [ name, created_by_id, id]);
            return result;
        }
    },

    delete : async(id) => {
        const [result] = await db.query('delete from expense_groups where id = ? ', [id])
        return result;
    },

    //cusotom methods

    isMember : async (user_id, group_id) => {
        const [result] = await db.query(
            "SELECT * FROM members_group WHERE user_id = ? and group_id = ?", [user_id, group_id])
        return result.length > 0;
    }
}