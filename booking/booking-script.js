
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

// 'use strict';

// const BASE = 'https://railway.stepprojects.ge';

// let state        = buildState();
// let vagons       = [];
// let modalPaxIdx  = 0;
// let pickedSeat   = null;
// let pickedVagon  = null;
// let toastTimer   = null;


// function buildState() {
//   try {
//     var saved = JSON.parse(sessionStorage.getItem('bookingState') || 'null');
//     if (saved && saved.route && saved.route.trainId) return saved;
//   } catch (_) {}

//   var s = {};
//   try { s = JSON.parse(sessionStorage.getItem('trainSearch') || '{}'); } catch (_) {}

//   return {
//     route: {
//       trainId:        s.trainId                  || '',
//       trainName:      s.trainName                || '',
//       from:           s.fromName                 || '',
//       to:             s.toName                   || '',
//       depTime:        s.depTime                  || '',
//       arrTime:        s.arrTime                  || '',
//       date:           s.date                     || '',
//       passengerCount: Number(s.passengers)       || 1,   
//       apiId:          s.apiId                    || null,
//       wagonDay:       s.wagonDay                 || '',
//     },
//     contact:    { email: '', phone: '' },
//     passengers: [],
//     invoice:    null,
//   };
// }

// function save() {
//   var total = 0;
//   var lines = state.passengers
//     .filter(function (p) { return p.seatNum; })
//     .map(function (p) {
//       total += Number(p.price) || 0;
//       return {
//         name:      p.name,
//         surname:   p.surname,
//         idNum:     p.idNum,
//         seatId:    p.seatId,
//         seatApiId: p.seatId,
//         seatNum:   p.seatNum,
//         vagonName: p.vagonName,
//         price:     p.price,
//       };
//     });
//   state.invoice = { lines: lines, total: total };
//   sessionStorage.setItem('bookingState', JSON.stringify(state));
// }
// function initPassengers() {
//   var n = Number(state.route.passengerCount) || 1;
//   while (state.passengers.length < n) {
//     state.passengers.push({
//       name: '', surname: '', idNum: '',
//       seatId: null, seatNum: null,
//       vagonId: null, vagonName: null,
//       price: 0,
//     });
//   }
//   state.passengers = state.passengers.slice(0, n);
// }


// function fetchVagons() {
//   return fetch(BASE + '/api/vagons')
//     .then(function (r) { return r.json(); })
//     .then(function (data) {
//       var tid = state.route.apiId;
//       vagons = tid
//         ? data.filter(function (v) { return String(v.trainId) === String(tid); })
//         : data;
//       return vagons;
//     });
// }

// function fetchVagon(id) {
//   return fetch(BASE + '/api/getvagon/' + id)
//     .then(function (r) { return r.json(); });
// }


// function esc(s) {
//   return (s || '').replace(/"/g, '&quot;');
// }

// function wagonImg(name) {
//   var n = (name || '').toLowerCase();
//   if (n.indexOf('ბიზ') !== -1 || n.indexOf('biz') !== -1)
//     return BASE + '/images/lastWagon.png';
//   if ((n.indexOf('i კლ') !== -1 || n.indexOf('პირველ') !== -1) && n.indexOf('ii') === -1)
//     return BASE + '/images/firstWagon.png';
//   return BASE + '/images/midWagon.png';
// }

// function wagonOrder(name) {
//   var n = (name || '').toLowerCase();
//   if (n.indexOf('ბიზ') !== -1 || n.indexOf('biz') !== -1) return 3;
//   if ((n.indexOf('i კლ') !== -1 || n.indexOf('პირველ') !== -1) && n.indexOf('ii') === -1) return 1;
//   return 2; 
// }

// function bagItem(red, name, desc, ok) {
//   var ic   = red ? '#ef4444' : '#2c3e9e';
//   var ib   = red ? 'bag-icon--red' : '';
//   var chk  = ok
//     ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>'
//     : '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>';
//   var path = red
//     ? '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 5V3h8v2"/><line x1="9" y1="12" x2="15" y2="12"/>'
//     : '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/>';
//   return (
//     '<div class="bag-item">'
//     + '<div class="bag-icon ' + ib + '"><svg viewBox="0 0 24 24" fill="none" stroke="' + ic + '" stroke-width="1.8">' + path + '</svg></div>'
//     + '<div>'
//     + '<div class="bag-name">' + name + '</div>'
//     + '<div class="bag-desc">' + desc + '</div>'
//     + '<div class="bag-status ' + (ok ? 'bag-status--yes' : 'bag-status--no') + '">' + chk + (ok ? 'Included' : 'Not Included') + '</div>'
//     + '</div></div>'
//   );
// }

