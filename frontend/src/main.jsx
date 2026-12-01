import React,{useCallback,useEffect,useMemo,useRef,useState} from "react";
import{createRoot}from"react-dom/client";
import{Activity,Sprout,CloudSun,FlaskConical,Leaf,ShoppingBasket,Mic,MicOff,Camera,Upload,RefreshCw,Save,Languages,Menu,X,Wind,Droplets,Thermometer,AlertTriangle,CheckCircle2,Volume2,Search,Building2,MapPin,Pencil,Trash2,Plus}from"lucide-react";
import"./styles.css";

const API=(import.meta.env.VITE_API_BASE_URL||"http://127.0.0.1:5000").replace(/\/+$/,"");
const translations={
en:{dashboard:"Dashboard",advisor:"Crop Advisor",disease:"Disease Check",market:"Mandi Prices",library:"Crop Library",reports:"Saved Reports",farms:"Farm Management",welcome:"Grow smarter with CropWise",subtitle:"Practical farm insights for better decisions.",weather:"Local weather",recommend:"Crop recommendations",soil:"Soil & field inputs",analyze:"Find suitable crops",save:"Save report",refresh:"Refresh",language:"ಕನ್ನಡ",assistant:"Voice assistant",assistantHint:"Ask about weather, crops, soil, or market prices.",listening:"Listening…",speak:"Speak",stop:"Stop",temperature:"Temperature",humidity:"Humidity",rain:"Rainfall",wind:"Wind",ph:"Soil pH",nitrogen:"Nitrogen (N)",phosphorus:"Phosphorus (P)",potassium:"Potassium (K)",rainfall:"Expected rainfall (mm)",empty:"Enter your field values and run the advisor.",diseaseTitle:"Check a leaf photo",diseaseHint:"Use your camera or upload a clear leaf photo. Diagnosis needs a configured AI model.",choose:"Choose photo",analyzeImage:"Analyze image",marketTitle:"Official mandi prices",marketHint:"Search official data.gov.in records. Configure a valid API key and resource ID on the backend for live data.",commodity:"Commodity",state:"State",district:"District (optional)",search:"Search prices",libraryTitle:"Crop library",reportsTitle:"Saved reports",noReports:"No reports saved yet.",loading:"Loading…",backendError:"Cannot connect to backend",backendHelp:"Check Flask is running on port 5000 and frontend/.env points to it.",assistantReady:"Voice assistant ready",assistantUnsupported:"Speech recognition is not supported in this browser. Try Chrome or Edge.",disclaimer:"Guidance only; confirm decisions with your local agriculture extension office.",place:"Place / village",soilType:"Soil type",acres:"Farm area (acres)",irrigationType:"Irrigation type",soilResources:"Government soil testing & soil health resources",soilPortal:"Soil Health Card portal — soil test results and nutrient recommendations",labPortal:"Karnataka Agriculture Department — soil and agricultural laboratories",marketSources:"Official Karnataka and Government of India price sources",rems:"Karnataka ReMS — agriculture market price information",enam:"e-NAM / AGMARKNET price dashboard",openData:"Karnataka Open Government Data — daily mandi price dataset",reportTitle:"CropWise Farm Report",farmDetails:"Farm & soil details",recommendationsTitle:"Crop recommendations",marketRecords:"Market records",additionalGuidance:"Additional guidance",printPdf:"Print / Save PDF"},
kn:{dashboard:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",advisor:"ಬೆಳೆ ಸಲಹೆ",disease:"ರೋಗ ಪರಿಶೀಲನೆ",market:"ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",library:"ಬೆಳೆ ಗ್ರಂಥಾಲಯ",reports:"ಉಳಿಸಿದ ವರದಿಗಳು",farms:"ಕೃಷಿ ನಿರ್ವಹಣೆ",welcome:"CropWise ಜೊತೆ ಉತ್ತಮ ಕೃಷಿ",subtitle:"ಉತ್ತಮ ನಿರ್ಧಾರಗಳಿಗಾಗಿ ಕೃಷಿ ಮಾಹಿತಿ.",weather:"ಸ್ಥಳೀಯ ಹವಾಮಾನ",recommend:"ಬೆಳೆ ಶಿಫಾರಸುಗಳು",soil:"ಮಣ್ಣು ಮತ್ತು ಹೊಲದ ಮಾಹಿತಿ",analyze:"ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ",save:"ವರದಿ ಉಳಿಸಿ",refresh:"ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ",language:"English",assistant:"ಧ್ವನಿ ಸಹಾಯಕ",assistantHint:"ಹವಾಮಾನ, ಬೆಳೆ, ಮಣ್ಣು ಅಥವಾ ಮಾರುಕಟ್ಟೆ ಬಗ್ಗೆ ಕೇಳಿ.",listening:"ಕೇಳುತ್ತಿದೆ…",speak:"ಮಾತನಾಡಿ",stop:"ನಿಲ್ಲಿಸಿ",temperature:"ತಾಪಮಾನ",humidity:"ಆರ್ದ್ರತೆ",rain:"ಮಳೆ",wind:"ಗಾಳಿ",ph:"ಮಣ್ಣಿನ pH",nitrogen:"ಸಾರಜನಕ (N)",phosphorus:"ರಂಜಕ (P)",potassium:"ಪೊಟ್ಯಾಸಿಯಂ (K)",rainfall:"ನಿರೀಕ್ಷಿತ ಮಳೆ (ಮಿಮೀ)",empty:"ಹೊಲದ ಮೌಲ್ಯಗಳನ್ನು ನೀಡಿ ಸಲಹೆ ಪಡೆಯಿರಿ.",diseaseTitle:"ಎಲೆಯ ಫೋಟೋ ಪರಿಶೀಲಿಸಿ",diseaseHint:"ಕ್ಯಾಮೆರಾ ಅಥವಾ ಸ್ಪಷ್ಟ ಎಲೆ ಫೋಟೋ ಬಳಸಿ. ರೋಗ ನಿರ್ಣಯಕ್ಕೆ AI ಮಾದರಿ ಅಗತ್ಯ.",choose:"ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ",analyzeImage:"ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸಿ",marketTitle:"ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",marketHint:"ಲೈವ್ ಮಾಹಿತಿಗೆ data.gov.in API ಕೀ ಮತ್ತು resource ID ಅಗತ್ಯ.",commodity:"ಬೆಳೆ",state:"ರಾಜ್ಯ",district:"ಜಿಲ್ಲೆ (ಐಚ್ಛಿಕ)",search:"ಬೆಲೆ ಹುಡುಕಿ",libraryTitle:"ಬೆಳೆ ಗ್ರಂಥಾಲಯ",reportsTitle:"ಉಳಿಸಿದ ವರದಿಗಳು",noReports:"ಇನ್ನೂ ವರದಿಗಳಿಲ್ಲ.",loading:"ಲೋಡ್ ಆಗುತ್ತಿದೆ…",backendError:"ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",backendHelp:"Flask port 5000 ನಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಮತ್ತು frontend/.env ಸರಿಯಿದೆಯೇ ನೋಡಿ.",assistantReady:"ಧ್ವನಿ ಸಹಾಯಕ ಸಿದ್ಧ",assistantUnsupported:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಇಲ್ಲ. Chrome ಅಥವಾ Edge ಪ್ರಯತ್ನಿಸಿ.",disclaimer:"ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ; ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಗಳ ಸಲಹೆ ಪಡೆಯಿರಿ.",place:"ಸ್ಥಳ / ಗ್ರಾಮ",soilType:"ಮಣ್ಣಿನ ಪ್ರಕಾರ",acres:"ಕೃಷಿ ಭೂಮಿ (ಎಕರೆ)",irrigationType:"ನೀರಾವರಿ ಪ್ರಕಾರ",soilResources:"ಸರ್ಕಾರಿ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸಂಪನ್ಮೂಲಗಳು",soilPortal:"ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪೋರ್ಟಲ್ — ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಪೋಷಕಾಂಶ ಸಲಹೆ",labPortal:"ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆ — ಮಣ್ಣು ಮತ್ತು ಕೃಷಿ ಪ್ರಯೋಗಾಲಯಗಳು",marketSources:"ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮೂಲಗಳು",rems:"ಕರ್ನಾಟಕ ReMS — ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮಾಹಿತಿ",enam:"e-NAM / AGMARKNET ಬೆಲೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",openData:"ಕರ್ನಾಟಕ ಮುಕ್ತ ಸರ್ಕಾರಿ ಡೇಟಾ — ದೈನಂದಿನ ಮಂಡಿ ಬೆಲೆಗಳು",reportTitle:"CropWise ಕೃಷಿ ವರದಿ",farmDetails:"ಹೊಲ ಮತ್ತು ಮಣ್ಣಿನ ವಿವರಗಳು",recommendationsTitle:"ಬೆಳೆ ಶಿಫಾರಸುಗಳು",marketRecords:"ಮಾರುಕಟ್ಟೆ ದಾಖಲೆಗಳು",additionalGuidance:"ಹೆಚ್ಚುವರಿ ಮಾರ್ಗದರ್ಶನ",printPdf:"ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ"}
};
const nav=[
["dashboard","Dashboard",Activity],["farms","Farm Management",Building2],["advisor","Crop Advisor",Sprout],["disease","Disease Check",Camera],["market","Mandi Prices",ShoppingBasket],["library","Crop Library",Leaf],["reports","Saved Reports",Save]
];
function ReportDetails({details,lang="en"}){
let data=null;try{data=JSON.parse(details)}catch{}
if(!data||typeof data!=="object")return <p className="report-summary">{details}</p>;
const inputs=data.inputs||data.farm_details||{};
const results=data.recommendations||data.results||[];
return <div className="report-details">
{Object.keys(inputs).length>0&&<><h4>{lang==="kn"?"ಹೊಲ ಮತ್ತು ಮಣ್ಣಿನ ವಿವರಗಳು":"Farm & soil details"}</h4><div className="report-metrics">{Object.entries(inputs).map(([k,v])=><div key={k}><span>{k.replace(/([A-Z])/g," $1").replaceAll("_"," ")}</span><b>{String(v)}</b></div>)}</div></>}
{results.length>0&&<><h4>{lang==="kn"?"ಬೆಳೆ ಶಿಫಾರಸುಗಳು":"Crop recommendations"}</h4><div className="report-crop-list">{results.map((r,i)=><div className="report-crop" key={r.name||i}><span className="report-rank">{i+1}</span><div><b>{r.name||"Recommendation"}</b><p>{r.note||r.reason||"Review local crop conditions before planting."}</p></div>{r.match!=null&&<strong>{r.match}% match</strong>}</div>)}</div></>}
{data.weather&&<><h4>{lang==="kn"?"ಹವಾಮಾನ ಮಾಹಿತಿ":"Weather snapshot"}</h4><p>{typeof data.weather==="string"?data.weather:JSON.stringify(data.weather)}</p></>}
{data.cause&&<><h4>{lang==="kn"?"ಸಂಭಾವ್ಯ ಕಾರಣ":"Possible cause"}</h4><p>{data.cause}</p></>}
{data.prevention?.length>0&&<><h4>{lang==="kn"?"ತಡೆಗಟ್ಟುವಿಕೆ":"Prevention"}</h4><ul>{data.prevention.map((item,i)=><li key={i}>{item}</li>)}</ul></>}
{data.treatment?.length>0&&<><h4>{lang==="kn"?"ಸಂಭಾವ್ಯ ಚಿಕಿತ್ಸೆ / ಮುಂದಿನ ಕ್ರಮಗಳು":"Possible treatment / next steps"}</h4><ul>{data.treatment.map((item,i)=><li key={i}>{item}</li>)}</ul></>}
{data.guidance?.length>0&&<><h4>Additional guidance</h4><ul>{data.guidance.map((item,i)=><li key={i}>{item}</li>)}</ul></>}
{Array.isArray(data.records)&&data.records.length>0&&<><h4>Market records ({data.records.length})</h4><div className="table-wrap"><table><thead><tr>{Object.keys(data.records[0]).slice(0,6).map(k=><th key={k}>{k.replaceAll("_"," ")}</th>)}</tr></thead><tbody>{data.records.slice(0,20).map((row,i)=><tr key={i}>{Object.keys(data.records[0]).slice(0,6).map(k=><td key={k}>{String(row[k]??"—")}</td>)}</tr>)}</tbody></table></div></>}
{Object.entries(data).filter(([k,v])=>!(["inputs","farm_details","recommendations","results","weather","guidance","prevention","treatment","records","note","disclaimer"].includes(k))&&typeof v!=="object").length>0&&<><h4>Report details</h4><div className="report-metrics">{Object.entries(data).filter(([k,v])=>!(["inputs","farm_details","recommendations","results","weather","guidance","prevention","treatment","records","note","disclaimer"].includes(k))&&typeof v!=="object").map(([k,v])=><div key={k}><span>{k.replace(/([A-Z])/g," $1").replaceAll("_"," ")}</span><b>{String(v)}</b></div>)}</div></>}
{data.note&&<p className="fine-print">{data.note}</p>}
{data.disclaimer&&<p className="fine-print">{data.disclaimer}</p>}
{Object.keys(inputs).length===0&&results.length===0&&Object.keys(data).length===0&&<p className="report-summary">{details}</p>}
</div>
}
function escapeHtml(value){return String(value??"—").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function printableReportHtml(report,lang){
let data={};try{data=JSON.parse(report.details||"{}")}catch{data={summary:report.details||""}}
const kn=lang==="kn",heading=kn?"CropWise ಕೃಷಿ ವರದಿ":"CropWise Farm Report";
const labels={inputs:kn?"ಹೊಲ ಮತ್ತು ಮಣ್ಣಿನ ವಿವರಗಳು":"Farm & soil details",recommendations:kn?"ಬೆಳೆ ಶಿಫಾರಸುಗಳು":"Crop recommendations",weather:kn?"ಹವಾಮಾನ ಮಾಹಿತಿ":"Weather snapshot",records:kn?"ಮಾರುಕಟ್ಟೆ ದಾಖಲೆಗಳು":"Market records",cause:kn?"ಸಂಭಾವ್ಯ ಕಾರಣ":"Possible cause",prevention:kn?"ತಡೆಗಟ್ಟುವಿಕೆ":"Prevention",treatment:kn?"ಚಿಕಿತ್ಸೆ / ಮುಂದಿನ ಕ್ರಮಗಳು":"Treatment / next steps",guidance:kn?"ಹೆಚ್ಚುವರಿ ಮಾರ್ಗದರ್ಶನ":"Additional guidance"};
const section=(title,body)=>`<section><h3>${escapeHtml(title)}</h3>${body}</section>`;
let html=`<h1>${heading}</h1><h2>${escapeHtml(report.title)}</h2><p class="meta">${escapeHtml(new Date(report.created_at).toLocaleString())} · ${escapeHtml(report.kind)}</p>`;
const inputs=data.inputs||data.farm_details;
if(inputs&&typeof inputs==="object")html+=section(labels.inputs,`<table>${Object.entries(inputs).map(([k,v])=>`<tr><th>${escapeHtml(k.replaceAll("_"," "))}</th><td>${escapeHtml(v)}</td></tr>`).join("")}</table>`);
const recommendations=data.recommendations||data.results;
if(Array.isArray(recommendations)&&recommendations.length)html+=section(labels.recommendations,`<ol>${recommendations.map(r=>`<li><b>${escapeHtml(r.name||"Crop")}</b> — ${escapeHtml(r.note||r.reason||"")}${r.match!=null?` (${escapeHtml(r.match)}% match)`:""}</li>`).join("")}</ol>`);
if(data.weather)html+=section(labels.weather,`<p>${escapeHtml(typeof data.weather==="string"?data.weather:JSON.stringify(data.weather))}</p>`);
if(data.records?.length)html+=section(labels.records,`<table><tr>${Object.keys(data.records[0]).slice(0,6).map(k=>`<th>${escapeHtml(k)}</th>`).join("")}</tr>${data.records.slice(0,20).map(row=>`<tr>${Object.keys(data.records[0]).slice(0,6).map(k=>`<td>${escapeHtml(row[k])}</td>`).join("")}</tr>`).join("")}</table>`);
for(const key of["cause","prevention","treatment","guidance"])if(data[key])html+=section(labels[key],Array.isArray(data[key])?`<ul>${data[key].map(v=>`<li>${escapeHtml(v)}</li>`).join("")}</ul>`:`<p>${escapeHtml(data[key])}</p>`);
if(data.summary)html+=`<p>${escapeHtml(data.summary)}</p>`;
return`<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(report.title)}</title><style>body{font-family:Arial,sans-serif;color:#24352a;max-width:850px;margin:35px auto;padding:0 24px;line-height:1.55}h1{color:#246b42}h2{margin-bottom:4px}.meta{color:#68766d;font-size:13px}section{margin:25px 0}table{width:100%;border-collapse:collapse}td,th{border:1px solid #dce5dc;padding:8px;text-align:left}th{background:#f1f6f1}li{margin:8px 0}@media print{body{margin:10mm auto}}</style></head><body>${html}<script>window.onload=()=>window.print()</script></body></html>`;
}

function App(){
const[page,setPage]=useState("dashboard");
const[lang,setLang]=useState("en");
const[menuOpen,setMenuOpen]=useState(false);
const[token,setToken]=useState(localStorage.getItem("cropwise_token")||"");
const[user,setUser]=useState(null);
const[backendError,setBackendError]=useState("");
const[loadingWeather,setLoadingWeather]=useState(false);
const[weatherError,setWeatherError]=useState("");
const[weather,setWeather]=useState(null);
const[current,setCurrent]=useState(null);
const[coords,setCoords]=useState({lat:15.4589,lon:75.0078});
const[locationMessage,setLocationMessage]=useState("Using default location. Allow location access for local weather.");
const[form,setForm]=useState({place:"",soilType:"Loamy",acres:"1",irrigationType:"Rainfed",ph:"6.5",nitrogen:"80",phosphorus:"40",potassium:"40",temperature:"25",humidity:"70",rainfall:"800"});
const[recommendations,setRecommendations]=useState([]);
const[recommendationError,setRecommendationError]=useState("");
const[recommendationBusy,setRecommendationBusy]=useState(false);
const[farms,setFarms]=useState([]);
const[activeFarmId,setActiveFarmId]=useState(localStorage.getItem("cropwise_active_farm")||"");
const[farmForm,setFarmForm]=useState({farm_name:"",location:"",state:"Karnataka",district:"",acres:"",latitude:"",longitude:"",soil_type:"Loamy",irrigation_type:"Rainfed"});
const[farmError,setFarmError]=useState("");
const[farmMessage,setFarmMessage]=useState("");
const[farmBusy,setFarmBusy]=useState(false);
const[editingFarmId,setEditingFarmId]=useState(null);
const[reports,setReports]=useState([]);
const[reportBusy,setReportBusy]=useState(false);
const[diseaseFile,setDiseaseFile]=useState(null);
const[disease,setDisease]=useState(null);
const[diseaseBusy,setDiseaseBusy]=useState(false);
const[diseaseError,setDiseaseError]=useState("");
const[marketForm,setMarketForm]=useState({commodity:"",state:"Karnataka",district:""});
const[market,setMarket]=useState(null);
const[marketBusy,setMarketBusy]=useState(false);
const[marketError,setMarketError]=useState("");
const[voiceText,setVoiceText]=useState("");
const[voiceMessage,setVoiceMessage]=useState("");
const[listening,setListening]=useState(false);
const[assistantOpen,setAssistantOpen]=useState(false);
const[sidebarOpen,setSidebarOpen]=useState(false);
const fileRef=useRef(null);
const cameraRef=useRef(null);
const t=translations[lang];
const headers=useMemo(()=>token?{Authorization:`Bearer ${token}`}:{},[token]);
const request=useCallback(async(path,options={})=>{
const response=await fetch(`${API}${path}`,{...options,headers:{...headers,...options.headers}});
const data=await response.json().catch(()=>({}));
if(!response.ok)throw new Error(data.message||data.error||data.msg||`Request failed (${response.status})`);
return data;
},[headers]);
const loadWeather=useCallback(async(lat=coords.lat,lon=coords.lon)=>{
setLoadingWeather(true);setWeatherError("");
try{
const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=3&timezone=auto`;
const response=await fetch(url);if(!response.ok)throw new Error("Weather service unavailable");
const data=await response.json();setWeather(data);setCurrent(data.current);setBackendError("");
}catch(error){setWeatherError(error.message);setBackendError(error.message)}
finally{setLoadingWeather(false)}
},[coords.lat,coords.lon]);
const useMyLocation=()=>{
if(!navigator.geolocation){setLocationMessage("Location is not supported by this browser.");return}
setLocationMessage("Getting your location…");
navigator.geolocation.getCurrentPosition(position=>{
const next={lat:position.coords.latitude,lon:position.coords.longitude};setCoords(next);setLocationMessage("Using your current location.");loadWeather(next.lat,next.lon);
},error=>setLocationMessage(error.message||"Location permission was not granted."),{enableHighAccuracy:true,timeout:12000});
};
useEffect(()=>{loadWeather()},[]);
const loadFarms=useCallback(async()=>{
if(!token){setFarms([]);return}
try{
const data=await request("/api/farms/");
const list=Array.isArray(data)?data:Array.isArray(data.farms)?data.farms:Array.isArray(data.data?.farms)?data.data.farms:[];
setFarms(list);
}catch(error){setFarmError(error.message)}
},[token,request]);
useEffect(()=>{if(token)loadFarms()},[token,loadFarms]);
const loadReports=useCallback(async()=>{
if(!token){setReports([]);return}
setReportBusy(true);
try{
const data=await request("/api/reports");
setReports(Array.isArray(data)?data:Array.isArray(data.reports)?data.reports:Array.isArray(data.data?.reports)?data.data.reports:[]);
}catch(error){setBackendError(error.message)}
finally{setReportBusy(false)}
},[token,request]);
useEffect(()=>{if(token)loadReports()},[token,loadReports]);
const updateForm=(key,value)=>setForm(old=>({...old,[key]:value}));
const updateFarmForm=(key,value)=>setFarmForm(old=>({...old,[key]:value}));
const activeFarm=farms.find(f=>String(f.id??f._id)===String(activeFarmId));
const selectFarm=(farm)=>{
const id=String(farm.id??farm._id);setActiveFarmId(id);localStorage.setItem("cropwise_active_farm",id);
setForm(old=>({...old,place:farm.location||farm.district||old.place,soilType:farm.soil_type||old.soilType,acres:String(farm.acres??old.acres),irrigationType:farm.irrigation_type||old.irrigationType}));
setFarmMessage(`${farm.farm_name||farm.name||"Farm"} selected for Crop Advisor.`);
setPage("advisor");
};
const resetFarmForm=()=>{setFarmForm({farm_name:"",location:"",state:"Karnataka",district:"",acres:"",latitude:"",longitude:"",soil_type:"Loamy",irrigation_type:"Rainfed"});setEditingFarmId(null)};
const submitFarm=async(event)=>{
event.preventDefault();setFarmError("");setFarmMessage("");setFarmBusy(true);
try{
const payload={...farmForm,acres:Number(farmForm.acres),latitude:farmForm.latitude===""?null:Number(farmForm.latitude),longitude:farmForm.longitude===""?null:Number(farmForm.longitude)};
const path=editingFarmId?`/api/farms/${editingFarmId}`:"/api/farms/";
await request(path,{method:editingFarmId?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
setFarmMessage(editingFarmId?"Farm updated successfully.":"Farm added successfully.");
resetFarmForm();await loadFarms();
}catch(error){setFarmError(error.message)}
finally{setFarmBusy(false)}
};
const editFarm=(farm)=>{
setEditingFarmId(String(farm.id??farm._id));
setFarmForm({farm_name:farm.farm_name||farm.name||"",location:farm.location||"",state:farm.state||"Karnataka",district:farm.district||"",acres:String(farm.acres??""),latitude:farm.latitude==null?"":String(farm.latitude),longitude:farm.longitude==null?"":String(farm.longitude),soil_type:farm.soil_type||"Loamy",irrigation_type:farm.irrigation_type||"Rainfed"});
setFarmError("");setFarmMessage("");
};
const deleteFarm=async(farm)=>{
const id=String(farm.id??farm._id);
if(!window.confirm(`Delete ${farm.farm_name||farm.name||"this farm"}?`))return;
setFarmError("");setFarmMessage("");
try{
await request(`/api/farms/${id}`,{method:"DELETE"});
if(String(activeFarmId)===id){setActiveFarmId("");localStorage.removeItem("cropwise_active_farm")}
setFarmMessage("Farm deleted successfully.");await loadFarms();
}catch(error){setFarmError(error.message)}
};
const runAdvisor=async(event)=>{
event?.preventDefault();setRecommendationError("");setRecommendationBusy(true);
try{
const payload={...form,ph:Number(form.ph),nitrogen:Number(form.nitrogen),phosphorus:Number(form.phosphorus),potassium:Number(form.potassium),temperature:Number(form.temperature),humidity:Number(form.humidity),rainfall:Number(form.rainfall),acres:Number(form.acres)};
const data=await request("/api/crops/recommend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
const results=data.recommendations||data.results||data.data?.recommendations||[];
setRecommendations(results);
if(!results.length)setRecommendationError(data.message||"No recommendations returned. Check the backend response.");
}catch(error){setRecommendationError(error.message)}
finally{setRecommendationBusy(false)}
};
const saveReport=async()=>{
setRecommendationError("");setReportBusy(true);
try{
const details={inputs:form,recommendations,weather:current,disclaimer:t.disclaimer};
await request("/api/reports",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:`CropWise report - ${form.place||"My farm"}`,kind:"crop_recommendation",details:JSON.stringify(details)})});
await loadReports();setRecommendationError("Report saved successfully.");
}catch(error){setRecommendationError(error.message)}
finally{setReportBusy(false)}
};
const login=async(event)=>{
event.preventDefault();setBackendError("");
const formData=new FormData(event.currentTarget);
try{
const data=await request("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:formData.get("email"),password:formData.get("password")})});
const newToken=data.access_token||data.token||data.data?.access_token;
if(!newToken)throw new Error("Login response did not contain an access token.");
localStorage.setItem("cropwise_token",newToken);setToken(newToken);setUser(data.user||data.data?.user||null);
}catch(error){setBackendError(error.message)}
};
const logout=()=>{
localStorage.removeItem("cropwise_token");localStorage.removeItem("cropwise_active_farm");setToken("");setUser(null);setFarms([]);setActiveFarmId("");setReports([]);setFarmError("");setFarmMessage("");
};
const analyzeDisease=async()=>{
if(!diseaseFile){setDiseaseError("Choose a leaf image first.");return}
setDiseaseBusy(true);setDiseaseError("");setDisease(null);
try{
const body=new FormData();body.append("image",diseaseFile);
const data=await request("/api/disease/predict",{method:"POST",body});
setDisease(data);
}catch(error){setDiseaseError(error.message)}
finally{setDiseaseBusy(false)}
};
const searchMarket=async(event)=>{
event?.preventDefault();setMarketBusy(true);setMarketError("");setMarket(null);
try{
const params=new URLSearchParams({commodity:marketForm.commodity,state:marketForm.state});
if(marketForm.district)params.set("district",marketForm.district);
const data=await request(`/api/market/prices?${params.toString()}`);
setMarket(data);
}catch(error){setMarketError(error.message)}
finally{setMarketBusy(false)}
};
const speak=(text)=>{
if(!("speechSynthesis"in window))return;
window.speechSynthesis.cancel();
const utterance=new SpeechSynthesisUtterance(text);utterance.lang=lang==="kn"?"kn-IN":"en-IN";window.speechSynthesis.speak(utterance);
};
const voiceReply=(spoken)=>{
const q=spoken.toLowerCase();let answer="";
if(/hello|hi|namaste|ನಮಸ್ಕಾರ/.test(q))answer=lang==="kn"?"ನಮಸ್ಕಾರ! ನಾನು CropWise ಧ್ವನಿ ಸಹಾಯಕ. ನಿಮಗೆ ಯಾವ ಮಾಹಿತಿ ಬೇಕು?":"Hello! I'm your CropWise assistant. Ask me about your weather, crop suggestions, soil, disease checks, or mandi prices.";
else if(/weather|rain|temperature|humidity|ಹವಾಮಾನ|ಮಳೆ|ತಾಪಮಾನ/.test(q))answer=current?`Your current weather is ${current.temperature_2m} degrees Celsius, humidity is ${current.relative_humidity_2m} percent, rainfall is ${current.precipitation} millimetres, and wind speed is ${current.wind_speed_10m} kilometres per hour.`:"Weather information is not loaded yet. Use My Location or refresh the weather.";
else if(/recommend|which crop|what crop|grow|plant|ಬೆಳೆ|rice|ragi|maize|cotton|groundnut|chickpea/.test(q))answer=recommendations.length?`Based on the field values you entered, the leading suggestion is ${recommendations[0].name}, with a ${recommendations[0].match} percent range match. ${recommendations[0].note} The next options are ${recommendations.slice(1).map(x=>x.name).join(" and ")||"not available yet"}. This is a preliminary rule-based guide, not a guarantee of yield. Would you like me to explain the soil and rainfall factors?`:"I can help choose a crop. Open Crop Advisor, enter your soil pH, NPK, rainfall and temperature, and press Find suitable crops. Then ask me which result fits your field.";
else if(/soil|ph|nitrogen|phosphorus|potassium|ಮಣ್ಣು|fertili[sz]er|nutrient/.test(q))answer=`Your current advisor inputs are soil type ${form.soilType}, pH ${form.ph}, nitrogen ${form.nitrogen}, phosphorus ${form.phosphorus}, and potassium ${form.potassium}. ${Number(form.ph)<5.5?"This pH is acidic for several common crops; consider a soil test before adjusting it.":Number(form.ph)>7.5?"This pH is alkaline for several common crops; check nutrient availability with a soil test.":"This pH is within a commonly useful range for several crops, but crop suitability also depends on local conditions."} Avoid applying fertilizer or lime based only on this estimate; use a soil test for rates.`;
else if(/market|price|mandi|sell|ಮಾರುಕಟ್ಟೆ|ಬೆಲೆ/.test(q))answer=market?.records?.length?`The last mandi search returned ${market.count} records for ${marketForm.commodity} in ${marketForm.state}. Open Mandi Prices to review market-wise prices and dates. Check the record date before deciding where to sell.`:`I can help interpret mandi prices, but I don't have verified live market records loaded yet. Open Mandi Prices and search your commodity and state. If the official source isn't configured, the app will tell you rather than invent a price.`;
else if(/disease|leaf|yellow|spot|pest|ರೋಗ|ಎಲೆ/.test(q))answer=disease?.status==="ok"?`The configured image model labelled the photo as ${disease.diagnosis}, with ${Math.round((disease.confidence||0)*100)} percent confidence. Image predictions can be wrong. Compare symptoms on several leaves and confirm with a local agriculture officer before treating the crop.`:"For a plant-health check, open Disease Check and capture a sharp photo of the affected leaf. A real diagnosis requires the configured image model; I won't guess a disease from a voice question alone.";
else if(/report|save|download|print/.test(q))answer="After you run a crop recommendation, press Save report. Open Saved Reports to review the field inputs and crop results, then use Print / Save PDF to export a readable report.";
else if(/help|what can you do|options/.test(q))answer="I can explain weather readings, interpret the crop suggestions you generated, walk you through soil inputs, explain a returned plant-disease prediction, help interpret verified mandi records, and explain saved reports. Ask me a specific question, such as 'Why is ragi recommended?'";
else answer=`I heard: “${spoken}”. I can answer questions about the data currently loaded in CropWise, but I don't have a general-purpose AI language model connected in this build. Try asking about weather, your crop results, soil pH, a disease result, mandi prices, or saved reports.`;
if(lang==="kn"){
if(/ಹವಾಮಾನ|ಮಳೆ|ತಾಪಮಾನ|ಗಾಳಿ/.test(q))answer=current?`ಪ್ರಸ್ತುತ ತಾಪಮಾನ ${current.temperature_2m} ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್, ಆರ್ದ್ರತೆ ${current.relative_humidity_2m} ಶೇಕಡಾ. ಮಳೆ ${current.precipitation} ಮಿಮೀ. ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ಸರಿಯಾದ ಸಲಹೆಗಾಗಿ ಸ್ಥಳದ ಹವಾಮಾನವನ್ನು ಪರಿಶೀಲಿಸಿ.`:"ಹವಾಮಾನ ಮಾಹಿತಿ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ. ಮೊದಲು ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ.";
else if(/ಬೆಳೆ|ರಾಗಿ|ಭತ್ತ|ಮೆಕ್ಕೆಜೋಳ|ಹತ್ತಿ|ಶೇಂಗಾ|ಕಡಲೆ/.test(q))answer=recommendations.length?`ನೀವು ನೀಡಿದ ಹೊಲದ ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ${recommendations[0].kn||recommendations[0].name} ಪ್ರಮುಖ ಶಿಫಾರಸು. ${recommendations[0].note} ಇದು ಪ್ರಾಥಮಿಕ ಸಲಹೆ ಮಾತ್ರ; ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯ ಸಲಹೆಯನ್ನೂ ಪಡೆಯಿರಿ.`:"ಬೆಳೆ ಸಲಹೆ ಪಡೆಯಲು Crop Advisor ತೆರೆಯಿರಿ, ಮಣ್ಣಿನ pH, NPK, ಮಳೆ ಮತ್ತು ತಾಪಮಾನ ನಮೂದಿಸಿ, ನಂತರ ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ.";
else if(/ಮಣ್ಣು|ಪಿಎಚ್|ಸಾರಜನಕ|ರಂಜಕ|ಪೊಟ್ಯಾಸಿಯಂ|ಗೊಬ್ಬರ/.test(q))answer=`ನಿಮ್ಮ ಮಣ್ಣಿನ pH ${form.ph}, ಸಾರಜನಕ ${form.nitrogen}, ರಂಜಕ ${form.phosphorus}, ಪೊಟ್ಯಾಸಿಯಂ ${form.potassium}. ಸರಿಯಾದ ಗೊಬ್ಬರ ಪ್ರಮಾಣಕ್ಕಾಗಿ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ.`;
else if(/ಮಾರುಕಟ್ಟೆ|ಬೆಲೆ|ಮಂಡಿ/.test(q))answer=market?.records?.length?`ನಿಮ್ಮ ಹುಡುಕಾಟದಲ್ಲಿ ${market.count} ಮಾರುಕಟ್ಟೆ ದಾಖಲೆಗಳು ಬಂದಿವೆ. ಬೆಲೆ ನಿರ್ಧಾರ ಮಾಡುವ ಮೊದಲು ಮಾರುಕಟ್ಟೆ ಮತ್ತು ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ.`:"ಲೈವ್ ಮಂಡಿ ಬೆಲೆಗಳು ಇನ್ನೂ ಲೋಡ್ ಆಗಿಲ್ಲ. ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಲಿಂಕ್ ತೆರೆಯಿರಿ ಮತ್ತು ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ.";
else if(/ರೋಗ|ಎಲೆ|ಕೀಟ/.test(q))answer=disease?.diagnosis?`ಚಿತ್ರದ ಮಾದರಿ ${disease.diagnosis} ಎಂದು ಸೂಚಿಸಿದೆ. ಇದು ಖಚಿತ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಚಿಕಿತ್ಸೆಗೂ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರಿಂದ ದೃಢೀಕರಿಸಿ.`:"ಸಸ್ಯ ರೋಗ ಪರಿಶೀಲಿಸಲು Disease Check ತೆರೆಯಿರಿ ಮತ್ತು ಎಲೆಯ ಸ್ಪಷ್ಟ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ. AI ಮಾದರಿ ಲಭ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಚಿತ್ರ ಆಧಾರಿತ ಅಂದಾಜು ನೀಡಬಹುದು.";
else if(/ನಮಸ್ಕಾರ|ಧನ್ಯವಾದ|ಸಹಾಯ/.test(q))answer=/ಧನ್ಯವಾದ/.test(q)?"ಸ್ವಾಗತ! ಯಾವ ಬೆಳೆ ಬೆಳೆಸುತ್ತಿದ್ದೀರಿ ಮತ್ತು ಯಾವ ಸಮಸ್ಯೆ ಇದೆ ಎಂದು ಹೇಳಿ.":"ನಮಸ್ಕಾರ! ನಾನು ಹವಾಮಾನ, ಬೆಳೆ ಶಿಫಾರಸು, ಮಣ್ಣು, ಸಸ್ಯ ರೋಗ ಮತ್ತು ಮಂಡಿ ಬೆಲೆಗಳ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಹುದು. ನಿಮಗೆ ಯಾವ ಮಾಹಿತಿ ಬೇಕು?";
else answer="ನಾನು CropWise ನಲ್ಲಿ ಲಭ್ಯವಿರುವ ಹವಾಮಾನ, ಬೆಳೆ ಶಿಫಾರಸು, ಮಣ್ಣು, ರೋಗ ಪರಿಶೀಲನೆ ಮತ್ತು ಮಂಡಿ ಬೆಲೆ ಮಾಹಿತಿಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಹುದು. ನಿರ್ದಿಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ.";
}
setVoiceMessage(answer);speak(answer);
};
const startVoice=()=>{
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR){setVoiceMessage(t.assistantUnsupported);return}
const r=new SR();r.lang=lang==="kn"?"kn-IN":"en-IN";r.interimResults=false;
r.onresult=e=>{const text=e.results[0][0].transcript;setVoiceText(text);voiceReply(text)};
r.onerror=e=>setVoiceMessage(`Speech recognition error: ${e.error}`);
r.onend=()=>setListening(false);setListening(true);r.start();
};
const sayDashboard=()=>{if(!current){speak("Weather is still loading.");return}speak(`Current weather is ${current.temperature_2m} degrees Celsius, humidity ${current.relative_humidity_2m} percent.`)};
const content=useMemo(()=>({
dashboard:<>
<section className="hero"><div><span className="eyebrow">SMART FARMING • ಕನ್ನಡ / ENGLISH</span><h1>{t.welcome}</h1><p>{t.subtitle}</p><button className="button light" onClick={()=>setPage("advisor")}><Sprout size={17}/>{t.analyze}</button></div><div className="hero-art"><div className="sun"></div><div className="field f1"></div><div className="field f2"></div><div className="field f3"></div><Sprout className="hero-leaf" size={76}/></div></section>
{backendError&&<div className="alert error"><AlertTriangle size={18}/><div><b>{t.backendError}</b><p>{backendError}</p><small>{t.backendHelp}</small></div><button className="icon-button" onClick={loadWeather}><RefreshCw size={16}/></button></div>}
<div className="section-head"><div><h2>{t.weather}</h2><p>Open-Meteo · device GPS coordinates when permission is granted</p><p>{locationMessage}</p>{coords.lat!=null&&<p>Latitude: {coords.lat} · Longitude: {coords.lon}</p>}</div><div className="weather-actions"><button className="button secondary" onClick={useMyLocation}>Use My Location</button><button className="button secondary" onClick={()=>loadWeather()}><RefreshCw size={15}/>{t.refresh}</button></div></div>
<div className="weather-grid"><div className="weather-main"><div className="weather-top"><CloudSun size={36}/><span>Current conditions</span></div>{loadingWeather?<p>{t.loading}</p>:current?<><div className="temperature">{current.temperature_2m}<sup>°C</sup></div><p>Updated {current.time?.replace("T"," ")}</p><div className="weather-stats"><div><Droplets/><b>{current.relative_humidity_2m}%</b><span>{t.humidity}</span></div><div><Wind/><b>{current.wind_speed_10m} km/h</b><span>{t.wind}</span></div><div><CloudSun/><b>{current.precipitation} mm</b><span>{t.rain}</span></div></div></>:<p>{weatherError||"Weather unavailable."}</p>}</div><div className="forecast"><h3>3-day outlook</h3>{weather?.daily?.time?.map((d,i)=><div className="forecast-row" key={d}><span>{d}</span><span>{weather.daily.temperature_2m_min[i]}° / {weather.daily.temperature_2m_max[i]}°C</span><b>{weather.daily.precipitation_probability_max[i]}% rain</b></div>)}</div></div>
<div className="cards-grid"><button className="feature-card" onClick={()=>setPage("farms")}><div className="feature-icon green"><Building2/></div><h3>Farm Management</h3><p>{farms.length} farm(s) saved. Manage your farm profiles and active farm.</p><span>Manage farms →</span></button><button className="feature-card" onClick={()=>setPage("advisor")}><div className="feature-icon green"><Sprout/></div><h3>{t.recommend}</h3><p>Compare soil pH, NPK, temperature and rainfall with crop suitability ranges.</p><span>Open advisor →</span></button><button className="feature-card" onClick={()=>setPage("disease")}><div className="feature-icon orange"><Camera/></div><h3>{t.diseaseTitle}</h3><p>Upload or capture a leaf photo and connect a plant disease image model.</p><span>Check a leaf →</span></button><button className="feature-card" onClick={()=>setPage("market")}><div className="feature-icon blue"><ShoppingBasket/></div><h3>{t.marketTitle}</h3><p>Search official mandi records when the government API is configured.</p><span>Search prices →</span></button></div>
</>,
farms:<><div className="page-heading"><span className="eyebrow">YOUR FARM PROFILES</span><h1>{t.farms}</h1><p>Add and manage your farm details. Choose a farm to copy its details into Crop Advisor.</p></div>
{farmError&&<div className="alert error"><AlertTriangle size={18}/><div>{farmError}</div></div>}
{farmMessage&&<div className="alert success"><CheckCircle2 size={18}/><div>{farmMessage}</div></div>}
<div className="two-col">
<form className="panel form-panel" onSubmit={submitFarm}>
<h2><Building2/>{editingFarmId?"Edit farm":"Add a farm"}</h2>
<div className="form-grid">
<label>Farm name<input required value={farmForm.farm_name} onChange={e=>updateFarmForm("farm_name",e.target.value)} placeholder="e.g. Main Farm"/></label>
<label>Village / location<input required value={farmForm.location} onChange={e=>updateFarmForm("location",e.target.value)} placeholder="Village or town"/></label>
<label>State<input value={farmForm.state} onChange={e=>updateFarmForm("state",e.target.value)}/></label>
<label>District<input value={farmForm.district} onChange={e=>updateFarmForm("district",e.target.value)} placeholder="District"/></label>
<label>Farm area (acres)<input required type="number" min="0.01" step="0.01" value={farmForm.acres} onChange={e=>updateFarmForm("acres",e.target.value)}/></label>
<label>Soil type<select value={farmForm.soil_type} onChange={e=>updateFarmForm("soil_type",e.target.value)}><option>Loamy</option><option>Black</option><option>Red</option><option>Clay</option><option>Sandy</option><option>Alluvial</option><option>Laterite</option></select></label>
<label>Irrigation type<select value={farmForm.irrigation_type} onChange={e=>updateFarmForm("irrigation_type",e.target.value)}><option>Rainfed</option><option>Drip</option><option>Sprinkler</option><option>Canal</option><option>Borewell</option><option>Mixed</option></select></label>
<label>Latitude (optional)<input type="number" step="any" value={farmForm.latitude} onChange={e=>updateFarmForm("latitude",e.target.value)} placeholder="Latitude"/></label>
<label>Longitude (optional)<input type="number" step="any" value={farmForm.longitude} onChange={e=>updateFarmForm("longitude",e.target.value)} placeholder="Longitude"/></label>
</div>
<div className="form-actions"><button className="button primary" type="submit" disabled={farmBusy}>{farmBusy?"Saving…":editingFarmId?"Update farm":"Add farm"}</button>{editingFarmId&&<button className="button secondary" type="button" onClick={resetFarmForm}>Cancel</button>}</div>
</form>
<div className="panel farm-list-panel"><div className="section-head"><div><h2>Your farms</h2><p>{farms.length} farm profile(s)</p></div><button className="icon-button" onClick={loadFarms} title="Refresh farms"><RefreshCw size={17}/></button></div>
{!token?<div className="empty-state"><p>Log in to add and manage farm profiles.</p></div>:farms.length===0?<div className="empty-state"><Building2 size={34}/><p>No farms saved yet. Add your first farm using the form.</p></div>:<div className="farm-list">{farms.map(farm=>{const id=String(farm.id??farm._id);const active=id===String(activeFarmId);return <article className={`farm-card ${active?"active":""}`} key={id}><div className="farm-card-top"><div className="farm-avatar"><Building2/></div><div className="farm-card-title"><h3>{farm.farm_name||farm.name||"Unnamed farm"}</h3><p><MapPin size={13}/>{[farm.location,farm.district,farm.state].filter(Boolean).join(", ")}</p></div>{active&&<span className="status-pill"><CheckCircle2 size={13}/>Active</span>}</div><div className="farm-meta"><span>{farm.acres??"—"} acres</span><span>{farm.soil_type||"Soil not set"}</span><span>{farm.irrigation_type||"Irrigation not set"}</span></div><div className="farm-actions"><button className="button secondary" onClick={()=>selectFarm(farm)}>{active?"Open advisor":"Use this farm"}</button><button className="icon-button" onClick={()=>editFarm(farm)} title="Edit farm"><Pencil size={16}/></button><button className="icon-button danger" onClick={()=>deleteFarm(farm)} title="Delete farm"><Trash2 size={16}/></button></div></article>})}</div>}
</div></div>
</>,
advisor:<><div className="page-heading"><span className="eyebrow">DATA-ASSISTED FARMING</span><h1>{t.advisor}</h1><p>Enter soil and weather conditions to get crop suggestions. {activeFarm?`Active farm: ${activeFarm.farm_name||activeFarm.name}.`:"You can select a saved farm in Farm Management."}</p></div>
{recommendationError&&<div className={`alert ${recommendationError.includes("successfully")?"success":"error"}`}><AlertTriangle size={18}/><div>{recommendationError}</div></div>}
<form className="panel advisor-panel" onSubmit={runAdvisor}>
<h2><FlaskConical/>{t.soil}</h2>
<div className="form-grid">
<label>{t.place}<input value={form.place} onChange={e=>updateForm("place",e.target.value)} placeholder="Village / district"/></label>
<label>{t.soilType}<select value={form.soilType} onChange={e=>updateForm("soilType",e.target.value)}><option>Loamy</option><option>Black</option><option>Red</option><option>Clay</option><option>Sandy</option><option>Alluvial</option><option>Laterite</option></select></label>
<label>{t.acres}<input type="number" min="0" step="0.1" value={form.acres} onChange={e=>updateForm("acres",e.target.value)}/></label>
<label>{t.irrigationType}<select value={form.irrigationType} onChange={e=>updateForm("irrigationType",e.target.value)}><option>Rainfed</option><option>Drip</option><option>Sprinkler</option><option>Canal</option><option>Borewell</option><option>Mixed</option></select></label>
<label>{t.ph}<input type="number" min="0" max="14" step="0.1" value={form.ph} onChange={e=>updateForm("ph",e.target.value)}/></label>
<label>{t.nitrogen}<input type="number" value={form.nitrogen} onChange={e=>updateForm("nitrogen",e.target.value)}/></label>
<label>{t.phosphorus}<input type="number" value={form.phosphorus} onChange={e=>updateForm("phosphorus",e.target.value)}/></label>
<label>{t.potassium}<input type="number" value={form.potassium} onChange={e=>updateForm("potassium",e.target.value)}/></label>
<label>{t.temperature} (°C)<input type="number" value={form.temperature} onChange={e=>updateForm("temperature",e.target.value)}/></label>
<label>{t.humidity} (%)<input type="number" min="0" max="100" value={form.humidity} onChange={e=>updateForm("humidity",e.target.value)}/></label>
<label>{t.rainfall}<input type="number" min="0" value={form.rainfall} onChange={e=>updateForm("rainfall",e.target.value)}/></label>
</div>
<div className="form-actions"><button className="button primary" type="submit" disabled={recommendationBusy}>{recommendationBusy?"Analyzing…":t.analyze}</button>{recommendations.length>0&&<button className="button secondary" type="button" onClick={saveReport} disabled={reportBusy}><Save size={16}/>{reportBusy?"Saving…":t.save}</button>}</div>
</form>
{recommendations.length>0&&<section className="panel results-panel"><div className="section-head"><div><h2>{t.recommend}</h2><p>Suggestions returned by the CropWise backend</p></div></div><div className="recommendation-grid">{recommendations.map((crop,i)=><article className="recommendation-card" key={crop.name||i}><span className="rank">#{i+1}</span><h3>{crop.name||crop.crop||"Crop"}</h3>{crop.match!=null&&<div className="match-score">{crop.match}% match</div>}<p>{crop.note||crop.reason||crop.description||"Review local conditions before planting."}</p></article>)}</div><p className="fine-print">{t.disclaimer}</p></section>}
</>,
disease:<><div className="page-heading"><span className="eyebrow">PLANT HEALTH</span><h1>{t.diseaseTitle}</h1><p>{t.diseaseHint}</p></div>
{diseaseError&&<div className="alert error">{diseaseError}</div>}
<div className="panel disease-panel"><div className="upload-area" onClick={()=>fileRef.current?.click()}><Camera size={38}/><h3>{diseaseFile?diseaseFile.name:t.choose}</h3><p>Choose a clear image of one affected leaf.</p><input ref={fileRef} type="file" accept="image/*" hidden onChange={e=>setDiseaseFile(e.target.files?.[0]||null)}/><input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={e=>setDiseaseFile(e.target.files?.[0]||null)}/><div className="form-actions"><button className="button secondary" type="button" onClick={e=>{e.stopPropagation();cameraRef.current?.click()}}>Open camera</button><button className="button secondary" type="button" onClick={e=>{e.stopPropagation();fileRef.current?.click()}}><Upload size={16}/>Upload photo</button></div></div>{diseaseFile&&<div className="selected-file"><img src={URL.createObjectURL(diseaseFile)} alt="Selected leaf"/></div>}<button className="button primary" onClick={analyzeDisease} disabled={diseaseBusy||!diseaseFile}>{diseaseBusy?"Analyzing…":t.analyzeImage}</button>{disease&&<div className="diagnosis-result"><h3>Model result</h3><p><b>{disease.diagnosis||disease.prediction||"No diagnosis returned"}</b></p>{disease.confidence!=null&&<p>Confidence: {Math.round(disease.confidence*100)}%</p>}{disease.message&&<p>{disease.message}</p>}{disease.prevention?.length>0&&<><h4>Prevention</h4><ul>{disease.prevention.map((x,i)=><li key={i}>{x}</li>)}</ul></>}{disease.treatment?.length>0&&<><h4>Possible next steps</h4><ul>{disease.treatment.map((x,i)=><li key={i}>{x}</li>)}</ul></>}<p className="fine-print">Image-model results are estimates. Confirm with a qualified local agriculture professional before treatment.</p></div>}</div>
</>,
market:<><div className="page-heading"><span className="eyebrow">MARKET INFORMATION</span><h1>{t.marketTitle}</h1><p>{t.marketHint}</p></div>
{marketError&&<div className="alert error">{marketError}</div>}
<form className="panel market-search" onSubmit={searchMarket}><div className="form-grid"><label>{t.commodity}<input required value={marketForm.commodity} onChange={e=>setMarketForm(old=>({...old,commodity:e.target.value}))} placeholder="e.g. Ragi, Maize, Onion"/></label><label>{t.state}<input value={marketForm.state} onChange={e=>setMarketForm(old=>({...old,state:e.target.value}))}/></label><label>{t.district}<input value={marketForm.district} onChange={e=>setMarketForm(old=>({...old,district:e.target.value}))}/></label></div><button className="button primary" type="submit" disabled={marketBusy}><Search size={16}/>{marketBusy?"Searching…":t.search}</button></form>
{market&&<div className="panel market-results"><h2>Market results</h2><p>{market.count??market.records?.length??0} record(s) returned</p>{market.records?.length?<div className="table-wrap"><table><thead><tr>{Object.keys(market.records[0]).map(k=><th key={k}>{k.replaceAll("_"," ")}</th>)}</tr></thead><tbody>{market.records.map((record,i)=><tr key={i}>{Object.keys(market.records[0]).map(k=><td key={k}>{String(record[k]??"—")}</td>)}</tr>)}</tbody></table></div>:<p>No market records found.</p>}</div>}
<div className="panel resource-panel"><h2>{t.marketSources}</h2><ul><li><a href="https://www.remsl.in/" target="_blank" rel="noreferrer">{t.rems}</a></li><li><a href="https://enam.gov.in/" target="_blank" rel="noreferrer">{t.enam}</a></li><li><a href="https://data.gov.in/" target="_blank" rel="noreferrer">{t.openData}</a></li></ul></div>
</>,
library:<><div className="page-heading"><span className="eyebrow">CROP KNOWLEDGE</span><h1>{t.libraryTitle}</h1><p>Basic crop information. Use local agricultural guidance for region-specific varieties and schedules.</p></div><div className="cards-grid crop-library">{[{name:"Ragi (Finger millet)",season:"Kharif / rainfed",soil:"Red and loamy soils",note:"A drought-tolerant millet commonly cultivated in Karnataka."},{name:"Rice",season:"Kharif / irrigated",soil:"Clay and alluvial soils",note:"Requires dependable water availability and suitable local varieties."},{name:"Maize",season:"Kharif / Rabi",soil:"Well-drained loamy soils",note:"Avoid waterlogging; nutrient management should follow soil tests."},{name:"Groundnut",season:"Kharif",soil:"Sandy loam and red soils",note:"Good drainage is important; avoid excess standing water."},{name:"Chickpea",season:"Rabi",soil:"Well-drained black and loamy soils",note:"Often grown in post-monsoon conditions with residual moisture."},{name:"Cotton",season:"Kharif",soil:"Deep black soils",note:"Needs appropriate spacing and careful pest monitoring."}].map(c=><article className="panel crop-card" key={c.name}><div className="feature-icon green"><Sprout/></div><h3>{c.name}</h3><p>{c.note}</p><div className="crop-meta"><span><b>Season:</b> {c.season}</span><span><b>Soil:</b> {c.soil}</span></div></article>)}</div><div className="panel resource-panel"><h2>{t.soilResources}</h2><ul><li><a href="https://soilhealth.dac.gov.in/" target="_blank" rel="noreferrer">{t.soilPortal}</a></li><li><a href="https://raitamitra.karnataka.gov.in/" target="_blank" rel="noreferrer">{t.labPortal}</a></li></ul></div>
</>,
reports:<><div className="page-heading"><span className="eyebrow">YOUR FARM HISTORY</span><h1>{t.reportsTitle}</h1><p>Review saved crop recommendations and export a readable report.</p></div>{!token?<div className="panel empty-state"><p>Log in to view saved reports.</p></div>:reportBusy?<p>{t.loading}</p>:reports.length===0?<div className="panel empty-state"><Save size={34}/><p>{t.noReports}</p></div>:<div className="reports-list">{reports.map((report,i)=><article className="panel report-card" key={report.id??report._id??i}><div className="report-header"><div><h3>{report.title||"CropWise report"}</h3><p>{report.kind||"Report"} · {report.created_at?new Date(report.created_at).toLocaleString():"Date unavailable"}</p></div><button className="button secondary" onClick={()=>{const html=printableReportHtml(report,lang);const win=window.open("","_blank");if(win){win.document.open();win.document.write(html);win.document.close()}}}><Save size={15}/>{t.printPdf}</button></div><ReportDetails details={report.details||report.content||""} lang={lang}/></article>)}</div>}</>
}),[t,backendError,loadWeather,locationMessage,coords,current,loadingWeather,weatherError,weather,farms.length,farmError,farmMessage,farmBusy,farmForm,editingFarmId,farms,activeFarmId,activeFarm,form,recommendations,recommendationError,recommendationBusy,reportBusy,reports,token,diseaseFile,disease,diseaseBusy,diseaseError,marketForm,market,marketBusy,marketError,lang]);
return <div className="app-shell">
<aside className={`sidebar ${sidebarOpen?"open":""}`}><div className="brand"><div className="brand-mark"><Sprout/></div><div><b>CropWise</b><small>Smart farming assistant</small></div><button className="icon-button mobile-close" onClick={()=>setSidebarOpen(false)}><X/></button></div><nav>{nav.map(([key,label,Icon])=><button key={key} className={`nav-item ${page===key?"active":""}`} onClick={()=>{setPage(key);setSidebarOpen(false)}}><Icon size={18}/><span>{t[key]||label}</span></button>)}</nav><div className="sidebar-bottom"><button className="nav-item" onClick={()=>setLang(lang==="en"?"kn":"en")}><Languages size={18}/><span>{t.language}</span></button>{token?<button className="nav-item logout" onClick={logout}><X size={18}/><span>Log out</span></button>:<button className="nav-item" onClick={()=>setPage("login")}><Activity size={18}/><span>Log in</span></button>}</div></aside>
<div className="main-area"><header className="topbar"><button className="icon-button menu-toggle" onClick={()=>setSidebarOpen(true)}><Menu/></button><div className="breadcrumb">CropWise <span>/</span> {t[page]||page}</div><div className="top-actions"><button className="icon-button" onClick={()=>setAssistantOpen(!assistantOpen)} title="Voice assistant"><Mic size={18}/></button><button className="language-button" onClick={()=>setLang(lang==="en"?"kn":"en")}>{lang==="en"?"ಕನ್ನಡ":"English"}</button>{user&&<span className="user-chip">{user.name||user.email||"Farmer"}</span>}</div></header>
<main className="page-content">{page==="login"?<div className="login-wrap"><form className="panel login-panel" onSubmit={login}><div className="brand-mark"><Sprout/></div><h1>Welcome back</h1><p>Log in to manage your farms and saved reports.</p>{backendError&&<div className="alert error">{backendError}</div>}<label>Email<input type="email" name="email" required placeholder="farmer@example.com"/></label><label>Password<input type="password" name="password" required placeholder="Password"/></label><button className="button primary" type="submit">Log in</button></form></div>:content[page]||content.dashboard}</main>
<footer className="app-footer">{t.disclaimer}</footer></div>
{assistantOpen&&<div className="voice-panel"><div className="voice-header"><div><b>{t.assistant}</b><p>{t.assistantHint}</p></div><button className="icon-button" onClick={()=>setAssistantOpen(false)}><X/></button></div><div className="voice-body">{voiceText&&<p className="voice-user">{voiceText}</p>}{voiceMessage&&<p className="voice-answer">{voiceMessage}</p>}{!voiceMessage&&!voiceText&&<p>{t.assistantReady}</p>}</div><div className="voice-actions"><button className="button primary" onClick={startVoice} disabled={listening}>{listening?<><MicOff/>Listening…</>:<><Mic/>{t.speak}</>}</button><button className="button secondary" onClick={()=>{window.speechSynthesis?.cancel();setListening(false)}}><Volume2/>Stop audio</button></div></div>}
</div>;
}
createRoot(document.getElementById("root")).render(<App/>);
