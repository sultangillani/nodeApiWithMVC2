const User = require('../models/user');

async function handleGetAllUsers(req,res){
	const allDbUsers = await User.find({});
	res.setHeader('X-MyName','Sultan Gillani');
	
	//Start with X- Means it's a custom Header. 
	return res.json(allDbUsers);
}

async function handleGetUserById(req,res){
	const user = await User.findById(req.params.id);
	if (!user) return res.status(404).json({ status: 'error', message: 'User not found' });
	return res.json(user);
}

async function handleUpdateUserById(req,res){
	const id = Number(req.params.id);
	const body = req.body;
	
	const result = await User.findByIdAndUpdate(req.params.id, {
		firstName: body.first_name,
		lastName: body.last_name,
		email: body.email,
		gender: body.gender,
		jobTitle: body.job_title
	});
	
	return res.json({ status: 'success', response: result });
}

async function handleDeleteUserById(req,res){
	const user = await User.findById(req.params.id);
	const result = await User.findByIdAndDelete(req.params.id);
	
	return res.json({ status: 'success', response: result, id: req.params.id });
}

async function handleCreateNewUser(req,res){
	//Todo Create User Request
	const body = req.body;
	
	const result = await User.create({
		firstName: body.first_name,
		lastName: body.last_name,
		email: body.email,
		gender: body.gender,
		jobTitle: body.job_title
	});
	
	console.log(result);
	
	return res.status(201).json({status: 'success', id: result._id })
}

module.exports = {
	handleGetAllUsers,
	handleGetUserById,
	handleUpdateUserById,
	handleDeleteUserById,
	handleCreateNewUser
};