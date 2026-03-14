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


const BASE_URL = 'https://railway.stepprojects.ge';

let bookingState = null;
try {
  bookingState = JSON.parse(sessionStorage.getItem('bookingState') || 'null');
} catch (_) {}

document.addEventListener('DOMContentLoaded', function () {
  renderAmount();
  setupCardFormatting();
});

function renderAmount() {
  var total = 0;
  if (bookingState && Array.isArray(bookingState.passengers)) {
    bookingState.passengers.forEach(function (p) { total += p.price || 0; });
  }
  var el = document.getElementById('totalAmount');
  if (total > 0) {
    el.textContent = total.toFixed(2) + '₾';
  } else {
    fetchAmountFromApi();
  }
}

function fetchAmountFromApi() {
  fetch(BASE_URL + '/api/tickets')
    .then(function (res) { return res.json(); })
    .then(function (data) {
      var amount = '–.–₾';
      if (Array.isArray(data) && data.length) {
        var sum = data.reduce(function (acc, t) {
          return acc + (t.price || t.amount || t.totalPrice || 0);
        }, 0);
        amount = sum.toFixed(2) + '₾';
      } else if (data && (data.totalPrice || data.price)) {
        amount = parseFloat(data.totalPrice || data.price).toFixed(2) + '₾';
      }
      document.getElementById('totalAmount').textContent = amount;
    })
    .catch(function () {
      document.getElementById('totalAmount').textContent = '–.–₾';
    });
}

function setupCardFormatting() {
  document.getElementById('cardNumber').addEventListener('input', function () {
    var val = this.value.replace(/\D/g, '').substring(0, 16);
    this.value = val.replace(/(.{4})/g, '$1 ').trim();
  });
  document.getElementById('expiry').addEventListener('input', function () {
    var val = this.value.replace(/\D/g, '').substring(0, 6);
    this.value = val.length > 2 ? val.substring(0, 2) + '/' + val.substring(2) : val;
  });
}

function handlePayment() {
  clearError();

  var cardNumber = document.getElementById('cardNumber').value.trim();
  var expiry     = document.getElementById('expiry').value.trim();
  var cvv        = document.getElementById('cvv').value.trim();

  if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16)
    return showError('გთხოვთ შეიყვანოთ სწორი ბარათის ნომერი (16 ციფრი)');
  if (!expiry || expiry.length < 5)
    return showError('გთხოვთ შეიყვანოთ ბარათის ვადა (MM/YY)');
  if (!cvv || cvv.length < 3)
    return showError('გთხოვთ შეიყვანოთ CVC/CVV კოდი');

  setLoading(true);

  var savedCardNumber = document.getElementById('cardNumber').value;
  var payload = buildPayload();

  fetch(BASE_URL + '/api/tickets/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'accept': 'text/plain' },
    body: JSON.stringify(payload)
  })
   .then(function (res) {
  if (!res.ok) return res.text().then(function (t) { throw new Error(t || 'რეგისტრაციის შეცდომა'); });
  var ct = res.headers.get('content-type') || '';
  return ct.includes('application/json')
    ? res.json()
    : res.text().then(function (t) {
        var match = t.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
        var id = match ? match[0] : t.trim();
        return { ticketId: id };
      });
})

    .then(function (data) {
      var ticketId = data.ticketId || data.id || data;
      if (!ticketId) throw new Error('ტიკეტის ID ვერ მოიძებნა');

      return fetch(BASE_URL + '/api/tickets/checkstatus/' + ticketId)
        .then(function (res) {
          if (!res.ok) return res.text().then(function (t) {
            throw new Error('სტატუსის შეცდომა ' + res.status + ': ' + t);
          });
          return res.json();
        })
        .then(function (status) {
          sessionStorage.setItem('invoiceData', JSON.stringify({
            ticketId:    status.id,
            ticketPrice: status.ticketPrice,
            confirmed:   status.confirmed,
            date:        status.date,
            train: {
              name:      status.train.name,
              from:      status.train.from,
              to:        status.train.to,
              departure: status.train.departure,
              arrive:    status.train.arrive,
              number:    status.train.number,
            },
            persons: (status.persons || []).map(function (p) {
              return {
                name:     p.name,
                surname:  p.surname,
                idNumber: p.idNumber,
                seatNum:  p.seat ? p.seat.number  : '—',
                vagonId:  p.seat ? p.seat.vagonId : '—',
                price:    p.seat ? p.seat.price   : 0,
              };
            }),
            email: status.email,
            phone: status.phone,
          }));
          return status.id;
        });
    })

    .then(function (ticketId) {
      return fetch(BASE_URL + '/api/tickets/confirm/' + ticketId)
        .then(function (res) {
          return res.json().catch(function () { return {}; });
        })
        .then(function () { return ticketId; });
    })

    .then(function (ticketId) {
      sessionStorage.setItem('lastTicketId', ticketId);
      sessionStorage.setItem('lastCardMasked',
        savedCardNumber.replace(/\d(?=\d{4})/g, '*').trim()
      );
      sessionStorage.removeItem('bookingState');
      setLoading(false);
      window.location.href = '../invois/invois.html';
    })

    .catch(function (err) {
      setLoading(false);
      showError('შეცდომა: ' + err.message);
      console.error('Payment flow error:', err);
    });
}

function buildPayload() {
  if (!bookingState) return fallbackPayload();

  var route      = bookingState.route      || {};
  var contact    = bookingState.contact    || {};
  var passengers = (bookingState.passengers || []).map(function (p) {
    return {
      seatId:          p.seatId || p.seatApiId || p.seat || '',
      name:            p.name      || '',
      surname:         p.surname   || '',
      idNumber:        p.idNum     || '',
      status:          'adult',
      payoutCompleted: false
    };
  });

  return {
    trainId:     route.apiId   || 0,
    date:        route.date    ? new Date(route.date).toISOString() : new Date().toISOString(),
    email:       contact.email || '',
    phoneNumber: contact.phone || '',
    people:      passengers.length ? passengers : fallbackPeople()
  };
}

function fallbackPayload() {
  return { trainId: 0, date: new Date().toISOString(), email: '', phoneNumber: '', people: fallbackPeople() };
}
function fallbackPeople() {
  return [{ seatId: '', name: '', surname: '', idNumber: '', status: 'adult', payoutCompleted: false }];
}

function setLoading(on) {
  document.getElementById('payBtn').disabled = on;
  document.getElementById('btnText').textContent = on ? 'მუშავდება...' : 'გადახდა';
  document.getElementById('btnLoader').classList.toggle('hidden', !on);
}
function showError(msg) {
  var el = document.getElementById('errorMsg');
  el.textContent = msg;
  el.classList.remove('hidden');
}
function clearError() {
  var el = document.getElementById('errorMsg');
  el.textContent = '';
  el.classList.add('hidden');
}
function showSuccess(ticketId) {
  document.getElementById('successTicketId').textContent = ticketId ? 'ტიკეტის ID: ' + ticketId : '';
  document.getElementById('successPage').classList.remove('hidden');
}