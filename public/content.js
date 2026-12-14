/* =====================================================================
   SITE CONTENT: edit this file to update the portfolio.
   Everything on the page (projects, lab, skills, jobs, resume link) comes
   from here, so you rarely need to touch index.html.

   Add a recorded project: copy one line in `work`, then change
     t = title, d = one-line description, k = tags, w = where you built it,
     c = icon (twin, vr, ad, home, body, face), v = YouTube video id
     (the part after youtu.be/), f = filter (twin, xr, web, omni),
     g = two poster colours.
   Ship a lab project: set s:'b' or 'n', change st (status text), and add
     demo:'https://...' and/or code:'https://github.com/...' links.
   ===================================================================== */
window.SITE={
 careerStart:'2018-06',   // first job (year-month): years of experience on the site are counted from this
 resumeUrl:'https://drive.google.com/drive/folders/1F3OSM--NB4j9tcDJS7rce2H9XrrIjCSU?usp=drive_link',
 work:[
 {t:'Wind farm digital twin + remote assist',d:'Turbine parameters update from IoT data, with a remote-assist channel between an expert and the field engineer.',k:['Unity','IoT','Remote assist'],w:'Happiest Minds',c:'twin',v:'SzXO6pOo1iQ',f:'twin',g:'#0a7c8c,#063b46'},
 {t:'Multiplayer VR car showroom',d:'Shared VR showroom where customers and staff meet as avatars around the car.',k:['Meta Quest','Photon','Meta Avatars SDK'],w:'Happiest Minds',c:'vr',v:'YCNGchoezlE',f:'xr',g:'#ff5a36,#8a2614'},
 {t:'VR ad measurement',d:'Checks whether each in-VR ad impression is viewable under the Open Measurement standard and writes the results as JSON.',k:['Unity','VR','Analytics'],w:'Happiest Minds',c:'ad',v:'uFLJvtTv4ms',f:'xr',g:'#3a4f9a,#18224d'},
 {t:'Web-based interior design',d:'Vendor and customer design a room together in the browser, with voice and real-time sync of every change.',k:['WebGL','Real-time sync','Voice'],w:'Happiest Minds',c:'home',v:'lv3fJFOz2ec',f:'web',g:'#b4801e,#5a3d08'},
 {t:'Pose estimation into Unity',d:'PoseNet tracks body joints in the browser and streams them live into Unity to drive a character.',k:['PoseNet','Unity','Computer vision'],w:'Happiest Minds',c:'body',v:'zFnUQ03W8aM',f:'web',g:'#2f8a57,#12452a'},
 {t:'Audio2Face',d:'Speech-driven facial animation using NVIDIA Omniverse Audio2Face.',k:['Omniverse','Audio2Face'],w:'Personal R&D',c:'face',v:'oCHB3eFnsY4',f:'omni',g:'#5b8c1a,#2a420a'},
 {t:'Audio2Gesture',d:'Body gestures generated from voice with Omniverse Audio2Gesture. Solo build in one week.',k:['Omniverse','Audio2Gesture'],w:'Personal R&D',c:'body',v:'XhDsG4FqAxY',f:'omni',g:'#5b8c1a,#2a420a'},
 {t:'Audio2Face on an Unreal MetaHuman',d:'Audio2Face animation applied to an Unreal Engine MetaHuman character.',k:['Omniverse','Unreal','MetaHuman'],w:'Personal R&D',c:'face',v:'oSJs3vvI5Uo',f:'omni',g:'#4b4b4b,#151515'},
 {t:'MetaHuman Live Link at runtime',d:'Omniverse Audio2Face streaming to an Unreal MetaHuman at runtime through Live Link.',k:['Omniverse','Unreal','Live Link'],w:'Personal R&D',c:'face',v:'cRzWtYasrMk',f:'omni',g:'#4b4b4b,#151515'}
],
 filters:[['all','All'],['twin','Digital twin'],['xr','VR / XR'],['web','Web & vision'],['omni','Omniverse & Unreal']],
 lab:[
 {t:'Dream house builder',s:'b',st:'Building now',d:'Upload or trace a floor plan, raise it into 3D, furnish and walk through it, then export a PDF with views, rooms and an estimated cost. Unity WebGL.'},
 {t:'Wind turbine digital twin',s:'b',st:'Building now',d:'Real Kelmarsh wind farm SCADA data over MQTT and OPC UA, shown in a Unity WebGL dashboard and in NVIDIA Omniverse with a Python Kit extension.'},
 {t:'CAD-to-USD asset pipeline',s:'n',st:'Next',d:'Python tool on the OpenUSD API that turns heavy CAD and FBX models into optimized, simulation-ready USD with instancing, materials, metadata and LODs.'},
 {t:'VR safety training module',s:'n',st:'Planned',d:'Meta Quest procedure training with step checks, scoring and a desktop WebGL mode you can try in the browser.'},
 {t:'AI guide in every demo',s:'n',st:'Planned',d:'An on-screen assistant that walks visitors through each demo with voice, scripted first, then live Q&A.'}
],
 skills:[
 ['Engines & languages',['Unity3D','C#','Python','Unreal Engine (MetaHuman, Live Link)']],
 ['XR',['Meta Quest 2/3','XR Interaction Toolkit','AR Foundation','ARCore','ARKit','Vuforia','Meta Avatars SDK','Photon']],
 ['Digital twin & OpenUSD',['NVIDIA Omniverse','OpenUSD','Nucleus','Isaac Sim','Audio2Face','Azure Digital Twins','CAD-to-USD']],
 ['Performance & graphics',['WebGL optimization','Addressables','Sprite atlases','Brotli','Shader Graph','Profiling']],
 ['Integrations & AI',['REST APIs','WebRTC (Agora)','Convai SDK','PoseNet / MoveNet','GitHub Copilot','Cursor']],
 ['Ways of working',['Team leadership','Code reviews','Sprint planning','Agile / Scrum','Git','JIRA']]
],
 jobs:[
 {w:'Jun 2022 – Present',t:'Module Lead – Unity & AR/VR Engineering',c:'Happiest Minds Technologies, Bengaluru',p:['Led Unity engineers across 7 enterprise client projects, owning architecture, code reviews and delivery.','Cut a WebGL build from 210 MB to 40 MB and its load time from 3 minutes to 15 seconds.','Built an AR wind farm digital twin, a WebGL shop-floor simulator, a multiplayer VR showroom and VR/WebGL learning platforms.','Built proof-of-concept builds for RFPs, including one for Maruti Suzuki.']},
 {w:'Jun 2019 – Jun 2022',t:'System Engineer – AR/VR Solutions',c:'Tata Consultancy Services, Gandhinagar',p:['Developed VR training simulations for oil and gas, manufacturing and medical clients.','Built a project bidding simulation, gesture-driven AR with PoseNet and MoveNet, and ARCore indoor wayfinding.']},
 {w:'Jun 2018 – Jun 2019',t:'Assistant System Engineer – Unity Developer',c:'Tata Consultancy Services, Gandhinagar',p:['Built AR/VR prototypes for onboarding and learning, and improved mobile AR frame rates.']}
]
};
