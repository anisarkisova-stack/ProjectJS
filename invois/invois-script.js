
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

var ticketId   = '';
var cardMasked = '';
try { ticketId   = sessionStorage.getItem('lastTicketId')   || ''; } catch (_) {}
try { cardMasked = sessionStorage.getItem('lastCardMasked') || ''; } catch (_) {}

var st = null;
try {
  var inv = sessionStorage.getItem('invoiceData');
  if (inv) {
    var d = JSON.parse(inv);
    ticketId = d.ticketId || ticketId;
    st = {
      route: {
        trainId:   d.train.number,
        trainName: d.train.name,
        from:      d.train.from,
        to:        d.train.to,
        depTime:   d.train.departure,
        arrTime:   d.train.arrive,
        date:      d.date,
      },
      contact: { email: d.email || '', phone: d.phone || '' },
      passengers: (d.persons || []).map(function (p) {
        return {
          name:      p.name,
          surname:   p.surname,
          idNum:     p.idNumber,
          seatNum:   p.seatNum,
          vagonName: 'ვაგონი ' + p.vagonId,
          price:     p.price,
        };
      }),
      invoice: { total: d.ticketPrice }
    };
  } else {
    st = JSON.parse(sessionStorage.getItem('bookingState') || 'null');
  }
} catch (_) {}

var now = new Date();
document.getElementById('issueDate').textContent =
  now.getDate() + '-' + (now.getMonth() + 1) + '-' + now.getFullYear();
if (!st) {
  document.getElementById('ticketId').textContent = ticketId || '—';
} else {
  var r = st.route   || {};
  var c = st.contact || {};

  document.getElementById('ticketId').textContent = ticketId || '—';

  var fromStr = [r.from, r.depTime ? r.depTime + '-ზე' : ''].filter(Boolean).join(' ');
  var toStr   = [r.to,   r.arrTime ? r.arrTime + '-ზე' : ''].filter(Boolean).join(' ');
  if (fromStr) document.getElementById('fromVal').textContent = fromStr;
  if (toStr)   document.getElementById('toVal').textContent   = toStr;

  if (r.date) {
    var dateVal = r.date;
    if (r.date.indexOf('-') !== -1 && r.date.length > 6) {
      try {
        var td     = new Date(r.date);
        var days   = ['კვირა','ორშაბათი','სამშაბათი','ოთხშაბათი','ხუთშაბათი','პარასკევი','შაბათი'];
        var months = ['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'];
        dateVal = days[td.getDay()] + ' ' + td.getDate() + ' ' + months[td.getMonth()];
      } catch (_) {}
    }
    document.getElementById('travelDate').textContent = dateVal;
  }

  if (c.email) document.getElementById('emailVal').textContent = c.email;
  if (c.phone) document.getElementById('phoneVal').textContent = c.phone;

  var paxRows = document.getElementById('paxRows');
  if (st.passengers && st.passengers.length) {
    paxRows.innerHTML = '';
    var total = 0;

    st.passengers.forEach(function (p) {
      total += Number(p.price) || 0;

      var row = document.createElement('div');
      row.className = 'pax-row';
      row.innerHTML =
        '<div class="pax-cell"><strong>' + (p.name      || '—') + '</strong></div>' +
        '<div class="pax-cell">'          + (p.surname   || '—') + '</div>'          +
        '<div class="pax-cell">'          + (p.idNum     || '—') + '</div>'          +
        '<div class="pax-cell">'          + (p.seatNum   || '—') + '</div>'          +
        '<div class="pax-cell">'          + (p.vagonName || '—') + '</div>';
      paxRows.appendChild(row);
    });

    document.getElementById('totalVal').textContent = total.toFixed(0);
  }

  if (cardMasked) document.getElementById('cardNum').textContent = cardMasked;
  if (c.email) {
    document.getElementById('cardName').textContent =
      c.email.split('@')[0].substring(0, 8);
  }
}