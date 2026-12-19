// ==========================================
// 1. STATE & DOM REFERENCES
// ==========================================
let selectedGender = null;
let segments = [];
let flashDeals = [];
let currentRotation = 0;
let isSpinning = false;
let spinsRemaining = 0;
let unlimitedSpins = false;
let whatsappShared = false;
let shareMessageText = "";

// Ad Carousel State
let adBanners = [];
let adIndex = 0;
let adTimer = null;

const landingScreen = document.getElementById("landingScreen");
const wheelScreen = document.getElementById("wheelScreen");
const wheelCanvas = document.getElementById("wheelCanvas");
const ctx = wheelCanvas.getContext("2d");

const spinsCountEl = document.getElementById("spinsCount");
const activeGenderIcon = document.getElementById("activeGenderIcon");
const genderBadgeText = document.getElementById("genderBadgeText");
const statusSubtitle = document.getElementById("statusSubtitle");
const mainSpinBtn = document.getElementById("mainSpinBtn");
const mainSpinBtnText = document.getElementById("mainSpinBtnText");
const centerSpinBtn = document.getElementById("centerSpinBtn");
const whatsappCard = document.getElementById("whatsappCard");
const btnWhatsappShare = document.getElementById("btnWhatsappShare");
const flashDealsStrip = document.getElementById("flashDealsStrip");

const resultModal = document.getElementById("resultModal");
const resultModalBox = document.getElementById("resultModalBox");
const claimModal = document.getElementById("claimModal");
const claimModalBox = document.getElementById("claimModalBox");
const redirectOverlay = document.getElementById("redirectOverlay");

// ==========================================
// 2. WEB AUDIO SOUND EFFECTS
// ==========================================
let audioCtx = null;
function initAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}

function playTickSound() {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(760, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(210, audioCtx.currentTime + 0.035);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.04);
}

function playWinFanfare() {
  if (!audioCtx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.11);
    gain.gain.setValueAtTime(0.14, audioCtx.currentTime + i * 0.11);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.11 + 0.35);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + i * 0.11);
    osc.stop(audioCtx.currentTime + i * 0.11 + 0.35);
  });
}

// ==========================================
// 3. SUBTLE CHRISTMAS SNOWFALL
// ==========================================
function initSnowfall() {
  const canvas = document.getElementById("snowCanvas");
  const sCtx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 35 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.5 + 1,
    speed: Math.random() * 0.9 + 0.35,
    drift: Math.random() * 0.6 - 0.3
  }));

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function loop() {
    sCtx.clearRect(0, 0, w, h);
    sCtx.fillStyle = "rgba(255, 255, 255, 0.85)";
    sCtx.beginPath();
    for (const f of flakes) {
      sCtx.moveTo(f.x, f.y);
      sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.speed;
      f.x += f.drift;
      if (f.y > h) {
        f.y = -5;
        f.x = Math.random() * w;
      }
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;
    }
    sCtx.fill();
    requestAnimationFrame(loop);
  }
  loop();
}

// ==========================================
// 4. VIDEO-STYLE AUTO-SLIDING AD CAROUSEL
// ==========================================
async function initAdCarousel() {
  try {
    const res = await fetch("/api/init");
    const data = await res.json();
    adBanners = data.banners || [];
    renderAdBanners();
    startAdAutoSlide();
  } catch (err) {
    console.error("Failed to load ad banners", err);
  }
}

