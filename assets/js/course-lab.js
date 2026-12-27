(() => {
  const family = document.querySelector('[data-family]');
  if (family) {
    const feedback = {
      number: '하루 정원이 40팀이어서 두 팀은 사진을 찍지 못합니다. 재료비도 40팀분만 들어갑니다.',
      scope: '4,500원일 때 38,000원, 5,000원일 때 34,000원입니다. 총수입 차이 1,000원보다 재료비 차이가 더 크네요.',
      style: '한 팀이 취소하면 수입과 재료비가 함께 줄어요. 아래에서 취소 팀 수를 바꾸며 순위가 바뀌는 지점을 찾아보세요.'
    };
    const cancel = family.querySelector('#cancel');
    const won = n => n.toLocaleString('ko-KR')+'원';
    function calculate() {
      const prices = [4000,4500,5000];
      const teams = [42,38,34-Number(cancel.value)];
      const donations = prices.map((price,i) => (price-1000)*Math.min(40,teams[i]));
      family.querySelector('output').value = cancel.value+'팀';
      const rows = donations.map((amount,i) => {
        const row = document.createElement('div');
        const label = document.createElement('span');
        label.textContent = won(prices[i]);
        const result = document.createElement('b');
        const best = amount === Math.max(...donations);
        if (best) row.className = 'best';
        result.textContent = (best?'최대 ':'')+'기부금 '+won(amount);
        row.append(label,result);
        return row;
      });
      family.querySelector('[data-donation]').replaceChildren(...rows);
    }
    cancel.addEventListener('input',calculate);
    calculate();
    const answers = {
      commute: ['30분 넘게 걸린 학생은 5명 늘었습니다. 전체 학생 수가 달라졌으니 비율도 비교해 보세요.','첫해 40명 ÷ 200명은 20%, 이듬해 45명 ÷ 150명은 30%입니다. 10%포인트 늘었습니다.','두 변화가 함께 나타났습니다. 원인을 조사하려면 마을별 노선과 대기 시간이 어떻게 달라졌는지 확인해야 합니다.'],
      cell: ['빨간 X를 이루던 자매 염색분체가 분리돼 양쪽으로 하나씩 이동합니다. 파란 X도 따라가 보세요.','빨간색 하나와 파란색 하나, 모두 두 개입니다. 분리된 염색분체는 각각 하나의 염색체로 셉니다.','한쪽에 두 개씩, 아직 나뉘지 않은 한 세포 안에 염색체가 총 네 개 있습니다.'],
      visits: ['한 학생이 두 번 들어오면 두 번 집계됩니다. 이 기록으로는 서로 다른 학생이 몇 명인지 알 수 없습니다.','45회에서 30회를 빼면 15회입니다. 조사 시간도 같고 기록한 단위와 결론의 단위도 일치합니다.','머문 시간을 비교하려면 입장 시각과 퇴장 시각을 짝지어 기록해야 합니다.']
    };
    document.querySelectorAll('[data-task]').forEach(select => {
      const render = () => {
        select.closest('article').querySelector('[role=status]').textContent = answers[select.dataset.task][select.selectedIndex];
      };
      select.addEventListener('change',render);
      render();
    });
    const stamp = document.querySelector('[data-stamp]');
    function compare() {
      const n = Number(stamp.value), expected = Math.floor(n/10), actual = Number(n>10);
      document.querySelector('[data-bookmark]').textContent = '규칙상 '+expected+'장 · 프로그램 '+actual+'장. '+(expected===actual?'이 입력에서는 오류가 드러나지 않습니다.':'책갈피 '+(expected-actual)+'장이 부족합니다.');
    }
    stamp.addEventListener('change',compare);
    compare();
    const update = () => {
      const choice = family.querySelector('input:checked');
      family.querySelector('[role=status]').textContent = choice ? feedback[choice.value] : '';
    };
    family.addEventListener('change', update);
    update();
  }
  const elbow = document.querySelector('[data-elbow]');
  if (elbow) {
    function score() {
      const action = Number(elbow.querySelector('[data-action]').value);
      const cost = Number(elbow.querySelector('[data-cost]').value);
      const angle = (4+action)*0.05;
      const distance = Math.abs(2-action);
      const reward = -distance-cost*action**2;
      elbow.querySelector('[data-arm]').setAttribute('transform','rotate('+(-angle*360/Math.PI)+' 42 134)');
      elbow.querySelector('[data-score]').textContent =
        '명령 후 '+angle.toFixed(2)+' rad · 남은 거리 '+distance+'칸. 이번 보상은 −'+distance+' − '+cost+' × ('+action+')² = '+reward.toFixed(1)+'점입니다.';
    }
    elbow.addEventListener('change',score);
    score();
  }
  const lab = document.querySelector('[data-robot]');
  if (!lab) return;
  const position = lab.querySelector('select');
  const slider = lab.querySelector('input');
  const meters = lab.querySelectorAll('meter');
  function bar(i,value,unit) {
    meters[i].value = value;
    meters[i].nextElementSibling.textContent = value + unit;
  }
  function grasp() {
    const [a,b] = [[10,9],[4,8],[3,9]][position.selectedIndex];
    bar(0,a,'회');
    bar(1,b,'회');
    lab.querySelector('[data-grasp]').textContent = a>b ?
      '가운데에서만 시험하면 가운데 시범을 본 쪽이 1회 더 성공합니다. 왼쪽이나 오른쪽도 확인해 보세요.' :
      '여러 위치의 시범을 본 쪽이 '+(b-a)+'회 더 성공했습니다. 시험 위치에 따라 두 모델의 순위가 바뀝니다.';
  }
  function balance() {
    const k = Number(slider.value);
    const a = (100-8*k)/10, b = (80-3*k)/10;
    const weight = (k/10).toFixed(1);
    lab.querySelector('[data-weight]').textContent = weight+'점';
    slider.setAttribute('aria-valuetext',weight+'점');
    bar(2,a,'점');
    bar(3,b,'점');
    lab.querySelector('[data-balance]').textContent = a===b ? '두 정책이 동점입니다. 기울기 감점을 한 단계 더 높이면 어떻게 될까요?' :
      a>b ? '더 오래 서 있는 A가 앞섭니다. 감점을 높이면 기울기의 영향이 커집니다.' : '기울기가 작은 B가 앞섭니다. 보상 기준을 바꾸자 같은 기록의 순위가 뒤집혔습니다.';
  }
  position.addEventListener('change',grasp);
  slider.addEventListener('input',balance);
  grasp();
  balance();
})();

