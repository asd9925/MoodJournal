console.log('Hello from app.js')

window.addEventListener('load', () => {
    document.getElementById('button-mood').addEventListener('click',()=> {
        let Mood = document.getElementById('mood-tracker').value;
        console.log(Mood);

//Create object
let obj = {"mood": Mood}
//Stringify object (the data)
let jsonData = JSON.stringify(obj);
//Fetch to route Mood
fetch('/Mood',{
    method: 'POST',
    headers: {
        'Content-type': 'application/json'
    },
    body: jsonData
})
.then(response => response.json())
.then(data => {console.log(data)})

});

//Add event listener
document.getElementById('get-tracker').addEventListener('click', () => {
    //Get info on all moods so far
    fetch('/getMood')
    .then(response => response.json())
    .then(data => {
        document.getElementById("mood-info").innerHTML = ' ';
        console.log(data.data);
        for(let i=0; i<data.data.length; i++){
            let string = data.data[i].date + " : " + data.data[i].mood;
            let elt = document.createElement('p');
            elt.innerHTML = string;
            document.getElementById("mood-info").appendChild(elt)
        }
    })
})
});