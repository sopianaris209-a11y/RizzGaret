const $=id=>document.getElementById(id);
const normalize=s=>(s||"").toLowerCase().replace(/[^a-z]/g,"");
function search(){
 const raw=$("pattern").value.toLowerCase().trim();
 const pattern=raw.replace(/[\s-]/g,"");
 if(!pattern){$("status").textContent="Masukkan pola kata terlebih dahulu.";return;}
 if(!/^[a-z_?]+$/.test(pattern)){$("status").textContent="Gunakan huruf A-Z, _ atau ? untuk posisi kosong.";return;}
 const wrong=normalize($("wrong").value), included=normalize($("included").value);
 const re=new RegExp("^"+pattern.replace(/[?]/g,"_").replace(/_/g,"[a-z]")+"$");
 const matches=WORD_LIST.filter(w=>{
   const word=normalize(w);
   if(word.length!==pattern.length || !re.test(word)) return false;
   if([...wrong].some(c=>word.includes(c))) return false;
   if([...included].some(c=>!word.includes(c))) return false;
   return true;
 });
 $("results").innerHTML="";
 $("resultSub").textContent=matches.length+" kemungkinan ditemukan.";
 if(!matches.length){$("results").innerHTML='<div class="empty"><span>⌁</span><b>Tidak ada kata yang cocok</b><small>Coba periksa pola atau huruf yang dimasukkan.</small></div>';}
 else matches.slice(0,160).forEach(w=>{const el=document.createElement("div");el.className="word";el.textContent=w; $("results").appendChild(el);});
 $("status").textContent=matches.length>160?"Menampilkan 160 dari "+matches.length+" hasil.":"Pencarian selesai. Semoga berhasil!";
}
$("find").addEventListener("click",search);
$("reset").addEventListener("click",()=>{$("pattern").value="";$("wrong").value="";$("included").value="";$("results").innerHTML='<div class="empty"><span>✧</span><b>Belum ada hasil</b><small>Isi pola kata lalu tekan tombol cari.</small></div>';$("resultSub").textContent="Hasil pencarian akan muncul di sini.";$("status").textContent="Formulir sudah direset."});
["pattern","wrong","included"].forEach(id=>$(id).addEventListener("keydown",e=>{if(e.key==="Enter")search()}));
$("wordCount").textContent=WORD_LIST.length.toLocaleString("id-ID");
