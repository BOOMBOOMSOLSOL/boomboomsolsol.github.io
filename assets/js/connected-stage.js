(() => {
  const room = document.querySelector('[data-connected]');
  if (!room) return;
  const get = key => room.querySelector('[data-' + key + ']');
  const panels = [...room.querySelectorAll('[data-panel]')];
  const note = room.querySelector('textarea');
  const topics = [
    ['주제 좁히기', '주제가 너무 넓으면 어떻게 하죠?', '“환경을 조사해 줘”에서 장소와 기간을 좁혀 보세요. “우리 학교에서 일주일 동안 가장 많이 버리는 일회용품은 무엇일까?”로 바꾸면 직접 확인할 수 있습니다.'],
    ['출처 확인', 'AI가 알려 준 자료를 그대로 인용해도 되나요?', '먼저 원문을 열어 저자와 발행일을 확인하세요. AI가 인용한 문장을 찾아 앞뒤 맥락과 수치가 같은지 비교하세요. 원문을 찾을 수 없다면 근거로 쓰지 마세요.'],
    ['내 말로 발표하기', 'AI가 쓴 문장을 어떻게 내 말로 바꾸나요?', '화면을 잠시 닫고 친구에게 핵심을 한 문장으로 설명해 보세요. 직접 관찰한 사례를 덧붙이고, 원문을 다시 열어 뜻이 바뀌지 않았는지 확인하세요.']
  ];
  const followups = [
    '같은 주제를 우리 반에서 하루 동안 조사한다면, 무엇을 세어 볼 수 있을까요?',
    '우리 학교 학생 30명을 조사한 결과를 “전국 학생”의 이야기로 소개해도 될까요? 어떤 표현으로 고치면 좋을까요?',
    '친구가 “왜 그렇게 생각해?”라고 묻는다면, 직접 관찰한 어떤 장면을 들려주겠어요?'
  ];
  const counts = [7, 12, 5];
  const hearts = [4, 8, 6];
  const audience = counts.reduce((a,b) => a+b, 0);
  let vote, liked, posted;
  const buttons = (key, handler) => topics.map((topic, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.onclick = () => handler(i);
    get(key).append(button);
    return button;
  });
  const polls = buttons('poll', i => {
    vote = i;
    show(1, false);
    const title = get('title');
    if (window.matchMedia('(max-width:760px)').matches &&
        title.getBoundingClientRect().top < 100) {
      title.scrollIntoView({block:'start', behavior:'instant'});
    }
  });
  const board = buttons('board', i => {
    liked = liked === i ? null : i;
    show(2, false);
    get('feedback').textContent = liked === null ? '공감을 취소했습니다.' : '공감한 주제 · '+topics[liked][0];
    if (liked !== null) display('공감한 질문', topics[liked][1]);
  });
  const bars = topics.map(([name]) => {
    const row = document.createElement('div');
    const label = document.createElement('span');
    label.textContent = name;
    const bar = document.createElement('i');
    const value = document.createElement('b');
    row.append(label, bar, value);
    get('chart').append(row);
    return {bar,value};
  });
  function svg(parent, tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
    Object.entries(attrs).forEach(([key,v]) => el.setAttribute(key,v));
    get(parent).append(el);
    return el;
  }
  const points = Array.from({length:audience}, (_, i) => {
    const r = Math.sqrt((i+1)/audience), angle = i*2.4;
    return [200+168*r*Math.cos(angle), 100+94*r*Math.sin(angle)];
  });
  points.push([200,100]);
  points.forEach(([x,y],i) => {
    for(let j=0;j<i;j++){
      const [x2,y2] = points[j];
      const distance = Math.hypot(x-x2,y-y2);
      if(distance<128) svg('edges','line',{x1:x,y1:y,x2,y2,'data-range':distance, 'data-mine':i===audience});
    }
    svg('stars','circle',{cx:x,cy:y,r:i===audience?6:2+i%3,style:'animation-delay:-'+i*.17+'s'});
  });
  function display(title, detail) {
    get('title').textContent = title;
    get('detail').textContent = detail;
  }
  function show(step, focus=true) {
    panels.forEach((p,i) => p.hidden = i!==step);
    get('index').textContent = '0'+(step+1)+' / 04';
    get('count').textContent = '참여 '+(audience+Number(step>0))+'명';
    get('stars').lastElementChild.style.opacity = step ? 1 : 0;
    for (const line of get('edges').children) {
      const mine = line.dataset.mine === 'true';
      line.style.opacity = mine && !step ? 0 : Number(line.dataset.range)<[60,76,96,128][step] ? (mine ? .92 : .42) : 0;
    }
    get('chart').hidden = step!==1 || vote===null;
    if(step===0) display('수행평가부터 발표까지', 'AI 활용의 기술');
    if(step===1) {
      display(vote===null?'청중 투표':'투표 결과', vote===null?'내 휴대폰에서 한 가지를 골라 주세요.':'내 선택 · '+topics[vote][0]);
      polls.forEach((b,i) => {
        b.textContent = topics[i][0];
        b.setAttribute('aria-pressed',i===vote);
        const n = counts[i]+Number(i===vote);
        bars[i].bar.style.width = (100*n/(audience+1))+'%';
        bars[i].value.textContent = n+'명';
      });
      get('next').disabled = vote===null;
    }
    if(step===2) {
      display(posted?'내 익명 질문':'청중의 질문',posted || topics[vote][1]);
      board.forEach((b,i) => {
        b.textContent = topics[i][1]+'  '+(liked===i?'♥ ':'♡ ')+(hearts[i]+Number(liked===i));
        b.setAttribute('aria-pressed',liked===i);
      });
    }
    if(step===3) {
      const i = liked ?? vote;
      display(liked===null?'투표 주제와 관련된 질문':'공감한 질문',topics[i][1]);
      get('answer').textContent = topics[i][2];
      get('followup').textContent = followups[i];
    }
    if(focus) {
      panels[step].querySelector('h3').focus({preventScroll:true});
      if (window.matchMedia('(max-width:760px)').matches) {
        room.querySelector('.cn-room').scrollIntoView({block:'start'});
      }
    }
  }
  function reset(focus=true) {
    vote = liked = null;
    get('feedback').textContent = posted = note.value = '';
    get('post').disabled = true;
    show(0, focus);
  }
  get('join').onclick = () => show(1);
  get('next').onclick = () => show(2);
  note.oninput = () => get('post').disabled = !note.value.trim() || note.value.trim()===posted;
  get('post').onclick = () => {
    posted = note.value.trim();
    get('post').disabled = true;
    show(2,false);
    get('feedback').textContent = '내 질문을 강연 화면에 띄웠습니다.';
    if (window.matchMedia('(max-width:760px)').matches) {
      room.querySelector('.cn-room').scrollIntoView({block:'start'});
    }
  };
  get('finish').onclick = () => show(3);
  get('return').onclick = () => show(2);
  get('reset').onclick = () => reset();
  room.hidden = false;
  reset(false);
})();
