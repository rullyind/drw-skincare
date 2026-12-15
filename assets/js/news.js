(function(){
"use strict";
const status=document.getElementById("newsStatus"),grid=document.getElementById("newsGrid"),article=document.getElementById("newsArticle");
const esc=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
function date(s){return s?new Date(s).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):""}
async function start(){
 try{
  const wait=()=>new Promise((resolve,reject)=>{if(window.DRW_SUPABASE)return resolve(window.DRW_SUPABASE);const t=setTimeout(()=>reject(new Error("Koneksi berita belum siap. Muat ulang halaman.")),12000);window.addEventListener("drwSupabaseReady",()=>{clearTimeout(t);resolve(window.DRW_SUPABASE)}, {once:true})});
  const db=await wait(),slug=new URLSearchParams(location.search).get("slug");
  if(slug){
   const {data,error}=await db.from("news").select("title,slug,category,excerpt,content,source_url,cover_image_url,published_at").eq("slug",slug).eq("is_published",true).maybeSingle();
   if(error)throw error;if(!data)throw new Error("Berita tidak ditemukan atau belum diterbitkan.");
   grid.hidden=true;article.hidden=false;status.textContent="";
   article.innerHTML='<a class="news-back" href="news.html">← Kembali ke semua berita</a>'+(data.cover_image_url?'<img src="'+esc(data.cover_image_url)+'" alt="'+esc(data.title)+'">':"")+'<div class="news-meta">'+esc(data.category)+' · '+date(data.published_at)+'</div><h1>'+esc(data.title)+'</h1><p>'+esc(data.excerpt||"")+'</p><div class="article-content">'+esc(data.content)+'</div>'+(data.source_url?'<p class="news-source">Sumber / referensi: <a href="'+esc(data.source_url)+'" target="_blank" rel="noopener noreferrer">Baca sumber asli</a></p>':"");
   document.title=data.title+" | DRW Skincare";return;
  }
  const {data,error}=await db.from("news").select("title,slug,category,excerpt,cover_image_url,published_at").eq("is_published",true).order("published_at",{ascending:false}).limit(30);
  if(error)throw error;
  if(!data.length){status.textContent="Belum ada berita yang diterbitkan. Nantikan kabar terbaru dari DRW Skincare.";return}
  status.textContent="Berita terbaru DRW Skincare";
  grid.innerHTML=data.map(n=>'<article class="news-card">'+(n.cover_image_url?'<img loading="lazy" decoding="async" src="'+esc(n.cover_image_url)+'" alt="'+esc(n.title)+'">':'<div class="news-placeholder"></div>')+'<div class="news-card-body"><div class="news-meta">'+esc(n.category)+' · '+date(n.published_at)+'</div><h2>'+esc(n.title)+'</h2><p>'+esc(n.excerpt||"")+'</p><a class="news-read" href="news.html?slug='+encodeURIComponent(n.slug)+'">Baca selengkapnya →</a></div></article>').join("");
 }catch(e){status.textContent=e.message||"Berita belum dapat dimuat."}
}
start();
})();