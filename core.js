/* Pure, testable helpers. No AI model or provider API is used here. */
(function(root){
"use strict";
const MAX=80, MAX_MESSAGES=60;
const categories = [
 ["all","All","அனைத்தும்","▦"],["food","Food","உணவு","🍴"],["rides","Rides","பயணம்","🚕"],
 ["movies","Movies","திரைப்படம்","🎬"],["travel","Travel","சுற்றுலா","✈"],["shopping","Shopping","ஷாப்பிங்","🛍"]
];
const providers = [
 ["swiggy","food","Swiggy","https://www.swiggy.com/","Restaurant food and groceries","உணவு மற்றும் மளிகை பொருட்கள்","🍲"],
 ["zomato","food","Zomato","https://www.zomato.com/","Restaurants and food delivery","உணவகங்கள் மற்றும் உணவு டெலிவரி","🍴"],
 ["uber","rides","Uber","https://www.uber.com/in/en/ride/","Cab, auto and bike rides where available","கேப், ஆட்டோ மற்றும் பைக் பயணங்கள்","🚕"],
 ["ola","rides","Ola","https://www.olacabs.com/","Ride information and app access","பயண விவரங்கள் மற்றும் செயலி","🚗"],
 ["movies","movies","BookMyShow","https://in.bookmyshow.com/explore/movies/","Movie showtimes and cinema tickets","திரைப்பட நேரங்கள் மற்றும் டிக்கெட்டுகள்","🎬"],
 ["bus","travel","redBus","https://www.redbus.in/","Bus routes and tickets","பேருந்து வழிகள் மற்றும் டிக்கெட்டுகள்","🚌"],
 ["train","travel","IRCTC","https://www.irctc.co.in/nget","Official railway booking portal","அதிகாரப்பூர்வ ரயில் முன்பதிவு","🚆"],
 ["flight","travel","MakeMyTrip","https://www.makemytrip.com/flights/","Flights and fares on provider site","விமானம் மற்றும் கட்டண விவரங்கள்","✈"],
 ["amazon","shopping","Amazon India","https://www.amazon.in/","Products and shopping","பொருட்கள் மற்றும் ஷாப்பிங்","📦"],
 ["flipkart","shopping","Flipkart","https://www.flipkart.com/","Products and shopping","பொருட்கள் மற்றும் ஷாப்பிங்","🛍"]
].map(([id,category,name,url,en,ta,icon])=>({id,category,name,url,en,ta,icon}));
const empty=()=>({messages:[],tasks:[],shopping:[],budget:{limit:0,food:0,travel:0,other:0}});
const str=(v,n)=>typeof v==="string"?v.trim().slice(0,n):"";
const money=v=>Math.round(Math.min(1e7,Math.max(0,Number.isFinite(Number(v))?Number(v):0))*100)/100;
function normalize(raw){
 const s=empty();if(!raw||typeof raw!=="object")return s;
 s.messages=(Array.isArray(raw.messages)?raw.messages:[]).slice(-MAX_MESSAGES).filter(x=>x&&["user","assistant"].includes(x.role)&&str(x.text,500)).map(x=>({role:x.role,text:str(x.text,500),category:categories.some(c=>c[0]===x.category)&&x.category!=="all"?x.category:""}));
 for(const key of ["tasks","shopping"]) {const seen=new Set();s[key]=(Array.isArray(raw[key])?raw[key]:[]).slice(0,MAX).filter(x=>x&&str(x.id,80)&&str(x.text,160)&&!seen.has(str(x.id,80))&&seen.add(str(x.id,80))).map(x=>({id:str(x.id,80),text:str(x.text,160),done:x.done===true}));}
 for(const key of Object.keys(s.budget))s.budget[key]=money(raw.budget?.[key]);
 return s;
}
function total(b){let limit=money(b.limit),spent=Math.round((money(b.food)+money(b.travel)+money(b.other))*100)/100;return {spent,remaining:Math.round((limit-spent)*100)/100};}
function filtered(category,query){let q=str(query,100).toLowerCase();return providers.filter(p=>(category==="all"||p.category===category)&&(!q||[p.name,p.id,p.category,p.en,p.ta,...categories.find(c=>c[0]===p.category)].join(" ").toLowerCase().includes(q)));}
function reply(input,lang,state){
 const t=str(input,500);const q=t.toLowerCase();const ta=lang==="ta"||/[\u0B80-\u0BFF]/.test(t);
 const translate=(en,tamil)=>ta?tamil:en;
 const addTask=t.match(/^(?:add task|task|வேலை சேர்க்க|பணி சேர்க்க)\s*[:：]\s*(.+)$/i);
 if(addTask){const task=str(addTask[1],160);return {task,text:translate("I can add this to your planner: "+task,"உங்கள் பட்டியலில் சேர்க்கலாம்: "+task)};}
 const checks=[
 ["movies",/\b(movie|movies|film|cinema|bookmyshow)\b|திரைப்பட|சினிமா|padam/i],
 ["rides",/\b(cab|cabs|ride|rides|taxi|uber|ola|auto|commute)\b|கேப்|ஆட்டோ|டாக்ஸி/i],
 ["travel",/\b(bus|train|rail|flight|travel|irctc|ticket|tickets|redbus)\b|ரயில்|பேருந்து|விமான|டிக்கெட்|பயணம்/i],
 ["food",/\b(food|dinner|lunch|breakfast|restaurant|swiggy|zomato|biryani|meals)\b|உணவு|சாப்பாடு|பிரியாணி|saapadu|sapadu/i],
 ["shopping",/\b(shop|shopping|buy|amazon|flipkart|grocery|groceries)\b|ஷாப்பிங்|பொருள்/i]
 ];
 for(const [category,regex] of checks){if(regex.test(q)){let names=providers.filter(p=>p.category===category).map(p=>p.name).join(", ");return {category,text:translate("You can compare options on "+names+". Open a provider to check live prices or availability and complete the transaction there. Rajini has not booked anything.",""+names+" தளங்களில் விவரங்களைப் பார்க்கலாம். நேரடி விலை மற்றும் கிடைக்கும் சேவைகளை அந்தத் தளத்தில் சரிபார்த்து முன்பதிவு செய்யுங்கள். ரஜினி எந்த முன்பதிவும் செய்யவில்லை.")};}}
 if(/\b(budget|spend|expense)\b|செலவு|பட்ஜெட்/i.test(q)){const b=total(state.budget);return {text:translate("Your manually saved estimate: ₹"+b.spent+" spending and ₹"+b.remaining+" remaining. Open My planner to change it.","உங்கள் மதிப்பீடு: ₹"+b.spent+" செலவு, ₹"+b.remaining+" மீதி. மாற்ற திட்டமிடல் பக்கத்தைத் திறக்கவும்.")};}
 if(/\b(plan|task|tasks|todo|day)\b|நாள்|திட்டம்|பணி/i.test(q)){const n=state.tasks.filter(x=>!x.done).length;return {text:translate("You have "+n+" unfinished tasks. Try “add task: call the office” or open My planner to organize today's priorities.","முடிக்க வேண்டிய பணிகள்: "+n+". “பணி சேர்க்க: அலுவலகத்தை அழை” என எழுதுங்கள் அல்லது திட்டமிடல் பக்கத்தைத் திறக்கவும்.")};}
 if(/\b(payment|upi|pay|refund)\b|பணம்|பரிவர்த்தனை/i.test(q))return {text:translate("Use the provider’s official checkout. Rajini cannot process payments or refunds. Never share a UPI PIN or OTP here.","அந்தச் சேவையின் அதிகாரப்பூர்வ பணம் செலுத்தும் பக்கத்தைப் பயன்படுத்துங்கள். இங்கு UPI PIN அல்லது OTP பகிர வேண்டாம்.")};
 return {text:translate("Vanakkam! I can find service websites, show your task count, add a task, or summarize your manual budget. I'm a local rules-based assistant, not live AI yet.","வணக்கம்! சேவைத் தளங்கள், பணிப் பட்டியல் மற்றும் செலவுக் கணக்கில் உதவ முடியும். இது விதிமுறை அடிப்படையிலான உதவியாளர்; நேரடி AI இன்னும் இணைக்கப்படவில்லை.")};
}
const api={categories,providers,empty,normalize,money,total,filtered,reply,MAX,MAX_MESSAGES};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.RajiniCore=api;
})(globalThis);
