// Nuvens do hero: a mesma foto do céu, com as nuvens fluindo devagar (WebGL).
// Só roda com movimento permitido e enquanto o hero está na tela; sem WebGL, fica a foto parada.

const VERT = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}";

const FRAG = `precision mediump float;uniform sampler2D T;uniform vec2 R,M;uniform float t,A;varying vec2 v;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return s;}
void main(){
  vec2 u=vec2(v.x,1.-v.y);float ra=R.x/R.y;
  if(ra>A){u.y=u.y*A/ra;}else{u.x=(u.x-.5)*ra/A+.5;}
  u=(u-vec2(.5,0.))/1.06+vec2(.5,0.)+vec2(sin(t*.045)*.016,cos(t*.03)*.006)+(M-.5)*.008;
  vec2 q=vec2(fb(u*vec2(3.,5.)+vec2(t*.09,0.)),fb(u*vec2(3.,5.)+vec2(4.2,t*-.07)));
  vec2 w=(q-.5)*vec2(.07,.04);
  vec3 c=texture2D(T,clamp(u+w,.001,.999)).rgb;
  float m=smoothstep(.0,.18,u.y)*smoothstep(.72,.3,u.y);
  float cl=smoothstep(.48,.82,fb(u*vec2(2.2,5.5)+q*1.4+vec2(t*.05,t*.006)));
  c=mix(c,mix(c,vec3(.97,.95,1.),.7),cl*m*.5);
  gl_FragColor=vec4(c,1.);}`;

export function startSkyClouds(canvas: HTMLCanvasElement, img: HTMLImageElement, hero: HTMLElement): () => void {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false });
  if (!gl) return () => {};

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uR = gl.getUniformLocation(prog, "R");
  const uM = gl.getUniformLocation(prog, "M");
  const uT = gl.getUniformLocation(prog, "t");
  const uA = gl.getUniformLocation(prog, "A");

  let raf = 0;
  let last = 0;
  let time = 30;
  let visible = true;
  let ready = false;
  const ptr = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };

  const draw = (now: number) => {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    time += dt;
    ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 3.5);
    ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 3.5);

    const w = Math.round(canvas.clientWidth * 0.6);
    const h = Math.round(canvas.clientHeight * 0.6);
    if (w && h) {
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uR, w, h);
      gl.uniform2f(uM, ptr.x, ptr.y);
      gl.uniform1f(uT, time);
      gl.uniform1f(uA, img.naturalWidth / img.naturalHeight);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      canvas.classList.add("is-on");
    }
    if (visible) raf = requestAnimationFrame(draw);
  };

  const start = () => {
    if (!ready || raf || !visible) return;
    last = 0;
    raf = requestAnimationFrame(draw);
  };

  const onLoad = () => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    ready = true;
    start();
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  });
  io.observe(hero);

  const onMove = (e: PointerEvent) => {
    const b = hero.getBoundingClientRect();
    ptr.tx = (e.clientX - b.left) / b.width;
    ptr.ty = (e.clientY - b.top) / b.height;
  };
  hero.addEventListener("pointermove", onMove);

  if (img.complete && img.naturalWidth) onLoad();
  else img.addEventListener("load", onLoad, { once: true });

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    hero.removeEventListener("pointermove", onMove);
    img.removeEventListener("load", onLoad);
  };
}
