let mode = null;
let passwords = JSON.parse(localStorage.getItem("passwords") || "{}");

const modeScreen = document.querySelector(".mode-screen");
const loginScreen = document.getElementById("loginScreen");
const app = document.getElementById("app");
const currentMode = document.getElementById("currentMode");

document.getElementById("managerMode").onclick = ()=> startLogin("manager");
document.getElementById("cashierMode").onclick = ()=> startLogin("cashier");

function startLogin(type){
  mode = type;
  if(!passwords[mode]){
    // no password set → enter directly
    openApp();
  } else {
    modeScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");
  }
}

document.getElementById("loginBtn").onclick = ()=>{
  const pass = document.getElementById("passwordInput").value;
  if(pass === passwords[mode]){
    openApp();
  } else {
    alert("كلمة السر خاطئة");
  }
};

function openApp(){
  loginScreen.classList.add("hidden");
  modeScreen.classList.add("hidden");
  app.classList.remove("hidden");
  currentMode.textContent = mode === "manager" ? "وضع المدير" : "وضع الكاشير";
}

// settings
document.getElementById("openSettings").onclick = ()=>{
  if(mode !== "manager"){
    alert("الإعدادات للمدير فقط");
    return;
  }
  document.getElementById("settingsPanel").classList.remove("hidden");
};

document.getElementById("closeSettings").onclick = ()=>{
  document.getElementById("settingsPanel").classList.add("hidden");
};

document.getElementById("savePasswords").onclick = ()=>{
  passwords = {
    manager: document.getElementById("managerPass").value || passwords.manager,
    cashier: document.getElementById("cashierPass").value || passwords.cashier,
  };
  localStorage.setItem("passwords", JSON.stringify(passwords));
  alert("تم الحفظ");
};
