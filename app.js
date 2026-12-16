const $ = s => document.querySelector(s);
const messages = $("#messages"), input = $("#message"), toast = $("#toast");
let lang = "en";
function notify(text){toast.textContent=text;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2300)}
function addMessage(text, who="bot"){
  const row=document.createElement("div");row.className="message "+(who==="user"?"user":"");
  const bubble=document.createElement("div");bubble.className="bubble";
  const label=document.createElement("small");label.textContent=who==="user"?"YOU":"RAJINI AI";
  const body=document.createElement("div");body.textContent=text;
  bubble.append(label,body);row.append(bubble);messages.append(row);messages.scrollTop=messages.scrollHeight;
}
function demoReply(text){
 const q=text.toLowerCase();
 if(/cab|ride|taxi|office|கேப்|பயணம்/.test(q)) return lang==="ta"?"இது கேப் சேவை முன்னோட்டம். உண்மையான பயணத்தை முன்பதிவு செய்ய, அங்கீகரிக்கப்பட்ட ஓட்டுநர் மற்றும் கேப் சேவை இணைப்பு தேவை.":"This is the cab-service preview. Live ride booking will need an approved cab-provider or fleet integration.";
 if(/food|dinner|eat|restaurant|உணவு/.test(q)) return lang==="ta"?"உணவு சேவை முன்னோட்டம். உண்மையான ஆர்டர்களுக்கு உணவு வழங்குநரின் அதிகாரப்பூர்வ API அல்லது கூட்டாண்மை தேவை.":"Food discovery preview. Real orders require an official restaurant or delivery-provider integration.";
 if(/movie|cinema|film|திரைப்படம்/.test(q)) return "Movie discovery preview: live showtimes and seat booking will be added after an authorised ticketing partnership.";
 if(/train|flight|bus|ticket|பயண/.test(q)) return "Travel preview: live schedules, fares and ticket purchases require approved booking-provider integrations.";
 if(/shop|buy|product|shopping/.test(q)) return "Shopping preview: product search, checkout, delivery tracking and refunds will need merchant integrations.";
 if(/plan|day|schedule|நாள்/.test(q)) return "Let's plan your day: 1) List your top three priorities. 2) Set a time for each. 3) Keep a buffer for travel and breaks. Tell me your tasks and I can organise them.";
 return lang==="ta"?"வணக்கம்! நான் ரஜினி AI முன்னோட்ட உதவியாளர். தமிழ் அல்லது ஆங்கிலத்தில் கேளுங்கள். இது டெமோ பதில்; உண்மையான AI சேவை இன்னும் இணைக்கப்படவில்லை.":"Vanakkam! I'm the Rajini AI preview assistant. You can explore the interface in Tamil or English. These are sample responses; the live AI engine is not connected yet.";
}
function send(text){
 const value=(text||input.value).trim();if(!value)return;
 addMessage(value,"user");input.value="";
 setTimeout(()=>addMessage(demoReply(value)),350);
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();send()});
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>send(b.dataset.prompt)));
$("#newChat").addEventListener("click",()=>{messages.innerHTML="";notify(lang==="ta"?"புதிய உரையாடல் தொடங்கப்பட்டது":"New conversation started")});
$("#clearChat").addEventListener("click",()=>messages.innerHTML="");
$("#langBtn").addEventListener("click",()=>{
 lang=lang==="en"?"ta":"en";document.documentElement.lang=lang;
 document.querySelectorAll("[data-en]").forEach(el=>el.textContent=el.dataset[lang]);
 $("#langBtn").textContent=lang==="en"?"தமிழ்":"English";
 input.placeholder=lang==="ta"?"ரஜினியிடம் கேளுங்கள்...":"Message Rajini AI...";
});
document.querySelectorAll(".nav").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".nav").forEach(n=>n.classList.remove("active"));btn.classList.add("active");
 const view=btn.dataset.view;
 if(view==="assistant"){notify("AI Assistant preview");}
 else {const labels={food:"Food delivery",rides:"Cabs & rides",movies:"Movies",travel:"Travel tickets",shopping:"Shopping"};addMessage(labels[view]+" selected. This section is a clickable concept preview. Live service connections are not enabled yet.");}
 $("#sidebar").classList.remove("open");
}));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#voiceBtn").addEventListener("click",()=>{
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SpeechRecognition){notify("Voice input is not supported in this browser. Try Chrome.");return;}
 const recognition=new SpeechRecognition();recognition.lang=lang==="ta"?"ta-IN":"en-IN";recognition.interimResults=false;
 recognition.onresult=e=>{input.value=e.results[0][0].transcript;input.focus()};
 recognition.onerror=()=>notify("Voice input could not start. Check microphone permission.");
 recognition.start();notify("Listening… speak now");
});
