import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{gt as t,pt as n}from"./index-6aqxxQZP.js";var r=e(t(),1),i=n(),a=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,o=`
uniform vec2 uView;
uniform float uScale;
uniform float uRotation;
uniform float uTime;
uniform float uWave;
uniform float uRipple;
uniform float uFold;
uniform vec2 uShift;
uniform vec4 uPointer;
uniform vec2 uDrag;
uniform vec4 uWaves[4];

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2 r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 rot = mat2(c, -s, s, c);
  return rot * uv;
}

vec2 bend(vec2 uv) {
  vec2 aspect = vec2(uView.x / uView.y, 1.0);
  vec2 offset = (uv - uPointer.xy) * aspect;
  float touch = uPointer.z * exp(-dot(offset, offset) / (uPointer.w * uPointer.w));
  uv -= uDrag * touch;
  for (int i = 0; i < 4; i++) {
    vec4 wave = uWaves[i];
    if (wave.w <= 0.0) continue;
    vec2 q = (uv - wave.xy) * aspect;
    float dist = length(q);
    float front = dist - wave.z;
    float ring = exp(-front * front * 60.0) * wave.w;
    uv += q / max(dist, 0.0001) / aspect * ring * 0.034 * sin(front * 34.0);
  }
  return uv;
}

float silk(vec2 vUv) {
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale + uShift;
  float tOffset = uTime;
  tex.y += 0.03 * uWave * sin(8.0 * tex.x - tOffset);
  return 0.6 + 0.4 * uFold * sin(5.0 * (tex.x + tex.y + cos(3.0 * tex.x + 5.0 * tex.y) + 0.02 * tOffset) + uRipple * sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));
}
`,s=`#version 300 es
precision highp float;
${o}
out vec4 outColor;

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  float pattern = silk(bend(vUv));
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);
  outColor = vec4(pow(n, 6.0), 0.0, 0.0, 1.0);
}`,c=`#version 300 es
precision highp float;
${o}
uniform sampler2D uBloom;
uniform vec3 uColor;
uniform vec3 uSheenColor;
uniform float uNoiseIntensity;
uniform float uDepth;
uniform float uSheen;
uniform float uGlow;
uniform float uLightMode;
uniform vec3 uLight;
uniform vec2 uStep;
uniform float uPresence;
uniform float uFade;
out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 softClip(vec3 c) {
  vec3 over = max(c - 0.75, 0.0);
  return min(c, 0.75) + 0.25 * (1.0 - exp(-over * 4.0));
}

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  vec2 coord = bend(vUv);
  float pattern = silk(coord);
  float rnd = noise(gl_FragCoord.xy);
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);

  float gx = silk(coord + vec2(uStep.x, 0.0)) - pattern;
  float gy = silk(coord + vec2(0.0, uStep.y)) - pattern;
  vec3 normal = normalize(vec3(-gx * 26.0, -gy * 26.0, 1.0));
  vec3 toLight = normalize(vec3(uLight.xy, 0.85));
  float relief = 1.0 + (dot(normal, toLight) - toLight.z) * 1.8 * uDepth;
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float gloss = pow(max(dot(normal, halfway), 0.0), 48.0) * smoothstep(0.25, 0.85, n);
  float crest = pow(n, 5.0);
  float shine = (gloss * 0.85 + crest * 0.4) * uSheen * (1.0 + uLight.z * 0.6);

  float bloom = 0.0;
  if (uGlow > 0.0) {
    bloom += textureLod(uBloom, vUv, 1.0).r * 0.35;
    bloom += textureLod(uBloom, vUv, 2.0).r * 0.3;
    bloom += textureLod(uBloom, vUv, 3.0).r * 0.2;
    bloom += textureLod(uBloom, vUv, 4.0).r * 0.15;
  }

  vec3 result;
  if (uLightMode > 0.5) {
    float fold = smoothstep(0.28, 0.9, pattern);
    float specular = smoothstep(0.72, 0.98, pattern);
    vec3 shadowColor = uColor * (0.72 - 0.12 * uDepth);
    vec3 bodyColor = min(uColor * 1.18, vec3(1.0));
    vec3 lightBase = mix(shadowColor, bodyColor, fold) * mix(1.0, relief, 0.6);
    lightBase = mix(lightBase, vec3(1.0), clamp(specular * 0.92 + shine * 0.22 + bloom * uGlow * 0.2, 0.0, 1.0));
    float fineNoise = noise(gl_FragCoord.xy * 0.63 + vec2(17.0, 41.0));
    float grainSignal = (rnd + fineNoise - 1.0);
    float grainStrength = clamp(uNoiseIntensity * 0.038, 0.0, 0.16);
    result = clamp(lightBase + grainSignal * grainStrength, 0.0, 1.0);
  } else {
    float grain = rnd / 15.0 * uNoiseIntensity;
    float floorValue = mix(0.2, 0.03, uDepth);
    float curve = uDepth > 0.0 ? pow(n, 1.0 + 1.4 * uDepth) : n;
    float shade = uDepth > 0.0 ? floorValue + (1.0 - floorValue) * curve : pattern;
    vec3 tone = mix(uColor, pow(uColor, vec3(1.45)), (1.0 - n) * uDepth);
    vec3 lit = tone * shade * relief - vec3(grain);
    vec3 tint = mix(uColor, uSheenColor, 0.8);
    vec3 extra = tint * (shine + bloom * uGlow * 0.55);
    float blend = clamp((uSheen + uGlow) * 4.0, 0.0, 1.0);
    result = mix(clamp(lit, 0.0, 1.0), clamp(softClip(lit + extra), 0.0, 1.0), blend);
  }

  float edge = uFade * 0.5;
  float mask = 1.0;
  if (edge > 0.0) {
    mask = smootherstep01(vUv.x / edge) * smootherstep01((1.0 - vUv.x) / edge);
    mask *= smootherstep01(vUv.y / edge) * smootherstep01((1.0 - vUv.y) / edge);
  }
  float alpha = uPresence * mask;
  outColor = vec4(result * alpha, alpha);
}`,l=2.2,u=1.6,d=1.6,f=[-.55,.7],p=Math.hypot(f[0],f[1]),m=(e,t,n)=>Math.min(n,Math.max(t,e)),h=e=>{let t=Number(e)||0;if(!t)return[0,0];let n=e=>{let n=Math.sin(t*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)-.5};return[n(1)*6,n(2)*6]},g=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},_=(e,t)=>{let n=g(e,e.VERTEX_SHADER,a),r=g(e,e.FRAGMENT_SHADER,t),i=e.createProgram();if(!n||!r||!i)return null;if(e.attachShader(i,n),e.attachShader(i,r),e.bindAttribLocation(i,0,`aPosition`),e.linkProgram(i),e.deleteShader(n),e.deleteShader(r),!e.getProgramParameter(i,e.LINK_STATUS))return e.deleteProgram(i),null;let o={},s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(i,t);n&&(o[n.name.replace(/\[0\]$/,``)]=e.getUniformLocation(i,n.name))}return{program:i,uniforms:o}},v=({speed:e=5,scale:t=1,color:n=`#7B7481`,sheenColor:a=`#ffffff`,noiseIntensity:o=1.5,rotation:g=0,sheen:v=.5,depth:y=.5,glow:b=.3,ripple:x=1,wave:S=1,variation:C=0,mouseInteraction:w=!0,interactionStrength:T=1,clickRipple:E=!0,intro:D=!0,fade:O=0,lightMode:k=!1,paused:A=!1,dpr:j,className:M=``,style:N})=>{let P=r.useRef(null),F=r.useRef(null),I=r.useRef(null),L=r.useRef(null);return L.current={speed:e,scale:t,color:String(n),sheenColor:String(a),noiseIntensity:Math.max(0,o),rotation:g,sheen:Math.max(0,v),depth:m(y,0,1),glow:Math.max(0,b),ripple:Math.max(0,x),wave:Math.max(0,S),variation:C,mouseInteraction:w,interactionStrength:Math.max(0,T),clickRipple:E,intro:D,fade:m(O,0,1),lightMode:k,paused:A,dpr:j},r.useEffect(()=>{let e=P.current,t=F.current,n=t?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!e||!t||!n)return;let r=_(n,s),i=_(n,c);if(!r||!i)return;let a=n.createBuffer(),o=n.createVertexArray();n.bindVertexArray(o),n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let g=n.createTexture(),v=n.createFramebuffer(),y={width:0,height:0},b=(e,t)=>{(y.width!==e||y.height!==t)&&(y.width=e,y.height=t,n.bindTexture(n.TEXTURE_2D,g),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,v),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,g,0))},x=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),S=new Map,C=e=>{if(S.has(e))return S.get(e);let t=[1,1,1];if(x){x.clearRect(0,0,1,1),x.fillStyle=`#ffffff`,x.fillStyle=e,x.fillRect(0,0,1,1);let[n,r,i]=x.getImageData(0,0,1,1).data;t=[n/255,r/255,i/255]}return S.set(e,t),t},w=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,T={width:1,height:1,ratio:1},E={x:0,y:0,inside:!1},D=[],O=new Float32Array(16),k={flow:0,intro:L.current.intro&&!w?0:1,touch:0,x:0,y:0,dragX:0,dragY:0,lightX:f[0],lightY:f[1]},A=0,j=0,M=!0,N=(e,t,r,i,a)=>{let[o,s]=h(i.variation);n.uniform2f(e.uView,t,r),n.uniform1f(e.uScale,i.scale),n.uniform1f(e.uRotation,i.rotation),n.uniform1f(e.uTime,k.flow-u*(1-a)),n.uniform1f(e.uWave,i.wave),n.uniform1f(e.uRipple,i.ripple),n.uniform1f(e.uFold,.25+.75*a),n.uniform2f(e.uShift,o,s),n.uniform4f(e.uPointer,k.x/T.width,1-k.y/T.height,k.touch*i.interactionStrength,.32),n.uniform2f(e.uDrag,k.dragX,k.dragY),n.uniform4fv(e.uWaves,O)},R=()=>{let e=L.current,a=(e=>e*e*e*(e*(e*6-15)+10))(k.intro),s=1-(1-k.intro)**3;n.bindVertexArray(o),O.fill(0),D.slice(-4).forEach((e,t)=>{O.set([e.x,e.y,e.age*.6,Math.exp(-e.age/(d*.45))],t*4)}),e.glow>0&&(b(Math.max(1,Math.round(t.width/4)),Math.max(1,Math.round(t.height/4))),n.bindFramebuffer(n.FRAMEBUFFER,v),n.viewport(0,0,y.width,y.height),n.useProgram(r.program),N(r.uniforms,y.width,y.height,e,a),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,g),n.generateMipmap(n.TEXTURE_2D));let c=i.uniforms;n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,t.width,t.height),n.useProgram(i.program),N(c,t.width,t.height,e,a),n.uniform3fv(c.uColor,C(e.color)),n.uniform3fv(c.uSheenColor,C(e.sheenColor)),n.uniform1f(c.uNoiseIntensity,e.noiseIntensity),n.uniform1f(c.uDepth,e.depth),n.uniform1f(c.uSheen,e.sheen),n.uniform1f(c.uGlow,e.glow),n.uniform1f(c.uLightMode,+!!e.lightMode),n.uniform3f(c.uLight,k.lightX,k.lightY,k.touch*e.interactionStrength),n.uniform2f(c.uStep,T.ratio/t.width,T.ratio/t.height),n.uniform1f(c.uPresence,s),n.uniform1f(c.uFade,e.fade),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,g),n.uniform1i(c.uBloom,0),n.drawArrays(n.TRIANGLES,0,3)},z=e=>{if(A=0,!M||document.hidden)return;let t=L.current,n=j?Math.min(.05,(e-j)/1e3):1/60;j=e;let r=!t.paused&&!w&&t.speed!==0;r&&(k.flow+=n*.1*t.speed),!t.intro||w?k.intro=1:k.intro<1&&(k.intro=Math.min(1,k.intro+n/l));let i=t.mouseInteraction&&E.inside&&!w;i&&k.touch<.01&&(k.x=E.x,k.y=E.y);let a=1-Math.exp(-n*10),o=k.x,s=k.y;k.x+=(E.x-k.x)*a,k.y+=(E.y-k.y)*a;let c=(k.x-o)/Math.max(n,.001)/T.height,u=(k.y-s)/Math.max(n,.001)/T.height,h=1-Math.exp(-n*4);k.dragX+=(m(c*.03,-.06,.06)-k.dragX)*h,k.dragY+=(m(-u*.03,-.06,.06)-k.dragY)*h,k.touch+=(+!!i-k.touch)*(1-Math.exp(-n*(i?3.5:1.4)));let g=f[0],_=f[1];if(i){let e=(E.x/T.width-.5)*(T.width/T.height),t=.5-E.y/T.height,n=Math.hypot(e,t);n>.04?(g=e/n*p,_=t/n*p):(g=k.lightX,_=k.lightY)}let v=1-Math.exp(-n*3);k.lightX+=(g-k.lightX)*v,k.lightY+=(_-k.lightY)*v;for(let e=D.length-1;e>=0;e--)D[e].age+=n,D[e].age>d*2.5&&D.splice(e,1);R();let y=k.intro<1||D.length>0||Math.abs(+!!i-k.touch)>.002||Math.abs(k.dragX)+Math.abs(k.dragY)>2e-4||Math.abs(E.x-k.x)+Math.abs(E.y-k.y)>.3||Math.abs(g-k.lightX)+Math.abs(_-k.lightY)>.001;r||y?A=requestAnimationFrame(z):j=0},B=()=>{!A&&M&&!document.hidden&&(A=requestAnimationFrame(z))},V=()=>{let n=L.current,r=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight),a=Math.min(n.dpr||window.devicePixelRatio||1,2);T.width=r,T.height=i,T.ratio=a,t.width=Math.max(1,Math.round(r*a)),t.height=Math.max(1,Math.round(i*a)),R(),B()},H=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;return{x:r,y:i,inside:r>=0&&i>=0&&r<=n.width&&i<=n.height}},U=e=>{let t=H(e);E.x=t.x,E.y=t.y,E.inside=t.inside,B()},W=e=>{if(!L.current.clickRipple||w)return;let t=H(e);t.inside&&(D.push({x:t.x/T.width,y:1-t.y/T.height,age:0}),D.length>4&&D.shift(),B())},G=()=>{E.inside=!1,B()},K=()=>{j=0,B()},q=new ResizeObserver(V);q.observe(e);let J=new IntersectionObserver(e=>{(M=e.some(e=>e.isIntersecting))&&(j=0,B())});J.observe(e),window.addEventListener(`pointermove`,U,{passive:!0}),window.addEventListener(`pointerdown`,W,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,G),document.addEventListener(`visibilitychange`,K),V();let Y=L.current.dpr;return I.current=()=>{let e=L.current;e.dpr===Y?(A||R(),B()):(Y=e.dpr,V())},()=>{cancelAnimationFrame(A),I.current=null,q.disconnect(),J.disconnect(),window.removeEventListener(`pointermove`,U),window.removeEventListener(`pointerdown`,W),document.documentElement.removeEventListener(`pointerleave`,G),document.removeEventListener(`visibilitychange`,K),n.deleteTexture(g),n.deleteFramebuffer(v),n.deleteProgram(r.program),n.deleteProgram(i.program),n.deleteBuffer(a),n.deleteVertexArray(o),t.isConnected||n.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),r.useEffect(()=>{I.current?.()}),i.jsx(`div`,{ref:P,className:`relative w-full h-full overflow-hidden ${M}`,style:N,children:i.jsx(`canvas`,{ref:F,className:`absolute inset-0 block w-full h-full`,"aria-hidden":`true`})})};export{v as default};