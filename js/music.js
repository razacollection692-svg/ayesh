
(()=>{const files=["aarzu.mpeg", "agar-tum-saath-ho.mpeg", "baarishein.mpeg", "bikhra.mpeg", "birthday.mpeg", "ehd-e-wafa.mpeg", "haweyein.mpeg", "kaise-bataye.mpeg", "na-jaane-kyun.mpeg"];const audio=document.getElementById('site-audio');if(!audio)return;let index=0,manualPause=false;const title=document.querySelector('.track-title'),play=document.querySelector('.music-toggle'),mute=document.querySelector('.mute-toggle'),bar=document.querySelector('.track-progress span'),vol=document.querySelector('.volume');
if(!files.length){title.textContent='Music not included';play.disabled=true;return}
function load(i){index=(i+files.length)%files.length;audio.src='assets/music/'+encodeURIComponent(files[index]);title.textContent=files[index].replace(/\.[^.]+$/,'').replaceAll('-',' ');audio.load()}
function setPlaying(v){play.textContent=v?'Ⅱ':'▶'}
async function attempt(){try{await audio.play();setPlaying(true)}catch(e){setPlaying(false);title.textContent='Tap ▶ to enable music';}}
load(0);audio.volume=.65;
play.addEventListener('click',()=>{if(audio.paused){manualPause=false;attempt()}else{manualPause=true;audio.pause();setPlaying(false)}});
mute.addEventListener('click',()=>{audio.muted=!audio.muted;mute.textContent=audio.muted?'×':'♫'});
vol.addEventListener('input',()=>{audio.volume=Number(vol.value);audio.muted=false;mute.textContent='♫'});
audio.addEventListener('timeupdate',()=>{if(audio.duration)bar.style.width=(audio.currentTime/audio.duration*100)+'%'});
audio.addEventListener('ended',()=>{load(index+1);if(!manualPause)attempt()});
window.startBirthdayMusic=()=>{manualPause=false;try{sessionStorage.setItem('music-wanted','1')}catch(e){}attempt()};
try{if(sessionStorage.getItem('music-wanted')==='1'&&!sessionStorage.getItem('music-paused'))attempt()}catch(e){}
window.addEventListener('pagehide',()=>{try{if(audio.paused)sessionStorage.setItem('music-paused','1');else sessionStorage.removeItem('music-paused')}catch(e){}});
})();
