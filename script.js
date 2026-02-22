document.addEventListener("DOMContentLoaded", function() {

  var moodsData = {
    Happy:      { emoji: "😄", color: "#FFD700", message: "Keep smiling and spread joy!" },
    Sad:        { emoji: "😢", color: "#87CEFA", message: "It’s okay to feel sad. Tomorrow is brighter." },
    Angry:      { emoji: "😠", color: "#FF6347", message: "Take a deep breath, it will pass." },
    Surprised:  { emoji: "😮", color: "#9370DB", message: "Life is full of surprises! Stay curious." },
    Loving:     { emoji: "😍", color: "#FFB6C1", message: "Share love and kindness today!" }
  };

  var currentMood = null;

  function showDate() {
    var d = new Date();
    document.getElementById("date").innerText = d.toDateString();
  }

  function displayMood(mood) {
    var box = document.getElementById("moodBox");
    if (mood) {
      box.style.backgroundColor = moodsData[mood].color;
      document.getElementById("currentMood").innerText = moodsData[mood].emoji + " " + mood;
      document.getElementById("message").innerText = moodsData[mood].message;
    } else {
      box.style.backgroundColor = "#fff3cd";
      document.getElementById("currentMood").innerText = "You haven't selected a mood yet!";
      document.getElementById("message").innerText = "";
    }
  }

  function saveMood(mood) {
    var moods = JSON.parse(localStorage.getItem("moods")) || [];
    moods.push({ mood: mood, date: new Date().toDateString(), emoji: moodsData[mood].emoji });
    localStorage.setItem("moods", JSON.stringify(moods));
    showPastMoods();
  }

  function undoMood() {
    var moods = JSON.parse(localStorage.getItem("moods")) || [];
    if (moods.length > 0) {
      moods.pop();
      localStorage.setItem("moods", JSON.stringify(moods));
      var lastMood = moods[moods.length - 1];
      displayMood(lastMood ? lastMood.mood : null);
      showPastMoods();
    }
  }

  function togglePastMoods() {
    var box = document.getElementById("pastMoods");
    box.style.display = box.style.display === "none" ? "block" : "none";
    showPastMoods();
  }

  function showPastMoods() {
    var moods = JSON.parse(localStorage.getItem("moods")) || [];
    var list = document.getElementById("moodList");
    list.innerHTML = "";
    for (var i = 0; i < moods.length; i++) {
      var li = document.createElement("li");
      li.innerText = moods[i].date + " - " + moods[i].emoji + " " + moods[i].mood;
      list.appendChild(li);
    }
  }

  var moodButtons = document.querySelectorAll(".moodBtn");
  for (var i = 0; i < moodButtons.length; i++) {
    moodButtons[i].onclick = function() {
      currentMood = this.getAttribute("data-mood");
      displayMood(currentMood);
      saveMood(currentMood);
    }
  }

  document.getElementById("undoBtn").onclick = undoMood;
  document.getElementById("viewBtn").onclick = togglePastMoods;

  showDate();

  var moods = JSON.parse(localStorage.getItem("moods")) || [];
  if (moods.length > 0) displayMood(moods[moods.length - 1].mood);

});