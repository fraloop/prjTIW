const groupModel = require("../models/groupModel");
module.exports = {
    getGroupById : async(req,res) => {
        try{
            const id = req.params.id;
            if(!Number.isInteger(id) || id <= 0){return res.status(400)}
            const group = await groupModel.findById(id)
            if(group[0] == null || group[0] == undefined){ res.status(404).json({error : "Not found"}) }
            else { res.status(200).json({message : group})}
        }catch(err){ return res.json({message : 'error message: ' + err.message})}
    },
    //getGroupByName
    getGroupByName : async (req, res) => {
        try{
            const name = await groupModel.findByName(req.params.name);
            if(!name){res.status(404).json({message : "Group not found!"})}
            return res.status(200).json(name)
        }catch(err){return res.json({message: "error message: "+ err.message})}
    },
    //createGroup
    //can exists more groups, all created by an owner, with same names.
    createGroup : async(req,res) => {
        try{
            const name = req.body.name;
            const created_by_id = req.body.created_by_id;
            if(!name || !created_by_id) {return res.status(400).json({message: "Missing required fields"})}
            const newGroup = await groupModel.create({name, created_by_id})
            return res.status(200).json({newGroup});
        }catch(err){return res.status(500).json({message : err.message})} 
    },
        //updateGroup
    updateGroup : async(req,res) => {
        try{
            const group = await groupModel.exists(req.params.id);
            if(!group) {return res.status(404).json({message :`Group with id ${req.params.id} not found` })}
            const {name, created_by_id} = req.body
            const updatedUser = await groupModel.update(req.params.id , {name, created_by_id})
            return res.status(200).json(updatedUser);
        }catch(err){return res.status(500).json({message: err.message})}
    },
    //deleteGroup
    deleteGroup : async(req,res) => {
        try{
            const group = await groupModel.exists(req.params.id);
            if(!group) {return res.status(404).json({message : "Group not found"})}
            await groupModel.delete(req.params.id);
            return res.status(200)
        }catch(err){return res.status(500).json({message : err.message})}
        }

}