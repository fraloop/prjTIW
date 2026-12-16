const groupModel = require("../models/groupModel");
module.exports = {
   getGroupById : async(req,res) => {
    try{
        const id = Number(req.params.id)
        if(!Number.isInteger(id)||id <= 0) {return res.status(400).json({message : "Bad Requests"})}
        const group = await groupModel.findById(id);
        if(group == null ) {return res.status(404).json({message : "Group Not found"})}
        return res.status(200).json({ group})
        }catch(err){ return res.status(500).json({message : "Internal server error"})
    }},

    getAllGroups : async(req,res) => {
        try{
            const groups = await groupModel.findAll();
            //it uselss to check if groups.length is empty bc we'll return HTTP Status Code 200 in both cases
            //if(groups.length === 0) {return res.status(404).json({message : "Group Not Found"})}
            return res.status(200).json({groups})

        }catch(err){return res.status(500).json({message : "Internal server Error"})}
    },
    //getGroupByName
    getGroupByName : async (req, res) => {
        try{
            const group = await groupModel.findByName(req.params.name);
            if(group.length === 0){return res.status(404).json({message : "Group not found!"})}
            return res.status(200).json(group)
        }catch(err){return res.status(500).json({error: err.message})}
    },

    getGroupByOwnerId : async(req,res) => {
        try{
            const id = Number(req.params.id)
            if(!Number.isInteger(id) || id <= 0) {return res.status(400).json({message : "Bad request"})}
            const group = await groupModel.findByOwnerId(id)
            if(group.length === 0){return res.status(404).json({message : "Group not found"})}
            return res.status(200).json({ group })
        }catch(err){return res.status(500).json({message : "internal server error "})}
    },
    //createGroup
    //can exists more groups, all created by an owner, with same names.
    createGroup : async(req,res) => {
        try{
            if(typeof req.body.name !== "string") {return res.status(400).json({message : "Bad request"})}
            const name = req.body.name.trim()
            const created_by_id = Number(req.body.created_by_id);
            if(!name || !created_by_id || created_by_id <= 0 || !Number.isInteger(created_by_id)) {return res.status(400).json({message: "Bad request, probably some required fields are missing"})}
            //new const called as groupId bc the model function (create) return the ID of the new created Group, wil lbe used for the getById function
            const newGroupId = await groupModel.create({name, created_by_id})
            const newGroup = await groupModel.findById(newGroupId)

            if(newGroup === null){return res.status(500).json({message : "Internal server Error"})}
            return res.status(201).json({newGroup});
        }catch(err){
            switch(err.code){
                case "ER_NO_REFERENCED_ROW_2" : 
                    return res.status(400).json({message : "Bad Request, there's non valid foreign key"})
                case "ECONREFUSED":
                    return res.status(500).json({message : "DB connection has been refused"}) 
                case "ER_DUP_ENTRY":
                    return res.status(409).json({message : "Violated Unique constraint, duplicated datas"})
                default:
                    console.error("Error while creating group: ", err)
                    return res.status(500).json({message : "Internal Server Error"})} 
            }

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