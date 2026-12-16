(function(){
"use strict";
const status=document.getElementById("newsStatus"),grid=document.getElementById("newsGrid"),article=document.getElementById("newsArticle"),filters=document.getElementById("newsCategoryFilters");
const CATEGORIES=["Semua","DRW Skincare","Nasional","Internasional","Ekonomi & Bisnis","Olahraga","Teknologi","Hiburan","Lifestyle","Pendidikan","Otomotif"];
const esc=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const number=n=>new Intl.NumberFormat("id-ID").format(Math.max(0,Number(n)||0));
function date(s){return s?new Date(s).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):""}
async function registerView(db,slug,current){
 const key="drw-news-view:"+slug;
 try{if(sessionStorage.getItem(key))return current}catch(_){}
 try{const {data,error}=await db.rpc("increment_news_view",{p_slug:slug});if(error)throw error;try{sessionStorage.setItem(key,"1")}catch(_){}return Number(data)||current+1}catch(error){console.warn("Jumlah tayangan berita belum dapat diperbarui:",error);return current}
}
function renderFilters(active){
 if(!filters)return;
 filters.hidden=false;
 filters.innerHTML=CATEGORIES.map(c=>'<button type="button" class="news-category-filter'+(c===active?' active':'')+'" data-category="'+esc(c)+'" aria-pressed="'+(c===active?'true':'false')+'">'+esc(c)+'</button>').join("");
}
function renderList(data,active){
 const rows=active==="Semua"?data:data.filter(n=>n.category===active);
 renderFilters(active);
 if(!rows.length){grid.innerHTML='<p class="news-empty">Belum ada berita dalam kategori '+esc(active)+'.</p>';return}
 grid.innerHTML=rows.map(n=>'<article class="news-card">'+(n.cover_image_url?'<img loading="lazy" decoding="async" src="'+esc(n.cover_image_url)+'" alt="'+esc(n.title)+'">':'<div class="news-placeholder"></div>')+'<div class="news-card-body"><div class="news-meta">'+esc(n.category)+' · '+date(n.published_at)+'</div><h2>'+esc(n.title)+'</h2><p>'+esc(n.excerpt||"")+'</p><div class="news-view-count"><span aria-hidden="true">◉</span> '+number(n.views_count)+' kali dilihat</div><a class="news-read" href="news.html?slug='+encodeURIComponent(n.slug)+'">Baca selengkapnya →</a></div></article>').join("");
}
async function start(){
 try{
  const wait=()=>new Promise((resolve,reject)=>{if(window.DRW_SUPABASE)return resolve(window.DRW_SUPABASE);const t=setTimeout(()=>reject(new Error("Koneksi berita belum siap. Muat ulang halaman.")),12000);window.addEventListener("drwSupabaseReady",()=>{clearTimeout(t);resolve(window.DRW_SUPABASE)}, {once:true})});
  const db=await wait(),slug=new URLSearchParams(location.search).get("slug");
  if(slug){
   if(filters)filters.hidden=true;
   const {data,error}=await db.from("news").select("title,slug,category,excerpt,content,source_url,cover_image_url,published_at,views_count").eq("slug",slug).eq("is_published",true).maybeSingle();
   if(error)throw error;if(!data)throw new Error("Berita tidak ditemukan atau belum diterbitkan.");
   const views=await registerView(db,slug,data.views_count);
   grid.hidden=true;article.hidden=false;status.textContent="";
   article.innerHTML='<a class="news-back" href="news.html">← Kembali ke semua berita</a>'+(data.cover_image_url?'<img src="'+esc(data.cover_image_url)+'" alt="'+esc(data.title)+'">':"")+'<div class="news-meta">'+esc(data.category)+' · '+date(data.published_at)+' · <span class="news-view-count"><span aria-hidden="true">◉</span> '+number(views)+' kali dilihat</span></div><h1>'+esc(data.title)+'</h1><p>'+esc(data.excerpt||"")+'</p><div class="article-content">'+esc(data.content)+'</div>'+(data.source_url?'<p class="news-source">Sumber / referensi: <a href="'+esc(data.source_url)+'" target="_blank" rel="noopener noreferrer">Baca sumber asli</a></p>':"");
   document.title=data.title+" | DRW Skincare";return;
  }
  const {data,error}=await db.from("news").select("title,slug,category,excerpt,cover_image_url,published_at,views_count").eq("is_published",true).order("published_at",{ascending:false}).limit(100);
  if(error)throw error;
  if(!data.length){status.textContent="Belum ada berita yang diterbitkan. Nantikan kabar terbaru dari DRW Skincare.";return}
  status.textContent="Pilih kategori untuk membaca berita sesuai minat Anda.";
  renderList(data,"Semua");
  filters?.addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(btn)renderList(data,btn.dataset.category)});
 }catch(e){status.textContent=e.message||"Berita belum dapat dimuat."}
}
start();
})();