(function(){
"use strict";
const ready=(async()=>{
 const db=window.DRW_SUPABASE;
 if(!db)return;
 const {data,error}=await db.from("products").select("id,name,category,image_url,description,badge,rating,sold_count,is_active").eq("is_active",true);
 if(error){console.warn("DRW dynamic products:",error.message);return}
 const list=Array.isArray(window.DRW_PRODUCTS)?window.DRW_PRODUCTS:[];
 const {data:priceRows}=await db.from("product_prices").select("product_id,price_role,amount");
 const publicPrices={};(priceRows||[]).forEach(row=>{if(row.price_role==="Umum")publicPrices[row.product_id]=Number(row.amount)});
 (data||[]).forEach(row=>{
  const product={id:row.id,name:row.name,category:row.category,image:row.image_url,description:row.description||"",badge:row.badge||"",rating:Number(row.rating)||0,reviews:Number(row.sold_count)||0,sold_count:Number(row.sold_count)||0,price:publicPrices[row.id]||0,stock:true,featured:false,caraPakai:[],manfaat:[],isDynamic:true};
  const i=list.findIndex(p=>String(p.id)===String(row.id));
  if(i>=0)list[i]=Object.assign({},list[i],product);else list.push(product);
 });
 window.DRW_PRODUCTS=list;window.PRODUCT_DATA=list;window.DRW_PRODUCT_DATA=list;window.produk=list;
 if(typeof window.getDRWProduct==="function"){
  const old=window.getDRWProduct;
  window.getDRWProduct=id=>list.find(p=>String(p.id)===String(id))||old(id);
 }
 if(window.DRW_PRICE&&typeof window.DRW_PRICE.refreshPagePrices==="function")window.DRW_PRICE.refreshPagePrices();
 window.dispatchEvent(new Event("drwProductsReady"));
})();
window.DRW_DYNAMIC_PRODUCTS_READY=ready;
})();