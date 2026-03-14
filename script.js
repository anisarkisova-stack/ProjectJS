// const preloader = document.createElement("div");
// preloader.id = "preloader";
// preloader.style.cssText = `
//   position: fixed; inset: 0; z-index: 9999;
//   background: #fff;
//   display: flex; align-items: center; justify-content: center;
//   transition: opacity 0.5s ease;
// `;
// preloader.innerHTML = `<dotlottie-player
//   src="https://lottie.host/a086d21b-1e94-466a-8525-e8006fb4df33/FHjH7NoDK2.lottie"
//   background="transparent" speed="1"
//   style="width:200px;height:200px" autoplay loop>
// </dotlottie-player>`;
// document.body.appendChild(preloader);

// const script = document.createElement("script");
// script.src = "https://unpkg.com/@dotlottie/player-component@latest/dist/dotlottie-player.js";
// document.head.appendChild(script);

// setTimeout(() => {
//   preloader.style.opacity = "0";
//   setTimeout(() => preloader.remove(), 500);
// }, 1000);

// const srName = sessionStorage.getItem("sr_user_name");
//   if (srName) {
//     const lbl = document.getElementById("header-auth-label");
//     if (lbl) lbl.textContent = srName;
//   }

// const MONTHS = ["იანვარი","თებერვალი","მარტი","აპრილი","მაისი","ივნისი","ივლისი","აგვისტო","სექტემბერი","ოქტომბერი","ნოემბერი","დეკემბერი"];
// const $ = id => document.getElementById(id);

// let STATIONS = [], fromId = null, toId = null, chosenDate = null, calDate = new Date();

// fetch("https://railway.stepprojects.ge/api/stations")
//   .then(res => res.json())
//   .then(data => STATIONS = data);

// const closeAll = () => {
//   document.querySelectorAll(".booking-dropdown, .booking-calendar").forEach(el => el.classList.remove("open"));
//   document.querySelectorAll(".booking-field button").forEach(el => el.classList.remove("open"));
//   $("booking-overlay").classList.remove("active");
// };

// const openPopup = (popup, btn) => {
//   closeAll();
//   popup.classList.add("open");
//   btn.classList.add("open");
//   $("booking-overlay").classList.add("active");
// };

// const fillDrop = (ul, exclude, selected, onPick) => {
//   ul.innerHTML = STATIONS
//     .filter(s => s.id !== exclude)
//     .map(s => `<li><button class="${s.id === selected ? "active" : ""}" data-id="${s.id}">${s.name}</button></li>`)
//     .join("");
//   ul.querySelectorAll("button").forEach(btn =>
//     btn.onclick = () => { onPick(btn.dataset.id, btn.textContent); closeAll(); }
//   );
// };

// $("btn-from").onclick = () => {
//   const drop = $("drop-from");
//   if (drop.classList.contains("open")) { closeAll(); return; }
//   if (!STATIONS.length) return;
//   fillDrop(drop, toId, fromId, (id, name) => {
//     fromId = id; $("input-from").value = id;
//     $("btn-from").querySelector("span").textContent = name;
//     $("btn-from").classList.add("filled");
//   });
//   openPopup(drop, $("btn-from"));
// };

// $("btn-to").onclick = () => {
//   const drop = $("drop-to");
//   if (drop.classList.contains("open")) { closeAll(); return; }
//   if (!STATIONS.length) return;
//   fillDrop(drop, fromId, toId, (id, name) => {
//     toId = id; $("input-to").value = id;
//     $("btn-to").querySelector("span").textContent = name;
//     $("btn-to").classList.add("filled");
//   });
//   openPopup(drop, $("btn-to"));
// };

// const renderCal = () => {
//   const y = calDate.getFullYear(), m = calDate.getMonth();
//   const today = new Date(); today.setHours(0,0,0,0);
//   $("cal-title").textContent = `${MONTHS[m]} ${y}`;
//   const grid = $("cal-grid");
//   grid.innerHTML = "";
//   const offset = (new Date(y, m, 1).getDay() + 6) % 7;
//   for (let i = 0; i < offset; i++) grid.innerHTML += `<button type="button" disabled></button>`;
//   for (let d = 1; d <= new Date(y, m+1, 0).getDate(); d++) {
//     const date = new Date(y, m, d);
//     const cls = date < today ? "disabled" : date.toDateString() === chosenDate?.toDateString() ? "selected" : date.toDateString() === today.toDateString() ? "today" : "";
//     grid.innerHTML += `<button type="button" ${date < today ? "disabled" : ""} class="${cls}" data-ts="${date.getTime()}">${d}</button>`;
//   }
//   grid.querySelectorAll("button[data-ts]").forEach(btn =>
//     btn.onclick = () => pickDate(new Date(+btn.dataset.ts))
//   );
// };

// const pickDate = date => {
//   chosenDate = date;
//   $("input-date").value = date.toISOString();
//   $("btn-date").querySelector("span").textContent = date.toLocaleDateString("ka-GE");
//   $("btn-date").classList.add("filled");
//   closeAll();
// };

