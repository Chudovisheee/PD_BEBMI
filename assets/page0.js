const sun = document.getElementById('sun');
const shadow = document.getElementById('shadow');
const portrait = matchMedia('(orientation: portrait), (max-width: 760px)');
function resizeCover() {
  sun.parentNode.setAttribute('viewBox', portrait.matches ? '163 0 1080 1080' : '0 0 1240 1080');
}
resizeCover();
portrait.addEventListener('change', resizeCover);

function moveSun(position) {
  const offset = Math.max(-1, Math.min(1, position));
  sun.style.transform = 'translateX(' + offset * 155 + 'px)';
  shadow.style.transform = 'translateX(' + offset * -32 + 'px)';
}
window.addEventListener('pointermove', event => moveSun(2 * event.clientX / innerWidth - 1));
function enableTilt() {
  window.addEventListener('deviceorientation', event => {
    if (event.gamma == null) return;
    const angle = screen.orientation?.angle ?? window.orientation ?? 0;
    const tilt = angle === 90 ? event.beta : angle === 270 || angle === -90 ? -event.beta : event.gamma;
    moveSun(tilt / 30);
  });
}
enableTilt();
if (window.DeviceOrientationEvent?.requestPermission) {
  sun.parentNode.addEventListener('click', async () => {
    try {
      await DeviceOrientationEvent.requestPermission();
    } catch {}
  }, { once: true });
}
