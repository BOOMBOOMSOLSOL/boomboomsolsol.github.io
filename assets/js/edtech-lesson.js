(() => {
  document.querySelectorAll('[data-lessons]').forEach(root => {
    const units = [...root.querySelectorAll('.lesson-unit')];
    const picker = root.querySelector('.lesson-picker');
    if (picker) {
      const tabs = [...picker.querySelectorAll('button')];
      picker.hidden = false;
      tabs.forEach((button, i) => button.addEventListener('click', () => {
        units.forEach((unit, j) => {
          unit.hidden = i !== j;
          tabs[j].setAttribute('aria-pressed', String(i === j));
        });
      }));
    }
    units.forEach((unit, index) => {
      unit.hidden = index !== 0;
      const steps = [...unit.querySelectorAll('[data-step]')];
      const progress = unit.querySelector('ol');
      const note = unit.querySelector('textarea');
      const feedback = unit.querySelector('[role="status"]');
      const model = unit.querySelector('.lesson-model');
      const [first, second] = unit.querySelectorAll('[data-next]');
      const choice = unit.querySelector('[data-choice]');
      const record = unit.querySelector('[data-record]');
      progress.hidden = first.hidden = second.parentElement.hidden = false;
      function show(n, focus = true) {
        steps.forEach((step, i) => {
          step.hidden = i !== n;
          progress.children[i].setAttribute('aria-current', i === n ? 'step' : 'false');
        });
        if (n === 2) {
          record.textContent = note.value.trim();
          model.open = true;
        }
        if (focus) steps[n].querySelector('[tabindex]').focus();
      }
      function review(input) {
        first.disabled = !input.hasAttribute('data-right');
        choice.textContent = input.value;
        feedback.textContent = (first.disabled ? '다시 살펴보세요. ' : '정확합니다. ') +
          input.closest('label').nextElementSibling.textContent;
      }
      unit.querySelectorAll('input').forEach(input => {
        input.addEventListener('change', () => review(input));
        if (input.checked) review(input);
      });
      function checkNote() { second.disabled = !note.value.trim(); }
      note.addEventListener('input', checkNote);
      checkNote();
      first.addEventListener('click', () => show(1));
      second.addEventListener('click', () => show(2));
      unit.querySelectorAll('[data-back]').forEach((button, i) =>
        button.addEventListener('click', () => show(i)));
      unit.querySelector('[data-save]').addEventListener('click', () => {
        const title = unit.querySelector('h3').textContent;
        const content = [title, '모의 자료에서 확인한 사실', choice.textContent, '나의 답변', record.textContent,
          '완성 답안 예시', model.querySelector('p').textContent].join('\n\n');
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob(['\ufeff', content], {type:'text/plain;charset=utf-8'}));
        link.download = unit.id + '.txt';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      });
      show(0, false);
    });
  });
})();
