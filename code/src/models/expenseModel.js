const db = require("../confing/db.js")

module.exports = {
    create : async(groupId,userId,description,amount )=> {
        
        const [result] = await db.query(
            "INSERT INTO expenses(group_id,user_id,description,amount) values(?,?,?,?)", [groupId, userId,description,amount])

            return result.insertId;
        
       
    },

    findById : async (id) => {
       
            // [result] for destructuring the query resutlt.The destructred array containt many rows, use the result [0] to access the first row . 
            const [result] = await db.query("SELECT * FROM expenses where id = ?",[id])
            return result[0] ?? null;
        
       
    },

    findAll : async(groupId) => {
        const [result] = await db.query("SELECT * FROM expenses WHERE group_id = ?", [groupId]);

        return result;
    },

    deleteById : async(id) => {
        const [result] = await db.query("DELETE FROM expenses WHERE id = ?",[id])
        
        return result.affectedRows > 0
    }
}