(() => {
  const lab = document.querySelector('#arm-lab');
  if (!lab) return;
  const get = selector => lab.querySelector(selector);
  const joints = [get('#joint1'),get('#joint2')];
  const play = get('[data-play]');
  const angles = () => joints.map(input => Number(input.value));
  // P06_A: shoulder-relative planar coordinates, in cm.
  function tip(a,b) {
    const rad = Math.PI/180;
    return [Math.cos, Math.sin].map(fn => 40*fn(a*rad)+30*fn((a+b)*rad));
  }
  function draw(a,b) {
    const [x,y] = tip(a,b);
    get('[data-upper]').setAttribute('transform','rotate('+(-a)+')');
    get('[data-lower]').setAttribute('transform','translate(128 0) rotate('+(-b)+')');
    get('[data-x]').textContent = x.toFixed(1)+' cm';
    get('[data-y]').textContent = y.toFixed(1)+' cm';
    joints.forEach((input,i) => get('output[for="'+input.id+'"]').value = input.value+'°');
  }
  let animation;
  function update() {
    cancelAnimationFrame(animation);
    play.textContent = '6초 왕복 재생';
    const [a,b] = angles();
    const points = Array.from({length:101},(_,i) => {
      const [x,y] = tip(a*i/100,b*i/100);
      return (i?'L':'M')+(3.2*x).toFixed(2)+' '+(-3.2*y).toFixed(2);
    });
    get('[data-trace]').setAttribute('d',points.join(' '));
    draw(a,b);
    animation = null;
  }
  joints.forEach(input => input.addEventListener('input',update));
  get('[data-reset]').addEventListener('click',() => {
    joints.forEach(input => input.value=input.defaultValue);
    update();
  });
  play.addEventListener('click',() => {
    if (animation!=null) return update();
    const [a,b] = angles();
    const start = performance.now();
    play.textContent = '재생 중지';
    function tick(now) {
      const t = Math.max(0,(now-start)/1000);
      if (t>=6) {
        draw(0,0);
        play.textContent = '6초 왕복 재생';
        animation = null;
        return;
      }
      const k = Math.sin(Math.PI*t/6)**2;
      draw(a*k,b*k);
      animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  });
  update();

  const log = document.querySelector('.field-log');
  const choice = log.querySelector('select');
  function evaluate() {
    const [tilt,shift,hold] = [[12,9,0.8],[17,6,0.6],[11,4,1.2]][choice.selectedIndex];
    log.querySelector('[data-tilt]').textContent = tilt+'°';
    log.querySelector('[data-shift]').textContent = shift+' cm';
    log.querySelector('[data-hold]').textContent = hold+'초';
    log.querySelector('[data-verdict]').textContent = tilt>=15 ? '기울기 기준 미달 · 몸통이 15° 이상 기울었습니다.' :
      shift>=8 ? '발 이동 기준 미달 · 몸통은 돌아왔지만 발이 8cm 이상 밀렸습니다.' :
      '이 시행은 회복 기준을 충족합니다. 나머지 네 조건의 결과도 확인하세요.';
  }
  choice.addEventListener('change',evaluate);
  evaluate();
})();
