// I looked up how to do this one so credit to google!!


// Channel ID

const APIKey = "AIzaSyD1zP0euN0zVChL9i8rSumRRZmwIcRKywo";

const hankId = "UCOT2iLov0V7Re7ku_3UBtcQ";
const vlogbrothersId = "UCGaVdbSav8xWuFWTadK6loA"; 
const stuffId = "UCj1VqrHhDte54oLgPG4xpuQ";
const davidAchuId = "UCFZHhzU1hVeRqvgor5Jl3iQ";
const bogId = "UCZXW8E1__d5tZb-wLFOt8TQ";
const kertId = "UCbtEd1MuY6gd2RpdWqkzXFw";


// Playlist ID

const hankUploadsId = "UUOT2iLov0V7Re7ku_3UBtcQ";
const vlogbrothersUploadsId = "UUGaVdbSav8xWuFWTadK6loA"; 
const stuffUploadsId = "UUj1VqrHhDte54oLgPG4xpuQ";
const davidAchuUploadsId = "UUFZHhzU1hVeRqvgor5Jl3iQ";
const bogUploadsId = "UUZXW8E1__d5tZb-wLFOt8TQ";
const kertUploadsId = "UUbtEd1MuY6gd2RpdWqkzXFw";


// COVER VIDS (do not remove!)

// Hank Green!

async function getLatestHankVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${hankId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("HankVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// Vlogbrothers!

async function getLatestVlogVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${vlogbrothersId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("vlogVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// StuffMadeHere!

async function getLatestStuffVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${stuffId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("stuffVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// David Achu!

async function getLatestAchuVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${davidAchuId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("achuVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// Bog!

async function getLatestBogVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${bogId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("bogVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}



// Morely Kert!

async function getLatestKertVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${kertId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("kertVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// MULTIPLE VIDEOS



// Hank Green!

async function getLatestHankTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${hankUploadsId}` +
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


// Vlogbrothers!

async function getLatestVlogTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${vlogbrothersUploadsId}` +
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


// Stuff Made Here!

async function getLatestStuffTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${stuffUploadsId}` +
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


// David Achu

async function getLatestAchuTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${davidAchuUploadsId}` +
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


// Bog

async function getLatestBogTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${bogUploadsId}` +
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


// Morely Kert

async function getLatestKertTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${kertUploadsId}` +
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


if (document.getElementById("hankVideo")) getLatestHankVideo();
if (document.getElementById("vlogVideo")) getLatestVlogVideo();
if (document.getElementById("stuffVideo")) getLatestStuffVideo();
if (document.getElementById("bogVideo")) getLatestBogVideo();
if (document.getElementById("achuVideo")) getLatestAchuVideo();
if (document.getElementById("kertVideo")) getLatestKertVideo();

if (document.getElementById("hankTwelve")) getLatestHankTwelve();
if (document.getElementById("vlogTwelve")) getLatestVlogTwelve();
if (document.getElementById("stuffTwelve")) getLatestStuffTwelve();
if (document.getElementById("bogTwelve")) getLatestBogTwelve();
if (document.getElementById("achuTwelve")) getLatestAchuTwelve();
if (document.getElementById("kertTwelve")) getLatestKertTwelve();