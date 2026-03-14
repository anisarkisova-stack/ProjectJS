const API = "https://api.everrest.educata.dev/auth";

let accessToken = sessionStorage.getItem("sr_token") || "";

const $    = id => document.getElementById(id);
const show = el => el.classList.remove("hidden");
const hide = el => el.classList.add("hidden");

function setError(elId, msg) {
  const el = $(elId);
  el.textContent = msg;
  show(el);
}
function clearMsg(elId) {
  const el = $(elId);
  if (el) { el.textContent = ""; hide(el); }
}
function setLoading(btnId, loading, defaultText) {
  const btn = $(btnId);
  btn.disabled = loading;
  const span = btn.querySelector("span") || btn;
  span.textContent = loading ? "გთხოვთ მოიცადოთ…" : defaultText;
}

// ── TABS ──────────────────────────────────────────────
function showTab(tab) {
  ["form-signin", "form-signup", "form-recovery"].forEach(id => hide($(id)));
  ["tab-signin", "tab-signup"].forEach(id =>
    $(id).classList.remove("auth-tab--active")
  );

  if (tab === "signin" || tab === "signup") {
    show($("form-" + tab));
    $("tab-" + tab).classList.add("auth-tab--active");
    $("tab-indicator").style.transform = tab === "signin" ? "translateX(0)" : "translateX(100%)";
  }

  clearMsg("signin-error");
  clearMsg("signup-error");
  clearMsg("signup-success");
  clearMsg("recovery-error");
  clearMsg("recovery-success");
}

// ── RECOVERY გვერდი ──────────────────────────────────
function showRecovery() {
  ["form-signin", "form-signup"].forEach(id => hide($(id)));
  ["tab-signin", "tab-signup"].forEach(id =>
    $(id).classList.remove("auth-tab--active")
  );
  show($("form-recovery"));
  clearMsg("recovery-error");
  clearMsg("recovery-success");
}

// ── პაროლის შეცვლა TOGGLE ────────────────────────────
function toggleChangePass() {
  const form  = $("change-pass-form");
  const arrow = $("toggle-arrow");
  const isHidden = form.classList.contains("hidden");
  isHidden ? show(form) : hide(form);
  arrow.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
  if (isHidden) {
    clearMsg("change-error");
    clearMsg("change-success");
  }
}

// ── EYE TOGGLE ────────────────────────────────────────
const EYE_OPEN = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_SHUT = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

function togglePass(inputId, btn) {
  const inp = $(inputId);
  inp.type = inp.type === "password" ? "text" : "password";
  btn.innerHTML = inp.type === "password" ? EYE_OPEN : EYE_SHUT;
}

// ── SIGN IN ───────────────────────────────────────────
async function handleSignIn(e) {
  e.preventDefault();
  clearMsg("signin-error");

  const email    = $("signin-email").value.trim();
  const password = $("signin-password").value;

  if (!email || !password) {
    setError("signin-error", "გთხოვთ შეავსოთ ყველა ველი.");
    return;
  }

  setLoading("signin-btn", true, "შესვლა");
  try {
    const res  = await fetch(`${API}/sign_in`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "*/*" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError("signin-error", data.message || "შესვლა ვერ მოხერხდა.");
      return;
    }

    accessToken = data.access_token;
    sessionStorage.setItem("sr_token", accessToken);
    await showUserPanel();

  } catch {
    setError("signin-error", "სერვერთან კავშირი ვერ დამყარდა.");
  } finally {
    setLoading("signin-btn", false, "შესვლა");
  }
}

const AVATARS = {
  FEMALE: "https://avatar.iran.liara.run/public",
  MALE:   "https://avatar.iran.liara.run/public/15",
};

async function handleSignUp(e) {
  e.preventDefault();
  clearMsg("signup-error");
  clearMsg("signup-success");

  const gender = $("signup-gender").value;

  const userData = {
    firstName : $("signup-firstName").value.trim(),
    lastName  : $("signup-lastName").value.trim(),
    age       : Number($("signup-age").value),
    gender,
    email     : $("signup-email").value.trim(),
    password  : $("signup-password").value,
    phone     : $("signup-phone").value.trim(),
    address   : $("signup-address").value.trim(),
    zipcode   : $("signup-zipCode").value.trim(),
    avatar    : AVATARS[gender] || "https://api.dicebear.com/7.x/adventurer/svg?seed=default",
  };

  const required = ["firstName","lastName","age","gender","email","password","phone","address","zipcode"];
  for (const key of required) {
    if (!userData[key]) {
      setError("signup-error", "გთხოვთ შეავსოთ ყველა სავალდებულო ველი.");
      return;
    }
  }
  if (userData.password.length < 6) {
    setError("signup-error", "პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს.");
    return;
  }

  setLoading("signup-btn", true, "რეგისტრაცია");
  try {
    const res  = await fetch(`${API}/sign_up`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "*/*" },
      body: JSON.stringify(userData),
    });
    const data = await res.json();

    if (!res.ok) {
      setError("signup-error", data.message || "რეგისტრაცია ვერ მოხერხდა.");
      return;
    }

    const s = $("signup-success");
    s.textContent = "✓ რეგისტრაცია წარმატებით დასრულდა! ახლა შეგიძლიათ შეხვიდეთ.";
    show(s);
    setTimeout(() => showTab("signin"), 1600);

  } catch {
    setError("signup-error", "სერვერთან კავშირი ვერ დამყარდა.");
  } finally {
    setLoading("signup-btn", false, "რეგისტრაცია");
  }
}

