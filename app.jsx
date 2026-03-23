import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   DATA LAYER
═══════════════════════════════════════════════════════════════════════════ */

const ALL_SYMPTOMS = [
  "fever","headache","cough","fatigue","body aches","chills","sore throat",
  "runny nose","shortness of breath","chest pain","nausea","vomiting",
  "diarrhea","abdominal pain","loss of appetite","weight loss","rash",
  "joint pain","muscle weakness","dizziness","blurred vision","jaundice",
  "frequent urination","excessive thirst","night sweats","swollen lymph nodes",
  "back pain","stiff neck","confusion","seizures","numbness","tingling",
  "hair loss","itching","dry skin","heart palpitations","ankle swelling",
  "blood in stool","blood in urine","coughing blood","dark urine","pale stools",
  "loss of taste","loss of smell","sneezing","wheezing","ear pain",
  "eye redness","discharge","insomnia","anxiety","depression","memory loss",
  "tremors","yellowing skin","cold hands","hot flashes","irregular heartbeat",
  "painful urination","genital sores","skin peeling","brittle nails","bruising easily"
];

const DISEASE_DB = {
  "Influenza": { symptoms:["fever","headache","cough","fatigue","body aches","chills","sore throat","runny nose"], specialist:"General Physician", description:"A contagious respiratory illness caused by influenza viruses affecting the nose, throat, and lungs.", precautions:["Rest and hydrate","Annual flu vaccine","Avoid close contact","Wash hands frequently","Antiviral medication if needed"], severity:"Moderate", color:"#f59e0b", icon:"🤧" },
  "COVID-19": { symptoms:["fever","cough","fatigue","shortness of breath","loss of taste","loss of smell","body aches","headache","sore throat"], specialist:"Pulmonologist", description:"Coronavirus disease caused by SARS-CoV-2 affecting the respiratory system and multiple organs.", precautions:["Isolate immediately","Get vaccinated","Wear N95 mask","Monitor oxygen levels","Seek hospital if SpO2 <94%"], severity:"High", color:"#ef4444", icon:"🦠" },
  "Dengue Fever": { symptoms:["fever","headache","rash","joint pain","muscle weakness","nausea","vomiting","fatigue","body aches"], specialist:"Infectious Disease Specialist", description:"A mosquito-borne viral infection common in tropical regions causing high fever and severe joint pain.", precautions:["Use mosquito repellent","Wear long sleeves","Eliminate standing water","Monitor platelet count","Stay hydrated"], severity:"High", color:"#ef4444", icon:"🦟" },
  "Malaria": { symptoms:["fever","chills","headache","nausea","vomiting","fatigue","body aches","sweating"], specialist:"Infectious Disease Specialist", description:"A life-threatening parasitic disease transmitted by Anopheles mosquitoes causing cyclical fever.", precautions:["Use mosquito nets","Take prophylactics","Use insect repellent","Immediate diagnosis","Complete full treatment"], severity:"High", color:"#ef4444", icon:"🩸" },
  "Diabetes Mellitus": { symptoms:["frequent urination","excessive thirst","weight loss","fatigue","blurred vision","numbness","tingling","dry skin"], specialist:"Endocrinologist", description:"A metabolic disorder causing chronically elevated blood glucose due to insulin issues.", precautions:["Monitor blood sugar","Follow diabetic diet","Regular exercise","Take medications","Annual eye/kidney checkups"], severity:"Chronic", color:"#8b5cf6", icon:"💉" },
  "Hypertension": { symptoms:["headache","dizziness","chest pain","heart palpitations","shortness of breath","blurred vision","anxiety"], specialist:"Cardiologist", description:"Persistently elevated arterial blood pressure increasing risk of heart disease and stroke.", precautions:["Reduce salt intake","Regular exercise","No smoking or alcohol","Stress management","Consistent medications"], severity:"Chronic", color:"#8b5cf6", icon:"❤️" },
  "Typhoid": { symptoms:["fever","headache","abdominal pain","nausea","fatigue","loss of appetite","diarrhea","rash"], specialist:"Gastroenterologist", description:"Bacterial infection by Salmonella typhi spread through contaminated food and water.", precautions:["Drink boiled water","Get typhoid vaccine","Wash hands before eating","Avoid street food","Complete antibiotics"], severity:"Moderate", color:"#f59e0b", icon:"🧫" },
  "Tuberculosis": { symptoms:["cough","coughing blood","weight loss","night sweats","fatigue","fever","chest pain","loss of appetite"], specialist:"Pulmonologist", description:"Bacterial lung infection caused by Mycobacterium tuberculosis, one of the top infectious killers.", precautions:["Complete DOTS therapy","Wear mask","Adequate ventilation","Regular sputum tests","Isolate when infectious"], severity:"High", color:"#ef4444", icon:"🫁" },
  "Migraine": { symptoms:["headache","nausea","blurred vision","dizziness","fatigue","vomiting","tingling","anxiety"], specialist:"Neurologist", description:"A neurological condition causing intense recurring headaches often with aura and sensitivity to light.", precautions:["Avoid known triggers","Maintain sleep schedule","Stay hydrated","Use prescribed triptans","Manage stress"], severity:"Moderate", color:"#f59e0b", icon:"🧠" },
  "Anemia": { symptoms:["fatigue","dizziness","shortness of breath","hair loss","heart palpitations","headache","numbness","cold hands"], specialist:"Hematologist", description:"Deficiency in healthy red blood cells causing insufficient oxygen delivery to body tissues.", precautions:["Iron-rich diet","Vitamin B12 supplements","Treat underlying cause","Regular CBC tests","Avoid tea with meals"], severity:"Moderate", color:"#f59e0b", icon:"🔴" },
  "Hepatitis B": { symptoms:["jaundice","fatigue","abdominal pain","dark urine","pale stools","nausea","vomiting","joint pain"], specialist:"Hepatologist", description:"Viral liver infection that can progress to chronic liver disease and hepatocellular carcinoma.", precautions:["Get vaccinated","Avoid sharing needles","Practice safe sex","Regular liver tests","Antiviral therapy"], severity:"High", color:"#ef4444", icon:"🫀" },
  "Asthma": { symptoms:["wheezing","shortness of breath","chest pain","cough","fatigue","anxiety"], specialist:"Pulmonologist", description:"Chronic respiratory condition causing airway inflammation and recurrent breathing difficulties.", precautions:["Avoid allergens","Carry rescue inhaler","Use controller medications","Air purifiers","Regular spirometry"], severity:"Chronic", color:"#8b5cf6", icon:"💨" },
  "Arthritis": { symptoms:["joint pain","stiffness","muscle weakness","fatigue","rash","fever","swollen lymph nodes"], specialist:"Rheumatologist", description:"Chronic inflammation of one or more joints causing pain, swelling and reduced range of motion.", precautions:["Low-impact exercises","Physical therapy","Anti-inflammatory diet","Joint protection","Regular rheumatology follow-up"], severity:"Chronic", color:"#8b5cf6", icon:"🦴" },
  "Gastroenteritis": { symptoms:["nausea","vomiting","diarrhea","abdominal pain","fever","fatigue","loss of appetite","body aches"], specialist:"Gastroenterologist", description:"Inflammation of stomach and intestines typically caused by viral or bacterial infection.", precautions:["ORS for rehydration","BRAT diet","Avoid dairy","Wash hands thoroughly","Seek care if >24hrs"], severity:"Low", color:"#22c55e", icon:"🫃" },
  "Kidney Disease": { symptoms:["frequent urination","ankle swelling","fatigue","blood in urine","back pain","nausea","loss of appetite","confusion"], specialist:"Nephrologist", description:"Progressive loss of kidney function leading to toxin accumulation and systemic complications.", precautions:["Control BP and diabetes","Low-sodium diet","Adequate hydration","Avoid NSAIDs","Regular creatinine tests"], severity:"High", color:"#ef4444", icon:"🫘" },
  "Alzheimer's Disease": { symptoms:["memory loss","confusion","anxiety","depression","insomnia","fatigue","tremors"], specialist:"Neurologist", description:"A progressive neurodegenerative disorder destroying memory and cognitive function over time.", precautions:["Mental exercises","Social engagement","Healthy diet","Structured routine","Medication management"], severity:"Chronic", color:"#8b5cf6", icon:"🧩" },
  "Psoriasis": { symptoms:["rash","itching","dry skin","skin peeling","joint pain","fatigue","anxiety"], specialist:"Dermatologist", description:"A chronic autoimmune skin condition causing rapid skin cell buildup forming scales and red patches.", precautions:["Moisturize daily","Avoid skin trauma","Limit alcohol","Manage stress","Use prescribed topicals"], severity:"Chronic", color:"#8b5cf6", icon:"🩹" },
  "Urinary Tract Infection": { symptoms:["painful urination","frequent urination","blood in urine","back pain","fever","fatigue","nausea"], specialist:"Urologist", description:"Bacterial infection affecting any part of the urinary system — kidneys, bladder, or urethra.", precautions:["Drink plenty of water","Urinate after intercourse","Avoid holding urine","Wipe front to back","Complete antibiotics"], severity:"Moderate", color:"#f59e0b", icon:"💧" },
  "Thyroid Disorder": { symptoms:["fatigue","weight loss","cold hands","hot flashes","heart palpitations","anxiety","hair loss","dry skin","depression"], specialist:"Endocrinologist", description:"Dysfunction of the thyroid gland causing imbalance in thyroid hormones affecting metabolism.", precautions:["Regular TSH tests","Take medication consistently","Avoid iodine excess","Manage stress","Annual ultrasound"], severity:"Chronic", color:"#8b5cf6", icon:"🦋" },
  "Conjunctivitis": { symptoms:["eye redness","discharge","itching","blurred vision","headache","fever"], specialist:"Ophthalmologist", description:"Inflammation of the conjunctiva (eye lining) caused by infection, allergy, or irritants.", precautions:["Do not rub eyes","Use prescribed eye drops","Change pillowcases daily","Avoid sharing towels","Wash hands frequently"], severity:"Low", color:"#22c55e", icon:"👁️" },
};

