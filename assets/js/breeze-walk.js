(() => {
  const slider = document.querySelector('#walk-frame');
  if (!slider) return;
  const output = document.querySelector('#walk-values');
  const marker = document.querySelector('#walk-marker');
  const curves = document.querySelectorAll('.walk-lab polyline');
  function render() {
    const frame = slider.valueAsNumber;
    const angles = Array.from(curves, (curve, i) => {
      const { x, y } = curve.points.getItem(frame);
      marker.setAttribute('transform', 'translate(' + x + ' 0)');
      marker.querySelectorAll('circle')[i].setAttribute('cy', y);
      return ((380 - y) / 10).toFixed(1);
    });
    output.textContent = (frame * 0.02).toFixed(2) + '초　왼쪽 ' + angles[0] + '°　오른쪽 ' + angles[1] + '°';
    slider.setAttribute('aria-valuetext', output.textContent);
  }
  slider.addEventListener('input', render);
  render();
  slider.hidden = false;
})();