async function handleChangePassword() {
  clearMsg("change-error");
  clearMsg("change-success");

  const oldPassword = $("cp-old").value;
  const newPassword = $("cp-new").value;
  const confirm     = $("cp-confirm").value;

  if (!oldPassword)
    return setError("change-error", "გთხოვთ შეიყვანოთ მიმდინარე პაროლი.");
  if (!newPassword || newPassword.length < 6)
    return setError("change-error", "ახალი პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს.");
  if (newPassword !== confirm)
    return setError("change-error", "ახალი პაროლები არ ემთხვევა.");
  if (oldPassword === newPassword)
    return setError("change-error", "ახალი პაროლი ძველისგან განსხვავებული უნდა იყოს.");

  setLoading("change-btn", true, "შეცვლა");
  try {
    const res = await fetch(`${API}/change_password`, {
      method: "PATCH",
      headers: {
        "Content-Type":  "application/json",
        "Accept":        "*/*",
        "Authorization": `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ oldPassword, newPassword }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError("change-error", data.message || "პაროლის შეცვლა ვერ მოხერხდა.");
      return;
    }

    const s = $("change-success");
    s.textContent = "✓ პაროლი წარმატებით შეიცვალა!";
    show(s);
    $("cp-old").value = $("cp-new").value = $("cp-confirm").value = "";

  } catch {
    setError("change-error", "სერვერთან კავშირი ვერ დამყარდა.");
  } finally {
    setLoading("change-btn", false, "შეცვლა");
  }
}

async function handleRecovery() {
  clearMsg("recovery-error");
  clearMsg("recovery-success");

  const email = $("rec-email").value.trim();
  if (!email)
    return setError("recovery-error", "გთხოვთ შეიყვანოთ ელ. ფოსტა.");

  setLoading("recovery-btn", true, "კოდის გაგზავნა");
  try {
    const res = await fetch(`${API}/recovery`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "*/*" },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError("recovery-error", data.message || "მოთხოვნა ვერ დამუშავდა.");
      return;
    }

    const s = $("recovery-success");
    s.textContent = "✓ პაროლის აღდგენის ინსტრუქცია გამოგზავნილია თქვენს ელ. ფოსტაზე.";
    show(s);
    $("rec-email").value = "";

  } catch {
    setError("recovery-error", "სერვერთან კავშირი ვერ დამყარდა.");
  } finally {
    setLoading("recovery-btn", false, "კოდის გაგზავნა");
  }
}

async function loadCurrentUser() {
  if (!accessToken) return null;
  try {
    const res = await fetch(API, {
      headers: { "Authorization": `Bearer ${accessToken}`, "Accept": "application/json" },
    });
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

async function showUserPanel() {
  const user = await loadCurrentUser();
  if (!user) return;

  $("user-name").textContent          = `${user.firstName} ${user.lastName}`;
  $("user-email-display").textContent = user.email;
  $("user-age-display").textContent   = `ასაკი: ${user.age}`;

  const avatarUrl = user.avatar || AVATARS[user.gender] || AVATARS.FEMALE;
  $("user-avatar-img").innerHTML = `<img src="${avatarUrl}" alt="avatar" />`;

  hide($("auth-tabs-bar"));
  ["form-signin","form-signup","form-recovery"].forEach(id => hide($(id)));
  show($("user-panel"));

  sessionStorage.setItem("sr_user_name", user.firstName);
}

function logOut() {
  accessToken = "";
  sessionStorage.removeItem("sr_token");
  sessionStorage.removeItem("sr_user_name");
  show($("auth-tabs-bar"));
  hide($("user-panel"));
  hide($("change-pass-form"));
  $("toggle-arrow").style.transform = "rotate(0deg)";
  showTab("signin");
}

(async () => {
  if (accessToken) await showUserPanel();
})();