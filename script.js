/* ================= LOGIN ================= */
function login(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(email === "admin@gmail.com" && password === "1234"){
    localStorage.setItem("loggedIn","true");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login credentials");
  }
}

/* ================= AUTH CHECK ================= */
function checkAuth(){
  if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
  }
}

/* ================= LOGOUT ================= */
function logout(){
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

/* ================= SECTION SWITCH ================= */
function showSection(sectionId, element){

  document.querySelectorAll(".section").forEach(sec => {
    sec.style.display = "none";
  });

  document.getElementById(sectionId).style.display = "block";

  document.querySelectorAll(".sidebar li").forEach(item => {
    item.classList.remove("active");
  });

  element.classList.add("active");
}

/* ================= FRAUD DETECTION ================= */
function checkMsg(){

  let msg = document.getElementById("msg").value.toLowerCase();
  let result = document.getElementById("result");

  if(msg === ""){
    result.innerText = "⚠️ Enter a message";
    result.style.color = "orange";
    return;
  }

  // Simple keyword detection
  if(msg.includes("otp") || msg.includes("bank") || msg.includes("loan") || msg.includes("urgent")){
    result.innerText = "⚠️ Fraud detected!";
    result.style.color = "red";
    speak("Warning! This message may be a scam");
  } else {
    result.innerText = "✅ Safe message";
    result.style.color = "lightgreen";
    speak("This message is safe");
  }

  /* ===== OPTIONAL BACKEND CONNECTION =====
  fetch("https://your-backend.onrender.com/detect", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({message: msg})
  })
  .then(res=>res.json())
  .then(data=>{
    result.innerText = data.alert;
  });
  */
}

/* ================= VOICE ALERT ================= */
function speak(text){
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  window.speechSynthesis.speak(speech);
}

/* ================= CHARTS ================= */
function loadCharts(){

  const bar = document.getElementById("barChart");
  const pie = document.getElementById("pieChart");

  if(bar){
    new Chart(bar, {
      type: "bar",
      data: {
        labels: ["Mon","Tue","Wed","Thu","Fri"],
        datasets: [{
          label: "Fraud Alerts",
          data: [2,5,3,6,4]
        }]
      }
    });
  }

  if(pie){
    new Chart(pie, {
      type: "pie",
      data: {
        labels: ["Safe","Fraud"],
        datasets: [{
          data: [70,30]
        }]
      }
    });
  }
}

/* ================= INIT ================= */
window.onload = function(){

  if(window.location.pathname.includes("dashboard")){
    checkAuth();
    loadCharts();
  }

};