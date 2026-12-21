const { findById } = require('../models/expenseModel.js');
const { findAll } = require('../models/groupModel.js');
const userModel = require('../models/userModel.js');

module.exports = {
    getUserById : async (req, res) => { 
        try{
            const user = await userModel.findById(req.params.id);
            if(user){
                res.status(200).json(user);
            } else {
                res.status(404).json({message: `User with id ${req.params.id} not found`});
            }
        }catch(err){
            return res.status(500).json({message: err.message});
        }
    },

    getUserByEmail : async (req, res) => { 
        try{
            const user = await userModel.findById(req.params.email);
            if(user){
                res.status(200).json(user);
            } else {
                res.status(404).json({message: `User with email: ${req.params.id} not found`});
            }
        }catch(err){
            return res.status(500).json({message: err.message});
        }
    },

    createUser : async (req, res) => { 
        try{
            const {nickname,email, passwordHash} = req.body;
            if(!nickname || !email || !passwordHash){ return res.status(400).json({message: "Missing required fields"}); }

            const newUser = await userModel.create(nickname, email, passwordHash);
            res.status(201).json(newUser);
        }catch(err){
            return res.status(500).json({message: err.message});
        }
    },

    updateUser : async (req, res) => {
        try{
            const user = await userModel.findById(req.params.id);
            if(!user){ return res.status(400).json({message: `User with id ${req.params.id} not found`}); }

            const {nickname, email, passwordHash} = req.body;
            if(!nickname || !email || !passwordHash){ return res.status(400).json({message: 'Missing required fields'})}

             const updatedUser = await userModel.update(req.params.id, req.body);
             res.status(200).json(updatedUser);

        }catch(err){
            return res.status(500).json({message: err.message});
        }
    },

    updateChangesValidator : (originalList, newList) => {
        const updateList ={};
        for(i = 0; i<originalList.length ; i++){
            if(originalList[i] == newList[i]){updateList[i] = originalList[i]}
            else{updateList[i] = newList[i]}
        }
        return updateList;
        
    },

    updateUser: async(req,res) => {
        try{
            const userId = req.user.id;
            if(Number.isInteger(userId) || userId <= 0){return res.status(500).json({message : "internal server error, id validation"})};
            const user = userModel.findById(userId);
            if(user == null ){res.status(500).json({message : "Internal server error"})}
            const oldList = [user.nickaname, user.email, user.passwordHash]
            const newList = [req.body.nickaname, req.body.email, req.body.passwordHash]
            const updatedList = this.updateChangesValidator(oldList, newList);
            const updatedId = userModel.update(userId,updatedList[0], updatedList[1],updatedList[2] )
            const newUser = userModel.findById(updatedId)
            if (newUser == null ) {return res.status(500).json({message : "internal server error"})}
            return res.status(200).json({ newUser })

        }catch(err){
            return res.status(500).json({message : "Internal server error"});
        }
    },

    deleteUser : async (req,res) => {
        try{
            if(! await userModel.exists(req.params.id)){
                return res.status(404).json({message: `User with id ${req.params.id} not found`});
             }
                await userModel.delete(req.params.id);
                return res.json({message : "user deleted"})
            
        }catch(err){
            return res.status(500).json({message : err.message})
        }
    },
}


