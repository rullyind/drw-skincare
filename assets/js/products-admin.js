(function(){
"use strict";
const $=id=>document.getElementById(id),form=$("productAdminForm");if(!form)return;
let editing=null;
const esc=s=>String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const money=n=>new Intl.NumberFormat("id-ID").format(Number(n)||0);
const message=(s,ok)=>{const el=$("productAdminMessage");el.textContent=s;el.classList.toggle("success",!!ok)};
function slugify(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function resetForm(){editing=null;form.reset();$("productRating").value="0";$("productSold").value="0";$("productActive").value="true";$("productFormHeading").textContent="Tambah Produk Baru";$("productSaveButton").textContent="Simpan Produk";$("productCancelEdit").hidden=true;$("productImagePreview").hidden=true;$("productImagePreview").removeAttribute("src")}
async function loadProducts(){
 const {data,error}=await window.DRW_SUPABASE.from("products").select("*").order("created_at",{ascending:false});
 if(error)throw error;
 $("productAdminCount").textContent=(data||[]).length+" produk dikelola";
 $("productAdminList").innerHTML=(data||[]).map(p=>'<div class="product-admin-row" data-product-id="'+esc(p.id)+'"><img src="'+esc(p.image_url||"assets/images/products/product-placeholder.svg")+'" alt=""><div><strong>'+esc(p.name)+'</strong><small>'+esc(p.category)+' · '+(p.is_active?"Tampil":"Disembunyikan")+' · ★ '+Number(p.rating||0).toFixed(1)+' · '+money(p.sold_count)+' terjual</small></div><div class="product-admin-row-actions"><button type="button" data-edit="'+esc(p.id)+'">Edit</button><button type="button" data-delete="'+esc(p.id)+'">Hapus</button></div></div>').join("")||'<p class="form-subtitle">Belum ada produk tambahan.</p>';
}
async function start(){
 await window.DRW_AUTH.ready;
 const user=window.DRW_AUTH.getCurrentUser();
 $("productAdminLoading").classList.add("hidden");
 if(!user||String(user.role).toLowerCase()!=="admin"){$("productAdminDenied").classList.remove("hidden");$("productAdminView").classList.add("hidden");return}
 $("productAdminView").classList.remove("hidden");
 try{await loadProducts()}catch(e){message("Gagal memuat produk: "+(e.message||"Periksa migrasi dan izin Supabase."));}
}
form.addEventListener("submit",async e=>{
 e.preventDefault();const btn=$("productSaveButton");btn.disabled=true;message("Menyimpan produk…");
 try{
  const db=window.DRW_SUPABASE,name=$("productName").value.trim(),id=editing?.id||slugify(name),file=$("productImage").files[0];
  if(!name||!id)throw new Error("Nama produk wajib diisi.");
  let image=editing?.image_url||"";
  if(file){
   if(!/^image\/(jpeg|png|webp|avif)$/.test(file.type))throw new Error("Format foto harus JPG, PNG, WebP, atau AVIF.");
   if(file.size>5*1024*1024)throw new Error("Ukuran foto maksimal 5 MB.");
   const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
   const path=id+"/"+crypto.randomUUID()+"."+ext;
   const up=await db.storage.from("product-images").upload(path,file,{upsert:false,contentType:file.type});
   if(up.error)throw up.error;
   image=db.storage.from("product-images").getPublicUrl(path).data.publicUrl;
  }
  if(!image)throw new Error("Foto produk wajib dipilih.");
  const rating=Number($("productRating").value),sold=Number($("productSold").value);
  if(!Number.isFinite(rating)||rating<0||rating>5)throw new Error("Rating harus antara 0 sampai 5.");
  if(!Number.isInteger(sold)||sold<0)throw new Error("Jumlah terjual harus bilangan bulat minimal 0.");
  const payload={id,name,category:$("productCategory").value,image_url:image,description:$("productDescription").value.trim(),badge:$("productBadge").value.trim(),rating,sold_count:sold,is_active:$("productActive").value==="true"};
  const saved=await db.from("products").upsert(payload,{onConflict:"id"});if(saved.error)throw saved.error;
  const roles=["Manager","Supervisor","Consultant","Umum"];
  const amounts=roles.map(role=>({product_id:id,price_role:role,amount:Number($("price"+role).value)}));
  if(amounts.some(x=>!Number.isFinite(x.amount)||x.amount<0))throw new Error("Semua harga harus diisi dengan angka 0 atau lebih.");
  const priced=await db.from("product_prices").upsert(amounts,{onConflict:"product_id,price_role"});if(priced.error)throw priced.error;
  resetForm();await loadProducts();message("Produk dan harga berhasil disimpan.",true);
 }catch(err){message(err.message||"Gagal menyimpan produk.");}finally{btn.disabled=false}
});
$("productAdminList").addEventListener("click",async e=>{
 const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
 try{
  if(edit){
   const {data,error}=await window.DRW_SUPABASE.from("products").select("*").eq("id",edit.dataset.edit).single();if(error)throw error;
   const prices=await window.DRW_SUPABASE.from("product_prices").select("price_role,amount").eq("product_id",data.id);if(prices.error)throw prices.error;
   editing=data;$("productName").value=data.name;$("productCategory").value=data.category;$("productDescription").value=data.description||"";$("productBadge").value=data.badge||"";$("productRating").value=data.rating||0;$("productSold").value=data.sold_count||0;$("productActive").value=String(data.is_active);
   (prices.data||[]).forEach(p=>{const el=$("price"+p.price_role);if(el)el.value=p.amount});
   $("productImagePreview").src=data.image_url;$("productImagePreview").hidden=false;$("productFormHeading").textContent="Edit Produk";$("productSaveButton").textContent="Perbarui Produk";$("productCancelEdit").hidden=false;
   window.scrollTo({top:form.getBoundingClientRect().top+window.scrollY-24,behavior:"smooth"});
  }
  if(del&&confirm("Hapus produk ini dari katalog? Harga terkait juga akan dihapus.")){
   const id=del.dataset.delete;const p=await window.DRW_SUPABASE.from("products").delete().eq("id",id);if(p.error)throw p.error;
   const q=await window.DRW_SUPABASE.from("product_prices").delete().eq("product_id",id);if(q.error)throw q.error;
   await loadProducts();message("Produk berhasil dihapus.",true);
  }
 }catch(err){message(err.message||"Tindakan gagal.");}
});
$("productCancelEdit").addEventListener("click",resetForm);
$("productAdminRefresh").addEventListener("click",()=>loadProducts().catch(e=>message(e.message)));
$("productImage").addEventListener("change",()=>{const f=$("productImage").files[0];if(f){$("productImagePreview").src=URL.createObjectURL(f);$("productImagePreview").hidden=false}});
$("portalLogout").addEventListener("click",()=>window.DRW_AUTH.signOut());
window.addEventListener("drwAuthChanged",start);
start();
})();