// function renderTrainInfo() {
//   var r = state.route;
//   var dateStr = '';
//   if (r.date) {
//     try { dateStr = new Date(r.date).toLocaleDateString('ka-GE', { day: 'numeric', month: 'short', year: 'numeric' }); }
//     catch (_) { dateStr = r.wagonDay || ''; }
//   } else {
//     dateStr = r.wagonDay || '';
//   }

//   document.getElementById('trainInfoRow').innerHTML =
//     '<div class="tc-info">'
//     + '<div class="tc-id">'   + (r.trainId   || '') + '</div>'
//     + '<div class="tc-name">' + (r.trainName || '') + '</div>'
//     + (dateStr ? '<div class="tc-meta">' + dateStr + ' &nbsp;·&nbsp; ' + r.passengerCount + ' მგზავრი</div>' : '')
//     + '</div>'
//     + '<div class="tc-time"><div class="t-val">' + (r.depTime || '--:--') + '</div><div class="t-city">' + (r.from || '') + '</div></div>'
//     + '<div class="tc-arrow">→</div>'
//     + '<div class="tc-time"><div class="t-val">' + (r.arrTime || '--:--') + '</div><div class="t-city">' + (r.to || '') + '</div></div>';
// }


// function renderPassengers() {
//   var box = document.getElementById('passengersContainer');
//   box.innerHTML = '';

//   state.passengers.forEach(function (p, i) {
//     var has = p.seatNum && p.vagonName;
//     var el  = document.createElement('div');
//     el.className = 'pax-block';

//     el.innerHTML =
//       '<div class="pax-head">'
//       + '<div class="pax-num">' + (i + 1) + '</div>'
//       + '<div class="pax-label">მგზავრი ' + (i + 1) + '</div>'
//       + '<span class="chip' + (has ? '' : ' chip--empty') + '">'
//       + (has ? p.seatNum + ' · ' + p.vagonName : 'ადგილი არ არის')
//       + '</span>'
//       + '</div>'
//       + '<div class="pax-body">'
//       +   '<div class="pax-fields">'
//       +     '<div class="form-grp"><label>ადგილი</label>'
//       +       '<button class="btn-seat' + (has ? '' : ' btn-seat--empty') + '" onclick="openModal(' + i + ')">'
//       +         (has
//                   ? '<span class="s-num">' + p.seatNum + '</span>'
//                     + '<span class="s-cls">' + p.vagonName + '</span>'
//                     + '<span class="s-price">' + Number(p.price).toFixed(2) + '₾</span>'
//                   : '+ აირჩიე')
//       +       '</button>'
//       +     '</div>'
//       +     '<div class="form-grp"><label>სახელი</label>'
//       +       '<input class="field" placeholder="სახელი" value="' + esc(p.name) + '" oninput="upd(' + i + ',\'name\',this.value)"/>'
//       +     '</div>'
//       +     '<div class="form-grp"><label>გვარი</label>'
//       +       '<input class="field" placeholder="გვარი" value="' + esc(p.surname) + '" oninput="upd(' + i + ',\'surname\',this.value)"/>'
//       +     '</div>'
//       +     '<div class="form-grp"><label>პირადი ნომ.</label>'
//       +       '<input class="field" placeholder="XXXXXXXXXX" value="' + esc(p.idNum) + '" oninput="upd(' + i + ',\'idNum\',this.value)"/>'
//       +     '</div>'
//       +   '</div>'
//       +   '<div class="baggage-grid">'
//       +     bagItem(false, 'Personal Item', 'Purse, small backpack, briefcase', true)
//       +     bagItem(false, 'Carry-on Bag',  'Fits in overhead bin or under the seat', true)
//       +     bagItem(true,  'Checked Bags',  'Large bag, purse, small backpack', false)
//       +   '</div>'
//       + '</div>';

//     box.appendChild(el);
//   });
// }

// function upd(i, f, v) { state.passengers[i][f] = v; save(); }

// function renderCalc() {
//   var rows  = document.getElementById('calcRows');
//   var total = document.getElementById('calcTotal');
//   var seated = state.passengers.filter(function (p) { return p.seatNum; });

//   if (!seated.length) {
//     rows.innerHTML = '<div class="calc-empty">ადგილები ჯერ არ არის არჩეული</div>';
//     total.textContent = '0.00₾';
//     return;
//   }

//   rows.innerHTML = '';
//   var sum = 0;

//   state.passengers.forEach(function (p, i) {
//     if (!p.seatNum) return;
//     var price = Number(p.price) || 0;
//     sum += price;

//     var row = document.createElement('div');
//     row.className = 'calc-row';
//     row.innerHTML =
//       '<div>'
//       + '<div class="calc-pax">მგზავრი ' + (i + 1) + ' — ადგ. ' + p.seatNum + '</div>'
//       + '<div class="calc-sub">' + (p.vagonName || '') + '</div>'
//       + '</div>'
//       + '<div class="calc-price">' + price.toFixed(2) + '₾</div>';
//     rows.appendChild(row);
//   });

