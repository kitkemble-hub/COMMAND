self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let payload={}
 try{payload=event.data.json()}catch{}
 event.waitUntil(self.registration.showNotification('COMMAND',{
  body:payload?.body||'Open COMMAND to review your reminders.',
  tag:payload?.tag||'command',icon:new URL('192.png',self.registration.scope).href,
  requireInteraction:true,renotify:false
 }))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
 const scope=self.registration.scope
 const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true})
 const tab=tabs.find(t=>t.url.startsWith(scope))
 if(tab)return tab.focus()
 return self.clients.openWindow(scope)
 })())
})
