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
  window.SUI = { prop: run };
})();
