//I'm looking up how to do this one too!!

//used: https://medium.com/@raavip/how-to-scrape-youtube-comments-using-api-20716a745742


// Search engine

const APIKey = "AIzaSyD1zP0euN0zVChL9i8rSumRRZmwIcRKywo";

let nextPageToken = null;
let prevPageToken = null;
let lastVideoId = "";

document.getElementById("commentSearchBox").addEventListener("keydown", async function(e) {
  if (e.key === "Enter") {
    const videoId = this.value.trim();
    if (videoId.length === 0) return;

    lastVideoId = videoId;

    loadCommentsPage("");
  }
});

async function loadCommentsPage(pageToken) {
  const url =
    `https://www.googleapis.com/youtube/v3/commentThreads?` +
    `key=${APIKey}` +
    `&part=snippet` +
    `&videoId=${encodeURIComponent(lastVideoId)}` +
    `&maxResults=10` +
    `&order=relevance` +
    `&pageToken=${pageToken}`; 

  const response = await fetch(url);
  const data = await response.json();

  if (!data.items) return;

  nextPageToken = data.nextPageToken || null;
  prevPageToken = data.prevPageToken || null;

  const sortedItems = [...data.items].sort((a, b) => {
    const likesA = a.snippet.topLevelComment.snippet.likeCount || 0;
    const likesB = b.snippet.topLevelComment.snippet.likeCount || 0;
    return likesB - likesA;
  });

  const results = document.getElementById("results");
  results.innerHTML = "";

  sortedItems.forEach((item, index) => {
    const text = item.snippet.topLevelComment.snippet.textOriginal;

    const commentDiv = document.createElement("div");
    commentDiv.classList.add("notes");
    if (index < sortedItems.length - 1) {
    commentDiv.style.marginBottom = "1em";
    }

    const p = document.createElement("p");
    p.classList.add("commentText");
    p.textContent = text;

    commentDiv.appendChild(p);
    results.appendChild(commentDiv);
  });

  document.getElementById("nextBtn").style.display = nextPageToken ? "inline-block" : "none";
  document.getElementById("prevBtn").style.display = prevPageToken ? "inline-block" : "none";
}

document.getElementById("nextBtn").addEventListener("click", () => {
  if (nextPageToken) loadCommentsPage(nextPageToken);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (prevPageToken) loadCommentsPage(prevPageToken);
});
