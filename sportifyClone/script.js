console.log("Welcome to Spotify");
let audioElement=new Audio('/sportifyClone/1.mp3');

let songIndex=0;
let masterPlay=document.getElementById("play");
let progressBar=document.getElementById("progressBar");
let masterSongName=document.getElementById("masterSongName");
let gif=document.getElementById("newgif");
let songItems=Array.from(document.getElementsByClassName('songItem'));


//list of the item

let songs=[
    
        {songName:"Tum He Ho" , filepath:"/sportifyClone/1.mp3", fileCover:"/sportifyClone/song1.jpg"},
        {songName:"Saadha Huq" , filepath:"/sportifyClone/2.mp3", fileCover:"/sportifyClone/song2.jpg"},
        {songName:"Saaso ki mala pe" , filepath:"/sportifyClone/3.mp3", fileCover:"/sportifyClone/song3.jpg"},
        {songName:"aacha lgta haii" , filepath:"/sportifyClone/4.mp3", fileCover:"/sportifyClone/song4.jpg"},
        {songName:"peen loo" , filepath:"/sportifyClone/5.mp3", fileCover:"/sportifyClone/song5.jpg"},
        {songName:"Tu he mera" , filepath:"/sportifyClone/6.mp3", fileCover:"/sportifyClone/song6.jpg"},
        {songName:"bheegi bheegi" , filepath:"/sportifyClone/7.mp3", fileCover:"/sportifyClone/song7.jpg"},
        {songName:"bachna aa hasinoo" , filepath:"/sportifyClone/8.mp3", fileCover:"/sportifyClone/song8.jpg"},
    
]
songItems.forEach((element , i)=>{
    element.getElementsByTagName("img")[0].src=songs[i].fileCover;
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName;
 })

//handel play pause click

masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
        gif.style.opacity = 0;
    }
})


//listen to Event
audioElement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    progressBar.value=progress;
    
})

progressBar.addEventListener('change',()=>{
    audioElement.currentTime=progressBar.value*audioElement.duration/100;

})

const makeAllPlay=()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');

    })
}



//play by item in the list

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click' ,(e)=>{ 
     
        let songIndex = parseInt(e.target.id) ;
        
        makeAllPlay();
        
        e.target.classList.remove('fa-play');
        e.target.classList.add('fa-pause');
        
        audioElement.src = `/sportifyClone/${songIndex+1}.mp3`;
        masterSongName.innerText=songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
                gif.style.opacity = 1;

     
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
    });
});


//next
document.getElementById('next').addEventListener('click' , ()=>{
    if(songIndex>=9){
        songIndex=0;
    }
    else{
    songIndex += 1;
    }
      audioElement.src = `/sportifyClone/${songIndex+1}.mp3`;
        masterSongName.innerText=songs[songIndex].songName;

        audioElement.currentTime=0;
        audioElement.play();
     
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');

})

//previous
document.getElementById('previous').addEventListener('click' , ()=>{
    if(songIndex<=0){
        songIndex=0;
    }
    else{
    songIndex -= 1;
    }
      audioElement.src = `/sportifyClone/${songIndex+1}.mp3`;
      masterSongName.innerText=songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
     
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');

})






