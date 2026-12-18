module.exports = {
    createExpense : async(req, res) => {
        try{
            const description = req.body.description;
            if(typeof req.body.amount !== "number"){return res.status(400).json({message : "basd request"})}
            const amount = Number(req.body.amount);
            if(typeof(description) !== "string" || description.trim().length === 0 ||
            !Number.isInteger(amount * 100) || amount <= 0 || description.length > 255  || !Number.isFinite(amount)){
                return res.status(400).json({message : "bad request"})}
            
            const userId = req.user.id;
            const groupId = req.body.group_id;
            
            const newExpenseId = await expenseModel.create(groupId, userId, description, amount)
            const newExpense = expensesModel.findById(newExpenseId)
            return res.status(201).json({ newExpense })

        }
        catch(err){
            return res.status(500).json({message : "internal server errror"})
        }
    },
}