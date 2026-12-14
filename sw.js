// Service worker: installable app + push notifications for +1.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'קיבלת ⁦+1⁩! 🎉',{body:d.body||'',icon:'icon-192.png?v=2',badge:'icon-192.png?v=2',tag:d.tag||'plus',lang:'he',dir:'rtl',data:{url:d.url||'#home'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const raw=(e.notification.data&&e.notification.data.url)||'#home';const url=new URL(raw.replace(/^\//,''),self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c){c.navigate&&c.navigate(url).catch(()=>{});return c.focus()}}
    return self.clients.openWindow(url);
  }));
});
