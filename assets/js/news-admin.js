(function(){
"use strict";
const $=id=>document.getElementById(id),form=$("newsAdminForm");if(!form)return;
let editing=null;
const isNewsPage=()=>document.body.dataset.adminPage==="news"||location.hash==="#admin";
const msg=(s,ok)=>{const el=$("newsAdminMessage");el.textContent=s;el.classList.toggle("success",!!ok)};
const esc=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const number=n=>new Intl.NumberFormat("id-ID").format(Math.max(0,Number(n)||0));
function slugify(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function clearForm(){editing=null;form.reset();$("newsPublish").checked=true;$("newsSaveButton").textContent="Simpan berita";$("newsCancelEdit").hidden=true;$("newsImagePreview").hidden=true}
async function loadNews(){
 const {data,error}=await window.DRW_SUPABASE.from("news").select("*");
 if(error)throw error;
 const rows=(data||[]).sort((a,b)=>new Date(b.created_at||b.published_at||0)-new Date(a.created_at||a.published_at||0)),published=rows.filter(n=>n.is_published),totalViews=published.reduce((sum,n)=>sum+(Number(n.views_count)||0),0);
 const top=[...published].sort((a,b)=>(Number(b.views_count)||0)-(Number(a.views_count)||0)).slice(0,3);
 $("newsStats").innerHTML='<div class="news-stat-grid"><div class="news-stat"><strong>'+number(totalViews)+'</strong><span>Total tayangan</span></div><div class="news-stat"><strong>'+number(published.length)+'</strong><span>Berita terbit</span></div></div><div class="news-top-list"><strong>Berita paling banyak dibaca</strong>'+(top.length?top.map((n,i)=>'<div><span>'+(i+1)+'. '+esc(n.title)+'</span><b>'+number(n.views_count)+' tayangan</b></div>').join(""):'<p>Belum ada berita yang diterbitkan.</p>')+'</div>';
 $("newsAdminList").innerHTML=rows.map(n=>'<div class="news-admin-row"><div><strong>'+esc(n.title)+'</strong><small>'+esc(n.category)+' · '+(n.is_published?"Terbit":"Draf")+' · ◉ '+number(n.views_count)+' kali dilihat</small></div><div class="news-admin-actions"><button type="button" data-edit="'+esc(n.id)+'">Edit</button><button type="button" data-delete="'+esc(n.id)+'">Hapus</button></div></div>').join("")||'<p class="form-subtitle">Belum ada berita.</p>';
}
async function start(){
 await window.DRW_AUTH.ready;
 const user=window.DRW_AUTH.getCurrentUser();
 const role=String(user?.role||"").trim().toLowerCase();
 if(!user||role!=="admin"){msg("Akses hanya untuk admin. Status akun saat ini: "+(user?.role||"belum login")+".");form.querySelectorAll("input,textarea,select,button").forEach(x=>x.disabled=true);$("newsAdminList").textContent="Daftar berita tidak dapat dimuat karena akun belum dikenali sebagai Admin.";return}
 $("newsAdminList").textContent="Mengambil daftar berita dari database…";
 try{await loadNews()}catch(e){msg("Gagal memuat daftar berita: "+(e.message||"Periksa koneksi dan izin akses Supabase."));$("newsAdminList").textContent="Berita belum dapat dimuat. Pesan kesalahan ditampilkan di atas.";console.error("DRW news admin load:",e)}
}
form.addEventListener("submit",async e=>{
 e.preventDefault();const button=$("newsSaveButton");button.disabled=true;msg("Menyimpan berita…");
 try{
  const db=window.DRW_SUPABASE,title=$("newsTitle").value.trim(),category=$("newsCategory").value,file=$("newsCover").files[0];
  let cover=editing?.cover_image_url||null;
  if(file){
   if(!file.type.startsWith("image/"))throw new Error("Pilih file gambar yang valid.");
   if(file.size>5*1024*1024)throw new Error("Ukuran foto maksimal 5 MB.");
   const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg",path=crypto.randomUUID()+"."+ext;
   const {error:uploadError}=await db.storage.from("news-images").upload(path,file,{upsert:false,contentType:file.type});
   if(uploadError)throw uploadError;
   cover=db.storage.from("news-images").getPublicUrl(path).data.publicUrl;
  }
  const sourceRaw=$("newsSourceUrl").value.trim();let sourceUrl=null;if(sourceRaw){const parsed=new URL(sourceRaw);if(!["http:","https:"].includes(parsed.protocol))throw new Error("Tautan sumber harus menggunakan HTTP atau HTTPS.");sourceUrl=parsed.href};
  const payload={title,slug:slugify(title),category,excerpt:$("newsExcerpt").value.trim(),content:$("newsContent").value.trim(),source_url:sourceUrl,cover_image_url:cover,is_published:$("newsPublish").checked};
  if(!payload.title||!payload.content)throw new Error("Judul dan isi berita wajib diisi.");
  if(payload.is_published)payload.published_at=editing?.published_at||new Date().toISOString();
  else payload.published_at=null;
  const result=editing?await db.from("news").update(payload).eq("id",editing.id):await db.from("news").insert(payload);
  if(result.error)throw result.error;
  clearForm();await loadNews();msg("Berita berhasil disimpan.",true);
 }catch(err){msg(err.message||"Gagal menyimpan berita.")}finally{button.disabled=false}
});
$("newsAdminList").addEventListener("click",async e=>{
 const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
 try{
  if(edit){const {data,error}=await window.DRW_SUPABASE.from("news").select("*").eq("id",edit.dataset.edit).single();if(error)throw error;editing=data;$("newsTitle").value=data.title;$("newsCategory").value=["DRW Skincare","Nasional","Internasional","Ekonomi & Bisnis","Olahraga","Teknologi","Hiburan","Lifestyle","Pendidikan","Otomotif"].includes(data.category)?data.category:"DRW Skincare";$("newsExcerpt").value=data.excerpt||"";$("newsContent").value=data.content;$("newsSourceUrl").value=data.source_url||"";$("newsPublish").checked=data.is_published;$("newsSaveButton").textContent="Perbarui berita";$("newsCancelEdit").hidden=false;if(data.cover_image_url){$("newsImagePreview").src=data.cover_image_url;$("newsImagePreview").hidden=false}window.scrollTo({top:form.getBoundingClientRect().top+window.scrollY-30,behavior:"smooth"})}
  if(del&&confirm("Hapus berita ini? Tindakan ini tidak dapat dibatalkan.")){const {error}=await window.DRW_SUPABASE.from("news").delete().eq("id",del.dataset.delete);if(error)throw error;await loadNews();msg("Berita berhasil dihapus.",true)}
 }catch(err){msg(err.message)}
});
$("newsCancelEdit").addEventListener("click",clearForm);
$("newsCover").addEventListener("change",()=>{const f=$("newsCover").files[0];if(f){$("newsImagePreview").src=URL.createObjectURL(f);$("newsImagePreview").hidden=false}});
window.addEventListener("drwAuthChanged",()=>{if(isNewsPage())start()});
window.addEventListener("hashchange",()=>{if(isNewsPage())start()});
window.DRW_AUTH.ready.then(()=>{if(isNewsPage())start()});
})();