function renderAdBanners() {
  const track = document.getElementById("adCarouselTrack");
  const dotsWrap = document.getElementById("adDots");

  track.innerHTML = adBanners
    .map(
      (b) => `
      <div class="ad-slide px-4 py-3.5 text-white flex items-center justify-between gap-2" style="background: ${b.bgGradient};">
        <div class="flex-1 min-w-0">
          <div class="text-[9px] font-extrabold uppercase tracking-wider text-yellow-200 truncate">
            ${b.tag}
          </div>
          <div class="text-lg font-black leading-tight mt-0.5">
            ${b.headline}
            <span class="block text-xl" style="color: ${b.accentColor};">${b.highlight}</span>
          </div>
          <p class="text-[10px] text-white/90 mt-0.5 truncate">${b.subtext}</p>
          <div class="flex flex-wrap items-center gap-1.5 mt-2">
            ${b.pills
              .map(
                (p) =>
                  `<span class="text-[9px] font-bold bg-black/25 px-2 py-0.5 rounded-md border border-white/20">${p}</span>`
              )
              .join("")}
            <span class="text-[10px] font-extrabold bg-white text-[#F85606] px-2.5 py-0.5 rounded-full shadow-sm">
              ${b.cta}
            </span>
          </div>
        </div>
        <div class="w-24 h-24 shrink-0 float-3d drop-shadow-lg flex items-center justify-center">
          ${
            b.image
              ? `<img src="${b.image}" alt="${b.headline}" class="w-full h-full object-contain rounded-xl" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><div class="hidden w-20 h-20">${window.ICONS_3D[b.iconKey] || window.ICONS_3D.giftBox}</div>`
              : `<div class="w-20 h-20">${window.ICONS_3D[b.iconKey] || window.ICONS_3D.giftBox}</div>`
          }
        </div>
      </div>
    `
    )
    .join("");

  dotsWrap.innerHTML = adBanners
    .map(
      (_, i) => `
      <button
        class="ad-dot h-1.5 rounded-full transition-all duration-300 ${
          i === 0 ? "w-4 bg-white" : "w-1.5 bg-white/50"
        }"
        data-idx="${i}"
      ></button>
    `
    )
    .join("");

  dotsWrap.querySelectorAll(".ad-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToAdSlide(Number(btn.dataset.idx));
      startAdAutoSlide();
    });
  });

  // Mobile Touch Swipe Support
  const box = document.getElementById("adCarouselBox");
  let startX = 0;
  box.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 35) {
      goToAdSlide(diff > 0 ? adIndex + 1 : adIndex - 1);
      startAdAutoSlide();
    }
  });
}

function goToAdSlide(idx) {
  if (!adBanners.length) return;
  adIndex = (idx + adBanners.length) % adBanners.length;
  document.getElementById("adCarouselTrack").style.transform = `translateX(-${adIndex * 100}%)`;

  document.querySelectorAll(".ad-dot").forEach((dot, i) => {
    dot.className = `ad-dot h-1.5 rounded-full transition-all duration-300 ${
      i === adIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
    }`;
  });
}

function startAdAutoSlide() {
  if (adTimer) clearInterval(adTimer);
  adTimer = setInterval(() => goToAdSlide(adIndex + 1), 3500);
}

// ==========================================
// 5. PAGE INIT & INJECT 3D ICONS
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("hero3DGift").innerHTML = window.ICONS_3D.giftBox;
  document.getElementById("maleAvatarSlot").innerHTML = window.ICONS_3D.maleAvatar;
  document.getElementById("femaleAvatarSlot").innerHTML = window.ICONS_3D.femaleAvatar;
  document.getElementById("whatsapp3DSlot").innerHTML = window.ICONS_3D.whatsapp3d;
  document.getElementById("redirect3DIcon").innerHTML = window.ICONS_3D.giftBox;

  window.preload3DIcons(() => {
    if (segments.length) drawWheel();
  });

  initSnowfall();
  initAdCarousel();

  gsap.from(".landing-anim", {
    y: 22,
    opacity: 0,
    duration: 0.65,
    ease: "power3.out"
  });
});

// ==========================================
// 6. GENDER SELECTION & WHEEL LOAD
// ==========================================
document.getElementById("btnMale").addEventListener("click", () => enterWheel("male"));
document.getElementById("btnFemale").addEventListener("click", () => enterWheel("female"));

document.getElementById("btnChangeGender").addEventListener("click", () => {
  if (isSpinning) return;
  wheelScreen.classList.add("hidden");
  landingScreen.classList.remove("hidden");
  gsap.from("#landingScreen", { opacity: 0, y: 12, duration: 0.35 });
});

async function enterWheel(gender) {
  initAudio();
  selectedGender = gender;

  try {
    const res = await fetch(`/api/status?gender=${gender}`);
    const data = await res.json();

    segments = data.segments;
    flashDeals = data.flashDeals || [];
    spinsRemaining = data.spinsRemaining;
    unlimitedSpins = data.unlimitedSpins;
    whatsappShared = data.whatsappShared;
    shareMessageText = data.shareMessage;

    activeGenderIcon.innerHTML =
      gender === "male" ? window.ICONS_3D.maleAvatar : window.ICONS_3D.femaleAvatar;
    genderBadgeText.textContent = gender === "male" ? "Male Rewards" : "Female Rewards";

    gsap.to(landingScreen, {
      opacity: 0,
      y: -15,
      duration: 0.3,
      onComplete: () => {
        landingScreen.classList.add("hidden");
        landingScreen.style.opacity = 1;
        landingScreen.style.transform = "none";

        wheelScreen.classList.remove("hidden");
        drawWheel();
        renderFlashDeals();
        updateControlsUI(data.hasClaimed);

        gsap.from("#wheelScreen > *:not(.hidden)", {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out"
        });

        if (data.pendingOffer && !data.hasClaimed) {
          openClaimModal(data.pendingOffer);
        }
      }
    });
  } catch {
    alert("Unable to connect to server. Please make sure Node.js is running.");
  }
}

