const db = require(mysql2/proise)

module.exports = {
    create : async(groupId,userId,description,amount )=> {
        try{
        const [result] = await db.query(
            "INSERT INTO expenses(group_id,user_id,description,amount) values(?,?,?,?)", [groupId, userId,description,amount])

            return result.insertId
        }
        catch(err){
            throw err;
        }
    },

    findById : async (id) => {
        try{
            // [result] for destructuring the query resutlt
            const [result] = await db.query("SELECT * FROM expenses where id = ?",[id])
            return result
        }
        catch(err){
            throw err;
        }
    }
}