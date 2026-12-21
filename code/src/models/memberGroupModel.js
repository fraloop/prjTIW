const db = require("../config/db.js")
module.exports = {
    getRole : async(userId, groupId) =>{
        const [result] = await db.query("SELECT role FROM members_group WHERE user_id = ? AND group_id = ?", [userId, groupId])
        return result[0]?.role ?? null;
    }
}