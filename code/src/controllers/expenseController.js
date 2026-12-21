const memberGroupModel = require("../models/memberGroupModel")
const expenseModel = require("../models/expenseModel")

module.exports = {
    createExpense : async(req, res) => {
        try{
            if(typeof req.body.amount !== "number" ||  typeof(req.body.description) !== "string"){return res.status(400).json({message : "bad request"})}
            const amount = Number(req.body.amount);
            const description = req.body.description.trim();

            if(description.length === 0 ||
            !Number.isInteger(amount * 100) || amount <= 0 || description.length > 255  || !Number.isFinite(amount)){
                return res.status(400).json({message : "bad request"})}
            
            const userId = req.user.id;
            const groupId = req.body.group_id;
            
            const newExpenseId = await expenseModel.create(groupId, userId, description, amount)
            const newExpense = await expenseModel.findById(newExpenseId)

            if(newExpense == null) {return res.status(500).json({messge : "Internal server error"})}
            
            return res.status(201).json({ newExpense })

        }
        catch(err){
            return res.status(500).json({message : "internal server error"})
        }
    },

    getAll : async(req,res) => {
        try{
            //checks on groupId : [type, not null , bigger than 0 , findAll not null]
            const groupId = Number(req.params.group_id)
            // NaNa values will pass this check : NaN !== null, so we can Check with Number.isInteger
            if(! Number.isInteger(groupId) || groupId <= 0) {return res.status(400).json({message : "bad request!"})}

            const findall = await expenseModel.findAll(groupId)
            return res.status(200).json({ findall })
        }
        catch(err){
            console.error("Error while retriving expenses : ", err);
            return res.status(500).json({message : "Internal server error"});
        }
    },

    deleteExpense : async (req,res) => {
        try{
            const expenseId = Number(req.params.id)
            if(! Number.isInteger(expenseId)|| expenseId <= 0){return res.status(400).json({message : "Bad Request"})}
            
            const expense = await expenseModel.findById(expenseId)
            if(expense == null){return res.status(404).json({message : "Not found"})}
        
            //owner or admin check, possible 403
        if(expense.user_id !== req.user.id) {//not owner;
            const role = await memberGroupModel.getRole(req.user.id , expense.group_id)
            if(role !== "ADMIN") {//not admin;
                return res.status(403).json({message : "Forbidden"})
            }
        }

        const deleted = await expenseModel.deleteById(expenseId)
        if(deleted) {return res.status(204).end()}
        return res.status(404).json({message : "not Found"})


        

        }catch(err){return res.status(500).json({message: "Internal server error"})}

    }

    
}