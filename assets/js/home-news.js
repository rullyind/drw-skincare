(function(){
"use strict";
const root=document.getElementById("homeNewsPreview");if(!root)return;
const esc=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
function init(){
 const wait=()=>new Promise((resolve,reject)=>{if(window.DRW_SUPABASE)return resolve(window.DRW_SUPABASE);const t=setTimeout(()=>reject(new Error("Berita belum tersedia.")),12000);window.addEventListener("drwSupabaseReady",()=>{clearTimeout(t);resolve(window.DRW_SUPABASE)},{once:true})});
 wait().then(db=>db.from("news").select("title,slug,category,excerpt,cover_image_url,published_at").eq("is_published",true).order("published_at",{ascending:false}).limit(3))
 .then(({data,error})=>{if(error)throw error;if(!data||!data.length){root.innerHTML='<p>Berita terbaru akan segera hadir.</p>';return}
 root.innerHTML=data.map(n=>'<article class="home-news-card">'+(n.cover_image_url?'<img loading="lazy" decoding="async" src="'+esc(n.cover_image_url)+'" alt="'+esc(n.title)+'">':'')+'<div class="home-news-body"><small>'+esc(n.category)+' · '+(n.published_at?new Date(n.published_at).toLocaleDateString("id-ID"):"")+'</small><h3>'+esc(n.title)+'</h3><p>'+esc(n.excerpt||"")+'</p><a href="news.html?slug='+encodeURIComponent(n.slug)+'">Baca selengkapnya →</a></div></article>').join("")})
 .catch(e=>{root.innerHTML='<p>'+esc(e.message||"Berita belum dapat dimuat.")+'</p>'});
}
if(window.DRW_SUPABASE)init();else window.addEventListener("drwSupabaseReady",init,{once:true});
})();