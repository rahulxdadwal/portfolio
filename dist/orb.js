// Smooth union of moving spheres in an analytic studio environment.
function sculpture(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return;
  const program = gl.createProgram();
  function shader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
  }
  shader(
    gl.VERTEX_SHADER,
    'attribute vec2 pos;varying vec2 uv;void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}',
  );
  shader(
    gl.FRAGMENT_SHADER,
    `precision highp float;
 varying vec2 uv;
 uniform float time;
 uniform vec2 pointer;
 uniform vec2 drop;
 uniform float extent;
 float blend(float a,float b,float k){
 float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
 float field(vec3 p){
 float t=time;
 vec3 q=p-vec3(drop,.09);
 float pull=smoothstep(.65,1.22,length(drop));
 vec2 axis=drop/max(length(drop),.001);
 q.xy-=axis*dot(q.xy,axis)*(.19*(1.-pull)+.035);
 float bead=length(q)-.195;
 p.xy+=pointer*.085+drop*.06;
 p.x+=.105*sin(p.y*3.+t)*cos(p.z*3.-t*.8);
 p.y+=.09*sin(p.z*4.+t+p.x*2.);
 float d=length(p)-.676;
 d=blend(d,length(p-vec3(.31*cos(t),.43,.16*sin(t)))-.461,.38);
 d=blend(d,length(p-vec3(-.44,.13*sin(t*1.2),.24*cos(t)))-.409,.32);
 d=blend(d,length(p-vec3(.24*sin(t*.8),-.42,.10))-.48,.35);
 return blend(d,bead,mix(.31,.16,pull));
 }
 void main(){
 vec3 p=vec3(uv*extent,1.5);
 if(length(p.xy)>1.27 && distance(p.xy,drop)>.32){gl_FragColor=vec4(0.);return;}
 for(int i=0;i<54;i++){float d=field(p);if(d<.001||p.z< -1.3)break;p.z-=d*.77;}
 if(p.z< -1.25||field(p)>.005){gl_FragColor=vec4(0.);return;}
 vec2 e=vec2(.002,0.);
 vec3 n=normalize(vec3(field(p+e.xyy)-field(p-e.xyy),field(p+e.yxy)-field(p-e.yxy),field(p+e.yyx)-field(p-e.yyx)));
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 float rim=pow(1.-max(n.z,0.),3.);
 float a=dot(r,normalize(vec3(-.46,.85,-.32)));
 float b=dot(r,normalize(vec3(.75,.45,-.51)));
 vec3 col=vec3(.039,.045,.068)+vec3(.085,.115,.44)*(1.-smoothstep(-.97,.05,n.y-.25*p.x));
 col+=vec3(.33,.34,.36)*smoothstep(.35,1.,r.y)*smoothstep(-.2,.55,n.y);
 col+=vec3(.23,.23,.245)*pow(max(a,0.),13.);
 col+=vec3(.69,.68,.69)*exp(-abs(a-.89)*36.)*smoothstep(-.25,.8,n.y);
 col+=vec3(.51,.52,.61)*exp(-abs(b-.925)*47.);
 col+=vec3(.18,.2,.54)*exp(-abs(r.y+.73)*6.)*(1.-smoothstep(-.8,.2,n.y));
 col+=vec3(.58,.64,1.)*rim;
 col+=vec3(.33,.35,.67)*smoothstep(.973,1.,abs(r.x))*smoothstep(-.8,.2,r.y);
 gl_FragColor=vec4(col,1.);}`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(program, 'pos');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(program, 'time'),
    ptr = gl.getUniformLocation(program, 'pointer'),
    drop = gl.getUniformLocation(program, 'drop'),
    extent = gl.getUniformLocation(program, 'extent');
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    t = 0.76,
    prev = 0,
    visible = true,
    frame;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = canvas.closest('header');
  const art = canvas.parentElement;
  const bead = { x: -0.72, y: 0.46, vx: 0, vy: 0 };
  let target = null,
    rejoinUntil = 0,
    releaseAt = 0,
    held = null,
    bounds,
    scale;
  function measure() {
    bounds = art.getBoundingClientRect();
    scale = 2.26 / art.offsetWidth;
  }
  function resize() {
    measure();
    const s = Math.min(1450, Math.ceil(canvas.clientWidth * devicePixelRatio));
    canvas.width = canvas.height = s;
    gl.viewport(0, 0, s, s);
    paint();
  }
  function paint() {
    gl.uniform1f(time, t);
    gl.uniform1f(extent, (1.13 * canvas.clientWidth) / art.offsetWidth);
    gl.uniform2f(drop, bead.x, bead.y);
    gl.uniform2f(ptr, x, y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    if (!visible || reduce.matches) return;
    if (now - prev > 32) {
      const dt = Math.min(70, now - prev) / 1000;
      t += dt * 0.39;
      // A short idle orbit shows where the surface can be pulled apart.
      const reach = now < rejoinUntil ? 0.34 : 0.78 + 0.54 * Math.cos(2.35 * t - 4.5);
      const angle = 0.69 + 0.14 * Math.sin(t * 1.8);
      const manual = target && (held !== null || now < releaseAt);
      let dx = manual ? target.x : -reach * Math.cos(angle);
      let dy = manual ? target.y : reach * Math.sin(angle);
      // Leave room for the entire droplet on narrow screens.
      const limitX = Math.min(1.36, (innerWidth * scale) / 2 - 0.245);
      const limitY = Math.min(1.36, (bounds.top + bounds.height / 2) * scale - 0.245);
      dx = Math.min(limitX, Math.max(-limitX, dx));
      dy = Math.min(Math.max(0.6, limitY), Math.max(-1.36, dy));
      // Substeps keep the spring stable even on slow GPUs.
      for (let left = dt; left > 0; left -= 0.008) {
        const step = Math.min(0.008, left);
        const k = manual ? 24 : 11;
        bead.vx += ((dx - bead.x) * k * k - 1.52 * k * bead.vx) * step;
        bead.vy += ((dy - bead.y) * k * k - 1.52 * k * bead.vy) * step;
        bead.x += bead.vx * step;
        bead.y += bead.vy * step;
      }
      prev = now;
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      paint();
    }
    frame = requestAnimationFrame(loop);
  }
  function restart() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(loop);
  }
  function aim(ev) {
    if (reduce.matches || (held !== null && ev.pointerId !== held)) return;
    const a = (-parseFloat(art.style.rotate || '0') * Math.PI) / 180;
    const u = (ev.clientX - bounds.left - bounds.width / 2) * scale;
    const v = (bounds.top + bounds.height / 2 - ev.clientY) * scale;
    const radius = Math.hypot(u, v);
    const amount = Math.min(1, 1.36 / Math.max(0.01, radius));
    target = {
      x: (u * Math.cos(a) + v * Math.sin(a)) * amount,
      y: (v * Math.cos(a) - u * Math.sin(a)) * amount,
    };
    tx = -target.x * 0.6;
    ty = -target.y * 0.6;
    releaseAt = performance.now() + 1600;
  }
  hero.addEventListener('pointerdown', (ev) => {
    if (!ev.isPrimary || ev.button !== 0 || ev.target.closest('a,button')) return;
    measure();
    held = ev.pointerId;
    hero.setPointerCapture(held);
    aim(ev);
  });
  hero.addEventListener('pointermove', (ev) => {
    if (held !== null || (ev.pointerType === 'mouse' && !ev.target.closest('nav'))) aim(ev);
  });
  hero.addEventListener('lostpointercapture', (ev) => {
    if (ev.pointerId !== held) return;
    held = null;
    target = null;
    rejoinUntil = performance.now() + 1100;
    tx = ty = 0;
  });
  hero.addEventListener('pointerleave', () => {
    if (held === null) target = null;
  });
  window.addEventListener(
    'scroll',
    () => {
      if (visible) measure();
    },
    { passive: true },
  );
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    restart();
  }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  reduce.addEventListener('change', restart);
  resize();
  canvas.classList.add('active');
  restart();
}
sculpture(document.querySelector('.sculpture canvas'));