//   total.textContent = sum.toFixed(2) + '₾';
// }

// function openModal(idx) {
//   modalPaxIdx = idx;
//   pickedSeat  = null;
//   pickedVagon = null;

//   document.getElementById('stepPick').classList.remove('hidden');
//   document.getElementById('stepSeats').classList.add('hidden');

//   var strip = document.getElementById('wagonStrip');

//   function buildCards() {
//     strip.innerHTML = '';
//     var sorted = vagons.slice().sort(function(a, b) {
//       return wagonOrder(a.name) - wagonOrder(b.name);
//     });
//     sorted.forEach(function (v) {
//       var prices = (v.seats || []).map(function (s) { return s.price || 0; }).filter(Boolean);
//       var minP   = prices.length ? Math.min.apply(null, prices) : null;

//       var card = document.createElement('div');
//       card.className   = 'wagon-card';
//       card.dataset.vid = v.id;

//       if (minP !== null) {
//         var badge = document.createElement('div');
//         badge.className   = 'wagon-card__price';
//         badge.textContent = 'от ' + minP + '₾';
//         card.appendChild(badge);
//       }

//       var img = document.createElement('img');
//       img.src     = wagonImg(v.name);
//       img.alt     = v.name;
//       img.onerror = function () { this.style.display = 'none'; };
//       card.appendChild(img);

//       var lbl = document.createElement('div');
//       lbl.className   = 'wagon-card__label';
//       lbl.textContent = v.name;
//       card.appendChild(lbl);

//       card.onclick = function () { selectVagon(v); };
//       strip.appendChild(card);
//     });
//   }

//   if (!vagons.length) {
//     strip.innerHTML = '<div style="text-align:center;padding:30px;color:#6b7280;font-size:.84rem">იტვირთება...</div>';
//     document.getElementById('seatModal').classList.add('open');
//     fetchVagons()
//       .then(buildCards)
//       .catch(function () {
//         strip.innerHTML = '<div style="text-align:center;padding:20px;color:#e53e3e">ვაგონები ვერ ჩაიტვირთა</div>';
//       });
//     return;
//   }

//   buildCards();
//   document.getElementById('seatModal').classList.add('open');
// }

// function selectVagon(v) {
//   pickedVagon = v;
//   pickedSeat  = null;

//   document.querySelectorAll('.wagon-card').forEach(function (c) {
//     c.classList.toggle('active', parseInt(c.dataset.vid) === v.id);
//   });

//   document.getElementById('stepPick').classList.add('hidden');
//   document.getElementById('stepSeats').classList.remove('hidden');

//   document.getElementById('wagonLabel').textContent =
//     'ვაგონი ' + (v.trainNumber || '') + ' — ' + v.name;

//   var prices = (v.seats || []).map(function (s) { return s.price || 0; }).filter(Boolean);
//   var minP   = prices.length ? Math.min.apply(null, prices) : null;
//   var maxP   = prices.length ? Math.max.apply(null, prices) : null;
//   var pb     = document.getElementById('wagonPriceBadge');
//   pb.innerHTML = minP !== null
//     ? 'ფასი: <strong>' + minP + '₾</strong>' + (maxP !== minP ? ' — <strong>' + maxP + '₾</strong>' : '')
//     : '';

//   fetchVagon(v.id)
//     .then(function (fresh) { v.seats = fresh.seats || v.seats; renderSeatMap(v); })
//     .catch(function ()     { renderSeatMap(v); });
// }

// function backToWagons() {
//   document.getElementById('stepPick').classList.remove('hidden');
//   document.getElementById('stepSeats').classList.add('hidden');
//   pickedSeat = null;
// }


// function renderSeatMap(v) {
//   var map = document.getElementById('seatMap');
//   map.innerHTML = '';

//   var sessionTaken = state.passengers
//     .filter(function (p, i) { return i !== modalPaxIdx && p.seatId; })
//     .map(function (p) { return p.seatId; });

//   var seats = (v.seats || []).slice().sort(function (a, b) {
//     var ra = parseInt(a.number), rb = parseInt(b.number);
//     return ra !== rb ? ra - rb : a.number.localeCompare(b.number);
//   });

//   var rowMap = {};
//   seats.forEach(function (s) {
//     var rn  = parseInt(s.number);
//     var ltr = s.number.replace(/[0-9]/g, '');
//     if (!rowMap[rn]) rowMap[rn] = {};
//     rowMap[rn][ltr] = s;
//   });

//   var rows = Object.keys(rowMap).sort(function (a, b) { return a - b; });

//   var colLeft = document.createElement('div');
//   colLeft.className = 'seat-col';

