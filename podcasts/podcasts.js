//I looked up how to do this one so credit to google!!

const APIKey = "AIzaSyD1zP0euN0zVChL9i8rSumRRZmwIcRKywo";

const humansId = "UC7QrGBQ7DGv47UXJobHmL1Q";
const waveformId = "UCEcrRXW3oEYfUctetZTAWLw";
const hankAndJohnId = "UCldoL0vMV7hkUPIauUY4IjA";
const humansUploadsId = "UU7QrGBQ7DGv47UXJobHmL1Q";
const waveformUploadsId = "UUEcrRXW3oEYfUctetZTAWLw";
const hankAndJohnUploadsId = "UUldoL0vMV7hkUPIauUY4IjA";
// wow this really aligned perfectly :)


// Cover Videos!

// Humans Cover

async function getLatestHumanVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${humansId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("humanVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// Waveform Cover

async function getLatestWaveformVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${waveformId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("waveformVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// DearHankAndJohn Cover

async function getLatestDearHankVideo() {
  const url =
    `https://www.googleapis.com/youtube/v3/search?` +
    `key=${APIKey}` +
    `&channelId=${hankAndJohnId}` +
    `&order=date` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=1`;

  const response = await fetch(url);
  const data = await response.json();

  const latest = data.items[0];
  const videoId = latest.id.videoId;

  document.getElementById("hankAndJohnVideo").src = `https://yout-ube.com/watch?v=${videoId}`;
}


// LISTS/MAIN PAGES!


// Humans List

async function getLatestHumansTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${humansUploadsId}` +
    `&part=snippet` +
    `&maxResults=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.items || data.items.length === 0) return;

  const container = document.getElementById("humansList");
  container.innerHTML = "";

  data.items.forEach(item => {
    const videoId = item.snippet.resourceId.videoId;

    const iframe = document.createElement("iframe");
    
    iframe.classList.add("videoFrame");
    iframe.allowFullscreen = true;

    iframe.src = `https://yout-ube.com/watch?v=${videoId}`;

    container.appendChild(iframe);
  });
}


// Waveform List

async function getLatestWaveformTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${waveformUploadsId}` +
    `&part=snippet` +
    `&maxResults=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.items || data.items.length === 0) return;

  const container = document.getElementById("waveformList");
  container.innerHTML = "";

  data.items.forEach(item => {
    const videoId = item.snippet.resourceId.videoId;

    const iframe = document.createElement("iframe");
    
    iframe.classList.add("videoFrame");
    iframe.allowFullscreen = true;

    iframe.src = `https://yout-ube.com/watch?v=${videoId}`;

    container.appendChild(iframe);
  });
}


// DearHankAndJohn List

async function getLatestDearHankTwelve() {
  const url =
    `https://www.googleapis.com/youtube/v3/playlistItems?` +
    `key=${APIKey}` +
    `&playlistId=${hankAndJohnUploadsId}` +
    `&part=snippet` +
    `&maxResults=12`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.items || data.items.length === 0) return;

  const container = document.getElementById("hankAndJohnList");
  container.innerHTML = "";

  data.items.forEach(item => {
    const videoId = item.snippet.resourceId.videoId;

    const iframe = document.createElement("iframe");

    iframe.classList.add("videoFrame");
    iframe.allowFullscreen = true;
    
    iframe.src = `https://yout-ube.com/watch?v=${videoId}`;

    container.appendChild(iframe);
  });
}


if (document.getElementById("humansList")) getLatestHumansTwelve();
if (document.getElementById("waveformList")) getLatestWaveformTwelve();
if (document.getElementById("hankAndJohnList")) getLatestDearHankTwelve();
if (document.getElementById("waveformVideo")) getLatestWaveformVideo();
if (document.getElementById("hankAndJohnVideo")) getLatestDearHankVideo();
if (document.getElementById("humansVideo")) getLatestHumanVideo();
