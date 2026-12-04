/* UROPED — Tema de Natal (vermelho, luzes, neve leve e faixa de Boas Festas)
   Liga sozinho de 1º de dezembro a 6 de janeiro. Fora disso, não faz nada.
   Teste: ?natal=1 força ligar, ?natal=0 força desligar. */
(function () {
  var p = new URLSearchParams(location.search).get("natal");
  var d = new Date(), m = d.getMonth(), dia = d.getDate();
  var epoca = m === 11 || (m === 0 && dia <= 6);
  if (p === "0" || (!epoca && p !== "1")) return;

  document.documentElement.classList.add("natal");

  function montar() {
    // Varal de luzes acima da faixa superior
    var luzes = document.createElement("div");
    luzes.className = "natal-luzes";
    luzes.setAttribute("aria-hidden", "true");
    var ul = document.createElement("ul");
    for (var i = 0; i < 36; i++) ul.appendChild(document.createElement("li"));
    luzes.appendChild(ul);
    document.body.insertBefore(luzes, document.body.firstChild);

    // Faixa de Boas Festas logo abaixo do cabeçalho (pode ser fechada)
    var fechou = false;
    try { fechou = sessionStorage.getItem("natal-faixa") === "x"; } catch (e) {}
    var header = document.querySelector(".main-header");
    if (!fechou && header) {
      var faixa = document.createElement("div");
      faixa.className = "natal-faixa";
      faixa.setAttribute("role", "note");
      faixa.innerHTML = "🎄 <span>Boas Festas!</span> A Uroped deseja um Natal de paz e saúde à sua família. 🎁" +
        '<button type="button" aria-label="Fechar mensagem de Natal">×</button>';
      faixa.querySelector("button").addEventListener("click", function () {
        faixa.remove();
        try { sessionStorage.setItem("natal-faixa", "x"); } catch (e) {}
      });
      header.parentNode.insertBefore(faixa, header.nextSibling);
    }

    // Neve leve (menos flocos no celular; nada se o usuário pede menos movimento)
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var neve = document.createElement("div");
    neve.className = "natal-neve";
    neve.setAttribute("aria-hidden", "true");
    var n = window.innerWidth < 640 ? 14 : 28;
    for (var j = 0; j < n; j++) {
      var f = document.createElement("i");
      f.textContent = j % 3 ? "❄" : "•";
      f.style.left = Math.random() * 100 + "vw";
      f.style.fontSize = (8 + Math.random() * 10) + "px";
      f.style.animationDuration = (9 + Math.random() * 10) + "s";
      f.style.animationDelay = (-Math.random() * 18) + "s";
      f.style.setProperty("--deriva", (Math.random() * 80 - 40) + "px");
      neve.appendChild(f);
    }
    document.body.appendChild(neve);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
