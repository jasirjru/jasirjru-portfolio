// The hero portrait as a 2.5D object: a depth map (MoGe-2, run locally) moves near and far parts of the drawing
// by different amounts as the pointer moves, a normal map lets a gold light follow the cursor, and the ink draws
// itself in once. Plain WebGL2, no library. The <img> underneath stays for no-JS, reduced motion and failures.

const VERT = `#version 300 es
in vec2 p;
out vec2 vUv;
void main() { vUv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uColor;
uniform sampler2D uMaps; // rgb: normal, a: depth (1 = near)
uniform vec2 uTilt;      // pointer, -1..1
uniform vec2 uLight;     // light position in image uv
uniform float uReveal;   // 0..1 ink reveal
uniform float uStrength;
float hash(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  // Parallax with a few steps so the face does not smear over the hair edge.
  vec2 uv = vUv;
  for (int i = 0; i < 3; i++) {
    float d = texture(uMaps, uv).a;
    uv = vUv - uTilt * (d - 0.45) * uStrength;
  }
  vec4 c = texture(uColor, uv);
  vec4 m = texture(uMaps, uv);
  vec3 n = normalize(m.rgb * 2.0 - 1.0);
  vec3 L = normalize(vec3((uLight - uv) * vec2(1.0, -1.0), 0.55));
  float facing = max(dot(n, L), 0.0);
  float lit = pow(facing, 3.0);
  vec3 gold = vec3(1.0, 0.78, 0.38);
  vec3 col = c.rgb * (0.86 + 0.18 * facing) + gold * lit * 0.2 * (0.35 + m.a);
  // Ink reveal: dark strokes appear first, colour and gold leaf follow.
  float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  float ink = 1.0 - lum;
  // Ink spreads outward from the face; dark strokes lead, paper-light areas follow.
  float front = length((vUv - vec2(0.52, 0.36)) * vec2(1.0, 0.8)) + (1.0 - ink) * 0.25 + hash(floor(vUv * 160.0)) * 0.04;
  float shown = smoothstep(front - 0.06, front, uReveal * 1.25);
  float colour = smoothstep(0.55, 1.0, uReveal);
  vec3 inkOnly = mix(vec3(0.96, 0.93, 0.86), vec3(0.08, 0.1, 0.08), smoothstep(0.35, 0.8, ink));
  col = mix(inkOnly, col, colour);
  float a = c.a * max(shown, colour);
  o = vec4(col * a, a);
}`;

interface Maps { color: string; maps: string }

function compile(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const s = gl.createShader(type);
  if (!s) throw new Error('portrait: shader allocation failed');
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`portrait: ${gl.getShaderInfoLog(s)}`);
  return s;
}

async function texture(gl: WebGL2RenderingContext, url: string, unit: number): Promise<void> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`portrait: ${url} HTTP ${res.status}`);
  const bmp = await createImageBitmap(await res.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  bmp.close();
}

/**
 * The URL the figure's <img> actually loaded (srcset picks the 540w file on phones), so the texture fetch is
 * served from the HTTP cache instead of downloading the full-size portrait a second time.
 */
async function loadedColorUrl(figure: HTMLElement, fallback: string): Promise<string> {
  const img = figure.querySelector('img');
  if (!img) return fallback;
  if (!img.complete) {
    await new Promise<void>((resolve) => {
      img.addEventListener('load', () => resolve(), { once: true });
      img.addEventListener('error', () => resolve(), { once: true });
    });
  }
  return img.naturalWidth > 0 && img.currentSrc ? img.currentSrc : fallback;
}

export async function initPortrait(figure: HTMLElement, src: Maps): Promise<void> {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'portrait-gl';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('portrait: link failed');
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const colorUrl = await loadedColorUrl(figure, src.color);
  await Promise.all([texture(gl, colorUrl, 0), texture(gl, src.maps, 1)]);
  const u = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(prog, name);
  gl.uniform1i(u('uColor'), 0);
  gl.uniform1i(u('uMaps'), 1);
  const uTilt = u('uTilt');
  const uLight = u('uLight');
  const uReveal = u('uReveal');
  const uStrength = u('uStrength');
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  figure.append(canvas);
  const resize = (): void => {
    const r = figure.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.width * (1136 / 906) * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  new ResizeObserver(resize).observe(figure);

  const target = { x: 0, y: 0, lx: 0.3, ly: 0.2 };
  const now = { x: 0, y: 0, lx: 0.3, ly: 0.2 };
  let pointer = false;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer = true;
    const r = figure.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    target.lx = (e.clientX - r.left) / r.width;
    target.ly = (e.clientY - r.top) / r.height;
  }, { passive: true });

  const start = performance.now();
  let visible = true;
  let raf = 0;
  const frame = (t: number): void => {
    raf = 0;
    if (!visible || document.hidden) return;
    const s = (t - start) / 1000;
    if (!pointer) { // gentle sway on touch screens and before the first pointer move
      target.x = Math.sin(s * 0.45) * 0.55;
      target.y = Math.cos(s * 0.33) * 0.25;
      target.lx = 0.5 + Math.sin(s * 0.45) * 0.45;
      target.ly = 0.25 + Math.cos(s * 0.3) * 0.15;
    }
    const k = 0.075;
    now.x += (target.x - now.x) * k; now.y += (target.y - now.y) * k;
    now.lx += (target.lx - now.lx) * k; now.ly += (target.ly - now.ly) * k;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uTilt, now.x, now.y);
    gl.uniform2f(uLight, now.lx, now.ly);
    gl.uniform1f(uReveal, Math.min(1, s / 2.2));
    gl.uniform1f(uStrength, 0.03);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    figure.classList.add('is-gl');
    raf = requestAnimationFrame(frame);
  };
  const kick = (): void => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(figure);
  document.addEventListener('visibilitychange', kick);
  canvas.addEventListener('webglcontextlost', () => { figure.classList.remove('is-gl'); canvas.remove(); });
  kick();
}
