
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

var BASE = 'https://railway.stepprojects.ge';
var currentTicketId = '';

function checkTicket() {
  var val = document.getElementById('ticketInput').value.trim();
  if (!val) { showSearchError('გთხოვთ შეიყვანოთ ბილეთის ნომერი'); return; }

  var uuidMatch = val.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  var ticketId  = uuidMatch ? uuidMatch[0] : val;

  hideSearchError();
  setSearchLoading(true);

  fetch(BASE + '/api/tickets/checkstatus/' + ticketId)
    .then(function (res) {
      if (!res.ok) return res.text().then(function (t) {
        throw new Error('ბილეთი ვერ მოიძებნა ');
      });
      return res.json();
    })
    .then(function (data) {
      currentTicketId = data.id || ticketId;
      renderInvoice(data);
      document.getElementById('resultArea').classList.remove('hidden');
      document.getElementById('successState').classList.remove('hidden');
      document.getElementById('cancelledState').classList.add('hidden');
    })
    .catch(function (err) {
      showSearchError(err.message);
    })
    .finally(function () {
      setSearchLoading(false);
    });
}

document.getElementById('ticketInput').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') checkTicket();
});

function renderInvoice(d) {
  var now = new Date();
  document.getElementById('docIssueDate').textContent =
    now.getDate() + '-' + (now.getMonth() + 1) + '-' + now.getFullYear();

  document.getElementById('docTicketId').textContent = d.id || '—';

  var badge = document.getElementById('confirmedBadge');
  badge.textContent = d.confirmed ? 'ბილეთი დადასტურებულია' : 'ბილეთი არ არის დადასტურებული';
  badge.style.color = d.confirmed ? '#16a34a' : '#b45309';

  if (d.train) {
    document.getElementById('routeBox').classList.remove('hidden');
    document.getElementById('docFrom').textContent  = (d.train.from  || '') + ' ' + (d.train.departure || '');
    document.getElementById('docTo').textContent    = (d.train.to    || '') + ' ' + (d.train.arrive    || '');
    document.getElementById('docDate').textContent  = d.date || '—';
  }

  document.getElementById('docEmail').textContent = d.email || '—';
  document.getElementById('docPhone').textContent = d.phone || '—';

  var paxRows = document.getElementById('docPaxRows');
  paxRows.innerHTML = '';
  (d.persons || []).forEach(function (p) {
    var row = document.createElement('div');
    row.className = 'pax-row';
    var seatNum = (p.seat && p.seat.number) ? p.seat.number : '—';
    var statusCls = p.status === 'registered' ? 'status-registered' : 'status-cancelled';
    var statusTxt = p.status === 'registered' ? 'რეგ.' : (p.status || '—');
    row.innerHTML =
      '<div class="pax-cell"><strong>' + (p.name    || '—') + '</strong></div>' +
      '<div class="pax-cell">'          + (p.surname || '—') + '</div>'          +
      '<div class="pax-cell">'          + (p.idNumber|| '—') + '</div>'          +
      '<div class="pax-cell">'          + seatNum             + '</div>'          +
      '<div class="pax-cell"><span class="' + statusCls + '">' + statusTxt + '</span></div>';
    paxRows.appendChild(row);
  });

  var confirmedEl = document.getElementById('docConfirmed');
  if (d.confirmed) {
    confirmedEl.innerHTML = '<span class="pay-status-confirmed">დადასტურებულია</span>';
  } else {
    confirmedEl.innerHTML = '<span class="pay-status-pending">მოლოდინში</span>';
  }

  document.getElementById('docTotal').textContent = (d.ticketPrice || 0) + '₾';

  document.getElementById('modalTicketId').textContent = d.id || '';
}

function confirmCancel() {
  document.getElementById('confirmModal').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('confirmModal').classList.add('hidden');
}

function doCancel() {
  if (!currentTicketId) return;

  setModalLoading(true);

 fetch(BASE + '/api/tickets/cancel/' + currentTicketId, {
  method: 'DELETE', 
  headers: { 'accept': 'text/plain' }
})
    .then(function (res) {
      if (!res.ok) return res.text().then(function (t) {
        throw new Error('გაუქმება ვერ მოხერხდა: ' + t);
      });
      return res;
    })
    .then(function () {
      closeModal();
      document.getElementById('cancelledTicketId').textContent = currentTicketId;
      document.getElementById('successState').classList.add('hidden');
      document.getElementById('cancelledState').classList.remove('hidden');
    })
    .catch(function (err) {
      closeModal();
      showSearchError(err.message);
    })
    .finally(function () {
      setModalLoading(false);
    });
}

function resetPage() {
  currentTicketId = '';
  document.getElementById('ticketInput').value = '';
  document.getElementById('resultArea').classList.add('hidden');
  document.getElementById('successState').classList.add('hidden');
  document.getElementById('cancelledState').classList.add('hidden');
  hideSearchError();
}

function setSearchLoading(on) {
  document.getElementById('searchBtn').disabled   = on;
  document.getElementById('searchBtnText').classList.toggle('hidden', on);
  document.getElementById('searchLoader').classList.toggle('hidden', !on);
}
function setModalLoading(on) {
  document.getElementById('modalConfirmBtn').disabled = on;
  document.getElementById('modalBtnText').classList.toggle('hidden', on);
  document.getElementById('modalLoader').classList.toggle('hidden', !on);
}
function showSearchError(msg) {
  var el = document.getElementById('searchError');
  el.textContent = msg;
  el.classList.remove('hidden');
}
function hideSearchError() {
  document.getElementById('searchError').classList.add('hidden');
}

(function () {
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id') || params.get('ticketId');
  if (id) {
    document.getElementById('ticketInput').value = id;
    checkTicket();
  }
})();