// ==========================================
// 7. DRAW 14-SEGMENT 3D-ICON CANVAS WHEEL
// ==========================================
function drawWheel() {
  const size = wheelCanvas.clientWidth || 310;
  const dpr = window.devicePixelRatio || 2;
  wheelCanvas.width = size * dpr;
  wheelCanvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2;
  const count = segments.length;
  const sliceRad = (2 * Math.PI) / count;

  ctx.clearRect(0, 0, size, size);

  segments.forEach((seg, i) => {
    const startAngle = i * sliceRad - Math.PI / 2 - sliceRad / 2;
    const endAngle = startAngle + sliceRad;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();

    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "rgba(248, 86, 6, 0.25)";
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + sliceRad / 2);

    // Draw 3D SVG Icon near outer edge
    const iconImg = window.ICON_3D_IMAGES[seg.iconKey];
    const iconSize = 24;
    const iconX = radius - iconSize - 7;

    if (iconImg && iconImg.complete) {
      ctx.drawImage(iconImg, iconX, -iconSize / 2, iconSize, iconSize);
    }

    // Draw Clean Platform-Font Text
    ctx.fillStyle = seg.textColor;
    ctx.font = '800 10px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Roboto", sans-serif';
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(seg.shortLabel, iconX - 4, 0);

    ctx.restore();
  });
}

