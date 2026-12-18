// v2.html(새 디자인 시안) 생성: index.html 의 head(SEO·구조화 데이터)·상담창·자주 묻는 질문을 그대로 가져와 dev/v2-src.html 에 끼움
import fs from 'node:fs';
const idx = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
const src = fs.readFileSync('dev/v2-src.html', 'utf8').replace(/\r\n/g, '\n');
const cut = (s, a, b) => { const i = s.indexOf(a); const j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) throw new Error('not found: ' + a); return s.slice(i, j); };
let head = idx.slice(0, idx.indexOf('  <style>'));
head = head.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2\?family=Inter[^>]*>\n/, '$&');
if (process.argv[2] !== 'main') head = head.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n  <meta name="robots" content="noindex" />').replace(/<meta charset="utf-8"\s*\/?>/i, (m) => m + '\n  <meta name="robots" content="noindex" />');
const css = cut(idx, '    /* ===== 상담 모달 ===== */', '    /* ===== 공통 섹션 헤드');
let modal = cut(idx, '  <!-- ===== 상담 모달 ===== -->', '\n</div>\n\n<script src="portfolio.js">');
const js = cut(idx, '\n/* ===== 상담 모달 ===== */\nconst', '</script>').replace(/;setMenu\(false\)/, ';setMenu(false)');
const faq = cut(idx, '<div class="list t-stagger">\n            <details open>', '          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- ===== Contact').replace('<div class="list t-stagger">', '').trim();
const out = head + src.replace('{{MODAL_CSS}}', () => css).replace('{{MODAL_HTML}}', () => modal).replace('{{MODAL_JS}}', () => js).replace('{{FAQ}}', () => faq);
fs.writeFileSync(process.argv[3] || 'v2.html', out);
console.log('ok', out.length, /noindex/.test(out));
