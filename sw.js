// 카톡 등에서 '공유 → 탑텐'으로 온 사진·PDF를 이 기기 안에만 잠깐 담아 두고 청구서 화면을 연다. (화면 저장·오프라인 기능은 일부러 안 넣음: 새 버전이 늦게 뜨는 일 방지)
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="POST"||u.origin!==location.origin||!u.pathname.endsWith("/share-target"))return;
  e.respondWith((async()=>{let q="?share=1";
    try{const fs=(await e.request.formData()).getAll("files").filter(f=>f instanceof File&&f.size),c=await caches.open("ttShare"),t=Date.now();
      if(!fs.length)q="?share=0";
      for(let i=0;i<fs.length;i++)await c.put(new Request(`./shared/${t}_${String(i).padStart(3,"0")}`),new Response(fs[i],{headers:{"Content-Type":fs[i].type||"application/octet-stream","X-Name":encodeURIComponent(fs[i].name||"")}}))}
    catch{q="?share=0"}
    return Response.redirect("./"+q,303)})())});
