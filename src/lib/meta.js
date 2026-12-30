// Meta Pixel. Without VITE_META_PIXEL_ID the site runs as before and nothing is sent to Meta.
const PIXEL = import.meta.env.VITE_META_PIXEL_ID;

// Meta's own loader, unchanged except that it runs only when a pixel id is set.
export function startPixel() {
  if (!PIXEL || window.fbq) return;
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq("init", PIXEL);
  window.fbq("track", "PageView");
}

// Still a "Lead", the event the form used to send, now counted at the click on WhatsApp.
export function trackContact(source) {
  if (!PIXEL || !window.fbq) return;
  window.fbq("track", "Lead", { content_name: "WhatsApp", content_category: source });
}
