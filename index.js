//node_with_mongo

const express = require('express');

const app = express();
const fs = require('fs');
const mongoose = require('mongoose');
const PORT = 8000;
const {connectMongoDb} = require('./connection');

const userRouter = require('./routes/user');
const userModel = require('./models/user');

//Connect
const dbURI = 'mongodb://127.0.0.1:27017/sultandb'; 

const {logReqRes} = require('./middlewares');

connectMongoDb(dbURI).then(() => console.log('MongoDB connected successfully!')).catch(err => console.error('MongoDB connection error:', err));

// MiddleWare
app.use( express.urlencoded({extended: false}) );

// New MiddleWare

app.use( logReqRes('log.txt') );

app.use((req, res, next) => {
	console.log(`Middleware 1 Name is ${req.myNewUser}`);
	next();
});

app.use('/api/users', userRouter);

app.listen(PORT,() => {
	console.log('Server Started');
});

/*
	first_name:LA
	last_name:Knight
	email:lak@gmail.com
	job_title:Full Stack Developer
	gender:Male
*/