//   var toiletTopLeft = document.createElement('div');
//   toiletTopLeft.className = 'seat-col__toilet';
//   toiletTopLeft.textContent = 'Toilet';
//   colLeft.appendChild(toiletTopLeft);

//   rows.forEach(function (rn) {
//     var cols = rowMap[rn];
//     ['A', 'B'].forEach(function (col) {
//       var s = cols[col];
//       if (!s) { colLeft.appendChild(document.createElement('div')); return; }
//       colLeft.appendChild(makeBtn(s, sessionTaken));
//     });
//   });

//   var emptyBotLeft = document.createElement('div');
//   emptyBotLeft.className = 'seat-col__empty';
//   colLeft.appendChild(emptyBotLeft);

//   map.appendChild(colLeft);

//   var colRight = document.createElement('div');
//   colRight.className = 'seat-col';

//   var emptyTopRight = document.createElement('div');
//   emptyTopRight.className = 'seat-col__empty';
//   colRight.appendChild(emptyTopRight);

//   rows.forEach(function (rn) {
//     var cols = rowMap[rn];
//     ['C', 'D'].forEach(function (col) {
//       var s = cols[col];
//       if (!s) { colRight.appendChild(document.createElement('div')); return; }
//       colRight.appendChild(makeBtn(s, sessionTaken));
//     });
//   });

//   var toiletBotRight = document.createElement('div');
//   toiletBotRight.className = 'seat-col__toilet';
//   toiletBotRight.textContent = 'Toilet';
//   colRight.appendChild(toiletBotRight);

//   map.appendChild(colRight);
// }

// function makeBtn(s, sessionTaken) {
//   var occ    = s.isOccupied || sessionTaken.indexOf(s.seatId) !== -1;
//   var isMine = state.passengers[modalPaxIdx].seatId === s.seatId;

//   var btn = document.createElement('button');
//   btn.type        = 'button';
//   btn.className   = 'seat-btn ' + (isMine ? 'seat-btn--mine' : occ ? 'seat-btn--taken' : 'seat-btn--free');
//   btn.textContent = s.number;
//   btn.disabled    = occ && !isMine;

//   if (s.price) btn.dataset.price = s.price;
//   if (!occ || isMine) {
//     btn.addEventListener('click', function () { pickSeat(s, btn); });
//   }
//   return btn;
// }


// function pickSeat(s, btn) {
//   document.querySelectorAll('#seatMap .seat-btn--mine').forEach(function (b) {
//     b.classList.replace('seat-btn--mine', 'seat-btn--free');
//   });
//   btn.classList.replace('seat-btn--free', 'seat-btn--mine');
//   pickedSeat = s;
// }

// function confirmSeat() {
//   if (!pickedSeat || !pickedVagon) { toast('გთხოვთ, აირჩიეთ ადგილი', 'error'); return; }

//   var p       = state.passengers[modalPaxIdx];
//   p.seatId    = pickedSeat.seatId;
//   p.seatNum   = pickedSeat.number;
//   p.vagonId   = pickedVagon.id;
//   p.vagonName = pickedVagon.name;
//   p.price     = pickedSeat.price || 0;   

//   save();
//   renderPassengers();
//   renderCalc();
//   closeModal();
//   toast('მგზავრი ' + (modalPaxIdx + 1) + ': ადგ. ' + p.seatNum + ' · ' + p.vagonName, 'success');
// }

// function closeModal() {
//   document.getElementById('seatModal').classList.remove('open');
//   pickedSeat  = null;
//   pickedVagon = null;
// }

// document.getElementById('btnRegister').addEventListener('click', function () {
//   if (!state.passengers.every(function (p) { return p.seatNum; })) {
//     toast('გთხოვთ, ყველა მგზავრს აირჩიეთ ადგილი', 'error'); return;
//   }
//   if (!state.contact.email) {
//     toast('გთხოვთ, შეიყვანეთ ელ-ფოსტა', 'error'); return;
//   }
//   if (!document.getElementById('agreeCheck').checked) {
//     toast('გთხოვთ, დაეთანხმეთ წესებს', 'error'); return;
//   }
//   save();
//   window.location.href = '../register/register.html';
// });

// function toast(msg, type) {
//   var el = document.getElementById('toast');
//   el.textContent = msg;
//   el.className   = 'toast ' + (type || 'success') + ' show';
//   clearTimeout(toastTimer);
//   toastTimer = setTimeout(function () { el.className = 'toast hide'; }, 3200);
// }


// initPassengers();              
// renderTrainInfo();
// renderPassengers();
// renderCalc();

// document.getElementById('contactEmail').value = state.contact.email || '';
// document.getElementById('contactPhone').value = state.contact.phone || '';

