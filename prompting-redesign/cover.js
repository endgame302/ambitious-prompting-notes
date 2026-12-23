// A ruled surface drawn at the actual pixel density of the cover.
(() => {
  const canvas = document.querySelector('#cover');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  function draw() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(3, devicePixelRatio);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(canvas.width / 560, canvas.height / 420);
    const light = document.documentElement.dataset.mode === 'light';
    const color = light ? '#bc3617' : '#ff704d';
    ctx.fillStyle = color;
    // Sparse registration grid behind the curves.
    for (let x = 14; x < 560; x += 14) {
      for (let y = 14; y < 420; y += 14) {
        ctx.globalAlpha = .32 * Math.sin(Math.PI * x/560) * Math.sin(Math.PI * y/420);
        ctx.fillRect(x, y, 1.25, 1.25);
      }
    }
    for (const [x,y] of [[112,112],[420,42],[490,308],[252,350],[84,224]]) {
      ctx.globalAlpha = .65;
      ctx.fillRect(x - 4, y, 9, 1);
      ctx.fillRect(x, y - 4, 1, 9);
    }
    const ink = ctx.createLinearGradient(0,0,560,0);
    ink.addColorStop(0, 'transparent');
    ink.addColorStop(.25, color);
    ink.addColorStop(.57, light ? '#eb4926' : '#ffb394');
    ink.addColorStop(.78, color);
    ink.addColorStop(1, 'transparent');
    ctx.strokeStyle = ink;
    for (let i=0; i<=96; i++) {
      const t = i/96, twist = Math.sin(Math.PI*t);
      ctx.globalAlpha = (.48 + .46*t) * (light ? .86 : 1);
      ctx.lineWidth = i%8 === 0 ? 1.25 : .82;
      ctx.beginPath();
      ctx.moveTo(-10, 302 + 65*t);
      ctx.bezierCurveTo(90, 312 + 71*t, 103 + 75*t, 102 + 259*t, 208 + 39*t, 179 + 64*t + 67*twist);
      ctx.bezierCurveTo(340 + 40*twist, 282 - 132*t + 144*twist, 305 + 18*t, 4 + 193*t, 411 + 20*t, 81 + 111*t);
      ctx.bezierCurveTo(489, 133 + 115*t, 469 + 40*t, 330 - 197*t, 575, 238 - 194*t);
      ctx.stroke();
    }
  }
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, {attributes:true, attributeFilter:['data-mode']});
})();
