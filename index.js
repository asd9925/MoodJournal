// let express = require('express');

//Install and load lowdb
import express from 'express';
import { Low } from 'lowdb';
import {JSONFile} from 'lowdb/node';
import bodyParser from 'body-parser';

let app = express();

//Connect to database
let defaultData = { moodTrackerData:[] };
let adapter = new JSONFile('db.json');
let db = new Low(adapter,defaultData);

//Send information from consolse to server(terminal)
//let bodyParser = require('body-parser');
app.use(bodyParser.json());

//Store information
app.use(bodyParser.json());
let moodTracker = [];

//Add route listening for POST request
app.post('/Mood', (request,response) =>{
    console.log(request.body);
    let currentDate = Date();
    let obj = {
        date: currentDate,
        mood: request.body.mood
    }
        // moodTracker.push(obj);
        // console.log(moodTracker);

        //Add value to the database
        db.data.moodTrackerData.push(obj);
        db.write()
        .then(() => {
            response.json({task: 'success'});
        })
})


// app.get('/', (request,response) => {
//     response.send('This is the main page');
// });

app.use('/', express.static('public'));

app.get('/getMood', (request,response) => {
    // let obj = {data : moodTracker}
    db.read()
    .then(() => {
        let obj = {data: db.data.moodTrackerData}
        response.json(obj)
    });
});

app.listen(3000,() => {
    console.log('Listening at localhost:3000')
});