const DOCTORS = {
  "General Physician": [
    { id:"d1", name:"Dr. Suresh Kumar", hospital:"Apollo Hospitals", city:"Hyderabad", rating:4.9, exp:"18 yrs", fee:800, available:["Mon","Wed","Fri"], avatar:"SK", color:"#3b82f6" },
    { id:"d2", name:"Dr. Priya Sharma", hospital:"Fortis Healthcare", city:"Mumbai", rating:4.8, exp:"12 yrs", fee:700, available:["Tue","Thu","Sat"], avatar:"PS", color:"#8b5cf6" },
    { id:"d3", name:"Dr. Ramesh Nair", hospital:"AIIMS", city:"New Delhi", rating:4.9, exp:"22 yrs", fee:1200, available:["Mon","Tue","Thu"], avatar:"RN", color:"#06b6d4" },
  ],
  "Pulmonologist": [
    { id:"d4", name:"Dr. Randeep Guleria", hospital:"AIIMS New Delhi", city:"New Delhi", rating:4.9, exp:"30 yrs", fee:2000, available:["Mon","Wed","Fri"], avatar:"RG", color:"#ef4444" },
    { id:"d5", name:"Dr. Vibha Talwalkar", hospital:"Kokilaben Hospital", city:"Mumbai", rating:4.8, exp:"20 yrs", fee:1800, available:["Tue","Thu","Sat"], avatar:"VT", color:"#f59e0b" },
    { id:"d6", name:"Dr. D.J. Christopher", hospital:"CMC Vellore", city:"Vellore", rating:4.9, exp:"25 yrs", fee:1500, available:["Mon","Tue","Fri"], avatar:"DC", color:"#22c55e" },
  ],
  "Infectious Disease Specialist": [
    { id:"d7", name:"Dr. George Chandy", hospital:"CMC Vellore", city:"Vellore", rating:4.9, exp:"28 yrs", fee:1600, available:["Mon","Wed","Sat"], avatar:"GC", color:"#ef4444" },
    { id:"d8", name:"Dr. Sheela Chakravarthy", hospital:"Manipal Hospital", city:"Bangalore", rating:4.7, exp:"15 yrs", fee:1200, available:["Tue","Thu","Fri"], avatar:"SC", color:"#8b5cf6" },
    { id:"d9", name:"Dr. Om Shrivastav", hospital:"Lokmanya Tilak Hospital", city:"Mumbai", rating:4.8, exp:"20 yrs", fee:1400, available:["Mon","Wed","Thu"], avatar:"OS", color:"#3b82f6" },
  ],
  "Endocrinologist": [
    { id:"d10", name:"Dr. Mohan Viswanathan", hospital:"MDRF Chennai", city:"Chennai", rating:4.9, exp:"35 yrs", fee:2500, available:["Mon","Wed","Fri"], avatar:"MV", color:"#8b5cf6" },
    { id:"d11", name:"Dr. Ambrish Mithal", hospital:"Max Hospital", city:"New Delhi", rating:4.8, exp:"30 yrs", fee:2200, available:["Tue","Thu","Sat"], avatar:"AM", color:"#3b82f6" },
    { id:"d12", name:"Dr. Shehla Shaikh", hospital:"Saifee Hospital", city:"Mumbai", rating:4.7, exp:"18 yrs", fee:1800, available:["Mon","Tue","Fri"], avatar:"SS", color:"#06b6d4" },
  ],
  "Cardiologist": [
    { id:"d13", name:"Dr. Naresh Trehan", hospital:"Medanta", city:"Gurugram", rating:4.9, exp:"40 yrs", fee:3000, available:["Mon","Wed","Fri"], avatar:"NT", color:"#ef4444" },
    { id:"d14", name:"Dr. C.N. Manjunath", hospital:"Jayadeva Institute", city:"Bangalore", rating:4.9, exp:"32 yrs", fee:2500, available:["Tue","Thu","Sat"], avatar:"CM", color:"#f59e0b" },
    { id:"d15", name:"Dr. Ashok Seth", hospital:"Fortis Escorts", city:"New Delhi", rating:4.8, exp:"35 yrs", fee:2800, available:["Mon","Tue","Thu"], avatar:"AS", color:"#22c55e" },
  ],
  "Gastroenterologist": [
    { id:"d16", name:"Dr. Nageshwar Reddy", hospital:"AIG Hospitals", city:"Hyderabad", rating:4.9, exp:"38 yrs", fee:2500, available:["Mon","Wed","Fri"], avatar:"NR", color:"#3b82f6" },
    { id:"d17", name:"Dr. Yogesh Chawla", hospital:"PGIMER", city:"Chandigarh", rating:4.9, exp:"30 yrs", fee:2000, available:["Tue","Thu","Sat"], avatar:"YC", color:"#8b5cf6" },
    { id:"d18", name:"Dr. Vishal Garg", hospital:"Apollo Hospitals", city:"Bangalore", rating:4.7, exp:"16 yrs", fee:1600, available:["Mon","Tue","Fri"], avatar:"VG", color:"#ef4444" },
  ],
  "Neurologist": [
    { id:"d19", name:"Dr. Sudhir Kumar", hospital:"Apollo Hospitals", city:"Hyderabad", rating:4.8, exp:"22 yrs", fee:2000, available:["Mon","Wed","Fri"], avatar:"SK2", color:"#8b5cf6" },
    { id:"d20", name:"Dr. Kameshwar Prasad", hospital:"AIIMS", city:"New Delhi", rating:4.9, exp:"28 yrs", fee:2200, available:["Tue","Thu","Sat"], avatar:"KP", color:"#3b82f6" },
    { id:"d21", name:"Dr. B.S. Singhal", hospital:"Jaslok Hospital", city:"Mumbai", rating:4.9, exp:"36 yrs", fee:3000, available:["Mon","Tue","Thu"], avatar:"BS", color:"#ef4444" },
  ],
  "Hematologist": [
    { id:"d22", name:"Dr. Hasmukh Jain", hospital:"Tata Memorial", city:"Mumbai", rating:4.9, exp:"30 yrs", fee:2500, available:["Mon","Wed","Fri"], avatar:"HJ", color:"#ef4444" },
    { id:"d23", name:"Dr. Tulika Seth", hospital:"AIIMS", city:"New Delhi", rating:4.9, exp:"25 yrs", fee:2200, available:["Tue","Thu","Sat"], avatar:"TS", color:"#8b5cf6" },
    { id:"d24", name:"Dr. Biju George", hospital:"CMC Vellore", city:"Vellore", rating:4.9, exp:"28 yrs", fee:2000, available:["Mon","Tue","Fri"], avatar:"BG", color:"#22c55e" },
  ],
  "Hepatologist": [
    { id:"d25", name:"Dr. S.K. Sarin", hospital:"ILBS", city:"New Delhi", rating:4.9, exp:"35 yrs", fee:2800, available:["Mon","Wed","Fri"], avatar:"SK3", color:"#f59e0b" },
    { id:"d26", name:"Dr. George Mathew", hospital:"Amrita Institute", city:"Kochi", rating:4.7, exp:"22 yrs", fee:2000, available:["Tue","Thu","Sat"], avatar:"GM", color:"#3b82f6" },
    { id:"d27", name:"Dr. Anil Arora", hospital:"Sir Ganga Ram", city:"New Delhi", rating:4.8, exp:"26 yrs", fee:2200, available:["Mon","Tue","Thu"], avatar:"AA", color:"#06b6d4" },
  ],
  "Rheumatologist": [
    { id:"d28", name:"Dr. Uma Kumar", hospital:"AIIMS", city:"New Delhi", rating:4.9, exp:"28 yrs", fee:2200, available:["Mon","Wed","Fri"], avatar:"UK", color:"#8b5cf6" },
    { id:"d29", name:"Dr. Nilesh Shah", hospital:"Hinduja Hospital", city:"Mumbai", rating:4.7, exp:"18 yrs", fee:1800, available:["Tue","Thu","Sat"], avatar:"NS", color:"#3b82f6" },
    { id:"d30", name:"Dr. Rohini Handa", hospital:"Apollo Hospitals", city:"New Delhi", rating:4.8, exp:"22 yrs", fee:2000, available:["Mon","Tue","Fri"], avatar:"RH", color:"#ef4444" },
  ],
  "Nephrologist": [
    { id:"d31", name:"Dr. Georgi Abraham", hospital:"Manipal Hospital", city:"Bangalore", rating:4.8, exp:"28 yrs", fee:2200, available:["Mon","Wed","Fri"], avatar:"GA", color:"#06b6d4" },
    { id:"d32", name:"Dr. Sanjay Agarwal", hospital:"Sir Ganga Ram", city:"New Delhi", rating:4.7, exp:"24 yrs", fee:2000, available:["Tue","Thu","Sat"], avatar:"SA", color:"#8b5cf6" },
    { id:"d33", name:"Dr. Vijay Kher", hospital:"Medanta", city:"Gurugram", rating:4.9, exp:"32 yrs", fee:2500, available:["Mon","Tue","Thu"], avatar:"VK", color:"#3b82f6" },
  ],
  "Dermatologist": [
    { id:"d34", name:"Dr. Shyam Verma", hospital:"Nirvan Skin Clinic", city:"Vadodara", rating:4.8, exp:"20 yrs", fee:1500, available:["Mon","Wed","Fri"], avatar:"SV", color:"#f59e0b" },
    { id:"d35", name:"Dr. Deepika Lunawat", hospital:"Apollo Hospitals", city:"Mumbai", rating:4.7, exp:"15 yrs", fee:1800, available:["Tue","Thu","Sat"], avatar:"DL", color:"#ec4899" },
    { id:"d36", name:"Dr. Rashmi Shetty", hospital:"Ra Skin & Aesthetics", city:"Mumbai", rating:4.9, exp:"18 yrs", fee:2200, available:["Mon","Tue","Fri"], avatar:"RS", color:"#8b5cf6" },
  ],
  "Urologist": [
    { id:"d37", name:"Dr. Anant Kumar", hospital:"Max Hospital", city:"New Delhi", rating:4.9, exp:"30 yrs", fee:2500, available:["Mon","Wed","Fri"], avatar:"AK", color:"#3b82f6" },
    { id:"d38", name:"Dr. Mahesh Desai", hospital:"Muljibhai Patel Urological", city:"Nadiad", rating:4.9, exp:"35 yrs", fee:2200, available:["Tue","Thu","Sat"], avatar:"MD", color:"#06b6d4" },
    { id:"d39", name:"Dr. Rajiv Sood", hospital:"PGI", city:"Chandigarh", rating:4.7, exp:"22 yrs", fee:1800, available:["Mon","Tue","Thu"], avatar:"RS2", color:"#22c55e" },
  ],
  "Ophthalmologist": [
    { id:"d40", name:"Dr. Lalit Verma", hospital:"Shroff Eye Centre", city:"New Delhi", rating:4.8, exp:"20 yrs", fee:1500, available:["Mon","Wed","Fri"], avatar:"LV", color:"#3b82f6" },
    { id:"d41", name:"Dr. Cyres Mehta", hospital:"Mehta International Eye", city:"Chennai", rating:4.9, exp:"28 yrs", fee:2000, available:["Tue","Thu","Sat"], avatar:"CM2", color:"#06b6d4" },
    { id:"d42", name:"Dr. Soosan Jacob", hospital:"Dr. Agarwals Eye Hospital", city:"Chennai", rating:4.9, exp:"25 yrs", fee:1800, available:["Mon","Tue","Fri"], avatar:"SJ", color:"#8b5cf6" },
  ],
};

