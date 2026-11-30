/* Academic website additions, 2026. Keeps existing portrait, icons, thesis and layout intact. */
(function () {
  'use strict';
  const awardUrl = 'https://www.a21italy.it/premio-emilio-dalessio-2026-premiati-i-giovani-laureati-che-promuovono-la-sostenibilita-dei-territori/';
  const zenodoUrl = 'https://zenodo.org/search?q=creators.name%3A%22Tabatabaei%2C%20Mahdiyeh%22';
  const zenodoIcon = 'data:image/png;base64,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';
  const nav = document.querySelector('nav.links');
  if (!nav) return;

  const instagram = nav.querySelector('a[href*="instagram.com"]');
  if (instagram) {
    instagram.href = zenodoUrl;
    instagram.rel = 'noopener noreferrer';
    instagram.target = '_blank';
    instagram.setAttribute('aria-label', 'Zenodo — public research outputs');
    instagram.innerHTML = '<strong><img src="' + zenodoIcon + '" width="27" height="27" alt="" loading="lazy"/>Zenodo</strong><span aria-hidden="true">↗</span>';
  }

  const facebook = nav.querySelector('a[href*="facebook.com"]');
  if (facebook) {
    facebook.href = 'https://www.academia.edu/'; // Replace with confirmed personal profile URL later.
    facebook.rel = 'noopener noreferrer';
    facebook.target = '_blank';
    facebook.title = 'Academia.edu — personal profile link to be added';
    facebook.innerHTML = '<strong><img src="https://www.google.com/s2/favicons?domain=academia.edu&amp;sz=128" width="27" height="27" alt="" loading="lazy"/>Academia.edu</strong><span aria-hidden="true">↗</span>';
    const favicon = facebook.querySelector('img');
    if (favicon) favicon.src = 'https://www.google.com/s2/favicons?domain=academia.edu&sz=128';
  }

  // Preserve the original HTML, profile portrait, academic logos and thesis button.
  if (document.querySelector('#awards-and-mobility')) return;
  const styles = document.createElement('style');
  styles.id = 'mt-research-2026-styles';
  styles.textContent = `
    .mt-recognition{margin-top:0}.mt-recognition h2{font-size:23px;letter-spacing:-.025em;margin:10px 0 22px}
    .mt-award-card{background:var(--card,#fff);border:1px solid var(--line,#dce5e0);border-radius:15px;padding:24px;margin:0 0 18px}
    .mt-award-kicker{font-size:11px;text-transform:uppercase;letter-spacing:.13em;color:var(--accent,#087b69);font-weight:800;margin:0 0 9px}
    .mt-award-card h3{font-size:19px;letter-spacing:-.015em;line-height:1.35;margin:0 0 12px}
    .mt-award-card p{font-size:15px;line-height:1.78;color:#405b56;margin:0}
    .mt-logo{display:block;max-width:285px;max-height:106px;object-fit:contain;object-position:left center;margin:3px 0 17px}
    .mt-logo-agenda{max-width:300px;max-height:90px}
    .mt-award-link{display:inline-block;margin:14px 0 0;color:var(--accent,#087b69);text-underline-offset:4px;font-weight:700}
    .mt-unibo-link{display:inline-flex;align-items:center;gap:11px;max-width:100%;margin:17px 0 0;padding:13px 15px;border:1px solid #dce5e0;border-radius:12px;background:#fff;color:#087b69!important;text-decoration:none!important;font-size:14px;font-weight:700;line-height:1.35;box-sizing:border-box}
    .mt-unibo-link:hover,.mt-unibo-link:focus-visible{border-color:#087b69;box-shadow:0 6px 18px rgba(7,67,55,.08)}
    .mt-unibo-link img{width:26px;height:26px;flex-shrink:0;display:block;object-fit:contain}
    .mt-unibo-link .mt-unibo-outbound{font-size:20px;line-height:1;margin-left:7px;flex-shrink:0}
    .mt-photo-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:19px}
    .mt-photo-grid-single{grid-template-columns:1fr}
    .mt-photo-grid figure{margin:0;min-width:0}
    .mt-photo-grid img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:9px;border:1px solid var(--line,#dce5e0)}
    .mt-photo-grid img.mt-certificate{object-fit:contain;background:white}
    .mt-photo-grid .mt-nus-campus{aspect-ratio:16/9}
    .mt-photo-grid figcaption{font-size:12px;color:var(--muted,#58706b);line-height:1.55;margin:7px 2px 0}
    @media(max-width:600px){.mt-award-card{padding:19px}.mt-photo-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(styles);

  const publicationsStyles = document.createElement('style');
  publicationsStyles.id = 'mt-publications-cta-styles';
  publicationsStyles.textContent = `
    :root{--ink:#282523;--muted:#6b625f;--bg:#fcfaf7;--card:#fff;--line:#e6dcd6;--accent:#bb2e29}
    body{background:var(--bg);color:var(--ink)}header{background:#fff;border-top:5px solid var(--accent)}
    h1,h2,.mt-pubs-card h3,.mt-award-card h3,.thesis-section h3{font-family:Georgia,"Times New Roman",serif;letter-spacing:-.025em}
    h1{font-weight:500}.lead,.sub,.small,.note,.interests,.thesis-desc,.thesis-facts,.thesis-kicker,.thesis-access,.mt-award-card p{color:var(--muted)}
    .thesis-section h3,.thesis-facts b{color:var(--ink)}.eyebrow,.link span,.mt-award-kicker,.mt-award-link{color:var(--accent)}
    .thesis-action{background:var(--accent)}.thesis-action:hover{background:#98231f}
    .mt-unibo-link{color:var(--accent)!important;border-color:var(--line)}.mt-unibo-link:hover,.mt-unibo-link:focus-visible{border-color:var(--accent)}
    .link:hover,.link:focus-visible{box-shadow:0 8px 24px #bb2e2912}.logo-fallback{background:#f8eae6;color:var(--accent)}
    .mt-publications-link{display:inline-block;color:var(--accent);font-weight:700;text-underline-offset:4px;padding:8px 0}
    .mt-pubs-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.mt-pubs-card{padding:0 0 12px;min-width:0}.mt-pubs-card h3{font-size:23px;margin:0 0 10px}.mt-pubs-card p{color:var(--muted);margin:0 0 8px}.mt-pubs-card a{color:var(--accent);overflow-wrap:anywhere}
    @media(max-width:650px){.mt-pubs-grid{grid-template-columns:1fr;gap:16px}}
  `;
  publicationsStyles.textContent += `
    .mt-inline-pubs{margin-top:0;scroll-margin-top:24px}.mt-inline-pubs h2{font-size:clamp(30px,5vw,43px);font-weight:500;line-height:1.15;margin:12px 0 24px;color:var(--ink)}
    .mt-ref-year{display:grid;grid-template-columns:78px minmax(0,1fr);gap:22px;border-top:1px solid var(--line);padding:24px 0 8px}
    .mt-ref-year h3{margin:0;font:500 27px/1.4 Georgia,serif;color:var(--accent);letter-spacing:-.03em}
    .mt-ref-list{list-style:none;padding:0;margin:0;min-width:0}.mt-ref-list li{font:17px/1.75 Georgia,"Times New Roman",serif;color:var(--ink);padding-left:20px;text-indent:-20px;margin:0 0 22px;overflow-wrap:anywhere}
    .mt-ref-list strong{font-weight:700;color:var(--ink)}.mt-ref-list a{color:var(--accent);text-decoration:none;text-underline-offset:3px}.mt-ref-list a:hover,.mt-ref-list a:focus-visible{text-decoration:underline}
    .mt-ref-extra{display:block;font:12.5px/1.6 Inter,Arial,sans-serif;color:var(--muted);text-indent:0;margin-top:5px}.mt-contact-inline{border-top:1px solid var(--line);padding:26px 0 8px}.mt-contact-inline h3{font:500 25px/1.3 Georgia,serif;margin:8px 0 15px}.mt-contact-inline p{margin:5px 0;color:var(--muted)}.mt-contact-inline a{color:var(--accent);overflow-wrap:anywhere;text-underline-offset:3px}
    @media(max-width:600px){.mt-ref-year{grid-template-columns:1fr;gap:8px;padding:18px 0 0}.mt-ref-list li{font-size:16px;line-height:1.7;padding-left:14px;text-indent:-14px}}
`;
  document.head.appendChild(publicationsStyles);
  const publicationsSection = document.createElement('section');
  publicationsSection.id = 'mt-publications-contact';
  publicationsSection.className = 'mt-inline-pubs';
  publicationsSection.setAttribute('aria-labelledby','mt-publications-heading');
  publicationsSection.innerHTML = `<div class="divider"></div><div class="eyebrow">Research &amp; scholarship</div><h2 id="mt-publications-heading">Publications</h2>
<section class="mt-ref-year" aria-labelledby="mt-year-2026"><h3 id="mt-year-2026">2026</h3><ul class="mt-ref-list"><li><strong>Tabatabaei, M.</strong>, Saber, A., &amp; Pourzangbar, A. (2026). Geospatial machine learning maps urban heat inequality for climate resilient planning in Bologna. <i>Discover Sustainability, 7.</i> <a href="https://doi.org/10.1007/s43621-026-04323-1">https://doi.org/10.1007/s43621-026-04323-1</a></li><li><strong>Tabatabaei, M.</strong>, &amp; Cremers, J. (2026). Roof-facet fragmentation and rooftop PV packing: A controlled LoD2 study with a Stuttgart pilot. <i>Electricity, 7</i>(4), 138. <a href="https://doi.org/10.3390/electricity7040138">https://doi.org/10.3390/electricity7040138</a></li><li><strong>Tabatabaei, M.</strong>, &amp; Aghaei, M. (2026). Climate-driven thermal degradation and life-cycle global warming potential of photovoltaic systems under increasing heatwave exposure. <i>Clean Technologies, 8</i>(5), 166. <a href="https://doi.org/10.3390/cleantechnol8050166">https://doi.org/10.3390/cleantechnol8050166</a></li><li><strong>Tabatabaei, M.</strong>, &amp; Saber, A. (2026). Equity- and heritage-informed rooftop PV screening for the sustainable development of renewable energy communities in Bologna, Italy. <i>Sustainability, 18</i>(10), 4774. <a href="https://doi.org/10.3390/su18104774">https://doi.org/10.3390/su18104774</a></li><li><strong>Tabatabaei, M.</strong> (2026). <i>Predicting solar potentials using machine learning: A data-driven approach to map solar energy potential in the urban fabric. The case of Bologna</i> [Doctoral dissertation, University of Bologna]. AMS Dottorato. <a href="https://amsdottorato.unibo.it/id/eprint/10469/">Repository record</a></li><li>Astolfi, G., Cavalieri, B., Chen, P., Ciambellotti, C., Colitti, S., D’Ovidio, A., Foschi, F., Girelli, E., Grassetti, A., Lengua, M., Lipparini, F., Loffredo, R., Pasini, V., Piraccini, L., Pucci, D., Selmi, F., Stefanini, L., Sullini, M., Sun, L., <strong>Tabatabaei, M.</strong>, Tommasino, M. C., &amp; Vignali, V. (Eds.). (2026). <i>[In]tangible: Conference proceedings.</i> AMS Acta, University of Bologna. <a href="https://doi.org/10.6092/unibo/amsacta/9087">https://doi.org/10.6092/unibo/amsacta/9087</a><span class="mt-ref-extra">Edited conference proceedings · XXXVIII PhD Cycle in Architecture and Design Cultures, Department of Architecture, University of Bologna.</span></li><li><strong>Tabatabaei, M.</strong>, Antonini, E., &amp; Gaspari, J. (2026). Adaptive integration of solar technologies in historic urban landscapes: Sustainable strategies and policy perspectives. In <i>FCTCF 2025 International Conference – Further Crisis Towards Conceivable Futures</i> (p. 1), Bologna, Italy. <a href="https://www.unibo.it/sitoweb/jacopo.gaspari/publications">University record</a></li></ul></section>
<section class="mt-ref-year" aria-labelledby="mt-year-2025"><h3 id="mt-year-2025">2025</h3><ul class="mt-ref-list"><li><strong>Tabatabaei, M.</strong>, &amp; Antonini, E. (2025). Machine learning for optimizing urban photovoltaics: A review of static and dynamic factors. <i>Sustainability, 17</i>(18), 8308. <a href="https://doi.org/10.3390/su17188308">https://doi.org/10.3390/su17188308</a></li><li><strong>Tabatabaei, M.</strong>, Antonini, E., &amp; Gaspari, J. (2025). Evaluation of energy generation and economic sustainability of solar panels in urban environments utilizing GIS and PV*SOL Premium: A case study in Bologna, Italy. <i>Journal of Physics: Conference Series, 3140</i>(3), 032019. <a href="https://doi.org/10.1088/1742-6596/3140/3/032019">https://doi.org/10.1088/1742-6596/3140/3/032019</a></li><li><strong>Tabatabaei, M.</strong> (2025). Analysis of traditional Iranian vernacular architecture in response to sunlight: An approach to sustainable development. In A. Cheshmehzangi &amp; S. Roaf (Eds.), <i>Persian Vernacular Architecture: Lessons from Master Builders of Iran on Climate Resilient Design</i> (pp. 259–276). Springer. <a href="https://doi.org/10.1007/978-981-96-1116-4_14">https://doi.org/10.1007/978-981-96-1116-4_14</a></li><li><strong>Tabatabaei, M.</strong>, Antonini, E., &amp; Gaspari, J. (2025). Effective integration of solar panels into building components: A study of innovative technologies and design constraints in historic contexts [Conference abstract]. ReSEIV 2025. <a href="https://cris.unibo.it/cris/rp/rp243283">University record</a></li></ul></section>
<section class="mt-ref-year" aria-labelledby="mt-year-2020"><h3 id="mt-year-2020">2020</h3><ul class="mt-ref-list"><li>Aynehsaz Jadid, A., &amp; <strong>Tabatabaei, M.</strong> (2020). Role of nature in the architecture of western regions of Iranian plateau during the second millennium B.C. In <i>International Congress on Civil Engineering, Architecture and Urban Sustainable Development in Asia.</i> <a href="https://www.isnac.ir/public/show-paper/56434">Conference record</a></li><li>Azami, A., &amp; <strong>Tabatabaei, M.</strong> (2020). <i>Spatial formation process in sustainable rock architecture (case studies: Kandovan and Cappadocia villages)</i> [Preprint]. ResearchGate. <a href="https://www.researchgate.net/publication/336441889_Spatial_Formation_Process_in_Sustainable_Rock_Architecture_Case_Studies_Kandovan_and_Cappadocia_Villages">Preprint record</a></li></ul></section>
<section class="mt-ref-year" aria-labelledby="mt-year-2019"><h3 id="mt-year-2019">2019</h3><ul class="mt-ref-list"><li>Aynehsaz, A., &amp; <strong>Tabatabaei, M.</strong> (2019). <i>Architect House: Guide to Designing Recreational and Cultural Complexes for Architects</i> [خانه معمار: راهنمای طراحی مجتمع فرهنگی–رفاهی برای معماران]. ANAS Press. <span class="mt-ref-extra">Authored book · Persian · 184 pages · ISBN 978-600-8188-76-6 · <a href="https://cris.unibo.it/handle/11585/1030723">University record</a> · <a href="https://mahdroo.ir/shop/product/book-9615-kaurp3">Book catalogue</a></span></li><li>Lewis, P., Tsurumaki, M., &amp; Lewis, D. J. (2019). <i>Manual of Section: Building Section Design Guide</i> [راهنمای طراحی مقطع ساختمان] (<strong>M. Tabatabaei</strong> &amp; A. Aynehsaz, Trans.). ANAS Press. (Original work published 2016). <span class="mt-ref-extra">Persian translation · 112 pages · ISBN 978-600-8188-77-3 · <a href="https://cris.unibo.it/handle/11585/1030725">University record</a> · <a href="https://papress.com/products/manual-of-section">Original edition</a></span></li></ul></section>
<section class="mt-ref-year" aria-labelledby="mt-year-2018"><h3 id="mt-year-2018">2018</h3><ul class="mt-ref-list"><li><strong>Tabatabaei, M.</strong>, &amp; Akbari Namdar, S. (2018). Soil architecture is an expression of the power of nature to reduce the use of non-renewable energies. In <i>International Conference on Civil Engineering, Architecture and Urban Development Management in Iran</i>, Tehran, Iran. <a href="https://civilica.com/doc/847534/">Conference record</a> <span class="mt-ref-extra">Civilica ID: CAUM01_1665.</span></li><li><strong>Tabatabaei, M.</strong> (2018). Analyses the solar architecture strategies in Iranian traditional buildings. In <i>SolarTR 2018 Conference &amp; Exhibition Proceedings</i> (pp. 313–318). GÜNDER. <span class="mt-ref-extra">ISBN 978-605-65469-8-3 · <a href="https://cris.unibo.it/handle/11585/1043443">University record</a></span></li></ul></section>
<section class="mt-ref-year" aria-labelledby="mt-year-2014"><h3 id="mt-year-2014">2014</h3><ul class="mt-ref-list"><li><strong>Tabatabaei, M.</strong>, &amp; Shaghaghi, S. (2014). The role of culture and art in promoting architecture [Conference paper]. <a href="https://cris.unibo.it/handle/11585/1043486">University record</a></li><li><strong>Tabatabaei, M.</strong>, &amp; Shaghaghi, S. (2014). The study of Islamic architecture and urban engineering over time [Conference paper]. <a href="https://cris.unibo.it/cris/rp/rp243283">University record</a></li></ul></section>
<section class="mt-contact-inline" aria-labelledby="mt-contact-heading"><div class="eyebrow">Get in touch</div><h3 id="mt-contact-heading">Contact</h3><p><a href="mailto:mahdiyehtabatabaei1987@gmail.com">mahdiyehtabatabaei1987@gmail.com</a></p><p><a href="mailto:mahdiyeh.tabatabaei2@unibo.it">mahdiyeh.tabatabaei2@unibo.it</a></p></section>`;
  const section = document.createElement('section');
  section.id = 'awards-and-mobility';
  section.className = 'mt-recognition';
  section.setAttribute('aria-labelledby','mt-recognition-title');
  section.innerHTML = `
    <div class="divider"></div>
    <div class="eyebrow">Awards and International Research</div>
    <h2 id="mt-recognition-title">Recognition &amp; mobility</h2>
    <article class="mt-award-card">
      <p class="mt-award-kicker">National award · Reggio Emilia · 17 November 2026</p>
      <img class="mt-logo mt-logo-agenda" src="assets/agenda21-logo-user-supplied.png" alt="Coordinamento Agende 21 Locali Italiane" loading="lazy"/>
      <h3>First Prize — Emilio D’Alessio Award 2026</h3>
      <p>First-prize recipient at the sixth edition of the national Emilio D’Alessio Award, selected from 44 submitted theses. The award recognises the innovative methodology and relevance of the PhD research to evidence-based municipal energy planning.</p>
      <a class="mt-unibo-link" href="${awardUrl}" target="_blank" rel="noopener noreferrer" aria-label="First Prize — official Emilio D’Alessio Award announcement">
        <img src="assets/agenda21-mark-icon.png" alt="" width="26" height="26" loading="lazy"/>
        <span>First Prize</span><span class="mt-unibo-outbound" aria-hidden="true">↗</span>
      </a>
      <div class="mt-photo-grid">
        <figure><img class="mt-certificate" src="assets/emilio-dalessio-first-prize-2026.jpg" alt="First-prize certificate for Mahdiyeh Tabatabaei" loading="lazy"/><figcaption>First-prize certificate, 2026</figcaption></figure>
        <figure><img src="assets/emilio-dalessio-ceremony-2026.jpg" alt="Mahdiyeh Tabatabaei receiving the Emilio D’Alessio Award in Reggio Emilia" loading="lazy"/><figcaption>Award ceremony, 17 November 2026</figcaption></figure>
      </div>
    </article>
    <article class="mt-award-card">
      <p class="mt-award-kicker">Research funding · University of Bologna · 2024</p>
      <h3>Marco Polo Research Mobility Scholarship</h3>
      <p>Awarded the University of Bologna Marco Polo Research Mobility Scholarship in 2024 to support international academic research mobility.</p>
    </article>
    <article class="mt-award-card">
      <p class="mt-award-kicker">International research · Singapore · March–June 2024</p>
      <img class="mt-logo" src="assets/nus-seris-logo-user-supplied.png" alt="NUS and SERIS" loading="lazy"/>
      <h3>Solar Energy Research Institute of Singapore (SERIS)</h3>
      <p>Visiting Researcher at SERIS, National University of Singapore (NUS). Contributed to research on urban solar photovoltaics and building-integrated photovoltaics.</p>
      <div class="mt-photo-grid mt-photo-grid-single">
        <figure><img class="mt-nus-campus" src="assets/seris-nus-campus-2024.jpg" alt="Mahdiyeh Tabatabaei at the National University of Singapore campus" loading="lazy"/><figcaption>National University of Singapore campus</figcaption></figure>
      </div>
    </article>`;
  const note = document.querySelector('main .note');
  if (note) note.before(section);
  else (document.querySelector('main') || document.body).appendChild(section);

  const publicationsAnchor = section.nextElementSibling;
  if (publicationsAnchor) publicationsAnchor.before(publicationsSection);
  else (document.querySelector('main') || document.body).appendChild(publicationsSection);

  // A search-results URL is not an identity profile; do not add it to sameAs.
  try {
    const ld = document.querySelector('script[type="application/ld+json"]');
    if (ld) {
      const data = JSON.parse(ld.textContent);
      const person = data.mainEntity;
      if (person && Array.isArray(person.sameAs)) {
        person.sameAs = person.sameAs.filter(u => !/instagram\.com|facebook\.com/.test(u));
        if (!person.sameAs.includes('https://www.academia.edu/')) person.sameAs.push('https://www.academia.edu/');
        person.award = 'First Prize, Emilio D’Alessio Award (2026)';
        ld.textContent = JSON.stringify(data);
      }
    }
  } catch (e) { /* No interruption to the visual website. */ }
})();
