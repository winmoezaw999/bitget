<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Bitget Auth</title>
<style>
  :root{
    --primary:#1677ff;
    --bg:#ffffff;
    --text:#111827;
    --muted:#6b7280;
    --field:#f6f7fb;
    --radius:16px;
  }
  *{box-sizing:border-box}
  body{
    margin:0; font-family:ui-sans-serif, system-ui, -apple-system, "Segoe UI",
    Roboto, "Helvetica Neue", Arial; background:var(--bg); color:var(--text);
    min-height:100vh; display:grid; place-items:center;
  }

  .page{
    width:100%; max-width:420px; position:relative; padding-top:56px;
  }
  /* top bar */
  .top{
    position:absolute; inset:16px 16px auto 16px; display:flex;
    align-items:center; justify-content:space-between;
  }
  .back{ font-size:22px; border:none; background:none; cursor:pointer }
  .lang{
    display:flex; align-items:center; gap:.5rem;
    padding:.35rem .6rem; border:1px solid #e5e7eb; border-radius:10px;
    background:#fff; font-size:.9rem;
  }
  .lang select{ border:none; background:transparent; outline:none; cursor:pointer }

  /* brand */
  .brand{ display:grid; justify-items:center; gap:.5rem; margin-bottom:16px }
  .logo{
    width:64px; height:64px; border-radius:18px; display:grid; place-items:center;
    background:#22d3ee; color:#0b7285; font-weight:800; font-size:28px;
    box-shadow:0 6px 18px rgba(0,0,0,.08);
  }
  .brand h1{ margin:0; font-size:22px }

  /* card */
  .card{
    background:#fff; padding:24px; border-radius:20px;
    box-shadow:0 12px 40px rgba(0,0,0,.08);
  }

  label{ display:block; font-size:12px; margin:8px 0 6px }
  .input{
    width:100%; border:1px solid #e5e7eb; background:var(--field);
    border-radius:12px; padding:12px 14px; outline:none;
  }
  .row{
    display:flex; gap:8px; align-items:center;
  }
  .row .input{ flex:1 }
  .send{
    white-space:nowrap; border:none; padding:12px 14px; border-radius:10px;
    background:var(--primary); color:#fff; cursor:pointer;
  }

  .muted{ color:var(--muted); font-size:12px }
  .link{ color:#1677ff; background:none; border:none; padding:0; cursor:pointer }
  .actions{ display:flex; justify-content:space-between; align-items:center; margin:8px 0 18px }

  .btn{
    width:100%; border:none; background:var(--primary); color:#fff;
    padding:12px 18px; border-radius:16px; font-size:16px; cursor:pointer;
    box-shadow:0 8px 24px rgba(22,119,255,.25); transition:transform .15s ease;
  }
  .btn:active{ transform:scale(.98) }

  /* view switching + animation */
  .view{ opacity:0; transform:translateY(8px); pointer-events:none; height:0; overflow:hidden; transition:opacity .35s ease, transform .35s ease, height .35s ease }
  .view.active{ opacity:1; transform:none; pointer-events:auto; height:auto }

  /* tiny helpers */
  .center{ text-align:center }
</style>
</head>
<body>
  <div class="page">
    <!-- top bar -->
    <div class="top">
      <button class="back" aria-label="Back">←</button>
      <div class="lang" title="Language">
        <span>🌐</span>
        <select id="langSelect" aria-label="Language">
          <option value="en">English</option>
          <option value="ko">Korean</option>
          <option value="ru">Russian</option>
          <option value="ja">Japanese</option>
        </select>
      </div>
    </div>

    <!-- brand -->
    <div class="brand">
      <div class="logo">S</div>
      <h1>Bitget</h1>
    </div>

    <div class="card">

      <!-- LOGIN -->
      <section id="loginView" class="view active">
        <label id="lblEmail"></label>
        <input id="loginEmail" class="input" type="email" />

        <label id="lblPassword"></label>
        <input id="loginPassword" class="input" type="password" />

        <div class="actions">
          <span class="muted">
            <span id="txtNewUser"></span>
            <button id="toRegister" class="link" type="button"></button>
          </span>
          <button id="forgotBtn" class="link" type="button"></button>
        </div>

        <button id="loginBtn" class="btn" type="button"></button>
      </section>

      <!-- REGISTER -->
      <section id="registerView" class="view">
        <label id="lblEmailReg" class="muted" style="font-size:12px"></label>
        <input id="regEmail" class="input" type="email" />

        <label id="lblPasswordReg"></label>
        <input id="regPassword" class="input" type="password" />

        <label id="lblInvite"></label>
        <input id="inviteCode" class="input" type="text" />

        <label id="lblVcode"></label>
        <div class="row">
          <input id="vcode" class="input" type="text" />
          <button id="sendBtn" class="send" type="button"></button>
        </div>

        <button id="registerBtn" class="btn" type="button" style="margin-top:10px"></button>

        <p class="center muted" style="margin-top:12px">
          <span id="txtHaveAcc"></span>
          <button id="toLogin" class="link" type="button"></button>
        </p>
      </section>

    </div>
  </div>

<script>
/* ---------- i18n dictionary ---------- */
const dict = {
  en: {
    emailLabel: "Enter Email",
    emailPH: "Please Enter Email",
    passwordLabel: "Password",
    passwordPH: "Please Enter Your Password",
    newUser: "New User?",
    registerNow: "Register Now",
    forgot: "Forgot Password",
    login: "Login",
    emailReg: "Email Registration",
    invitation: "Invitation Code",
    invitationPH: "Enter Invitation Code",
    vcode: "Verification Code",
    vcodePH: "Enter Verification Code",
    send: "Send",
    register: "Register",
    haveAcc: "Already have an account?",
    loginShort: "Login"
  },
  ko: {
    emailLabel: "이메일 입력",
    emailPH: "이메일을 입력하세요",
    passwordLabel: "비밀번호",
    passwordPH: "비밀번호를 입력하세요",
    newUser: "신규 사용자?",
    registerNow: "회원가입",
    forgot: "비밀번호를 잊으셨나요?",
    login: "로그인",
    emailReg: "이메일 회원가입",
    invitation: "초대 코드",
    invitationPH: "초대 코드를 입력",
    vcode: "인증 코드",
    vcodePH: "인증 코드를 입력",
    send: "전송",
    register: "회원가입",
    haveAcc: "이미 계정이 있으신가요?",
    loginShort: "로그인"
  },
  ru: {
    emailLabel: "Введите Email",
    emailPH: "Пожалуйста, введите Email",
    passwordLabel: "Пароль",
    passwordPH: "Пожалуйста, введите пароль",
    newUser: "Новый пользователь?",
    registerNow: "Зарегистрироваться",
    forgot: "Забыли пароль?",
    login: "Войти",
    emailReg: "Регистрация по почте",
    invitation: "Код приглашения",
    invitationPH: "Введите код приглашения",
    vcode: "Код подтверждения",
    vcodePH: "Введите код подтверждения",
    send: "Отправить",
    register: "Регистрация",
    haveAcc: "Уже есть аккаунт?",
    loginShort: "Войти"
  },
  ja: {
    emailLabel: "メールアドレスを入力",
    emailPH: "メールアドレスを入力してください",
    passwordLabel: "パスワード",
    passwordPH: "パスワードを入力してください",
    newUser: "新規ユーザーですか？",
    registerNow: "新規登録",
    forgot: "パスワードをお忘れですか？",
    login: "ログイン",
    emailReg: "メール登録",
    invitation: "招待コード",
    invitationPH: "招待コードを入力",
    vcode: "認証コード",
    vcodePH: "認証コードを入力",
    send: "送信",
    register: "登録",
    haveAcc: "すでにアカウントをお持ちですか？",
    loginShort: "ログイン"
  }
};

/* ---------- elements ---------- */
const els = {
  loginView: document.getElementById("loginView"),
  registerView: document.getElementById("registerView"),
  langSelect: document.getElementById("langSelect"),

  lblEmail: document.getElementById("lblEmail"),
  lblPassword: document.getElementById("lblPassword"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  txtNewUser: document.getElementById("txtNewUser"),
  toRegister: document.getElementById("toRegister"),
  forgotBtn: document.getElementById("forgotBtn"),
  loginBtn: document.getElementById("loginBtn"),

  lblEmailReg: document.getElementById("lblEmailReg"),
  lblPasswordReg: document.getElementById("lblPasswordReg"),
  regEmail: document.getElementById("regEmail"),
  regPassword: document.getElementById("regPassword"),
  lblInvite: document.getElementById("lblInvite"),
  inviteCode: document.getElementById("inviteCode"),
  lblVcode: document.getElementById("lblVcode"),
  vcode: document.getElementById("vcode"),
  sendBtn: document.getElementById("sendBtn"),
  registerBtn: document.getElementById("registerBtn"),
  txtHaveAcc: document.getElementById("txtHaveAcc"),
  toLogin: document.getElementById("toLogin"),

  inputs: document.querySelectorAll(".input")
};

/* ---------- language switcher ---------- */
function applyLang(code){
  const t = dict[code] || dict.en;

  // login labels/placeholders
  els.lblEmail.textContent = t.emailLabel;
  els.loginEmail.placeholder = t.emailPH;

  els.lblPassword.textContent = t.passwordLabel;
  els.loginPassword.placeholder = t.passwordPH;

  els.txtNewUser.textContent = t.newUser + " ";
  els.toRegister.textContent = t.registerNow;
  els.forgotBtn.textContent = t.forgot;
  els.loginBtn.textContent = t.login;

  // register labels/placeholders
  els.lblEmailReg.textContent = t.emailReg;
  els.regEmail.placeholder = t.emailPH;

  els.lblPasswordReg.textContent = t.passwordLabel;
  els.regPassword.placeholder = t.passwordPH;

  els.lblInvite.textContent = t.invitation;
  els.inviteCode.placeholder = t.invitationPH;

  els.lblVcode.textContent = t.vcode;
  els.vcode.placeholder = t.vcodePH;

  els.sendBtn.textContent = t.send;
  els.registerBtn.textContent = t.register;

  els.txtHaveAcc.textContent = t.haveAcc + " ";
  els.toLogin.textContent = t.loginShort;
}

els.langSelect.addEventListener("change", (e)=>{
  applyLang(e.target.value);
  // keep focus styles consistent
  els.inputs.forEach(i=>i.blur());
});

/* ---------- view toggle ---------- */
function show(view){
  const isReg = view === "register";
  els.loginView.classList.toggle("active", !isReg);
  els.registerView.classList.toggle("active", isReg);
}
document.getElementById("toRegister").addEventListener("click", ()=> show("register"));
document.getElementById("toLogin").addEventListener("click", ()=> show("login"));

/* demo actions */
document.getElementById("loginBtn").addEventListener("click", ()=> alert("Login pressed"));
document.getElementById("registerBtn").addEventListener("click", ()=> alert("Register pressed"));
document.getElementById("sendBtn").addEventListener("click", ()=> alert("Verification code sent"));

/* init */
applyLang(els.langSelect.value);
</script>
</body>
</html>