const TIME_SLOTS = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM"];

/* ─── ML engine ─────────────────────────────────────────────────────────── */
function predictDiseases(symptoms) {
  if (!symptoms.length) return [];
  const scores = {};
  for (const [name, d] of Object.entries(DISEASE_DB)) {
    const matches = symptoms.filter(s => d.symptoms.includes(s)).length;
    if (matches > 0) {
      const p = matches / symptoms.length, r = matches / d.symptoms.length;
      scores[name] = { score: Math.min((2*p*r)/(p+r||1)*1.15, 0.97), matches, data: d };
    }
  }
  return Object.entries(scores).sort((a,b)=>b[1].score-a[1].score).slice(0,4)
    .map(([name,{score,matches,data}])=>({name,score,matches,...data}));
}

const SEV = { Low:{ bg:"rgba(34,197,94,0.12)",text:"#4ade80",border:"rgba(34,197,94,0.25)" }, Moderate:{ bg:"rgba(245,158,11,0.12)",text:"#fbbf24",border:"rgba(245,158,11,0.25)" }, High:{ bg:"rgba(239,68,68,0.12)",text:"#f87171",border:"rgba(239,68,68,0.25)" }, Chronic:{ bg:"rgba(139,92,246,0.12)",text:"#a78bfa",border:"rgba(139,92,246,0.25)" } };
const pct = s => Math.round(s*100);

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENTS
═══════════════════════════════════════════════════════════════════════════ */

