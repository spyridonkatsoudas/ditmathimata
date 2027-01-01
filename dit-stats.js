(() => {
  'use strict';
  if (document.getElementById('dit-privacy')) return;
  const id='G-ZWJJ7GDHMZ', key='dit.stats.v1', ttl=15552000;
  const host=document.createElement('div');
  host.id='dit-privacy';
  (document.querySelector('footer .wrap') || document.body).append(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`<style>
  :host{display:block;color:inherit;font:15px/1.5 system-ui,sans-serif}
  section{position:fixed;inset:auto 12px 12px;max-width:620px;margin:auto;background:#fff;color:#132b41;border:1px solid #cad6db;box-shadow:0 6px 36px #071e3633;border-radius:16px;padding:18px;z-index:2147483646;max-height:70vh;overflow:auto;text-align:left}
  p{margin:6px 0 14px}a{color:#14536d}div{display:flex;gap:10px}
  button{font:inherit;cursor:pointer;border:none;background:none;color:inherit;padding:8px 0;text-decoration:underline}
  div button{flex:1;background:#113d52;color:white;border-radius:9px;padding:11px 6px;text-decoration:none;font-weight:600}
  button:focus-visible,a:focus-visible{outline:3px solid #e39721;outline-offset:2px}
  </style><button id="manage" aria-controls="prefs">Ρυθμίσεις cookies</button>
  <section id="prefs" aria-label="Στατιστικά επισκεψιμότητας" hidden>
  <strong>Στατιστικά επισκεψιμότητας</strong>
  <p>Με την άδειά σου το ditmathimata.gr χρησιμοποιεί cookies Google Analytics για να μετρά επισκέψεις, πηγές επισκεψιμότητας, προβολές μαθημάτων και κλικ στο τηλέφωνο. Η Google λαμβάνει στοιχεία χρήσης και συσκευής για στατιστικούς σκοπούς. Δεν ενεργοποιούμε διαφημιστικές λειτουργίες.</p>
  <p>Η επιλογή σου αποθηκεύεται στη συσκευή για 6 μήνες. Μπορείς να την αλλάξεις στις «Ρυθμίσεις cookies» στο τέλος κάθε σελίδας. <a href="https://policies.google.com/technologies/partner-sites?hl=el" rel="noopener noreferrer" target="_blank">Πώς χρησιμοποιεί τα δεδομένα η Google</a></p>
  <div><button id="no">Απόρριψη</button><button id="yes">Αποδοχή</button></div></section>`;
  const el=k=>root.getElementById(k), panel=el('prefs');
  function read(){
    try{const c=JSON.parse(localStorage.getItem(key));if(c && c.until>Date.now() && typeof c.ok==='boolean')return c.ok}catch{}
    return null;
  }
  let active=false;
  function stop(){
    window['ga-disable-'+id]=true;
    for(const name of ['_ga','_ga_'+id.slice(2)])for(const domain of ['','; Domain=ditmathimata.gr'])
      document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'+domain;
    if(active)location.reload();
  }
  function start(){
    if(active||!['ditmathimata.gr','www.ditmathimata.gr'].includes(location.hostname))return;
    active=true;
    window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments)}
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    const page=new URL(location.origin+(!document.querySelector('meta[name="robots"][content*="noindex"]') && /^[a-z0-9\/-]*([.]html)?$/i.test(location.pathname)?location.pathname:'/404.html'));
    const params=new URLSearchParams(location.search);
    for(const k of ['utm_source','utm_medium','utm_campaign','utm_content']){
      const v=params.get(k);if(v && /^[a-z0-9._-]{1,80}$/i.test(v))page.searchParams.set(k,v);
    }
    let ref='';try{ref=new URL(document.referrer).origin}catch{}
    gtag('config',id,{page_location:page.href,page_referrer:ref,cookie_expires:ttl,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false});
    const script=document.createElement('script');
    script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script);
    document.addEventListener('click',e=>{if(e.target.closest?.('a[href^="tel:"]'))gtag('event','phone_click')},true);
  }
  function choose(ok){
    try{localStorage.setItem(key,JSON.stringify({ok,until:Date.now()+ttl*1000}))}catch{}
    panel.hidden=true;
    if(ok)start();else stop();
  }
  el('manage').onclick=()=>{panel.hidden=false;el('no').focus()};
  el('yes').onclick=()=>choose(true);
  el('no').onclick=()=>choose(false);
  function refresh(){
    const state=read();panel.hidden=state!==null;
    if(state===true)start();else stop();
  }
  window.addEventListener('storage',e=>{if(!e.key||e.key===key)refresh()});
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
  refresh();
})();
