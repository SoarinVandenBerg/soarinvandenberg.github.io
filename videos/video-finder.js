//I looked up how to do this one so credit to google!!


//Finding latest video multiple channels code

const API_KEY = "AIzaSyD1zP0euN0zVChL9i8rSumRRZmwIcRKywo";
const HANK_CHANNEL_ID = "UCOT2iLov0V7Re7ku_3UBtcQ";
const VLOG_CHANNEL_ID = "UCGaVdbSav8xWuFWTadK6loA"; 
const STUFF_CHANNEL_ID = "UCj1VqrHhDte54oLgPG4xpuQ";


// COVER VIDS (do not remove!)

async function getLatestVlogVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${API_KEY}` +
    `&channelId=${VLOG_CHANNEL_ID}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("vlogvideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}



async function getLatestHankVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${API_KEY}` +
    `&channelId=${HANK_CHANNEL_ID}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("hankvideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}




//Vlogbrothers latest 12 code

async function getLatestVlogTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${API_KEY}` +
    `&playlistId=${VLOG_CHANNEL_ID}` +
    `&part=snippet` +
    `&maxResults=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.items || data.items.length === 0) return;

  const container = document.getElementById("vlog-list");
  container.innerHTML = "";

  data.items.forEach(item => {
    const videoId = item.snippet.resourceId.videoId;

    const iframe = document.createElement("iframe");

    iframe.classList.add("video-frame");
    iframe.allowFullscreen = true;

    iframe.src = `https://yout-ube.com/watch?v=${videoId}`;

    container.appendChild(iframe);
  });
}


//Hanks channel latest 12 code

async function getLatestHankTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${API_KEY}` +
    `&playlistId=${HANK_CHANNEL_ID1}` +
    `&part=snippet` +
    `&maxResults=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.items || data.items.length === 0) return;

  const container = document.getElementById("hank-list");
  container.innerHTML = "";

  data.items.forEach(item => {
    const videoId = item.snippet.resourceId.videoId;

    const iframe = document.createElement("iframe");
     
    iframe.classList.add("video-frame");
    iframe.allowFullscreen = true;
    
    iframe.src = `https://yout-ube.com/watch?v=${videoId}`;

    container.appendChild(iframe);
  });
}


// Latest StuffMadeHere 12 videos



if (document.getElementById("hankvideo")) getLatestHankVideo();
if (document.getElementById("vlogvideo")) getLatestVlogVideo();
if (document.getElementById("stuffvideo")) getLatestStuffVideo();
if (document.getElementById("hank-list")) getLatestHankTwelve();
if (document.getElementById("vlog-list")) getLatestVlogTwelve();
if (document.getElementById("stuff-list")) getLatestStuffTwelve();