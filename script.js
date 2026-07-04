function startPage(){
  document.getElementById("startBtn").style.display="none";
  document.getElementById("page2").style.display="block";

  createBalloons();
}

function openLetter(){

  document.getElementById("openBtn").style.display = "none";

  let envelope = document.getElementById("envelope");
  let letter = document.getElementById("letter");
  let music = document.getElementById("music");

  envelope.classList.add("open");

  setTimeout(() => {
      letter.classList.add("showLetter");
  }, 1000);
  // Music start playing here
  music.play().catch(function(err){
    console.log("Music Blocked:", err);
  });

  // typing effect
  let text = "You are cordially invited to celebrate Penny's Birthday! 💖";
  let i = 0;
  let typing = document.getElementById("typing");
  typing.innerHTML = "";

  let type = setInterval(() => {
    typing.innerHTML += text[i];
    i++;
    if(i >= text.length) clearInterval(type);
  }, 50);

  // confetti
  confetti({
    particleCount: 180,
    spread: 100,
    origin: {y: 0.6}
  });

  // hearts
  for(let i = 0; i < 25; i++){
    let h = document.createElement("div");
    h.className = "heart";
    h.innerHTML = "❤️";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = (10 + Math.random() * 25) + "px";
    document.body.appendChild(h);

    setTimeout(() => h.remove(), 6000);
  }

  // music
  document.getElementById("music").play();
}

function createBalloons(){
  for(let i = 0; i < 12; i++){
    let b = document.createElement("div");
    b.className = "balloon";
    b.style.left = Math.random() * 100 + "vw";

    // ✅ FIXED LINE
    b.style.background = `hsl(${Math.random() * 360},70%,60%)`;

    b.style.animationDuration = (6 + Math.random() * 5) + "s";
    document.body.appendChild(b);
  }
}