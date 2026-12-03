'use strict';
(() => {
  // PWA status is deliberately separate from localStorage (the character database).
  const capable = window.isSecureContext && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol);
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const state = { registration:null, prompt:null, status:null, busy:false, message:'', reloadRequested:false, changed:false, failure:false, lastCheck:0 };
  // One release value for the UI, worker build and standalone preview.
  const RELEASE=document.querySelector('meta[name="chroniken-release"]').content;
  window.CHRONIKEN_RELEASE=RELEASE;
  document.getElementById('portal-release').textContent=RELEASE;
  const $ = id => document.getElementById(id);
  const setText = (id,text) => {const e=$(id);if(e)e.textContent=text;};
  function activateUpdate(){
    if(state.busy||!state.registration?.waiting||state.reloadRequested||!confirm('Offene Eingaben speichern und weitere App-Tabs schließen. Jetzt Update übernehmen und neu laden?'))return;
    state.reloadRequested=true;state.message='Update wird aktiviert …';updateView();
    state.registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});
  }
  function reloadPage(){if(confirm('Offene Eingaben gespeichert? Jetzt neu laden?'))location.reload();}
  function updateHome(){
    const banner=$('home-update');if(!banner)return;
    const waiting=!!state.registration?.waiting;
    banner.hidden=!(waiting||state.changed);
    if(banner.hidden)return;
    setText('home-update-title',state.changed?'Neue Version aktiv – neu laden':'Update verfügbar');
    setText('home-update-message',state.changed?'Eine neue Version wurde in einem anderen Tab aktiviert. Sichere offene Eingaben und lade die Seite neu.':state.reloadRequested?'Das Update wird aktiviert …':`Eine neue Version der Chroniken ist vollständig vorbereitet. Du nutzt gerade Version ${RELEASE}. Übernimm das Update, wenn du bereit bist. Deine gespeicherten Daten bleiben erhalten.`);
    const action=$('home-update-action');action.textContent=state.changed?'Seite neu laden':'Update übernehmen';action.disabled=state.busy||state.reloadRequested;action.onclick=state.changed?reloadPage:activateUpdate;
  }
  window.renderHomeUpdate=updateHome;
  function updateView(){
    const waiting=!!state.registration?.waiting, active=capable&&!!navigator.serviceWorker.controller;
    const ready=active&&state.status&&state.status.release===RELEASE&&state.status.total>0&&state.status.present===state.status.total&&!state.status.error;
    const connection=navigator.onLine?'Netz verfügbar (Browserstatus)':'Offline';
    const summary=!capable?'Offline-App benötigt HTTPS oder localhost':state.changed?'Neue Version aktiv – neu laden':waiting?'Update verfügbar':state.status&&state.status.release!==RELEASE?'Älteres Offline-Paket aktiv – Update prüfen':ready?'Offline-Paket bereit':state.failure?'Offline-Paket nicht bestätigt':active?'Offline-Paket prüfen':'Offline-Paket wird vorbereitet';
    setText('pwa-connection',connection+' · '+summary);
    $('pwa-statusbar').dataset.offline=String(!navigator.onLine);$('pwa-statusbar').dataset.update=String(waiting||state.changed);
    setText('pwa-summary',summary);
    setText('pwa-network',connection+' – Online bedeutet nicht zwingend Internetzugang.');
    setText('pwa-count',state.status?.total?`${state.status.present} von ${state.status.total} Dateien vorhanden · Version ${state.status.release}`:'Noch kein vollständig geprüftes Paket.');
    const progress=$('pwa-progress');if(progress){progress.max=state.status?.total||1;progress.value=state.status?.present||0;}
    setText('pwa-message',state.message);
    setText('pwa-installed',standalone()?'Du nutzt die App-Ansicht.':'Du nutzt die Browser-Ansicht.');
    for(const id of ['pwa-check','pwa-repair','pwa-update-check']){const el=$(id);if(el)el.disabled=state.busy||!capable||(id==='pwa-repair'&&(!active||!navigator.onLine||state.changed||waiting))||(id==='pwa-check'&&!active)||(id==='pwa-update-check'&&!navigator.onLine);}
    if($('pwa-install'))$('pwa-install').hidden=!state.prompt||standalone();
    if($('pwa-activate')){$('pwa-activate').hidden=!waiting;$('pwa-activate').disabled=state.busy||state.reloadRequested;}
    if($('pwa-reload'))$('pwa-reload').hidden=!state.changed;
    updateHome();
  }
  // Use MessageChannel to ask the controlling worker about its own package.
  function ask(type){return new Promise((resolve,reject)=>{
    const worker=navigator.serviceWorker.controller;if(!worker){reject(new Error('Noch kein aktiver Service Worker.'));return;}
    const channel=new MessageChannel();const timer=setTimeout(()=>{channel.port1.close();reject(new Error('Keine Antwort vom Offline-Dienst.'));},type==='REPAIR'?120000:10000);
    channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data);};
    worker.postMessage({type},[channel.port2]);
  });}
  async function inspect(type='STATUS', explicit=false){
    if(!capable||!navigator.serviceWorker.controller||state.busy)return;
    state.busy=true;if(explicit)state.message=type==='REPAIR'?'Fehlende Dateien werden ergänzt …':'Offline-Paket wird geprüft …';updateView();
    try{state.status=await ask(type);state.failure=!!state.status.error;if(state.status.error)state.message=state.status.error;else if(explicit)state.message=state.status.present===state.status.total?'Das vollständige Offline-Paket ist vorhanden.':'Das Offline-Paket ist unvollständig. Bitte online ergänzen.';}
    catch(e){state.failure=true;state.status=null;state.message=e.message;}
    finally{state.busy=false;updateView();if(state.pendingInspect){state.pendingInspect=false;inspect();}}
  }
  function watch(worker){if(!worker)return;worker.addEventListener('statechange',()=>{
    if(worker.state==='redundant'&&!state.registration?.waiting){state.failure=true;state.message='Installation nicht abgeschlossen. Prüfe Verbindung und vollständigen Upload, danach erneut nach Updates suchen.';}
    if(worker.state==='installed'){state.failure=false;state.message=state.registration?.waiting?'Eine neue Version wartet auf deine Freigabe.':'';}
    updateView();
  });}
  async function checkUpdate(explicit=false){
    if(!capable||!navigator.onLine||state.busy)return;
    state.lastCheck=Date.now();state.busy=true;if(explicit)state.message='Suche nach neuer Version …';updateView();
    try{
      if(!state.registration)await register();
      else await state.registration.update();
      if(explicit)state.message=state.registration?.waiting?'Neue Version bereit.':state.registration?.installing?'Version wird heruntergeladen.':'Prüfung abgeschlossen. Kein wartendes Update gefunden.';
    }catch(e){if(explicit)state.message='Updateprüfung nicht möglich: '+e.message;}
    finally{state.busy=false;state.pendingInspect=false;updateView();if(navigator.serviceWorker.controller)inspect();}
  }
  async function register(){
    // Relative URL/scope keeps GitHub Pages project paths working.
    state.registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
    state.registration.addEventListener('updatefound',()=>{watch(state.registration.installing);updateView();});
    watch(state.registration.installing);updateView();
  }
  async function initialize(){
    if(!capable){state.message='Die einzelne HTML-Datei bleibt eine Vorschau. Starte das ZIP-Projekt über HTTPS oder localhost für die installierbare Offline-App.';updateView();return;}
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(state.reloadRequested){location.reload();return;}
      if(state.busy){state.pendingInspect=true;} 
      if(state.status||hadController) {state.changed=true;state.message='Eine neue Version wurde aktiviert. Sichere offene Eingaben und lade die Seite neu.';}
      state.status=null;state.failure=false;updateView();inspect();
    });
    const hadController=!!navigator.serviceWorker.controller;
    try{
      // When reopening offline, use the existing registration without fetching sw.js.
      state.registration=await navigator.serviceWorker.getRegistration('./');
      if(state.registration){state.registration.addEventListener('updatefound',()=>{watch(state.registration.installing);updateView();});watch(state.registration.installing);}
      else if(navigator.onLine)await register();
      if(navigator.serviceWorker.controller)await inspect();else updateView();
      if(state.registration&&navigator.onLine)checkUpdate();
    }catch(e){state.failure=true;state.message='Offline-Dienst konnte nicht gestartet werden: '+e.message;updateView();if(navigator.serviceWorker.controller)inspect();}
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();state.prompt=e;updateView();});
  window.addEventListener('appinstalled',()=>{state.prompt=null;state.message='Die Installation wurde abgeschlossen.';updateView();});
  window.addEventListener('online',()=>{updateView();checkUpdate();});window.addEventListener('offline',updateView);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateView();if(Date.now()-state.lastCheck>300000)checkUpdate();}});
  // Check again while a visible page stays open; the browser can suspend background timers.
  if(capable)window.setInterval(()=>{if(!document.hidden&&Date.now()-state.lastCheck>=300000)checkUpdate();},60000);
  window.renderPWA=main=>{
    main.innerHTML=`<div class="page-head"><div class="eyebrow">Version ${RELEASE} · Progressive Web App</div><h1>Dein Archiv, überall.</h1><p>Installiere die Chroniken auf deinem Gerät und bereite dein nächstes Abenteuer auch ohne Internet vor.</p></div><div class="pwa-panel"><article class="card"><div class="pwa-identity"><img src="assets/app/icon-192.png" alt="Elfisches App-Wappen"><div><h2>App installieren</h2><p id="pwa-installed"></p></div></div><button id="pwa-install" class="primary" hidden>App installieren</button><details open><summary>iPhone / iPad (Safari)</summary><p>Teilen → Zum Home-Bildschirm → Hinzufügen. Falls angezeigt, „Als Web-App öffnen“ aktivieren.</p></details><details><summary>Android (Chrome)</summary><p>Browser-Menü → App installieren oder Zum Startbildschirm hinzufügen.</p></details><details><summary>MacBook / Windows</summary><p>Chrome oder Edge: Installationssymbol bzw. Browser-Menü. macOS Safari: Ablage → Zum Dock hinzufügen.</p></details><p class="muted small">Die verfügbaren Optionen hängen von Browser und Betriebssystem ab. Installation ersetzt keine Sicherung.</p></article><article class="card"><h2>Offline-Paket</h2><p id="pwa-summary" role="status"></p><p id="pwa-network" class="muted small"></p><progress id="pwa-progress" max="1" value="0" aria-label="Offline-Paket"></progress><p id="pwa-count"></p><div class="pwa-actions"><button id="pwa-check">Paket prüfen</button><button id="pwa-repair">Fehlende Dateien ergänzen</button></div><p>Regeln, Lexika, Charaktertest, Charaktervergleich und Spielwerkzeuge funktionieren nach vollständigem Download ohne Netzwerk. Externe Quellenlinks brauchen Internet.</p></article><article class="card"><h2>Neue Versionen</h2><p>Updates werden im Hintergrund vorbereitet, aber ein laufendes Spiel wird nicht absichtlich automatisch neu geladen.</p><div class="pwa-actions"><button id="pwa-update-check">Nach Updates suchen</button><button id="pwa-activate" class="primary" hidden>Update übernehmen</button><button id="pwa-reload" class="primary" hidden>Seite neu laden</button></div><p id="pwa-message" role="status" class="pwa-result muted"></p></article><article class="card"><h2>Deine Spielstände</h2><p>Offline-Dateien und lokale Portal-Daten sind getrennt. Geräte, Browser und installierte Web-Apps können unterschiedliche Speicher verwenden. Browser können Speicher bei Platzmangel oder nach dem Löschen von Websitedaten entfernen.</p><p>Sichere Lernfortschritte, Konzepte und Werkstattdaten regelmäßig als JSON. Alte Charakterdaten bleiben in der Gesamtsicherung erhalten.</p><div class="actions"><a class="button" href="#settings">Gesamtsicherung</a><a class="button" href="#tools">Werkstattsicherung</a></div></article></div>`;
    $('pwa-install').onclick=async()=>{if(!state.prompt)return;const prompt=state.prompt;state.prompt=null;try{await prompt.prompt();const choice=await prompt.userChoice;state.message=choice.outcome==='accepted'?'Installation bestätigt.':'Installation abgebrochen.';}catch(e){state.message='Installation über das Browser-Menü versuchen.';}updateView();};
    $('pwa-check').onclick=()=>inspect('STATUS',true);$('pwa-repair').onclick=()=>inspect('REPAIR',true);$('pwa-update-check').onclick=()=>checkUpdate(true);
    $('pwa-activate').onclick=activateUpdate;
    $('pwa-reload').onclick=reloadPage;
    updateView();if(capable&&navigator.serviceWorker.controller&&!state.status)inspect();
  };
  initialize();
})();
