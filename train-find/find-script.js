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


const $ = id => document.getElementById(id);
const GEO_DAYS = ["კვირა","ორშაბათი","სამშაბათი","ოთხშაბათი","ხუთშაბათი","პარასკევი","შაბათი"];

let params = {};
try { params = JSON.parse(sessionStorage.getItem("trainSearch") || "{}"); } catch(_) {}

if (params.fromName)   $("badge-from").textContent = params.fromName;
if (params.toName)     $("badge-to").textContent   = params.toName;
if (params.date)       $("badge-date").textContent = new Date(params.date).toLocaleDateString("ka-GE", { day:"numeric", month:"short", year:"numeric" });
if (params.passengers) $("badge-pass").textContent = params.passengers + " მგზავრი";

const trainList    = $("train-list");
const trainLoading = $("train-loading");
const trainEmpty   = $("train-empty");

function getAll() {
  trainLoading.style.display = "flex";

  fetch("https://railway.stepprojects.ge/api/trains")
    .then(res => res.json())
    .then(data => {
      trainLoading.style.display = "none";

      const chosenDay = params.date ? GEO_DAYS[new Date(params.date).getDay()] : null;

      const filtered = data.filter(t =>
        (!params.fromName || t.from === params.fromName) &&
        (!params.toName   || t.to   === params.toName)   &&
        (!chosenDay       || t.date === chosenDay)
      );

      if (filtered.length === 0) {
        trainEmpty.style.display = "flex";
        return;
      }

      for (let i = 0; i < filtered.length; i++) {
        const t = filtered[i];

        const row = document.createElement("div");
        row.className = "train-row";
        row.innerHTML = `
          <div class="row-name">
            <span class="row-number">#${t.number}</span>
            <span class="row-route">${t.name}</span>
          </div>
          <div class="row-time">
            <span class="time-val">${t.departure}</span>
            <span class="time-city">${t.from}</span>
          </div>
          <div class="row-time">
            <span class="time-val">${t.arrive}</span>
            <span class="time-city">${t.to}</span>
          </div>
          <div class="row-action">
            <button class="btn-book" data-id="${t.id}">დაჯავშნა</button>
          </div>
        `;

         row.querySelector(".btn-book").addEventListener("click", () => {

          sessionStorage.setItem("bookingState", JSON.stringify({
            route: {
              trainId:        "#" + t.number,
              trainName:      t.name,
              from:           t.from,
              to:             t.to,
              depTime:        t.departure,
              arrTime:        t.arrive,
              date:           params.date             || "",
              passengerCount: Number(params.passengers) || 1,
              apiId:          t.id,
              wagonDay:       t.date                  || "",
            },
            contact:    { email: "", phone: "" },
            passengers: [],
          }));

          window.location.href = "../booking/booking.html";
        });

        trainList.appendChild(row);
      }
    })
    .catch(err => {
      console.error(err);
      trainLoading.style.display = "none";
      trainEmpty.style.display   = "flex";
      trainEmpty.querySelector("p").textContent = "მონაცემების ჩატვირთვა ვერ მოხერხდა";
    });
}

getAll();








