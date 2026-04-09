import { useState, useEffect } from "react";

const C = {
  bg: "#0a0a0f", surface: "#111118", card: "#16161f", border: "#1e1e2e",
  accent: "#6c63ff", teal: "#00d4b8", text: "#e8e8f0", muted: "#7f7f9a", white: "#ffffff",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{background:#0a0a0f;color:#e8e8f0;font-family:'DM Sans',sans-serif;line-height:1.7;}
::selection{background:#6c63ff44;}
::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:#0a0a0f;}::-webkit-scrollbar-thumb{background:#6c63ff;border-radius:2px;}
.syne{font-family:'Syne',sans-serif;}.mono{font-family:'JetBrains Mono',monospace;}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
@keyframes glow{0%,100%{box-shadow:0 0 18px #6c63ff33;}50%{box-shadow:0 0 36px #6c63ff66;}}
.fu{animation:fadeUp .65s ease both;}
.nav-link{color:#7f7f9a;text-decoration:none;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;transition:color .2s;cursor:pointer;background:none;border:none;}
.nav-link:hover{color:#6c63ff;}
.pill{display:inline-block;background:#6c63ff22;border:1px solid #6c63ff44;color:#6c63ff;padding:.22rem .7rem;border-radius:999px;font-size:.72rem;letter-spacing:.08em;font-family:'JetBrains Mono',monospace;text-transform:uppercase;}
.tpill{background:#00d4b814;border-color:#00d4b844;color:#00d4b8;}
.card{background:#16161f;border:1px solid #1e1e2e;border-radius:16px;transition:border-color .3s,transform .3s;}
.card:hover{border-color:#6c63ff44;transform:translateY(-3px);}
.st{font-family:'JetBrains Mono',monospace;background:#111118;border:1px solid #1e1e2e;color:#7f7f9a;padding:.3rem .7rem;border-radius:7px;font-size:.78rem;transition:all .2s;cursor:default;}
.st:hover{border-color:#6c63ff55;color:#e8e8f0;background:#6c63ff18;}
.sec-lbl{font-family:'JetBrains Mono';font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;color:#6c63ff;margin-bottom:.4rem;}
.sec-ttl{font-family:'Syne';font-size:clamp(1.7rem,4vw,2.5rem);font-weight:800;color:#ffffff;letter-spacing:-.02em;}
.pc{background:#16161f;border:1px solid #1e1e2e;border-radius:20px;padding:1.75rem;transition:all .3s;position:relative;overflow:hidden;cursor:pointer;}
.pc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#6c63ff,#00d4b8);opacity:0;transition:opacity .3s;}
.pc:hover{border-color:#6c63ff44;transform:translateY(-5px);}.pc:hover::before{opacity:1;}
.sc{background:#16161f;border:1px solid #1e1e2e;border-radius:14px;padding:1.4rem;text-align:center;transition:all .3s;}
.sc:hover{border-color:#00d4b844;transform:translateY(-4px);}
.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.7rem 1.6rem;border-radius:10px;font-family:'DM Sans';font-weight:500;font-size:.88rem;text-decoration:none;transition:all .22s;cursor:pointer;border:none;}
.btnp{background:#6c63ff;color:#fff;animation:glow 3s infinite;}
.btnp:hover{background:#7c75ff;transform:translateY(-2px);}
.btno{background:transparent;border:1px solid #1e1e2e;color:#e8e8f0;}
.btno:hover{border-color:#6c63ff;color:#6c63ff;transform:translateY(-2px);}
.exp-card{background:#16161f;border:1px solid #1e1e2e;border-radius:18px;padding:1.75rem;position:relative;overflow:hidden;transition:all .3s;}
.exp-card::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;background:linear-gradient(to bottom,#6c63ff,#00d4b8);opacity:0;transition:opacity .3s;}
.exp-card:hover{border-color:#6c63ff44;transform:translateY(-3px);}.exp-card:hover::before{opacity:1;}
.act-card{background:#16161f;border:1px solid #1e1e2e;border-radius:16px;padding:1.5rem;transition:all .3s;}
.act-card:hover{border-color:#00d4b844;transform:translateY(-3px);}
`;

const SKILLS = {
  "Languages": ["Python","Java","C"],
  "ML & AI": ["Scikit-learn","TensorFlow","PyTorch","HuggingFace","OpenCV","CNNs","EfficientNet","Random Forest","XGBoost","Multitask Learning","RAG","Multi-Agent Systems"],
  "Data & Analytics": ["Pandas","NumPy","Matplotlib","Seaborn","Supervised Learning","Unsupervised Learning","NLP"],
  "AI Frameworks": ["CrewAI","Gemini 1.5 Flash","LangChain","Vector Databases"],
  "Web & Tools": ["Flask","Streamlit","React","Node.js","MongoDB","Supabase","ChromaDB","REST APIs","Git","Jupyter"],
};

const PROJECTS = [
  {
    id:"P01", title:"Sentiment Analysis ",
    tagline:"NLP · BERT · Real-Time", color:"#6c63ff",
    desc:"High-accuracy NLP pipeline classifying text sentiment across domains — reviews, tweets, and feedback — with a Flask REST API serving predictions under 150ms.",
    stack:["Python","BERT","NLTK","Flask","React.js"],
    highlights:[
      "91.4% classification accuracy on multi-domain test sets",
      "REST API with <150ms average inference latency",
      "Compared LSTM, BiLSTM & fine-tuned BERT architectures",
      "Interactive sentiment trend dashboard",
    ],
  },
  {
    id:"P02", title:"Intelligent Talent Acquisition System",
    tagline:"HR-Tech · AI Screening · NLP", color:"#00d4b8",
    desc:"End-to-end AI recruitment pipeline automating candidate screening via semantic resume–JD matching, reducing time-to-shortlist from 4 days to under 2 hours.",
    stack:["Python","spaCy","BERT","FastAPI","PostgreSQL","Streamlit"],
    highlights:[
      "87% match accuracy vs manual evaluation on 500+ resumes",
      "Semantic similarity scoring with sentence embeddings",
      "ATS dashboard with filter, rank & export features",
      "60%+ reduction in recruiter screening effort",
    ],
  },
  {
    id:"P03", title:"Skin Lesion Segmentation & Classification",
    tagline:"Medical AI · U-Net · Computer Vision", color:"#ff6b9d",
    desc:"Clinical-grade deep learning model for automated dermoscopic skin lesion detection using U-Net segmentation and ResNet-50 classification across 7 lesion types.",
    stack:["PyTorch","U-Net","ResNet-50","OpenCV","ISIC Dataset","Grad-CAM","YOLOv8"],
    highlights:[
      "Dice coefficient 0.88 on ISIC 2018 benchmark",
      "89% F1-score across 7 multi-class lesion types",
      "Grad-CAM heatmaps for clinical explainability",
      "Benchmarked vs DeepLab v3+",
    ],
  },
];

const STRENGTHS = [
  {i:"🧠",t:"Problem Solver",d:"Deconstructs complex problems into solvable, structured components with a systematic approach."},
  {i:"🚀",t:"Growth Mindset",d:"Treats every challenge as an opportunity to grow — learning is non-negotiable."},
  {i:"🤝",t:"Team Leader",d:"From coordinating 10,000+ attendee festivals to tech events — aligns people and drives execution."},
  {i:"🎯",t:"Tactical Thinker",d:"Combines hard work with strategy — prioritizes high-impact actions for maximum results."},
  {i:"⚡",t:"Fast Learner",d:"Adapts to new frameworks and paradigms faster than most — from CrewAI to LangChain and beyond."},
  {i:"🔍",t:"Detail Oriented",d:"Cares deeply about quality — from model accuracy to code readability and pipeline reliability."},
];

function Nav() {
  const [s,setS]=useState(false);
  useEffect(()=>{const h=()=>setS(window.scrollY>60);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h);},[]);
  const go=id=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
  return(
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:s?"#0a0a0fee":"transparent",backdropFilter:s?"blur(16px)":"none",borderBottom:s?"1px solid #1e1e2e":"1px solid transparent",transition:"all .4s",padding:"1rem 1.5rem",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div className="syne" style={{fontWeight:700,color:"#ffffff",fontSize:"1rem",letterSpacing:"-.01em",cursor:"pointer"}} onClick={()=>go("hero")}>
        <span style={{color:"#6c63ff"}}>A</span>ryak<span style={{color:"#00d4b8"}}>.dev</span>
      </div>
      <div style={{display:"flex",gap:"1.5rem",flexWrap:"wrap"}}>
        {["About","Skills","Experience","Projects","Education","Contact"].map(l=>(
          <button key={l} className="nav-link" onClick={()=>go(l.toLowerCase())}>{l}</button>
        ))}
      </div>
    </nav>
  );
}

function Hero(){
  const [typed,setTyped]=useState("");
  const roles=["AI/ML Engineer","Deep Learning Practitioner","Problem Solver","Builder of Intelligent Systems"];
  const [ri,setRi]=useState(0);
  useEffect(()=>{
    let i=0,del=false,cur=roles[ri],timer;
    const tick=()=>{
      if(!del){setTyped(cur.slice(0,i+1));i++;if(i===cur.length){del=true;timer=setTimeout(tick,1400);return;}}
      else{setTyped(cur.slice(0,i-1));i--;if(i===0){del=false;setRi(r=>(r+1)%roles.length);return;}}
      timer=setTimeout(tick,del?60:90);
    };
    timer=setTimeout(tick,90);
    return()=>clearTimeout(timer);
  },[ri]);

  return(
    <section id="hero" style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"6rem 2rem 4rem",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"15%",left:"55%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,#6c63ff1a 0%,transparent 70%)",filter:"blur(50px)",animation:"float 8s ease-in-out infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"10%",left:"5%",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,#00d4b812 0%,transparent 70%)",filter:"blur(40px)",pointerEvents:"none"}}/>
      <div style={{maxWidth:860,margin:"0 auto",position:"relative",zIndex:1}}>
        <div className="fu" style={{animationDelay:".1s"}}><span className="pill">✦ Available for Internships & Opportunities</span></div>
        <h1 className="syne fu" style={{animationDelay:".25s",fontSize:"clamp(2.8rem,8vw,5.5rem)",fontWeight:800,lineHeight:1.05,letterSpacing:"-.04em",color:"#ffffff",marginTop:"1.5rem"}}>
          Aryak<br/>
          <span style={{background:"linear-gradient(135deg,#6c63ff,#00d4b8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Pal</span>
        </h1>
        <div className="fu" style={{animationDelay:".4s",marginTop:"1rem"}}>
          <span className="mono" style={{color:"#7f7f9a",fontSize:"1rem"}}>&gt; </span>
          <span style={{color:"#00d4b8",fontFamily:"'JetBrains Mono',monospace",fontSize:"1rem"}}>{typed}</span>
          <span style={{animation:"blink 1s infinite",color:"#6c63ff",fontFamily:"monospace"}}>|</span>
        </div>
        <p className="fu" style={{animationDelay:".55s",marginTop:"1.4rem",fontSize:"1.1rem",color:"#7f7f9a",maxWidth:560,lineHeight:1.85,fontWeight:300}}>
          B.Tech CSE (AI) student at IEM Kolkata — building intelligent systems at the intersection of{" "}
          <span style={{color:"#e8e8f0",fontWeight:500}}>machine learning</span>,{" "}
          <span style={{color:"#e8e8f0",fontWeight:500}}>deep learning</span>, and{" "}
          <span style={{color:"#e8e8f0",fontWeight:500}}>real-world impact</span>.
        </p>
        <div className="fu" style={{animationDelay:".7s",marginTop:"2.5rem",display:"flex",gap:"1rem",flexWrap:"wrap"}}>
          <button className="btn btnp" onClick={()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>View Projects →</button>
          <button className="btn btno" onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>Get In Touch</button>
        </div>
        <div className="fu" style={{animationDelay:".85s",marginTop:"3rem",display:"flex",gap:"2.5rem",flexWrap:"wrap"}}>
          {[["8.35","CGPA"],["8.96","Latest SGPA"],["3","AI/ML Projects"]].map(([v,l])=>(
            <div key={l}>
              <div className="syne" style={{fontSize:"1.6rem",fontWeight:800,color:"#ffffff"}}>{v}</div>
              <div style={{fontSize:".75rem",color:"#7f7f9a",letterSpacing:".05em"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About(){
  const cards=[
    {i:"👤",t:"Who I Am",d:"I'm Aryak — a B.Tech AI student at IEM Kolkata who believes technology is the most powerful tool humanity has, and that it's only as good as the people who build it."},
    {i:"🧭",t:"My Mindset",d:"I combine hard work with strategic thinking — understanding what to build before figuring out how. Constant learning isn't a habit for me; it's an identity."},
    {i:"🎯",t:"What Drives Me",d:"I'm driven by impact. From medical AI to multi-agent talent systems, I gravitate toward domains where intelligent software can genuinely change outcomes for real people."},
    {i:"🚀",t:"Where I'm Headed",d:"Currently interning at Labmentix — actively seeking AI/ML roles where I can contribute immediately and grow rapidly. Long-term: leading teams building powerful and responsible AI systems."},
  ];
  return(
    <section id="about" style={{padding:"5rem 2rem",maxWidth:960,margin:"0 auto"}}>
      <div className="sec-lbl">01. About Me</div>
      <h2 className="sec-ttl" style={{marginBottom:"2.5rem"}}>The Person Behind<br/>The Code</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1.25rem"}}>
        {cards.map(c=>(
          <div key={c.t} className="card" style={{padding:"1.75rem"}}>
            <div style={{fontSize:"2rem",marginBottom:".9rem"}}>{c.i}</div>
            <h3 className="syne" style={{color:"#ffffff",marginBottom:".6rem",fontSize:"1.05rem",fontWeight:700}}>{c.t}</h3>
            <p style={{color:"#7f7f9a",lineHeight:1.85,fontSize:".88rem"}}>{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills(){
  return(
    <section id="skills" style={{padding:"5rem 2rem",background:"#111118"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div className="sec-lbl">02. Skills</div>
        <h2 className="sec-ttl" style={{marginBottom:"2.5rem"}}>Technical Arsenal</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1.5rem"}}>
          {Object.entries(SKILLS).map(([cat,items])=>(
            <div key={cat} className="card" style={{padding:"1.6rem"}}>
              <h3 style={{color:"#6c63ff",fontSize:".72rem",fontFamily:"'JetBrains Mono'",letterSpacing:".1em",textTransform:"uppercase",marginBottom:"1.1rem"}}>{cat}</h3>
              <div style={{display:"flex",flexWrap:"wrap",gap:".45rem"}}>{items.map(s=><span key={s} className="st">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience(){
  return(
    <section id="experience" style={{padding:"5rem 2rem"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div className="sec-lbl">03. Experience</div>
        <h2 className="sec-ttl" style={{marginBottom:"2.5rem"}}>Professional Journey</h2>
        <div className="exp-card">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem",marginBottom:"1rem"}}>
            <div>
              <h3 className="syne" style={{color:"#ffffff",fontSize:"1.15rem",fontWeight:700}}>AI/ML Intern</h3>
              <p style={{color:"#6c63ff",fontSize:".9rem",fontWeight:500}}>Labmentix</p>
            </div>
            <div style={{display:"flex",gap:".6rem",alignItems:"center"}}>
              <span className="mono" style={{fontSize:".72rem",color:"#7f7f9a"}}>Feb 2025 – Present</span>
              <span style={{background:"#00d4b820",color:"#00d4b8",border:"1px solid #00d4b844",padding:".12rem .55rem",borderRadius:"999px",fontSize:".66rem",fontFamily:"'JetBrains Mono'"}}>Active</span>
            </div>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:".4rem",marginBottom:"1.2rem"}}>
            {["Python","Scikit-learn","TensorFlow","PyTorch","Pandas","NumPy","SQL","Streamlit","Azure"].map(t=>(
              <span key={t} style={{background:"#6c63ff14",border:"1px solid #6c63ff33",color:"#6c63ff",padding:".18rem .55rem",borderRadius:"6px",fontSize:".72rem",fontFamily:"'JetBrains Mono'"}}>{t}</span>
            ))}
          </div>
          <ul style={{listStyle:"none",display:"grid",gap:".6rem"}}>
            {[
              "Built an ML classification pipeline to predict Flipkart customer CSAT scores; performed EDA, feature engineering, class imbalance handling, and hyperparameter tuning across Random Forest and XGBoost models.",
              "Developed DeepCSAT, an ANN-based deep learning model for e-commerce customer satisfaction prediction; delivered insights supporting real-time service quality monitoring.",
              "Analysed PhonePe transaction data by extracting and loading it into a SQL database; built an interactive Streamlit dashboard visualising aggregated payment categories, state- and district-level transaction volumes, and top-performing regions.",
            ].map(h=>(
              <li key={h} style={{display:"flex",gap:".65rem",alignItems:"flex-start"}}>
                <span style={{color:"#00d4b8",marginTop:"3px",flexShrink:0}}>▸</span>
                <span style={{color:"#7f7f9a",fontSize:".87rem",lineHeight:1.7}}>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Projects(){
  const [active,setActive]=useState(null);
  return(
    <section id="projects" style={{padding:"5rem 2rem",background:"#111118"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div className="sec-lbl">04. Projects</div>
        <h2 className="sec-ttl" style={{marginBottom:".6rem"}}>What I've Built</h2>
        <p style={{color:"#7f7f9a",marginBottom:"2.5rem",maxWidth:460,fontSize:".92rem"}}>Real-world AI systems — from ideation to deployment. Click any project to expand.</p>
        <div style={{display:"grid",gap:"1.25rem"}}>
          {PROJECTS.map(p=>(
            <div key={p.id} className="pc" onClick={()=>setActive(active===p.id?null:p.id)}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem"}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:".7rem",marginBottom:".4rem"}}>
                    <span className="mono" style={{color:p.color,fontSize:".68rem",opacity:.7}}>{p.id}</span>
                    <h3 className="syne" style={{color:"#ffffff",fontSize:"1.1rem",fontWeight:700}}>{p.title}</h3>
                  </div>
                  <p style={{color:"#7f7f9a",fontSize:".77rem",fontFamily:"'JetBrains Mono'",letterSpacing:".05em"}}>{p.tagline}</p>
                </div>
                <span style={{color:active===p.id?p.color:"#7f7f9a",fontSize:"1.3rem",transition:"transform .3s",display:"inline-block",transform:active===p.id?"rotate(45deg)":"none"}}>+</span>
              </div>
              {active===p.id&&(
                <div style={{marginTop:"1.4rem",borderTop:"1px solid #1e1e2e",paddingTop:"1.4rem"}}>
                  <p style={{color:"#7f7f9a",lineHeight:1.85,marginBottom:"1.4rem",fontSize:".9rem"}}>{p.desc}</p>
                  <div style={{marginBottom:"1.25rem"}}>
                    <div style={{fontSize:".68rem",fontFamily:"'JetBrains Mono'",letterSpacing:".1em",textTransform:"uppercase",color:p.color,marginBottom:".65rem"}}>Tech Stack</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:".45rem"}}>
                      {p.stack.map(t=><span key={t} style={{background:`${p.color}14`,border:`1px solid ${p.color}33`,color:p.color,padding:".22rem .6rem",borderRadius:"6px",fontSize:".76rem",fontFamily:"'JetBrains Mono'"}}>{t}</span>)}
                    </div>
                  </div>
                  <div>
                    <div style={{fontSize:".68rem",fontFamily:"'JetBrains Mono'",letterSpacing:".1em",textTransform:"uppercase",color:p.color,marginBottom:".65rem"}}>Key Highlights</div>
                    <ul style={{listStyle:"none",display:"grid",gap:".5rem"}}>
                      {p.highlights.map(h=>(
                        <li key={h} style={{display:"flex",gap:".65rem",alignItems:"flex-start"}}>
                          <span style={{color:p.color,marginTop:"3px",flexShrink:0}}>▸</span>
                          <span style={{color:"#7f7f9a",fontSize:".87rem",lineHeight:1.7}}>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education(){
  const edu=[
    {
      deg:"B.Tech — Computer Science Engineering",
      spec:"Specialization in Artificial Intelligence — CGPA: 8.35 | 5th Sem SGPA: 8.96",
      inst:"Institute of Engineering and Management (IEM)",
      loc:"Kolkata, West Bengal",
      yr:"2023 – 2027",
      st:"Ongoing",
      c:"#6c63ff",
    },
    {
      deg:"Class XII — ISC (Science)",
      spec:"91% — Science Stream",
      inst:"St. Stephen's School",
      loc:"Kolkata, West Bengal",
      yr:"2023",
      st:"Completed",
      c:"#00d4b8",
    },
    {
      deg:"Class X — ICSE",
      spec:"93%",
      inst:"St. Stephen's School",
      loc:"Kolkata, West Bengal",
      yr:"2021",
      st:"Completed",
      c:"#f5a623",
    },
  ];
  return(
    <section id="education" style={{padding:"5rem 2rem"}}>
      <div style={{maxWidth:820,margin:"0 auto"}}>
        <div className="sec-lbl">05. Education</div>
        <h2 className="sec-ttl" style={{marginBottom:"2.5rem"}}>Academic Journey</h2>
        <div style={{position:"relative",paddingLeft:"2rem"}}>
          <div style={{position:"absolute",left:"4px",top:0,bottom:0,width:"2px",background:"linear-gradient(to bottom,#6c63ff,#00d4b8,transparent)"}}/>
          <div style={{display:"grid",gap:"1.5rem"}}>
            {edu.map((e,i)=>(
              <div key={i} style={{position:"relative"}}>
                <div style={{position:"absolute",left:"-2rem",top:"1.5rem",width:10,height:10,borderRadius:"50%",background:e.c,boxShadow:`0 0 12px ${e.c}88`}}/>
                <div className="card" style={{padding:"1.6rem"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:".5rem",marginBottom:".6rem"}}>
                    <h3 className="syne" style={{color:"#ffffff",fontSize:"1rem",fontWeight:700}}>{e.deg}</h3>
                    <div style={{display:"flex",gap:".5rem",alignItems:"center"}}>
                      <span className="mono" style={{fontSize:".7rem",color:"#7f7f9a"}}>{e.yr}</span>
                      <span style={{background:`${e.c}20`,color:e.c,border:`1px solid ${e.c}44`,padding:".12rem .5rem",borderRadius:"999px",fontSize:".66rem",fontFamily:"'JetBrains Mono'"}}>{e.st}</span>
                    </div>
                  </div>
                  <p style={{color:e.c,fontSize:".8rem",fontWeight:500,marginBottom:".25rem"}}>{e.spec}</p>
                  <p style={{color:"#7f7f9a",fontSize:".83rem"}}>{e.inst} · {e.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Strengths(){
  return(
    <section style={{padding:"5rem 2rem",background:"#111118"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div className="sec-lbl">06. Strengths</div>
        <h2 className="sec-ttl" style={{marginBottom:"2.5rem"}}>Beyond The Code</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:"1.1rem"}}>
          {STRENGTHS.map(s=>(
            <div key={s.t} className="sc">
              <div style={{fontSize:"2rem",marginBottom:".85rem"}}>{s.i}</div>
              <h3 className="syne" style={{color:"#ffffff",fontWeight:700,marginBottom:".45rem",fontSize:"1rem"}}>{s.t}</h3>
              <p style={{color:"#7f7f9a",fontSize:".84rem",lineHeight:1.8}}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Activities(){
  const acts=[
    {
      emoji:"🎪",title:"Event Coordinator",org:"IEM Kolkata",
      desc:"Coordinated IEMSC (International Conference on Mathematics and Scientific Computing) and ICELTS (International Conference on English Language and Teaching Studies), managing abstract submissions, speaker logistics, and on-ground operations. Also coordinated Innovation, IEM's annual inter-college tech fest.",
      color:"#6c63ff",
    },
    {
      emoji:"🎉",title:"Database & Registration Lead",org:"Smart Makers Festival, IEM Kolkata",
      desc:"Co-organized a 10,000+ attendee annual tech and cultural festival; led end-to-end design and management of the participant registration system and database infrastructure across multiple event tracks.",
      color:"#00d4b8",
    },
  ];
  return(
    <section style={{padding:"5rem 2rem"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div className="sec-lbl">07. Activities & Leadership</div>
        <h2 className="sec-ttl" style={{marginBottom:"2.5rem"}}>Leading Beyond Code</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"1.25rem"}}>
          {acts.map(a=>(
            <div key={a.title} className="act-card">
              <div style={{fontSize:"2.2rem",marginBottom:".8rem"}}>{a.emoji}</div>
              <h3 className="syne" style={{color:"#ffffff",fontWeight:700,fontSize:"1.05rem",marginBottom:".3rem"}}>{a.title}</h3>
              <p style={{color:a.color,fontSize:".8rem",fontWeight:500,marginBottom:".8rem",fontFamily:"'JetBrains Mono'",letterSpacing:".03em"}}>{a.org}</p>
              <p style={{color:"#7f7f9a",fontSize:".85rem",lineHeight:1.85}}>{a.desc}</p>
            </div>
          ))}
        </div>
        <div style={{marginTop:"2rem",display:"flex",flexWrap:"wrap",gap:".6rem",justifyContent:"center"}}>
          {["Google AI Essentials","Fundamentals of AI for Professionals"].map(c=>(
            <span key={c} className="pill tpill" style={{fontSize:".7rem"}}>🎓 {c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Vision(){
  return(
    <section style={{padding:"5rem 2rem",background:"#111118"}}>
      <div style={{maxWidth:680,margin:"0 auto",textAlign:"center"}}>
        <div className="sec-lbl" style={{textAlign:"center"}}>08. Vision</div>
        <h2 className="sec-ttl" style={{marginBottom:"1.25rem"}}>Where I'm Going</h2>
        <p style={{color:"#7f7f9a",lineHeight:2,fontSize:"1rem",marginBottom:"2rem"}}>
          I want to be at the frontier — building AI systems that aren't just technically impressive, but{" "}
          <span style={{color:"#e8e8f0",fontWeight:500}}>ethically grounded</span> and{" "}
          <span style={{color:"#e8e8f0",fontWeight:500}}>genuinely useful</span>. Whether it's healthcare AI, intelligent automation, or next-gen multi-agent systems — I want to ship things that matter.
        </p>
        <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:".65rem"}}>
          {["AI/ML Research","Healthcare Tech","Multi-Agent Systems","Product Innovation","Open Source"].map(t=>(
            <span key={t} className="pill tpill">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact(){
  return(
    <section id="contact" style={{padding:"5rem 2rem"}}>
      <div style={{maxWidth:680,margin:"0 auto",textAlign:"center"}}>
        <div className="sec-lbl" style={{textAlign:"center"}}>09. Contact</div>
        <h2 className="sec-ttl" style={{marginBottom:"1rem"}}>Let's Build<br/>Something Great</h2>
        <p style={{color:"#7f7f9a",marginBottom:"2.5rem",fontSize:".95rem",lineHeight:1.9}}>
          Open to internship roles, research collaborations, and interesting conversations. If you're working on something challenging — reach out.
        </p>

        <div style={{display:"flex",justifyContent:"center",gap:"1rem",flexWrap:"wrap",marginBottom:"2.5rem"}}>
          <a href="mailto:aryakpal49@gmail.com" className="btn btnp">📧 Send Email</a>
          <a href="https://github.com/Aryak55" target="_blank" rel="noopener noreferrer" className="btn btno">GitHub ↗</a>
          <a href="https://linkedin.com/in/aryak-pal" target="_blank" rel="noopener noreferrer" className="btn btno">LinkedIn ↗</a>
        </div>

        <div className="card" style={{padding:"1.75rem",display:"inline-block",textAlign:"left",minWidth:300}}>
          <div style={{fontSize:".68rem",fontFamily:"'JetBrains Mono'",color:"#6c63ff",letterSpacing:".1em",textTransform:"uppercase",marginBottom:".9rem"}}>Quick Info</div>
          {[
            ["📧","Email","aryakpal49@gmail.com"],
            ["📞","Phone","+91 7980526576"],
            ["📍","Location","Kolkata, West Bengal, India"],
          ].map(([ic,lb,vl])=>(
            <div key={lb} style={{display:"flex",gap:".7rem",alignItems:"center",marginBottom:".5rem"}}>
              <span>{ic}</span>
              <span style={{color:"#7f7f9a",fontSize:".8rem",minWidth:68}}>{lb}</span>
              <span className="mono" style={{color:"#e8e8f0",fontSize:".78rem"}}>{vl}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return(
    <footer style={{borderTop:"1px solid #1e1e2e",padding:"2rem",textAlign:"center",color:"#7f7f9a",fontSize:".78rem",fontFamily:"'JetBrains Mono'"}}>
      Designed & built by <span style={{color:"#6c63ff"}}>Aryak Pal</span> · {new Date().getFullYear()}
      <span style={{color:"#1e1e2e"}}> · </span>
      <span style={{color:"#00d4b8"}}>Open to opportunities</span>
    </footer>
  );
}

export default function App(){
  return(
    <>
      <style>{css}</style>
      <Nav/>
      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Experience/>
        <Projects/>
        <Education/>
        <Strengths/>
        <Activities/>
        <Vision/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}