// fetchVagons()
//   .catch(function (err) { console.warn('[booking] API error:', err); })
//   .finally(function () { _dataReady = true; _hidePreloader(); });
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

'use strict';

const BASE = 'https://railway.stepprojects.ge';

let state        = buildState();
let vagons       = [];
let modalPaxIdx  = 0;
let pickedSeat   = null;
let pickedVagon  = null;
let toastTimer   = null;


function buildState() {
  try {
    var saved = JSON.parse(sessionStorage.getItem('bookingState') || 'null');
    if (saved && saved.route && saved.route.trainId) return saved;
  } catch (_) {}

  var s = {};
  try { s = JSON.parse(sessionStorage.getItem('trainSearch') || '{}'); } catch (_) {}

  return {
    route: {
      trainId:        s.trainId                  || '',
      trainName:      s.trainName                || '',
      from:           s.fromName                 || '',
      to:             s.toName                   || '',
      depTime:        s.depTime                  || '',
      arrTime:        s.arrTime                  || '',
      date:           s.date                     || '',
      passengerCount: Number(s.passengers)       || 1,   
      apiId:          s.apiId                    || null,
      wagonDay:       s.wagonDay                 || '',
    },
    contact:    { email: '', phone: '' },
    passengers: [],
    invoice:    null,
  };
}

function save() {
  var total = 0;
  var lines = state.passengers
    .filter(function (p) { return p.seatNum; })
    .map(function (p) {
      total += Number(p.price) || 0;
      return {
        name:      p.name,
        surname:   p.surname,
        idNum:     p.idNum,
        seatId:    p.seatId,
        seatApiId: p.seatId,
        seatNum:   p.seatNum,
        vagonName: p.vagonName,
        price:     p.price,
      };
    });
  state.invoice = { lines: lines, total: total };
  sessionStorage.setItem('bookingState', JSON.stringify(state));
}

function initPassengers() {
  var n = Number(state.route.passengerCount) || 1;
  while (state.passengers.length < n) {
    state.passengers.push({
      name: '', surname: '', idNum: '',
      seatId: null, seatNum: null,
      vagonId: null, vagonName: null,
      price: 0,
    });
  }
  state.passengers = state.passengers.slice(0, n);
}


function fetchVagons() {
  return fetch(BASE + '/api/vagons')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var tid = state.route.apiId;
      vagons = tid
        ? data.filter(function (v) { return String(v.trainId) === String(tid); })
        : data;
      return vagons;
    });
}

function fetchVagon(id) {
  return fetch(BASE + '/api/getvagon/' + id)
    .then(function (r) { return r.json(); });
}


