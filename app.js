const projects=[
{id:'infra',icon:'◇',name:'Azure Infrastructure Automation',subtitle:'Infrastructure as code',type:'Infrastructure project',description:'Provisioning repeatable Azure network infrastructure with Terraform and security-focused configuration.',problem:'Manual infrastructure setup is hard to reproduce and can introduce network configuration drift.',implementation:'Defined a resource group, VNet, three subnets and separate associated NSGs in Terraform. Custom inbound rules describe intended traffic from web to application to data; Azure default rules still apply and strict isolation requires additional explicit deny rules.',nodes:[['◎','Internet','Intended inbound public web traffic uses TCP port 80.'],['▱','Web tier','10.0.1.0/24 — custom NSG permits inbound HTTP on 80.'],['▱','App tier','10.0.2.0/24 — custom NSG permits TCP 8080 from the web subnet.'],['▣','Data tier','10.0.3.0/24 — custom NSG permits TCP 1433 from the app subnet. Default NSG rules still apply.']],tags:['Terraform','Azure','VNet','NSG','Subnet design'],link:'https://github.com/sriramgg/Azure-3tier-infra'},
{id:'gitops',icon:'⇄',name:'Cloud-Native GitOps Engine',subtitle:'CI/CD & Kubernetes',type:'Delivery project',description:'A containerized Flask service with a repeatable build and AKS deployment workflow.',problem:'Manual deployments make application releases inconsistent and rollback difficult.',implementation:'Configured GitHub Actions endpoint tests and Docker smoke tests. Optional Azure delivery uses commit-tagged images, ACR, AKS deployment manifests, health probes and HPA configuration. The verified CI run passed; cloud deployment was skipped.',nodes:[['⌘','Source','Commit triggers version-controlled GitHub Actions workflow.'],['⇄','CI + Docker','Flask endpoint assertions and container health smoke test must pass.'],['▦','ACR','Optional deployment builds and pushes a commit-tagged image to Azure Container Registry.'],['◎','AKS','Deployment uses the image reference, two desired replicas, HTTP probes and resource limits.'],['▱','Service','Kubernetes Service routes traffic to the application; rollout status is checked. Azure deployment is optional and not verified live.']],tags:['GitHub Actions','Docker','Flask','AKS','Kubernetes'],link:'https://github.com/sriramgg/Azure-Gitops-Engine'},
{id:'pipeline',icon:'⚙',name:'Azure DevOps CI Pipeline',subtitle:'Testing & security',type:'Hands-on lab',description:'A staged Python CI workflow focused on quality checks and repeatable build artifacts.',problem:'Changes should be evaluated before they reach a deployment environment.',implementation:'Configured a YAML pipeline with dependency installation, Ruff, Bandit, pip-audit, Python execution, pytest and artifact publishing.',nodes:[['⌘','Commit','A main-branch change triggers the CI pipeline.'],['⚙','Build','The agent checks out code, installs dependencies and prepares Python.'],['⛨','Quality gates','Ruff, Bandit, pip-audit and pytest check quality, security and behavior.'],['▣','Artifact','The validated build output is published for downstream delivery.']],tags:['Azure DevOps','YAML','Python','Pytest','Security scans'],link:null},
{id:'jobguard',icon:'⛨',name:'JobGuard AI',subtitle:'Machine learning API',type:'AI engineering project',description:'A FastAPI-based job scam detection service combining ML and domain checks.',problem:'Job applicants need better signals to identify potentially fraudulent job listings.',implementation:'Developed a scikit-learn classification pipeline and DNS/WHOIS checks with a FastAPI interface. Added Docker and GitHub Actions configuration for repeatable builds.',nodes:[['▤','Job listing','A job listing provides structured and text input to the service.'],['⌘','FastAPI','REST endpoints receive input and expose prediction functionality.'],['◇','ML + domain','A scikit-learn pipeline and DNS/WHOIS checks provide fraud signals.'],['◎','Prediction','The application returns the model prediction for review, not a guarantee.']],tags:['Python','FastAPI','Scikit-learn','NLP','Docker'],link:'https://github.com/sriramgg/JobGuardAI'},
{id:'aura',icon:'✦',name:'AURA-HITL',subtitle:'Human-in-the-loop AI',type:'AI prototype',description:'A human-in-the-loop design for uncertainty-aware AI decisions and human escalation.',problem:'An AI decision can be uncertain, making automatic resolution inappropriate in some cases.',implementation:'Designed an asynchronous FastAPI and WebSocket workflow for uncertainty detection, escalation to human review and monitoring.',nodes:[['▤','Input','The service receives an event or record for analysis.'],['◇','AI model','The model evaluates the input and exposes uncertainty signals.'],['◎','Human review','Uncertain outcomes can be escalated to a human reviewer.'],['⌁','Monitoring','The review workflow is designed to record feedback and make behavior observable.']],tags:['Python','FastAPI','WebSocket','Human feedback','Monitoring'],link:null}
];
const projectProof={"infra":{"title":"Configuration evidence & troubleshooting runbook","scope":"Source-backed architecture; not a live Azure deployment claim.","result":"Terraform defines one VNet (10.0.0.0/16), three tier subnets and three associated NSGs.","check":"Example diagnosis — if the application port is unreachable, trace the source subnet, destination port, NSG association and effective security rules. Verify with Azure Network Watcher in an authorized cloud environment.","links":[["Terraform source","https://github.com/sriramgg/Azure-3tier-infra/blob/958a3645b5458d3dd5462a7ad40e0f3aff1a4937/main.tf"],["Network configuration","https://github.com/sriramgg/Azure-3tier-infra"]]},"gitops":{"title":"Verified CI result & troubleshooting","scope":"CI passed in run #12; the Azure deployment job was skipped.","result":"20-second workflow, 17-second test-build job, endpoint assertions and Docker /health smoke test successful. Two desired AKS replicas and HTTP probes are defined in YAML.","check":"Actual incident — a connection reset caused smoke-test failure. Readiness polling and container state/log diagnostics were added; the succeeding run returned healthy.","links":[["Successful CI","https://github.com/sriramgg/Azure-Gitops-Engine/actions/runs/46134232627"],["Failed job","https://github.com/sriramgg/Azure-Gitops-Engine/actions/runs/46133780725/job/140944482458"],["Fix commit","https://github.com/sriramgg/Azure-Gitops-Engine/commit/6e8fc0809591b3e5a0d02e47a77990196355c828"],["AKS manifest","https://github.com/sriramgg/Azure-Gitops-Engine/blob/6e8fc0809591b3e5a0d02e47a77990196355c828/k8s/deployment.yaml"]]},"pipeline":{"title":"Validation workflow & troubleshooting runbook","scope":"Azure DevOps lab configuration; original run screenshot is not published here.","result":"The lab covers build, test, security scanning and artifact publication. A separate public Release Tracker workflow provides a verified five-test pytest run and Docker build.","check":"Example diagnosis — when a quality gate fails, inspect the named task log, reproduce the command locally, correct the cause and re-run the pipeline before promoting artifacts.","links":[["Release Tracker test run (separate project)","https://github.com/sriramgg/ai-assisted-delivery-pipeline/actions/runs/45791052079/job/139809870963"]]},"jobguard":{"title":"Deployment evidence & troubleshooting runbook","scope":"Frontend deployment verified; backend model accuracy and live API health are not asserted here.","result":"GitHub Actions deployed the frontend to Pages successfully in public run #45790061575.","check":"Example diagnosis — if API requests fail, inspect HTTP status, browser network requests, API logs, CORS settings and configured external dependencies before changing the model.","links":[["Frontend deployment run","https://github.com/sriramgg/JobGuardAI/actions/runs/45790061575"],["Source & documented architecture","https://github.com/sriramgg/JobGuardAI"]]},"aura":{"title":"Prototype scope & troubleshooting runbook","scope":"Human-in-the-loop design; a public benchmark and live run are not yet verified.","result":"Architecture describes AI uncertainty, human review and feedback. No accuracy percentage is claimed without an evaluation record.","check":"Example diagnosis — if review events are not reaching a browser client, inspect WebSocket connection state, event payloads, queue handling and server logs; verify the review outcome is persisted.","links":[]}};
function renderProjectProof(id){const e=projectProof[id];if(!e)return '';return '<div class="case-evidence"><h3>'+e.title+'</h3><p><b>Scope:</b> '+e.scope+'</p><p><b>Evidence:</b> '+e.result+'</p><p><b>Troubleshooting:</b> '+e.check+'</p>'+(e.links.length?'<div class="evidence-links">'+e.links.map(l=>'<a href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+' ↗</a>').join('')+'</div>':'')+'</div>'}
const gallery=document.querySelector('#project-gallery'),projectDialog=document.querySelector('#project-dialog'),briefDialog=document.querySelector('#brief-dialog');
const artworks=[
 '<div class="poster network"><div class="net-box core">VNET</div><div class="net-line n1"></div><div class="net-line n2"></div><div class="net-box sub1">PUBLIC<br>SUBNET</div><div class="net-box sub2">PRIVATE<br>SUBNET</div><div class="net-box firewall">NSG</div><div class="net-box monitor">MONITOR</div><span class="poster-label">Infrastructure as code</span></div>',
 '<div class="poster gitops"><div class="delivery-flow"><div>git<span>01</span></div><i></i><div>build<span>02</span></div><i></i><div>deploy<span>03</span></div></div><div class="cubestack"><i></i><i></i><i></i><i></i></div><span class="poster-label">Container delivery</span></div>',
 '<div class="poster ci"><div class="code-paper"><span>azure-pipelines.yml</span><code><b>trigger:</b> main<br><b>steps:</b><br>&nbsp; - build<br>&nbsp; - test<br>&nbsp; - scan<br>&nbsp; - publish</code></div><div class="ci-check">✓</div><span class="poster-label">Quality gates & automation</span></div>',
 '<div class="poster job"><div class="job-paper"><div class="doc-label">JOB LISTING</div><div class="line"></div><div class="line"></div><div class="line short"></div><div class="doc-chip">ANALYZE</div></div><div class="lens"><span>AI</span></div><span class="poster-label">Fraud detection workflow</span></div>',
 '<div class="poster aura"><div class="aura-orbit"><i></i><i></i><i></i></div><div class="aura-center">AI</div><div class="aura-review">HUMAN<br>REVIEW</div><span class="poster-label">Uncertainty & escalation</span></div>'
];
gallery.innerHTML=projects.map((p,i)=>'<article class="work-card '+(i===0?'featured':'')+'"><button class="poster-button" data-project="'+i+'" aria-label="Explore '+p.name+'">'+artworks[i]+'<span class="view-circle" aria-hidden="true">↗</span></button><div class="work-meta"><span class="work-category">'+p.type+'</span><h3>'+p.name+'</h3><p>'+p.description+'</p><div class="work-actions"><button class="work-link" data-project="'+i+'">Explore architecture <span aria-hidden="true">↗</span></button>'+(p.link?'<a class="repo-link" href="'+p.link+'" target="_blank" rel="noopener">Source code</a>':'')+'</div></div></article>').join('');
function showProject(i){const p=projects[i];document.querySelector('#project-detail').innerHTML='<div class="case-title"><span class="work-category">'+p.type+'</span><h2 id="detail-title">'+p.name+'</h2><p>'+p.description+'</p></div><div class="case-grid"><div><h3>The problem</h3><p>'+p.problem+'</p></div><div><h3>My implementation</h3><p>'+p.implementation+'</p></div></div><div class="diagram"><div class="diagram-label">ARCHITECTURE <span>Select a component</span></div><div class="nodes" style="--node-count:'+p.nodes.length+'">'+p.nodes.map((n,j)=>'<button class="node" data-node="'+j+'" aria-pressed="'+(j===0)+'"><span>'+n[0]+'</span>'+n[1]+'</button>').join('')+'</div></div><div class="node-info" aria-live="polite"><b>'+p.nodes[0][1]+'</b><span>'+p.nodes[0][2]+'</span></div><div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'+renderProjectProof(p.id)+'<div class="case-actions">'+(p.link?'<a class="pill dark" href="'+p.link+'" target="_blank" rel="noopener">View source code</a>':'<a class="pill dark" href="mailto:sriramgg.cloud@gmail.com?subject='+encodeURIComponent('Project walkthrough: '+p.name)+'">Request walkthrough</a>')+'<small>Illustrative architecture, not a live service.</small></div>';
const info=projectDialog.querySelector('.node-info');projectDialog.querySelectorAll('.node').forEach(b=>b.onclick=()=>{projectDialog.querySelectorAll('.node').forEach(n=>n.setAttribute('aria-pressed',n===b));const n=p.nodes[+b.dataset.node];info.innerHTML='<b>'+n[1]+'</b><span>'+n[2]+'</span>'});
projectDialog.showModal();document.body.classList.add('modal-open');}
gallery.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b)showProject(+b.dataset.project)});
document.querySelector('#evidence').addEventListener('click',e=>{const b=e.target.closest('[data-evidence-project]');if(b)showProject(+b.dataset.evidenceProject)});
function openBrief(){briefDialog.showModal();document.body.classList.add('modal-open')}
document.querySelector('#recruiter').onclick=openBrief;document.querySelector('#recruiter-mobile').onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');openBrief()};
[projectDialog,briefDialog].forEach(d=>{d.querySelector('.close-dialog').onclick=()=>d.close();d.addEventListener('close',()=>document.body.classList.remove('modal-open'));d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
// Capability studio: one engineering workflow, four evidence-backed disciplines.
const capabilities=[
{label:'Cloud architecture',sub:'Provision & isolate',symbol:'◇',headline:'Design the foundation.',description:'Build repeatable infrastructure with clear network boundaries, resource organization and monitoring considerations.',tools:['Azure VMs','Virtual Network','Subnets','NSG','Terraform','Azure Monitor'],focus:['Infrastructure as code and reproducible provisioning','Network segmentation and traffic controls','Monitoring dashboards, alerts and troubleshooting'],proof:0,proofName:'Azure Infrastructure Automation',visual:'cloud'},
{label:'Delivery automation',sub:'Build & release',symbol:'⇄',headline:'Make delivery repeatable.',description:'Version-controlled automation that packages, validates and prepares software for consistent releases.',tools:['Git','GitHub Actions','Azure DevOps','YAML','Docker','Kubernetes','AKS'],focus:['Container image packaging and versioning','Pipeline testing and security scanning','Rolling updates, health checks and scaling concepts'],proof:1,proofName:'Cloud-Native GitOps Engine',visual:'delivery'},
{label:'Operations & quality',sub:'Validate & observe',symbol:'⌁',headline:'Engineer for reliability.',description:'Use disciplined checks, Linux and networking fundamentals, logs and test results to isolate problems and improve delivery confidence.',tools:['Linux','TCP/IP','DNS','Azure Log Analytics','Azure Monitor','Postman','MySQL','Pytest','Ruff','Bandit','pip-audit'],focus:['Understand build failures and dependency issues','Automated quality gates and security checks','Inspect logs, network paths and service health; test REST endpoints and query MySQL'],proof:2,proofName:'Azure DevOps CI Pipeline',visual:'ops'},
{label:'Applied AI & APIs',sub:'Build & integrate',symbol:'✳',headline:'Turn intelligence into services.',description:'Combine Python backend engineering, ML pipelines and uncertainty-aware workflows with API-driven integrations.',tools:['Python','FastAPI','REST APIs','Scikit-learn','NLP','MLflow','WebSocket'],focus:['Build API interfaces for ML predictions','Data preprocessing and experiment tracking','Human escalation and uncertainty-aware design'],proof:3,proofName:'JobGuard AI',visual:'ai'}
];
const capNav=document.querySelector('#capability-nav'), capDetail=document.querySelector('#capability-detail');let capActive=0;
function renderCapability(i,focus=false){capActive=i;const c=capabilities[i];capNav.innerHTML=capabilities.map((x,j)=>'<button role="tab" id="cap-tab-'+j+'" aria-controls="capability-detail" aria-selected="'+(i===j)+'" tabindex="'+(i===j?0:-1)+'" data-cap="'+j+'"><span class="cap-symbol">'+x.symbol+'</span><span><strong>'+x.label+'</strong><small>'+x.sub+'</small></span><span class="cap-selector" aria-hidden="true">↗</span></button>').join('');capDetail.setAttribute('aria-labelledby','cap-tab-'+i);capDetail.innerHTML='<div class="cap-content"><span class="cap-label">'+c.label.toUpperCase()+'</span><h3>'+c.headline+'</h3><p>'+c.description+'</p><div class="cap-tools">'+c.tools.map(t=>'<span>'+t+'</span>').join('')+'</div><ul class="cap-focus">'+c.focus.map(f=>'<li>'+f+'</li>').join('')+'</ul><button class="cap-proof" data-proof="'+c.proof+'">View project evidence <strong>'+c.proofName+'</strong></button></div><div class="cap-visual '+c.visual+'" aria-hidden="true"><div class="cap-orbit orbit-one"></div><div class="cap-orbit orbit-two"></div><div class="cap-core">'+c.symbol+'</div><div class="cap-satellite sat-top"></div><div class="cap-satellite sat-bottom"></div><div class="cap-satellite sat-left"></div><div class="cap-satellite sat-right"></div></div>';if(focus)capNav.querySelector('[data-cap="'+i+'"]').focus()}
capNav.addEventListener('click',e=>{const b=e.target.closest('[data-cap]');if(b)renderCapability(+b.dataset.cap,true)});
capNav.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();let i=e.key==='Home'?0:e.key==='End'?capabilities.length-1:(capActive+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+capabilities.length)%capabilities.length;renderCapability(i,true)});
capDetail.addEventListener('click',e=>{const b=e.target.closest('[data-proof]');if(b)showProject(+b.dataset.proof)});
renderCapability(0);
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
document.querySelector('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('sriramgg.cloud@gmail.com');document.querySelector('#copy-msg').textContent='Email copied.'}catch{document.querySelector('#copy-msg').textContent='sriramgg.cloud@gmail.com'}};
// Original real-time particle sculpture. Pure canvas with deterministic geometry and three morph states.
const canvas=document.querySelector('#art'),ctx=canvas.getContext('2d'), visual=document.querySelector('#visual');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W=0,H=0,dpr=1,scene=0,last=0,phase=1,pointer={x:0,y:0},frame=0,model=[],from=[],smoothX=0,smoothY=0;
const N=2600, golden=Math.PI*(3-Math.sqrt(5));
function coords(i,mode){const t=i/(N-1),a=i*golden, v=i%44/44*Math.PI*2;if(mode===0){const u=t*2-1,r=Math.sqrt(Math.max(0,1-u*u));const band=0.78+0.20*Math.sin(a*2.3)+.10*Math.cos(i*.29);return [r*Math.cos(a)*band*1.12,u*band*.96,r*Math.sin(a)*band]}if(mode===1){const ring=Math.floor(i/(N/5)),k=(i%(N/5))/(N/5),th=k*Math.PI*2*6;const x=(ring-2)*.36+.12*Math.cos(th),rad=.35+.08*Math.sin(k*32);return [x,Math.cos(th)*rad,Math.sin(th)*rad+.16*Math.sin(ring*1.4)]}const u=t*Math.PI*2*2, r=.68+.20*Math.cos(3*u),cx=r*Math.cos(2*u),cy=r*Math.sin(2*u),cz=.27*Math.sin(3*u),tube=.13+.05*Math.sin(a*3);return [cx+tube*Math.cos(v)*Math.cos(2*u),cy+tube*Math.cos(v)*Math.sin(2*u),cz+tube*Math.sin(v)]}
function create(mode){return Array.from({length:N},(_,i)=>coords(i,mode))}
model=create(0);from=model.map(a=>a.slice());
function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.8);W=r.width;H=r.height;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(reduce)draw(0)}
new ResizeObserver(resize).observe(canvas);resize();
const scenes=[['Cloud topology','A spatial network of connected infrastructure.'],['Delivery pipeline','A sequence of automated delivery stages.'],['Intelligence loop','A continuous feedback system for learning and review.']];
document.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>{const next=+b.dataset.scene;if(next===scene)return;from=model.map(a=>a.slice());model=create(next);scene=next;phase=0;document.querySelectorAll('[data-scene]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelector('#scene-title').textContent=scenes[next][0];document.querySelector('#scene-caption').textContent=scenes[next][1];if(reduce){phase=1;draw(0)}});
visual.addEventListener('pointermove',e=>{const b=visual.getBoundingClientRect();pointer.x=(e.clientX-b.left)/b.width-.5;pointer.y=(e.clientY-b.top)/b.height-.5});
visual.addEventListener('pointerleave',()=>{pointer.x=pointer.y=0});
function draw(now){if(!W||!H)return;const elapsed=reduce?0:now*.00028;phase=Math.min(1,phase+.022);const f=phase*phase*(3-2*phase);smoothX+=(pointer.x-smoothX)*.07;smoothY+=(pointer.y-smoothY)*.07;ctx.clearRect(0,0,W,H);ctx.fillStyle='#141a12';ctx.fillRect(0,0,W,H);const centerX=W*.51, centerY=H*.44;const glow=ctx.createRadialGradient(centerX,centerY,8,centerX,centerY,Math.max(W,H)*.52);glow.addColorStop(0,'#34452b');glow.addColorStop(.55,'#202b1b');glow.addColorStop(1,'#10150e');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
ctx.strokeStyle='#94a97b18';ctx.lineWidth=1;for(let x=14;x<W;x+=28){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=14;y<H;y+=28){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
const ay=elapsed+smoothX*1.65,ax=-.22+smoothY*1.4,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),scale=Math.min(W*.34,H*.43);
const points=[];for(let i=0;i<N;i++){const a=from[i],b=model[i];let x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,z=a[2]+(b[2]-a[2])*f;const rx=x*cy-z*sy,rz=x*sy+z*cy,ry=y*cx-rz*sx,zz=y*sx+rz*cx;const p=2.9/(2.9-zz);points.push([centerX+rx*scale*p,centerY+ry*scale*p,zz,p,i])}
points.sort((a,b)=>a[2]-b[2]);const hue=scene===0?76:scene===1?181:291;ctx.globalCompositeOperation='lighter';for(const p of points){const alpha=.20+(p[2]+1)*.24,r=Math.max(.65,1.24*p[3]);const s=scene===0?66:63;ctx.fillStyle='hsla('+hue+','+s+'%,'+(46+(p[2]+1)*17)+'%,'+Math.max(.10,alpha)+')';ctx.beginPath();ctx.arc(p[0],p[1],r,0,Math.PI*2);ctx.fill()}ctx.globalCompositeOperation='source-over';
ctx.strokeStyle='#bbd98c40';ctx.lineWidth=1;const ring=Math.min(W*.38,H*.45);ctx.beginPath();ctx.ellipse(centerX,centerY,ring,ring*.8,-.35,0,2*Math.PI);ctx.stroke();
if(!reduce)frame=requestAnimationFrame(draw)}
if(!reduce)frame=requestAnimationFrame(draw);else draw(0);


// A continuous, palette-aware signal field: shared motion on the page and opaque sections.
const ambientMotion=matchMedia('(prefers-reduced-motion: reduce)');
const ambientLayers=[];
let ambientPaused=ambientMotion.matches,ambientRAF=0,ambientClock=0,ambientLast=0,ambientPaint=0,ambientScroll=window.scrollY;
const fieldPointer={x:.5,y:.5,sx:.5,sy:.5};
const toggleAmbient=document.querySelector('#ambient-toggle');
function addField(canvas,kind,section=null){
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const layer={canvas,ctx,kind,section,w:0,h:0,visible:!section};
  ambientLayers.push(layer);
  return layer;
}
const paperField=addField(document.querySelector('#ambient'),'paper');
for(const [selector,kind] of [['.band','band'],['.skills-section','dark'],['.contact','dark']]){
  const section=document.querySelector(selector);
  if(!section)continue;
  const canvas=document.createElement('canvas');
  canvas.className='section-ambient';canvas.setAttribute('aria-hidden','true');
  section.prepend(canvas);
  addField(canvas,kind,section);
}
function fitField(layer){
  const b=layer.canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5);
  layer.w=b.width;layer.h=b.height;
  layer.canvas.width=Math.round(b.width*dpr);layer.canvas.height=Math.round(b.height*dpr);
  layer.ctx.setTransform(dpr,0,0,dpr,0,0);
  paintField(layer,ambientClock);
}
// Compact, high-contrast infrastructure pictograms drawn directly on the canvas.
function paintInfraIcon(ctx,type,x,y,size,dark,opacity){
  ctx.save();ctx.translate(x,y);ctx.scale(size/24,size/24);ctx.globalAlpha=opacity;
  ctx.beginPath();ctx.arc(0,0,13,0,Math.PI*2);
  ctx.fillStyle=dark?'rgba(24,36,20,.94)':'rgba(241,240,233,.94)';ctx.fill();
  ctx.strokeStyle=dark?'#a8ba78':'#75834f';ctx.lineWidth=1.85;ctx.lineCap='round';ctx.lineJoin='round';
  const line=(...points)=>{ctx.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1])};
  ctx.beginPath();
  switch(type){
    case 0: // cloud
      ctx.moveTo(-7,6);ctx.bezierCurveTo(-13,6,-13,-3,-7,-3);ctx.bezierCurveTo(-6,-11,4,-11,6,-4);
      ctx.bezierCurveTo(12,-5,14,6,7,6);ctx.closePath();break;
    case 1: // stacked server rack
      ctx.rect(-9,-8,18,7);ctx.rect(-9,1,18,7);
      line(-6,-4,-4,-4);line(1,-4,6,-4);line(-6,5,-4,5);line(1,5,6,5);break;
    case 2: // container / package
      line(0,-9,9,-4,9,5,0,10,-9,5,-9,-4,0,-9);
      line(-9,-4,0,1,9,-4);line(0,1,0,10);line(-4,-6,4,-1);break;
    case 3: // database cylinder
      ctx.ellipse(0,-7,8,3.5,0,0,Math.PI*2);
      ctx.moveTo(-8,-7);ctx.lineTo(-8,6);ctx.ellipse(0,6,8,3.5,0,Math.PI,0,true);ctx.lineTo(8,-7);
      ctx.moveTo(-8,-.5);ctx.ellipse(0,-.5,8,3.5,0,Math.PI,0,true);break;
    case 4: // network topology
      line(-7,-4,0,5,7,-4);line(-7,-4,7,-4);
      for(const [nx,ny] of [[-7,-5],[7,-5],[0,7]]){ctx.moveTo(nx+3,ny);ctx.arc(nx,ny,3,0,Math.PI*2)}
      break;
    case 5: // load balancer
      ctx.rect(-3,-10,6,5);ctx.rect(-10,5,6,5);ctx.rect(4,5,6,5);
      line(0,-5,0,0,-7,0,-7,5);line(0,0,7,0,7,5);break;
  }
  ctx.stroke();ctx.restore();
}
function paintField(layer,clock){
  const {ctx,w,h,kind}=layer;if(!w||!h)return;
  const dark=kind==='dark',strip=kind==='band';
  const phase=clock*.00029+ambientScroll*.0007;
  const count=strip?4:Math.min(13,Math.max(7,Math.round(h/66)));
  const amplitude=strip?Math.min(18,h*.12):Math.min(68,h*.12);
  const scrollPhase=layer.section?layer.section.offsetTop*.00055:0;
  const drift=(fieldPointer.sx-.5)*.3;
  const yAt=(x,k)=>h*(.05+(k/(count-1))*.90)+Math.sin(x*.004+phase+k*.37+scrollPhase+drift)*amplitude+Math.cos(x*.0072-phase*.7+k*.30+scrollPhase)*amplitude*.25;
  ctx.clearRect(0,0,w,h);
  const gx=w*(.62+.12*Math.sin(phase*.72)),gy=h*(.40+.15*Math.cos(phase*.58)+(fieldPointer.sy-.5)*.08);
  const glow=ctx.createRadialGradient(gx,gy,0,gx,gy,Math.max(w*.48,h*.52));
  glow.addColorStop(0,dark?'rgba(184,215,91,.10)':strip?'rgba(144,162,75,.09)':'rgba(191,211,101,.15)');
  glow.addColorStop(1,dark?'rgba(184,215,91,0)':'rgba(144,162,75,0)');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  ctx.lineWidth=dark?1:.8;
  const step=w<600?12:18;
  for(let k=0;k<count;k++){
    ctx.beginPath();
    for(let x=-step;x<=w+step;x+=step){
      const y=yAt(x,k);if(x===-step)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.strokeStyle=dark?'rgba(183,208,123,'+(0.085+(k%3)*.035)+')':'rgba(103,124,54,'+((strip?.075:.10)+(k%3)*.028)+')';
    ctx.stroke();
  }
  // Route a small number of evenly distributed cloud icons along existing curves.
  const signals=strip?3:w<600?5:6;
  const iconSize=strip?17:w<600?19:22;
  const pad=iconSize*1.1;
  for(let n=0;n<signals;n++){
    const k=Math.floor((n+.5)*count/signals);
    const progress=((clock*(.032+n%3*.005)/(w+2*pad)+n*.181+scrollPhase*.12)%1+1)%1;
    const x=progress*(w+2*pad)-pad,y=yAt(x,k);
    const fade=Math.max(0,Math.min(1,(x+pad)/pad,(w+pad-x)/pad));
    paintInfraIcon(ctx,(n+(strip?2:0))%6,x,y,iconSize,dark,fade);
  }
}
function drawFields(t){
  if(ambientPaused||document.hidden){ambientRAF=0;return}
  if(!ambientLast)ambientLast=t;
  ambientClock+=Math.min(50,t-ambientLast);ambientLast=t;
  if(t-ambientPaint>=32){
    ambientPaint=t;
    fieldPointer.sx+=(fieldPointer.x-fieldPointer.sx)*.06;fieldPointer.sy+=(fieldPointer.y-fieldPointer.sy)*.06;
    for(const layer of ambientLayers)if(layer.visible)paintField(layer,ambientClock);
  }
  ambientRAF=requestAnimationFrame(drawFields);
}
function syncFieldMotion(){
  cancelAnimationFrame(ambientRAF);ambientRAF=0;ambientLast=0;
  if(toggleAmbient)toggleAmbient.textContent=ambientPaused?'Resume background motion':'Pause background motion';
  if(ambientPaused){for(const layer of ambientLayers)paintField(layer,ambientClock)}
  else if(!document.hidden)ambientRAF=requestAnimationFrame(drawFields);
}
const fieldResize=new ResizeObserver(entries=>{
  for(const entry of entries){const layer=ambientLayers.find(l=>l.canvas===entry.target);if(layer)fitField(layer)}
});
for(const layer of ambientLayers){fitField(layer);fieldResize.observe(layer.canvas)}
const fieldVisibility=new IntersectionObserver(entries=>{
  for(const entry of entries){const layer=ambientLayers.find(l=>l.section===entry.target);if(layer){layer.visible=entry.isIntersecting;if(layer.visible&&ambientPaused)paintField(layer,ambientClock)}}
},{rootMargin:'80px'});
for(const layer of ambientLayers)if(layer.section)fieldVisibility.observe(layer.section);
window.addEventListener('pointermove',event=>{if(event.pointerType==='mouse'){fieldPointer.x=event.clientX/Math.max(1,innerWidth);fieldPointer.y=event.clientY/Math.max(1,innerHeight)}},{passive:true});
function updateScroll(){
  ambientScroll=window.scrollY;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  document.querySelector('.scroll-progress').style.transform='scaleX('+(max>0?Math.min(1,ambientScroll/max):0)+')';
}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();
if(toggleAmbient)toggleAmbient.addEventListener('click',()=>{ambientPaused=!ambientPaused;syncFieldMotion()});
ambientMotion.addEventListener('change',event=>{ambientPaused=event.matches;syncFieldMotion()});
document.addEventListener('visibilitychange',syncFieldMotion);
syncFieldMotion();
