// script.js - countdown + gift interaction + sparkles
(function(){
  // Countdown target (15 Oct 2025 00:00:00 local time)
  const target = new Date("2025-10-15T00:00:00");

  const $ = id => document.getElementById(id);
  const daysEl = $("days"), hoursEl = $("hours"), minutesEl = $("minutes"), secondsEl = $("seconds");

  function updateCountdown(){
    const now = new Date();
    let diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000*60*60*24));
    diff -= days*(1000*60*60*24);
    const hours = Math.floor(diff / (1000*60*60));
    diff -= hours*(1000*60*60);
    const minutes = Math.floor(diff / (1000*60));
    diff -= minutes*(1000*60);
    const seconds = Math.floor(diff / 1000);

    daysEl.textContent = String(days).padStart(2,'0');
    hoursEl.textContent = String(hours).padStart(2,'0');
    minutesEl.textContent = String(minutes).padStart(2,'0');
    secondsEl.textContent = String(seconds).padStart(2,'0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Gift modal & animation
  const openBtn = document.getElementById("openGift");
  const modal = document.getElementById("giftModal");
  const closeBtn = document.getElementById("closeGift");
  const giftBox = document.getElementById("giftBox");
  const giftMessage = document.getElementById("giftMessage");
  const closeAfter = document.getElementById("closeAfter");

  openBtn.addEventListener("click", ()=>{
    modal.classList.remove("hidden");
    // small delay so CSS is ready
    setTimeout(()=> giftBox.classList.add("gift-open"), 240);
    // show message after lid opens
    setTimeout(()=> {
      giftMessage.classList.remove("hidden");
      createSparkles();
    }, 900);
    // confetti burst
    burstConfetti();
    // attempt to play music (some browsers block autoplay with sound; user may need to interact)
    const bg = document.getElementById("bgMusic");
    if(bg && bg.paused) {
      try{ bg.play().catch(()=>{}); }catch(e){}
    }
  });

  closeBtn.addEventListener("click", ()=> closeModal());
  closeAfter.addEventListener("click", ()=> closeModal());
  function closeModal(){
    giftBox.classList.remove("gift-open");
    giftMessage.classList.add("hidden");
    modal.classList.add("hidden");
  }

  // clicking the box itself also opens
  giftBox.addEventListener("click", ()=> {
    giftBox.classList.toggle("gift-open");
    giftMessage.classList.toggle("hidden");
    if(!giftMessage.classList.contains("hidden")) {
      burstConfetti();
      createSparkles();
    }
  });

  // Confetti (lightweight)
  function burstConfetti(){
    const container = document.createElement("div");
    container.style.position = "absolute";
    container.style.inset = "0";
    container.style.pointerEvents = "none";
    document.body.appendChild(container);
    const colors = ["#ff6b9a","#ffcae9","#ffd166","#74c0ff","#4fe39a","#b491ff"];
    for(let i=0;i<70;i++){
      const el = document.createElement("div");
      el.style.position="absolute";
      el.style.width = Math.random()*9 + 6 + "px";
      el.style.height = Math.random()*6 + 6 + "px";
      el.style.background = colors[Math.floor(Math.random()*colors.length)];
      el.style.left = (50 + (Math.random()-0.5)*80) + "%";
      el.style.top = "40%";
      el.style.opacity = String(0.95);
      el.style.transform = `translateY(0) rotate(${Math.random()*360}deg)`;
      el.style.borderRadius = "2px";
      el.style.transition = `transform ${1+Math.random()*1.4}s cubic-bezier(.2,.8,.2,.9), opacity 1.2s`;
      container.appendChild(el);
      # animate
      setTimeout(()=>{
        el.style.transform = `translate(${(Math.random()-0.5)*700}px, ${-450 - Math.random()*300}px) rotate(${Math.random()*720}deg)`;
        el.style.opacity = "0";
      }, 10);
    }
    // cleanup
    setTimeout(()=> container.remove(), 2600);
  }

  // Sparkles
  function createSparkles(){
    const count = 18;
    for(let i=0;i<count;i++){
      const s = document.createElement("div");
      s.className = "sparkle";
      s.style.left = (50 + (Math.random()-0.5)*60) + "%";
      s.style.bottom = (40 + Math.random()*20) + "px";
      s.style.width = (4 + Math.random()*10) + "px";
      s.style.height = s.style.width;
      s.style.background = ["#fffaf0","#ffd1dc","#fff6d6","#e9f9ff"][Math.floor(Math.random()*4)];
      document.querySelector(".modal-content").appendChild(s);
      // remove after animation
      setTimeout(()=> s.remove(), 1100);
    }
  }

})();