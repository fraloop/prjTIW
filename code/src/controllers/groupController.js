const groupModel = require("../models/groupModel");
module.exports = {
    getGroupById : async(req,res) => {
        try{
            const group = await groupModel.findById(res.param.id)
            if(user){ res.status(200).json(user) }
            else { res.status(404).json({message : 'group not found'})}
    
        }catch(err){
            res.json({message : 'error message: ' + err.message})
        }


        //todo

}

}