// $("btn-date").onclick = () => {
//   const cal = $("cal");
//   if (cal.classList.contains("open")) { closeAll(); return; }
//   calDate = chosenDate ? new Date(chosenDate) : new Date();
//   renderCal();
//   openPopup(cal, $("btn-date"));
// };

// $("cal-prev").onclick  = () => { calDate.setMonth(calDate.getMonth()-1); renderCal(); };
// $("cal-next").onclick  = () => { calDate.setMonth(calDate.getMonth()+1); renderCal(); };
// $("cal-today").onclick = () => pickDate(new Date());
// $("booking-overlay").onclick = closeAll;

// $("btn-search").onclick = () => {
//   if (!fromId || !toId || !chosenDate) {
//     alert("ყველა ველი შესავსებია");
//     return;
//   }

//   const fromStation = STATIONS.find(s => s.id == fromId);
//   const toStation   = STATIONS.find(s => s.id == toId);

//   sessionStorage.setItem("trainSearch", JSON.stringify({
//     fromId,
//     toId,
//     fromName:   fromStation?.name ?? fromId,
//     toName:     toStation?.name   ?? toId,
//     date:       chosenDate.toISOString(),
//     passengers: parseInt($("passengers").value) || 1,
//   }));

//   window.location.href = "./train-find/train.html";
// };
const preloader = document.createElement("div");
preloader.id = "preloader";
preloader.style.cssText = `
  position: fixed; inset: 0; z-index: 9999;
  background: #fff;
  display: flex; align-items: center; justify-content: center;
  transition: opacity 0.5s ease;
`;
preloader.innerHTML = `<dotlottie-player
  src="https://lottie.host/a086d21b-1e94-466a-8525-e8006fb4df33/FHjH7NoDK2.lottie"
  background="transparent" speed="1"
  style="width:200px;height:200px" autoplay loop>
</dotlottie-player>`;
document.body.appendChild(preloader);

const script = document.createElement("script");
script.src = "https://unpkg.com/@dotlottie/player-component@latest/dist/dotlottie-player.js";
document.head.appendChild(script);

setTimeout(() => {
  preloader.style.opacity = "0";
  setTimeout(() => preloader.remove(), 500);
}, 1000);

// ======= AUTH STATE =======
const srToken = sessionStorage.getItem("sr_token");
const srName  = sessionStorage.getItem("sr_user_name");

const authLabel = document.getElementById("header-auth-label");
const authBtn   = document.getElementById("header-auth-btn");

if (srToken && srName) {
  if (authLabel) authLabel.textContent = srName;
  if (authBtn)   authBtn.title = "პროფილი";
} else {
  if (authLabel) authLabel.textContent = "Sign In / Register";
}

// ======= AUTH MODAL =======
const authModal = document.createElement("div");
authModal.id = "auth-modal";
authModal.style.cssText = `
  display: none;
  position: fixed; inset: 0; z-index: 8888;
  background: rgba(10,22,40,0.55);
  backdrop-filter: blur(4px);
  align-items: center;
  justify-content: center;
`;
authModal.innerHTML = `
  <div style="
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(10,22,40,0.22);
    padding: 48px 40px 40px;
    max-width: 400px;
    width: 90%;
    text-align: center;
    animation: modalIn .3s ease both;
    position: relative;
  ">
    <button id="auth-modal-close" style="
      position: absolute; top: 16px; right: 18px;
      background: none; border: none; font-size: 22px;
      color: #94a3b8; cursor: pointer; line-height: 1;
    ">✕</button>

   

    <h3 style="
      font-size: 1.35rem; font-weight: 700;
      color: #0a1628; margin-bottom: 10px;
      font-family: 'Noto Sans Georgian', sans-serif;
    ">შეცდომა!</h3>

    <p style="
      font-size: .93rem; color: #475569;
      margin-bottom: 28px; line-height: 1.6;
      font-family: 'Noto Sans Georgian', sans-serif;
    ">ბილეთის შესაძენად გთხოვთ ჯერ შეხვიდეთ თქვენს ანგარიშზე ან დარეგისტრირდეთ.</p>

    <a href="./auth/auth.html" style="
      display: inline-flex; align-items: center; justify-content: center; gap: 10px;
      width: 100%; padding: 14px 20px;
      background: linear-gradient(135deg, #1d4ed8, #2563eb);
      border: none; border-radius: 10px;
      color: #fff; font-size: 1rem; font-weight: 700;
      font-family: 'Noto Sans Georgian', sans-serif;
      text-decoration: none;
      box-shadow: 0 4px 18px rgba(37,99,235,.4);
      transition: all .25s;
    "
    onmouseover="this.style.boxShadow='0 6px 24px rgba(37,99,235,.6)'"
    onmouseout="this.style.boxShadow='0 4px 18px rgba(37,99,235,.4)'"
    >
      შესვლა / რეგისტრაცია
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
  <style>
    @keyframes modalIn {
      from { opacity: 0; transform: translateY(24px) scale(.97); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
  </style>
`;
document.body.appendChild(authModal);

function showAuthModal() {
  authModal.style.display = "flex";
}
function hideAuthModal() {
  authModal.style.display = "none";
}

