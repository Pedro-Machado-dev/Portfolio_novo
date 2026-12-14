import { useEffect, useRef } from 'react'

function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })

    if (!canvas || !gl) {
      console.warn('[FluidBackground] WebGL is not available in this browser.')
      return
    }

    const isMobile =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const octaves = isMobile ? 4 : 5
    const renderScale = isMobile ? 0.62 : 0.75
    const timeScale = reducedMotion ? 0.15 : isMobile ? 0.7 : 1
    const noiseScale = isMobile ? 1.7 : 2.2
    const amberBoost = isMobile ? 1.35 : 1

    const vertexShaderSource =
      'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
    const fragmentShaderSource = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_noiseScale;
uniform float u_amber;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<${octaves};i++){v+=a*noise(p);p*=2.02;a*=.5;}
  return v;
}
void main(){
  vec2 uv=gl_FragCoord.xy/u_res.xy;
  float asp=u_res.x/u_res.y;
  vec2 p=vec2(uv.x*asp,uv.y)*u_noiseScale;
  float t=u_time*.06;
  vec2 mo=u_mouse/u_res;
  float md=length(vec2((uv.x-mo.x)*asp,uv.y-mo.y));
  p+=0.35*exp(-md*3.5)*vec2(sin(u_time*.8),cos(u_time*.8));
  vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));
  vec2 r=vec2(fbm(p+2.2*q+vec2(1.7,9.2)+.12*t),fbm(p+2.2*q+vec2(8.3,2.8)-.1*t));
  float f=fbm(p+3.0*r);
  vec3 c1=vec3(0.016,0.016,0.019);
  vec3 c2=vec3(0.18,0.10,0.02);
  vec3 c3=vec3(0.941,0.667,0.235);
  vec3 col=mix(c1,c2,smoothstep(0.12,0.66,f)*u_amber);
  col=mix(col,c3,smoothstep(0.55,0.98,f)*smoothstep(0.32,0.9,r.x)*u_amber);
  col+=c3*0.12*u_amber*pow(max(f,0.),3.0);
  col+=(hash(gl_FragCoord.xy+u_time)-.5)*0.035;
  col*=1.-0.45*length(uv-0.5);
  gl_FragColor=vec4(col,1.);
}`

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) {
        console.warn('[FluidBackground] Could not create a WebGL shader.')
        return null
      }

      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn(
          '[FluidBackground] Shader compilation failed:',
          gl.getShaderInfoLog(shader),
        )
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource)
    const fragmentShader = compileShader(
      gl.FRAGMENT_SHADER,
      fragmentShaderSource,
    )
    if (!vertexShader || !fragmentShader) {
      return
    }

    const program = gl.createProgram()
    if (!program) {
      console.warn('[FluidBackground] Could not create a WebGL program.')
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
      return
    }

    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)
    gl.deleteShader(vertexShader)
    gl.deleteShader(fragmentShader)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(
        '[FluidBackground] WebGL program linking failed:',
        gl.getProgramInfoLog(program),
      )
      gl.deleteProgram(program)
      return
    }

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    if (!buffer) {
      console.warn('[FluidBackground] Could not create a WebGL buffer.')
      gl.deleteProgram(program)
      return
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    )
    const position = gl.getAttribLocation(program, 'p')
    if (position < 0) {
      console.warn('[FluidBackground] WebGL position attribute is unavailable.')
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      return
    }
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const resolution = gl.getUniformLocation(program, 'u_res')
    const time = gl.getUniformLocation(program, 'u_time')
    const mousePosition = gl.getUniformLocation(program, 'u_mouse')
    gl.uniform1f(gl.getUniformLocation(program, 'u_noiseScale'), noiseScale)
    gl.uniform1f(gl.getUniformLocation(program, 'u_amber'), amberBoost)

    let mouse: [number, number] = [0, 0]
    let frameId = 0
    let running = false
    const startTime = performance.now()

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const width = Math.max(1, Math.floor(bounds.width * renderScale))
      const height = Math.max(1, Math.floor(bounds.height * renderScale))
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
      mouse = [width / 2, height / 2]
    }

    const onMouseMove = (event: MouseEvent) => {
      const bounds = canvas.getBoundingClientRect()
      mouse = [
        (event.clientX - bounds.left) * renderScale,
        (bounds.height - (event.clientY - bounds.top)) * renderScale,
      ]
    }

    const renderFrame = () => {
      gl.uniform2f(resolution, canvas.width, canvas.height)
      gl.uniform1f(time, ((performance.now() - startTime) / 1000) * timeScale)
      gl.uniform2f(mousePosition, mouse[0], mouse[1])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = () => {
      renderFrame()
      frameId = window.requestAnimationFrame(loop)
    }

    const play = () => {
      if (running) return
      running = true
      loop()
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(frameId)
    }

    resize()
    play()

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play()
        else stop()
      },
      { threshold: 0 },
    )
    observer.observe(canvas)

    const onVisibilityChange = () => {
      if (document.hidden) stop()
      else play()
    }
    const onContextLost = (event: Event) => {
      event.preventDefault()
      stop()
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibilityChange)
    canvas.addEventListener('webglcontextlost', onContextLost)
    if (!isMobile) canvas.addEventListener('mousemove', onMouseMove)

    return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      if (!isMobile) canvas.removeEventListener('mousemove', onMouseMove)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return <canvas aria-hidden="true" className="portfolio-fluid" ref={canvasRef} />
}

export default FluidBackground
