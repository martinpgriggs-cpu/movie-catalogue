["No","No","The Incomer",2026,"Action","G:","1080p","No","None","EAC3","2.20",""],
["No","No","The Man with the Bag",2026,"Comedy","G:","1080p","No","None","EAC3","2.46",""],
["No","No","Mojave",2015,"Thriller","G:","1080p","No","None","AAC","1.55",""],
["No","No","Palmer",2021,"Drama","G:","1080p","No","None","AAC","1.85",""],
["No","No","Rose of Nevada",2025,"Drama","G:","1080p","No","None","AAC","1.62",""],
["No","No","Stickmen",2001,"Comedy","G:","1080p","No","None","AAC Stereo","1.45",""],
["No","No","The Swedish Connection",2026,"Action","G:","1080p","No","None","AAC Dual Audio","1.55",""],
["No","No","A Talent For Murder",2026,"Thriller","G:","1080p","No","None","EAC3","1.87",""],
["No","No","True History of the Kelly Gang",2019,"Crime Thriller","G:","1080p","No","None","AAC","2.09",""],
["No","No","Whalefall",2026,"Drama","G:","1080p","No","None","AAC","1.50",""],

["No","No","Jurassic World: Rebirth (1080p)",2025,"Science Fiction","F:","1080p","No","None","EAC3","2.13",""],
["No","No","Jurassic World: Rebirth (2160p)",2025,"Science Fiction","F:","2160p","No","HDR10+","Atmos","20.99",""],
["No","No","Black Doves",2024,"Thriller","G:","1080p","No","None","EAC3 Atmos","",""]

];

function render(){

const q =
document.getElementById('search')
.value.toLowerCase();

const cat =
document.getElementById('category')
.value;

const output =
document.getElementById('movies');

output.innerHTML='';

movies
.filter(m => {

const matchTitle =
m[2]
.toLowerCase()
.includes(q);

const matchCat =
!cat ||
m[4]===cat;

return matchTitle &&
matchCat;

})

.forEach(movie=>{

const card =
document.createElement('div');

card.className='movie';

card.innerHTML=`

<div class="title">
${movie[2]}
</div>

<div>

${movie[4]
? `<span class="tag">${movie[4]}</span>`
: ''}

${movie[6]
? `<span class="tag">${movie[6]}</span>`
: ''}

${movie[9]
? `<span class="tag">${movie[9]}</span>`
: ''}

</div>

<div class="small">

<b>Owned:</b>
${movie[0]||'-'}<br>

<b>Watched:</b>
${movie[1]||'-'}<br>

<b>Year:</b>
${movie[3]||'-'}<br>

<b>Category:</b>
${movie[4]||'-'}<br>

<b>Drive:</b>
${movie[5]||'-'}<br>

<b>Resolution:</b>
${movie[6]||'-'}<br>

<b>IMAX:</b>
${movie[7]||'-'}<br>

<b>HDR:</b>
${movie[8]||'-'}<br>

<b>Audio:</b>
${movie[9]||'-'}<br>

<b>File Size:</b>
${movie[10]||'-'} GB<br>

<b>Notes:</b>
${movie[11]||'-'}

</div>
`;

output.appendChild(card);

});

}

document
.getElementById('search')
.addEventListener(
'input',
render
);

document
.getElementById('category')
.addEventListener(
'change',
render
);

render();

if('serviceWorker' in navigator){

navigator
.serviceWorker
.register(
'service-worker.js'
)
.catch(()=>{});

}

</script>

</body>
</html>