document.getElementById("auth-modal-close").onclick = hideAuthModal;
authModal.addEventListener("click", e => { if (e.target === authModal) hideAuthModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") hideAuthModal(); });

// ======= BOOKING LOGIC =======
const MONTHS = ["იანვარი","თებერვალი","მარტი","აპრილი","მაისი","ივნისი","ივლისი","აგვისტო","სექტემბერი","ოქტომბერი","ნოემბერი","დეკემბერი"];
const $ = id => document.getElementById(id);

let STATIONS = [], fromId = null, toId = null, chosenDate = null, calDate = new Date();

fetch("https://railway.stepprojects.ge/api/stations")
  .then(res => res.json())
  .then(data => STATIONS = data);

const closeAll = () => {
  document.querySelectorAll(".booking-dropdown, .booking-calendar").forEach(el => el.classList.remove("open"));
  document.querySelectorAll(".booking-field button").forEach(el => el.classList.remove("open"));
  $("booking-overlay").classList.remove("active");
};

const openPopup = (popup, btn) => {
  closeAll();
  popup.classList.add("open");
  btn.classList.add("open");
  $("booking-overlay").classList.add("active");
};

const fillDrop = (ul, exclude, selected, onPick) => {
  ul.innerHTML = STATIONS
    .filter(s => s.id !== exclude)
    .map(s => `<li><button class="${s.id === selected ? "active" : ""}" data-id="${s.id}">${s.name}</button></li>`)
    .join("");
  ul.querySelectorAll("button").forEach(btn =>
    btn.onclick = () => { onPick(btn.dataset.id, btn.textContent); closeAll(); }
  );
};

$("btn-from").onclick = () => {
  const drop = $("drop-from");
  if (drop.classList.contains("open")) { closeAll(); return; }
  if (!STATIONS.length) return;
  fillDrop(drop, toId, fromId, (id, name) => {
    fromId = id; $("input-from").value = id;
    $("btn-from").querySelector("span").textContent = name;
    $("btn-from").classList.add("filled");
  });
  openPopup(drop, $("btn-from"));
};

$("btn-to").onclick = () => {
  const drop = $("drop-to");
  if (drop.classList.contains("open")) { closeAll(); return; }
  if (!STATIONS.length) return;
  fillDrop(drop, fromId, toId, (id, name) => {
    toId = id; $("input-to").value = id;
    $("btn-to").querySelector("span").textContent = name;
    $("btn-to").classList.add("filled");
  });
  openPopup(drop, $("btn-to"));
};

const renderCal = () => {
  const y = calDate.getFullYear(), m = calDate.getMonth();
  const today = new Date(); today.setHours(0,0,0,0);
  $("cal-title").textContent = `${MONTHS[m]} ${y}`;
  const grid = $("cal-grid");
  grid.innerHTML = "";
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  for (let i = 0; i < offset; i++) grid.innerHTML += `<button type="button" disabled></button>`;
  for (let d = 1; d <= new Date(y, m+1, 0).getDate(); d++) {
    const date = new Date(y, m, d);
    const cls = date < today ? "disabled" : date.toDateString() === chosenDate?.toDateString() ? "selected" : date.toDateString() === today.toDateString() ? "today" : "";
    grid.innerHTML += `<button type="button" ${date < today ? "disabled" : ""} class="${cls}" data-ts="${date.getTime()}">${d}</button>`;
  }
  grid.querySelectorAll("button[data-ts]").forEach(btn =>
    btn.onclick = () => pickDate(new Date(+btn.dataset.ts))
  );
};

const pickDate = date => {
  chosenDate = date;
  $("input-date").value = date.toISOString();
  $("btn-date").querySelector("span").textContent = date.toLocaleDateString("ka-GE");
  $("btn-date").classList.add("filled");
  closeAll();
};

$("btn-date").onclick = () => {
  const cal = $("cal");
  if (cal.classList.contains("open")) { closeAll(); return; }
  calDate = chosenDate ? new Date(chosenDate) : new Date();
  renderCal();
  openPopup(cal, $("btn-date"));
};

$("cal-prev").onclick  = () => { calDate.setMonth(calDate.getMonth()-1); renderCal(); };
$("cal-next").onclick  = () => { calDate.setMonth(calDate.getMonth()+1); renderCal(); };
$("cal-today").onclick = () => pickDate(new Date());
$("booking-overlay").onclick = closeAll;

$("btn-search").onclick = () => {
  // ======= AUTH GUARD =======
  if (!sessionStorage.getItem("sr_token")) {
    showAuthModal();
    return;
  }

  if (!fromId || !toId || !chosenDate) {
    alert("ყველა ველი შესავსებია");
    return;
  }

  const fromStation = STATIONS.find(s => s.id == fromId);
  const toStation   = STATIONS.find(s => s.id == toId);

  sessionStorage.setItem("trainSearch", JSON.stringify({
    fromId,
    toId,
    fromName:   fromStation?.name ?? fromId,
    toName:     toStation?.name   ?? toId,
    date:       chosenDate.toISOString(),
    passengers: parseInt($("passengers").value) || 1,
  }));

  window.location.href = "./train-find/train.html";
};
