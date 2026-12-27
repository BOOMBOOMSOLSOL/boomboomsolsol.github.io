(() => {
  const root = document.querySelector('.edu');
  const list = root.querySelector('.edu-tabs');
  const tabs = [...list.children];
  const panels = tabs.map(tab => document.querySelector(tab.hash));
  list.setAttribute('role', 'tablist');

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].querySelector('details').open = true;
    tab.addEventListener('click', event => {
      event.preventDefault();
      select(i);
    });
    tab.addEventListener('keydown', event => {
      const n = tabs.length;
      const next = {ArrowRight:(i+1)%n, ArrowLeft:(i+n-1)%n, Home:0, End:n-1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });
  select(Math.max(0, tabs.findIndex(tab => tab.hash === location.hash)));

  const track = root.querySelector('.edu-track');
  const controls = root.querySelector('.edu-controls');
  const [back, forward] = controls.children;
  controls.hidden = false;
  function update() {
    back.disabled = track.scrollLeft < 2;
    forward.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function move(direction) {
    const [first, second] = track.children;
    track.scrollBy({left:direction * (second.offsetLeft - first.offsetLeft)});
  }
  back.addEventListener('click', () => move(-1));
  forward.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  update();
})();
