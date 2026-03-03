
window.addEventListener('load', function() { setTimeout(function() { document.getElementById('loader').classList.add('hidden'); }, 2000); });
var navbar = document.getElementById('sidebar');
var pctEl = document.getElementById('scroll-pct');
window.addEventListener('scroll', function() {
  var h = document.body.scrollHeight - window.innerHeight;
  var pct = h > 0 ? Math.round((window.scrollY / h) * 100) : 0;
  if (pctEl) pctEl.textContent = pct + '%';
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);
});
var secObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) {
      document.querySelectorAll('.s-link').forEach(function(l) { l.classList.remove('active'); });
      var a = document.querySelector('.s-link[href="#' + e.target.id + '"]');
      if (a) a.classList.add('active');
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('section[id]').forEach(function(s) { secObs.observe(s); });
document.getElementById('hamburger').addEventListener('click', function() { document.getElementById('mobile-menu').classList.add('open'); });
document.getElementById('close-menu').addEventListener('click', function() { document.getElementById('mobile-menu').classList.remove('open'); });
document.querySelectorAll('.mob-link').forEach(function(l) { l.addEventListener('click', function() { document.getElementById('mobile-menu').classList.remove('open'); }); });
var names = ['Fernando Kie', 'a Developer', 'a Tech Enthusiast', 'a Problem Solver'];
var ni = 0, ci = 0, del = false;
var typedEl = document.getElementById('typewriter');
function typeWriter() { var cur = names[ni]; if (!del) { typedEl.textContent = cur.substring(0, ci + 1); ci++; if (ci === cur.length) { del = true; setTimeout(typeWriter, 1800); return; } } else { typedEl.textContent = cur.substring(0, ci - 1); ci--; if (ci === 0) { del = false; ni = (ni + 1) % names.length; } } setTimeout(typeWriter, del ? 55 : 95); }
setTimeout(typeWriter, 2400);
var revObs = new IntersectionObserver(function(entries) { entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('visible'); e.target.querySelectorAll('.bar-fill').forEach(function(b) { b.style.width = b.getAttribute('data-width') + '%'; }); } }); }, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(function(el) { revObs.observe(el); });
document.querySelectorAll('.fb').forEach(function(btn) { btn.addEventListener('click', function() { document.querySelectorAll('.fb').forEach(function(b) { b.classList.remove('active'); }); btn.classList.add('active'); var f = btn.getAttribute('data-filter'); document.querySelectorAll('.pl-item').forEach(function(item) { item.classList.toggle('hidden', f !== 'all' && item.getAttribute('data-cat') !== f); }); }); });
var articles = { perf: { title: 'How I Cut Website Load Time from 4.3s to 1.1s', content: '<p>One of my biggest wins: taking a client website from 4.3 seconds down to 1.1 seconds.</p><p><strong>1. WebP Images</strong> - Reduced image payload by 40%.</p><p><strong>2. CSS/JS Minification</strong> - Combined files into single bundles.</p><p><strong>3. Browser Caching</strong> - Cache-control headers for static assets.</p><p><strong>4. Critical CSS Inlining</strong> - Eliminated render-blocking CSS.</p><p>Result: GTmetrix C to A, PageSpeed 61 to 97!</p>' }, design: { title: 'Why I Always Build Mobile-First', content: '<p>Over 60% of global web traffic comes from mobile. Mobile-first means starting with styles for small screens, then enhancing for larger ones.</p><p>This forces you to prioritize what truly matters and cut the fluff from every project.</p>' }, framework: { title: 'HTML, CSS, JS: Do You Really Need a Framework?', content: '<p>For most small-to-medium business websites, a framework adds more complexity than it solves. React adds ~130KB to your bundle just for the runtime.</p><p>Use frameworks for complex web apps with interactive state, real-time data, and user authentication.</p>' }, git: { title: 'Git Workflow That Actually Saves Your Life', content: '<p>Never commit directly to main. Use: main, dev, feature/name, fix/name branches.</p><p>Follow Conventional Commits: feat:, fix:, style:, docs:, refactor:. Run linting before every push.</p>' }, ux: { title: '5 UX Mistakes That Kill Conversions', content: '<p>1. No Clear CTA Above the Fold - Put your CTA in the hero with strong contrast.</p><p>2. Too Many Choices - Limit navigation to 5-6 items max.</p><p>3. Slow Load Time - Every 1-second delay reduces conversions by ~7%.</p><p>4. Non-Mobile Friendly Forms - Minimum 44x44px tap targets.</p><p>5. No Social Proof - Add real client testimonials.</p>' }, freelance: { title: 'How to Price Your Freelance Web Dev Services', content: '<p>Calculate your minimum hourly rate: (monthly expenses + desired profit) divided by billable hours. Never go below this.</p><p>Always scope clearly, price the outcome not the hours, and offer 3 service tiers.</p>' } };
var modal = document.getElementById('blog-modal');
var modalContent = document.getElementById('modal-content');
function openArticle(id) { var a = articles[id]; if (a) { modalContent.innerHTML = '<h2>' + a.title + '</h2>' + a.content; modal.classList.add('open'); document.body.style.overflow = 'hidden'; } }
document.querySelectorAll('.read-btn').forEach(function(btn) { btn.addEventListener('click', function(e) { e.stopPropagation(); openArticle(btn.getAttribute('data-id')); }); });
document.querySelectorAll('.read-btn-sm').forEach(function(btn) { btn.addEventListener('click', function(e) { e.stopPropagation(); openArticle(btn.getAttribute('data-id')); }); });
document.querySelectorAll('.blog-featured,.bl-item').forEach(function(card) { card.addEventListener('click', function() { openArticle(card.getAttribute('data-article')); }); });
document.getElementById('close-modal').addEventListener('click', function() { modal.classList.remove('open'); document.body.style.overflow = ''; });
modal.addEventListener('click', function(e) { if (e.target === modal) { modal.classList.remove('open'); document.body.style.overflow = ''; } });
document.getElementById('send-btn').addEventListener('click', function() { var name = document.getElementById('form-name').value.trim(); var email = document.getElementById('form-email').value.trim(); var message = document.getElementById('form-message').value.trim(); var status = document.getElementById('form-status'); if (!name || !email || !message) { status.textContent = 'Please fill in all required fields.'; status.className = 'form-status error'; return; } if (!/^\S+@\S+\.\S+$/.test(email)) { status.textContent = 'Please enter a valid email.'; status.className = 'form-status error'; return; } var subject = document.getElementById('form-subject').value || 'Portfolio Contact'; var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message; window.location.href = 'mailto:penuba4@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); status.textContent = 'Opening your email client...'; status.className = 'form-status success'; setTimeout(function() { status.textContent = ''; }, 4000); });
