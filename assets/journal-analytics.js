/* Shared, production-only analytics. Event contract: docs/analytics.md. */
(function () {
  'use strict';
  if (!['monsieurbuongiorno.com', 'www.monsieurbuongiorno.com'].includes(location.hostname)) return;
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister unregister_for_session unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRender get_distinct_id get_session_id opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init('phc_uu5TSxzBv7hr99KFHv97oArM2oFrDekxDJQEmMLBhRXt', {
    api_host: 'https://us.i.posthog.com', person_profiles: 'identified_only',
    capture_pageview: false, autocapture: false, disable_session_recording: true
  });
  posthog.register({ site: 'monsieurbuongiorno.com' });
  posthog.capture('$pageview');
  document.addEventListener('click', function (event) {
    var a = event.target.closest && event.target.closest('a[href]');
    if (!a || !window.posthog) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    var card = a.closest('.shop-card, .shelf-pick, .entry, .aloha-entry');
    var heading = card && card.querySelector('h3, h2');
    var section = a.closest('section[id]');
    var placement = a.dataset.placement || (a.closest('.journal-header') ? 'header' : a.closest('footer') ? 'footer' : 'content');
    var props = {
      site: 'monsieurbuongiorno.com', article: location.pathname,
      link: url.origin + url.pathname + url.hash,
      placement: placement,
      item: a.dataset.hotel || (heading ? heading.textContent.trim() : a.textContent.trim()).slice(0, 160),
      category: section ? section.id : location.pathname.split('/')[1] || 'journal'
    };
    var name;
    if (url.hostname === 'go.shopmy.us') name = 'shopmy_link_clicked';
    else if (a.dataset.hotel) name = 'hotel_link_clicked';
    else if (a.closest('.shop-categories')) name = 'shopping_category_clicked';
    else if (url.hostname === 'monsieurbuongiorno.substack.com' && url.pathname.startsWith('/p/')) name = 'journal_article_clicked';
    else if ((url.hostname === 'monsieurbuongiorno.substack.com' && url.pathname === '/subscribe') || a.classList.contains('subscribe-button')) {
      name = 'newsletter_link_clicked'; props.stage = url.hostname === 'monsieurbuongiorno.substack.com' ? 'substack' : 'signup-section';
    } else if (url.origin === location.origin && /^\/(explore\/(hotels|sunsets|san-francisco|oahu)|shopping\/(aloha-shirts|bathroom)|perfumes\/cold-season|drinks\/cold-season|rituals|escapes)\/$/.test(url.pathname)) name = 'article_link_clicked';
    else if (location.pathname === '/shopping/bathroom/' && url.origin !== location.origin) name = 'product_link_clicked';
    if (name) posthog.capture(name, props, { transport: 'sendBeacon', send_instantly: true });
  });
})();