// ==========================================
// 8. VIDEO-STYLE FLASH DEALS STRIP
// ==========================================
function renderFlashDeals() {
  flashDealsStrip.innerHTML = flashDeals
    .map(
      (item) => `
      <div class="shrink-0 w-32 bg-white rounded-xl border border-neutral-200/80 overflow-hidden shadow-xs">
        <div class="w-full h-24 bg-[#FAFAFA] flex items-center justify-center overflow-hidden p-1">
          <img
            src="${item.image}"
            alt="${item.title}"
            class="w-full h-full object-cover rounded-lg"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
          />
          <div class="hidden w-14 h-14">${window.ICONS_3D[item.iconKey] || window.ICONS_3D.giftBox}</div>
        </div>
        <div class="p-2">
          <div class="text-[11px] font-medium text-[#212121] line-clamp-2 leading-snug h-7">
            ${item.title}
          </div>
          <!-- Exact Video Price Color (#F85606) -->
          <div class="text-sm font-bold text-[#F85606] mt-1 leading-none">
            ${item.price}
          </div>
          <!-- Exact Video Old Price (#9E9E9E) + Discount (#212121) -->
          <div class="flex items-center gap-1.5 mt-1">
            <span class="text-[10px] text-[#9E9E9E] line-through">${item.oldPrice}</span>
            <span class="text-[10px] font-semibold text-[#212121]">${item.discount}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// ==========================================
// 9. UPDATE CONTROLS & SPIN COUNTER
// ==========================================
function updateControlsUI(hasClaimed = false) {
  spinsCountEl.textContent = unlimitedSpins ? "∞" : spinsRemaining;

  if (!unlimitedSpins && hasClaimed) {
    mainSpinBtn.disabled = true;
    centerSpinBtn.disabled = true;
    mainSpinBtn.classList.add("opacity-50");
    mainSpinBtnText.textContent = "OFFER COLLECTED";
    statusSubtitle.textContent = "You have already collected your Christmas offer.";
    whatsappCard.classList.add("hidden");
    return;
  }

  // Spin සියල්ලම අවසන් වූ පසු සහ තවම WhatsApp Share කර නැති විට පමණක් පෙන්වීම
  const shouldShowWhatsapp = !unlimitedSpins && spinsRemaining <= 0 && !whatsappShared;

  if (shouldShowWhatsapp) {
    const wasHidden = whatsappCard.classList.contains("hidden");
    whatsappCard.classList.remove("hidden");

    btnWhatsappShare.disabled = false;
    btnWhatsappShare.textContent = "Share කරන්න";
    btnWhatsappShare.classList.remove("bg-neutral-400", "cursor-not-allowed");
    btnWhatsappShare.classList.add("bg-[#16A34A]", "hover:bg-[#15803D]");

    if (wasHidden) {
      gsap.fromTo(
        whatsappCard,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
      );
    }
  } else {
    whatsappCard.classList.add("hidden");
  }

  if (!unlimitedSpins && spinsRemaining <= 0) {
    mainSpinBtn.disabled = true;
    centerSpinBtn.disabled = true;
    mainSpinBtn.classList.add("opacity-50");
    mainSpinBtnText.textContent = whatsappShared ? "NO SPINS LEFT" : "SHARE TO UNLOCK SPIN";
    statusSubtitle.textContent = whatsappShared
      ? "All spins used for this IP address."
      : "Share on WhatsApp below to unlock 1 more spin.";
  } else {
    mainSpinBtn.disabled = false;
    centerSpinBtn.disabled = false;
    mainSpinBtn.classList.remove("opacity-50");
    mainSpinBtnText.textContent = "SPIN THE WHEEL";
    statusSubtitle.textContent = unlimitedSpins
      ? "Unlimited test mode active. Tap Spin to play."
      : `You have ${spinsRemaining} spin(s) available.`;
  }
}

// ==========================================
// 10. 7.0-8.5s SUSPENSEFUL GSAP SPIN
// ==========================================
mainSpinBtn.addEventListener("click", handleSpin);
centerSpinBtn.addEventListener("click", handleSpin);

async function handleSpin() {
  if (isSpinning || (!unlimitedSpins && spinsRemaining <= 0)) return;
  initAudio();
  isSpinning = true;
  mainSpinBtn.disabled = true;
  centerSpinBtn.disabled = true;
  mainSpinBtnText.textContent = "SPINNING...";

  try {
    const res = await fetch("/api/spin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gender: selectedGender })
    });

    const data = await res.json();
    if (!res.ok) {
      isSpinning = false;
      alert(data.error || "Unable to spin.");
      updateControlsUI();
      return;
    }

    const { winningIndex, wonSegment } = data;
    const sliceDeg = 360 / segments.length;

    // Exact alignment under 12 o'clock pointer + suspenseful near-edge stop
    const desiredMod = (360 - winningIndex * sliceDeg) % 360;
    const suspenseEdge = Math.random() > 0.35 ? (Math.random() > 0.5 ? 0.35 : -0.35) : 0;
    const jitter = (suspenseEdge + (Math.random() - 0.5) * 0.14) * sliceDeg;

    const currentMod = ((currentRotation % 360) + 360) % 360;
    let delta = desiredMod - currentMod;
    if (delta < 0) delta += 360;

    const fullRotations = 360 * (10 + Math.floor(Math.random() * 3));
    const targetRotation = currentRotation + fullRotations + delta + jitter;
    const spinDuration = 7.0 + Math.random() * 1.5;

    let lastTickSlice = Math.floor(currentRotation / sliceDeg);

    gsap.to(wheelCanvas, {
      rotation: targetRotation,
      duration: spinDuration,
      ease: (t) => 1 - Math.pow(1 - t, 5.5),
      onUpdate: function () {
        const rot = gsap.getProperty(wheelCanvas, "rotation");
        const progress = this.progress();
        const currentSlice = Math.floor(rot / sliceDeg);

        if (currentSlice !== lastTickSlice) {
          lastTickSlice = currentSlice;
          playTickSound();

          const bounceAngle = progress > 0.75 ? -24 : -13;
          const bounceDur = progress > 0.75 ? 0.22 : 0.1;

          gsap.fromTo(
            "#wheelPointer",
            { rotation: bounceAngle },
            { rotation: 0, duration: bounceDur, ease: "elastic.out(1, 0.5)" }
          );
        }
      },
      onComplete: () => {
        currentRotation = targetRotation;
        spinsRemaining = data.spinsRemaining;
        isSpinning = false;
        updateControlsUI();

        setTimeout(() => {
          handleSpinOutcome(wonSegment);
        }, 350);
      }
    });
  } catch {
    isSpinning = false;
    alert("Network error while spinning.");
    updateControlsUI();
  }
}

// ==========================================
// 11. OUTCOME & CONGRATULATION CELEBRATION
// ==========================================
function handleSpinOutcome(seg) {
  if (seg.type === "gift" || seg.type === "discount") {
    playWinFanfare();
    fireCelebrationConfetti();
    openClaimModal(seg);
  } else if (seg.type === "extra_spin") {
    playWinFanfare();
    confetti({ particleCount: 55, spread: 60, origin: { y: 0.6 } });
    openResultModal("respin", "1 More Spin!", "You unlocked a free bonus spin. Try your luck again!");
  } else {
    let desc = "Better luck next time!";
    if (unlimitedSpins || spinsRemaining > 0) {
      desc = `Not this time! You still have ${unlimitedSpins ? "unlimited" : spinsRemaining} spin(s) left. Try again!`;
    } else if (!whatsappShared) {
      desc = "No spins left! Share on WhatsApp below to unlock 1 more spin.";
    }
    openResultModal("snowflake", seg.label, desc);
  }
}

function fireCelebrationConfetti() {
  const colors = ["#F85606", "#FFFFFF", "#FFB800", "#D92332", "#16A34A"];
  confetti({ particleCount: 110, spread: 85, origin: { y: 0.58 }, colors });
  setTimeout(() => {
    confetti({ particleCount: 75, angle: 60, spread: 60, origin: { x: 0 }, colors });
    confetti({ particleCount: 75, angle: 120, spread: 60, origin: { x: 1 }, colors });
  }, 280);
}

function openResultModal(iconKey, title, desc) {
  document.getElementById("resultIconSlot").innerHTML =
    window.ICONS_3D[iconKey] || window.ICONS_3D.giftBox;
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultDesc").textContent = desc;
  resultModal.classList.remove("hidden");

  gsap.fromTo(
    resultModalBox,
    { scale: 0.65, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.6)" }
  );
}

document.getElementById("btnCloseResult").addEventListener("click", () => {
  resultModal.classList.add("hidden");
  if (!whatsappCard.classList.contains("hidden")) {
    whatsappCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

// ==========================================
// 12. WHATSAPP SHARE BONUS
// ==========================================
btnWhatsappShare.addEventListener("click", () => {
  if (whatsappShared) return;

  const fullText = `${shareMessageText}${window.location.href}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(fullText)}`, "_blank");

  btnWhatsappShare.textContent = "Checking...";
  btnWhatsappShare.disabled = true;

  setTimeout(async () => {
    try {
      const res = await fetch("/api/whatsapp-share", { method: "POST" });
      const data = await res.json();

      if (res.ok && data.success) {
        whatsappShared = true;
        spinsRemaining = data.spinsRemaining;
        updateControlsUI();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
        openResultModal("respin", "+1 Spin Unlocked!", "Thank you for sharing! Your extra spin is ready.");
      } else {
        btnWhatsappShare.textContent = "Share කරන්න";
        btnWhatsappShare.disabled = false;
      }
    } catch {
      btnWhatsappShare.textContent = "Share කරන්න";
      btnWhatsappShare.disabled = false;
    }
  }, 2200);
});

// ==========================================
// 13. CONGRATULATIONS MODAL + "COLLECT OFFER" REDIRECT
// ==========================================
function openClaimModal(offer) {
  document.getElementById("winModalSubtitle").textContent =
    offer.type === "gift" ? "You Won a Christmas Gift!" : "You Unlocked a Special Discount!";
  document.getElementById("wonOfferTitle").textContent = offer.label;
  document.getElementById("wonOffer3DIcon").innerHTML =
    window.ICONS_3D[offer.iconKey] || window.ICONS_3D.giftBox;

  claimModal.classList.remove("hidden");
  gsap.fromTo(
    claimModalBox,
    { scale: 0.5, y: 35, opacity: 0 },
    { scale: 1, y: 0, opacity: 1, duration: 0.55, ease: "elastic.out(1, 0.72)" }
  );
}

document.getElementById("claimForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("btnSubmitClaim");
  const name = document.getElementById("claimName").value.trim();
  const email = document.getElementById("claimEmail").value.trim();
  const phone = document.getElementById("claimPhone").value.trim();

  btn.disabled = true;
  btn.textContent = "Collecting...";

  try {
    const res = await fetch("/api/claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone })
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "Unable to collect offer.");
      btn.disabled = false;
      btn.textContent = "Collect Offer";
      return;
    }

    claimModal.classList.add("hidden");
    redirectOverlay.classList.remove("hidden");
    fireCelebrationConfetti();

    setTimeout(() => {
      window.location.href = data.redirectUrl;
    }, 1800);
  } catch {
    alert("Network error. Please try again.");
    btn.disabled = false;
    btn.textContent = "Collect Offer";
  }
});