function esc(s) {
  return (s || '').replace(/"/g, '&quot;');
}

function wagonImg(name) {
  var n = (name || '').toLowerCase();
  if (n.indexOf('ბიზ') !== -1 || n.indexOf('biz') !== -1)
    return BASE + '/images/lastWagon.png';
  if ((n.indexOf('i კლ') !== -1 || n.indexOf('პირველ') !== -1) && n.indexOf('ii') === -1)
    return BASE + '/images/firstWagon.png';
  return BASE + '/images/midWagon.png';
}

function wagonOrder(name) {
  var n = (name || '').toLowerCase();
  if (n.indexOf('ბიზ') !== -1 || n.indexOf('biz') !== -1) return 3;
  if ((n.indexOf('i კლ') !== -1 || n.indexOf('პირველ') !== -1) && n.indexOf('ii') === -1) return 1;
  return 2; 
}

function bagItem(red, name, desc, ok) {
  var ic   = red ? '#ef4444' : '#2c3e9e';
  var ib   = red ? 'bag-icon--red' : '';
  var chk  = ok
    ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>'
    : '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  var path = red
    ? '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 5V3h8v2"/><line x1="9" y1="12" x2="15" y2="12"/>'
    : '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/>';
  return (
    '<div class="bag-item">'
    + '<div class="bag-icon ' + ib + '"><svg viewBox="0 0 24 24" fill="none" stroke="' + ic + '" stroke-width="1.8">' + path + '</svg></div>'
    + '<div>'
    + '<div class="bag-name">' + name + '</div>'
    + '<div class="bag-desc">' + desc + '</div>'
    + '<div class="bag-status ' + (ok ? 'bag-status--yes' : 'bag-status--no') + '">' + chk + (ok ? 'Included' : 'Not Included') + '</div>'
    + '</div></div>'
  );
}

function renderTrainInfo() {
  var r = state.route;
  var dateStr = '';
  if (r.date) {
    try { dateStr = new Date(r.date).toLocaleDateString('ka-GE', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (_) { dateStr = r.wagonDay || ''; }
  } else {
    dateStr = r.wagonDay || '';
  }

  document.getElementById('trainInfoRow').innerHTML =
    '<div class="tc-info">'
    + '<div class="tc-id">'   + (r.trainId   || '') + '</div>'
    + '<div class="tc-name">' + (r.trainName || '') + '</div>'
    + (dateStr ? '<div class="tc-meta">' + dateStr + ' &nbsp;·&nbsp; ' + r.passengerCount + ' მგზავრი</div>' : '')
    + '</div>'
    + '<div class="tc-time"><div class="t-val">' + (r.depTime || '--:--') + '</div><div class="t-city">' + (r.from || '') + '</div></div>'
    + '<div class="tc-arrow">→</div>'
    + '<div class="tc-time"><div class="t-val">' + (r.arrTime || '--:--') + '</div><div class="t-city">' + (r.to || '') + '</div></div>';
}


function renderPassengers() {
  var box = document.getElementById('passengersContainer');
  box.innerHTML = '';

  state.passengers.forEach(function (p, i) {
    var has = p.seatNum && p.vagonName;
    var el  = document.createElement('div');
    el.className = 'pax-block';

    el.innerHTML =
      '<div class="pax-head">'
      + '<div class="pax-num">' + (i + 1) + '</div>'
      + '<div class="pax-label">მგზავრი ' + (i + 1) + '</div>'
      + '<span class="chip' + (has ? '' : ' chip--empty') + '">'
      + (has ? p.seatNum + ' · ' + p.vagonName : 'ადგილი არ არის')
      + '</span>'
      + '</div>'
      + '<div class="pax-body">'
      +   '<div class="pax-fields">'
      +     '<div class="form-grp"><label>ადგილი</label>'
      +       '<button class="btn-seat' + (has ? '' : ' btn-seat--empty') + '" onclick="openModal(' + i + ')">'
      +         (has
                  ? '<span class="s-num">' + p.seatNum + '</span>'
                    + '<span class="s-cls">' + p.vagonName + '</span>'
                    + '<span class="s-price">' + Number(p.price).toFixed(2) + '₾</span>'
                  : '+ აირჩიე')
      +       '</button>'
      +     '</div>'
      +     '<div class="form-grp"><label>სახელი</label>'
      +       '<input class="field" placeholder="სახელი" value="' + esc(p.name) + '" oninput="upd(' + i + ',\'name\',this.value)"/>'
      +     '</div>'
      +     '<div class="form-grp"><label>გვარი</label>'
      +       '<input class="field" placeholder="გვარი" value="' + esc(p.surname) + '" oninput="upd(' + i + ',\'surname\',this.value)"/>'
      +     '</div>'
      +     '<div class="form-grp"><label>პირადი ნომ.</label>'
      +       '<input class="field" placeholder="XXXXXXXXXX" value="' + esc(p.idNum) + '" oninput="upd(' + i + ',\'idNum\',this.value)"/>'
      +     '</div>'
      +   '</div>'
      +   '<div class="baggage-grid">'
      +     bagItem(false, 'Personal Item', 'Purse, small backpack, briefcase', true)
      +     bagItem(false, 'Carry-on Bag',  'Fits in overhead bin or under the seat', true)
      +     bagItem(true,  'Checked Bags',  'Large bag, purse, small backpack', false)
      +   '</div>'
      + '</div>';

    box.appendChild(el);
  });
}

function upd(i, f, v) { state.passengers[i][f] = v; save(); }

function renderCalc() {
  var rows  = document.getElementById('calcRows');
  var total = document.getElementById('calcTotal');
  var seated = state.passengers.filter(function (p) { return p.seatNum; });

  if (!seated.length) {
    rows.innerHTML = '<div class="calc-empty">ადგილები ჯერ არ არის არჩეული</div>';
    total.textContent = '0.00₾';
    return;
  }

  rows.innerHTML = '';
  var sum = 0;

  state.passengers.forEach(function (p, i) {
    if (!p.seatNum) return;
    var price = Number(p.price) || 0;
    sum += price;

    var row = document.createElement('div');
    row.className = 'calc-row';
    row.innerHTML =
      '<div>'
      + '<div class="calc-pax">მგზავრი ' + (i + 1) + ' — ადგ. ' + p.seatNum + '</div>'
      + '<div class="calc-sub">' + (p.vagonName || '') + '</div>'
      + '</div>'
      + '<div class="calc-price">' + price.toFixed(2) + '₾</div>';
    rows.appendChild(row);
  });

  total.textContent = sum.toFixed(2) + '₾';
}

function openModal(idx) {
  modalPaxIdx = idx;
  pickedSeat  = null;
  pickedVagon = null;

  document.getElementById('stepPick').classList.remove('hidden');
  document.getElementById('stepSeats').classList.add('hidden');

  var strip = document.getElementById('wagonStrip');

  function buildCards() {
    strip.innerHTML = '';
    var sorted = vagons.slice().sort(function(a, b) {
      return wagonOrder(a.name) - wagonOrder(b.name);
    });
    sorted.forEach(function (v) {
      var prices = (v.seats || []).map(function (s) { return s.price || 0; }).filter(Boolean);
      var minP   = prices.length ? Math.min.apply(null, prices) : null;

      var card = document.createElement('div');
      card.className   = 'wagon-card';
      card.dataset.vid = v.id;

      if (minP !== null) {
        var badge = document.createElement('div');
        badge.className   = 'wagon-card__price';
        badge.textContent = 'от ' + minP + '₾';
        card.appendChild(badge);
      }

      var img = document.createElement('img');
      img.src     = wagonImg(v.name);
      img.alt     = v.name;
      img.onerror = function () { this.style.display = 'none'; };
      card.appendChild(img);

      var lbl = document.createElement('div');
      lbl.className   = 'wagon-card__label';
      lbl.textContent = v.name;
      card.appendChild(lbl);

      card.onclick = function () { selectVagon(v); };
      strip.appendChild(card);
    });
  }

  if (!vagons.length) {
    strip.innerHTML = '<div style="text-align:center;padding:30px;color:#6b7280;font-size:.84rem">იტვირთება...</div>';
    document.getElementById('seatModal').classList.add('open');
    fetchVagons()
      .then(buildCards)
      .catch(function () {
        strip.innerHTML = '<div style="text-align:center;padding:20px;color:#e53e3e">ვაგონები ვერ ჩაიტვირთა</div>';
      });
    return;
  }

  buildCards();
  document.getElementById('seatModal').classList.add('open');
}

function selectVagon(v) {
  pickedVagon = v;
  pickedSeat  = null;

  document.querySelectorAll('.wagon-card').forEach(function (c) {
    c.classList.toggle('active', parseInt(c.dataset.vid) === v.id);
  });

  document.getElementById('stepPick').classList.add('hidden');
  document.getElementById('stepSeats').classList.remove('hidden');

  document.getElementById('wagonLabel').textContent =
    'ვაგონი ' + (v.trainNumber || '') + ' — ' + v.name;

  var prices = (v.seats || []).map(function (s) { return s.price || 0; }).filter(Boolean);
  var minP   = prices.length ? Math.min.apply(null, prices) : null;
  var maxP   = prices.length ? Math.max.apply(null, prices) : null;
  var pb     = document.getElementById('wagonPriceBadge');
  pb.innerHTML = minP !== null
    ? 'ფასი: <strong>' + minP + '₾</strong>' + (maxP !== minP ? ' — <strong>' + maxP + '₾</strong>' : '')
    : '';

  fetchVagon(v.id)
    .then(function (fresh) { v.seats = fresh.seats || v.seats; renderSeatMap(v); })
    .catch(function ()     { renderSeatMap(v); });
}

function backToWagons() {
  document.getElementById('stepPick').classList.remove('hidden');
  document.getElementById('stepSeats').classList.add('hidden');
  pickedSeat = null;
}


function renderSeatMap(v) {
  var map = document.getElementById('seatMap');
  map.innerHTML = '';

  var sessionTaken = state.passengers
    .filter(function (p, i) { return i !== modalPaxIdx && p.seatId; })
    .map(function (p) { return p.seatId; });

  var seats = (v.seats || []).slice().sort(function (a, b) {
    var ra = parseInt(a.number), rb = parseInt(b.number);
    return ra !== rb ? ra - rb : a.number.localeCompare(b.number);
  });

  var rowMap = {};
  seats.forEach(function (s) {
    var rn  = parseInt(s.number);
    var ltr = s.number.replace(/[0-9]/g, '');
    if (!rowMap[rn]) rowMap[rn] = {};
    rowMap[rn][ltr] = s;
  });

  var rows = Object.keys(rowMap).sort(function (a, b) { return a - b; });

  var colLeft = document.createElement('div');
  colLeft.className = 'seat-col';

  var toiletTopLeft = document.createElement('div');
  toiletTopLeft.className = 'seat-col__toilet';
  toiletTopLeft.textContent = 'Toilet';
  colLeft.appendChild(toiletTopLeft);

  rows.forEach(function (rn) {
    var cols = rowMap[rn];
    ['A', 'B'].forEach(function (col) {
      var s = cols[col];
      if (!s) { colLeft.appendChild(document.createElement('div')); return; }
      colLeft.appendChild(makeBtn(s, sessionTaken));
    });
  });

  var emptyBotLeft = document.createElement('div');
  emptyBotLeft.className = 'seat-col__empty';
  colLeft.appendChild(emptyBotLeft);

  map.appendChild(colLeft);

  var colRight = document.createElement('div');
  colRight.className = 'seat-col';

  var emptyTopRight = document.createElement('div');
  emptyTopRight.className = 'seat-col__empty';
  colRight.appendChild(emptyTopRight);

  rows.forEach(function (rn) {
    var cols = rowMap[rn];
    ['C', 'D'].forEach(function (col) {
      var s = cols[col];
      if (!s) { colRight.appendChild(document.createElement('div')); return; }
      colRight.appendChild(makeBtn(s, sessionTaken));
    });
  });

  var toiletBotRight = document.createElement('div');
  toiletBotRight.className = 'seat-col__toilet';
  toiletBotRight.textContent = 'Toilet';
  colRight.appendChild(toiletBotRight);

  map.appendChild(colRight);
}

function makeBtn(s, sessionTaken) {
  var occ    = s.isOccupied || sessionTaken.indexOf(s.seatId) !== -1;
  var isMine = state.passengers[modalPaxIdx].seatId === s.seatId;

  var btn = document.createElement('button');
  btn.type        = 'button';
  btn.className   = 'seat-btn ' + (isMine ? 'seat-btn--mine' : occ ? 'seat-btn--taken' : 'seat-btn--free');
  btn.textContent = s.number;
  btn.disabled    = occ && !isMine;

  if (s.price) btn.dataset.price = s.price;
  if (!occ || isMine) {
    btn.addEventListener('click', function () { pickSeat(s, btn); });
  }
  return btn;
}


function pickSeat(s, btn) {
  document.querySelectorAll('#seatMap .seat-btn--mine').forEach(function (b) {
    b.classList.replace('seat-btn--mine', 'seat-btn--free');
  });
  btn.classList.replace('seat-btn--free', 'seat-btn--mine');
  pickedSeat = s;
}

function confirmSeat() {
  if (!pickedSeat || !pickedVagon) { toast('გთხოვთ, აირჩიეთ ადგილი', 'error'); return; }

  var p       = state.passengers[modalPaxIdx];
  p.seatId    = pickedSeat.seatId;
  p.seatNum   = pickedSeat.number;
  p.vagonId   = pickedVagon.id;
  p.vagonName = pickedVagon.name;
  p.price     = pickedSeat.price || 0;   

  save();
  renderPassengers();
  renderCalc();
  closeModal();
  toast('მგზავრი ' + (modalPaxIdx + 1) + ': ადგ. ' + p.seatNum + ' · ' + p.vagonName, 'success');
}

function closeModal() {
  document.getElementById('seatModal').classList.remove('open');
  pickedSeat  = null;
  pickedVagon = null;
}

// ── Phone validation ──────────────────────────────────────────────
function handlePhone(input) {
  // Strip non-digits and enforce max 9 chars
  input.value = input.value.replace(/\D/g, '').slice(0, 9);
  state.contact.phone = input.value;
  save();

  // Clear error as user types (only if it was already shown)
  if (input.classList.contains('field--error')) {
    if (input.value.length === 9) {
      input.classList.remove('field--error');
      document.getElementById('phoneError').classList.remove('visible');
    }
  }
}

function validatePhone() {
  var input = document.getElementById('contactPhone');
  var err   = document.getElementById('phoneError');
  if (input.value.length !== 9) {
    input.classList.add('field--error');
    err.classList.add('visible');
    return false;
  }
  input.classList.remove('field--error');
  err.classList.remove('visible');
  return true;
}
// ──────────────────────────────────────────────────────────────────

document.getElementById('btnRegister').addEventListener('click', function () {
  if (!state.passengers.every(function (p) { return p.seatNum; })) {
    toast('გთხოვთ, ყველა მგზავრს აირჩიეთ ადგილი', 'error'); return;
  }
  if (!state.contact.email) {
    toast('გთხოვთ, შეიყვანეთ ელ-ფოსტა', 'error'); return;
  }
  if (!validatePhone()) {
    toast('გთხოვთ, შეიყვანეთ სწორი ტელეფონის ნომერი (9 ციფრი)', 'error'); return;
  }
  if (!document.getElementById('agreeCheck').checked) {
    toast('გთხოვთ, დაეთანხმეთ წესებს', 'error'); return;
  }
  save();
  window.location.href = '../register/register.html';
});

function toast(msg, type) {
  var el = document.getElementById('toast');
  el.textContent = msg;
  el.className   = 'toast ' + (type || 'success') + ' show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.className = 'toast hide'; }, 3200);
}


initPassengers();              
renderTrainInfo();
renderPassengers();
renderCalc();

document.getElementById('contactEmail').value = state.contact.email || '';
document.getElementById('contactPhone').value = state.contact.phone || '';

fetchVagons()
  .catch(function (err) { console.warn('[booking] API error:', err); })
  .finally(function () { _dataReady = true; _hidePreloader(); });
