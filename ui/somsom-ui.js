/* 솜솜 UI v3 — data-prop="trophy" 같은 이름을 단 버튼을 '물건 그림 + 손글씨 이름표'로 바꾼다 (약먹핑 달력·시계 버튼처럼).
   물건: trophy(순위) book(도감) board(방법) watch(기록) rosette(업적) sack(도토리·강화) tea(쉬기) radio(노래) mailbox gate barn sign */
(function(){
  var me = document.currentScript, base = me && me.src ? new URL('../assets/sb/', me.src).href : '../assets/sb/';
  function prop(el){
    var k = el.getAttribute('data-prop'); if(!k || el.classList.contains('sui-prop')) return;
    var t = (el.textContent || '').replace(/^[^0-9A-Za-z가-힣]+/, '').trim();
    el.classList.remove('sui-pill'); el.classList.add('sui-prop');
    el.innerHTML = '<img alt="" src="' + base + k + '.webp"><span>' + t + '</span>';
  }
  function run(){ var a = document.querySelectorAll('[data-prop]'); for (var i = 0; i < a.length; i++) prop(a[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  // 결과 사진 스티커 = 허브와 같은 '인사하는 주민' 그림, 2번 그림이 있으면 손 흔들기(움직임 줄이기 설정이면 멈춤)
  var hub = me && me.src ? new URL('../assets/hub/', me.src).href : '../assets/hub/', timers = new WeakMap();
  function sticker(el, key){
    if(!el || !key) return;
    var f1 = hub + 'hi_' + key + '.webp', f2 = hub + 'hi_' + key + '_2.webp';
    if(timers.get(el)){ clearInterval(timers.get(el)); timers.delete(el); }
    el.onerror = function(){ el.onerror = null; el.src = hub + 'ch_' + key + '.webp'; };
    el.src = f1;
    if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var pre = new Image(); pre.onload = function(){
      var on = false, n = 0;
      var t = setInterval(function(){ if(!document.body.contains(el)) { clearInterval(t); return; }
        n++; var phase = n % 16;              // 6번 흔들고 10번 쉼 (0.26초 간격)
        on = phase < 6 ? !on : false; el.src = on ? f2 : f1; }, 260);
      timers.set(el, t);
    };
    pre.src = f2;
  }
  window.SUI = { prop: run, sticker: sticker };
})();
