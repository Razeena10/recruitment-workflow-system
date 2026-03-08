const Project = require("../models/Project")

exports.createProject = async(req,res)=>{

const {type,trainings} = req.body

if(type==="Onsite" && trainings.length < 2){

return res.status(400).json({
error:"Onsite projects must have at least 2 trainings"
})

}

const project = await Project.create(req.body)

res.json(project)

}