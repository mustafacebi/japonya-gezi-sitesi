// Sitenin sunucusu yok; form gönderilince sayfayı yenilemek yerine bilgi mesajı gösteriyoruz.
const form = document.getElementById("bilgi-formu");
const sonuc = document.getElementById("sonuc");

form.addEventListener("submit", function (olay) {
  olay.preventDefault(); // tarayıcının varsayılan gönderme davranışını durdurur

  const ad = document.getElementById("ad").value.trim();
  sonuc.textContent = "Teşekkürler " + ad + "! Form doğru dolduruldu. (Bu bir ödev sitesi olduğu için bilgiler hiçbir yere gönderilmedi.)";
  form.reset(); // alanları temizler
});
