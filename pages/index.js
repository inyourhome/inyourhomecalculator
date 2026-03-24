import Head from 'next/head'

const calculatorHtml = `<!doctype html>
<meta charset="utf-8" />
<style>
@import url('https://fonts.googleapis.com/css2?family=Pretendard&display=swap');
html{overflow-y:scroll;scrollbar-gutter:stable}
body{margin:0;background:#f9f9f9;font-family:Pretendard,system-ui,sans-serif}

/* Tabs */
.tabs-wrap,.subtabs-wrap{max-width:600px;margin:40px auto 0;padding:0 16px;box-sizing:border-box}
.subtabs-wrap{margin-top:10px;display:none}
.tabs,.subtabs{border-radius:999px;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:0 10px 30px rgba(0,0,0,.08)}
.tabs{background:#ff7a00;padding:6px}
.subtabs{background:#000;padding:3px;gap:8px;box-shadow:0 10px 30px rgba(0,0,0,.06)}
.tab-btn,.subtab-btn{flex:1;border:0;background:transparent;color:#fff;font-weight:800;cursor:pointer;border-radius:999px;line-height:1;transition:.2s}
.tab-btn{font-size:20px;letter-spacing:-.5px;padding:12px 8px}
.subtab-btn{font-size:14px;letter-spacing:-.3px;padding:6px}
.tab-btn:hover{color:#000}
.tab-btn.active,.subtab-btn.active{background:#fff;color:#000}
@media (max-width:520px){.tab-btn{font-size:16px;padding:10px 6px}.subtab-btn{font-size:12px;padding:6px 4px}}

/* Shared UI */
.calc-section{display:none}
.calc-section.active{display:block}
.card{max-width:600px;margin:18px auto;background:#fff;border-radius:20px;padding:40px 32px;box-shadow:0 10px 30px rgba(0,0,0,.08);text-align:center}
.title{font-size:28px;font-weight:800;color:#333;margin:0 0 30px;position:relative}
.title:after{content:"";position:absolute;left:50%;transform:translateX(-50%);bottom:-10px;width:40px;height:4px;background:#ff7a00;border-radius:2px}
label{display:block;margin:0 0 6px;font-weight:700;color:#444;text-align:left}
input{width:100%;border:1px solid #ccc;border-radius:8px;padding:12px;margin:0 0 24px;font-size:16px;box-sizing:border-box}

.unit-toggle{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin:8px 0 18px}
.unit-btn{border:1px solid #ddd;background:#fff;border-radius:999px;padding:8px 12px;font-weight:800;font-size:13px;cursor:pointer;line-height:1}
.unit-btn.active{border-color:#ff7a00;background:#ffefe1;color:#ff7a00}
.unit-btn:hover{border-color:#bbb}

.actions{display:flex;gap:10px;align-items:stretch;justify-content:center}
button.calc{flex:1;border:0;border-radius:8px;cursor:pointer;font-weight:900;transition:.2s;background:#ff7a00;color:#fff;height:44px;font-size:22px}
button.calc:hover{background:#e86f00}
button.copy{width:120px;height:44px;background:#fff;color:#ff7a00;border:1px solid #ff7a00;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;border-radius:8px;cursor:pointer;transition:.2s}
button.copy:hover{background:#ff7a00;color:#fff}

.result-wrap{margin-top:28px;border-top:1px solid #ddd;padding-top:28px}
.result-title{font-size:22px;font-weight:900;color:#222;margin:0 0 14px;text-align:center}
.result-table{width:100%;border-collapse:collapse;border:1px solid #e6e6e6;table-layout:fixed}
.result-table thead th{background:#f7f7f7;font-weight:800;color:#333;padding:16px 0;border-right:1px solid #e6e6e6;font-size:18px;text-align:center}
.result-table thead th:last-child{border-right:0}
.result-table tbody td{text-align:center;padding:24px 0;color:#555;border-top:1px solid #e6e6e6;border-right:1px solid #e6e6e6;font-size:16px}
.result-table tbody td:last-child{border-right:0}

/* Emphasis values */
#section-tile #tileResBoxes{font-weight:900;color:#222}
#section-wall #wallResHeight,
#section-wall #wallResQty{font-weight:900;color:#222}

.helper{font-size:12px;color:#777;text-align:center}
.inline-guide{display:none;margin:12px 0 0;padding:12px 14px;border:1px solid rgba(255,122,0,.25);background:#fff6ef;border-radius:12px;font-size:12px;font-weight:700;color:#c65d00;text-align:left;line-height:1.5;box-shadow:0 6px 18px rgba(255,122,0,.08)}
.inline-guide.show{display:block}
.selection-note{display:none;margin:10px 0 0;padding:0 2px;font-size:12px;font-weight:700;color:#5c4b3c;text-align:left;line-height:1.7}
.selection-note.show{display:block}
.selection-note .star-line{display:block}

/* Temba preview */
.preview-2d{max-width:600px;margin:24px auto 20px;background:#fff;border-radius:20px;padding:24px 24px 28px;box-shadow:0 10px 30px rgba(0,0,0,.08);text-align:center}
.preview-2d .title{font-size:22px;margin:0 0 12px;text-align:center}
#svgWrap{width:100%;height:260px;border:1px dashed #e5e5e5;border-radius:12px;background:#fafafa;overflow:hidden}
.preview-2d svg{width:100%;height:100%;display:block}
.dim-text{font-size:12px;fill:#111;paint-order:stroke;stroke:#fff;stroke-width:2px}
.rect-shape{fill:#fff;stroke:#222;stroke-width:1}
.dim-line{stroke:#000;stroke-width:3;opacity:.5}
.area-chip{font-size:11px;font-weight:700}
.baseboard-shape{fill:#d9cdbf;stroke:#5c4b3c;stroke-width:1}
.baseboard-text{font-size:11px;fill:#2f241c;paint-order:stroke;stroke:#fff;stroke-width:2px;font-weight:800}
.preview-2d.is-empty .dim-text,.preview-2d.is-empty .dim-line,.preview-2d.is-empty .rect-shape,.preview-2d.is-empty .area-chip,.preview-2d.is-empty .baseboard-shape,.preview-2d.is-empty .baseboard-text{opacity:0}
.molding-buttons{display:flex;gap:10px;justify-content:center;align-items:center;margin:0 0 10px;flex-wrap:wrap}
.mold-btn{padding:8px 14px;border:1px solid #d9d9d9;border-radius:999px;background:#fff;cursor:pointer;font-weight:800;font-size:14px}
.mold-btn:hover{border-color:#bbb}
.mold-btn.active{background:#ffefe1;border-color:#ff7a00;color:#ff7a00}

/* ===== Dark mode support (accent stays #ff7a00) ===== */
@media (prefers-color-scheme: dark){
  body{background:#0f0f10;color:#eaeaea}
  .card,.preview-2d{background:#161616;box-shadow:0 10px 30px rgba(0,0,0,.6)}
  .title{color:#f1f1f1}
  .title:after{background:#ff7a00}
  label{color:#d0d0d0}
  input{background:#111;border-color:#2a2a2a;color:#f1f1f1}
  input::placeholder{color:#8a8a8a}
  .result-table{border-color:#2a2a2a}
  .result-table thead th{background:#1f1f1f;color:#eaeaea;border-right-color:#2a2a2a}
  .result-table tbody td{color:#dcdcdc;border-top-color:#2a2a2a;border-right-color:#2a2a2a}
  .helper{color:#9a9a9a}
  .unit-btn{background:#161616;border-color:#2a2a2a;color:#eaeaea}
  .unit-btn.active{border-color:#ff7a00;background:rgba(255,122,0,.15);color:#ff7a00}
  button.calc{background:#ff7a00;color:#111}
  button.calc:hover{background:#e86f00}
  button.copy{background:#161616;color:#ff7a00;border-color:#ff7a00}
  button.copy:hover{background:#ff7a00;color:#111}
  .tabs{background:#ff7a00}
  .tab-btn{color:#111}
  .tab-btn.active{background:#161616;color:#ff7a00}
  .subtabs{background:#000}
  .subtab-btn.active{background:#161616;color:#ff7a00}
  #svgWrap{background:#121212;border-color:#2a2a2a}
  .rect-shape{fill:#161616;stroke:#dcdcdc}
  .dim-text{fill:#eaeaea;stroke:#000}
  .dim-line{stroke:#eaeaea}
  .baseboard-text{fill:#f2e8db;stroke:#000}
}
</style>

<div class="tabs-wrap">
  <div class="tabs">
    <button type="button" class="tab-btn active" data-target="section-temba">템바보드</button>
    <button type="button" class="tab-btn" data-target="section-tile">데코타일</button>
    <button type="button" class="tab-btn" data-target="section-wall">벽지</button>
  </div>
</div>

<div class="subtabs-wrap" id="tileSubTabs">
  <div class="subtabs">
    <button type="button" class="subtab-btn active" data-size="450">450각</button>
    <button type="button" class="subtab-btn" data-size="600">600각</button>
  </div>
</div>

<div class="subtabs-wrap" id="wallSubTabs">
  <div class="subtabs">
    <button type="button" class="subtab-btn active" data-wall="diamang">디아망</button>
    <button type="button" class="subtab-btn" data-wall="silk">실크</button>
    <button type="button" class="subtab-btn" data-wall="hapji">합지</button>
    <button type="button" class="subtab-btn" data-wall="narrow">소폭 합지</button>
  </div>
</div>

<div id="section-temba" class="calc-section active">
  <div class="card" id="popup-wrap">
    <div class="title">템바보드 수량 계산기</div>
    <div class="unit-toggle" id="tembaUnitToggle">
      <button type="button" class="unit-btn" data-unit="m">m</button>
      <button type="button" class="unit-btn" data-unit="cm">cm</button>
      <button type="button" class="unit-btn" data-unit="mm">mm</button>
    </div>
    <div>
      <label for="name">가로 (<span id="tembaUnitLabelW">단위</span>)</label>
      <input type="number" id="name" placeholder="단위 선택 후 입력">
      <label for="name2">세로 (<span id="tembaUnitLabelH">단위</span>)</label>
      <input type="number" id="name2" placeholder="단위 선택 후 입력">
    </div>
    <div class="actions">
      <button type="button" class="calc" id="calcFunc">계산하기</button>
    </div>
    <div class="inline-guide" id="tembaGuide">⚠️ 단위를 먼저 선택해 주세요.</div>
    <div class="selection-note" id="tembaSelectionNote"></div>
    <div class="result-wrap">
      <div class="result-title">예상소요량</div>
      <table class="result-table">
        <thead><tr>
          <th>60cm</th>
          <th>30cm</th>
          <th>마감몰딩<br><span style="font-size:12px;color:#777;font-weight:700">(재단필요시 배송메세지에 기재)</span></th>
          <th>걸레받이</th>
        </tr></thead>
        <tbody><tr>
          <td id="res60">-</td><td id="res30">-</td><td id="resMold">-</td><td id="resBase">-</td>
        </tr></tbody>
      </table>
    </div>
  </div>
</div>

<div id="section-tile" class="calc-section">
  <div class="card" id="popup-wrap-tile">
    <div class="title">데코타일 수량 계산기</div>
    <div class="unit-toggle" id="tileUnitToggle">
      <button type="button" class="unit-btn" data-unit="m">m</button>
      <button type="button" class="unit-btn" data-unit="cm">cm</button>
      <button type="button" class="unit-btn" data-unit="mm">mm</button>
    </div>
    <div>
      <label for="tileW">가로 (<span id="tileUnitLabelW">단위</span>)</label>
      <input type="number" id="tileW" placeholder="단위 선택 후 입력">
      <label for="tileH">세로 (<span id="tileUnitLabelH">단위</span>)</label>
      <input type="number" id="tileH" placeholder="단위 선택 후 입력">
    </div>
    <div class="actions">
      <button type="button" class="calc" id="tileCalc">계산하기</button>
    </div>
    <div class="inline-guide" id="tileGuide">⚠️ 단위를 먼저 선택해 주세요.</div>
    <div class="result-wrap">
      <div class="result-title">예상소요량</div>
      <table class="result-table">
        <thead><tr><th>면적</th><th>필요 장수</th><th>필요 박스</th></tr></thead>
        <tbody><tr><td id="tileResArea">-</td><td id="tileResTiles">-</td><td id="tileResBoxes">-</td></tr></tbody>
      </table>
      <div class="helper" id="tileHelper" style="margin-top:10px">600각 기준 · 1박스 = 9장 · 1장 = 0.36㎡</div>
    </div>
  </div>
</div>

<div id="section-wall" class="calc-section">
  <div class="card" id="popup-wrap-wall">
    <div class="title">벽지 수량 계산기</div>
    <div class="unit-toggle" id="wallUnitToggle" style="margin-top:0">
      <button type="button" class="unit-btn" data-unit="m">m</button>
      <button type="button" class="unit-btn" data-unit="cm">cm</button>
      <button type="button" class="unit-btn" data-unit="mm">mm</button>
    </div>
    <div>
      <label for="wallW">벽면 가로폭 (<span id="wallUnitLabelW">단위</span>)</label>
      <input type="number" id="wallW" placeholder="단위 선택 후 입력">
      <label for="wallH">실측 벽높이 (<span id="wallUnitLabelH">단위</span>)</label>
      <input type="number" id="wallH" placeholder="단위 선택 후 입력">
    </div>
    <div class="molding-buttons" id="wallAllowance" style="margin:4px 0 6px">
      <button type="button" class="mold-btn" data-add="5">+5cm</button>
      <button type="button" class="mold-btn active" data-add="10">+10cm</button>
    </div>
    <div class="helper" style="margin:-2px 0 10px">시공 여유를 위해 <b>+5cm</b> 또는 <b>+10cm</b>를 선택해 주세요</div>
    <div class="actions">
      <button type="button" class="calc" id="wallCalc">계산하기</button>
    </div>
    <div class="inline-guide" id="wallGuide">⚠️ 단위를 먼저 선택해 주세요.</div>
    <div class="result-wrap">
      <div class="result-title">예상소요량</div>
      <table class="result-table">
        <thead><tr><th>실측 벽높이</th><th>추천 벽높이</th><th>필요 수량</th></tr></thead>
        <tbody><tr><td id="wallResWidth">-</td><td id="wallResHeight">-</td><td id="wallResQty">-</td></tr></tbody>
      </table>
      <div class="helper" id="wallHelper" style="margin-top:10px">합지 기준 · 벽면 가로폭 ÷ 93cm = 필요수량(올림) · 벽높이는 구매단위로 올림</div>
    </div>
  </div>
</div>

<div class="preview-2d is-empty" id="tembaPreview">
  <div class="title">시공 면적 미리보기</div>
  <div class="molding-buttons" id="moldingButtons">
    <button type="button" class="mold-btn" data-type="L">ㄱ자 마감몰딩</button>
    <button type="button" class="mold-btn" data-type="M">ㅁ자 마감몰딩</button>
    <button type="button" class="mold-btn" data-baseboard="1">걸레받이</button>
  </div>
  <div id="svgWrap">
    <svg id="previewSVG" viewBox="0 0 600 260" preserveAspectRatio="xMidYMid meet">
      <g id="centerGroup" transform="translate(300,110)">
        <rect id="rect" class="rect-shape" x="-100" y="-60" width="200" height="120"></rect>
        <rect id="baseboardRect" class="baseboard-shape" x="-100" y="46" width="200" height="14" style="display:none"></rect>
        <g id="layoutGroup"></g>
        <line id="hLine" class="dim-line" x1="-100" y1="-60" x2="100" y2="-60"></line>
        <line id="vLine" class="dim-line" x1="-100" y1="-60" x2="-100" y2="60"></line>
        <text id="hLabel" class="dim-text" x="0" y="-64" text-anchor="middle">가로 0cm</text>
        <text id="vLabel" class="dim-text" x="-100" y="0" text-anchor="middle" dominant-baseline="central" transform="rotate(-90 -100,0)">세로 0cm</text>
        <text id="baseboardLabel" class="baseboard-text" x="0" y="53" text-anchor="middle" dominant-baseline="central" style="display:none">걸레받이 70mm</text>
      </g>
      <g id="scrapGroup" transform="translate(300,210)"></g>
    </svg>
  </div>
  <div class="helper">계산하기를 누르면 시공 면적 미리보기가 표시됩니다</div>
  <div style="display:flex;gap:10px;align-items:center;justify-content:center;margin-top:10px;flex-wrap:wrap">
    <button type="button" class="copy" id="copyBtn">주문서 복사</button>
  </div>
</div>

<script>
${`(function(){
  var id=function(i){return document.getElementById(i)};
  var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};

  var floor=function(n,p){if(p===void 0)p=0;var m=Math.pow(10,p);return Math.floor(n*m)/m};
  var ceil=function(n,p){if(p===void 0)p=0;var m=Math.pow(10,p);return Math.ceil(n*m)/m};
  var round=function(n,p){if(p===void 0)p=0;var m=Math.pow(10,p);return Math.round(n*m)/m};
  var lenToCm=function(raw,u){var v=parseFloat(raw); if(!v) return 0; return u==='mm'?v/10:u==='m'?v*100:v};

  var legacyCopy=function(t){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta)};
  var copy=function(t){
    if(navigator.clipboard&&navigator.clipboard.writeText){
      return navigator.clipboard.writeText(t).catch(function(){legacyCopy(t)});
    }
    legacyCopy(t);
    return Promise.resolve();
  };

  var tembaUnit=null, tileUnit=null, tileSize=600, wallUnit=null, wallType='hapji', wallAddCm=10;
  var tileSub=id('tileSubTabs'), wallSub=id('wallSubTabs'), preview=id('tembaPreview');

  function toggleGuide(guideId,show){
    var el=id(guideId);
    if(!el) return;
    el.classList.toggle('show',!!show);
  }

  function moldType(){
    var a=document.querySelector('#moldingButtons .mold-btn.active[data-type]');
    return a?a.dataset.type:null;
  }

  function hasBaseboard(){
    return !!document.querySelector('#moldingButtons .mold-btn.active[data-baseboard]');
  }

  function renderTembaSelectionNote(){
    var el=id('tembaSelectionNote');
    if(!el) return;
    var lines=[];
    var type=moldType();
    if(type==='L') lines.push('* ㄱ자 마감몰딩');
    if(type==='M') lines.push('* ㅁ자 마감몰딩');
    if(hasBaseboard()) lines.push('* 걸레받이');
    if(lines.length){
      el.innerHTML=lines.map(function(line){return '<span class="star-line">'+line+'</span>';}).join('');
      el.classList.add('show');
    }else{
      el.innerHTML='';
      el.classList.remove('show');
    }
  }

  function needUnit(u,guideId){
    var missing=!u;
    if(guideId) toggleGuide(guideId,missing);
    if(missing){
      alert('단위를 먼저 선택해 주세요');
      return true;
    }
    return false;
  }

  function setTab(target){
    $$('.tab-btn').forEach(function(b){b.classList.toggle('active',b.dataset.target===target)});
    $$('.calc-section').forEach(function(s){s.classList.toggle('active',s.id===target)});
    if(tileSub) tileSub.style.display=(target==='section-tile')?'block':'none';
    if(wallSub) wallSub.style.display=(target==='section-wall')?'block':'none';
    if(preview) preview.style.display=(target==='section-temba')?'block':'none';
    if(target==='section-temba' && id('name') && id('name2') && id('name').value && id('name2').value && !preview.classList.contains('is-empty')) update2D();
  }

  $$('.tab-btn').forEach(function(b){
    b.addEventListener('click',function(){setTab(b.dataset.target)});
  });

  function toUnitVal(cm,u){
    return u==='mm'?Math.round(cm*10):u==='m'?Number((cm/100).toFixed(2)):Math.round(cm);
  }

  function updatePlaceholders(){
    if(id('tileW')) id('tileW').placeholder = tileUnit ? ('예: '+toUnitVal(300,tileUnit)) : '단위 선택 후 입력';
    if(id('tileH')) id('tileH').placeholder = tileUnit ? ('예: '+toUnitVal(240,tileUnit)) : '단위 선택 후 입력';
    if(id('wallW')) id('wallW').placeholder = wallUnit ? ('예: '+toUnitVal(320,wallUnit)) : '단위 선택 후 입력';
    if(id('wallH')) id('wallH').placeholder = wallUnit ? ('예: '+toUnitVal(223,wallUnit)) : '단위 선택 후 입력';
    if(id('name')) id('name').placeholder = tembaUnit ? ' ' : '단위 선택 후 입력';
    if(id('name2')) id('name2').placeholder = tembaUnit ? ('최대 '+toUnitVal(242,tembaUnit)+tembaUnit) : '단위 선택 후 입력';
  }

  function bindUnit(wrapId,setUnit,labels,afterCalc){
    var wrap=id(wrapId);
    if(!wrap) return;
    $$('#'+wrapId+' .unit-btn').forEach(function(btn){
      btn.addEventListener('click',function(){
        var du=btn.dataset.unit;
        var u=(du==='mm'||du==='m')?du:'cm';
        $$('#'+wrapId+' .unit-btn').forEach(function(b){b.classList.toggle('active',b===btn)});
        setUnit(u);
        if(wrapId==='tembaUnitToggle') toggleGuide('tembaGuide',false);
        if(wrapId==='tileUnitToggle') toggleGuide('tileGuide',false);
        if(wrapId==='wallUnitToggle') toggleGuide('wallGuide',false);
        labels.forEach(function(labelId){var el=id(labelId); if(el) el.textContent=u});
        updatePlaceholders();
        renderTembaSelectionNote();
        afterCalc();
      });
    });
  }

  bindUnit('tembaUnitToggle',function(u){tembaUnit=u},['tembaUnitLabelW','tembaUnitLabelH'],function(){if(id('name').value&&id('name2').value) doTemba()});
  bindUnit('tileUnitToggle',function(u){tileUnit=u},['tileUnitLabelW','tileUnitLabelH'],function(){if(id('tileW').value&&id('tileH').value) doTile()});
  bindUnit('wallUnitToggle',function(u){wallUnit=u},['wallUnitLabelW','wallUnitLabelH'],function(){if(id('wallW').value&&id('wallH').value) doWall()});

  function wallWidth(t){return t==='narrow'?53:(t==='diamang'||t==='silk')?106:93}
  function wallLabel(t){return t==='diamang'?'디아망':t==='silk'?'실크':t==='narrow'?'소폭 합지':'합지'}

  var wallBuyUnits={
    silk:[100,120,140,150,160,190,200,210,215,220,230,235,240,245,250,260,270,280,290,300,310],
    hapji:[50,70,80,90,110,130,150,170,180,190,200,210,215,220,225,230,235,240,245,250,260,270,280,290,300,310,320,330,340],
    diamang:[70,100,130,150,180,210,220,230,240,250,260,270,280,300,310],
    narrow:[50,70,80,100,110,130,150,160,170,180,190,200,210,220,230,235,240,245,250,255,260,265,270,275,280,290,300,310,320,330,340]
  };

  function unitsFor(t){return t==='silk'?wallBuyUnits.silk:t==='diamang'?wallBuyUnits.diamang:t==='narrow'?wallBuyUnits.narrow:wallBuyUnits.hapji}
  function pickNextUnit(cm,units){
    var max=units[units.length-1];
    if(max!=null && cm>max) return null;
    for(var i=0;i<units.length;i++){ if(units[i]>=cm) return units[i]; }
    return max!=null?max:cm;
  }

  function updateWallHelper(){
    var w=wallWidth(wallType);
    if(id('wallHelper')) id('wallHelper').textContent = wallLabel(wallType)+' 기준 · 벽면 가로폭 ÷ '+w+'cm = 필요수량(올림) · 벽높이는 구매단위로 올림';
  }

  function updateTileHelper(){
    var a=tileSize===450?0.45*0.45:0.6*0.6;
    if(id('tileHelper')) id('tileHelper').textContent = (tileSize===450?'450각':'600각')+' 기준 · 1박스 = 9장 · 1장 = '+(tileSize===450?round(a,4):round(a,2))+'㎡';
  }

  $$('#tileSubTabs .subtab-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      $$('#tileSubTabs .subtab-btn').forEach(function(b){b.classList.toggle('active',b===btn)});
      tileSize=parseInt(btn.dataset.size,10)||600;
      updateTileHelper();
      if(id('tileW').value&&id('tileH').value) doTile();
    });
  });

  $$('#wallSubTabs .subtab-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      $$('#wallSubTabs .subtab-btn').forEach(function(b){b.classList.toggle('active',b===btn)});
      wallType=btn.dataset.wall||'hapji';
      updateWallHelper();
      if(id('wallW').value&&id('wallH').value) doWall();
    });
  });

  $$('#wallAllowance .mold-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      $$('#wallAllowance .mold-btn').forEach(function(b){b.classList.toggle('active',b===btn)});
      wallAddCm=parseFloat(btn.dataset.add)||10;
      if(id('wallW').value&&id('wallH').value) doWall();
    });
  });

  $$('#moldingButtons .mold-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      if(btn.dataset.baseboard){
        btn.classList.toggle('active');
      }else{
        var on=btn.classList.contains('active');
        $$('#moldingButtons .mold-btn[data-type]').forEach(function(b){b.classList.remove('active')});
        if(!on) btn.classList.add('active');
      }
      renderTembaSelectionNote();
      if(id('name').value&&id('name2').value) doTemba();
      else if(!preview.classList.contains('is-empty')) update2D();
    });
  });

  function buildCopyText(rawW,rawH,unit){
    var type=moldType();
    var hasBase=hasBaseboard();
    var deltaCm=(type?(type==='L'?2:0):0)+(hasBase?7:0);
    var delta=unit==='mm'?deltaCm*10:unit==='m'?deltaCm/100:deltaCm;
    var hAdj=Math.max(0,(parseFloat(rawH)||0)-delta);
    var lines=['가로 '+rawW+unit+' X 세로 '+hAdj+unit];
    if(type==='L') lines.push('* ㄱ자 마감몰딩');
    if(type==='M') lines.push('* ㅁ자 마감몰딩');
    if(hasBase) lines.push('* 걸레받이');
    return lines.join('\n');
  }

  if(id('calcFunc')) id('calcFunc').addEventListener('click',doTemba);
  if(id('copyBtn')) id('copyBtn').addEventListener('click',function(){
    if(needUnit(tembaUnit,'tembaGuide')) return;
    var w=(id('name').value||'').trim();
    var h=(id('name2').value||'').trim();
    if(!w||!h) return alert('가로/세로 값을 입력해 주세요');
    var text=buildCopyText(w,h,tembaUnit);
    copy(text);
    renderTembaSelectionNote();
    alert('주문서가 클립보드에 복사되었습니다. 배송메세지에 붙여넣어주세요.\n\n'+text);
  });

  ['name','name2'].forEach(function(key){
    var el=id(key);
    if(!el) return;
    el.addEventListener('input',function(){
      if(tembaUnit && id('name').value && id('name2').value) doTemba();
    });
  });

  function doTemba(){
    if(needUnit(tembaUnit,'tembaGuide')) return;
    var wCm=lenToCm(id('name').value,tembaUnit);
    var hCm=lenToCm(id('name2').value,tembaUnit);
    if(!wCm||!hCm) return alert('면적을 입력해 주세요');

    var type=moldType();
    var effH=Math.max(0,hCm-(type?(type==='L'?2:0):0)-(hasBaseboard()?7:0));
    if(effH<=0) return alert('마감몰딩/걸레받이 두께로 인해 세로가 0 이하가 되었습니다. 값을 조정해 주세요.');

    var repeat=floor(242/effH,0)||1;
    var base=wCm/60/repeat;
    var out60=(round(base,0)-base===0.5)?floor(base,0):round(base,0);
    var out30=(base-out60>0)?ceil(base-out60,0):'-';
    var outM=ceil(wCm/244,0);

    id('res60').textContent=String(out60);
    id('res30').textContent=String(out30);
    id('resMold').textContent=String(outM);

    var baseQty='-';
    if(hasBaseboard()){
      baseQty=outM*2;
    }
    id('resBase').textContent=String(baseQty);

    if(preview) preview.classList.remove('is-empty');
    update2D();
  }

  if(id('tileCalc')) id('tileCalc').addEventListener('click',doTile);
  ['tileW','tileH'].forEach(function(key){
    var el=id(key);
    if(!el) return;
    el.addEventListener('input',function(){
      if(tileUnit && id('tileW').value && id('tileH').value) doTile();
    });
  });

  function doTile(){
    if(needUnit(tileUnit,'tileGuide')) return;
    var wCm=lenToCm(id('tileW').value,tileUnit);
    var hCm=lenToCm(id('tileH').value,tileUnit);
    if(!wCm||!hCm) return alert('면적을 입력해 주세요');

    var area=(wCm/100)*(hCm/100);
    var tileA=tileSize===450?0.45*0.45:0.6*0.6;
    var tiles=Math.ceil(area/tileA);
    var boxes=Math.ceil(tiles/9);
    var pyeong=area/3.305785;

    id('tileResTiles').textContent=String(tiles);
    id('tileResBoxes').textContent=String(boxes);
    id('tileResArea').textContent=round(area,2)+'㎡ ('+round(pyeong,1)+'평)';
  }

  if(id('wallCalc')) id('wallCalc').addEventListener('click',doWall);
  ['wallW','wallH'].forEach(function(key){
    var el=id(key);
    if(!el) return;
    el.addEventListener('input',function(){
      if(wallUnit && id('wallW').value && id('wallH').value) doWall();
    });
  });

  function doWall(){
    if(needUnit(wallUnit,'wallGuide')) return;
    var wCm=lenToCm(id('wallW').value,wallUnit);
    var hCm=lenToCm(id('wallH').value,wallUnit);
    if(!wCm||!hCm) return alert('면적을 입력해 주세요');

    var width=wallWidth(wallType);
    var qty=Math.ceil(wCm/width);
    var adjusted=hCm+wallAddCm;
    var units=unitsFor(wallType);
    var recH=pickNextUnit(round(adjusted,1),units);

    if(recH==null){
      alert('구매단위 최대치를 넘었습니다. 단위를 다시 확인해 주세요.');
      return;
    }

    id('wallResQty').textContent=String(qty);
    id('wallResWidth').textContent=round(hCm,1)+'cm';
    id('wallResHeight').textContent=String(recH)+'cm';
  }

  function update2D(){
    var BASEBOARD_CM = 7;
    if(!tembaUnit) return;

    var inW=lenToCm(id('name').value,tembaUnit);
    var inH=lenToCm(id('name2').value,tembaUnit);
    var type=moldType();
    var thick=type?(type==='L'?2:0):0;
    var baseboardCm=hasBaseboard()?BASEBOARD_CM:0;
    var W=inW;
    var H=Math.max(0,inH-thick-baseboardCm);

    var n60=parseInt(id('res60').textContent||'0',10)||0;
    var r30=(id('res30').textContent||'').trim();
    var n30=(r30==='-'||!r30)?0:(parseInt(r30,10)||0);

    var repeat=H>0?Math.max(1,Math.floor(242/H)):1;
    var total60=n60*repeat;
    var total30=n30*repeat;
    var nominal=W>0?(total60*60+total30*30):0;
    var baseCm=Math.max(W,nominal,1);

    var maxWpx=520, maxHpx=200;
    var s=(baseCm>0&&H>0)?Math.min(maxWpx/baseCm,maxHpx/H):1;
    var outerHpx=Math.max(20,H*s);
    var drawWpx=Math.max(20,baseCm*s);
    var wpx=Math.max(1,W*s);
    var hpx=Math.max(10,H*s);

    id('rect').setAttribute('x',-wpx/2);
    id('rect').setAttribute('y',-hpx/2);
    id('rect').setAttribute('width',wpx);
    id('rect').setAttribute('height',hpx);

    var baseRect=id('baseboardRect');
    var baseLabel=id('baseboardLabel');
    if(hasBaseboard() && baseRect && baseLabel){
      var baseHpx=Math.max(6,BASEBOARD_CM*s);
      baseRect.style.display='block';
      baseRect.setAttribute('x',-wpx/2);
      baseRect.setAttribute('y',hpx/2-baseHpx);
      baseRect.setAttribute('width',wpx);
      baseRect.setAttribute('height',baseHpx);
      baseLabel.style.display='block';
      baseLabel.setAttribute('x',0);
      baseLabel.setAttribute('y',hpx/2-(baseHpx/2));
      baseLabel.textContent='걸레받이 70mm';
    }else if(baseRect && baseLabel){
      baseRect.style.display='none';
      baseLabel.style.display='none';
    }

    id('hLine').setAttribute('x1',-wpx/2);
    id('hLine').setAttribute('y1',-outerHpx/2);
    id('hLine').setAttribute('x2', wpx/2);
    id('hLine').setAttribute('y2',-outerHpx/2);

    id('vLine').setAttribute('x1',-wpx/2);
    id('vLine').setAttribute('y1',-outerHpx/2);
    id('vLine').setAttribute('x2',-wpx/2);
    id('vLine').setAttribute('y2', outerHpx/2);

    id('hLabel').setAttribute('x',0);
    id('hLabel').setAttribute('y',(-outerHpx/2)-4);
    id('hLabel').textContent='가로 '+round(W,1)+'cm';

    var vx=(-wpx/2)-10;
    id('vLabel').setAttribute('x',vx);
    id('vLabel').setAttribute('y',0);
    id('vLabel').setAttribute('transform','rotate(-90 '+vx+' 0)');
    id('vLabel').textContent='세로 '+round(H,1)+'cm';

    var layout=id('layoutGroup');
    while(layout.firstChild) layout.removeChild(layout.firstChild);

    if(!(W>0&&H>0)) return;

    var used=0;
    var pxPerCm=drawWpx/baseCm;
    var cursorX=-wpx/2;
    var mk=function(tag){return document.createElementNS('http://www.w3.org/2000/svg',tag)};

    function drawBlock(xStart,widthCm,fill,stroke,labelW){
      var sw=Math.max(0,widthCm)*pxPerCm;
      var r=mk('rect');
      r.setAttribute('x',xStart);
      r.setAttribute('y',-hpx/2);
      r.setAttribute('width',sw);
      r.setAttribute('height',hpx);
      r.setAttribute('fill',fill);
      r.setAttribute('stroke',stroke);
      layout.appendChild(r);

      var t=mk('text');
      var cx=xStart+sw/2;
      t.setAttribute('text-anchor','middle');
      t.setAttribute('dominant-baseline','central');
      t.setAttribute('class','dim-text area-chip');

      var l1=mk('tspan'); l1.setAttribute('x',cx); l1.setAttribute('y',-10); l1.textContent=labelW+'cm';
      var l2=mk('tspan'); l2.setAttribute('x',cx); l2.setAttribute('dy',12); l2.textContent='x';
      var l3=mk('tspan'); l3.setAttribute('x',cx); l3.setAttribute('dy',12); l3.textContent=round(H,1)+'cm';
      t.appendChild(l1); t.appendChild(l2); t.appendChild(l3);
      layout.appendChild(t);
      return sw;
    }

    function place(nom,fill,stroke){
      var remain=W-used;
      var x=cursorX;
      if(remain<=0){cursorX+=drawBlock(x,nom,'#ffd6d6','#ff3b30',nom); used+=nom; return;}
      if(nom<=remain){cursorX+=drawBlock(x,nom,fill,stroke,nom); used+=nom; return;}
      var a=remain, b=nom-remain;
      var w1=drawBlock(x,a,fill,stroke,round(a,1));
      cursorX+=w1+drawBlock(x+w1,b,'#ffd6d6','#ff3b30',round(b,1));
      used+=nom;
    }

    for(var i=0;i<total60;i++) place(60,'#e9f5ff','#b6dcff');
    for(var j=0;j<total30;j++) place(30,'#eef7e9','#b9df9f');

    var left=W-used;
    if(left>0){
      cursorX+=drawBlock(cursorX,left,'#fff1e6','#ffd3b6',round(left,1));
      used+=left;
    }

    var scrap=id('scrapGroup');
    while(scrap.firstChild) scrap.removeChild(scrap.firstChild);

    var leftoverH=Math.max(0,242-(H>0?Math.floor(242/H)*H:0));
    if(!(H>0&&leftoverH>0)) return;

    var scrapHpx=Math.max(16,leftoverH*s);
    var scrapWpx=(60*total60+30*total30)*pxPerCm;
    var scrapCenterY=110+(hpx/2)+12+(scrapHpx/2);

    var svg=id('previewSVG');
    var wrap=id('svgWrap');
    var neededH=Math.max(260,Math.ceil(scrapCenterY+(scrapHpx/2)+12));
    svg.setAttribute('viewBox','0 0 600 '+neededH);
    wrap.style.height=neededH+'px';

    var scrapCenterX=300-(wpx/2)+(scrapWpx/2);
    scrap.setAttribute('transform','translate('+scrapCenterX+','+scrapCenterY+')');

    var border=mk('rect');
    border.setAttribute('x',-scrapWpx/2);
    border.setAttribute('y',-scrapHpx/2);
    border.setAttribute('width',scrapWpx);
    border.setAttribute('height',scrapHpx);
    border.setAttribute('fill','#ffe5e5');
    border.setAttribute('stroke','#ff6b6b');
    scrap.appendChild(border);

    var xPos=-scrapWpx/2;
    function drawScr(w){
      var sw=w*pxPerCm;
      var r2=mk('rect');
      r2.setAttribute('x',xPos);
      r2.setAttribute('y',-scrapHpx/2);
      r2.setAttribute('width',sw);
      r2.setAttribute('height',scrapHpx);
      r2.setAttribute('fill','#ffd6d6');
      r2.setAttribute('stroke','#ff3b30');
      scrap.appendChild(r2);

      var t2=mk('text');
      var cx=xPos+sw/2;
      t2.setAttribute('text-anchor','middle');
      t2.setAttribute('dominant-baseline','central');
      t2.setAttribute('class','dim-text area-chip');

      var s1=mk('tspan'); s1.setAttribute('x',cx); s1.setAttribute('y',-10); s1.textContent=w+'cm';
      var s2=mk('tspan'); s2.setAttribute('x',cx); s2.setAttribute('dy',12); s2.textContent='x';
      var s3=mk('tspan'); s3.setAttribute('x',cx); s3.setAttribute('dy',12); s3.textContent=round(leftoverH,1)+'cm';
      t2.appendChild(s1); t2.appendChild(s2); t2.appendChild(s3);
      scrap.appendChild(t2);
      xPos+=sw;
    }

    for(var k=0;k<total60;k++) drawScr(60);
    for(var m=0;m<total30;m++) drawScr(30);
  }

  function guard(el,getU,guideId){
    if(!el) return;
    el.addEventListener('focus',function(){
      if(!getU()){
        toggleGuide(guideId,true);
        alert('단위를 먼저 선택해 주세요');
        el.blur();
      }
    });
  }

  updateTileHelper();
  updateWallHelper();
  updatePlaceholders();
  renderTembaSelectionNote();

  guard(id('name'),function(){return tembaUnit},'tembaGuide');
  guard(id('name2'),function(){return tembaUnit},'tembaGuide');
  guard(id('tileW'),function(){return tileUnit},'tileGuide');
  guard(id('tileH'),function(){return tileUnit},'tileGuide');
  guard(id('wallW'),function(){return wallUnit},'wallGuide');
  guard(id('wallH'),function(){return wallUnit},'wallGuide');
})();`}
</script>`

export default function Home() {
  return (
    <>
      <Head>
        <title>In Your Home Calculator</title>
      </Head>
      <iframe
        title="In Your Home Calculator"
        srcDoc={calculatorHtml}
        style={{
          width: '100%',
          minHeight: '2200px',
          border: '0',
          display: 'block',
        }}
      />
    </>
  )
}
