import Script from "next/script";

const GA_ID = "G-3K12SSHYKV";

/**
 * Ngarkon Google Analytics vetëm për vizitorët realë të faqes publike.
 * Nuk numërohen: localhost dhe preview-t e Vercel, shfletuesit e automatizuar
 * (testet) dhe shfletuesit e ekipit.
 *
 * Një shfletues shënohet si "ekip" kur hap /admin ose ?ekipi=1.
 * ?ekipi=0 e heq shënimin.
 */
const script = `
(function () {
  var host = location.hostname;
  if (host !== "www.mjetmarket.com" && host !== "mjetmarket.com") return;
  if (navigator.webdriver) return;
  try {
    var path = location.pathname;
    var flag = new URLSearchParams(location.search).get("ekipi");
    if (flag === "0") localStorage.removeItem("mm_ekipi");
    else if (flag === "1" || (/^\\/admin(\\/|$)/.test(path) && path !== "/admin/login")) localStorage.setItem("mm_ekipi", "1");
    if (localStorage.getItem("mm_ekipi") === "1") return;
  } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "${GA_ID}");
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}";
  document.head.appendChild(s);
})();
`;

export default function GoogleAnalytics() {
  return (
    <Script id="google-analytics" strategy="lazyOnload">
      {script}
    </Script>
  );
}
