const config = {
  name: "张玮佳佳佳佳佳佳",
  birthday: { month: 1, day: 3 },
  age: 21,
  photos: [
    {
      src: "assets/photos/1.jpg",
      title: "2026.10.17 · 写生摸鱼时刻",
      desc: "还在写生呢，跑外面吃泡面打斗地主，还担心被别人看到，好好笑啊，嘿嘿嘿！！！！！！"
    },
    {
      src: "assets/photos/2.jpg",
      title: "2026.10.22 · 云南返程",
      desc: "从云南回来的飞机上，两个人一直口出狂言，哈哈哈哈哈哈！说实话，老不想回来了啊！"
    },
    {
      src: "assets/photos/3.jpg",
      title: "2026.10.31 · 万圣节",
      desc: "万圣节，虽然走得很累，佳佳还是美美出片啦，哦耶✌️✌️✌️"
    },
    {
      src: "assets/photos/4.jpg",
      title: "2026.11.08 · 王来了",
      desc: "那天是运动会前一天，走完方阵回来你涂脸画的这个实在太好笑了，王来了哈哈哈哈哈哈哈哈哈哈哈哈！！！"
    }
  ],
  letter: {
    title: "To:佳佳",
    content: "又到了你的生日，说实话时间过的好快啊。这个陪你过的第三个生日，希望之后可以陪你过很多个生日，就算我们隔着物理距离但是不会缩减我们的心理距离。💪💪💪\n\n太久没写了都不知道咋写了，嘿嘿嘿。但是我想告诉你你真的很棒，每次创作也有很好的想法，新的一岁不仅是开开心心健健康康更是灵感爆棚，做自己想做的，拥有一个超棒的21岁。\n\n虽然年龄到了21岁，但是其实也不算大，尽管我们总是说感觉自己年龄好大，其实不过就是一个数字，每过一年都得到了不少的东西。\n\n很高兴在2024年遇到你，跟你成为室友成为朋友!!!🤘🤘🤟🤟\n\n生日快乐啊美丽佳佳，我爱你哦❤️❤️❤️❤️‍🔥❤️‍🔥❤️‍🔥🎉🎉🎉🎊🎊🎊🎂🎂🎂",
    signature: "爱你的小凤凤",
    date: "2026 年 1 月 3 日"
  }
};

const photoAssetVersion = "20270102-photos";
const calendarYear = new Date().getFullYear();
const views = {
  calendar: document.querySelector("#calendarView"),
  greeting: document.querySelector("#greetingView"),
  cake: document.querySelector("#cakeView")
};
const calendarDays = document.querySelector("#calendarDays");
const toast = document.querySelector("#toast");
const photoModal = document.querySelector("#photoModal");
const letterModal = document.querySelector("#letterModal");
const photoImage = document.querySelector("#photoImage");
const photoPlaceholder = document.querySelector("#photoPlaceholder");
let currentPhoto = 0;
let toastTimer;
let candleExtinguished = false;
let cakeSplit = false;
let lastFocusedElement;
let musicStarting = false;
const backgroundMusic = document.querySelector("#bgm");

document.querySelectorAll("[data-name]").forEach((element) => {
  element.textContent = config.name;
});

function createStars() {
  const field = document.querySelector("#starfield");
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 115; index += 1) {
    const star = document.createElement("i");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--size", `${Math.random() * 2 + 1}px`);
    star.style.setProperty("--opacity", (Math.random() * 0.6 + 0.25).toFixed(2));
    star.style.setProperty("--duration", `${Math.random() * 4 + 2}s`);
    star.style.setProperty("--delay", `${Math.random() * -5}s`);
    fragment.append(star);
  }
  field.append(fragment);
}

