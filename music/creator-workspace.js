(()=>{
const URL_BASE="https://yfawrenhudjomhnglfhq.supabase.co";
const KEY="sb_publishable_3KY--8Y_uuKEdfdumC2txg__OWTRo2p";
const sb=window.supabase.createClient(URL_BASE,KEY);
const $=id=>document.getElementById(id);
const status=(message,bad=false)=>{const n=$("creatorStatus");if(n){n.textContent=message;n.style.color=bad?"#ef9a9a":"#8bd6a2"}};
let session=null,artists=[],releases=[],tracks=[];
async function api(action,body){
 if(!session?.access_token)throw new Error("Sign in first to access your artist workspace.");
 const response=await fetch(URL_BASE+"/functions/v1/allegro-creator-api?action="+encodeURIComponent(action),{
  method:body?"POST":"GET",
  headers:{apikey:KEY,authorization:"Bearer "+session.access_token,"content-type":"application/json"},
  ...(body?{body:JSON.stringify(body)}:{})
 });
 const data=await response.json().catch(()=>({}));
 if(!response.ok||data.error)throw new Error(data.detail||data.error||"Creator service unavailable");
 return data;
}
function options(id,rows,empty,label){const el=$(id);if(!el)return;const current=el.value;el.replaceChildren(new Option(empty,""));for(const r of rows){const name=label(r);el.add(new Option(name,r.id))}if(rows.some(r=>r.id===current))el.value=current}
function render(){
 options("releaseArtist",artists,"Select artist profile",x=>x.stage_name);
 options("trackArtist",artists,"Select artist profile",x=>x.stage_name);
 options("trackRelease",releases,"Standalone single",x=>x.title+" · "+(x.status||"draft"));
 options("uploadTrack",tracks.filter(x=>x.status!=="published"),"Select a draft track",x=>x.title+" · "+(x.audio_object_path?"audio uploaded":"no audio"));
 options("rightTrack",tracks,"Select track",x=>x.title);
 options("reviewTrack",tracks.filter(x=>x.status==="draft"),"Select track",x=>x.title+" · "+(x.audio_object_path?"audio ready":"audio missing"));
 $("artistList").textContent=artists.map(x=>x.stage_name+" · "+x.status).join(" | ")||"No artist profiles yet.";
 $("releaseList").textContent=releases.map(x=>x.title+" · "+x.status).join(" | ")||"No releases yet.";
 $("trackList").textContent=tracks.map(x=>x.title+" · "+x.status+(x.audio_object_path?" · master uploaded":"")).join(" | ")||"No tracks yet.";
}
async function refresh(){if(!session)return;const d=await api("dashboard");artists=d.artists||[];releases=d.releases||[];tracks=d.tracks||[];render();status("Workspace connected. "+artists.length+" artist profile(s), "+releases.length+" release(s), "+tracks.length+" track(s).")}
async function run(button,work){button.disabled=true;try{await work()}catch(e){status(e.message,true)}finally{button.disabled=false}}
$("createArtistButton").addEventListener("click",e=>run(e.currentTarget,async()=>{
 const stage_name=$("artistStageName").value.trim();if(!stage_name)throw new Error("Enter your artist or stage name.");
 const d=await api("create_artist",{stage_name,bio:$("artistBio").value.trim(),country_code:"ZA"});
 await refresh();$("artistStageName").value="";$("artistBio").value="";status("Artist profile created as a private draft.");
}));
$("createReleaseButton").addEventListener("click",e=>run(e.currentTarget,async()=>{
 const artist_id=$("releaseArtist").value,title=$("releaseTitle").value.trim();if(!artist_id||!title)throw new Error("Choose an artist and enter a release title.");
 await api("create_release",{artist_id,title,release_type:$("releaseType").value,release_date:$("releaseDate").value||null});
 await refresh();$("releaseTitle").value="";status("Draft release created.");
}));
$("createTrackButton").addEventListener("click",e=>run(e.currentTarget,async()=>{
 const artist_id=$("trackArtist").value,title=$("trackTitle").value.trim();if(!artist_id||!title)throw new Error("Choose an artist and enter a track title.");
 const genre_tags=$("trackGenres").value.split(",").map(x=>x.trim()).filter(Boolean).slice(0,12);
 await api("create_track",{artist_id,release_id:$("trackRelease").value||null,title,genre_tags});
 await refresh();$("trackTitle").value="";status("Track draft created. Upload its master and declare the rights.");
}));
$("uploadAudioButton").addEventListener("click",e=>run(e.currentTarget,async()=>{
 const track_id=$("uploadTrack").value,file=$("audioMaster").files?.[0];if(!track_id||!file)throw new Error("Choose a draft track and an audio master.");
 const allowed=["audio/mpeg","audio/wav","audio/x-wav","audio/flac","audio/mp4","audio/aac","audio/ogg","audio/webm"];
 if(!allowed.includes(file.type))throw new Error("Unsupported audio format. Use MP3, WAV, FLAC, AAC, OGG or WebM audio.");
 if(file.size>250*1024*1024)throw new Error("The audio file exceeds the 250 MB upload limit.");
 const target=await api("upload_target",{kind:"audio",filename:file.name});
 if(!window.tus?.Upload)throw new Error("Resumable upload component did not load. Refresh and try again.");
 const meta={...target.upload.metadata,contentType:file.type,cacheControl:"3600"};
 $("uploadProgress").textContent="Preparing secure resumable upload…";
 await new Promise((resolve,reject)=>{
  const upload=new window.tus.Upload(file,{endpoint:target.upload.tus_url,retryDelays:[0,1000,3000,5000,10000],headers:{apikey:KEY,authorization:"Bearer "+session.access_token},metadata:meta,uploadDataDuringCreation:true,removeFingerprintOnSuccess:true,
   onError:reject,
   onProgress:(sent,total)=>{$("uploadProgress").textContent="Uploading "+Math.round(sent/total*100)+"% · "+(sent/1048576).toFixed(1)+" / "+(total/1048576).toFixed(1)+" MB";},
   onSuccess:resolve
  });upload.start();
 });
 await api("attach_audio",{track_id,path:target.path});
 await refresh();$("audioMaster").value="";$("uploadProgress").textContent="Master uploaded to private artist storage.";
 status("Audio master uploaded and attached. The track remains private until rights review.");
}));
$("addMasterRightButton").addEventListener("click",e=>run(e.currentTarget,async()=>{
 const track_id=$("rightTrack").value,claimant_name=$("rightClaimant").value.trim(),share=Number($("rightShare").value);
 if(!track_id||!claimant_name||!Number.isFinite(share)||share<=0||share>100)throw new Error("Choose a track and enter the actual master-right claimant and share.");
 await api("add_right",{track_id,right_type:"master",claimant_name,share_bps:Math.round(share*100),territory:"WORLD"});
 status("Master-right declaration saved as pending. Add any other owners so the total is exactly 100%.");
}));
$("requestReviewButton").addEventListener("click",e=>run(e.currentTarget,async()=>{
 const track_id=$("reviewTrack").value;if(!track_id)throw new Error("Choose a draft track to submit.");
 await api("request_review",{track_id});await refresh();status("Track submitted to the ALLEGRO rights and moderation queue. It is not public yet.");
}));
async function authChanged(){const {data}=await sb.auth.getSession();session=data.session;if(session){await refresh().catch(e=>status(e.message,true))}else{status("Sign in to create your artist profile and manage releases.");artists=[];releases=[];tracks=[];render()}}
sb.auth.onAuthStateChange(()=>{setTimeout(authChanged,0)});authChanged();
})();