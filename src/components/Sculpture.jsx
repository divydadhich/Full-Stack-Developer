import {useEffect,useRef} from 'react';
import {vertex,fragment} from './shaders';

export default function Sculpture(){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current, hero=canvas.closest('section');
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false});
    if(!gl) return;
    const program=gl.createProgram();
    const shaders=[[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]].map(([type,code])=>{
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code); gl.compileShader(shader); gl.attachShader(program,shader);
      return shader;
    });
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
      shaders.forEach(s=>gl.deleteShader(s));gl.deleteProgram(program);return;
    }
    gl.useProgram(program);
    const buffer=gl.createBuffer(), texture=gl.createTexture();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'position');
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const loc=Object.fromEntries(['image','imageSize','resolution','mouse','strength','time','trail[0]'].map(n=>[n,gl.getUniformLocation(program,n)]));
    const photo=new Image(),trail=new Float32Array(18).fill(.5);
    let ready=false,frame=0,strength=0,target=0,x=.5,y=.5;
    function draw(time){
      frame=0;
      if(!ready||document.hidden||motion.matches||gl.isContextLost()){canvas.style.opacity=0;return;}
      const ratio=Math.min(devicePixelRatio,1.6);
      const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio);
      if(!w||!h)return;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);
      strength+=(target-strength)*.12;
      for(let i=0;i<18;i+=2){trail[i]+=((i?trail[i-2]:x)-trail[i])*.28;trail[i+1]+=((i?trail[i-1]:y)-trail[i+1])*.28;}
      gl.uniform2f(loc.resolution,w,h);gl.uniform2f(loc.mouse,trail[0],trail[1]);
      gl.uniform2fv(loc['trail[0]'],trail);gl.uniform1f(loc.time,time/1000);gl.uniform1f(loc.strength,strength);
      gl.drawArrays(gl.TRIANGLES,0,6);canvas.style.opacity=strength>.01?1:0;
      if(target||strength>.01)kick();
    }
    function kick(){if(!frame)frame=requestAnimationFrame(draw);}
    function move(e){if(e.pointerType==='touch')return;const r=canvas.getBoundingClientRect();x=(e.clientX-r.left)/r.width;y=1-(e.clientY-r.top)/r.height;target=1;kick();}
    function reset(){target=0;kick();}
    photo.onload=()=>{
      gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
      for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
      for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
      gl.uniform2f(loc.imageSize,photo.width,photo.height);ready=true;
    };
    photo.src='/copper-knot.webp';
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',reset);
    motion.addEventListener('change',reset);document.addEventListener('visibilitychange',reset);
    canvas.addEventListener('webglcontextlost',reset);
    return ()=>{photo.onload=null;cancelAnimationFrame(frame);hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',reset);motion.removeEventListener('change',reset);document.removeEventListener('visibilitychange',reset);canvas.removeEventListener('webglcontextlost',reset);gl.deleteBuffer(buffer);gl.deleteTexture(texture);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));};
  },[]);
  return <div aria-hidden="true" className="sculpture"><img src="/copper-knot.webp" alt=""/><canvas ref={ref}/></div>;
}