function renderCalendar() {
  calendarDays.replaceChildren();
  const daysInMonth = new Date(calendarYear, config.birthday.month, 0).getDate();
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateButton = document.createElement("button");
    const isBirthday = day === config.birthday.day;
    dateButton.className = isBirthday ? "day day--birthday" : "day";
    dateButton.type = "button";
    dateButton.textContent = day;
    dateButton.setAttribute("aria-label", isBirthday ? `${config.birthday.month} 月 ${day} 日，生日` : `${config.birthday.month} 月 ${day} 日`);
    dateButton.addEventListener("click", () => selectDate(config.birthday.month, day));
    calendarDays.append(dateButton);
  }
}

function selectDate(month, day) {
  if (month !== config.birthday.month || day !== config.birthday.day) {
    showToast("这一天还不是生日哦，星星会在正确的日子闪烁 ✧");
    return;
  }
  showView("greeting");
  void playBackgroundMusic();
  document.querySelector("#replayButton").hidden = false;
  createConfetti();
}

function showView(name) {
  Object.entries(views).forEach(([key, element]) => {
    element.hidden = key !== name;
    element.classList.toggle("view--active", key === name);
  });
  if (name === "cake") {
    const scene = document.querySelector(".cake-scene");
    scene.classList.remove("cake-scene--revealing");
    void scene.offsetWidth;
    scene.classList.add("cake-scene--revealing");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      window.setTimeout(() => scene.classList.remove("cake-scene--revealing"), 2600);
    } else {
      scene.classList.remove("cake-scene--revealing");
    }
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("toast--visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("toast--visible"), 2600);
}

function createCandles() {
  const row = document.querySelector("#candleRow");
  row.replaceChildren();
  row.setAttribute("aria-label", `${config.age} 岁数字蜡烛`);
  String(config.age).split("").forEach((digit) => {
    const candle = document.createElement("span");
    candle.className = digit === "1" ? "candle candle--one" : "candle";
    candle.setAttribute("aria-hidden", "true");
    const digitMark = document.createElement("span");
    digitMark.className = "candle__digit";
    digitMark.textContent = digit;
    const flame = document.createElement("i");
    flame.className = "candle-flame";
    candle.append(digitMark, flame);
    row.append(candle);
  });
}

function blowOutCandles() {
  if (candleExtinguished) return;
  const flash = document.querySelector("#screenFlash");
  const blowButton = document.querySelector("#blowButton");
  blowButton.disabled = true;
  flash.classList.remove("screen-flash--active");
  void flash.offsetWidth;
  flash.classList.add("screen-flash--active");
  window.setTimeout(() => {
    candleExtinguished = true;
    document.querySelector(".cake-scene").classList.add("candles-out");
    document.querySelector("#cakeInstructions").textContent = "愿望已经寄给星星。再点一下蛋糕，分享这份甜蜜。";
    document.querySelector("#cakeFootnote").textContent = "点击蛋糕，看看里面藏着什么";
    blowButton.hidden = true;
  }, 520);
}

function createSlices() {
  const grid = document.querySelector("#sliceGrid");
  grid.replaceChildren();
  for (let index = 0; index < 5; index += 1) {
    const isLetter = index === 4;
    const card = document.createElement("button");
    card.type = "button";
    card.className = isLetter ? "slice-card slice-card--letter" : "slice-card";
    card.dataset.slice = String(index);

    const top = document.createElement("span");
    top.className = "slice-card__top";
    const icon = document.createElement("span");
    icon.className = "slice-card__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = isLetter ? "✉" : "✧";
    top.append(icon);

    const number = document.createElement("span");
    number.className = "slice-card__number";
    number.textContent = `SLICE 0${index + 1}`;
    const title = document.createElement("span");
    title.className = "slice-card__title";
    title.textContent = isLetter ? config.letter.title : (config.photos[index]?.title || `回忆 ${index + 1}`);
    card.setAttribute("aria-label", isLetter ? `打开${config.letter.title}` : `查看照片：${title.textContent}`);
    card.append(top, number, title);
    grid.append(card);
  }
}

function openPhoto(index) {
  if (index < 0 || index >= config.photos.length) return;
  currentPhoto = index;
  const photo = config.photos[index];
  lastFocusedElement = document.activeElement;
  document.querySelector("#photoTitle").textContent = photo.title;
  document.querySelector("#photoDesc").textContent = photo.desc;
  document.querySelector("#photoCount").textContent = `MEMORY ${String(index + 1).padStart(2, "0")} / ${String(config.photos.length).padStart(2, "0")}`;
  photoImage.hidden = true;
  photoImage.alt = photo.title;
  photoPlaceholder.hidden = false;
  photoImage.onload = () => {
    photoImage.hidden = false;
    photoPlaceholder.hidden = true;
  };
  photoImage.onerror = () => {
    photoImage.hidden = true;
    photoPlaceholder.hidden = false;
  };
  const imageUrl = new URL(photo.src, document.baseURI);
  imageUrl.searchParams.set("v", photoAssetVersion);
  photoImage.src = imageUrl.href;
  if (photoImage.complete && photoImage.naturalWidth > 0) {
    photoImage.hidden = false;
    photoPlaceholder.hidden = true;
  }
  photoModal.hidden = false;
  document.querySelector("#previousPhoto").disabled = config.photos.length < 2;
  document.querySelector("#nextPhoto").disabled = config.photos.length < 2;
  photoModal.querySelector(".modal__close").focus();
}

function navigatePhoto(direction) {
  if (config.photos.length < 1) return;
  openPhoto((currentPhoto + direction + config.photos.length) % config.photos.length);
}

function openLetter() {
  lastFocusedElement = document.activeElement;
  document.querySelector("#letterTitle").textContent = config.letter.title;
  document.querySelector("#letterContent").textContent = config.letter.content;
  document.querySelector("#letterSignature").textContent = config.letter.signature;
  document.querySelector("#letterDate").textContent = config.letter.date;
  letterModal.hidden = false;
  letterModal.querySelector(".modal__close").focus();
}

function closeModal(modal) {
  modal.hidden = true;
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

async function playBackgroundMusic() {
  if (!backgroundMusic.paused || musicStarting) return;
  musicStarting = true;
  const button = document.querySelector("#musicButton");
  try {
    await backgroundMusic.play();
  } catch (error) {
    if (error.name === "NotAllowedError") {
      showToast("浏览器拦截了自动播放，点击右下角音符即可播放。");
    } else {
      console.error("Background audio playback failed:", error);
      showToast("音乐暂时无法播放，请确认音频文件有效。");
    }
  } finally {
    musicStarting = false;
  }
}

function toggleBackgroundMusic() {
  const button = document.querySelector("#musicButton");
  if (backgroundMusic.paused) {
    void playBackgroundMusic();
  } else {
    backgroundMusic.pause();
  }
  button.setAttribute("aria-pressed", String(!backgroundMusic.paused));
}

backgroundMusic.addEventListener("play", () => {
  document.querySelector("#musicButton").setAttribute("aria-pressed", "true");
});
backgroundMusic.addEventListener("pause", () => {
  document.querySelector("#musicButton").setAttribute("aria-pressed", "false");
});

function createConfetti() {
  const layer = document.querySelector("#confettiLayer");
  const colors = ["#f1c8da", "#ead29a", "#c9b8ec", "#fff4dc", "#b3c9e8"];
  layer.replaceChildren();
  for (let index = 0; index < 38; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.setProperty("--color", colors[index % colors.length]);
    piece.style.setProperty("--x", `${Math.random() * 500 - 250}px`);
    piece.style.setProperty("--y", `${Math.random() * 470 - 120}px`);
    piece.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    piece.style.setProperty("--flight", `${Math.random() * 1.1 + 1}s`);
    layer.append(piece);
  }
  window.setTimeout(() => layer.replaceChildren(), 2300);
}

function createClickParticles(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const origin = event.detail === 0
    ? event.target.getBoundingClientRect()
    : { left: event.clientX, top: event.clientY, width: 0, height: 0 };
  const originX = origin.left + origin.width / 2;
  const originY = origin.top + origin.height / 2;
  const colors = ["#fffaf1", "#e7d8e6", "#d9e9ed", "#f0d7dc", "#d8c49b"];
  const layer = document.querySelector("#clickParticles");
  const burst = document.createElement("span");
  burst.className = "click-particle-burst";
  burst.style.left = `${originX}px`;
  burst.style.top = `${originY}px`;

  for (let index = 0; index < 12; index += 1) {
    const angle = (Math.PI * 2 * index) / 12 + (Math.random() - 0.5) * 0.38;
    const distance = 25 + Math.random() * 36;
    const particle = document.createElement("i");
    particle.className = `click-particle click-particle--${index % 3}`;
    particle.textContent = index % 3 === 0 ? "✦" : index % 3 === 1 ? "✧" : "";
    particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty("--turn", `${Math.round(Math.random() * 100 - 50)}deg`);
    particle.style.setProperty("--size", `${5 + Math.random() * 7}px`);
    particle.style.setProperty("--particle-color", colors[index % colors.length]);
    burst.append(particle);
  }

  layer.append(burst);
  window.setTimeout(() => burst.remove(), 850);
}

function replay() {
  candleExtinguished = false;
  cakeSplit = false;
  document.querySelector(".cake-scene").classList.remove("candles-out", "cake-scene--split");
  document.querySelector("#blowButton").hidden = false;
  document.querySelector("#blowButton").disabled = false;
  document.querySelector("#cakeInstructions").textContent = "闭上眼睛，许一个愿望，再吹灭蜡烛。";
  document.querySelector("#cakeFootnote").textContent = "点击按钮，或轻轻点一下蛋糕";
  document.querySelector("#slicesPanel").hidden = true;
  document.querySelector("#replayButton").hidden = true;
  document.querySelector("#confettiLayer").replaceChildren();
  showView("calendar");
  renderCalendar();
}

document.querySelector("#showCake").addEventListener("click", () => {
  createCandles();
  showView("cake");
});
document.querySelector("#blowButton").addEventListener("click", blowOutCandles);
document.querySelector("#cakeButton").addEventListener("click", () => {
  if (!candleExtinguished) {
    blowOutCandles();
    return;
  }
  if (!cakeSplit) {
    cakeSplit = true;
    createSlices();
    document.querySelector(".cake-scene").classList.add("cake-scene--split");
    document.querySelector("#slicesPanel").hidden = false;
    document.querySelector("#cakeInstructions").textContent = "蛋糕已经切好啦，挑一块看看里面的心意。";
    document.querySelector("#cakeFootnote").textContent = "照片可以前后切换；最后一块是写给你的信";
  }
});
document.querySelector("#sliceGrid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-slice]");
  if (!card) return;
  const index = Number(card.dataset.slice);
  if (index === 4) openLetter();
  else openPhoto(index);
});
document.querySelector("#previousPhoto").addEventListener("click", () => navigatePhoto(-1));
document.querySelector("#nextPhoto").addEventListener("click", () => navigatePhoto(1));
document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", () => {
    if (!photoModal.hidden) closeModal(photoModal);
    if (!letterModal.hidden) closeModal(letterModal);
  });
});
document.querySelectorAll(".modal__close").forEach((button) => {
  button.addEventListener("click", () => closeModal(button.closest(".modal")));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!photoModal.hidden) closeModal(photoModal);
    if (!letterModal.hidden) closeModal(letterModal);
  } else if (!photoModal.hidden && event.key === "ArrowLeft") {
    navigatePhoto(-1);
  } else if (!photoModal.hidden && event.key === "ArrowRight") {
    navigatePhoto(1);
  }
});
document.querySelector("#replayButton").addEventListener("click", replay);
document.querySelector("#musicButton").addEventListener("click", toggleBackgroundMusic);
document.addEventListener("click", createClickParticles);

createStars();
renderCalendar();
