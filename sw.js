// 카톡 등에서 '공유 → 탑텐'으로 온 사진·PDF를 이 기기 안에만 잠깐 담아 두고 청구서 화면을 연다. (화면 저장·오프라인 기능은 일부러 안 넣음: 새 버전이 늦게 뜨는 일 방지)
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="POST"||u.origin!==location.origin||!u.pathname.endsWith("/share-target"))return;
  // 화면부터 열고 사진은 뒤에서 받음: 다 받을 때까지 기다리면 폰에서 첫 그림(빨간 아이콘)에 멈춰 보임. 다 받으면 done_번호로 알림
  const t=Date.now(),body=e.request.formData();
  e.respondWith(Response.redirect("./?share="+t,303));
  e.waitUntil((async()=>{const c=await caches.open("ttShare");let r;
    try{const fs=(await body).getAll("files").filter(f=>f instanceof File&&f.size);
      for(let i=0;i<fs.length;i++)await c.put(`./shared/${t}_${String(i).padStart(3,"0")}`,new Response(fs[i],{headers:{"Content-Type":fs[i].type||"application/octet-stream","X-Name":encodeURIComponent(fs[i].name||"")}}));
      r={n:fs.length}}
    catch(x){r={n:0,err:String(x&&x.message||x)}}
    await c.put("./shared/done_"+t,new Response(JSON.stringify(r)))})())});
