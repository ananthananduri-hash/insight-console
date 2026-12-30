import Script from "next/script";

// Microsoft Clarity project for insightconsole.in. The ID is public (it ships
// in every page's HTML), so it lives here rather than in a Vercel env var.
const CLARITY_PROJECT_ID = "";

export default function MicrosoftClarity() {
  if (!CLARITY_PROJECT_ID) return null;

  // Clarity's Consent API v2 gets the same choice the visitor made in the
  // consent banner. With "Cookie consent" on in Clarity's settings, visitors
  // who decline or never answer are recorded without cookies.
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
        var storedConsent = null;
        try { storedConsent = window.localStorage.getItem('measured-notes:analytics-consent'); } catch (e) {}
        window.clarity('consentv2', {
          ad_Storage: 'denied',
          analytics_Storage: storedConsent === 'granted' ? 'granted' : 'denied'
        });
      `}
    </Script>
  );
}