/* ── AppointmentModal ─────────────────────────────────────────────────── */
function AppointmentModal({ doctor, onClose, onConfirm }) {
  const [step, setStep] = useState(1); // 1=details 2=confirm 3=success
  const [form, setForm] = useState({ name:"", age:"", phone:"", email:"", date:"", time:"", type:"In-Person", reason:"" });
  const [errors, setErrors] = useState({});

  const today = new Date(); today.setDate(today.getDate()+1);
  const minDate = today.toISOString().split("T")[0];

  // get next 14 days matching doctor availability
  const availDates = [];
  const dayMap = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  for (let i=1; i<=30 && availDates.length<14; i++) {
    const d = new Date(); d.setDate(d.getDate()+i);
    if (doctor.available.includes(dayMap[d.getDay()])) availDates.push(d.toISOString().split("T")[0]);
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name="Name required";
    if (!form.age || form.age<1 || form.age>120) e.age="Valid age required";
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone="Valid 10-digit mobile required";
    if (form.email && !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email="Invalid email";
    if (!form.date) e.date="Select a date";
    if (!form.time) e.time="Select a time";
    setErrors(e);
    return !Object.keys(e).length;
  }

  const inp = (field, value) => setForm(f => ({...f, [field]:value}));

  const labelStyle = { fontSize:12, color:"#64748b", fontWeight:600, letterSpacing:"0.06em", textTransform:"uppercase", display:"block", marginBottom:6 };
  const inputStyle = (err) => ({ width:"100%", background: err?"rgba(239,68,68,0.05)":"#0a1628", border:`1px solid ${err?"rgba(239,68,68,0.4)":"#1e3a5f"}`, borderRadius:10, padding:"11px 14px", color:"#e2e8f0", fontSize:14, outline:"none", transition:"border-color 0.2s" });

  return (
    <div style={{ position:"fixed", inset:0, zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.85)", backdropFilter:"blur(8px)" }} onClick={onClose} />
      <div style={{ position:"relative", background:"#060d1a", border:"1px solid #1e3a5f", borderRadius:20, width:"100%", maxWidth:540, maxHeight:"90vh", overflow:"auto", boxShadow:"0 40px 80px rgba(0,0,0,0.8)" }}>
        
        {/* Modal Header */}
        <div style={{ padding:"24px 28px 20px", borderBottom:"1px solid #0f2040", display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:48, height:48, borderRadius:12, background:`linear-gradient(135deg,${doctor.color}33,${doctor.color}22)`, border:`1px solid ${doctor.color}44`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:doctor.color, flexShrink:0 }}>{doctor.avatar}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:16, fontWeight:700, color:"#f1f5f9" }}>{doctor.name}</div>
            <div style={{ fontSize:13, color:"#475569" }}>{doctor.hospital} · {doctor.city}</div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"1px solid #1e3a5f", color:"#475569", width:32, height:32, borderRadius:8, cursor:"pointer", fontSize:16 }}>✕</button>
        </div>

        {/* Step indicators */}
        <div style={{ padding:"16px 28px", borderBottom:"1px solid #0f2040", display:"flex", gap:8, alignItems:"center" }}>
          {[["1","Patient Info"],["2","Review"],["3","Done"]].map(([n,l],i)=>(
            <div key={n} style={{ display:"flex", alignItems:"center", gap:8, flex: i<2 ? 1 : "initial" }}>
              <div style={{ width:28, height:28, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, background: step>i+1?"#22c55e":step===i+1?"#3b82f6":"#0f2040", color: step>=i+1?"#fff":"#374151", border: step===i+1?"2px solid #60a5fa":"none", transition:"all 0.3s" }}>{step>i+1?"✓":n}</div>
              <span style={{ fontSize:12, color: step>=i+1?"#94a3b8":"#374151", fontWeight:500 }}>{l}</span>
              {i<2 && <div style={{ flex:1, height:1, background: step>i+1?"#22c55e33":"#0f2040", minWidth:20 }} />}
            </div>
          ))}
        </div>

        <div style={{ padding:"24px 28px" }}>

          {/* STEP 1 */}
          {step===1 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div style={{ gridColumn:"1/-1" }}>
                  <label style={labelStyle}>Full Name *</label>
                  <input value={form.name} onChange={e=>inp("name",e.target.value)} placeholder="Your full name" style={inputStyle(errors.name)} />
                  {errors.name && <span style={{ fontSize:11, color:"#f87171", marginTop:4, display:"block" }}>{errors.name}</span>}
                </div>
                <div>
                  <label style={labelStyle}>Age *</label>
                  <input type="number" value={form.age} onChange={e=>inp("age",e.target.value)} placeholder="Age" style={inputStyle(errors.age)} min="1" max="120" />
                  {errors.age && <span style={{ fontSize:11, color:"#f87171", marginTop:4, display:"block" }}>{errors.age}</span>}
                </div>
                <div>
                  <label style={labelStyle}>Mobile *</label>
                  <input value={form.phone} onChange={e=>inp("phone",e.target.value)} placeholder="10-digit mobile" style={inputStyle(errors.phone)} maxLength={10} />
                  {errors.phone && <span style={{ fontSize:11, color:"#f87171", marginTop:4, display:"block" }}>{errors.phone}</span>}
                </div>
                <div style={{ gridColumn:"1/-1" }}>
                  <label style={labelStyle}>Email (optional)</label>
                  <input value={form.email} onChange={e=>inp("email",e.target.value)} placeholder="email@example.com" style={inputStyle(errors.email)} />
                  {errors.email && <span style={{ fontSize:11, color:"#f87171", marginTop:4, display:"block" }}>{errors.email}</span>}
                </div>
              </div>

              <div>
                <label style={labelStyle}>Consultation Type *</label>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                  {["In-Person","Video Call"].map(t=>(
                    <button key={t} onClick={()=>inp("type",t)} style={{ padding:"12px 16px", borderRadius:10, border:`1px solid ${form.type===t?"#3b82f6":"#1e3a5f"}`, background: form.type===t?"rgba(59,130,246,0.15)":"#0a1628", color: form.type===t?"#60a5fa":"#64748b", cursor:"pointer", fontSize:14, fontWeight:500, transition:"all 0.2s" }}>
                      {t==="In-Person"?"🏥 In-Person":"📱 Video Call"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={labelStyle}>Available Dates *</label>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {availDates.slice(0,8).map(d=>{
                    const dt = new Date(d); const label = dt.toLocaleDateString("en-IN",{day:"numeric",month:"short",weekday:"short"});
                    return <button key={d} onClick={()=>inp("date",d)} style={{ padding:"8px 12px", borderRadius:8, border:`1px solid ${form.date===d?"#3b82f6":"#1e3a5f"}`, background: form.date===d?"rgba(59,130,246,0.15)":"#0a1628", color: form.date===d?"#60a5fa":"#64748b", cursor:"pointer", fontSize:12, fontWeight:500, transition:"all 0.2s" }}>{label}</button>;
                  })}
                </div>
                {errors.date && <span style={{ fontSize:11, color:"#f87171", marginTop:4, display:"block" }}>{errors.date}</span>}
              </div>

              <div>
                <label style={labelStyle}>Time Slot *</label>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {TIME_SLOTS.map(t=>(
                    <button key={t} onClick={()=>inp("time",t)} style={{ padding:"7px 12px", borderRadius:8, border:`1px solid ${form.time===t?"#3b82f6":"#1e3a5f"}`, background: form.time===t?"rgba(59,130,246,0.15)":"#0a1628", color: form.time===t?"#60a5fa":"#64748b", cursor:"pointer", fontSize:12, fontWeight:500, transition:"all 0.2s" }}>{t}</button>
                  ))}
                </div>
                {errors.time && <span style={{ fontSize:11, color:"#f87171", marginTop:4, display:"block" }}>{errors.time}</span>}
              </div>

              <div>
                <label style={labelStyle}>Reason for Visit (optional)</label>
                <textarea value={form.reason} onChange={e=>inp("reason",e.target.value)} rows={3} placeholder="Briefly describe your symptoms or reason for consultation…" style={{ ...inputStyle(false), resize:"none", fontFamily:"inherit" }} />
              </div>

              <button onClick={()=>{ if(validate()) setStep(2); }} style={{ width:"100%", background:"linear-gradient(135deg,#3b82f6,#6366f1)", border:"none", borderRadius:12, padding:"14px", color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer", letterSpacing:"0.02em", boxShadow:"0 8px 24px rgba(59,130,246,0.3)" }}>
                Review Appointment →
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step===2 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ background:"#0a1628", border:"1px solid #1e3a5f", borderRadius:14, padding:20 }}>
                <div style={{ fontSize:13, color:"#3b82f6", fontWeight:600, marginBottom:14, textTransform:"uppercase", letterSpacing:"0.08em" }}>Appointment Summary</div>
                {[["Patient",form.name],["Age",`${form.age} years`],["Mobile",form.phone],form.email&&["Email",form.email],["Doctor",doctor.name],["Hospital",`${doctor.hospital}, ${doctor.city}`],["Type",form.type],["Date",new Date(form.date).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})],["Time",form.time],["Consultation Fee",`₹${doctor.fee}`],form.reason&&["Reason",form.reason]].filter(Boolean).map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #0f2040" }}>
                    <span style={{ fontSize:13, color:"#475569" }}>{k}</span>
                    <span style={{ fontSize:13, color:"#e2e8f0", fontWeight:500, textAlign:"right", maxWidth:"60%" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ background:"rgba(59,130,246,0.06)", border:"1px solid rgba(59,130,246,0.2)", borderRadius:12, padding:14, fontSize:13, color:"#60a5fa" }}>
                💳 Payment of <strong>₹{doctor.fee}</strong> will be collected at the clinic / before video consultation.
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <button onClick={()=>setStep(1)} style={{ background:"#0a1628", border:"1px solid #1e3a5f", borderRadius:12, padding:"13px", color:"#94a3b8", fontSize:14, fontWeight:600, cursor:"pointer" }}>← Edit Details</button>
                <button onClick={()=>{ setStep(3); onConfirm&&onConfirm({...form,doctor}); }} style={{ background:"linear-gradient(135deg,#22c55e,#16a34a)", border:"none", borderRadius:12, padding:"13px", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:"0 8px 24px rgba(34,197,94,0.3)" }}>Confirm Booking ✓</button>
              </div>
            </div>
          )}

          {/* STEP 3 – Success */}
          {step===3 && (
            <div style={{ textAlign:"center", padding:"20px 0" }}>
              <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(34,197,94,0.12)", border:"2px solid rgba(34,197,94,0.4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, margin:"0 auto 20px" }}>✓</div>
              <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:26, color:"#f1f5f9", marginBottom:8 }}>Appointment Booked!</div>
              <div style={{ fontSize:14, color:"#64748b", marginBottom:24, lineHeight:1.6 }}>Your appointment with <strong style={{ color:"#93c5fd" }}>{doctor.name}</strong> on <strong style={{ color:"#93c5fd" }}>{new Date(form.date).toLocaleDateString("en-IN",{day:"numeric",month:"long"})}</strong> at <strong style={{ color:"#93c5fd" }}>{form.time}</strong> has been confirmed.</div>
              <div style={{ background:"#0a1628", border:"1px solid #1e3a5f", borderRadius:12, padding:16, marginBottom:24, textAlign:"left" }}>
                <div style={{ fontSize:12, color:"#3b82f6", marginBottom:10, textTransform:"uppercase", letterSpacing:"0.08em", fontWeight:600 }}>Booking Reference</div>
                <div style={{ fontSize:18, fontFamily:"monospace", color:"#22c55e", letterSpacing:"0.1em" }}>MED-{Date.now().toString().slice(-8).toUpperCase()}</div>
              </div>
              <div style={{ fontSize:13, color:"#475569", marginBottom:20, lineHeight:1.6 }}>📩 A confirmation SMS will be sent to <strong style={{ color:"#94a3b8" }}>+91 {form.phone}</strong>. Please arrive 15 minutes early for in-person consultations.</div>
              <button onClick={onClose} style={{ background:"linear-gradient(135deg,#3b82f6,#6366f1)", border:"none", borderRadius:12, padding:"12px 32px", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer" }}>Back to Results</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [tab, setTab] = useState("home"); // home | predict | doctors | about
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [showDrop, setShowDrop] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const [activeDisease, setActiveDisease] = useState(0);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReport, setAiReport] = useState("");
  const [phase, setPhase] = useState("input");
  const [bookDoctor, setBookDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ role:"assistant", text:"Hello! I'm your MediPredict AI assistant. Describe your symptoms or ask me anything about a health condition, and I'll help guide you." }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const inputRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) { setFiltered([]); setShowDrop(false); return; }
    const r = ALL_SYMPTOMS.filter(s => s.includes(query.toLowerCase()) && !selected.includes(s));
    setFiltered(r); setShowDrop(r.length > 0);
  }, [query, selected]);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior:"smooth" }); }, [chatMessages]);

  function addSymptom(s) { setSelected(p=>[...p,s]); setQuery(""); setShowDrop(false); inputRef.current?.focus(); }
  function removeSymptom(s) { setSelected(p=>p.filter(x=>x!==s)); }

  function analyze() {
    const r = predictDiseases(selected);
    setPredictions(r); setActiveDisease(0); setPhase("results"); setAiReport("");
    if (r.length) fetchAI(r[0], selected);
  }

  function reset() { setPhase("input"); setSelected([]); setPredictions([]); setActiveDisease(0); setAiReport(""); setQuery(""); }

  async function fetchAI(disease, symptoms) {
    setAiLoading(true); setAiReport("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:`You are a clinical AI assistant. Patient symptoms: ${symptoms.join(", ")}. Top predicted disease: "${disease.name}". Give a 3-4 sentence professional clinical summary covering: (1) why symptoms align with this condition, (2) key diagnostic tests needed, (3) urgency level, (4) lifestyle advice. Under 150 words. Professional, empathetic tone.`}]})});
      const d = await res.json();
      setAiReport(d.content?.[0]?.text || "Unable to generate report.");
    } catch { setAiReport("AI analysis temporarily unavailable. Please consult a doctor directly."); }
    setAiLoading(false);
  }

  async function sendChat() {
    if (!chatInput.trim() || chatLoading) return;
    const msg = chatInput.trim(); setChatInput("");
    setChatMessages(p=>[...p,{role:"user",text:msg}]);
    setChatLoading(true);
    try {
      const history = chatMessages.slice(-10).map(m=>({role:m.role==="assistant"?"assistant":"user",content:m.text}));
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,system:"You are MediPredict AI, a professional medical assistant for an Indian healthcare platform. Answer health questions concisely, recommend specialist types, give first-aid or lifestyle advice. Always recommend consulting a real doctor for diagnosis. Keep responses under 120 words.",messages:[...history,{role:"user",content:msg}]})});
      const d = await res.json();
      setChatMessages(p=>[...p,{role:"assistant",text:d.content?.[0]?.text||"Sorry, I couldn't process that."}]);
    } catch { setChatMessages(p=>[...p,{role:"assistant",text:"Sorry, I'm having trouble connecting. Please try again."}]); }
    setChatLoading(false);
  }

  const curDisease = predictions[activeDisease];
  const curDoctors = curDisease ? (DOCTORS[curDisease.specialist] || []) : [];

  /* ── NAV ──────────────────────────────────────────────────────────────── */
  const navItems = [["home","🏠","Home"],["predict","🔬","Symptom Check"],["doctors","👨‍⚕️","Doctors"],["about","ℹ️","About"]];

  return (
    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", background:"#030b18", minHeight:"100vh", color:"#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#060d1a}::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:4px}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .fade-up{animation:fadeUp 0.5s ease forwards}
        .fade-up-d1{animation:fadeUp 0.5s 0.1s ease both}
        .fade-up-d2{animation:fadeUp 0.5s 0.2s ease both}
        .fade-up-d3{animation:fadeUp 0.5s 0.3s ease both}
        .card-hover{transition:transform 0.2s,box-shadow 0.2s}.card-hover:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,0,0,0.5)!important}
        .nav-btn:hover{background:rgba(59,130,246,0.1)!important}
        .prog-bar{transition:width 1.2s cubic-bezier(0.34,1.56,0.64,1)}
        .dot{animation:pulse 1.5s ease-in-out infinite}
        input:focus,textarea:focus{border-color:#3b82f6!important;box-shadow:0 0 0 3px rgba(59,130,246,0.1)}
        .chat-bubble-user{background:linear-gradient(135deg,#3b82f6,#6366f1);color:#fff;border-radius:16px 16px 4px 16px;padding:10px 14px;max-width:78%;font-size:14px;line-height:1.5;margin-left:auto}
        .chat-bubble-bot{background:#0a1628;border:1px solid #1e3a5f;color:#cbd5e1;border-radius:16px 16px 16px 4px;padding:10px 14px;max-width:85%;font-size:14px;line-height:1.6}
      `}</style>

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <nav style={{ position:"sticky",top:0,zIndex:200,background:"rgba(3,11,24,0.97)",backdropFilter:"blur(16px)",borderBottom:"1px solid #0f2040" }}>
        <div style={{ maxWidth:1200,margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",height:64 }}>
          <div style={{ display:"flex",alignItems:"center",gap:12,cursor:"pointer" }} onClick={()=>{setTab("home");reset();}}>
            <div style={{ width:38,height:38,borderRadius:10,background:"linear-gradient(135deg,#3b82f6,#6366f1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,boxShadow:"0 4px 16px rgba(59,130,246,0.4)" }}>⚕</div>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif",fontSize:17,color:"#f8fafc",letterSpacing:"-0.02em" }}>MediPredict</div>
              <div style={{ fontSize:9,color:"#3b82f6",letterSpacing:"0.14em",textTransform:"uppercase",fontWeight:600 }}>AI Health Platform</div>
            </div>
          </div>
          <div style={{ display:"flex",gap:4 }}>
            {navItems.map(([id,icon,label])=>(
              <button key={id} className="nav-btn" onClick={()=>{setTab(id);if(id!=="predict")reset();}} style={{ background:tab===id?"rgba(59,130,246,0.15)":"none",border:tab===id?"1px solid rgba(59,130,246,0.3)":"1px solid transparent",color:tab===id?"#60a5fa":"#64748b",borderRadius:10,padding:"7px 14px",fontSize:13,fontWeight:500,cursor:"pointer",transition:"all 0.2s",display:"flex",alignItems:"center",gap:6 }}>
                <span>{icon}</span><span style={{ display:"none" }}>{label}</span>
                <span style={{ display:"block" }}>{label}</span>
              </button>
            ))}
          </div>
          <div style={{ display:"flex",gap:10 }}>
            {appointments.length>0 && <div style={{ background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.25)",borderRadius:20,padding:"6px 12px",fontSize:12,color:"#4ade80",cursor:"pointer",fontWeight:600 }} onClick={()=>setTab("about")}>✓ {appointments.length} Booked</div>}
            <button onClick={()=>setChatOpen(p=>!p)} style={{ background:chatOpen?"linear-gradient(135deg,#3b82f6,#6366f1)":"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.3)",borderRadius:10,padding:"7px 16px",color:chatOpen?"#fff":"#60a5fa",fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:6 }}>
              💬 AI Chat
            </button>
          </div>
        </div>
      </nav>

      {/* ── CHAT SIDEBAR ───────────────────────────────────────────────── */}
      {chatOpen && (
        <div style={{ position:"fixed",right:0,top:64,bottom:0,width:340,background:"#060d1a",borderLeft:"1px solid #0f2040",zIndex:150,display:"flex",flexDirection:"column" }}>
          <div style={{ padding:"16px 20px",borderBottom:"1px solid #0f2040",display:"flex",alignItems:"center",gap:10 }}>
            <div style={{ width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14 }}>✦</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14,fontWeight:700,color:"#f1f5f9" }}>AI Medical Assistant</div>
              <div style={{ fontSize:11,color:"#22c55e" }}>● Online · Always available</div>
            </div>
            <button onClick={()=>setChatOpen(false)} style={{ background:"none",border:"1px solid #1e3a5f",color:"#475569",width:28,height:28,borderRadius:6,cursor:"pointer",fontSize:12 }}>✕</button>
          </div>
          <div style={{ flex:1,overflow:"auto",padding:"16px 14px",display:"flex",flexDirection:"column",gap:12 }}>
            {chatMessages.map((m,i)=>(
              <div key={i} style={{ display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
                {m.role==="assistant" && <div style={{ width:28,height:28,borderRadius:6,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,marginRight:8,flexShrink:0,marginTop:2 }}>✦</div>}
                <div className={m.role==="user"?"chat-bubble-user":"chat-bubble-bot"}>{m.text}</div>
              </div>
            ))}
            {chatLoading && <div style={{ display:"flex",alignItems:"center",gap:6 }}><div style={{ width:28,height:28,borderRadius:6,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0 }}>✦</div><div style={{ background:"#0a1628",border:"1px solid #1e3a5f",borderRadius:16,padding:"10px 14px",display:"flex",gap:5 }}>{[0,1,2].map(i=><span key={i} className="dot" style={{ width:7,height:7,borderRadius:"50%",background:"#6366f1",display:"block",animationDelay:`${i*0.2}s` }} />)}</div></div>}
            <div ref={chatEndRef} />
          </div>
          <div style={{ padding:"12px 14px",borderTop:"1px solid #0f2040",display:"flex",gap:8 }}>
            <input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendChat()} placeholder="Ask about symptoms, diseases…" style={{ flex:1,background:"#0a1628",border:"1px solid #1e3a5f",borderRadius:10,padding:"10px 14px",color:"#e2e8f0",fontSize:13,outline:"none" }} />
            <button onClick={sendChat} disabled={chatLoading} style={{ background:"linear-gradient(135deg,#3b82f6,#6366f1)",border:"none",borderRadius:10,width:40,height:40,color:"#fff",cursor:chatLoading?"not-allowed":"pointer",fontSize:16 }}>→</button>
          </div>
        </div>
      )}

      <div style={{ maxWidth:1200,margin:"0 auto",padding:"32px 24px",paddingRight:chatOpen?360:24,transition:"padding-right 0.3s" }}>

        {/* ══ HOME PAGE ══════════════════════════════════════════════════ */}
        {tab==="home" && (
          <div>
            {/* Hero */}
            <div className="fade-up" style={{ textAlign:"center",padding:"60px 20px 80px",position:"relative" }}>
              <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 50%,rgba(59,130,246,0.07) 0%,transparent 70%)",pointerEvents:"none" }} />
              <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:20,padding:"8px 18px",marginBottom:28 }}>
                <span style={{ width:8,height:8,borderRadius:"50%",background:"#22c55e",display:"inline-block",animation:"pulse 2s infinite" }} />
                <span style={{ fontSize:13,color:"#60a5fa",fontWeight:600 }}>AI-Powered · India's Premier Health Platform</span>
              </div>
              <h1 className="fade-up-d1" style={{ fontFamily:"'Playfair Display',serif",fontSize:"clamp(38px,6vw,72px)",color:"#f8fafc",lineHeight:1.08,letterSpacing:"-0.03em",marginBottom:22 }}>
                Your Health,<br/><em style={{ color:"#3b82f6" }}>Predicted</em> with Precision.
              </h1>
              <p className="fade-up-d2" style={{ fontSize:"clamp(15px,2vw,18px)",color:"#475569",maxWidth:520,margin:"0 auto 36px",lineHeight:1.7 }}>
                Describe your symptoms and let our AI identify possible conditions, recommend specialist doctors, and book appointments instantly.
              </p>
              <div className="fade-up-d3" style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
                <button onClick={()=>setTab("predict")} style={{ background:"linear-gradient(135deg,#3b82f6,#6366f1)",border:"none",borderRadius:12,padding:"15px 36px",color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",boxShadow:"0 8px 32px rgba(59,130,246,0.4)",letterSpacing:"0.02em" }}>
                  🔬 Check Symptoms Now
                </button>
                <button onClick={()=>setTab("doctors")} style={{ background:"rgba(255,255,255,0.04)",border:"1px solid #1e3a5f",borderRadius:12,padding:"15px 36px",color:"#94a3b8",fontSize:15,fontWeight:600,cursor:"pointer",letterSpacing:"0.02em" }}>
                  👨‍⚕️ Browse Doctors
                </button>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:60 }}>
              {[["20+","Diseases Detected","🦠"],["100+","Expert Doctors","👨‍⚕️"],["50+","Top Hospitals","🏥"],["Free","AI Consultation","🤖"]].map(([v,l,i])=>(
                <div key={l} className="card-hover" style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:16,padding:"24px 20px",textAlign:"center",boxShadow:"0 4px 16px rgba(0,0,0,0.3)" }}>
                  <div style={{ fontSize:28,marginBottom:8 }}>{i}</div>
                  <div style={{ fontFamily:"'Playfair Display',serif",fontSize:30,color:"#3b82f6",lineHeight:1 }}>{v}</div>
                  <div style={{ fontSize:13,color:"#374151",marginTop:6,fontWeight:500 }}>{l}</div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div style={{ marginBottom:60 }}>
              <div style={{ textAlign:"center",marginBottom:36 }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:32,color:"#f1f5f9",marginBottom:8 }}>How It Works</div>
                <div style={{ color:"#374151",fontSize:15 }}>Three steps to better healthcare decisions</div>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20 }}>
                {[["🩺","Select Symptoms","Choose from 60+ symptoms or type your own. Our system understands natural language descriptions.","step-1"],["🧠","AI Prediction","Our ML engine analyses symptom patterns and identifies likely conditions with confidence scores.","step-2"],["📅","Book Appointment","View recommended specialists and book a confirmed appointment with India's top doctors in seconds.","step-3"]].map(([icon,title,desc,key])=>(
                  <div key={key} className="card-hover" style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:18,padding:"28px 24px",boxShadow:"0 4px 20px rgba(0,0,0,0.3)" }}>
                    <div style={{ width:52,height:52,borderRadius:14,background:"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,marginBottom:18 }}>{icon}</div>
                    <div style={{ fontWeight:700,fontSize:17,color:"#f1f5f9",marginBottom:10 }}>{title}</div>
                    <div style={{ fontSize:14,color:"#475569",lineHeight:1.65 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialty cards */}
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif",fontSize:28,color:"#f1f5f9",marginBottom:20,textAlign:"center" }}>Medical Specialties</div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12 }}>
                {[["❤️","Cardiology","Heart & Vessels"],["🧠","Neurology","Brain & Nerves"],["🫁","Pulmonology","Lungs & Breathing"],["🦷","Gastroenterology","Digestive System"],["🩺","Endocrinology","Hormones & Metabolism"],["🦴","Rheumatology","Joints & Muscles"],["👁️","Ophthalmology","Eyes & Vision"],["🧬","Dermatology","Skin Conditions"]].map(([icon,name,sub])=>(
                  <button key={name} className="card-hover" onClick={()=>setTab("doctors")} style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:14,padding:"18px 14px",cursor:"pointer",textAlign:"center",boxShadow:"0 4px 12px rgba(0,0,0,0.2)",transition:"all 0.2s" }}>
                    <div style={{ fontSize:24,marginBottom:8 }}>{icon}</div>
                    <div style={{ fontSize:13,fontWeight:700,color:"#cbd5e1",marginBottom:3 }}>{name}</div>
                    <div style={{ fontSize:11,color:"#374151" }}>{sub}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ PREDICT PAGE ═══════════════════════════════════════════════ */}
        {tab==="predict" && (
          <div>
            {phase==="input" && (
              <div className="fade-up">
                <div style={{ textAlign:"center",marginBottom:44 }}>
                  <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,4vw,44px)",color:"#f8fafc",marginBottom:12,letterSpacing:"-0.02em" }}>Symptom <em style={{ color:"#3b82f6" }}>Analysis</em></h2>
                  <p style={{ color:"#475569",fontSize:15,maxWidth:440,margin:"0 auto" }}>Select all symptoms you're experiencing. Be as specific as possible for accurate predictions.</p>
                </div>

                <div style={{ maxWidth:640,margin:"0 auto" }}>
                  {/* Search */}
                  <div style={{ background:"#060d1a",border:"1px solid #1e3a5f",borderRadius:16,overflow:"visible",position:"relative",marginBottom:16,boxShadow:"0 0 0 1px rgba(59,130,246,0.1),0 8px 32px rgba(0,0,0,0.3)" }}>
                    <div style={{ display:"flex",flexWrap:"wrap",gap:8,padding:"14px 16px" }}>
                      {selected.map(s=>(
                        <span key={s} style={{ display:"flex",alignItems:"center",gap:6,background:"rgba(59,130,246,0.15)",border:"1px solid rgba(59,130,246,0.3)",color:"#93c5fd",borderRadius:8,padding:"4px 10px",fontSize:13,animation:"fadeUp 0.2s ease" }}>
                          {s}<button onClick={()=>removeSymptom(s)} style={{ background:"none",border:"none",color:"#6b7280",cursor:"pointer",fontSize:15,lineHeight:1,padding:0 }}>×</button>
                        </span>
                      ))}
                      <input ref={inputRef} value={query} onChange={e=>setQuery(e.target.value)} placeholder={selected.length===0?"Search symptoms (e.g. fever, headache, cough)…":"Add more symptoms…"} style={{ flex:1,minWidth:200,background:"none",border:"none",outline:"none",color:"#e2e8f0",fontSize:14 }} />
                    </div>
                    {showDrop && (
                      <div style={{ position:"absolute",top:"calc(100% + 6px)",left:0,right:0,background:"#060d1a",border:"1px solid #1e3a5f",borderRadius:12,overflow:"hidden",zIndex:300,boxShadow:"0 20px 48px rgba(0,0,0,0.7)" }}>
                        {filtered.slice(0,8).map(s=>(
                          <button key={s} onClick={()=>addSymptom(s)} style={{ width:"100%",textAlign:"left",background:"none",border:"none",color:"#cbd5e1",padding:"10px 16px",cursor:"pointer",fontSize:14,transition:"background 0.15s" }} onMouseEnter={e=>e.currentTarget.style.background="#0a1628"} onMouseLeave={e=>e.currentTarget.style.background="none"}>
                            <span style={{ color:"#3b82f6",marginRight:8,fontWeight:700 }}>+</span>{s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick picks */}
                  <div style={{ marginBottom:32 }}>
                    <div style={{ fontSize:11,color:"#374151",marginBottom:10,textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600 }}>Quick add — common symptoms</div>
                    <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
                      {["fever","headache","cough","fatigue","nausea","dizziness","chest pain","body aches","joint pain","rash","shortness of breath","vomiting","back pain","sore throat","anxiety","insomnia"].filter(s=>!selected.includes(s)).map(s=>(
                        <button key={s} onClick={()=>addSymptom(s)} style={{ background:"#060d1a",border:"1px solid #0f2040",color:"#64748b",borderRadius:8,padding:"6px 12px",fontSize:13,cursor:"pointer",transition:"all 0.15s" }} onMouseEnter={e=>{e.currentTarget.style.background="#0a1628";e.currentTarget.style.color="#e2e8f0";e.currentTarget.style.borderColor="#1e3a5f";}} onMouseLeave={e=>{e.currentTarget.style.background="#060d1a";e.currentTarget.style.color="#64748b";e.currentTarget.style.borderColor="#0f2040";}}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button onClick={analyze} disabled={selected.length<2} style={{ width:"100%",background:selected.length>=2?"linear-gradient(135deg,#3b82f6,#6366f1)":"#0a1628",border:`1px solid ${selected.length>=2?"transparent":"#1e3a5f"}`,color:selected.length>=2?"#fff":"#374151",borderRadius:14,padding:"16px",fontSize:16,fontWeight:700,cursor:selected.length>=2?"pointer":"not-allowed",transition:"all 0.2s",letterSpacing:"0.02em",boxShadow:selected.length>=2?"0 8px 32px rgba(59,130,246,0.35)":"none" }}>
                    {selected.length<2?`Select at least ${2-selected.length} more symptom${selected.length===1?"":"s"}`:`Analyse ${selected.length} Symptom${selected.length>1?"s":""} →`}
                  </button>
                  <p style={{ textAlign:"center",marginTop:12,fontSize:12,color:"#1e3a5f" }}>⚠ AI screening tool only · Not a replacement for professional medical diagnosis</p>
                </div>
              </div>
            )}

            {phase==="results" && predictions.length>0 && (
              <div className="fade-up">
                <div style={{ display:"flex",alignItems:"center",gap:16,marginBottom:28 }}>
                  <button onClick={reset} style={{ background:"#060d1a",border:"1px solid #1e3a5f",color:"#64748b",borderRadius:10,padding:"8px 16px",fontSize:13,cursor:"pointer",fontWeight:500 }}>← New Analysis</button>
                  <div>
                    <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:26,color:"#f1f5f9" }}>Prediction Results</h2>
                    <p style={{ fontSize:13,color:"#374151",marginTop:2 }}>Analysed: {selected.slice(0,5).join(", ")}{selected.length>5&&` +${selected.length-5} more`}</p>
                  </div>
                </div>

                <div style={{ display:"grid",gridTemplateColumns:"300px 1fr",gap:20,alignItems:"start" }}>
                  {/* Disease list */}
                  <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                    <div style={{ fontSize:11,color:"#374151",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:600,marginBottom:4 }}>Predicted Conditions</div>
                    {predictions.map((d,i)=>{
                      const sev = SEV[d.severity]||SEV.Moderate; const active = activeDisease===i;
                      return (
                        <button key={d.name} className="card-hover" onClick={()=>{setActiveDisease(i);setAiReport("");fetchAI(d,selected);}} style={{ background:active?"#0a1628":"#060d1a",border:active?"1px solid rgba(59,130,246,0.4)":"1px solid #0f2040",borderRadius:14,padding:"16px",textAlign:"left",cursor:"pointer",boxShadow:active?"0 0 0 1px rgba(59,130,246,0.1),0 8px 32px rgba(0,0,0,0.5)":"none",transition:"all 0.2s" }}>
                          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
                            <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                              <span style={{ fontSize:18 }}>{d.icon}</span>
                              <span style={{ fontWeight:700,fontSize:14,color:active?"#e2e8f0":"#94a3b8" }}>{d.name}</span>
                            </div>
                            <span style={{ fontSize:18,fontWeight:800,color:d.color }}>{pct(d.score)}%</span>
                          </div>
                          <div style={{ height:3,background:"#0a1628",borderRadius:4,marginBottom:8,overflow:"hidden" }}>
                            <div className="prog-bar" style={{ height:"100%",width:`${pct(d.score)}%`,background:`linear-gradient(90deg,${d.color}66,${d.color})`,borderRadius:4 }} />
                          </div>
                          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                            <span style={{ fontSize:11,color:"#374151" }}>{d.matches}/{d.symptoms.length} symptoms</span>
                            <span style={{ fontSize:10,padding:"2px 8px",borderRadius:20,fontWeight:600,background:sev.bg,color:sev.text,border:`1px solid ${sev.border}` }}>{d.severity}</span>
                          </div>
                        </button>
                      );
                    })}
                    <div style={{ background:"rgba(245,158,11,0.06)",border:"1px solid rgba(245,158,11,0.2)",borderRadius:12,padding:14,marginTop:4 }}>
                      <div style={{ fontSize:11,color:"#92400e",lineHeight:1.6 }}>⚠ <strong style={{ color:"#fbbf24" }}>Disclaimer</strong><br/>AI screening only. Consult a qualified physician for proper diagnosis and treatment.</div>
                    </div>
                  </div>

                  {/* Detail panel */}
                  {curDisease && (
                    <div style={{ display:"flex",flexDirection:"column",gap:16 }}>

                      {/* Disease header card */}
                      <div style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:18,padding:24,boxShadow:"0 4px 24px rgba(0,0,0,0.4)" }}>
                        <div style={{ display:"flex",gap:16,marginBottom:18 }}>
                          <div style={{ width:56,height:56,borderRadius:16,background:`${curDisease.color}18`,border:`1px solid ${curDisease.color}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0 }}>{curDisease.icon}</div>
                          <div style={{ flex:1 }}>
                            <h3 style={{ fontFamily:"'Playfair Display',serif",fontSize:22,color:"#f1f5f9",marginBottom:6 }}>{curDisease.name}</h3>
                            <p style={{ fontSize:14,color:"#64748b",lineHeight:1.6 }}>{curDisease.description}</p>
                          </div>
                        </div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                          <div style={{ background:"rgba(59,130,246,0.06)",border:"1px solid rgba(59,130,246,0.15)",borderRadius:12,padding:14 }}>
                            <div style={{ fontSize:11,color:"#3b82f6",letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:600,marginBottom:6 }}>Recommended Specialist</div>
                            <div style={{ fontSize:14,color:"#93c5fd",fontWeight:600 }}>🩺 {curDisease.specialist}</div>
                          </div>
                          <div style={{ background:SEV[curDisease.severity].bg,border:`1px solid ${SEV[curDisease.severity].border}`,borderRadius:12,padding:14 }}>
                            <div style={{ fontSize:11,color:"#64748b",letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:600,marginBottom:6 }}>Severity Level</div>
                            <div style={{ fontSize:14,color:SEV[curDisease.severity].text,fontWeight:600 }}>⚡ {curDisease.severity}</div>
                          </div>
                        </div>
                      </div>

                      {/* AI Report */}
                      <div style={{ background:"#04080f",border:"1px solid rgba(99,102,241,0.2)",borderRadius:16,padding:20 }}>
                        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
                          <div style={{ width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13 }}>✦</div>
                          <span style={{ fontSize:13,fontWeight:700,color:"#a78bfa" }}>AI Clinical Analysis</span>
                          <span style={{ fontSize:11,color:"#374151",marginLeft:"auto" }}>Powered by Claude AI</span>
                        </div>
                        {aiLoading ? (
                          <div style={{ display:"flex",alignItems:"center",gap:8,padding:"6px 0" }}>
                            {[0,1,2].map(i=><span key={i} className="dot" style={{ width:8,height:8,borderRadius:"50%",background:"#6366f1",display:"block",animationDelay:`${i*0.2}s` }} />)}
                            <span style={{ fontSize:13,color:"#374151",marginLeft:4 }}>Generating clinical report…</span>
                          </div>
                        ) : <p style={{ fontSize:14,color:"#94a3b8",lineHeight:1.75,margin:0 }}>{aiReport||"Select a disease to generate AI analysis."}</p>}
                      </div>

                      {/* Precautions */}
                      <div style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:16,padding:20 }}>
                        <div style={{ fontSize:13,fontWeight:700,color:"#cbd5e1",marginBottom:14,display:"flex",alignItems:"center",gap:8 }}>🛡️ Precautions & Management</div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
                          {curDisease.precautions.map((p,i)=>(
                            <div key={i} style={{ display:"flex",gap:10,alignItems:"flex-start",background:"#04080f",border:"1px solid #0f2040",borderRadius:10,padding:"10px 12px" }}>
                              <span style={{ width:20,height:20,borderRadius:6,background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.2)",color:"#4ade80",fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1 }}>✓</span>
                              <span style={{ fontSize:12,color:"#94a3b8",lineHeight:1.5 }}>{p}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Doctors */}
                      <div style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:16,padding:20 }}>
                        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16 }}>
                          <div style={{ fontSize:13,fontWeight:700,color:"#cbd5e1",display:"flex",alignItems:"center",gap:8 }}>🏥 Top {curDisease.specialist}s in India</div>
                          <button onClick={()=>setTab("doctors")} style={{ fontSize:12,color:"#3b82f6",background:"none",border:"none",cursor:"pointer",fontWeight:600 }}>View all →</button>
                        </div>
                        <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                          {curDoctors.map(doc=>(
                            <div key={doc.id} className="card-hover" style={{ background:"#04080f",border:"1px solid #0f2040",borderRadius:14,padding:"16px",display:"flex",alignItems:"center",gap:14,boxShadow:"0 2px 8px rgba(0,0,0,0.3)" }}>
                              <div style={{ width:44,height:44,borderRadius:12,background:`linear-gradient(135deg,${doc.color}33,${doc.color}22)`,border:`1px solid ${doc.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:doc.color,flexShrink:0 }}>{doc.avatar}</div>
                              <div style={{ flex:1,minWidth:0 }}>
                                <div style={{ fontWeight:700,fontSize:14,color:"#e2e8f0",marginBottom:2 }}>{doc.name}</div>
                                <div style={{ fontSize:12,color:"#374151" }}>{doc.hospital} · {doc.city}</div>
                                <div style={{ fontSize:11,color:"#1e3a5f",marginTop:2 }}>Avail: {doc.available.join(", ")}</div>
                              </div>
                              <div style={{ textAlign:"right",flexShrink:0 }}>
                                <div style={{ fontSize:13,color:"#fbbf24",fontWeight:700 }}>★ {doc.rating}</div>
                                <div style={{ fontSize:12,color:"#64748b",margin:"2px 0" }}>{doc.exp}</div>
                                <div style={{ fontSize:13,color:"#22c55e",fontWeight:600 }}>₹{doc.fee}</div>
                              </div>
                              <button onClick={()=>setBookDoctor(doc)} style={{ background:"linear-gradient(135deg,#3b82f6,#6366f1)",border:"none",borderRadius:10,padding:"8px 14px",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",boxShadow:"0 4px 12px rgba(59,130,246,0.3)" }}>
                                Book Now
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══ DOCTORS PAGE ═══════════════════════════════════════════════ */}
        {tab==="doctors" && (
          <div className="fade-up">
            <div style={{ textAlign:"center",marginBottom:40 }}>
              <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,4vw,42px)",color:"#f8fafc",marginBottom:10 }}>India's <em style={{ color:"#3b82f6" }}>Top Doctors</em></h2>
              <p style={{ color:"#475569",fontSize:15 }}>Book appointments with verified specialists across leading hospitals</p>
            </div>
            {Object.entries(DOCTORS).map(([specialty, docs])=>(
              <div key={specialty} style={{ marginBottom:40 }}>
                <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:16 }}>
                  <div style={{ height:1,flex:1,background:"#0f2040" }} />
                  <h3 style={{ fontSize:14,fontWeight:700,color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.1em",whiteSpace:"nowrap" }}>{specialty}</h3>
                  <div style={{ height:1,flex:1,background:"#0f2040" }} />
                </div>
                <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:14 }}>
                  {docs.map(doc=>(
                    <div key={doc.id} className="card-hover" style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:16,padding:"20px",boxShadow:"0 4px 16px rgba(0,0,0,0.3)" }}>
                      <div style={{ display:"flex",gap:14,marginBottom:16 }}>
                        <div style={{ width:52,height:52,borderRadius:14,background:`linear-gradient(135deg,${doc.color}33,${doc.color}22)`,border:`1px solid ${doc.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:800,color:doc.color,flexShrink:0 }}>{doc.avatar}</div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:700,fontSize:15,color:"#e2e8f0",marginBottom:3 }}>{doc.name}</div>
                          <div style={{ fontSize:12,color:"#475569" }}>{doc.hospital}</div>
                          <div style={{ fontSize:12,color:"#374151" }}>📍 {doc.city}</div>
                        </div>
                        <div style={{ textAlign:"right" }}>
                          <div style={{ fontSize:14,color:"#fbbf24",fontWeight:700 }}>★ {doc.rating}</div>
                          <div style={{ fontSize:11,color:"#374151" }}>{doc.exp}</div>
                        </div>
                      </div>
                      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderTop:"1px solid #0f2040",borderBottom:"1px solid #0f2040",marginBottom:14 }}>
                        <div>
                          <div style={{ fontSize:11,color:"#374151",marginBottom:3 }}>Available</div>
                          <div style={{ display:"flex",gap:4 }}>{doc.available.map(d=><span key={d} style={{ fontSize:10,background:"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.2)",color:"#60a5fa",borderRadius:4,padding:"2px 6px",fontWeight:600 }}>{d}</span>)}</div>
                        </div>
                        <div style={{ textAlign:"right" }}>
                          <div style={{ fontSize:11,color:"#374151",marginBottom:2 }}>Consultation Fee</div>
                          <div style={{ fontSize:18,color:"#22c55e",fontWeight:800 }}>₹{doc.fee}</div>
                        </div>
                      </div>
                      <button onClick={()=>setBookDoctor(doc)} style={{ width:"100%",background:"linear-gradient(135deg,#3b82f6,#6366f1)",border:"none",borderRadius:10,padding:"12px",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",boxShadow:"0 4px 16px rgba(59,130,246,0.3)",letterSpacing:"0.02em" }}>
                        📅 Book Appointment
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══ ABOUT / APPOINTMENTS PAGE ══════════════════════════════════ */}
        {tab==="about" && (
          <div className="fade-up">
            {appointments.length>0 && (
              <div style={{ marginBottom:48 }}>
                <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:28,color:"#f1f5f9",marginBottom:20 }}>My Appointments</h2>
                <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
                  {appointments.map((a,i)=>(
                    <div key={i} style={{ background:"#060d1a",border:"1px solid rgba(34,197,94,0.2)",borderRadius:16,padding:"20px 24px",display:"flex",alignItems:"center",gap:16,boxShadow:"0 4px 16px rgba(0,0,0,0.3)" }}>
                      <div style={{ width:44,height:44,borderRadius:12,background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20 }}>✓</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:700,fontSize:15,color:"#e2e8f0",marginBottom:2 }}>{a.doctor.name}</div>
                        <div style={{ fontSize:13,color:"#475569" }}>{a.doctor.hospital} · {a.type}</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontSize:13,color:"#4ade80",fontWeight:600 }}>{new Date(a.date).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</div>
                        <div style={{ fontSize:12,color:"#374151" }}>{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div style={{ textAlign:"center",padding:"40px 0" }}>
              <div style={{ fontFamily:"'Playfair Display',serif",fontSize:36,color:"#f1f5f9",marginBottom:12 }}>About <em style={{ color:"#3b82f6" }}>MediPredict</em></div>
              <p style={{ color:"#475569",fontSize:15,maxWidth:520,margin:"0 auto 32px",lineHeight:1.7 }}>MediPredict AI is India's premier AI-powered health screening platform — connecting patients with top specialists through intelligent symptom analysis and instant appointment booking.</p>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,maxWidth:700,margin:"0 auto" }}>
                {[["🇮🇳","Made for India","Covering top hospitals across all major Indian cities"],["🤖","AI-Powered","Claude AI generates personalised clinical insights"],["🔒","Privacy First","Your health data stays private and secure"]].map(([icon,title,desc])=>(
                  <div key={title} style={{ background:"#060d1a",border:"1px solid #0f2040",borderRadius:16,padding:"24px 16px",textAlign:"center" }}>
                    <div style={{ fontSize:28,marginBottom:10 }}>{icon}</div>
                    <div style={{ fontWeight:700,fontSize:14,color:"#cbd5e1",marginBottom:6 }}>{title}</div>
                    <div style={{ fontSize:12,color:"#374151",lineHeight:1.5 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ── Appointment Modal ─────────────────────────────────────────── */}
      {bookDoctor && (
        <AppointmentModal
          doctor={bookDoctor}
          onClose={()=>setBookDoctor(null)}
          onConfirm={(data)=>{ setAppointments(p=>[...p,data]); setTimeout(()=>setBookDoctor(null),3000); }}
        />
      )}

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer style={{ borderTop:"1px solid #0f2040",padding:"28px 24px",textAlign:"center",marginTop:60 }}>
        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:16,color:"#1e3a5f",marginBottom:6 }}>MediPredict AI · Healthcare Platform</div>
        <div style={{ fontSize:12,color:"#0f2040" }}>⚠ For informational purposes only. Not a substitute for professional medical advice, diagnosis, or treatment.</div>
      </footer>
    </div>
  );
}
