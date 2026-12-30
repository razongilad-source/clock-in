"use strict";(()=>{var Gp=Object.defineProperty;var ks=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var Wu=(r,e)=>{for(var t in e)Gp(r,t,{get:e[t],enumerable:!0})};function Vp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Wp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function or(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function pf(){let r=or("canvas");return r.style.display="block",r}function aa(...r){let e="THREE."+r.shift();cr?cr("log",e,...r):console.log(e,...r)}function mf(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pe(...r){r=mf(r);let e="THREE."+r.shift();if(cr)cr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ze(...r){r=mf(r);let e="THREE."+r.shift();if(cr)cr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function hs(...r){let e=r.join(" ");e in qu||(qu[e]=!0,Pe(...r))}function gf(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function si(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Xe(r,e,t){return Math.max(e,Math.min(t,r))}function Th(r,e){return(r%e+e)%e}function qp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Xp(r,e,t){return r!==e?(t-r)/(e-r):0}function ia(r,e,t){return(1-t)*r+t*e}function jp(r,e,t,n){return ia(r,e,1-Math.exp(-t*n))}function Kp(r,e=1){return e-Math.abs(Th(r,e*2)-e)}function Yp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Jp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Zp(r,e){return r+Math.floor(Math.random()*(e-r+1))}function $p(r,e){return r+Math.random()*(e-r)}function Qp(r){return r*(.5-Math.random())}function em(r){r!==void 0&&(Xu=r);let e=Xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tm(r){return r*na}function nm(r){return r*fs}function im(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function sm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function wh(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function rm(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*f,o*l);break;case"YZY":r.set(c*f,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*f,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*d,o*l);break;case"YXY":r.set(c*d,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*d,o*h,o*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(r,e){if(e.constructor===Float32Array)return r;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Rh(r,e){if(e.constructor===Float32Array)return r;let t=Wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function am(){let r={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yn?ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[nn]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Ku,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ku,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),r}function _i(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?No.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}function Ml(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Pl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){rs.fromArray(r,s);let o=i.x*Math.abs(rs.x)+i.y*Math.abs(rs.y)+i.z*Math.abs(rs.z),c=e.dot(rs),l=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function gm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function bm(r){Math.abs(r)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),r=Xe(r,-65504,65504),vi.floatView[0]=r;let e=vi.uint32View[0],t=e>>23&511;return vi.baseTable[t]+((e&8388607)>>vi.shiftTable[t])}function xm(r){let e=r>>10;return vi.uint32View[0]=vi.mantissaTable[vi.offsetTable[e]+(r&1023)]+vi.exponentTable[e],vi.floatView[0]}function sd(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=si()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}function ao(r,e,t,n,i,s){$s.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Yr.x=s*$s.x-i*$s.y,Yr.y=i*$s.x+s*$s.y):Yr.copy($s),r.copy(e),r.x+=Yr.x,r.y+=Yr.y,r.applyMatrix4(vf)}function Tm(r,e,t,n,i,s,a,o){let c;if(e.side===Ft?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===xn,o),c===null)return null;mo.copy(o),mo.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:r}}function go(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,ho),r.getVertexPosition(c,uo),r.getVertexPosition(l,fo);let h=Tm(r,e,t,n,ho,uo,fo,ld);if(h){let u=new C;xi.getBarycoord(ld,ho,uo,fo,u),i&&(h.uv=xi.getInterpolatedAttribute(i,o,c,l,u,new _e)),s&&(h.uv1=xi.getInterpolatedAttribute(s,o,c,l,u,new _e)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new C,materialIndex:0};xi.getNormal(ho,uo,fo,f.normal),h.face=f,h.barycoord=u}return h}function yo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(ko.fromBufferAttribute(o,i),Bo.fromBufferAttribute(o,s),t.distanceSqToSegment(ko,Bo,Bl,vd)>n)return;Bl.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Bl);if(!(l<e.near||l>e.far))return{distance:l,point:vd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}function Ed(r,e,t,n,i,s,a){let o=jl.distanceSqToPoint(r);if(o<t){let c=new C;jl.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Ch(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let f=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}function Is(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(wd(i))i.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(wd(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $t(r){let e={};for(let t=0;t<r.length;t++){let n=Is(r[t]);for(let i in n)e[i]=n[i]}return e}function wd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Pm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ph(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}function Gi(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ta(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Lm(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ad(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Fm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function _f(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Nm(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Um(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=_f(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let c=Nm(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}function Rd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Cd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}function Om(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Xn;case"color":return ya;case"quaternion":return Ln;case"bool":case"boolean":return Ai;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function km(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Om(r.type);if(r.times===void 0){let n=[],i=[];Fm(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),ta(r.settings)&&(t.settings={inTangents:Gi(r.settings.inTangents,Float32Array),outTangents:Gi(r.settings.outTangents,Float32Array)}),t}function Pd(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Ud(r,e){return r.distance-e.distance}function Ql(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Ql(s[a],e,t,!0)}}function Lh(r,e,t,n){let i=Km(n);switch(t){case bh:return r*e;case cc:return r*e/i.components*i.byteLength;case lc:return r*e/i.components*i.byteLength;case ji:return r*e*2/i.components*i.byteLength;case hc:return r*e*2/i.components*i.byteLength;case xh:return r*e*3/i.components*i.byteLength;case fn:return r*e*4/i.components*i.byteLength;case uc:return r*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fc:case mc:return Math.max(r,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(r,8)*Math.max(e,8)/2;case gc:case bc:case vc:case _c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case xc:case Ia:case yc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Oc:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Bc:case Hc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Da:case zc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Km(r){switch(r){case dn:case fh:return{byteLength:1,components:1};case wr:case ph:case _n:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case jn:case rc:case vn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Od,th,kd,wa,_r,yr,xn,Ft,xt,Ss,Mr,Ts,nh,ih,Qo,ws,Bd,Hd,zd,Gd,ec,Er,Vd,Wd,sh,rh,qd,Xd,jd,Kd,Yd,Jd,Zd,$d,Qd,Ro,Co,Po,sr,Io,Do,Lo,Fo,tc,ef,tf,ii,ah,oh,ch,lh,hh,uh,As,ql,nf,dh,Rs,Sr,nc,ic,zt,cn,rr,Rt,sc,Cs,Ct,Tr,Nn,dn,fh,ph,wr,rc,jn,vn,_n,ac,oc,Ps,mh,gh,bh,xh,fn,yi,Li,cc,lc,ji,hc,uc,Aa,Ra,Ca,Pa,dc,fc,pc,mc,gc,bc,xc,vc,_c,Ia,yc,Mc,Ec,Sc,Tc,wc,Ac,Rc,Cc,Pc,Ic,Dc,Lc,Fc,Nc,Uc,Oc,kc,Bc,Hc,Da,zc,Gc,La,sf,us,ds,wo,Xl,cs,ls,sa,Vc,rf,vh,Fa,Ar,af,Na,of,yn,st,nn,ra,ct,Ao,cf,lf,hf,uf,_h,df,ff,yh,Mh,Eh,Sh,Pn,ar,qu,cr,bf,qn,Kt,Xu,na,fs,Fe,_e,ke,C,bl,ju,Ge,xl,Ku,Yu,Ye,Bs,No,om,lr,cm,_l,Lt,Ze,Uo,gn,oa,hr,Be,Hs,zn,lm,hm,Oi,Za,pn,Ju,Zu,sn,ur,um,$u,zs,di,$a,Wr,dm,fm,Qu,ed,td,nd,pm,Gs,yl,ut,rt,mm,dr,xf,ki,Qa,se,Yt,ca,Mi,Gn,fi,El,pi,Vs,Ws,id,Sl,Tl,wl,Al,Rl,Cl,xi,Gt,mi,Vn,eo,qs,Xs,js,Bi,Hi,ss,qr,to,no,rs,vi,la,It,io,vm,et,ha,ua,tt,_m,Xr,Il,ln,ym,Cn,Dl,Ks,mn,jr,Ht,at,ps,tn,Vi,Ll,Mm,Em,Wn,Sm,Jt,Ei,Ys,Kr,Js,Zs,$s,Yr,vf,so,Jr,ro,rd,Fl,ad,$n,gi,Nl,oo,co,Wi,Mt,od,as,lo,cd,ho,uo,fo,Ul,po,ld,mo,we,Zr,hd,ud,wm,dd,bo,Ol,fd,kl,Si,fr,qi,pd,Am,ms,bn,Qs,md,xo,gd,Rm,$r,Qr,Ti,os,Cm,vo,Xi,bd,Oo,pr,ko,Bo,xd,ea,_o,Bl,vd,gs,_d,yd,da,fa,mr,Md,jl,Mo,Eo,pa,ma,In,wi,ga,ba,Zt,bs,Dn,Ho,Sd,Td,Hl,zl,Gl,xa,xs,rn,Qn,gr,Rr,Im,Dm,hn,zo,dt,vt,va,Go,Vo,ei,Wo,_a,qo,Xo,un,Ai,ya,Ri,jo,Ln,Ci,Xn,ti,Zn,Ko,yf,ni,bi,Kl,br,er,Yo,Pi,vs,_s,Vl,Id,Dd,xr,So,To,Jn,Ma,zi,Ld,Fd,At,Yl,ys,Jl,Ii,Ms,Zl,Fn,Di,Ea,Wl,Sa,tr,nr,vr,Jo,Zo,Ih,Bm,Dh,Hm,zm,Gm,Vm,Wm,qm,Xm,$l,pt,$o,jm,Ta,Nd,Es,eh,Fh=ks(()=>{Od=0,th=1,kd=2,wa=1,_r=2,yr=3,xn=0,Ft=1,xt=2,Ss=0,Mr=1,Ts=2,nh=3,ih=4,Qo=5,ws=100,Bd=101,Hd=102,zd=103,Gd=104,ec=200,Er=201,Vd=202,Wd=203,sh=204,rh=205,qd=206,Xd=207,jd=208,Kd=209,Yd=210,Jd=211,Zd=212,$d=213,Qd=214,Ro=0,Co=1,Po=2,sr=3,Io=4,Do=5,Lo=6,Fo=7,tc=0,ef=1,tf=2,ii=0,ah=1,oh=2,ch=3,lh=4,hh=5,uh=6,As=7,ql="attached",nf="detached",dh=300,Rs=301,Sr=302,nc=303,ic=304,zt=1e3,cn=1001,rr=1002,Rt=1003,sc=1004,Cs=1005,Ct=1006,Tr=1007,Nn=1008,dn=1009,fh=1010,ph=1011,wr=1012,rc=1013,jn=1014,vn=1015,_n=1016,ac=1017,oc=1018,Ps=1020,mh=35902,gh=35899,bh=1021,xh=1022,fn=1023,yi=1026,Li=1027,cc=1028,lc=1029,ji=1030,hc=1031,uc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,bc=37492,xc=37496,vc=37488,_c=37489,Ia=37490,yc=37491,Mc=37808,Ec=37809,Sc=37810,Tc=37811,wc=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Dc=37818,Lc=37819,Fc=37820,Nc=37821,Uc=36492,Oc=36494,kc=36495,Bc=36283,Hc=36284,Da=36285,zc=36286,Gc=2200,La=2201,sf=2202,us=2300,ds=2301,wo=2302,Xl=2303,cs=2400,ls=2401,sa=2402,Vc=2500,rf=2501,vh=0,Fa=1,Ar=2,af=3200,Na=0,of=1,yn="",st="srgb",nn="srgb-linear",ra="linear",ct="srgb",Ao=7680,cf=519,lf=512,hf=513,uf=514,_h=515,df=516,ff=517,yh=518,Mh=519,Eh=35044,Sh="300 es",Pn=2e3,ar=2001;qu={},cr=null;bf={[Ro]:Ro,[Po]:Lo,[Io]:Io,[sr]:Do,[Co]:Co,[Lo]:Po,[Fo]:Fo,[Do]:sr},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,na=Math.PI/180,fs=180/Math.PI;Fe={DEG2RAD:na,RAD2DEG:fs,generateUUID:si,clamp:Xe,euclideanModulo:Th,mapLinear:qp,inverseLerp:Xp,lerp:ia,damp:jp,pingpong:Kp,smoothstep:Yp,smootherstep:Jp,randInt:Zp,randFloat:$p,randFloatSpread:Qp,seededRandom:em,degToRad:tm,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:wh,setQuaternionFromProperEuler:rm,normalize:Rh,denormalize:Ah},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],g=s[a+2],b=s[a+3];if(u!==b||c!==f||l!==d||h!==g){let m=c*f+l*d+h*g+u*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,c=c*p+f*o,l=l*p+d*o,h=h*p+g*o,u=u*p+b*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+g*o,u=u*p+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new C,ju=new ke,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],x=i[1],y=i[4],_=i[7],E=i[2],M=i[5],v=i[8];return s[0]=a*b+o*x+c*E,s[3]=a*m+o*y+c*M,s[6]=a*p+o*_+c*v,s[1]=l*b+h*x+u*E,s[4]=l*m+h*y+u*M,s[7]=l*p+h*_+u*v,s[2]=f*b+d*x+g*E,s[5]=f*m+d*y+g*M,s[8]=f*p+d*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(h*t-i*c)*b,e[5]=(i*s-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new Ge,Ku=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye=am();No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=or("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=_i(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(vl(i[a].image)):s.push(vl(i[a]))}else s=vl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};cm=0,_l=new C,Lt=class r extends qn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=cn,i=cn,s=Ct,a=Nn,o=fn,c=dn,l=r.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=si(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=dh;Lt.DEFAULT_ANISOTROPY=1;Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,E=(p+1)/2,M=(h+f)/4,v=(u+b)/4,T=(g+m)/4;return y>_&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=M/n,s=v/n):_>E?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=M/i,s=T/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=v/s,i=T/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Lt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Be=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,o,c,l,h,u,f,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,f,d,g,b,m)}set(e,t,n,i,s,a,o,c,l,h,u,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,hm)}lookAt(e,t,n){let i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Oi.crossVectors(n,pn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Oi.crossVectors(n,pn)),Oi.normalize(),Za.crossVectors(pn,Oi),i[0]=Oi.x,i[4]=Za.x,i[8]=pn.x,i[1]=Oi.y,i[5]=Za.y,i[9]=pn.y,i[2]=Oi.z,i[6]=Za.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],E=n[15],M=i[0],v=i[4],T=i[8],A=i[12],R=i[1],D=i[5],L=i[9],U=i[13],P=i[2],F=i[6],B=i[10],z=i[14],Z=i[3],G=i[7],Y=i[11],te=i[15];return s[0]=a*M+o*R+c*P+l*Z,s[4]=a*v+o*D+c*F+l*G,s[8]=a*T+o*L+c*B+l*Y,s[12]=a*A+o*U+c*z+l*te,s[1]=h*M+u*R+f*P+d*Z,s[5]=h*v+u*D+f*F+d*G,s[9]=h*T+u*L+f*B+d*Y,s[13]=h*A+u*U+f*z+d*te,s[2]=g*M+b*R+m*P+p*Z,s[6]=g*v+b*D+m*F+p*G,s[10]=g*T+b*L+m*B+p*Y,s[14]=g*A+b*U+m*z+p*te,s[3]=x*M+y*R+_*P+E*Z,s[7]=x*v+y*D+_*F+E*G,s[11]=x*T+y*L+_*B+E*Y,s[15]=x*A+y*U+_*z+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15],x=c*d-l*f,y=o*d-l*u,_=o*f-c*u,E=a*d-l*h,M=a*f-c*h,v=a*u-o*h;return t*(b*x-m*y+p*_)-n*(g*x-m*E+p*M)+i*(g*y-b*E+p*v)-s*(g*_-b*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=t*o-n*a,y=t*c-i*a,_=t*l-s*a,E=n*c-i*o,M=n*l-s*o,v=i*l-s*c,T=h*b-u*g,A=h*m-f*g,R=h*p-d*g,D=u*m-f*b,L=u*p-d*b,U=f*p-d*m,P=x*U-y*L+_*D+E*R-M*A+v*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(o*U-c*L+l*D)*F,e[1]=(i*L-n*U-s*D)*F,e[2]=(b*v-m*M+p*E)*F,e[3]=(f*M-u*v-d*E)*F,e[4]=(c*R-a*U-l*A)*F,e[5]=(t*U-i*R+s*A)*F,e[6]=(m*_-g*v-p*y)*F,e[7]=(h*v-f*_+d*y)*F,e[8]=(a*L-o*R+l*T)*F,e[9]=(n*R-t*L-s*T)*F,e[10]=(g*M-b*_+p*x)*F,e[11]=(u*_-h*M-d*x)*F,e[12]=(o*A-a*D-c*T)*F,e[13]=(t*D-n*A+i*T)*F,e[14]=(b*y-g*E-m*x)*F,e[15]=(h*E-u*y+f*x)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,g=s*u,b=a*h,m=a*u,p=o*u,x=c*l,y=c*h,_=c*u,E=n.x,M=n.y,v=n.z;return i[0]=(1-(b+p))*E,i[1]=(d+_)*E,i[2]=(g-y)*E,i[3]=0,i[4]=(d-_)*M,i[5]=(1-(f+p))*M,i[6]=(m+x)*M,i[7]=0,i[8]=(g+y)*v,i[9]=(m-x)*v,i[10]=(1-(f+b))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(i[0],i[1],i[2]).length(),o=Hs.set(i[4],i[5],i[6]).length(),c=Hs.set(i[8],i[9],i[10]).length();s<0&&(a=-a),zn.copy(this);let l=1/a,h=1/o,u=1/c;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,a,o=Pn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===Pn)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===ar)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Pn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===Pn)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===ar)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new C,zn=new Be,lm=new C(0,0,0),hm=new C(1,1,1),Oi=new C,Za=new C,pn=new C,Ju=new Be,Zu=new ke,sn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,$u=new C,zs=new ke,di=new Be,$a=new C,Wr=new C,dm=new C,fm=new ke,Qu=new C(1,0,0),ed=new C(0,1,0),td=new C(0,0,1),nd={type:"added"},pm={type:"removed"},Gs={type:"childadded",child:null},yl={type:"childremoved",child:null},ut=class r extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new sn,n=new ke,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ge}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Wr,$a,this.up):di.lookAt($a,Wr,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(di),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new C(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;rt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Qa={h:0,s:0,l:0};se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Th(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ml(a,s,e+1/3),this.g=Ml(a,s,e),this.b=Ml(a,s,e-1/3)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t=st){function n(s){s!==void 0&&parseFloat(s)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return Ye.workingToColorSpace(Yt.copy(this),e),Math.round(Xe(Yt.r*255,0,255))*65536+Math.round(Xe(Yt.g*255,0,255))*256+Math.round(Xe(Yt.b*255,0,255))}getHexString(e=st){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,s=Yt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=st){Ye.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==st?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Qa);let n=ia(ki.h,Qa.h,t),i=ia(ki.s,Qa.s,t),s=ia(ki.l,Qa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new se;se.NAMES=xf;ca=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mi=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new C,fi=new C,El=new C,pi=new C,Vs=new C,Ws=new C,id=new C,Sl=new C,Tl=new C,wl=new C,Al=new Ze,Rl=new Ze,Cl=new Ze,xi=class r{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Gn.subVectors(i,t),fi.subVectors(n,t),El.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(fi),c=Gn.dot(El),l=fi.dot(fi),h=fi.dot(El),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Al,s.x),a.addScaledVector(Rl,s.y),a.addScaledVector(Cl,s.z),a}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),fi.subVectors(e,t),Gn.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Gn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Vs.subVectors(i,n),Ws.subVectors(s,n),Sl.subVectors(e,n);let c=Vs.dot(Sl),l=Ws.dot(Sl);if(c<=0&&l<=0)return t.copy(n);Tl.subVectors(e,i);let h=Vs.dot(Tl),u=Ws.dot(Tl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Vs,a);wl.subVectors(e,s);let d=Vs.dot(wl),g=Ws.dot(wl);if(g>=0&&d<=g)return t.copy(s);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ws,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return id.subVectors(s,i),o=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(id,o);let p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(s,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),to.subVectors(this.max,qr),qs.subVectors(e.a,qr),Xs.subVectors(e.b,qr),js.subVectors(e.c,qr),Bi.subVectors(Xs,qs),Hi.subVectors(js,Xs),ss.subVectors(qs,js);let t=[0,-Bi.z,Bi.y,0,-Hi.z,Hi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,Hi.z,0,-Hi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-Hi.y,Hi.x,0,-ss.y,ss.x,0];return!Pl(t,qs,Xs,js,to)||(t=[1,0,0,0,1,0,0,0,1],!Pl(t,qs,Xs,js,to))?!1:(no.crossVectors(Bi,Hi),t=[no.x,no.y,no.z],Pl(t,qs,Xs,js,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new C,new C,new C,new C,new C,new C,new C,new C],Vn=new C,eo=new Gt,qs=new C,Xs=new C,js=new C,Bi=new C,Hi=new C,ss=new C,qr=new C,to=new C,no=new C,rs=new C;vi=gm();la=class{static toHalfFloat(e){return bm(e)}static fromHalfFloat(e){return xm(e)}},It=new C,io=new _e,vm=0,et=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.array)}},ha=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ua=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tt=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},_m=new Gt,Xr=new C,Il=new C,ln=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_m.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Il)),this.expandByPoint(Xr.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ym=0,Cn=new Be,Dl=new ut,Ks=new C,mn=new Gt,jr=new Gt,Ht=new C,at=class r extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vp(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(mn.min,jr.min),mn.expandByPoint(Ht),Ht.addVectors(mn.max,jr.max),mn.expandByPoint(Ht)):(mn.expandByPoint(jr.min),mn.expandByPoint(jr.max))}mn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ht.fromBufferAttribute(o,l),c&&(Ks.fromBufferAttribute(e,l),Ht.add(Ks)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new C,c[A]=new C;let h=new C,u=new C,f=new C,d=new _e,g=new _e,b=new _e,m=new C,p=new C;function x(A,R,D){l[A]=l[R]=l[D]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),d.fromBufferAttribute(s,A),g.fromBufferAttribute(s,R),b.fromBufferAttribute(s,D),u.sub(h),f.sub(h),g.sub(d),b.sub(d);let L=1/(g.x*b.y-b.x*g.y);isFinite(L)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(L),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(L),o[A].add(m),o[R].add(m),o[D].add(m),c[A].add(p),c[R].add(p),c[D].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,R=y.length;A<R;++A){let D=y[A],L=D.start,U=D.count;for(let P=L,F=L+U;P<F;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new C,E=new C,M=new C,v=new C;function T(A){M.fromBufferAttribute(i,A),v.copy(M);let R=o[A];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),E.crossVectors(v,R);let L=E.dot(c[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,R=n.count;A<R;++A)l[A]&&T(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,s=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new et(f,h,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};tn=new C,Vi=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.data.array)}},Ll=new C,Mm=new C,Em=new Ge,Wn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ll.subVectors(n,t).cross(Mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Em.getNormalMatrix(e),i=this.coplanarPoint(Ll).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sm=0,Jt=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Mr,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ei=class extends Jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr=new C,Js=new C,Zs=new C,$s=new _e,Yr=new _e,vf=new Be,so=new C,Jr=new C,ro=new C,rd=new _e,Fl=new _e,ad=new _e,$n=class extends ut{constructor(e=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ps(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Vi(n,3,0,!1)),Ys.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Zs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;ao(so.set(-.5,-.5,0),Zs,a,Js,i,s),ao(Jr.set(.5,-.5,0),Zs,a,Js,i,s),ao(ro.set(.5,.5,0),Zs,a,Js,i,s),rd.set(0,0),Fl.set(1,0),ad.set(1,1);let o=e.ray.intersectTriangle(so,Jr,ro,!1,Kr);if(o===null&&(ao(Jr.set(-.5,.5,0),Zs,a,Js,i,s),Fl.set(0,1),o=e.ray.intersectTriangle(so,ro,Jr,!1,Kr),o===null))return;let c=e.ray.origin.distanceTo(Kr);c<e.near||c>e.far||t.push({distance:c,point:Kr.clone(),uv:xi.getInterpolation(Kr,so,Jr,ro,rd,Fl,ad,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};gi=new C,Nl=new C,oo=new C,co=new C,Wi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Nl.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Nl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=co.dot(this.direction),c=-co.dot(oo),l=co.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Nl).addScaledVector(oo,f),d}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),i=gi.dot(gi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(c),E=Math.abs(l),M=Math.abs(h),v,T,A,R,D,L,U,P,F,B,z,Z;if(_>=E&&_>=M?(A=c,L=u,F=g,Z=p,c>=0?(v=l,T=h,R=f,D=d,U=b,P=m,B=x,z=y):(v=h,T=l,R=d,D=f,U=m,P=b,B=y,z=x)):E>=M?(A=l,L=f,F=b,Z=x,l>=0?(v=h,T=c,R=d,D=u,U=m,P=g,B=y,z=p):(v=c,T=h,R=u,D=d,U=g,P=m,B=p,z=y)):(A=h,L=d,F=m,Z=y,h>=0?(v=c,T=l,R=u,D=f,U=g,P=b,B=p,z=x):(v=l,T=c,R=f,D=u,U=b,P=g,B=x,z=p)),A===0)return null;let G=v/A,Y=T/A,te=1/A,Ee=R-G*L,Le=D-Y*L,j=U-G*F,fe=P-Y*F,xe=B-G*Z,Ie=z-Y*Z,ce=xe*fe-Ie*j,Ne=Ee*Ie-Le*xe,re=j*Le-fe*Ee;if(i){if(ce<0||Ne<0||re<0)return null}else if((ce<0||Ne<0||re<0)&&(ce>0||Ne>0||re>0))return null;let k=ce+Ne+re;if(k===0)return null;let ne=te*(ce*L+Ne*F+re*Z);return(k>0?ne<0:ne>0)?null:this.at(ne/k,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},od=new Be,as=new Wi,lo=new ln,cd=new C,ho=new C,uo=new C,fo=new C,Ul=new C,po=new C,ld=new C,mo=new C,we=class extends ut{constructor(e=new at,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){po.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Ul.fromBufferAttribute(u,e),a?po.addScaledVector(Ul,h):po.addScaledVector(Ul.sub(t),h))}t.add(po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(lo.containsPoint(as.origin)===!1&&(as.intersectSphere(lo,cd)===null||as.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(od.copy(s).invert(),as.copy(e.ray).applyMatrix4(od),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,E=y;_<E;_+=3){let M=o.getX(_),v=o.getX(_+1),T=o.getX(_+2);i=go(this,p,e,n,l,h,u,M,v,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=go(this,a,e,n,l,h,u,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,E=y;_<E;_+=3){let M=_,v=_+1,T=_+2;i=go(this,p,e,n,l,h,u,M,v,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=m,y=m+1,_=m+2;i=go(this,a,e,n,l,h,u,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};Zr=new Ze,hd=new Ze,ud=new Ze,wm=new Ze,dd=new Be,bo=new C,Ol=new ln,fd=new Be,kl=new Wi,Si=class extends we{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ql,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ol.copy(this.boundingSphere),Ol.applyMatrix4(i),e.ray.intersectsSphere(Ol)!==!1&&(fd.copy(i).invert(),kl.copy(e.ray).applyMatrix4(fd),!(this.boundingBox!==null&&kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;hd.fromBufferAttribute(i.attributes.skinIndex,e),ud.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=ud.getComponent(s);if(a!==0){let o=hd.getComponent(s);dd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(wm.copy(Zr).applyMatrix4(dd),a)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}},fr=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},qi=class extends Lt{constructor(e=null,t=1,n=1,i,s,a,o,c,l=Rt,h=Rt,u,f){super(null,a,o,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pd=new Be,Am=new Be,ms=class r{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Am;pd.multiplyMatrices(o,t[s]),pd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qi(t,e,e,fn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Pe("Skeleton: No bone found with UUID:",s),a=new fr),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},bn=class extends et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Be,md=new Be,xo=[],gd=new Gt,Rm=new Be,$r=new we,Qr=new ln,Ti=class extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),gd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Qr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qs),md.multiplyMatrices(n,Qs),$r.matrixWorld=md,$r.raycast(e,xo);for(let a=0,o=xo.length;a<o;a++){let c=xo[a];c.instanceId=s,c.object=this,t.push(c)}xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(i*this.count),i,this.count,cc,vn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},os=new ln,Cm=new _e(.5,.5),vo=new C,Xi=class{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,s=new Wn,a=new Wn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],b=s[9],m=s[10],p=s[11],x=s[12],y=s[13],_=s[14],E=s[15];if(i[0].setComponents(l-a,d-h,p-g,E-x).normalize(),i[1].setComponents(l+a,d+h,p+g,E+x).normalize(),i[2].setComponents(l+o,d+u,p+b,E+y).normalize(),i[3].setComponents(l-o,d-u,p-b,E-y).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,E-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,E-_).normalize(),t===Pn)i[5].setComponents(l+c,d+f,p+m,E+_).normalize();else if(t===ar)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Cm.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vo.x=i.normal.x>0?e.max.x:e.min.x,vo.y=i.normal.y>0?e.max.y:e.min.y,vo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new Be,Oo=class r{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];bd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Xi),n[i].setFromProjectionMatrix(bd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Xi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}},pr=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ko=new C,Bo=new C,xd=new Be,ea=new Wi,_o=new ln,Bl=new C,vd=new C,gs=class extends ut{constructor(e=new at,t=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ko.fromBufferAttribute(t,i-1),Bo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Bo);e.setAttribute("lineDistance",new tt(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=s,e.ray.intersectsSphere(_o)===!1)return;xd.copy(i).invert(),ea.copy(e.ray).applyMatrix4(xd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=h.getX(b),x=h.getX(b+1),y=yo(this,e,ea,c,p,x,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=yo(this,e,ea,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=yo(this,e,ea,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=yo(this,e,ea,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};_d=new C,yd=new C,da=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_d.fromBufferAttribute(t,i),yd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_d.distanceTo(yd);e.setAttribute("lineDistance",new tt(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mr=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Md=new Be,jl=new Wi,Mo=new ln,Eo=new C,pa=class extends ut{constructor(e=new at,t=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=s,e.ray.intersectsSphere(Mo)===!1)return;Md.copy(i).invert(),jl.copy(e.ray).applyMatrix4(Md);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let m=l.getX(g);Eo.fromBufferAttribute(u,m),Ed(Eo,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)Eo.fromBufferAttribute(u,g),Ed(Eo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};ma=class extends Lt{constructor(e=[],t=Rs,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},In=class extends Lt{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class extends Lt{constructor(e,t,n=jn,i,s,a,o=Rt,c=Rt,l,h=yi,u=1){if(h!==yi&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends wi{constructor(e,t=jn,n=Rs,i,s,a=Rt,o=Rt,c,l=yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ba=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zt=class r extends at{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(b,m,p,x,y,_,E,M,v,T,A){let R=_/v,D=E/T,L=_/2,U=E/2,P=M/2,F=v+1,B=T+1,z=0,Z=0,G=new C;for(let Y=0;Y<B;Y++){let te=Y*D-U;for(let Ee=0;Ee<F;Ee++){let Le=Ee*R-L;G[b]=Le*x,G[m]=te*y,G[p]=P,l.push(G.x,G.y,G.z),G[b]=0,G[m]=0,G[p]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(Ee/v),u.push(1-Y/T),z+=1}}for(let Y=0;Y<T;Y++)for(let te=0;te<v;te++){let Ee=f+te+F*Y,Le=f+te+F*(Y+1),j=f+(te+1)+F*(Y+1),fe=f+(te+1)+F*Y;c.push(Ee,Le,fe),c.push(Le,j,fe),Z+=6}o.addGroup(d,Z,A),d+=Z,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bs=class r extends at{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new C,h=new _e;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class r extends at{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,b=[],m=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function x(){let _=new C,E=new C,M=0,v=(t-e)/n;for(let T=0;T<=s;T++){let A=[],R=T/s,D=R*(t-e)+e;for(let L=0;L<=i;L++){let U=L/i,P=U*c+o,F=Math.sin(P),B=Math.cos(P);E.x=D*F,E.y=-R*n+m,E.z=D*B,u.push(E.x,E.y,E.z),_.set(F,v,B).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-R),A.push(g++)}b.push(A)}for(let T=0;T<i;T++)for(let A=0;A<s;A++){let R=b[A][T],D=b[A+1][T],L=b[A+1][T+1],U=b[A][T+1];(e>0||A!==0)&&(h.push(R,D,U),M+=3),(t>0||A!==s-1)&&(h.push(D,L,U),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let E=g,M=new _e,v=new C,T=0,A=_===!0?e:t,R=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let L=0;L<=i;L++){let P=L/i*c+o,F=Math.cos(P),B=Math.sin(P);v.x=A*B,v.y=m*R,v.z=A*F,u.push(v.x,v.y,v.z),f.push(0,R,0),M.x=F*.5+.5,M.y=B*.5*R+.5,d.push(M.x,M.y),g++}for(let L=0;L<i;L++){let U=E+L,P=D+L;_===!0?h.push(P,P+1,U):h.push(P+1,P,U),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new _e:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],s=[],a=[],o=new C,c=new Be;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Xe(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};Sd=new C,Td=new C,Hl=new Ch,zl=new Ch,Gl=new Ch,xa=class extends Ho{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(Td.subVectors(i[0],i[1]).add(i[0]),l=Td);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Sd.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Hl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,b,m),zl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,b,m),Gl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),zl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Gl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Hl.calc(c),zl.calc(c),Gl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},xs=class r extends at{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xe(i,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,f=new _e,d=new C,g=new C,b=new C,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(g)}for(let x=0;x<=t;x++){let y=n+x*h*i,_=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),f.x=x/t,f.y=M/(e.length-1),o.push(f.x,f.y);let v=c[3*M+0]*_,T=c[3*M+1],A=c[3*M+0]*E;l.push(v,T,A)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,E=_,M=_+e.length,v=_+e.length+1,T=_+1;s.push(E,M,T),s.push(v,T,M)}this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},rn=class r extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let y=0;y<l;y++){let _=y*u-s;g.push(_,-x,0),b.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let y=x+l*p,_=x+l*(p+1),E=x+1+l*(p+1),M=x+1+l*p;d.push(y,_,M),d.push(_,E,M)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Qn=class r extends at{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,f=new C,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=a+y*o,E=e*Math.cos(_),M=Math.sqrt(e*e-E*E),v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let A=T/t,R=i+A*s;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(A+v,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=h[p][x+1],_=h[p][x],E=h[p+1][x],M=h[p+1][x+1];(p!==0||a>0)&&d.push(y,_,M),(p!==n-1||c<Math.PI)&&d.push(_,E,M)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},gr=class r extends at{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],f=new C,d=new C,g=new C;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let p=0;p<=i;p++){let x=p/i*s;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/i),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=i;m++){let p=(i+1)*b+m-1,x=(i+1)*(b-1)+m-1,y=(i+1)*(b-1)+m,_=(i+1)*b+m;c.push(p,x,_),c.push(x,y,_)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Rr={clone:Is,merge:$t},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zo=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vt=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},va=class extends Jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ei=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends ei{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cs,endingEnd:cs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ls:s=e,o=2*t-n;break;case sa:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ls:a=e,c=2*n-t;break;case sa:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let E=0;E!==o;++E)s[E]=p*a[h+E]+x*a[l+E]+y*a[c+E]+_*a[u+E];return s}},_a=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},qo=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends ei{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(i-t),b=1-g;for(let m=0;m!==o;++m)s[m]=a[l+m]*b+a[c+m]*g;return s}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[l+g],m=a[c+g],p=d*f+g*2,x=u[p],y=u[p+1],_=e*f+g*2,E=h[_],M=h[_+1],v=Um(n,t,x,E,i);s[g]=_f(v,b,y,M,m)}return s}};un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ta(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case us:t=this.InterpolantFactoryMethodDiscrete;break;case ds:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break;case Xl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return ds;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ta(this.settings)&&(Rd(this.settings.inTangents,e),Rd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ta(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Wp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ta(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ds;Ai=class extends un{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=us;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;ya=class extends un{constructor(e,t,n,i){super(e,t,n,i)}};ya.prototype.ValueTypeName="color";Ri=class extends un{constructor(e,t,n,i){super(e,t,n,i)}};Ri.prototype.ValueTypeName="number";jo=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)ke.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ln=class extends un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};Ln.prototype.ValueTypeName="quaternion";Ln.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class extends un{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=us;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;Xn=class extends un{constructor(e,t,n,i){super(e,t,n,i)}};Xn.prototype.ValueTypeName="vector";ti=class{constructor(e="",t=-1,n=[],i=Vc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(km(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(un.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=Lm(c);c=Ad(c,1,h),l=Ad(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Ri(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Zn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Pd(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Pd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};Ko=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new Ko,ni=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ni.DEFAULT_MATERIAL_NAME="__DEFAULT";bi={},Kl=class extends Error{constructor(e,t){super(e),this.response=t}},br=class extends ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Zn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:i});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=bi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{b+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let M=0,v=h.length;M<v;M++){let T=h[M];T.onProgress&&T.onProgress(E)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Kl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Zn.add(`file:${e}`,l);let h=bi[e];delete bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=bi[e];if(h===void 0)throw this.manager.itemError(e),l;delete bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},er=new WeakMap,Yo=class extends ni{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Zn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=er.get(a);u===void 0&&(u=[],er.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=or("img");function c(){h(),t&&t(this);let u=er.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}er.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Zn.remove(`image:${e}`);let f=er.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}er.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Pi=class extends ni{constructor(e){super(e)}load(e,t,n,i){let s=new Lt,a=new Yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},vs=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_s=class extends vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vl=new Be,Id=new C,Dd=new C,xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},So=new C,To=new ke,Jn=new C,Ma=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(So,To,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,To,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(So,To,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,To,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new C,Ld=new _e,Fd=new _e,At=class extends Ma{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Ld,Fd),t.subVectors(Fd,Ld)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yl=class extends xr{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ys=class extends vs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Yl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jl=class extends xr{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0}},Ii=class extends vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends Ma{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zl=class extends xr{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fn=class extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ea=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Wl=new WeakMap,Sa=class extends ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Zn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{Wl.has(a)===!0?(i&&i(Wl.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Wl.set(c,l),Zn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Zn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},tr=-90,nr=1,vr=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(tr,nr,e,t);i.layers=this.layers,this.add(i);let s=new At(tr,nr,e,t);s.layers=this.layers,this.add(s);let a=new At(tr,nr,e,t);a.layers=this.layers,this.add(a);let o=new At(tr,nr,e,t);o.layers=this.layers,this.add(o);let c=new At(tr,nr,e,t);c.layers=this.layers,this.add(c);let l=new At(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jo=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){ke.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;ke.multiplyQuaternionsFlat(e,a,e,t,e,n),ke.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Ih="\\[\\]\\.:\\/",Bm=new RegExp("["+Ih+"]","g"),Dh="[^"+Ih+"]",Hm="[^"+Ih.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Gm=/(WCOD+)?/.source.replace("WCOD",Hm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),qm=new RegExp("^"+zm+Gm+Vm+Wm+"$"),Xm=["material","materials","bones","map"],$l=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){let t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=$l;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];$o=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),c={endingStart:cs,endingEnd:cs};for(let l=0;l!==a;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=La,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case rf:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Vc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===sf;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===Gc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ls,i.endingEnd=ls):(e?i.endingStart=this.zeroSlopeAtStart?ls:cs:i.endingStart=sa,t?i.endingEnd=this.zeroSlopeAtEnd?ls:cs:i.endingEnd=sa)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},jm=new Float32Array(1),Ta=class extends qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;g=new Zo(pt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _a(new Float32Array(2),new Float32Array(2),1,jm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?ti.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Vc),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new $o(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?ti.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Nd=new Be,Es=class{constructor(e,t,n=0,i=1/0){this.ray=new Wi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(e,t=!0,n=[]){return Ql(e,this,n,t),n.sort(Ud),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ql(e[i],this,n,t);return n.sort(Ud),n}};eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Vf(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Zm(r){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let b=u[d];r.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}function Db(r,e,t,n,i,s){let a=new se(0),o=i===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let _=x.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(x){let y=!1,_=d(x);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(x,y){let _=d(y);_&&_.isCubeTexture?(l===void 0&&(l=new we(new Zt(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Is(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wf),l.material.toneMapped=Ye.getTransfer(_.colorSpace)!==ct,(h!==_||u!==_.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new we(new rn(2,2),new hn({name:"BackgroundMaterial",uniforms:Is(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(qc,Ph(r)),t.buffers.color.setClear(qc.r,qc.g,qc.b,y,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:b,dispose:p}}function Lb(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,a=!1;function o(D,L,U,P,F){let B=!1,z=u(D,P,U,L);s!==z&&(s=z,l(s.object)),B=d(D,P,U,F),B&&g(D,P,U,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(D,L,U,P),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return r.createVertexArray()}function l(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,L,U,P){let F=P.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let z=D.isInstancedMesh===!0?D.id:0,Z=B[z];Z===void 0&&(Z={},B[z]=Z);let G=Z[U.id];G===void 0&&(G={},Z[U.id]=G);let Y=G[F];return Y===void 0&&(Y=f(c()),G[F]=Y),Y}function f(D){let L=[],U=[],P=[];for(let F=0;F<t;F++)L[F]=0,U[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,L,U,P){let F=s.attributes,B=L.attributes,z=0,Z=U.getAttributes();for(let G in Z)if(Z[G].location>=0){let te=F[G],Ee=B[G];if(Ee===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Ee=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Ee=D.instanceColor)),te===void 0||te.attribute!==Ee||Ee&&te.data!==Ee.data)return!0;z++}return s.attributesNum!==z||s.index!==P}function g(D,L,U,P){let F={},B=L.attributes,z=0,Z=U.getAttributes();for(let G in Z)if(Z[G].location>=0){let te=B[G];te===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let Ee={};Ee.attribute=te,te&&te.data&&(Ee.data=te.data),F[G]=Ee,z++}s.attributes=F,s.attributesNum=z,s.index=P}function b(){let D=s.newAttributes;for(let L=0,U=D.length;L<U;L++)D[L]=0}function m(D){p(D,0)}function p(D,L){let U=s.newAttributes,P=s.enabledAttributes,F=s.attributeDivisors;U[D]=1,P[D]===0&&(r.enableVertexAttribArray(D),P[D]=1),F[D]!==L&&(r.vertexAttribDivisor(D,L),F[D]=L)}function x(){let D=s.newAttributes,L=s.enabledAttributes;for(let U=0,P=L.length;U<P;U++)L[U]!==D[U]&&(r.disableVertexAttribArray(U),L[U]=0)}function y(D,L,U,P,F,B,z){z===!0?r.vertexAttribIPointer(D,L,U,F,B):r.vertexAttribPointer(D,L,U,P,F,B)}function _(D,L,U,P){b();let F=P.attributes,B=U.getAttributes(),z=L.defaultAttributeValues;for(let Z in B){let G=B[Z];if(G.location>=0){let Y=F[Z];if(Y===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let te=Y.normalized,Ee=Y.itemSize,Le=e.get(Y);if(Le===void 0)continue;let j=Le.buffer,fe=Le.type,xe=Le.bytesPerElement,Ie=fe===r.INT||fe===r.UNSIGNED_INT||Y.gpuType===rc;if(Y.isInterleavedBufferAttribute){let ce=Y.data,Ne=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,re=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)p(G.location+k,ce.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let k=0;k<G.locationSize;k++)m(G.location+k);r.bindBuffer(r.ARRAY_BUFFER,j);for(let k=0;k<G.locationSize;k++)y(G.location+k,Ee/G.locationSize,fe,te,Ne*xe,(re+Ee/G.locationSize*k)*xe,Ie)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce,Y.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);r.bindBuffer(r.ARRAY_BUFFER,j);for(let ce=0;ce<G.locationSize;ce++)y(G.location+ce,Ee/G.locationSize,fe,te,Ee*xe,Ee/G.locationSize*ce*xe,Ie)}}else if(z!==void 0){let te=z[Z];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(G.location,te);break;case 3:r.vertexAttrib3fv(G.location,te);break;case 4:r.vertexAttrib4fv(G.location,te);break;default:r.vertexAttrib1fv(G.location,te)}}}}x()}function E(){A();for(let D in n){let L=n[D];for(let U in L){let P=L[U];for(let F in P){let B=P[F];for(let z in B)h(B[z].object),delete B[z];delete P[F]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let U in L){let P=L[U];for(let F in P){let B=P[F];for(let z in B)h(B[z].object),delete B[z];delete P[F]}}delete n[D.id]}function v(D){for(let L in n){let U=n[L];for(let P in U){let F=U[P];if(F[D.id]===void 0)continue;let B=F[D.id];for(let z in B)h(B[z].object),delete B[z];delete F[D.id]}}}function T(D){for(let L in n){let U=n[L],P=D.isInstancedMesh===!0?D.id:0,F=U[P];if(F!==void 0){for(let B in F){let z=F[B];for(let Z in z)h(z[Z].object),delete z[Z];delete F[B]}delete U[P],Object.keys(U).length===0&&delete n[L]}}}function A(){R(),a=!0,s!==i&&(s=i,l(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function Fb(r,e,t){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Nb(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==fn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==dn&&v!==vn&&!T&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Pe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:E,samples:M}}function Ub(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Wn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let x=s?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let E=0;E!==y;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==b;++y,_+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Ef(r,e,t){return new ka(r,{minFilter:Nn,generateMipmaps:e,type:_n,colorSpace:nn,depthBuffer:t})}function Ba(r,e,t){return new hn({name:r,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Ft,blending:Ss,depthTest:!1,depthWrite:!1})}function Gb(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vb(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wb(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sf(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tf(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qb(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===nc||d===ic)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new ka(g.height);return b.fromEquirectangularTexture(r,f),e.set(f,b),f.addEventListener("dispose",l),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===nc||d===ic,b=d===Rs||d===Sr;if(g||b){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Pr(r)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Pr(r)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===nc?f.mapping=Rs:d===ic&&(f.mapping=Sr),f}function c(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Xb(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&hs("WebGLRenderer: "+n+" extension not supported."),i}}}function jb(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let b=s.get(g);b&&(e.remove(b),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],r.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,y=m.count>=65535?ua:ha,_=new y(Math.ceil(x/3)*6,1),E=_.array;if(b!==null){let v=b.array;p=b.version;for(let T=0,A=0;T<x;T+=3){let R=v[T+0],D=v[T+1],L=v[T+2];E[A++]=R,E[A++]=D,E[A++]=D,E[A++]=L,E[A++]=L,E[A++]=R}}else{p=m.version;for(let v=0,T=0;v<x;v+=3){let A=v+0,R=v+1,D=v+2;E[T++]=A,E[T++]=R,E[T++]=R,E[T++]=D,E[T++]=D,E[T++]=A}}_.version=p;let M=s.get(g);M&&e.remove(M),s.set(g,_)}function f(g){let b=s.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return s.get(g)}function d(){for(let g in i){let b=i[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Kb(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,f){r.drawElements(n,f,s,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Yb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jb(r,e,t){let n=new WeakMap,i=new Ze;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*u),v=new oa(M,_,E,u);v.type=vn,v.needsUpdate=!0;let T=y*4;for(let R=0;R<u;R++){let D=m[R],L=p[R],U=x[R],P=_*E*4*R;for(let F=0;F<D.count;F++){let B=F*T;d===!0&&(i.fromBufferAttribute(D,F),M[P+B+0]=i.x,M[P+B+1]=i.y,M[P+B+2]=i.z,M[P+B+3]=0),g===!0&&(i.fromBufferAttribute(L,F),M[P+B+4]=i.x,M[P+B+5]=i.y,M[P+B+6]=i.z,M[P+B+7]=0),b===!0&&(i.fromBufferAttribute(U,F),M[P+B+8]=i.x,M[P+B+9]=i.y,M[P+B+10]=i.z,M[P+B+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new _e(_,E)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Zb(r,e,t,n,i){let s=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Qb(r,e,t,n,i,s){let a=new gn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new at;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,u),d=new Ms(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,x=null,y=[],_=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),c!==null&&c.setSize(E,M);for(let v=0;v<y.length;v++){let T=y[v];T.setSize&&T.setSize(E,M)}},this.setEffects=function(E){y=E,_=y.length>0&&y[0].isRenderPass===!0;let M=a.width,v=a.height;y.length>0&&o===null&&(o=new gn(M,v,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new gn(M,v,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&y.some(A=>A.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new wi(M,v),s===!0&&(l.format=Li,l.type=Ps)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let A=0;A<y.length;A++){let R=y[A];R.setSize&&R.setSize(M,v),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,M){if(m||E.toneMapping===ii&&y.length===0)return!1;if(x=M,M!==null){let v=M.width,T=M.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return _===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=ii,!0},this.hasRenderPass=function(){return _},this.end=function(E,M){E.toneMapping=p,m=!0;let v=a,T=o;for(let A=0;A<y.length;A++){let R=y[A];R.enabled!==!1&&(R.render(E,T,v,M),R.needsSwap!==!1&&(v=T,T=T===o?c:o))}if(g!==E.outputColorSpace||b!==E.toneMapping){g=E.outputColorSpace,b=E.toneMapping,u.defines={},Ye.getTransfer(g)===ct&&(u.defines.SRGB_TRANSFER="");let A=$b[b];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Dr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=wf[i];if(s===void 0&&(s=new Float32Array(i),wf[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Nt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ut(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function jc(r,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function ex(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function tx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;r.uniform2fv(this.addr,e),Ut(t,e)}}function nx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;r.uniform3fv(this.addr,e),Ut(t,e)}}function ix(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;r.uniform4fv(this.addr,e),Ut(t,e)}}function sx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Pf.set(n),r.uniformMatrix2fv(this.addr,!1,Pf),Ut(t,n)}}function rx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Cf.set(n),r.uniformMatrix3fv(this.addr,!1,Cf),Ut(t,n)}}function ax(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Rf.set(n),r.uniformMatrix4fv(this.addr,!1,Rf),Ut(t,n)}}function ox(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function cx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;r.uniform2iv(this.addr,e),Ut(t,e)}}function lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;r.uniform3iv(this.addr,e),Ut(t,e)}}function hx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;r.uniform4iv(this.addr,e),Ut(t,e)}}function ux(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function dx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;r.uniform2uiv(this.addr,e),Ut(t,e)}}function fx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;r.uniform3uiv(this.addr,e),Ut(t,e)}}function px(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;r.uniform4uiv(this.addr,e),Ut(t,e)}}function Kc(r){return r.version===0&&(r.compareFunction=Mh,r.needsUpdate=!0),r}function mx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Kc(Kf):s=jf,t.setTexture2D(e||s,i)}function gx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Zf,i)}function bx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Kc(Yf):s=$f,t.setTextureCube(e||s,i)}function xx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jf,i)}function vx(r){switch(r){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return xx}}function _x(r,e){r.uniform1fv(this.addr,e)}function yx(r,e){let t=Dr(e,this.size,2);r.uniform2fv(this.addr,t)}function Mx(r,e){let t=Dr(e,this.size,3);r.uniform3fv(this.addr,t)}function Ex(r,e){let t=Dr(e,this.size,4);r.uniform4fv(this.addr,t)}function Sx(r,e){let t=Dr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Tx(r,e){let t=Dr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function wx(r,e){let t=Dr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ax(r,e){r.uniform1iv(this.addr,e)}function Rx(r,e){r.uniform2iv(this.addr,e)}function Cx(r,e){r.uniform3iv(this.addr,e)}function Px(r,e){r.uniform4iv(this.addr,e)}function Ix(r,e){r.uniform1uiv(this.addr,e)}function Dx(r,e){r.uniform2uiv(this.addr,e)}function Lx(r,e){r.uniform3uiv(this.addr,e)}function Fx(r,e){r.uniform4uiv(this.addr,e)}function Nx(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);Nt(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Kc(Kf):a=jf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function Ux(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);Nt(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Zf,s[a])}function Ox(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);Nt(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Kc(Yf):a=$f;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function kx(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);Nt(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jf,s[a])}function Bx(r){switch(r){case 5126:return _x;case 35664:return yx;case 35665:return Mx;case 35666:return Ex;case 35674:return Sx;case 35675:return Tx;case 35676:return wx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Dx;case 36295:return Lx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return kx}}function If(r,e){r.seq.push(e),r.map[e.id]=e}function Hx(r,e,t){let n=r.name,i=n.length;for(Nh.lastIndex=0;;){let s=Nh.exec(n),a=Nh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){If(t,l===void 0?new Oh(o,r,e):new kh(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Bh(o),If(t,u)),t=u}}}function Df(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}function Vx(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Wx(r){Ye._getMatrix(Lf,Ye.workingColorSpace,r);let e=`mat3( ${Lf.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(r)){case ra:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Ff(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Vx(r.getShaderSource(e),o)}else return s}function qx(r,e){let t=Wx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function jx(r,e){let t=Xx[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Kx(){Ye.getLuminanceCoefficients(Xc);let r=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Jx(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zx(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Oa(r){return r!==""}function Nf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Hh(r){return r.replace($x,Qx)}function Qx(r,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}function Of(r){return r.replace(ev,tv)}function tv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function kf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iv(r){return nv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function rv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ov(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":av[r.combine]||"ENVMAP_BLENDING_NONE"}function cv(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=iv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rv(t),u=ov(t),f=Yx(t),d=Jx(s),g=i.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(b=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ii?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Hh(a),a=Nf(a,t),a=Uf(a,t),o=Hh(o),o=Nf(o,t),o=Uf(o,t),a=Of(a),o=Of(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+b+a,y=p+m+o,_=Df(i,i.VERTEX_SHADER,x),E=Df(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function M(R){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",L=i.getShaderInfoLog(_)||"",U=i.getShaderInfoLog(E)||"",P=D.trim(),F=L.trim(),B=U.trim(),z=!0,Z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,_,E);else{let G=Ff(i,_,"vertex"),Y=Ff(i,E,"fragment");ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+G+`
`+Y)}else P!==""?Pe("WebGLProgram: Program Info Log:",P):(F===""||B==="")&&(Z=!1);Z&&(R.diagnostics={runnable:z,programLog:P,vertexShader:{log:F,prefix:b},fragmentShader:{log:B,prefix:m}})}i.deleteShader(_),i.deleteShader(E),v=new Cr(i,g),T=Zx(i,g)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(g,zx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}function hv(r){return r===ji||r===Ia||r===Da}function uv(r,e,t,n,i,s){let a=new ur,o=new zh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,T,A,R,D,L){let U=R.fog,P=D.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||F,B),Z=f[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Pe("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Y!==void 0?Y.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Le,j,fe,xe;if(Z){let ye=ai[Z];Le=ye.vertexShader,j=ye.fragmentShader}else{Le=v.vertexShader,j=v.fragmentShader;let ye=o.getVertexShaderStage(v),ht=o.getFragmentShaderStage(v);o.update(v,ye,ht),fe=ye.id,xe=ht.id}let Ie=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,k=!!v.map,ne=!!v.matcap,Se=!!z,Ue=Se&&z.isPMREMTexture===!0,ft=!!v.aoMap,lt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,gt=!!v.normalMap,Qt=!!v.displacementMap,wt=!!v.emissiveMap,Ot=!!v.metalnessMap,wn=!!v.roughnessMap,An=v.anisotropy>0,H=v.clearcoat>0,Rn=v.diffuseRoughness>0,_t=v.dispersion>0,yt=v.retroreflectivity>0,ve=v.iridescence>0,Dt=v.sheen>0,He=v.transmission>0,Ve=An&&!!v.anisotropyMap,I=H&&!!v.clearcoatMap,S=H&&!!v.clearcoatNormalMap,W=H&&!!v.clearcoatRoughnessMap,ie=Rn&&!!v.diffuseRoughnessMap,ee=ve&&!!v.iridescenceMap,le=ve&&!!v.iridescenceThicknessMap,me=Dt&&!!v.sheenColorMap,J=Dt&&!!v.sheenRoughnessMap,$=!!v.specularMap,ue=!!v.specularColorMap,N=!!v.specularIntensityMap,Q=He&&!!v.transmissionMap,K=He&&!!v.thicknessMap,de=!!v.gradientMap,oe=!!v.alphaMap,he=v.alphaTest>0,De=!!v.alphaHash,je=!!v.extensions,ae=ii;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ae=r.toneMapping);let Oe=Ue?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qe={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:j,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:Ie===null?r.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:k,matcap:ne,envMap:Se,envMapMode:Se&&z.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Oe.length-1:null,envMapSize:Ue?Oe[0].width:null,aoMap:ft,lightMap:lt,bumpMap:Wt,normalMap:gt,displacementMap:Qt,emissiveMap:wt,normalMapObjectSpace:gt&&v.normalMapType===of,normalMapTangentSpace:gt&&v.normalMapType===Na,packedNormalMap:gt&&v.normalMapType===Na&&hv(v.normalMap.format),metalnessMap:Ot,roughnessMap:wn,anisotropy:An,anisotropyMap:Ve,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Rn,diffuseRoughnessMap:ie,dispersion:_t,retroreflection:yt,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Dt,sheenColorMap:me,sheenRoughnessMap:J,specularMap:$,specularColorMap:ue,specularIntensityMap:N,transmission:He,transmissionMap:Q,thicknessMap:K,gradientMap:de,opaque:v.transparent===!1&&v.blending===Mr&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:De,combine:v.combine,mapUv:k&&d(v.map.channel),aoMapUv:ft&&d(v.aoMap.channel),lightMapUv:lt&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:gt&&d(v.normalMap.channel),displacementMapUv:Qt&&d(v.displacementMap.channel),emissiveMapUv:wt&&d(v.emissiveMap.channel),metalnessMapUv:Ot&&d(v.metalnessMap.channel),roughnessMapUv:wn&&d(v.roughnessMap.channel),anisotropyMapUv:Ve&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:$&&d(v.specularMap.channel),specularColorMapUv:ue&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:Q&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:oe&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(gt||An),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(k||oe),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&gt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:L.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:ae,decodeVideoTexture:k&&v.map.isVideoTexture===!0&&Ye.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:wt&&v.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xt,flipSided:v.side===Ft,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function b(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)T.push(A),T.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(m(T,v),p(T,v),T.push(r.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function p(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let T=f[v.type],A;if(T){let R=ai[T];A=Rr.clone(R.uniforms)}else A=v.uniforms;return A}function y(v,T){let A=h.get(T);return A!==void 0?++A.usedTimes:(A=new cv(r,T,v,i),l.push(A),h.set(T,A)),A}function _(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:M}}function dv(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function fv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Bf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Hf(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,m,p){let x=r[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},r[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=m,x.group=p),e++,x}function c(f,d,g,b,m,p,x){x.reversedDepth===!0&&(m=-m);let y=o(f,d,g,b,m,p);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function l(f,d,g,b,m,p){let x=o(f,d,g,b,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||fv),n.length>1&&n.sort(d||Bf),i.length>1&&i.sort(d||Bf)}function u(){for(let f=e,d=r.length;f<d;f++){let g=r[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:u,sort:h}}function pv(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Hf,r.set(n,[a])):i>=s.length?(a=new Hf,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function mv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new se};break;case"SpotLight":t={position:new C,direction:new C,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function gv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function xv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function vv(r){let e=new mv,t=gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,s=new Be,a=new Be;function o(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,y=0,_=0,E=0,M=0,v=0,T=0,A=0,R=0;l.sort(xv);for(let L=0,U=l.length;L<U;L++){let P=l[L],F=P.color,B=P.intensity,z=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ji?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);R++}else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=Z;let Ee=Y.getViewportCount();for(let Le=0;Le<Ee;Le++)n.sunShadowMatrix[b+Le]=Y.getMatrix(Le),n.sunShadowCascade[b+Le]=Y._cascadeData[Le];b+=Ee,g++}n.sun[d]=G,d++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;let Y=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Y.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=Z,v++}x++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(F).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=G,y++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Y=P.shadow,te=t.get(P);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=G,p++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[_]=G,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.sunLength=d,D.directionalLength=m,D.pointLength=p,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=R,n.version=bv++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),f++}else if(_.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(_.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function zf(r){let e=new vv(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function _v(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new zf(r),e.set(i,[o])):s>=a.length?(o=new zf(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Tv(r,e,t){let n=new Xi,i=new _e,s=new _e,a=new Ze,o=new Go,c=new Vo,l={},h=t.maxTextureSize,u={[xn]:Ft,[Ft]:xn,[xt]:xt},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:yv,fragmentShader:Mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let p=this.type;this.render=function(M,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_r&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let A=r.getRenderTarget(),R=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==this.type;U&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=M.length;P<F;P++){let B=M[P],z=B.shadow;if(z===void 0){Pe("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Z=z.getFrameExtents();i.multiply(Z),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,z.mapSize.y=s.y));let G=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===yr){if(B.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(i.x,i.y,{format:ji,type:_n,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new wi(i.x,i.y,vn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=yi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Rt,z.map.depthTexture.magFilter=Rt}else B.isPointLight?(z.map=new ka(i.x),z.map.depthTexture=new ga(i.x,jn)):(z.map=new gn(i.x,i.y),z.map.depthTexture=new wi(i.x,i.y,jn)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=yi,this.type===wa?(z.map.depthTexture.compareFunction=G?yh:_h,z.map.depthTexture.minFilter=Ct,z.map.depthTexture.magFilter=Ct):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Rt,z.map.depthTexture.magFilter=Rt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,T);let te=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let Ee=0;Ee<Y;Ee++){let Le=z.getCamera(Ee);if(B.isPointLight){let j=z.camera,fe=z.matrix,xe=B.distance||j.far;xe!==j.far&&(j.far=xe,j.updateProjectionMatrix()),Ua.setFromMatrixPosition(B.matrixWorld),j.position.copy(Ua),Uh.copy(j.position),Uh.add(Ev[Ee]),j.up.copy(Sv[Ee]),j.lookAt(Uh),j.updateMatrixWorld(),fe.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Gf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Gf,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,Ee),r.clear();else{Ee===0&&(r.setRenderTarget(z.map),r.clear());let j=z.getViewport(Ee);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),L.viewport(a)}n=z.getFrustum(Ee),_(v,T,Le,B,te,this.type)}z.isPointLightShadow!==!0&&this.type===yr&&x(z,T),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(A,R,D)};function x(M,v){let T=e.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(i.x,i.y,{format:ji,type:_n}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(v,null,T,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(v,null,T,d,b,null)}function y(M,v,T,A){let R=null,D=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=T.isPointLight===!0?c:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,U=v.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let F=P[U];F===void 0&&(F=R.clone(),P[U]=F,v.addEventListener("dispose",E)),R=F}if(R.visible=v.visible,R.wireframe=v.wireframe,A===yr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=r.properties.get(R);L.light=T}return R}function _(M,v,T,A,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===yr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let P=e.update(M),F=M.material;if(Array.isArray(F)){let B=P.groups;for(let z=0,Z=B.length;z<Z;z++){let G=B[z],Y=F[G.materialIndex];if(Y&&Y.visible){let te=y(M,Y,A,D);M.onBeforeShadow(r,M,v,T,P,te,G),r.renderBufferDirect(T,null,P,te,M,G),M.onAfterShadow(r,M,v,T,P,te,G)}}}else if(F.visible){let B=y(M,F,A,D);M.onBeforeShadow(r,M,v,T,P,B,null),r.renderBufferDirect(T,null,P,B,M,null),M.onAfterShadow(r,M,v,T,P,B,null)}}let U=M.children;for(let P=0,F=U.length;P<F;P++)_(U[P],v,T,A,R,D)}function E(M){M.target.removeEventListener("dispose",E);for(let T in l){let A=l[T],R=M.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function wv(r,e){function t(){let N=!1,Q=new Ze,K=null,de=new Ze(0,0,0,0);return{setMask:function(oe){K!==oe&&!N&&(r.colorMask(oe,oe,oe,oe),K=oe)},setLocked:function(oe){N=oe},setClear:function(oe,he,De,je,ae){ae===!0&&(oe*=je,he*=je,De*=je),Q.set(oe,he,De,je),de.equals(Q)===!1&&(r.clearColor(oe,he,De,je),de.copy(Q))},reset:function(){N=!1,K=null,de.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,K=null,de=null,oe=null;return{setReversed:function(he){if(Q!==he){let De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Q=he;let je=oe;oe=null,this.setClear(je)}},getReversed:function(){return Q},setTest:function(he){he?ce(r.DEPTH_TEST):Ne(r.DEPTH_TEST)},setMask:function(he){K!==he&&!N&&(r.depthMask(he),K=he)},setFunc:function(he){if(Q&&(he=bf[he]),de!==he){switch(he){case Ro:r.depthFunc(r.NEVER);break;case Co:r.depthFunc(r.ALWAYS);break;case Po:r.depthFunc(r.LESS);break;case sr:r.depthFunc(r.LEQUAL);break;case Io:r.depthFunc(r.EQUAL);break;case Do:r.depthFunc(r.GEQUAL);break;case Lo:r.depthFunc(r.GREATER);break;case Fo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=he}},setLocked:function(he){N=he},setClear:function(he){oe!==he&&(oe=he,Q&&(he=1-he),r.clearDepth(he))},reset:function(){N=!1,K=null,de=null,oe=null,Q=!1}}}function i(){let N=!1,Q=null,K=null,de=null,oe=null,he=null,De=null,je=null,ae=null;return{setTest:function(Oe){N||(Oe?ce(r.STENCIL_TEST):Ne(r.STENCIL_TEST))},setMask:function(Oe){Q!==Oe&&!N&&(r.stencilMask(Oe),Q=Oe)},setFunc:function(Oe,qe,ye){(K!==Oe||de!==qe||oe!==ye)&&(r.stencilFunc(Oe,qe,ye),K=Oe,de=qe,oe=ye)},setOp:function(Oe,qe,ye){(he!==Oe||De!==qe||je!==ye)&&(r.stencilOp(Oe,qe,ye),he=Oe,De=qe,je=ye)},setLocked:function(Oe){N=Oe},setClear:function(Oe){ae!==Oe&&(r.clearStencil(Oe),ae=Oe)},reset:function(){N=!1,Q=null,K=null,de=null,oe=null,he=null,De=null,je=null,ae=null}}}let s=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],b=null,m=!1,p=null,x=null,y=null,_=null,E=null,M=null,v=null,T=new se(0,0,0),A=0,R=!1,D=null,L=null,U=null,P=null,F=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=Z>=2);let Y=null,te={},Ee=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),j=new Ze().fromArray(Ee),fe=new Ze().fromArray(Le);function xe(N,Q,K,de){let oe=new Uint8Array(4),he=r.createTexture();r.bindTexture(N,he),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<K;De++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,oe):r.texImage2D(Q+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,oe);return he}let Ie={};Ie[r.TEXTURE_2D]=xe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ie[r.TEXTURE_CUBE_MAP]=xe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[r.TEXTURE_2D_ARRAY]=xe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ie[r.TEXTURE_3D]=xe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(r.DEPTH_TEST),a.setFunc(sr),Wt(!1),gt(th),ce(r.CULL_FACE),ft(Ss);function ce(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Ne(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function re(N,Q){return f[N]!==Q?(r.bindFramebuffer(N,Q),f[N]=Q,N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=Q),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=Q),!0):!1}function k(N,Q){let K=g,de=!1;if(N){K=d.get(Q),K===void 0&&(K=[],d.set(Q,K));let oe=N.textures;if(K.length!==oe.length||K[0]!==r.COLOR_ATTACHMENT0){for(let he=0,De=oe.length;he<De;he++)K[he]=r.COLOR_ATTACHMENT0+he;K.length=oe.length,de=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,de=!0);de&&r.drawBuffers(K)}function ne(N){return b!==N?(r.useProgram(N),b=N,!0):!1}let Se={[ws]:r.FUNC_ADD,[Bd]:r.FUNC_SUBTRACT,[Hd]:r.FUNC_REVERSE_SUBTRACT};Se[zd]=r.MIN,Se[Gd]=r.MAX;let Ue={[ec]:r.ZERO,[Er]:r.ONE,[Vd]:r.SRC_COLOR,[sh]:r.SRC_ALPHA,[Yd]:r.SRC_ALPHA_SATURATE,[jd]:r.DST_COLOR,[qd]:r.DST_ALPHA,[Wd]:r.ONE_MINUS_SRC_COLOR,[rh]:r.ONE_MINUS_SRC_ALPHA,[Kd]:r.ONE_MINUS_DST_COLOR,[Xd]:r.ONE_MINUS_DST_ALPHA,[Jd]:r.CONSTANT_COLOR,[Zd]:r.ONE_MINUS_CONSTANT_COLOR,[$d]:r.CONSTANT_ALPHA,[Qd]:r.ONE_MINUS_CONSTANT_ALPHA};function ft(N,Q,K,de,oe,he,De,je,ae,Oe){if(N===Ss){m===!0&&(Ne(r.BLEND),m=!1);return}if(m===!1&&(ce(r.BLEND),m=!0),N!==Qo){if(N!==p||Oe!==R){if((x!==ws||E!==ws)&&(r.blendEquation(r.FUNC_ADD),x=ws,E=ws),Oe)switch(N){case Mr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ts:r.blendFunc(r.ONE,r.ONE);break;case nh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ih:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Mr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ts:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",N);break}y=null,_=null,M=null,v=null,T.set(0,0,0),A=0,p=N,R=Oe}return}oe=oe||Q,he=he||K,De=De||de,(Q!==x||oe!==E)&&(r.blendEquationSeparate(Se[Q],Se[oe]),x=Q,E=oe),(K!==y||de!==_||he!==M||De!==v)&&(r.blendFuncSeparate(Ue[K],Ue[de],Ue[he],Ue[De]),y=K,_=de,M=he,v=De),(je.equals(T)===!1||ae!==A)&&(r.blendColor(je.r,je.g,je.b,ae),T.copy(je),A=ae),p=N,R=!1}function lt(N,Q){N.side===xt?Ne(r.CULL_FACE):ce(r.CULL_FACE);let K=N.side===Ft;Q&&(K=!K),Wt(K),N.blending===Mr&&N.transparent===!1?ft(Ss):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(N){D!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),D=N)}function gt(N){N!==Od?(ce(r.CULL_FACE),N!==L&&(N===th?r.cullFace(r.BACK):N===kd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ne(r.CULL_FACE),L=N}function Qt(N){N!==U&&(z&&r.lineWidth(N),U=N)}function wt(N,Q,K){N?(ce(r.POLYGON_OFFSET_FILL),(P!==Q||F!==K)&&(P=Q,F=K,a.getReversed()&&(Q=-Q,K=-K),r.polygonOffset(Q,K))):Ne(r.POLYGON_OFFSET_FILL)}function Ot(N){N?ce(r.SCISSOR_TEST):Ne(r.SCISSOR_TEST)}function wn(N){N===void 0&&(N=r.TEXTURE0+B-1),Y!==N&&(r.activeTexture(N),Y=N)}function An(N,Q,K){K===void 0&&(Y===null?K=r.TEXTURE0+B-1:K=Y);let de=te[K];de===void 0&&(de={type:void 0,texture:void 0},te[K]=de),(de.type!==N||de.texture!==Q)&&(Y!==K&&(r.activeTexture(K),Y=K),r.bindTexture(N,Q||Ie[N]),de.type=N,de.texture=Q)}function H(){let N=te[Y];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Rn(){try{r.compressedTexImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function _t(){try{r.compressedTexImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function yt(){try{r.texSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function ve(){try{r.texSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Dt(){try{r.compressedTexSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function He(){try{r.compressedTexSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Ve(){try{r.texStorage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function I(){try{r.texStorage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function S(){try{r.texImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function W(){try{r.texImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function ie(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function ee(N,Q){u[N]!==Q&&(r.pixelStorei(N,Q),u[N]=Q)}function le(N){j.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function me(N){fe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function J(N,Q){let K=l.get(Q);K===void 0&&(K=new WeakMap,l.set(Q,K));let de=K.get(N);de===void 0&&(de=r.getUniformBlockIndex(Q,N.name),r.uniformBlockBinding(Q,de,de),K.set(N,de))}function $(N,Q,K){let oe=l.get(Q).get(N);c[oe]!==K&&(r.bindBufferBase(r.UNIFORM_BUFFER,oe,K),c[oe]=K)}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,te={},f={},c={},d=new WeakMap,g=[],b=null,m=!1,p=null,x=null,y=null,_=null,E=null,M=null,v=null,T=new se(0,0,0),A=0,R=!1,D=null,L=null,U=null,P=null,F=null,j.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Ne,bindFramebuffer:re,drawBuffers:k,useProgram:ne,setBlending:ft,setMaterial:lt,setFlipSided:Wt,setCullFace:gt,setLineWidth:Qt,setPolygonOffset:wt,setScissorTest:Ot,activeTexture:wn,bindTexture:An,unbindTexture:H,compressedTexImage2D:Rn,compressedTexImage3D:_t,texImage2D:S,texImage3D:W,pixelStorei:ee,getParameter:ie,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Ve,texStorage3D:I,texSubImage2D:yt,texSubImage3D:ve,compressedTexSubImage2D:Dt,compressedTexSubImage3D:He,scissor:le,viewport:me,reset:ue}}function Av(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,S){return m?new OffscreenCanvas(I,S):or("canvas")}function x(I,S,W){let ie=1,ee=Ve(I);if((ee.width>W||ee.height>W)&&(ie=W/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(ie*ee.width),me=Math.floor(ie*ee.height);f===void 0&&(f=p(le,me));let J=S?p(le,me):f;return J.width=le,J.height=me,J.getContext("2d").drawImage(I,0,0,le,me),Pe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+me+")."),J}else return"data"in I&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function y(I){return I.generateMipmaps}function _(I){r.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(I,S,W,ie,ee,le=!1){if(I!==null){if(r[I]!==void 0)return r[I];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===r.RED&&(W===r.FLOAT&&(J=r.R32F),W===r.HALF_FLOAT&&(J=r.R16F),W===r.UNSIGNED_BYTE&&(J=r.R8),W===r.UNSIGNED_SHORT&&me&&(J=me.R16_EXT),W===r.SHORT&&me&&(J=me.R16_SNORM_EXT)),S===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(J=r.R8UI),W===r.UNSIGNED_SHORT&&(J=r.R16UI),W===r.UNSIGNED_INT&&(J=r.R32UI),W===r.BYTE&&(J=r.R8I),W===r.SHORT&&(J=r.R16I),W===r.INT&&(J=r.R32I)),S===r.RG&&(W===r.FLOAT&&(J=r.RG32F),W===r.HALF_FLOAT&&(J=r.RG16F),W===r.UNSIGNED_BYTE&&(J=r.RG8),W===r.UNSIGNED_SHORT&&me&&(J=me.RG16_EXT),W===r.SHORT&&me&&(J=me.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(J=r.RG8UI),W===r.UNSIGNED_SHORT&&(J=r.RG16UI),W===r.UNSIGNED_INT&&(J=r.RG32UI),W===r.BYTE&&(J=r.RG8I),W===r.SHORT&&(J=r.RG16I),W===r.INT&&(J=r.RG32I)),S===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(J=r.RGB8UI),W===r.UNSIGNED_SHORT&&(J=r.RGB16UI),W===r.UNSIGNED_INT&&(J=r.RGB32UI),W===r.BYTE&&(J=r.RGB8I),W===r.SHORT&&(J=r.RGB16I),W===r.INT&&(J=r.RGB32I)),S===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),W===r.UNSIGNED_INT&&(J=r.RGBA32UI),W===r.BYTE&&(J=r.RGBA8I),W===r.SHORT&&(J=r.RGBA16I),W===r.INT&&(J=r.RGBA32I)),S===r.RGB&&(W===r.UNSIGNED_SHORT&&me&&(J=me.RGB16_EXT),W===r.SHORT&&me&&(J=me.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),S===r.RGBA){let $=le?ra:Ye.getTransfer(ee);W===r.FLOAT&&(J=r.RGBA32F),W===r.HALF_FLOAT&&(J=r.RGBA16F),W===r.UNSIGNED_BYTE&&(J=$===ct?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&me&&(J=me.RGBA16_EXT),W===r.SHORT&&me&&(J=me.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(I,S){let W;return I?S===null||S===jn||S===Ps?W=r.DEPTH24_STENCIL8:S===vn?W=r.DEPTH32F_STENCIL8:S===wr&&(W=r.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Ps?W=r.DEPTH_COMPONENT24:S===vn?W=r.DEPTH_COMPONENT32F:S===wr&&(W=r.DEPTH_COMPONENT16),W}function T(I,S){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rt&&I.minFilter!==Ct?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function A(I){let S=new WeakRef(I);n.get(I).__ref=S,g.add(S),b.register(I,S,S)}function R(I){let S=n.get(I).__ref;S!==void 0&&(g.delete(S),b.unregister(S))}function D(I){U(I.target)}function L(I){P(I.target)}function U(I){I.removeEventListener("dispose",D),R(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",L),R(I),Z(I)}function F(){for(let I of g){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):U(S))}g.clear(),u.clear()}function B(I){let S=n.get(I);if(S.__webglInit===void 0)return;let W=I.source,ie=d.get(W);if(ie){let ee=ie[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(I),Object.keys(ie).length===0&&d.delete(W)}n.remove(I)}function z(I){let S=n.get(I);r.deleteTexture(S.__webglTexture);let W=I.source,ie=d.get(W);delete ie[S.__cacheKey],a.memory.textures--}function Z(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&U(W),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let le=0;le<S.__webglFramebuffer[ee].length;le++)r.deleteFramebuffer(S.__webglFramebuffer[ee][le]);else r.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)r.deleteFramebuffer(S.__webglFramebuffer[ee]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=I.textures;for(let ee=0,le=ie.length;ee<le;ee++){let me=n.get(ie[ee]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ie[ee])}n.remove(I)}let G=0;function Y(){G=0}function te(){return G}function Ee(I){G=I}function Le(){let I=G;return I>=i.maxTextures&&Pe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,I}function j(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function fe(I,S){let W=n.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ie=I.image;if(ie===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,I,S);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+S)}function xe(I,S){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){lt(W,I,S);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+S)}function Ie(I,S){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){lt(W,I,S);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+S)}function ce(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Wt(W,I,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+S)}let Ne={[zt]:r.REPEAT,[cn]:r.CLAMP_TO_EDGE,[rr]:r.MIRRORED_REPEAT},re={[Rt]:r.NEAREST,[sc]:r.NEAREST_MIPMAP_NEAREST,[Cs]:r.NEAREST_MIPMAP_LINEAR,[Ct]:r.LINEAR,[Tr]:r.LINEAR_MIPMAP_NEAREST,[Nn]:r.LINEAR_MIPMAP_LINEAR},k={[lf]:r.NEVER,[Mh]:r.ALWAYS,[hf]:r.LESS,[_h]:r.LEQUAL,[uf]:r.EQUAL,[yh]:r.GEQUAL,[df]:r.GREATER,[ff]:r.NOTEQUAL};function ne(I,S){if(S.type===vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ct||S.magFilter===Tr||S.magFilter===Cs||S.magFilter===Nn||S.minFilter===Ct||S.minFilter===Tr||S.minFilter===Cs||S.minFilter===Nn)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Ne[S.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Ne[S.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Ne[S.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,re[S.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,k[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rt||S.minFilter!==Cs&&S.minFilter!==Nn||S.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Se(I,S){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",D),A(S));let ie=S.source,ee=d.get(ie);ee===void 0&&(ee={},d.set(ie,ee));let le=j(S);if(le!==I.__cacheKey){ee[le]===void 0&&(ee[le]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[le].usedTimes++;let me=ee[I.__cacheKey];me!==void 0&&(ee[I.__cacheKey].usedTimes--,me.usedTimes===0&&z(S)),I.__cacheKey=le,I.__webglTexture=ee[le].texture}return W}function Ue(I,S,W){return Math.floor(Math.floor(I/W)/S)}function ft(I,S,W,ie){let le=I.updateRanges;if(le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,W,ie,S.data);else{le.sort((N,Q)=>N.start-Q.start);let me=0;for(let N=1;N<le.length;N++){let Q=le[me],K=le[N],de=Q.start+Q.count,oe=Ue(K.start,S.width,4),he=Ue(Q.start,S.width,4);K.start<=de+1&&oe===he&&Ue(K.start+K.count-1,S.width,4)===oe?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++me,le[me]=K)}le.length=me+1;let J=t.getParameter(r.UNPACK_ROW_LENGTH),$=t.getParameter(r.UNPACK_SKIP_PIXELS),ue=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let N=0,Q=le.length;N<Q;N++){let K=le[N],de=Math.floor(K.start/4),oe=Math.ceil(K.count/4),he=de%S.width,De=Math.floor(de/S.width),je=oe,ae=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,he),t.pixelStorei(r.UNPACK_SKIP_ROWS,De),t.texSubImage2D(r.TEXTURE_2D,0,he,De,je,ae,W,ie,S.data)}I.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,$),t.pixelStorei(r.UNPACK_SKIP_ROWS,ue)}}function lt(I,S,W){let ie=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=r.TEXTURE_3D);let ee=Se(I,S),le=S.source;t.bindTexture(ie,I.__webglTexture,r.TEXTURE0+W);let me=n.get(le);if(le.version!==me.__version||ee===!0){if(t.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=Ye.getPrimaries(Ye.workingColorSpace),Oe=S.colorSpace===yn?null:Ye.getPrimaries(S.colorSpace),qe=S.colorSpace===yn||ae===Oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let $=x(S.image,!1,i.maxTextureSize);$=He(S,$);let ue=s.convert(S.format,S.colorSpace),N=s.convert(S.type),Q=M(S.internalFormat,ue,N,S.normalized,S.colorSpace,S.isVideoTexture);ne(ie,S);let K,de=S.mipmaps,oe=S.isVideoTexture!==!0,he=me.__version===void 0||ee===!0,De=le.dataReady,je=T(S,$);if(S.isDepthTexture)Q=v(S.format===Li,S.type),he&&(oe?t.texStorage2D(r.TEXTURE_2D,1,Q,$.width,$.height):t.texImage2D(r.TEXTURE_2D,0,Q,$.width,$.height,0,ue,N,null));else if(S.isDataTexture)if(de.length>0){oe&&he&&t.texStorage2D(r.TEXTURE_2D,je,Q,de[0].width,de[0].height);for(let ae=0,Oe=de.length;ae<Oe;ae++)K=de[ae],oe?De&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,K.width,K.height,ue,N,K.data):t.texImage2D(r.TEXTURE_2D,ae,Q,K.width,K.height,0,ue,N,K.data);S.generateMipmaps=!1}else oe?(he&&t.texStorage2D(r.TEXTURE_2D,je,Q,$.width,$.height),De&&ft(S,$,ue,N)):t.texImage2D(r.TEXTURE_2D,0,Q,$.width,$.height,0,ue,N,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,Q,de[0].width,de[0].height,$.depth);for(let ae=0,Oe=de.length;ae<Oe;ae++)if(K=de[ae],S.format!==fn)if(ue!==null)if(oe){if(De)if(S.layerUpdates.size>0){let qe=Lh(K.width,K.height,S.format,S.type);for(let ye of S.layerUpdates){let ht=K.data.subarray(ye*qe/K.data.BYTES_PER_ELEMENT,(ye+1)*qe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,ye,K.width,K.height,1,ue,ht)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,$.depth,ue,K.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,Q,K.width,K.height,$.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?De&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,$.depth,ue,N,K.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,Q,K.width,K.height,$.depth,0,ue,N,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(r.TEXTURE_2D,je,Q,de[0].width,de[0].height);for(let ae=0,Oe=de.length;ae<Oe;ae++)K=de[ae],S.format!==fn?ue!==null?oe?De&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,K.width,K.height,ue,K.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,Q,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?De&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,K.width,K.height,ue,N,K.data):t.texImage2D(r.TEXTURE_2D,ae,Q,K.width,K.height,0,ue,N,K.data)}else if(S.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,Q,$.width,$.height,$.depth),De)if(S.layerUpdates.size>0){let ae=Lh($.width,$.height,S.format,S.type);for(let Oe of S.layerUpdates){let qe=$.data.subarray(Oe*ae/$.data.BYTES_PER_ELEMENT,(Oe+1)*ae/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Oe,$.width,$.height,1,ue,N,qe)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,N,$.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Q,$.width,$.height,$.depth,0,ue,N,$.data);else if(S.isData3DTexture)oe?(he&&t.texStorage3D(r.TEXTURE_3D,je,Q,$.width,$.height,$.depth),De&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,N,$.data)):t.texImage3D(r.TEXTURE_3D,0,Q,$.width,$.height,$.depth,0,ue,N,$.data);else if(S.isFramebufferTexture){if(he)if(oe)t.texStorage2D(r.TEXTURE_2D,je,Q,$.width,$.height);else{let ae=$.width,Oe=$.height;for(let qe=0;qe<je;qe++)t.texImage2D(r.TEXTURE_2D,qe,Q,ae,Oe,0,ue,N,null),ae>>=1,Oe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in r){let ae=r.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),$.parentNode!==ae){ae.appendChild($),u.add(S),ae.onpaint=Oe=>{let qe=Oe.changedElements;for(let ye of u)qe.includes(ye.image)&&(ye.needsUpdate=!0)},ae.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,$);else{let qe=r.RGBA,ye=r.RGBA,ht=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,qe,ye,ht,$)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(de.length>0){if(oe&&he){let ae=Ve(de[0]);t.texStorage2D(r.TEXTURE_2D,je,Q,ae.width,ae.height)}for(let ae=0,Oe=de.length;ae<Oe;ae++)K=de[ae],oe?De&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,ue,N,K):t.texImage2D(r.TEXTURE_2D,ae,Q,ue,N,K);S.generateMipmaps=!1}else if(oe){if(he){let ae=Ve($);t.texStorage2D(r.TEXTURE_2D,je,Q,ae.width,ae.height)}De&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ue,N,$)}else t.texImage2D(r.TEXTURE_2D,0,Q,ue,N,$);y(S)&&S.mipmapsAutoUpdate===!0&&_(ie),me.__version=le.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Wt(I,S,W){if(S.image.length!==6)return;let ie=Se(I,S),ee=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+W);let le=n.get(ee);if(ee.version!==le.__version||ie===!0){t.activeTexture(r.TEXTURE0+W);let me=Ye.getPrimaries(Ye.workingColorSpace),J=S.colorSpace===yn?null:Ye.getPrimaries(S.colorSpace),$=S.colorSpace===yn||me===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let ye=0;ye<6;ye++)!ue&&!N?Q[ye]=x(S.image[ye],!0,i.maxCubemapSize):Q[ye]=N?S.image[ye].image:S.image[ye],Q[ye]=He(S,Q[ye]);let K=Q[0],de=s.convert(S.format,S.colorSpace),oe=s.convert(S.type),he=M(S.internalFormat,de,oe,S.normalized,S.colorSpace),De=S.isVideoTexture!==!0,je=le.__version===void 0||ie===!0,ae=ee.dataReady,Oe=T(S,K);ne(r.TEXTURE_CUBE_MAP,S);let qe;if(S.isDepthTexture){if(he=v(S.format===Li,S.type),je)if(De)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,he,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,K.width,K.height,0,de,oe,null)}else if(ue){De&&je&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,he,K.width,K.height);for(let ye=0;ye<6;ye++){qe=Q[ye].mipmaps;for(let ht=0;ht<qe.length;ht++){let kt=qe[ht];S.format!==fn?de!==null?De?ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,he,kt.width,kt.height,0,kt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,0,0,kt.width,kt.height,de,oe,kt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,he,kt.width,kt.height,0,de,oe,kt.data)}}}else{if(qe=S.mipmaps,De&&je){qe.length>0&&Oe++;let ye=Ve(Q[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,he,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(N){De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Q[ye].width,Q[ye].height,de,oe,Q[ye].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,Q[ye].width,Q[ye].height,0,de,oe,Q[ye].data);for(let ht=0;ht<qe.length;ht++){let Ni=qe[ht].image[ye].image;De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,0,0,Ni.width,Ni.height,de,oe,Ni.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,he,Ni.width,Ni.height,0,de,oe,Ni.data)}}else{De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,oe,Q[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,de,oe,Q[ye]);for(let ht=0;ht<qe.length;ht++){let kt=qe[ht];De?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,0,0,de,oe,kt.image[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,he,de,oe,kt.image[ye])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),le.__version=ee.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function gt(I,S,W,ie,ee,le){let me=s.convert(W.format,W.colorSpace),J=s.convert(W.type),$=M(W.internalFormat,me,J,W.normalized,W.colorSpace),ue=n.get(S),N=n.get(W);if(N.__renderTarget=S,!ue.__hasExternalTextures){let Q=Math.max(1,S.width>>le),K=Math.max(1,S.height>>le);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,$,Q,K,S.depth,0,me,J,null):t.texImage2D(ee,le,$,Q,K,0,me,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),ve(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ie,ee,N.__webglTexture,0,yt(S)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ie,ee,N.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qt(I,S,W){if(r.bindRenderbuffer(r.RENDERBUFFER,I),S.depthBuffer){let ie=S.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,le=v(S.stencilBuffer,ee),me=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ve(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt(S),le,S.width,S.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt(S),le,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,le,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,I)}else{let ie=S.textures;for(let ee=0;ee<ie.length;ee++){let le=ie[ee],me=s.convert(le.format,le.colorSpace),J=s.convert(le.type),$=M(le.internalFormat,me,J,le.normalized,le.colorSpace);ve(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt(S),$,S.width,S.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt(S),$,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,$,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function wt(I,S,W){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(S.depthTexture);ee.__renderTarget=S;let le=ie?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||le.width!==S.width||le.height!==S.height)&&(le.width=S.width,le.height=S.height,S.depthTexture.needsUpdate=!0),ie?ce(S.depthTexture,0):fe(S.depthTexture,0);let me=ee.__webglTexture,J=yt(S),$=ie?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,ue=S.depthTexture.format===Li?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)ve(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,$,me,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ue,$,me,0);else if(S.depthTexture.format===Li)ve(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,$,me,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ue,$,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(I){let S=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ie}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)wt(S.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?wt(S.__webglFramebuffer[0],I,0):wt(S.__webglFramebuffer,I,0);else if(W){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=r.createRenderbuffer(),Qt(S.__webglDepthbuffer[ie],I,!1);else{let ee=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[ie];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,le)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Qt(S.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function wn(I,S,W){let ie=n.get(I);S!==void 0&&gt(ie.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Ot(I)}function An(I){let S=I.texture,W=n.get(I),ie=n.get(S);I.addEventListener("dispose",L),A(I);let ee=I.textures,le=I.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture()),ie.__version=S.version,a.memory.textures++),le){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let $=0;$<S.mipmaps.length;$++)W.__webglFramebuffer[J][$]=r.createFramebuffer()}else W.__webglFramebuffer[J]=r.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)W.__webglFramebuffer[J]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(me)for(let J=0,$=ee.length;J<$;J++){let ue=n.get(ee[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&ve(I)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let $=ee[J];W.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let ue=s.convert($.format,$.colorSpace),N=s.convert($.type),Q=M($.internalFormat,ue,N,$.normalized,$.colorSpace,I.isXRRenderTarget===!0),K=yt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,Q,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,W.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Qt(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture),ne(r.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)gt(W.__webglFramebuffer[J][$],I,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else gt(W.__webglFramebuffer[J],I,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(S)?_(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(me){for(let J=0,$=ee.length;J<$;J++){let ue=ee[J],N=n.get(ue),Q=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,N.__webglTexture),ne(Q,ue),gt(W.__webglFramebuffer,I,ue,r.COLOR_ATTACHMENT0+J,Q,0),y(ue)&&_(Q)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),ne(J,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)gt(W.__webglFramebuffer[$],I,S,r.COLOR_ATTACHMENT0,J,$);else gt(W.__webglFramebuffer,I,S,r.COLOR_ATTACHMENT0,J,0);y(S)?_(J):S.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ot(I)}function H(I){let S=I.textures;for(let W=0,ie=S.length;W<ie;W++){let ee=S[W];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let le=E(I),me=n.get(ee).__webglTexture;t.bindTexture(le,me),_(le),t.unbindTexture()}}}let Rn=[];function _t(I){if(I.samples>0){if(ve(I)===!1){let S=I.textures,W=I.width,ie=I.height,ee=r.COLOR_BUFFER_BIT,le=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=n.get(I),J=S.length>1;if(J)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let N=n.get(S[ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,W,ie,0,0,W,ie,ee,r.NEAREST),c===!0&&(Rn.length=0,Rn.push(r.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Rn.push(le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let N=n.get(S[ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,N,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function yt(I){return Math.min(i.maxSamples,I.samples)}function ve(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function He(I,S){let W=I.colorSpace,ie=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==nn&&W!==yn&&(Ye.getTransfer(W)===ct?(ie!==fn||ee!==dn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",W)),S}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=Y,this.getTextureUnits=te,this.setTextureUnits=Ee,this.setTexture2D=fe,this.setTexture2DArray=xe,this.setTexture3D=Ie,this.setTextureCube=ce,this.rebindTextures=wn,this.setupRenderTarget=An,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ve,this.dispose=F}function Rv(r,e){function t(n,i=yn){let s,a=Ye.getTransfer(i);if(n===dn)return r.UNSIGNED_BYTE;if(n===ac)return r.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return r.BYTE;if(n===ph)return r.SHORT;if(n===wr)return r.UNSIGNED_SHORT;if(n===rc)return r.INT;if(n===jn)return r.UNSIGNED_INT;if(n===vn)return r.FLOAT;if(n===_n)return r.HALF_FLOAT;if(n===bh)return r.ALPHA;if(n===xh)return r.RGB;if(n===fn)return r.RGBA;if(n===yi)return r.DEPTH_COMPONENT;if(n===Li)return r.DEPTH_STENCIL;if(n===cc)return r.RED;if(n===lc)return r.RED_INTEGER;if(n===ji)return r.RG;if(n===hc)return r.RG_INTEGER;if(n===uc)return r.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===bc||n===xc||n===vc||n===_c||n===Ia||n===yc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gc||n===bc)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===vc)return s.COMPRESSED_R11_EAC;if(n===_c)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return s.COMPRESSED_RG11_EAC;if(n===yc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===Ec||n===Sc||n===Tc||n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Fc||n===Nc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Mc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Oc||n===kc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Uc)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Hc||n===Da||n===zc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Bc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}function Dv(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ph(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lv(r,e,t,n){let i={},s={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,i[x.id])}function o(x,y){let _=i[x.id];_===void 0&&(g(x),_=c(x),i[x.id]=_,x.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(x,E);let M=e.render.frame;s[x.id]!==M&&(l(x),s[x.id]=M)}function c(x){let y=r.createBuffer(),_=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,E),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function l(x){let y=i[x.id],_=x.uniforms,E=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let T=_[M];if(Array.isArray(T))for(let A=0,R=T.length;A<R;A++)h(T[A],M,A,E);else h(T,M,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(x,y,_,E){if(f(x,y,_,E)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let T=0;for(let A=0;A<v.length;A++){let R=v[A],D=b(R,!0);u(R,x.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,x.__data)}}function u(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function f(x,y,_,E){let M=x.value,v=y+"_"+_;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let T=E[v],A=!1;for(let R=0;R<M.length;R++)d(M[R],T,R)===!0&&(A=!0);return A}return d(M,E,v)}function d(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let E=y[_];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let y=x.uniforms,_=0,E=16;for(let v=0,T=y.length;v<T;v++){let A=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,D=A.length;R<D;R++){let L=A[R],U=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(y[v])||Array.isArray(L.value),F=_;for(let z=0,Z=U.length;z<Z;z++){let G=U[z],Y=b(G,P),te=_%E,Ee=te%Y.boundary,Le=te+Ee;_+=Ee,Le!==0&&E-Le<Y.storage&&(_+=E-Le),z===0&&(F=_),_+=Y.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((_-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let M=_%E;return M>0&&(_+=E-M),x.__size=_,x.__cache={},this}function b(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){let y=x.target;y.removeEventListener("dispose",m),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let x in i)r.deleteBuffer(i[x]);i={},s={}}return{bind:a,update:o,dispose:p}}function Nv(){return ri===null&&(ri=new qi(Fv,16,16,ji,_n),ri.name="DFG_LUT",ri.minFilter=Ct,ri.magFilter=Ct,ri.wrapS=cn,ri.wrapT=cn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var $m,Qm,eg,tg,ng,ig,sg,rg,ag,og,cg,lg,hg,ug,dg,fg,pg,mg,gg,bg,xg,vg,_g,yg,Mg,Eg,Sg,Tg,wg,Ag,Rg,Cg,Pg,Ig,Dg,Lg,Fg,Ng,Ug,Og,kg,Bg,Hg,zg,Gg,Vg,Wg,qg,Xg,jg,Kg,Yg,Jg,Zg,$g,Qg,e0,t0,n0,i0,s0,r0,a0,o0,c0,l0,h0,u0,d0,f0,p0,m0,g0,b0,x0,v0,_0,y0,M0,E0,S0,T0,w0,A0,R0,C0,P0,I0,D0,L0,F0,N0,U0,O0,k0,B0,H0,z0,G0,V0,W0,q0,X0,j0,K0,Y0,J0,Z0,$0,Q0,eb,tb,nb,ib,sb,rb,ab,ob,cb,lb,hb,ub,db,fb,pb,mb,gb,bb,xb,vb,_b,yb,Mb,Eb,Sb,Tb,wb,Ab,Rb,Cb,Pb,Ke,be,ai,qc,Ib,Wf,ka,Mf,Ob,kb,qf,Xf,Bb,Hb,zb,Pr,$b,jf,Kf,Yf,Jf,Zf,$f,wf,Af,Rf,Cf,Pf,Oh,kh,Bh,Nh,Cr,zx,Gx,Lf,Xx,Xc,$x,ev,nv,sv,av,lv,zh,Gh,bv,yv,Mv,Ev,Sv,Gf,Ua,Uh,Cv,Pv,Vh,Wh,Iv,Qf,Fv,ri,Ir,an=ks(()=>{Fh();Fh();$m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ug=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ab=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ub=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,db=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_b=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:$m,alphahash_pars_fragment:Qm,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:bg,color_pars_fragment:xg,color_pars_vertex:vg,color_vertex:_g,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Sg,emissivemap_fragment:Tg,emissivemap_pars_fragment:wg,colorspace_fragment:Ag,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Vg,envmap_vertex:Lg,fog_vertex:Fg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:zg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:qg,lights_phong_fragment:Xg,lights_phong_pars_fragment:jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Jg,lights_fragment_maps:Zg,lights_fragment_end:$g,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:l0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:d0,morphtarget_pars_vertex:f0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:b0,normal_pars_vertex:x0,normal_vertex:v0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:S0,opaque_fragment:T0,packing:w0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:F0,shadowmap_vertex:N0,shadowmask_pars_fragment:U0,skinbase_vertex:O0,skinning_pars_vertex:k0,skinning_vertex:B0,skinnormal_vertex:H0,specularmap_fragment:z0,specularmap_pars_fragment:G0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:q0,transmission_pars_fragment:X0,uv_pars_fragment:j0,uv_pars_vertex:K0,uv_vertex:Y0,worldpos_vertex:J0,background_vert:Z0,background_frag:$0,backgroundCube_vert:Q0,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distance_vert:rb,distance_frag:ab,equirect_vert:ob,equirect_frag:cb,linedashed_vert:lb,linedashed_frag:hb,meshbasic_vert:ub,meshbasic_frag:db,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:xb,meshphong_vert:vb,meshphong_frag:_b,meshphysical_vert:yb,meshphysical_frag:Mb,meshtoon_vert:Eb,meshtoon_frag:Sb,points_vert:Tb,points_frag:wb,shadow_vert:Ab,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Pb},be={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ai={basic:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:$t([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:$t([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:$t([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new se(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:$t([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:$t([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:$t([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:$t([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:$t([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:$t([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:$t([be.common,be.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:$t([be.lights,be.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ai.physical={uniforms:$t([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};qc={r:0,b:0,g:0},Ib=new Be,Wf=new Ge;Wf.set(-1,0,0,0,1,0,0,0,1);ka=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Zt(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Ss});s.uniforms.tEquirect.value=t;let a=new we(i,s),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Ct),new vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Mf=256,Ob=3,kb=20,qf=256,Xf=16,Bb=3,Hb=new C,zb=new se,Pr=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vr(1,10,null),this._boxMesh=new we(new Zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Hb}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(zb));let m=new vr(n,i,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mf,wh(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===Sr?this._setSize(e.image.length===0?Mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ef(e,!1,!1),n=Math.log2(e)-Ob;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rs||e.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gb(),this._integrationMaterial=Vb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Xf);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-Bb)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wb());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};$b={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[As]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};jf=new Lt,Kf=new wi(1,1),Yf=new ga(1),Jf=new oa,Zf=new hr,$f=new ma,wf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Hx(o,c,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};zx=37297,Gx=0;Lf=new Ge;Xx={[ah]:"Linear",[oh]:"Reinhard",[ch]:"Cineon",[lh]:"ACESFilmic",[uh]:"AgX",[As]:"Neutral",[hh]:"Custom"};Xc=new C;$x=/^[ \t]*#include +<([\w\d./]+)>/gm;ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;nv={[wa]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};sv={[Sr]:"ENVMAP_MODE_REFRACTION"};av={[tc]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};lv=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}};bv=0;yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ev=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Sv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Gf=new Be,Ua=new C,Uh=new C;Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends qn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Vh,p={},x=t.getContextAttributes(),y=null,_=null,E=[],M=[],v=new _e,T=null,A=null,R=new At;R.viewport=new Ze;let D=new At;D.viewport=new Ze;let L=[R,D],U=new Jo,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=E[j];return fe===void 0&&(fe=new dr,E[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=E[j];return fe===void 0&&(fe=new dr,E[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=E[j];return fe===void 0&&(fe=new dr,E[j]=fe),fe.getHandSpace()};function B(j){let fe=M.indexOf(j.inputSource);if(fe===-1)return;let xe=E[fe];xe!==void 0&&(xe.update(j.inputSource,j.frame,l||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let j=0;j<E.length;j++){let fe=M[j];fe!==null&&(M[j]=null,E[j].disconnect(fe))}P=null,F=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(y),d=null,f=null,u=null,i=null,_=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),A!==null){let j=A.camera;j.fov=A.fov,j.zoom=A.zoom,j.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ie=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?Li:yi,Ie=x.stencil?Ps:jn);let Ne={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new gn(f.textureWidth,f.textureHeight,{format:fn,type:dn,depthTexture:new wi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:fn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let fe=0;fe<j.removed.length;fe++){let xe=j.removed[fe],Ie=M.indexOf(xe);Ie>=0&&(M[Ie]=null,E[Ie].disconnect(xe))}for(let fe=0;fe<j.added.length;fe++){let xe=j.added[fe],Ie=M.indexOf(xe);if(Ie===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=M.length){M.push(xe),Ie=Ne;break}else if(M[Ne]===null){M[Ne]=xe,Ie=Ne;break}if(Ie===-1)break}let ce=E[Ie];ce&&ce.connect(xe)}}function G(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let fe=j.near,xe=j.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),U.near=D.near=R.near=fe,U.far=D.far=R.far=xe,(P!==U.near||F!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,F=U.far),U.layers.mask=j.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Ie=j.parent,ce=U.cameras;G(U,Ie);for(let Ne=0;Ne<ce.length;Ne++)G(ce[Ne],Ie);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&j.isPerspectiveCamera&&(A={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,U,Ie)};function Y(j,fe,xe){xe===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let te=null;function Ee(j,fe){if(h=fe.getViewerPose(l||a),g=fe,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ie=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Ie=!0);for(let k=0;k<xe.length;k++){let ne=xe[k],Se=null;if(d!==null)Se=d.getViewport(ne);else{let ft=u.getViewSubImage(f,ne);Se=ft.viewport,k===0&&(e.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(_))}let Ue=L[k];Ue===void 0&&(Ue=new At,Ue.layers.enable(k),Ue.viewport=new Ze,L[k]=Ue),Ue.matrix.fromArray(ne.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ne.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Se.x,Se.y,Se.width,Se.height),k===0&&(U.matrix.copy(Ue.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ie===!0&&U.cameras.push(Ue)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let k=u.getDepthInformation(xe[0]);k&&k.isValid&&k.texture&&m.init(k,i.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<xe.length;k++){let ne=xe[k].camera;if(ne){let Se=p[ne];Se||(Se=new ba,p[ne]=Se);let Ue=u.getCameraImage(ne);Se.sourceTexture=Ue}}}}for(let xe=0;xe<E.length;xe++){let Ie=M[xe],ce=E[xe];Ie!==null&&ce!==void 0&&ce.update(Ie,fe,l||a)}te&&te(j,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Le=new Vf;Le.setAnimationLoop(Ee),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}},Iv=new Be,Qf=new Ge;Qf.set(-1,0,0,0,1,0,0,0,1);Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;Ir=class{constructor(e={}){let{canvas:t=pf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=dn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,m=new Set([uc,hc,lc]),p=new Set([dn,jn,wr,Ps,ac,oc]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,M=null,v=[],T=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,L=null,U=null,P=null,F=null;this._outputColorSpace=st;let B=0,z=0,Z=null,G=-1,Y=null,te=new Ze,Ee=new Ze,Le=null,j=new se(0),fe=0,xe=t.width,Ie=t.height,ce=1,Ne=null,re=null,k=new Ze(0,0,xe,Ie),ne=new Ze(0,0,xe,Ie),Se=!1,Ue=new Xi,ft=new Oo,lt=!1,Wt=!1,gt=new Be,Qt=new C,wt=new Ze,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function An(){return Z===null?ce:1}let H=n;function Rn(w,O){return t.getContext(w,O)}let _t,yt,ve,Dt,He,Ve,I,S,W,ie,ee,le,me,J,$,ue,N,Q,K,de,oe,he,De;try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),H===null){let O="webgl2";if(H=Rn(O,w),H===null)throw Rn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(w){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+w.message),w}function je(){_t=new Xb(H),_t.init(),oe=new Rv(H,_t),yt=new Nb(H,_t,e,oe),ve=new wv(H,_t),yt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),U=H.createFramebuffer(),P=H.createFramebuffer(),F=H.createFramebuffer(),Dt=new Yb(H),He=new dv,Ve=new Av(H,_t,ve,He,yt,oe,Dt),I=new qb(R),S=new Zm(H),he=new Lb(H,S),W=new jb(H,S,Dt,he),ie=new Zb(H,W,S,he,Dt),Q=new Jb(H,yt,Ve),$=new Ub(He),ee=new uv(R,I,_t,yt,he,$),le=new Dv(R,He),me=new pv,J=new _v(_t),N=new Db(R,I,ve,ie,g,c),ue=new Tv(R,ie,yt),De=new Lv(H,Dt,yt,ve),K=new Fb(H,_t,Dt),de=new Kb(H,_t,Dt),Dt.programs=ee.programs,R.capabilities=yt,R.extensions=_t,R.properties=He,R.renderLists=me,R.shadowMap=ue,R.state=ve,R.info=Dt}b!==dn&&(A=new Qb(b,t.width,t.height,o,i,s));let ae=new Wh(R,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=_t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=_t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(xe,Ie,!1))},this.getSize=function(w){return w.set(xe,Ie)},this.setSize=function(w,O,X=!0){if(ae.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=w,Ie=O,t.width=Math.floor(w*ce),t.height=Math.floor(O*ce),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(xe*ce,Ie*ce).floor()},this.setDrawingBufferSize=function(w,O,X){xe=w,Ie=O,ce=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(b===dn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(k)},this.setViewport=function(w,O,X,V){w.isVector4?k.set(w.x,w.y,w.z,w.w):k.set(w,O,X,V),ve.viewport(te.copy(k).multiplyScalar(An()).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,O,X,V){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,O,X,V),ve.scissor(Ee.copy(ne).multiplyScalar(An()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){ve.setScissorTest(Se=w)},this.setOpaqueSort=function(w){Ne=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let V=0;if(w){let q=!1;if(Z!==null){let ge=Z.texture.format;q=m.has(ge)}if(q){let ge=Z.texture.type,Te=p.has(ge),pe=N.getClearColor(),Me=N.getClearAlpha(),Ce=pe.r,We=pe.g,$e=pe.b;Te?(x[0]=Ce,x[1]=We,x[2]=$e,x[3]=Me,H.clearBufferuiv(H.COLOR,0,x)):(y[0]=Ce,y[1]=We,y[2]=$e,y[3]=Me,H.clearBufferiv(H.COLOR,0,y))}else V|=H.COLOR_BUFFER_BIT}O&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),N.dispose(),me.dispose(),J.dispose(),Ve.dispose(),He.dispose(),I.dispose(),ie.dispose(),W.dispose(),he.dispose(),De.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Fu),ae.removeEventListener("sessionend",Nu),ts.stop()};function Oe(w){w.preventDefault(),aa("WebGLRenderer: Context Lost."),D=!0}function qe(){aa("WebGLRenderer: Context Restored."),D=!1;let w=Dt.autoReset,O=ue.enabled,X=ue.autoUpdate,V=ue.needsUpdate,q=ue.type;je(),Dt.autoReset=w,ue.enabled=O,ue.autoUpdate=X,ue.needsUpdate=V,ue.type=q}function ye(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let O=w.target;O.removeEventListener("dispose",ht),kt(O)}function kt(w){Ni(w),He.remove(w)}function Ni(w){let O=He.get(w).programs;O!==void 0&&(O.forEach(function(X){ee.releaseProgram(X)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,V,q,ge){O===null&&(O=Ot);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=Bp(w,O,X,V,q);ve.setMaterial(V,Te);let Me=X.index,Ce=1;if(V.wireframe===!0){if(Me=W.getWireframeAttribute(X),Me===void 0)return;Ce=2}let We=X.drawRange,$e=X.attributes.position,Ae=We.start*Ce,Qe=(We.start+We.count)*Ce;ge!==null&&(Ae=Math.max(Ae,ge.start*Ce),Qe=Math.min(Qe,(ge.start+ge.count)*Ce)),Me!==null?(Ae=Math.max(Ae,0),Qe=Math.min(Qe,Me.count)):$e!=null&&(Ae=Math.max(Ae,0),Qe=Math.min(Qe,$e.count));let Pt=Qe-Ae;if(Pt<0||Pt===1/0)return;he.setup(q,V,pe,X,Me);let bt,mt=K;if(Me!==null&&(bt=S.get(Me),mt=de,mt.setIndex(bt)),q.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*An()),mt.setMode(H.LINES)):mt.setMode(H.TRIANGLES);else if(q.isLine){let Xt=V.linewidth;Xt===void 0&&(Xt=1),ve.setLineWidth(Xt*An()),q.isLineSegments?mt.setMode(H.LINES):q.isLineLoop?mt.setMode(H.LINE_LOOP):mt.setMode(H.LINE_STRIP)}else q.isPoints?mt.setMode(H.POINTS):q.isSprite&&mt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Xt=q._multiDrawStarts,Re=q._multiDrawCounts,en=q._multiDrawCount,ot=Me?S.get(Me).bytesPerElement:1,ns=He.get(V).currentProgram.getUniforms();for(let jt=0;jt<en;jt++)ns.setValue(H,"_gl_DrawID",jt),mt.render(Xt[jt]/ot,Re[jt])}else if(q.isInstancedMesh)mt.renderInstances(Ae,Pt,q.count);else if(X.isInstancedBufferGeometry){let Xt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,Xt);mt.renderInstances(Ae,Pt,Re)}else mt.render(Ae,Pt)};function Lu(w,O,X,V){L!==null&&w.isNodeMaterial&&L.setObject(V,w),lt===!0&&$.setState(w,X,!1),w.transparent===!0&&w.side===xt&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,Vr(w,O,V),w.side=xn,w.needsUpdate=!0,Vr(w,O,V),w.side=xt):Vr(w,O,V)}this.compile=function(w,O,X=null){X===null&&(X=w),L!==null&&L.renderStart(w,O,X),M=J.get(X),M.init(O),T.push(M),X.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),w!==X&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Wt=this.localClippingEnabled,lt=$.init(this.clippingPlanes,Wt),lt===!0&&$.setGlobalState(this.clippingPlanes,O),L!==null&&ue.render(M.state.shadowsArray,X,O);let V=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let pe=ge[Te];Lu(pe,X,O,q),V.add(pe)}else Lu(ge,X,O,q),V.add(ge)}),M=T.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(w,O,X=null){let V=this.compile(w,O,X);return new Promise(q=>{function ge(){if(V.forEach(function(Te){let Me=He.get(Te).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Te)}),V.size===0){q(w);return}setTimeout(ge,10)}_t.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ml=null;function Op(w){ml&&ml(w)}function Fu(){ts.stop()}function Nu(){ts.start()}let ts=new Vf;ts.setAnimationLoop(Op),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(w){ml=w,ae.setAnimationLoop(w),w===null?ts.stop():ts.start()},ae.addEventListener("sessionstart",Fu),ae.addEventListener("sessionend",Nu),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(w,O);let X=ae.enabled===!0&&ae.isPresenting===!0,V=A!==null&&(Z===null||X)&&A.begin(R,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,O,Z),M=J.get(w,T.length),M.init(O),M.state.textureUnits=Ve.getTextureUnits(),T.push(M),gt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ft.setFromArrayCamera(O):Ue.setFromProjectionMatrix(gt,Pn,O.reversedDepth),Wt=this.localClippingEnabled,lt=$.init(this.clippingPlanes,Wt),E=me.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&gl(Te,O,-1/0,R.sortObjects)}gl(w,O,0,R.sortObjects),E.finish(),L!==null&&L.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Ne,re),wn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,wn&&N.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&$.beginShadows();let q=M.state.shadowsArray;if(ue.render(q,w,O),lt===!0&&$.endShadows(),(V&&A.hasRenderPass())===!1){let Te=E.opaque,pe=E.transmissive;if(M.setupLights(),O.isArrayCamera){let Me=O.cameras;if(pe.length>0)for(let Ce=0,We=Me.length;Ce<We;Ce++){let $e=Me[Ce];Ou(Te,pe,w,$e)}wn&&N.render(w);for(let Ce=0,We=Me.length;Ce<We;Ce++){let $e=Me[Ce];Uu(E,w,$e,$e.viewport)}}else pe.length>0&&Ou(Te,pe,w,O),wn&&N.render(w),Uu(E,w,O)}Z!==null&&z===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),V&&A.end(R),w.isScene===!0&&w.onAfterRender(R,w,O),he.resetDefaultState(),G=-1,Y=null,T.pop(),T.length>0?(M=T[T.length-1],Ve.setTextureUnits(M.state.textureUnits),lt===!0&&$.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function gl(w,O,X,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Te=O.isArrayCamera?ft:Ue;if(!w.frustumCulled||w.intersectsFrustum(Te)){V&&wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let pe=ie.update(w),Me=w.material;Me.visible&&E.push(w,pe,Me,X,wt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=O.isArrayCamera?ft:Ue;if(!w.frustumCulled||w.intersectsFrustum(Te)){let pe=ie.update(w),Me=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),wt.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),wt.copy(pe.boundingSphere.center)),wt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){let Ce=pe.groups;for(let We=0,$e=Ce.length;We<$e;We++){let Ae=Ce[We],Qe=Me[Ae.materialIndex];Qe&&Qe.visible&&E.push(w,pe,Qe,X,wt.z,Ae,O)}}else Me.visible&&E.push(w,pe,Me,X,wt.z,null,O)}}}let ge=w.children;for(let Te=0,pe=ge.length;Te<pe;Te++)gl(ge[Te],O,X,V)}function Uu(w,O,X,V){let{opaque:q,transmissive:ge,transparent:Te}=w;M.setupLightsView(X),lt===!0&&$.setGlobalState(R.clippingPlanes,X),V&&ve.viewport(te.copy(V)),q.length>0&&Ya(q,O,X),ge.length>0&&Ya(ge,O,X),Te.length>0&&Ya(Te,O,X),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Ou(w,O,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Ae=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:Ae?_n:dn,minFilter:Nn,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let ge=M.state.transmissionRenderTarget[V.id],Te=V.viewport||te;ge.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(j),fe=R.getClearAlpha(),fe<1&&R.setClearColor(16777215,.5),R.clear(),wn&&N.render(X);let We=R.toneMapping;R.toneMapping=ii;let $e=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),lt===!0&&$.setGlobalState(R.clippingPlanes,V),Ya(w,X,V),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Qe=0,Pt=O.length;Qe<Pt;Qe++){let bt=O[Qe],{object:mt,geometry:Xt,material:Re,group:en}=bt;if(Re.side===xt&&mt.layers.test(V.layers)){let ot=Re.side;Re.side=Ft,Re.needsUpdate=!0,ku(mt,X,V,Xt,Re,en),Re.side=ot,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}R.setRenderTarget(pe,Me,Ce),R.setClearColor(j,fe),$e!==void 0&&(V.viewport=$e),R.toneMapping=We}function Ya(w,O,X){let V=O.isScene===!0?O.overrideMaterial:null;for(let q=0,ge=w.length;q<ge;q++){let Te=w[q],{object:pe,geometry:Me,group:Ce}=Te,We=Te.material;We.allowOverride===!0&&V!==null&&(We=V),pe.layers.test(X.layers)&&ku(pe,O,X,Me,We,Ce)}}function ku(w,O,X,V,q,ge){L!==null&&q.isNodeMaterial&&L.setObject(w,q),w.onBeforeRender(R,O,X,V,q,ge),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(R,O,X,V,w,ge),q.transparent===!0&&q.side===xt&&q.forceSinglePass===!1?(q.side=Ft,q.needsUpdate=!0,R.renderBufferDirect(X,O,V,q,w,ge),q.side=xn,q.needsUpdate=!0,R.renderBufferDirect(X,O,V,q,w,ge),q.side=xt):R.renderBufferDirect(X,O,V,q,w,ge),w.onAfterRender(R,O,X,V,q,ge)}function Bu(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function Vr(w,O,X){O.isScene!==!0&&(O=Ot);let V=He.get(w),q=M.state.lights,ge=M.state.shadowsArray,Te=q.state.version,pe=ee.getParameters(w,q.state,ge,O,X,M.state.lightProbeGridArray),Me=ee.getProgramCacheKey(pe),Ce=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let We=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=I.get(w.envMap||V.environment,We),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",ht),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let $e=Ce.get(Me);if($e!==void 0){if(V.currentProgram===$e&&V.lightsStateVersion===Te)return zu(w,pe),$e}else pe.uniforms=ee.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,X,pe),w.onBeforeCompile(pe,R),$e=ee.acquireProgram(pe,Me),Ce.set(Me,$e),V.uniforms=pe.uniforms;let Ae=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=$.uniform),zu(w,pe),V.needsLights=zp(w),V.lightsStateVersion=Te,V.needsLights&&(Ae.ambientLightColor.value=q.state.ambient,Ae.lightProbe.value=q.state.probe,Ae.sunLights.value=q.state.sun,Ae.sunLightShadows.value=q.state.sunShadow,Ae.directionalLights.value=q.state.directional,Ae.directionalLightShadows.value=q.state.directionalShadow,Ae.spotLights.value=q.state.spot,Ae.spotLightShadows.value=q.state.spotShadow,Ae.rectAreaLights.value=q.state.rectArea,Ae.ltc_1.value=q.state.rectAreaLTC1,Ae.ltc_2.value=q.state.rectAreaLTC2,Ae.pointLights.value=q.state.point,Ae.pointLightShadows.value=q.state.pointShadow,Ae.hemisphereLights.value=q.state.hemi,Ae.sunShadowMatrix.value=q.state.sunShadowMatrix,Ae.sunShadowCascade.value=q.state.sunShadowCascade,Ae.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ae.spotLightMatrix.value=q.state.spotLightMatrix,Ae.spotLightMap.value=q.state.spotLightMap,Ae.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Bu(M.state.lightProbeGridArray),V.currentProgram=$e,V.uniformsList=null,$e}function kp(w,O,X,V,q){let ge=He.get(w),Te=ge.currentProgram.id+","+V+","+q,pe=ge.programVariants.get(Te);return pe===void 0?(pe=Vr(w,O,X),ge.programVariants.set(Te,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=q),pe}function Hu(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function zu(w,O){let X=He.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Bp(w,O,X,V,q){O.isScene!==!0&&(O=Ot),Ve.resetTextureUnits();let ge=O.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,pe=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ye.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=I.get(V.envMap||Te,Me),We=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!X.morphAttributes.position,Qe=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,bt=ii;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(bt=R.toneMapping);let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xt=mt!==void 0?mt.length:0,Re=He.get(V),en=M.state.lights;if(lt===!0&&(Wt===!0||w!==Y)){let Et=w===Y&&V.id===G;$.setState(V,w,Et)}let ot=!1,ns=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==en.state.version||q.isBatchedMesh&&Re.batching===!1||!q.isBatchedMesh&&Re.batching===!0||q.isBatchedMesh&&Re.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Re.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Re.instancing===!1||!q.isInstancedMesh&&Re.instancing===!0||q.isSkinnedMesh&&Re.skinning===!1||!q.isSkinnedMesh&&Re.skinning===!0||q.isInstancedMesh&&Re.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Re.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Re.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Re.instancingMorph===!1&&q.morphTexture!==null||Re.envMap!==Ce||V.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==$e||Re.morphTargets!==Ae||Re.morphNormals!==Qe||Re.morphColors!==Pt||Re.morphTargetsCount!==Xt||Re.numLightProbeGrids!==Bu(M.state.lightProbeGridArray)?ot=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==bt)&&(ns=!0):(ot=!0,Re.__version=V.version);let jt=Re.currentProgram;(ot===!0||ns===!0)&&(jt=ns===!0?kp(V,O,q,pe,bt):Vr(V,O,q),L&&V.isNodeMaterial&&L.onUpdateProgram(V,jt,Re));let Ja=!1,Ui=!1,is=!1,it=jt.getUniforms(),qt=Re.uniforms;if(ve.useProgram(jt.program)&&(Ja=!0,Ui=!0,is=!0),V.id!==G&&(G=V.id,Ui=!0),Ja||Y!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),it.setValue(H,"projectionMatrix",w.projectionMatrix),it.setValue(H,"viewMatrix",w.matrixWorldInverse);let Bt=it.map.cameraPosition;Bt!==void 0&&Bt.setValue(H,Qt.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&it.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&it.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,Ui=!0,is=!0)}if(Re.needsLights&&(en.state.sunShadowMap.length>0&&it.setValue(H,"sunShadowMap",en.state.sunShadowMap,Ve),en.state.directionalShadowMap.length>0&&it.setValue(H,"directionalShadowMap",en.state.directionalShadowMap,Ve),en.state.spotShadowMap.length>0&&it.setValue(H,"spotShadowMap",en.state.spotShadowMap,Ve),en.state.pointShadowMap.length>0&&it.setValue(H,"pointShadowMap",en.state.pointShadowMap,Ve)),q.isSkinnedMesh){it.setOptional(H,q,"bindMatrix"),it.setOptional(H,q,"bindMatrixInverse");let Et=q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),it.setValue(H,"boneTexture",Et.boneTexture,Ve))}q.isBatchedMesh&&(it.setOptional(H,q,"batchingTexture"),it.setValue(H,"batchingTexture",q._matricesTexture,Ve),it.setOptional(H,q,"batchingIdTexture"),it.setValue(H,"batchingIdTexture",q._indirectTexture,Ve),it.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&it.setValue(H,"batchingColorTexture",q._colorsTexture,Ve));let Hn=X.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Q.update(q,X,jt),(Ui||Re.receiveShadow!==q.receiveShadow)&&(Re.receiveShadow=q.receiveShadow,it.setValue(H,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(qt.envMapIntensity.value=O.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Nv()),Ui){if(it.setValue(H,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Hp(qt,is),ge&&V.fog===!0&&le.refreshFogUniforms(qt,ge),le.refreshMaterialUniforms(qt,V,ce,Ie,M.state.transmissionRenderTarget[w.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Et=_,Bt=0;for(let ui of M.state.lightProbeGridArray)ui.texture!==null&&(Et.textures[Bt]=ui.texture,Et.min[Bt]=ui.boundingBox.min,Et.max[Bt]=ui.boundingBox.max,Et.resolution[Bt]=ui.resolution,Bt++);for(let ui in Et)Et[ui].length=Bt;qt.probesSH.value=Et.textures,qt.probesMin.value=Et.min,qt.probesMax.value=Et.max,qt.probesResolution.value=Et.resolution}Cr.upload(H,Hu(Re),qt,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Cr.upload(H,Hu(Re),qt,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&it.setValue(H,"center",q.center),it.setValue(H,"modelViewMatrix",q.modelViewMatrix),it.setValue(H,"normalMatrix",q.normalMatrix),it.setValue(H,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Et=V.uniformsGroups;for(let Bt=0,ui=Et.length;Bt<ui;Bt++){let Vu=Et[Bt];De.update(Vu,jt),De.bind(Vu,jt)}}return jt}function Hp(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function zp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,O,X){let V=He.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=O,He.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=He.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){Z=w,B=O,z=X;let V=null,q=!1,ge=!1;if(w){let pe=He.get(w);if(pe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),te.copy(w.viewport),Ee.copy(w.scissor),Le=w.scissorTest,ve.viewport(te),ve.scissor(Ee),ve.setScissorTest(Le),G=-1;return}else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(w);else if(pe.__hasExternalTextures)Ve.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let We=w.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&He.has(We)&&(w.width!==We.image.width||w.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(w)}}let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Ce=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ce[O])?V=Ce[O][X]:V=Ce[O],q=!0):w.samples>0&&Ve.useMultisampledRTT(w)===!1?V=He.get(w).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[X]:V=Ce,te.copy(w.viewport),Ee.copy(w.scissor),Le=w.scissorTest}else te.copy(k).multiplyScalar(ce).floor(),Ee.copy(ne).multiplyScalar(ce).floor(),Le=Se;if(X!==0&&(V=U),ve.bindFramebuffer(H.FRAMEBUFFER,V)&&ve.drawBuffers(w,V),ve.viewport(te),ve.scissor(Ee),ve.setScissorTest(Le),q){let pe=He.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,X)}else if(ge){let pe=O;for(let Me=0;Me<w.textures.length;Me++){let Ce=He.get(w.textures[Me]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,X,pe)}}else if(w!==null&&X!==0){let pe=He.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,X)}G=-1};function Gu(w){let O=He.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=yt.textureFormatReadable(w.format),O.__typeReadable=yt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,V,q,ge,Te,pe=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me){ve.bindFramebuffer(H.FRAMEBUFFER,Me);try{let Ce=w.textures[pe],We=Ce.format,$e=Ce.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Ae=Gu(Ce);if(Ae.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&X>=0&&X<=w.height-q&&H.readPixels(O,X,V,q,oe.convert(We),oe.convert($e),ge)}finally{let Ce=Z!==null?He.get(Z).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,V,q,ge,Te,pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me)if(O>=0&&O<=w.width-V&&X>=0&&X<=w.height-q){ve.bindFramebuffer(H.FRAMEBUFFER,Me);let Ce=w.textures[pe],We=Ce.format,$e=Ce.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Ae=Gu(Ce);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Qe),H.bufferData(H.PIXEL_PACK_BUFFER,ge.byteLength,H.STREAM_READ),H.readPixels(O,X,V,q,oe.convert(We),oe.convert($e),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Pt=Z!==null?He.get(Z).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Pt);let bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await gf(H,bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Qe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ge),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Qe),H.deleteSync(bt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let V=Math.pow(2,-X),q=Math.floor(w.image.width*V),ge=Math.floor(w.image.height*V),Te=O!==null?O.x:0,pe=O!==null?O.y:0;Ve.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,Te,pe,q,ge),ve.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,V=null,q=0,ge=0){let Te,pe,Me,Ce,We,$e,Ae,Qe,Pt,bt=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(X!==null)Te=X.max.x-X.min.x,pe=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,We=X.min.y,$e=X.isBox3?X.min.z:0;else{let it=Math.pow(2,-q);Te=Math.floor(bt.width*it),pe=Math.floor(bt.height*it),w.isDataArrayTexture?Me=bt.depth:w.isData3DTexture?Me=Math.floor(bt.depth*it):Me=1,Ce=0,We=0,$e=0}V!==null?(Ae=V.x,Qe=V.y,Pt=V.z):(Ae=0,Qe=0,Pt=0);let mt=oe.convert(O.format),Xt=oe.convert(O.type),Re;O.isData3DTexture?(Ve.setTexture3D(O,0),Re=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),Re=H.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),Re=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let en=ve.getParameter(H.UNPACK_ROW_LENGTH),ot=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),ns=ve.getParameter(H.UNPACK_SKIP_PIXELS),jt=ve.getParameter(H.UNPACK_SKIP_ROWS),Ja=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,bt.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Ce),ve.pixelStorei(H.UNPACK_SKIP_ROWS,We),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,$e);let Ui=w.isDataArrayTexture||w.isData3DTexture,is=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let it=He.get(w),qt=He.get(O),Hn=He.get(it.__renderTarget),Et=He.get(qt.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Bt=0;Bt<Me;Bt++)Ui&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(w).__webglTexture,q,$e+Bt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(O).__webglTexture,ge,Pt+Bt)),H.blitFramebuffer(Ce,We,Ce+Te,We+pe,Ae,Qe,Ae+Te,Qe+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||He.has(w)){let it=He.get(w),qt=He.get(O);ve.bindFramebuffer(H.READ_FRAMEBUFFER,P),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let Hn=0;Hn<Me;Hn++)Ui?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.__webglTexture,q,$e+Hn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,it.__webglTexture,q),is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.__webglTexture,ge,Pt+Hn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qt.__webglTexture,ge),q!==0?H.blitFramebuffer(Ce,We,Ce+Te,We+pe,Ae,Qe,Ae+Te,Qe+pe,H.COLOR_BUFFER_BIT,H.NEAREST):is?H.copyTexSubImage3D(Re,ge,Ae,Qe,Pt+Hn,Ce,We,Te,pe):H.copyTexSubImage2D(Re,ge,Ae,Qe,Ce,We,Te,pe);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else is?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Re,ge,Ae,Qe,Pt,Te,pe,Me,mt,Xt,bt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Re,ge,Ae,Qe,Pt,Te,pe,Me,mt,bt.data):H.texSubImage3D(Re,ge,Ae,Qe,Pt,Te,pe,Me,mt,Xt,bt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ge,Ae,Qe,Te,pe,mt,Xt,bt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ge,Ae,Qe,bt.width,bt.height,mt,bt.data):H.texSubImage2D(H.TEXTURE_2D,ge,Ae,Qe,Te,pe,mt,Xt,bt);ve.pixelStorei(H.UNPACK_ROW_LENGTH,en),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ot),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,ns),ve.pixelStorei(H.UNPACK_SKIP_ROWS,jt),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,Ja),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Re),ve.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Ve.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ve.setTextureCube(w,0):w.isData3DTexture?Ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ve.setTexture2DArray(w,0):Ve.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){B=0,z=0,Z=null,ve.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}});function qh(r,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ar||e===Fa){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Ar)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ep=ks(()=>{an()});function Yc(r){let e=new Map,t=new Map,n=r.clone();return tp(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function tp(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)tp(r.children[n],e.children[n],t)}var Xh=ks(()=>{});var op={};Wu(op,{GLTFLoader:()=>Yi});function Uv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function St(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function Bv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),r.DefaultMaterial}function Ds(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hv(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function zv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gv(r){let e,t=r.extensions&&r.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yh(t.attributes):e=r.indices+":"+Yh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Yh(r.targets[n]);return e}function Yh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function _u(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function qv(r,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let h=_u(Lr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new C,c=new C;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=_u(Lr[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new ln;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function rp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=vu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Ye.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),ci(r,e),qv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Hv(r,e.targets,t):r})}var Yi,Je,Jh,Zh,$h,Qh,eu,tu,nu,iu,su,ru,au,ou,cu,lu,hu,uu,du,Jc,fu,ap,Ha,np,pu,mu,gu,bu,Zc,Ov,xu,Un,Lr,ip,sp,jh,vu,Ki,kv,Kh,Wv,yu,$c=ks(()=>{an();ep();Xh();Yi=class extends ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Jc(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jc(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(e);a=Di.resolveURL(l,this.path)}else a=Di.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new br(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ap){try{a[Je.KHR_BINARY_GLTF]=new pu(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new yu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new Zh;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new mu(s,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new gu;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new bu;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jh=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new se(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ii(h),l.distance=u;break;case"spot":l=new ys(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Zh=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let i=[];e.color=new se(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,st))}return Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(s,s)}return Promise.all(i)}},eu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},tu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},iu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new se(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],nn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,st)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},su=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new se().setRGB(s[0],s[1],s[2],nn),Promise.all(i)}},au=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new se().setRGB(s[0],s[1],s[2],nn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,st)),Promise.all(i)}},cu=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},lu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?vt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},hu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},uu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},du=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},fu=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let b=new Be,m=new C,p=new ke,x=new C(1,1,1),y=new Ti(g.geometry,g.material,f);for(let E=0;E<f;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&x.fromBufferAttribute(c.SCALE,E),y.setMatrixAt(E,b.compose(m,p,x));let _=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];y.instanceColor=new bn(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(_===null){let v=y.geometry;_=new at,_.name=v.name;for(let T in v.attributes)_.setAttribute(T,v.attributes[T]);for(let T in v.morphAttributes)_.morphAttributes[T]=v.morphAttributes[T];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let T of v.groups)_.addGroup(T.start,T.count,T.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let M=c[E];_.setAttribute(E,new bn(M.array,M.itemSize,M.normalized))}ut.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ap="glTF",Ha=12,np={JSON:1313821514,BIN:5130562},pu=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ha,s=new DataView(e,Ha),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===np.JSON){let l=new Uint8Array(e,Ha+a,o);this.content=n.decode(l)}else if(c===np.BIN){let l=Ha+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=vu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=vu[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Lr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(d)},o,l,nn,f)})})}},gu=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bu=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Zc=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,x=1-m,y=p-f+u;for(let _=0;_!==o;_++){let E=a[b+_+o],M=a[b+_+c]*h,v=a[g+_+o],T=a[g+_]*h;s[_]=x*E+y*M+m*v+p*T}return s}},Ov=new ke,xu=class extends Zc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Ov.fromArray(s).normalize().toArray(s),s}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ip={9728:Rt,9729:Ct,9984:sc,9985:Tr,9986:Cs,9987:Nn},sp={33071:cn,33648:rr,10497:zt},jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kv={CUBICSPLINE:void 0,LINEAR:ds,STEP:us},Kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Wv=new Be,yu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Uv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new Pi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new br(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ds(s,o,i),ci(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Di.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=jh[i.type],o=Lr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new et(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=jh[i.type],l=Lr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(x);y||(b=new l(o,p*d,i.count*d/h),y=new ps(b,d/h),t.cache.add(x,y)),m=new Vi(y,c,f%d/h,g)}else o===null?b=new l(i.count*c):b=new l(o,f,i.count*c),m=new et(b,c,g);if(i.sparse!==void 0){let p=jh.SCALAR,x=Lr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new x(a[1],y,i.sparse.count*p),M=new l(a[2],_,i.sparse.count*c);o!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,T=E.length;v<T;v++){let A=E[v];if(m.setX(A,M[v*c]),c>=2&&m.setY(A,M[v*c+1]),c>=3&&m.setZ(A,M[v*c+2]),c>=4&&m.setW(A,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return h.magFilter=ip[f.magFilter]||Ct,h.minFilter=ip[f.minFilter]||Nn,h.wrapS=sp[f.wrapS]||zt,h.wrapT=sp[f.wrapT]||zt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Lt(m);p.needsUpdate=!0,d(p)}),t.load(Di.resolveURL(f,s.path),b,void 0,g)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),ci(f,a),f.userData.mimeType=a.mimeType||Vv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new mr,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new pr,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){let u=i[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new se(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],nn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,st)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=xt);let h=s.alphaMode||Kh.OPAQUE;if(h===Kh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Kh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Mt){let u=s.emissiveFactor;o.emissive=new se().setRGB(u[0],u[1],u[2],nn)}return s.emissiveTexture!==void 0&&a!==Mt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,st)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),ci(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ds(i,u,s),u})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return rp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Gv(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=rp(new at,l,t),l.mode===Un.TRIANGLE_STRIP?f=f.then(d=>qh(d,Fa)):l.mode===Un.TRIANGLE_FAN&&(f=f.then(d=>qh(d,Ar))),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Bv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let b=h[d],m=a[d],p,x=l[d];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0){let y=s.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new Si(b,x):new we(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Un.LINES)p=new da(b,x);else if(m.mode===Un.LINE_STRIP)p=new gs(b,x);else if(m.mode===Un.LINE_LOOP)p=new fa(b,x);else if(m.mode===Un.POINTS)p=new pa(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&zv(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ci(p,s),m.extensions&&Ds(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Ds(i,u[0],s),u[0];let f=new rt;s.extensions&&Ds(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Fe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Be;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ms(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let E=f[y],M=d[y],v=g[y],T=b[y],A=m[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,M,v,T,A);if(R)for(let D=0;D<R.length;D++)p.push(R[D])}let x=new ti(s,void 0,p);return ci(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new C().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new fr:l.length>1?h=new rt:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ci(h,s),s.extensions&&Ds(n,h,s),s.matrix!==void 0){let u=new Be;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new rt;n.name&&(s.name=i.createUniqueName(n.name)),ci(s,n),n.extensions&&Ds(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?s.add(Yc(f)):s.add(f)}let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Jt||f instanceof Lt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ki[s.path]===Ki.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ki[s.path]){case Ki.weights:h=Ri;break;case Ki.rotation:h=Ln;break;case Ki.translation:case Ki.scale:h=Xn;break;default:n.itemSize===1?h=Ri:h=Xn;break}let u=i.interpolation!==void 0?kv[i.interpolation]:ds,f=this._getArrayFromAccessor(n);for(let d=0,g=c.length;d<g;d++){let b=new h(c[d]+"."+Ki[s.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_u(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ln?xu:Zc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var cp={};Wu(cp,{MeshoptDecoder:()=>Fr});var Fr,Qc=ks(()=>{Fr=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var E=0,y=0;y<p.length;++y)x[E++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,E)}function c(p,x,y,_,E,M,v){var T=p.exports.sbrk,A=_+3&-4,R=T(A*E),D=T(M.length),L=new Uint8Array(p.exports.memory.buffer);L.set(M,D);var U=x(R,_,E,D,M.length);if(U==0&&v&&v(R,A,E),y.set(L.subarray(R,R+_*E)),T(R-T(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),E=u.length;E<p;++E)u[E]=d(_);for(var E=p;E<u.length;++E)u[E].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function b(p,x,y,_,E){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(T,A){var R=new Uint8Array(y),D=++f;M.pending+=p,M.requests[D]={resolve:T,reject:A},M.object.postMessage({id:D,count:p,size:x,source:R,mode:_,filter:E},[R.buffer])})}function m(p){var x=p.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,y,_,E){c(s,s.exports.meshopt_decodeVertexBuffer,p,x,y,_,s.exports[l[E]])},decodeIndexBuffer:function(p,x,y,_){c(s,s.exports.meshopt_decodeIndexBuffer,p,x,y,_)},decodeIndexSequence:function(p,x,y,_){c(s,s.exports.meshopt_decodeIndexSequence,p,x,y,_)},decodeGltfBuffer:function(p,x,y,_,E,M){c(s,s.exports[h[E]],p,x,y,_,s.exports[l[M]])},decodeGltfBufferAsync:function(p,x,y,_,E){return u.length>0?b(p,x,y,h[_],l[E]):a.then(function(){var M=new Uint8Array(p*x);return c(s,s.exports[h[_]],M,p,x,y,s.exports[l[E]]),M})}}})()});an();an();$c();Qc();var nt={uDay:{value:new se(1,1,1)},uNight:{value:new se(0,0,0)},uTv:{value:new se(0,0,0)},uTvPos:{value:new C(5.4,1.5,.12)},uShade:{value:new se(0,0,0)},uCar:{value:0},uEnvD:{value:null},uEnvN:{value:null},uEnvMix:{value:new _e(1,0)},uEnvTwo:{value:1},uTime:{value:0},uProbe:{value:null},uPA:{value:new Ze},uPN:{value:new C(1,1,1)},uPY:{value:new Ze(0,1,2,3)},uProbeOn:{value:0},uBoxA:{value:new C(0,0,-.1)},uBoxB:{value:new C(11.5,3.2,7.5)},uEnvC:{value:new C(5.7,1.4,3)}},dp=`
uniform sampler2D uEnvD, uEnvN; uniform vec2 uEnvMix; uniform vec3 uBoxA, uBoxB, uEnvC; uniform float uEnvTwo;
vec3 roomReflect(vec3 P, vec3 R, float rough) {
  // bend the reflection to the room's walls (box projection), so it slides as it should when the view moves;
  // the map holds two rooms: the apartment below, the garage above
  float g = step(11.61, P.x) * uEnvTwo; vec3 A = uBoxA + vec3(11.72 * g, 0.0, 0.0), B = vec3(mix(uBoxB.x, 18.72, g), uBoxB.yz), C = uEnvC + vec3(9.5 * g, 0.0, 0.0);
  vec3 q = clamp(P, A + 0.02, B - 0.02);
  vec3 t = max((A - q) / R, (B - q) / R);
  vec3 D = normalize(q + R * min(t.x, min(t.y, t.z)) - C);
  vec2 uv = vec2(atan(D.x, -D.z) * 0.15915494 + 0.5, asin(clamp(D.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  if (uEnvTwo > 0.5) uv.y = uv.y * 0.484 + 0.008 + 0.5 * g;
  float lod = sqrt(rough) * 6.5;
  vec3 a = textureLod(uEnvD, uv, lod).rgb * uEnvMix.x + textureLod(uEnvN, uv, lod).rgb * uEnvMix.y;
  return a * a * 6.0;
}`,Xv=`
#include <common>
#include <shadowmap_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 _col, _ld, _ln; attribute vec2 uv1;
varying vec4 vCol; varying vec3 vLd, vLn, vN, vW; varying float vV; varying vec2 vUv0, vUv1;
void main() {
  vCol = _col; vLd = _ld.rgb; vLn = _ln.rgb; vV = _ld.a; vUv0 = uv; vUv1 = uv1;
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vW = worldPosition.xyz; vN = normalize(mat3(modelMatrix) * objectNormal);
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`,jv=`
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec4 vCol; varying vec3 vLd, vLn, vN, vW; varying float vV; varying vec2 vUv0, vUv1;
uniform sampler2D uDayT, uNightT; uniform float uDayMax, uNightMax, opacity, uShadowK; uniform vec3 uDay, uNight, uTv, uTvPos, uShade; uniform float uCar;
#ifdef TEX
uniform sampler2D map;
#endif
${dp}
void main() {
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  vec3 alb = vCol.rgb * vCol.rgb;
  #ifdef TEX
  alb *= texture2D(map, vUv0).rgb;
  #endif
  vec3 d = vV > 0.5 ? vLd : texture2D(uDayT, vUv1).rgb, n = vV > 0.5 ? vLn : texture2D(uNightT, vUv1).rgb;
  vec3 Ed = d * d * uDayMax * uDay, En = n * n * uNightMax * uNight;
  #ifdef USE_SHADOWMAP
  Ed *= mix(1.0, getShadowMask(), uShadowK * clamp(N.y * 0.6 + N.z * 0.35 + 0.35, 0.0, 1.0));
  #endif
  vec3 E = Ed + En;
  // the television throws its light into the room
  vec3 L = uTvPos - vW; float r2 = dot(L, L); E += uTv * max(0.0, dot(N, L) * inversesqrt(r2)) * max(0.0, L.z < 0.0 ? -L.z * inversesqrt(r2) : 0.0) / (1.6 + r2 * 0.45);
  float nv = clamp(dot(N, V), 0.0, 1.0), rough = vCol.a, f5 = pow(1.0 - nv, 5.0);
  vec3 col;
  float lum = dot(E, vec3(0.3, 0.5, 0.2)), a = opacity;
  #if defined(METAL)
  col = alb * (E * 0.18 + roomReflect(vW, reflect(-V, N), rough) * (0.55 + 0.45 * min(1.0, lum * 2.0)));
  #else
  col = alb * E;
  #ifdef SHEEN
  col += alb * E * pow(1.0 - nv, 2.5) * 0.55 + E * f5 * 0.05;
  #else
  float gloss = 1.0 - rough;
  if (gloss > 0.25) {
    float F = 0.04 + (gloss * 0.9 - 0.04) * f5;
    // dark corners do not mirror the bright room as strongly as open surfaces do
    col += roomReflect(vW, reflect(-V, N), rough) * F * clamp(lum * 1.6, 0.12, 1.0);
  }
  #endif
  #endif
  #if defined(PAINT) || defined(GLASS) || defined(LENS)
  // lacquer and glass: a clear, sharp mirror on top of the colour, stronger toward grazing angles
  vec3 mir = roomReflect(vW, reflect(-V, N), 0.004) * clamp(lum * 1.8, 0.42, 1.0); float fr = 0.055 + 0.90 * f5;
  col = alb * E * 0.9 + mir * fr;
  #ifdef PAINT
  col += roomReflect(vW, reflect(-V, N), 0.45) * 0.010;                                       // the soft depth under the lacquer
  #endif
  #ifdef GLASS
  a *= clamp(0.60 + fr, 0.0, 1.0);
  #endif
  #ifdef LENS
  float red = step(vCol.g, 0.55); a *= clamp(mix(0.08, 0.55, red) + fr * 1.2, 0.0, 1.0); col += alb * red * uCar * 0.9;
  #endif
  #endif
  #ifdef BOTTLE
  // coloured glass: deep and dark where it curves away, lit through in the middle, with a sharp gloss on it
  col = alb * E * (0.16 + 0.62 * pow(nv, 1.6)) + alb * alb * E * 0.55 * smoothstep(0.55, 1.0, nv) + roomReflect(vW, reflect(-V, N), 0.03) * (0.07 + 0.9 * f5) * clamp(lum * 1.4, 0.25, 1.2);
  #endif
  #ifdef WINDOW
  // a house window in the evening: the garden mirrored in the pane, and a warm lit room behind it
  float cx = vW.x < 6.4 ? 4.7 : 8.2, hw = vW.x < 6.4 ? 0.75 : 0.95, q = abs(vW.x - cx) / hw, up = (vW.y - 0.98) / 1.18;
  vec3 room = mix(vec3(0.34, 0.17, 0.065), vec3(1.0, 0.62, 0.27), exp(-pow((vW.x - cx - 0.25) * 1.7, 2.0) - pow((up - 0.62) * 1.9, 2.0)));
  float fold = 0.80 + 0.20 * sin(vW.x * 95.0); vec3 rm = mix(room * 0.62, vec3(0.86, 0.66, 0.42) * fold * (0.45 + 0.35 * up), smoothstep(0.60, 0.64, q + 0.05 * sin(up * 3.0)));  // drawn curtains at the sides
  col = rm + roomReflect(vW, reflect(-V, N), 0.35) * (0.12 + 0.88 * f5);
  #endif
  #ifdef GLOW
  col = vCol.rgb * vCol.rgb * 1.35;
  #endif
  #ifdef CARLIGHT
  col = alb * (0.10 + E * 0.65) + mix(vec3(1.0, 0.94, 0.84), vec3(1.0, 0.05, 0.02), step(vCol.g, 0.55)) * uCar * 2.2;
  #endif
  #ifdef SHADE
  col = col * 0.8 + vCol.rgb * uShade;
  #endif
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function fp(r){let e={};r.map&&(e.TEX=""),r.cat==="metal"&&(e.METAL=""),(r.cat==="sheen"||r.cat==="fabric")&&(e.SHEEN=""),r.cat==="shade"&&(e.SHADE=""),r.cat==="glow"&&(e.GLOW=""),r.cat==="window"&&(e.WINDOW=""),r.cat==="bottle"&&(e.BOTTLE=""),r.cat==="paint"&&(e.PAINT=""),r.cat==="carglass"&&(e.GLASS=""),r.cat==="lens"&&(e.LENS=""),r.cat==="carlight"&&(e.CARLIGHT="");let t=r.cat==="carglass"||r.cat==="lens",n=new hn({vertexShader:Xv,fragmentShader:jv,defines:e,lights:!0,fog:!0,transparent:t,depthWrite:!t,side:r.cat==="leaf"||r.cat==="shade"||r.cat==="fabric"||r.cat==="sheen"?xt:xn,uniforms:Rr.merge([be.lights,be.fog])}),i=nt,s=1;return Object.assign(n.uniforms,{uDayT:{value:r.day},uNightT:{value:r.night},uDayMax:{value:r.dayMax},uNightMax:{value:r.nightMax},uShadowK:{value:r.shadowK??.5},uDay:i.uDay,uNight:i.uNight,uTv:i.uTv,uTvPos:i.uTvPos,uShade:i.uShade,uCar:i.uCar,uEnvD:i.uEnvD,uEnvN:i.uEnvN,uEnvMix:i.uEnvMix,uEnvTwo:i.uEnvTwo,uBoxA:i.uBoxA,uBoxB:i.uBoxB,uEnvC:i.uEnvC,opacity:{value:1},map:{value:r.map??null}}),Object.defineProperty(n,"opacity",{get:()=>s,set:a=>{s=a,n.uniforms?.opacity&&(n.uniforms.opacity.value=a)}}),n.clone=(()=>fp(r)),n}var Kv=`
uniform highp sampler3D uProbe; uniform vec4 uPA, uPY; uniform vec3 uPN; uniform float uProbeOn;
varying vec3 vPw;
vec3 probeLight(vec3 P, vec3 N) {
  float fx = clamp((P.x - uPA.x) * uPA.y, 0.0, uPN.x - 1.0), fz = clamp((P.z - uPA.z) * uPA.w, 0.0, uPN.z - 1.0);
  float y = clamp(P.y, uPY.x, uPY.w), fy = y < uPY.y ? (y - uPY.x) / (uPY.y - uPY.x) : y < uPY.z ? 1.0 + (y - uPY.y) / (uPY.z - uPY.y) : 2.0 + (y - uPY.z) / (uPY.w - uPY.z);
  vec3 u = (vec3(fx, fy, fz) + 0.5) / vec3(uPN.x, uPN.y * 4.0, uPN.z);
  vec3 a = texture(uProbe, u).rgb, bx = texture(uProbe, u + vec3(0.0, 0.25, 0.0)).rgb, by = texture(uProbe, u + vec3(0.0, 0.5, 0.0)).rgb, bz = texture(uProbe, u + vec3(0.0, 0.75, 0.0)).rgb;
  return max(vec3(0.0), a + bx * N.x + by * N.y + bz * N.z);
}
${dp}`,lp=new WeakSet;function Fi(r){if(lp.has(r)||!r.isMeshStandardMaterial)return r;lp.add(r);let e=r.onBeforeCompile,t=r.customProgramCacheKey?.bind(r);return r.onBeforeCompile=(n,i)=>{e?.call(r,n,i);let s=nt;Object.assign(n.uniforms,{uProbe:s.uProbe,uPA:s.uPA,uPN:s.uPN,uPY:s.uPY,uProbeOn:s.uProbeOn,uEnvD:s.uEnvD,uEnvN:s.uEnvN,uEnvMix:s.uEnvMix,uEnvTwo:s.uEnvTwo,uBoxA:s.uBoxA,uBoxB:s.uBoxB,uEnvC:s.uEnvC,uTv:s.uTv,uTvPos:s.uTvPos}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPw;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 pwT = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
pwT = instanceMatrix * pwT;
#endif
vPw = (modelMatrix * pwT).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTv, uTvPos;
`+Kv).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
      if (uProbeOn > 0.5) {
        vec3 nW = inverseTransformDirection(geometryNormal, viewMatrix);
        irradiance = probeLight(vPw, nW) * PI;
        vec3 tl = uTvPos - vPw; float t2 = dot(tl, tl); irradiance += uTv * PI * max(0.0, dot(nW, tl) * inversesqrt(t2)) / (1.2 + t2 * 0.40);
        #if defined( RE_IndirectSpecular )
        vec3 rW = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
        radiance += roomReflect(vPw, rW, material.roughness) * clamp(dot(irradiance, vec3(0.25)), 0.1, 1.0);
        #ifdef USE_CLEARCOAT
        clearcoatRadiance += roomReflect(vPw, inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix), 0.05) * clamp(dot(irradiance, vec3(0.3)), 0.15, 1.0);
        #endif
        #endif
      }`)},r.customProgramCacheKey=()=>(t?t():"")+"|lit"+(e?e.toString().length:0),r.needsUpdate=!0,r}function pp(r,e){Fi(r);let t=e.info.bedLM,n=e.lm.home;if(!t||!n)return;let i=r.onBeforeCompile;r.onBeforeCompile=(s,a)=>{i.call(r,s,a),Object.assign(s.uniforms,{uBedD:{value:n.day},uBedN:{value:n.night},uBedM:{value:new _e(e.info.dayMax,e.info.nightMax)},uBedU:{value:new C(t[0],t[1],t[2])},uBedV:{value:new C(t[3],t[4],t[5])},uDay:nt.uDay,uNight:nt.uNight}),s.fragmentShader=s.fragmentShader.replace("uniform vec3 uTv, uTvPos;","uniform vec3 uTv, uTvPos, uBedU, uBedV, uDay, uNight; uniform sampler2D uBedD, uBedN; uniform vec2 uBedM;").replace("irradiance = probeLight(vPw, nW) * PI;",`irradiance = probeLight(vPw, nW) * PI;
        vec3 bq = vec3(clamp(vPw.x, 0.88, 2.72), clamp(vPw.z, 0.12, 2.42), 1.0); vec2 buv = vec2(dot(uBedU, bq), dot(uBedV, bq));
        vec3 bd = texture2D(uBedD, buv).rgb, bn = texture2D(uBedN, buv).rgb;
        irradiance = mix(irradiance, min(bd * bd * uBedM.x * uDay + bn * bn * uBedM.y * uNight, vec3(1.22, 1.16, 1.08)) * PI * clamp(0.30 + 0.70 * dot(nW, vec3(0.10, 0.93, -0.36)), 0.0, 1.3), smoothstep(0.1, 0.75, nW.y));`)},r.customProgramCacheKey=()=>"quilt"}function za(r){r.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(Fi)})}var Mu=null;function Yv(r){if(Mu=r,nt.uProbeOn.value=r?1:0,!r)return;let e=r.x[2],t=r.y.length,n=r.z[2];nt.uPA.value.set(r.x[0],(e-1)/(r.x[1]-r.x[0]),r.z[0],(n-1)/(r.z[1]-r.z[0])),nt.uPN.value.set(e,t,n),nt.uPY.value.set(r.y[0],r.y[1],r.y[2],r.y[3]),nt.uProbe.value?.dispose();let i=new hr(new Uint16Array(e*t*4*n*4),e,t*4,n);i.format=fn,i.type=_n,i.minFilter=i.magFilter=Ct,i.wrapS=i.wrapT=i.wrapR=cn,nt.uProbe.value=i,Eu()}function Eu(){let r=Mu,e=nt.uProbe.value;if(!r||!e)return;let t=r.x[2],n=r.y.length,i=r.z[2],s=e.image.data,a=nt.uDay.value,o=nt.uNight.value,c=la.toHalfFloat,l=new Float32Array(12);for(let h=0;h<i;h++)for(let u=0;u<n;u++)for(let f=0;f<t;f++){let d=((h*n+u)*t+f)*12,g=[a.r,a.g,a.b],b=[o.r,o.g,o.b];for(let p=0;p<4;p++)for(let x=0;x<3;x++)l[p*3+x]=r.day[d+p*3+x]*g[x]+r.night[d+p*3+x]*b[x];let m=1;for(let p=0;p<3;p++)m=Math.min(m,.92*l[p]/(Math.hypot(l[3+p],l[6+p],l[9+p])+1e-5));for(let p=0;p<4;p++){let x=((h*(n*4)+(p*n+u))*t+f)*4,y=p?m:1;s[x]=c(l[p*3]*y),s[x+1]=c(l[p*3+1]*y),s[x+2]=c(l[p*3+2]*y),s[x+3]=c(1)}}e.needsUpdate=!0}var Ji=(r,e,t,n=8)=>new Promise((i,s)=>new Pi().load(r,a=>{a.colorSpace=e?st:yn,a.flipY=!1,t&&(a.wrapS=a.wrapT=zt),a.anisotropy=n,i(a)},void 0,()=>s(new Error("texture "+r)))),hp={wood:"wood",fabric:"fabric",sheen:"fabric",plaster:"plaster",concrete:"concrete",floor:"floor",atlas:"atlas",lawn:"lawn",marble:"marble",brick:"brick"},Jv={},el=null;async function Su(r,e,t,n="",i=!0,s=.5){let a=new Yi;a.setMeshoptDecoder(Fr);let o=p=>Jv[p]??=Ji(`${r}tex/${p}.webp${n}`,!0,p!=="atlas"),[c,l]=await Promise.all([a.loadAsync(`${r}${e}.glb${n}`),fetch(`${r}${e}.json${n}`).then(p=>p.json())]),h={};await Promise.all(t.map(async p=>{let[x,y]=await Promise.all([Ji(`${r}${p}_day.webp${n}`,!1,!1,2),i?Ji(`${r}${p}_night.webp${n}`,!1,!1,1):null]);!y&&!el&&(el=new qi(new Uint8Array([0,0,0,255]),1,1),el.needsUpdate=!0),h[p]={day:x,night:y??el}}));let u=new Set,f=[];c.scene.updateMatrixWorld(!0),c.scene.traverse(p=>{p.isMesh&&f.push(p)});let d=p=>p.userData.name||p.name;for(let p of f)u.add(d(p).split("|")[1]||d(p).split("|")[0]);let g={};await Promise.all([...u].map(async p=>{hp[p]&&(g[p]=await o(hp[p]))}));let b=new Map,m=new Map;for(let p of f){let x=d(p),[y,_]=x.split("|"),E=new we(p.geometry);if(E.name=x,p.matrixWorld.decompose(E.position,E.quaternion,E.scale),y.startsWith("dyn:")){let v=m.get(y.slice(4))??new rt;v.name=y.slice(4),m.set(v.name,v),E.material=Zv(_,g[_]??null),E.castShadow=E.receiveShadow=!0,v.add(E);continue}let M=h[y]?y:(p.geometry.boundingBox??(p.geometry.computeBoundingBox(),p.geometry.boundingBox)).clone().applyMatrix4(p.matrixWorld).min.x>11.55&&h.garage&&y!=="wallM"?"garage":t[0];E.material=fp({cat:_,map:g[_]??null,day:h[M].day,night:h[M].night,dayMax:l.dayMax,nightMax:l.nightMax,shadowK:s}),_==="glass"&&(E.visible=!1),E.receiveShadow=!0,E.castShadow=!1,E.matrixAutoUpdate=!1,E.updateMatrix(),b.set(x,E)}return{name:e,info:l,meshes:b,dyn:m,tex:g,lm:h,own:Object.values(h).flatMap(p=>i?[p.day,p.night]:[p.day])}}async function mp(r,e,t,n,i){let[s,a]=await Promise.all([Su(r,e,[e],t,!1,i),Ji(`${r}${e}_env.webp${t}`,!1,!1,1)]);return a.wrapS=zt,s.env=[a,a],await Promise.all(n.map(async o=>{s.tex[o]=await Ji(`${r}tex/${o}.webp${t}`,!0,!1,2),s.own.push(s.tex[o])})),s.own.push(a),s}function Ga(r,e,t,n,i){let s=nt;r.env&&(s.uEnvD.value=r.env[0],s.uEnvN.value=r.env[1]),s.uEnvTwo.value=e?1:0,s.uBoxA.value.set(...t),s.uBoxB.value.set(...n),s.uEnvC.value.set(...i),Yv(r.info.probes)}function gp(r,e,t,n){let i=Mu;if(!i)return 1;let s=i.x[2],a=i.y.length,o=i.z[2],c=(d,g)=>Math.max(0,Math.min(g,d)),l=c((r-i.x[0])/(i.x[1]-i.x[0])*(s-1),s-1),h=c((t-i.z[0])/(i.z[1]-i.z[0])*(o-1),o-1),u=e<.6?0:e<1.3?1:e<2?2:3,f=0;for(let[d,g]of[[Math.floor(l),1-l%1],[Math.min(s-1,Math.floor(l)+1),l%1]])for(let[b,m]of[[Math.floor(h),1-h%1],[Math.min(o-1,Math.floor(h)+1),h%1]]){let p=((b*a+u)*s+d)*12,x=y=>i.day[p+y*3]*.35+i.day[p+y*3+1]*.5+i.day[p+y*3+2]*.15;f+=g*m*(x(1)*n.x+x(2)*n.y+x(3)*n.z)}return f}var up=new Map;function Zv(r,e){let t=up.get(r);if(t)return t;let n=new dt({color:"#ffffff",map:e,metalness:r==="metal"?1:0,roughness:1,side:r==="leaf"||r==="sheen"||r==="fabric"?xt:xn});return n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 _col; varying vec4 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC = _col;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= vC.rgb * vC.rgb;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vC.a;")},n.customProgramCacheKey=()=>"dyn"+r,Fi(n),up.set(r,n),n}an();var Mn=11.5,$v=7,Qv=.22,Tt=Mn+Qv,On=Tt+$v,En=5.5;function Tu(r,e,t,n,i,s=0){return e.position.set(t,n,i),e.rotation.y=s*Math.PI/180,r.add(e),e}an();an();var Va=new C;function kn(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;Va.copy(e),Va[n]=0,Va.normalize();let l=.5*a/(a+o),h=1-Va.angleTo(r)/c;return Math.sign(Va[t])===1?h*l:o/(a+o)+l+l*(1-h)}var tl=class r extends Zt{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,h=new C(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,b=new C,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),d[x+0]=kn(b,l,"z","y",s,n),d[x+1]=1-kn(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),d[x+0]=1-kn(b,l,"z","y",s,n),d[x+1]=1-kn(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),d[x+0]=1-kn(b,l,"x","z",s,e),d[x+1]=kn(b,l,"z","x",s,n);break;case 3:b.set(0,-1,0),d[x+0]=1-kn(b,l,"x","z",s,e),d[x+1]=1-kn(b,l,"z","x",s,n);break;case 4:b.set(0,0,1),d[x+0]=1-kn(b,l,"x","y",s,e),d[x+1]=1-kn(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),d[x+0]=kn(b,l,"x","y",s,e),d[x+1]=1-kn(b,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var bp=new Map;function Zi(r,e={}){let t=`${r}|${JSON.stringify(e)}`,n=bp.get(t);if(!n){let i=e.clearcoat?vt:dt;n=new i({color:new se(r),roughness:e.rough??.78,metalness:e.metal??0}),e.clearcoat&&n instanceof vt&&(n.clearcoat=e.clearcoat,n.clearcoatRoughness=.06),e.emissive&&(n.emissive=new se(e.emissive),n.emissiveIntensity=e.ei??1),e.opacity!==void 0&&e.opacity<1&&(n.transparent=!0,n.opacity=e.opacity,n.depthWrite=e.opacity>.6),e.side!==void 0&&(n.side=e.side),e.env!==void 0&&(n.envMapIntensity=e.env),bp.set(t,n)}return n}function vp(r,e={}){return r.position.set(e.x??0,e.y??0,e.z??0),r.rotation.set(e.rx??0,e.ry??0,e.rz??0),e.s!==void 0&&r.scale.setScalar(e.s),(e.sx!==void 0||e.sy!==void 0||e.sz!==void 0)&&r.scale.set(e.sx??1,e.sy??1,e.sz??1),e.id&&(r.userData.id=e.id),r.traverse(t=>{t.isMesh&&(t.castShadow=e.cast??!0,t.receiveShadow=e.recv??!0)}),r}var xp=new Map;function _p(r,e){let t=xp.get(r);return t||(t=e(),xp.set(r,t)),t}function Wa(r,e,t,n,i=.08,s={}){let a=Math.min(i,r/2-.001,e/2-.001,t/2-.001),o=_p(`rb${r}|${e}|${t}|${a}`,()=>{let c=new tl(r,e,t,3,Math.max(.001,a));return c.translate(0,e/2,0),c});return vp(new we(o,n),s)}function $i(r,e,t,n={}){let i=_p(`p${r}|${e}`,()=>new rn(r,e));return vp(new we(i,t),{cast:!1,...n})}var Sn=class{constructor(e,t){this.w=e;this.h=t;this.canvas=document.createElement("canvas"),this.canvas.width=e,this.canvas.height=t;let n=this.canvas.getContext("2d");if(!n)throw new Error(`canvas ${e}x${t} unavailable (memory)`);this.ctx=n,this.tex=new In(this.canvas),this.tex.colorSpace=st,this.tex.anisotropy=4}w;h;canvas;ctx;tex;update(){this.tex.needsUpdate=!0}};function Nr(r,e={}){let t=new dt({map:r.tex,roughness:e.rough??.6,transparent:!!e.transparent});return e.emissive&&(t.emissive=new se("#ffffff"),t.emissiveMap=r.tex,t.emissiveIntensity=.9),t}var Qi=(r,e=900)=>`${e} ${r}px Rubik_900Black, Rubik, system-ui, sans-serif`;var Ur=typeof navigator<"u"&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),nl=null;function il(){if(nl)return nl;let r=128,e=document.createElement("canvas");e.width=e.height=r;let t=e.getContext("2d"),n=t.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return n.addColorStop(0,"rgba(0,0,0,0.5)"),n.addColorStop(.55,"rgba(0,0,0,0.22)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,r,r),nl=new In(e),nl}an();var Ls=84,sl=64,wu=.25,Fs=.05,e_=.042,Ns=.04,rl=class{constructor(e,t,n){this.b=e;this.top=this.topT=t;let i=(Ls+1)*(sl+1);this.pos=new Float32Array(i*3),this.col=new Float32Array(i*3);let s=new Float32Array(i*2),a=[];for(let c=0;c<sl;c++)for(let l=0;l<Ls;l++){let h=c*(Ls+1)+l,u=h+Ls+1;a.push(h,u,h+1,h+1,u,u+1)}this.geo.setIndex(a),this.geo.setAttribute("position",new et(this.pos,3)),this.geo.setAttribute("color",new et(this.col,3)),this.geo.setAttribute("uv",new et(s,2));let o=new vt({vertexColors:!0,roughness:.95,side:xt,map:n.tex.duvet,normalMap:n.tex.crumple,normalScale:new _e(.48,.48),sheen:.3,sheenRoughness:.8,sheenColor:new se("#fff4e2")});pp(o,n),this.mesh=new we(this.geo,o),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fnx=Math.ceil((e.x1-e.x0)/Ns)+1,this.fnz=Math.ceil((e.z1-e.z0)/Ns)+1,this.rebuild()}b;mesh;geo=new at;pos;col;top;topT;roll=.03;rollT=.03;field=null;fnx;fnz;dirty=!0;quiltColor=new se("#dfd8cb");sheetColor=new se("#ebe5da");setTop(e,t=.03){this.topT=e,this.rollT=t}drape(e){if(!e){this.field=null,this.dirty=!0;return}let{x0:t,z0:n,top:i}=this.b,s=this.fnx,a=this.fnz,o=new Float32Array(s*a).fill(-1);for(let f=0;f<e.length;f+=3){let d=Math.round((e[f]-t)/Ns),g=Math.round((e[f+2]-n)/Ns);if(d<0||g<0||d>=s||g>=a)continue;let b=g*s+d;e[f+1]>o[b]&&(o[b]=e[f+1])}let c=6,l=1.2*Ns,h=new Float32Array(s*a).fill(i);for(let f=0;f<a;f++)for(let d=0;d<s;d++){let g=i;for(let b=-c;b<=c;b++){let m=f+b;if(!(m<0||m>=a))for(let p=-c;p<=c;p++){let x=d+p;if(x<0||x>=s)continue;let y=o[m*s+x];if(y<0)continue;let _=y-Math.sqrt(p*p+b*b)*l;_>g&&(g=_)}}h[f*s+d]=g}let u=new Float32Array(s*a);for(let f=0;f<a;f++)for(let d=0;d<s;d++){let g=0,b=0;for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++){let x=f+m,y=d+p;x<0||x>=a||y<0||y>=s||(g+=h[x*s+y],b++)}u[f*s+d]=g/b}this.field=u,this.dirty=!0}heightAt(e,t){return this.height(e,t)}height(e,t){let{x0:n,z0:i,top:s}=this.b,a=s+e_;if(this.field){let o=Fe.clamp((e-n)/Ns,0,this.fnx-1.001),c=Fe.clamp((t-i)/Ns,0,this.fnz-1.001),l=Math.floor(o),h=Math.floor(c),u=o-l,f=c-h,d=this.fnx,g=this.field,b=g[h*d+l],m=g[h*d+l+1],p=g[(h+1)*d+l],x=g[(h+1)*d+l+1],y=(b*(1-u)+m*u)*(1-f)+(p*(1-u)+x*u)*f;a=Math.max(a,y+.028)}return a}update(e){let t=1-Math.exp(-e*5),n=Math.abs(this.topT-this.top)>.002||Math.abs(this.rollT-this.roll)>.001;return n&&(this.top+=(this.topT-this.top)*t,this.roll+=(this.rollT-this.roll)*t,this.dirty=!0),this.dirty&&this.rebuild(),n}rebuild(){this.dirty=!1;let{x0:e,x1:t,z1:n}=this.b,i=t-e,s=n-this.top+wu,a=i+2*wu,o=h=>{if(h<=0)return[0,0];let u=Fs*Math.PI/2;if(h<u){let f=h/Fs;return[Fs*Math.sin(f),Fs*(1-Math.cos(f))]}return[Fs,Fs+(h-u)]},c=this.geo.attributes.uv,l=.17;for(let h=0;h<=sl;h++){let u=h/sl,f=s*(u*u*.35+u*.65),d=this.top+f;for(let g=0;g<=Ls;g++){let b=-wu+g/Ls*a,m=e+b,p=d,x=0;if(b<0){let[L,U]=o(-b);m=e-L,x=U}else if(b>i){let[L,U]=o(b-i);m=t+L,x=U}if(d>n){let[L,U]=o(d-n);p=n+L,x=Math.max(x,U)}let y=this.height(Fe.clamp(m,e,t),Math.min(p,n))-x,_=f/l;_<1&&(y+=this.roll*Math.sin(Math.PI*Math.min(1,_*1.15))-(h===0?.012:0));let E=Math.sin(b*5.1+1.3*Math.sin(f*2.3))*Math.sin(f*4.3+.8*Math.sin(b*3.1)),M=Math.sin((b*.8+f)*9.7+2*Math.sin(b*2.2+1)),v=Math.sin((b-f*.6)*14.3+1.7*Math.sin(f*3.7)),T=_<1?_*_:1,A=Math.min(1,Math.max(0,x-Fs*.6)/.16);if(y+=(.0085*E+.0034*Math.max(0,M)*M+.0022*v)*T*(1-.6*A),A>0){let L=A*(.013*Math.sin(f*17+1.5*Math.sin(f*5))+.006*Math.sin(f*41));b<0?m-=L+.004:b>i&&(m+=L+.004),d>n&&(p+=A*(.014*Math.sin(b*15+1.2*Math.sin(b*6))+.006*Math.sin(b*37))+.004),y-=.01*A*Math.sin((b+f)*7)}let R=h*(Ls+1)+g;this.pos[R*3]=m,this.pos[R*3+1]=y,this.pos[R*3+2]=p;let D=_<1?this.sheetColor:this.quiltColor;this.col[R*3]=D.r,this.col[R*3+1]=D.g,this.col[R*3+2]=D.b,c.setXY(R,b*1.15,f*1.15)}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,c.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}dispose(){this.geo.dispose(),this.mesh.material.dispose()}};function al(r=.66,e=.42,t=.105,n=.016,i=.026,s=34,a=24){let o=[],c=[],l=[],h=[],u=g=>Math.sqrt(Math.max(0,1-g*g*g*g)),f=-i;for(let g of[!0,!1]){let b=o.length/3;for(let m=0;m<=a;m++)for(let p=0;p<=s;p++){let x=-Math.cos(Math.PI*p/s),y=-Math.cos(Math.PI*m/a),_=u(x)*u(y),E=g?f+n/2+(t-n/2)*_:f+n/2-n/2*Math.min(1,_*4),M=1-.075*(1-x*x),v=1-.055*(1-y*y),T=g?.006*_*Math.sin(x*5.2+1.1)*Math.sin(y*3.7+.4)+.0035*_*(1-_)*4*Math.sin(Math.atan2(y,x)*11):0;o.push(x*r/2*v,E+T,y*e/2*M),h.push(x*r*.9,y*e*.9),l.push(g?1:0)}for(let m=0;m<a;m++)for(let p=0;p<s;p++){let x=b+m*(s+1)+p,y=x+1,_=x+s+1,E=_+1;g?c.push(x,_,y,y,_,E):c.push(x,y,_,y,E,_)}}let d=new at;return d.setAttribute("position",new tt(o,3)),d.setAttribute("uv",new tt(h,2)),d.setIndex(c),d.computeVertexNormals(),d.userData.rest=Float32Array.from(o),d.userData.dentK=Float32Array.from(l),d.userData.fine=!0,d}function Or(r,e,t=.03,n=.13){let i=r.geometry,s=i.userData.rest;if(!s)return;let a=i.userData.dentK,o=i.attributes.position,c=o.array;if(!e)c.set(s);else{let l=r.worldToLocal(e.clone());for(let h=0;h<o.count;h++){let u=s[h*3],f=s[h*3+1],d=s[h*3+2],g=Math.hypot(u-l.x,d-l.z)/n,b=g<1?(1-g*g)*(1-g*g):0,m=a?a[h]:Fe.clamp((f+.04)/.12,0,1);c[h*3]=u,c[h*3+1]=f-t*b*m,c[h*3+2]=d}}o.needsUpdate=!0,i.computeVertexNormals()}function yp(r,e,t,n=!1){let i=r.geometry,s=i.attributes.position,a=n?i.userData.rest:s.array,o=new Es(new C(e,5,t),new C(0,-1,0)),c=new we(new at,r.material);c.geometry.setAttribute("position",new et(Float32Array.from(a),3)),c.geometry.setIndex(i.index),c.matrixWorld.copy(r.matrixWorld);let l=o.intersectObject(c,!1)[0];return c.geometry.dispose(),l?l.point.y:null}var Us=[2.35,3.3],qa=null;function t_(){if(qa)return qa;let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d");if(e){let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,222,170,0.95)"),t.addColorStop(.18,"rgba(255,205,140,0.45)"),t.addColorStop(.5,"rgba(255,180,110,0.12)"),t.addColorStop(1,"rgba(255,170,100,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}return qa=new In(r),qa.colorSpace=st,qa}function n_(){let r=new rt,e=Zi("#26262b",{rough:.42,metal:.35}),t=[[.001,.004],[.105,.004],[.114,.008],[.128,.044],[.131,.046],[.134,.044],[.12,.004],[.108,0],[.001,0]].map(([a,o])=>new _e(a,o));r.add(new we(new xs(t,44),Zi("#26262b",{rough:.42,metal:.35,side:xt})));let n=new rt;n.add(Wa(.018,.009,.07,e,.004,{y:-.006,z:.03})),n.add(Wa(.027,.02,.14,Zi("#6d4630",{rough:.5}),.009,{y:-.011,z:.13})),n.position.set(0,.044,.125),n.rotation.set(.18,.5,0),n.rotation.order="YXZ",r.add(n);let i=new ut;i.position.set(0,0,.17),n.add(i);let s=new we(new xs([[.001,0],[.07,0],[.08,.008],[.079,.018],[.066,.026],[.001,.029]].map(([a,o])=>new _e(a,o)),26),new dt({color:"#7a3f22",roughness:.7}));return s.position.y=.008,s.visible=!1,r.add(s),{pan:r,food:s,handle:i}}function Mp(r){let e=new rt,t={},n=[],i=[],s=[],a={x:Tt+3.65,z:3},o=new rt;o.position.set(a.x,0,a.z),e.add(o);let c={};for(let[re,k]of r.meshes){k.layers.set(1),k.userData.baked=!0;let ne=re.split("|")[0];if(ne==="wallL"&&(k.userData.wallX=-.11),ne==="wallM"&&(k.userData.wallX=Mn+.11),ne==="wallR"&&(k.userData.wallX=On+.11),ne.startsWith("hide_")&&(c[ne.slice(5)]??=[]).push(k),ne==="car"){k.userData.m0??=k.matrix.clone(),k.matrix.copy(k.userData.m0).premultiply(new Be().makeTranslation(-a.x,0,-a.z)),o.add(k);continue}e.add(k)}let l=new Mt,h=(re,k,ne)=>{let Se=new we(new Zt(ne[0]-k[0],ne[1]-k[1],ne[2]-k[2]),l);Se.position.set((k[0]+ne[0])/2,(k[1]+ne[1])/2,(k[2]+ne[2])/2),Se.visible=!1,re&&(Se.userData.id=re),e.add(Se)};h(null,[-.3,-.2,-.3],[On+.3,0,En+.1]);for(let[re,[k,ne]]of Object.entries(r.info.ids))re!=="nightstand"&&h(re,k,ne);let u={day:r.tex.view_day,dusk:r.tex.view_dusk,night:r.tex.view_night},f=new Mt({map:u.day,toneMapped:!1});for(let[re,k,ne,Se]of[[.98,2.62,1.36,2.46],[8.74,9.98,1.14,2.36],[3.66,4.44,.04,2.38],[Tt+3.6,Tt+5.3,1.6,2.38]]){let Ue=k-re+.5,ft=Se-ne+.45,lt=(re+k)/2,Wt=(ne+Se)/2-.1,gt=new rn(Ue,ft),Qt=gt.attributes.uv;for(let Ot=0;Ot<Qt.count;Ot++)Qt.setXY(Ot,(lt+(Qt.getX(Ot)-.5)*Ue)/19,1-(Wt+(Qt.getY(Ot)-.5)*ft+.4)/3.3);let wt=new we(gt,f);wt.position.set(lt,Wt,-.42),wt.layers.set(1),e.add(wt)}let d=(re,k,ne,Se,Ue=1)=>{let ft=new Ii("#ffd49a",0,.01);ft.visible=!1,ft.position.set(re,k,ne),e.add(ft),i.push(ft);let lt=new $n(new Ei({map:t_(),color:"#ffd9a6",transparent:!0,opacity:0,depthWrite:!1,blending:Ts,toneMapped:!1}));lt.position.set(re,k,ne+.02),lt.scale.setScalar(Se),lt.visible=!1,lt.raycast=()=>{},e.add(lt),s.push({light:ft,halo:lt,max:2.2,k:Ue})};d(.4,.79,.23,.95),d(3.2,.79,.23,.95),d(6.66,1.5,.42,1.5),d(9.81,.98,3.74,.6),d(7.46,1.2,.27,.45,.8);let g=1.8,b=1.74,m=.52,p=r.tex.crumple,x=[];for(let re of[-1,1]){let k=new we(al(),new vt({color:re<0?"#e9e4da":"#e3dccf",roughness:.95,normalMap:p,normalScale:new _e(.55,.55),sheen:.35,sheenRoughness:.8,sheenColor:new se("#fff4e2")}));k.position.set(g+re*.43,m+.026,.42),k.castShadow=k.receiveShadow=!0,e.add(k),x.push(k)}let y={x0:g-b/2,x1:g+b/2,z0:.13,z1:2.33,top:m,pillows:x};h("bed",[y.x0,.1,0],[y.x1,.62,y.z1]),n.push({x0:.88,x1:2.72,z0:0,z1:2.4}),t.sleep={x:g+.43,y:m,z:.45,face:0,pose:"sleep"};for(let re of[.33,3.27])n.push({x0:re-.3,x1:re+.3,z0:0,z1:.55});n.push({x0:0,x1:.66,z0:3.55,z1:4.95}),t.wardrobe={x:1.05,z:4.25,face:-90},n.push({x0:4.52,x1:6.28,z0:0,z1:.55});let _=new Sn(512,288),E=(re,k,ne)=>{let Se=Nr(re,{emissive:!0,rough:.12});Se.color.set("#111114"),Se.emissiveIntensity=1.15,Fi(Se);let Ue=$i(k,ne,Se,{cast:!1});return Ue.receiveShadow=!1,Ue},M=E(_,1.46,.82);M.position.set(5.4,1.51,.0608),M.userData.id="tv",e.add(M),n.push({x0:4.36,x1:6.44,z0:3.78,z1:4.8}),t.couch={x:5.4,y:.493,z:4.25,face:180,pose:"sit"},n.push({x0:4.75,x1:6.05,z0:1.98,z1:2.66}),n.push({x0:3.72,x1:4.2,z0:4.42,z1:4.95}),n.push({x0:6.48,x1:6.84,z0:.24,z1:.6}),n.push({x0:7.18,x1:8.62,z0:0,z1:.75});let v=new Sn(512,300),T=E(v,.735,.43);T.position.set(7.9,.775+.238+.2275,.2135),T.userData.id="desk",e.add(T),t.keys={x:7.9,y:.795,z:.6,face:180},t.mouse={x:8.32,y:.8,z:.6,face:180};let A=re=>{let k=r.dyn.get(re);if(!k)throw new Error("home.glb: no "+re);return k.clone(!0)},R=Tu(e,A("chair"),7.9,0,.98,180);R.userData.id="desk",t.desk={x:7.9,y:.49,z:.98,face:180,pose:"type",seat:R,pull:.42},n.push({x0:8.7,x1:11.4,z0:0,z1:.68}),t.kitchen={x:10.21,z:1,face:180,pose:"cook"};let{pan:D,food:L,handle:U}=n_(),P=new rt;P.position.set(10.39,0,.32),D.position.set(-.18,.915,.12);let F=new we(new bs(.075,36),new dt({color:"#170c0b",emissive:"#ff3b1a",emissiveIntensity:0,roughness:.5}));F.rotation.x=-Math.PI/2,F.position.set(-.18,.9118,.12),P.add(D,F),P.userData.id="stove",e.add(P);let B={pan:D,food:L,burner:F,handle:U};n.push({x0:10.78,x1:11.5,z0:1.2,z1:1.9}),t.fridge={x:10.2,z:1.55,face:90};let z=Tu(e,A("stool"),9.6,0,4.62,0);z.userData.id="eat",n.push({x0:9.1,x1:10.1,z0:3.4,z1:4.4}),h("eat",[9.15,0,3.45],[10.05,.8,4.35]),t.eat={x:9.6,y:.49,z:4.62,face:180,pose:"sit",seat:z,pull:.36};let Z=new we(new xs([[.001,.006],[.07,.006],[.118,.017],[.121,.0155],[.075,.001],[.001,0]].map(([re,k])=>new _e(re,k)),56),Zi("#f6f1e7",{rough:.25,side:xt}));Z.position.set(9.6,.7645,4.02),Z.castShadow=!1,e.add(Z),t.plate={x:9.6,y:.78,z:4.02,face:0},n.push({x0:10.84,x1:11.5,z0:4.5,z1:5.5});let G=A("door");G.position.set(Mn-.05,0,Us[0]+.02),G.userData.id="door",e.add(G),n.push({x0:Mn-.98,x1:Mn-.1,z0:Us[0],z1:Us[0]+.05}),t.doorA={x:Mn-.55,z:(Us[0]+Us[1])/2,face:90},t.doorG={x:Tt+.55,z:(Us[0]+Us[1])/2,face:-90},n.push({x0:Tt+1.4,x1:Tt+5.9,z0:2,z1:4}),t.car={x:Tt+3.4,y:.35,z:2.7,face:90,pose:"drive"},t.carDoor={x:Tt+3.75,z:1.5,face:0};let te=r.dyn.get("slat").children.map(re=>{let k=re,ne=new Ti(k.geometry,k.material,11);return ne.userData.base=k.matrix.clone(),k.updateMatrix(),ne.userData.base.copy(k.matrix),ne.receiveShadow=!0,ne.castShadow=!1,ne.frustumCulled=!1,e.add(ne),ne}),Ee=re=>{let k=new Be;for(let ne of te){for(let Se=0;Se<11;Se++){let Ue=.02+Se*.205+re*1.05;k.makeTranslation(On-.02,Ue<2.1?Math.min(Ue,2.08):-50,2.8).multiply(ne.userData.base),ne.setMatrixAt(Se,k)}ne.instanceMatrix.needsUpdate=!0}};Ee(0),t.smoke={x:On-.8,z:2.8,face:90},n.push({x0:Tt+.7,x1:Tt+2.7,z0:0,z1:.8},{x0:On-1.75,x1:On,z0:0,z1:.6},{x0:Tt+3,x1:Tt+3.8,z0:.15,z1:.95},{x0:Tt,x1:Tt+.62,z0:3.3,z1:5.3},{x0:Tt,x1:Tt+.5,z0:1.3,z1:1.8});let Le={},j=(re,k,ne,Se,Ue,ft=0)=>(k.userData.id=re,k.visible=!1,k.position.set(ne,Se,Ue),k.rotation.y=ft,Le[re]=k,e.add(k),k);j("plant",A("u_plant"),4.05,0,.46),j("piggy",A("u_piggy"),7.36,.775,.44,-.6);{let re=A("u_monitor"),k=new Sn(256,160);k.ctx.fillStyle="#101a2e",k.ctx.fillRect(0,0,256,160),k.ctx.strokeStyle="#ffc933",k.ctx.lineWidth=4,k.ctx.beginPath();for(let Se=0;Se<256;Se+=12)k.ctx.lineTo(Se,120-Se*.3+Math.sin(Se/18)*12);k.ctx.stroke(),k.update();let ne=E(k,.58,.36);ne.position.set(0,.41,.0105),re.add(ne),j("monitor",re,8.43,.775,.2,-.42)}{let re=new Sn(512,380),k=re.ctx;k.fillStyle="#fffaf0",k.fillRect(0,0,512,380),k.strokeStyle="#c9a24a",k.lineWidth=10,k.strokeRect(22,22,468,336),k.lineWidth=2,k.strokeRect(36,36,440,308),k.fillStyle="#2b1b6e",k.font=Qi(54),k.textAlign="center",k.fillText("DIPLOMA",256,140),k.font=Qi(27,600),k.fillText("Practical Engineer \xB7 Electronics",256,200),k.fillStyle="#b5342b",k.beginPath(),k.arc(256,288,32,0,7),k.fill(),re.update();let ne=new rt;ne.add(Wa(.56,.44,.03,Zi("#5e3d28",{rough:.45}),.006)),ne.add($i(.51,.385,Nr(re,{rough:.7}),{y:.22,z:.0165})),j("diploma",ne,3.2,1.42,.02)}j("sofa",A("u_sofa"),3.4,0,3,Math.PI/2),j("tv",A("u_tv"),4.88,.62,.3);{let re=A("u_aquarium"),k=new we(new Zt(.64,.38,.34),new vt({color:"#8fdcff",transparent:!0,opacity:.32,roughness:.04,emissive:"#2aa7d8",emissiveIntensity:.18}));k.position.y=.52+.19,re.add(k);for(let ne=0;ne<4;ne++){let Se=new we(new Qn(.026,14,10),Zi(["#ff922b","#ffd43b","#f06595","#4dabf7"][ne],{rough:.3,emissive:"#331100",ei:.2}));Se.scale.set(1.7,1,.55),Se.position.set(-.2+ne*.13,.66+ne%2*.12,0),Se.name="fish",re.add(Se)}j("aquarium",re,.24,0,2.98,Math.PI/2)}let fe=new Sn(512,288);{let re=new rt;re.add(Wa(1.25,.72,.035,Zi("#19181d",{rough:.35}),.008));let k=E(fe,1.215,.685);k.position.set(0,.36,.0185),re.add(k),j("wallscreen",re,7.9,1.5,.03)}j("trophy",A("u_trophy"),4.72,.62,.3);{let re=new Sn(1024,256),k=re.ctx;k.font=Qi(150),k.textAlign="center",k.textBaseline="middle",k.shadowColor="#19d3a2",k.shadowBlur=36,k.fillStyle="#c8fff0",k.fillText("CLOCK IN",512,128),re.update();let ne=new rt;ne.add($i(1.2,.3,new Mt({map:re.tex,transparent:!0,toneMapped:!1,depthWrite:!1}),{y:0,cast:!1})),j("neon",ne,5.4,2.2,.03)}let xe=re=>{for(let[k,ne]of Object.entries(Le))ne.visible=re.has(k);for(let[k,ne]of Object.entries(c))for(let Se of ne)Se.visible=!re.has(k)},Ie=()=>{let re=[];for(let k of Object.values(Le)){if(!k.visible)continue;let ne=new Gt().setFromObject(k);ne.isEmpty()||ne.min.y>.3||ne.max.y<.15||re.push({x0:ne.min.x+.05,x1:ne.max.x-.05,z0:ne.min.z+.05,z1:ne.max.z-.05})}return re},ce="",Ne=re=>{re!==ce&&(ce=re,f.map=u[re],f.needsUpdate=!0)};return nt.uTvPos.value.set(5.4,1.5,.12),e.traverse(re=>{let k=re;if(!(!k.isMesh||k.userData.baked))for(let ne of Array.isArray(k.material)?k.material:[k.material])ne!==f&&ne!==l&&Fi(ne)}),{root:e,spots:t,tv:_,monitor:v,lamps:i,car:o,paintCar:()=>{},setTime:Ne,blocks:n,setUnlocked:xe,wallscreen:fe,bed:y,glows:s,door:G,setRoll:Ee,stove:B,unlockBlocks:Ie}}an();Xh();an();$c();Qc();var Ep={polo:{normal:"pique_n",tile:.04,bump:.75,rough:.92,sheen:.5,stitch:[.02,0,.3]},tee:{normal:"jersey_n",tile:.04,bump:.38,rough:.95,sheen:.5,stitch:[.019,.023,.28]},longsleeve:{normal:"jersey_n",tile:.04,bump:.38,rough:.95,sheen:.5,stitch:[.019,.023,.28]},tank:{normal:"jersey_n",tile:.046,bump:.45,rough:.95,sheen:.4,stitch:[.019,.023,.28]},hoodie:{normal:"fleece_n",tile:.16,bump:.5,rough:1,sheen:.8,stitch:[.004,.009,.25]},jeans:{normal:"denim_n",tile:.055,bump:.7,map:"denim",mapTile:.16,rough:.88,sheen:.15,stitch:[.013,0,1],thread:"#a87842"},chinos:{normal:"twill_n",tile:.05,bump:.5,rough:.9,sheen:.25,stitch:[.03,0,.22]},shorts:{normal:"twill_n",tile:.05,bump:.5,rough:.9,sheen:.25,stitch:[.03,0,.22]},joggers:{normal:"fleece_n",tile:.16,bump:.4,rough:1,sheen:.6,stitch:[.004,0,.2]}},ol=class{constructor(e,t){this.base=e;this.q=t}base;q;g=new Map;busy=new Map;tex=new Map;shoe=null;shoeP=null;has(e,t){return!!this.shoe&&t.every(n=>this.g.has(e+"_"+n))}load(e,t){return this.shoeP||=this.fetchShoe().catch(n=>{throw this.shoeP=null,n}),Promise.all([this.shoeP,...t.map(n=>{let i=e+"_"+n;if(this.g.has(i))return Promise.resolve();let s=this.busy.get(i);if(!s){let a=Ep[n];s=Promise.all([this.fetch(i),this.texture(a.normal,!1),a.map?this.texture(a.map,!0):null]).then(()=>{this.busy.delete(i)},o=>{throw this.busy.delete(i),new Error("clothes: "+i+" "+(o?.message||o))}),this.busy.set(i,s)}return s})]).then(()=>{})}async texture(e,t){if(this.tex.has(e))return;let n=await new Pi().loadAsync(`${this.base}tex/${e}.webp${this.q}`);n.wrapS=n.wrapT=zt,n.anisotropy=8,n.colorSpace=t?st:yn,this.tex.set(e,n)}async fetchShoe(){let e=new Yi;e.setMeshoptDecoder(Fr);let t=await e.loadAsync(`${this.base}shoe.glb${this.q}`);t.scene.updateMatrixWorld(!0),t.scene.traverse(n=>{let i=n;if(!i.isMesh)return;let s=new at,a=i.geometry.attributes.position,o=a.count,c=new Float32Array(o*3),l=new C;for(let h=0;h<o;h++)l.fromBufferAttribute(a,h).applyMatrix4(i.matrixWorld).toArray(c,h*3);s.setAttribute("position",new et(c,3)),s.setAttribute("normal",i.geometry.attributes.normal),s.setAttribute("_c",i.geometry.attributes._c),s.setIndex(i.geometry.index),this.shoe=s})}async fetch(e){let t=new Yi;t.setMeshoptDecoder(Fr);let n=await t.loadAsync(`${this.base}cl_${e}.glb${this.q}`),i=null,s="";n.scene.updateMatrixWorld(!0),n.scene.traverse(A=>{A.isMesh&&(i=A),typeof A.userData.hid=="string"&&(s=A.userData.hid)});let a=i.geometry,o=i.matrixWorld,c=a.attributes.position.count,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),f=new Uint16Array(c*4),d=new Float32Array(c*4),g=new Float32Array(c*4),b=new C,m=a.attributes.position,p=a.attributes.normal,x=a.attributes._uv,y=a.attributes._j,_=a.attributes._w,E=a.attributes._e;for(let A=0;A<c;A++){b.fromBufferAttribute(m,A).applyMatrix4(o).toArray(l,A*3),b.fromBufferAttribute(p,A).normalize().toArray(h,A*3),u[A*2]=x.getX(A)*4,u[A*2+1]=x.getY(A)*4;for(let R=0;R<4;R++)f[A*4+R]=y.getComponent(A,R),d[A*4+R]=_.getComponent(A,R),g[A*4+R]=E.getComponent(A,R)}let M=new at;M.setAttribute("position",new et(l,3)),M.setAttribute("normal",new et(h,3)),M.setAttribute("uv",new et(u,2)),M.setAttribute("skinIndex",new et(f,4)),M.setAttribute("skinWeight",new et(d,4)),M.setAttribute("aE",new et(g,4)),M.setIndex(a.index);let v=Uint8Array.from(atob(s),A=>A.charCodeAt(0)),T=new Uint8Array(v.length*8);for(let A=0;A<T.length;A++)T[A]=v[A>>3]>>7-(A&7)&1;this.g.set(e,{geo:M,hides:T})}tuck(e,t){let n=t.attributes.position,i=e.attributes.position,s=e.attributes.normal,a=new Float32Array(i.array),o=1/0;for(let l=0;l<n.count;l++)Math.abs(n.getX(l))<.2&&(o=Math.min(o,n.getY(l)));for(let l=0;l<i.count;l++){let h=.016*Fe.smoothstep(i.getY(l),o-.004,o+.03);h>0&&(a[l*3]-=s.getX(l)*h,a[l*3+2]-=s.getZ(l)*h)}let c=new at;for(let[l,h]of Object.entries(e.attributes))c.setAttribute(l,l==="position"?new et(a,3):h);return c.setIndex(e.index),c}wear(e,t,n,i,s){let a=this.g.get(t+"_"+n),o=s?this.tuck(a.geo,this.g.get(t+"_"+s).geo):a.geo,c=Ep[n],l=this.tex.get(c.normal).clone();l.repeat.set(1/c.tile,1/c.tile);let h=c.map?this.tex.get(c.map).clone():null;h&&h.repeat.set(1/c.mapTile,1/c.mapTile);let u=new se(i),f=u.r*.3+u.g*.6+u.b*.1<.04,d=new vt({color:u,map:h,normalMap:l,normalScale:new _e(c.bump,c.bump),roughness:c.rough,sheen:c.sheen,sheenRoughness:.75,sheenColor:u.clone().lerp(new se("#ffffff"),.55),side:xt}),g={value:new Ze(c.stitch[0],c.stitch[1]||-1,c.stitch[2],f?1:0)},b={value:new se(c.thread||"#000000")},m=n==="jeans";d.onBeforeCompile=x=>{x.uniforms.uS=g,x.uniforms.uT=b,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aE; varying vec4 vE; varying vec2 vFab;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE = aE; vFab = uv;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec4 uS; uniform vec3 uT; varying vec4 vE; varying vec2 vFab; float gBtn = 0.0;
          // a sewn row at distance d from an edge, w metres wide, in little stitches
          float row(float x, float d, float w) { float f = max(fwidth(x), 1e-5); return (1.0 - smoothstep(w * 0.5, w * 0.5 + f, abs(x - d))) * min(1.0, w / f); }`).replace("#include <map_fragment>",`#include <map_fragment>
          {
            float eh = vE.x / 255.0 * 0.05, en = vE.y / 255.0 * 0.05, code = vE.z, mt = floor(code / 16.0 + 0.02), kd = code - mt * 16.0;
            float ao = min(1.0, vE.w / 127.5), wear = max(0.0, vE.w / 127.5 - 1.0);
            float dash = smoothstep(0.30, 0.42, abs(fract((vFab.x + vFab.y) * 210.0) - 0.5) * 2.0 + clamp(fwidth(vFab.x + vFab.y) * 210.0 - 0.6, 0.0, 1.0));
            float st = 0.0;
            if (eh < 0.045) st = max(row(eh, uS.x, 0.0011), uS.y > 0.0 ? row(eh, uS.y, 0.0011) : 0.0);
            if (kd > 0.5 && kd < 1.5) st = max(st, row(en, 0.0045, 0.0011));
            if (kd > 1.5 && kd < 2.5 && en < 0.04) { ${m?"st = max(st, row(en, 0.0040, 0.0010) * 0.38);":"st = max(st, row(en, 0.0035, 0.0010) * 0.7);"} diffuseColor.rgb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0004, 0.0014 + fwidth(en), en)); }
            st *= dash;
            ${m?"diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 2.6 + 0.05, vec3(0.42, 0.50, 0.60), 0.35), clamp(wear * 1.5, 0.0, 0.8)); diffuseColor.rgb = mix(diffuseColor.rgb, uT, st * 0.9);":"diffuseColor.rgb = mix(diffuseColor.rgb, uS.w > 0.5 ? diffuseColor.rgb * 1.8 + 0.012 : diffuseColor.rgb * 0.55, st * uS.z * 2.2);"}
            if (mt > 0.5 && mt < 1.5) { float r = vFab.x / 0.0036, k = clamp(1.4 - fwidth(r) * 1.6, 0.0, 1.0); diffuseColor.rgb *= 1.0 - k * 0.30 * smoothstep(0.15, 0.95, abs(fract(r) - 0.5) * 2.0); }
            if (mt > 1.5 && mt < 2.5) { gBtn = 1.0; diffuseColor.rgb = mix(vec3(0.80, 0.78, 0.73), diffuseColor.rgb, 0.22); }
            diffuseColor.rgb *= mix(0.30, 1.0, pow(ao, 1.25));
            if (!gl_FrontFacing) diffuseColor.rgb *= 0.55;
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.28, gBtn);`)},d.customProgramCacheKey=()=>"cloth"+(m?"j":"")+(h?"m":"");let p=new Si(o,d);return p.bind(e.skeleton,e.bindMatrix),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,p}cover(e,t,n){let i=e.geometry,s=i.index,a=n.map(x=>this.g.get(t+"_"+x).hides),o=[],c=i.attributes.skinIndex,l=i.attributes.skinWeight,h=e.skeleton.bones.map(x=>x.name==="Head"||x.name==="neck_01"),u=x=>{let y=0;for(let _=0;_<4;_++)h[c.getComponent(x,_)]&&(y+=l.getComponent(x,_));return y>.35},f=i.attributes.position.count,d=new Uint8Array(f),g=new Uint16Array(f),b=new Uint16Array(f);for(let x=0;x<f;x++)d[x]=a.some(y=>y[x])&&!u(x)?1:0;for(let x=0;x<3;x++){g.fill(0),b.fill(0);for(let y=0;y<s.count;y+=3)for(let _=0;_<3;_++){let E=s.getX(y+_),M=s.getX(y+(_+1)%3),v=s.getX(y+(_+2)%3);g[E]+=2,b[E]+=d[M]+d[v]}for(let y=0;y<f;y++)!d[y]&&g[y]&&b[y]>=g[y]*.66&&!u(y)&&(d[y]=1)}let m=x=>d[x];for(let x=0;x<s.count;x+=3){let y=s.getX(x),_=s.getX(x+1),E=s.getX(x+2);m(y)&&m(_)&&m(E)||o.push(y,_,E)}let p=new at;for(let[x,y]of Object.entries(i.attributes))p.setAttribute(x,y);p.setIndex(o),p.userData=i.userData,p.morphAttributes=i.morphAttributes,e.geometry=p}};function i_(r){r.updateMatrixWorld(!0);let e=r.skeleton.bones,t=n=>{let i=e.find(s=>s.name===n);return i?new C().setFromMatrixPosition(i.matrixWorld):new C};return{sh:t("upperarm_l"),el:t("lowerarm_l"),wr:t("hand_l"),hip:t("pelvis"),kn:t("calf_l"),an:t("foot_l"),ball:t("ball_l"),neck:t("neck_01"),sp3:t("spine_03")}}function s_(r,e){let t=new at;for(let n of["position","normal","color"]){let i=r.getAttribute(n),s=e.getAttribute(n),a=new Float32Array(i.count*3+s.count*3);for(let c=0;c<i.count;c++)a[c*3]=i.getX(c),a[c*3+1]=i.getY(c),a[c*3+2]=i.getZ(c);let o=i.count*3;for(let c=0;c<s.count;c++)a[o+c*3]=s.getX(c),a[o+c*3+1]=s.getY(c),a[o+c*3+2]=s.getZ(c);t.setAttribute(n,new et(a,3))}if(r.index&&e.index){let n=r.getAttribute("position").count;t.setIndex([...Array.from(r.index.array),...Array.from(e.index.array,i=>i+n)])}return t}function r_(r,e){let t=r.clone();t.vertexColors=!1,t.metalnessMap=null,t.roughnessMap=null,t.roughness=.62,t.metalness=0;let n={value:new se(e)},i={value:.06},s={value:.135};return t.onBeforeCompile=a=>{a.uniforms.uSkin=n,a.uniforms.uFootCut=i,a.uniforms.uSock=s,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vRawY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRawY = position.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSkin;
uniform float uFootCut;
uniform float uSock;
varying float vRawY;`).replace("void main() {",`void main() {
  if (vRawY < uFootCut) discard; // the foot is inside the shoe`).replace("#include <map_fragment>",`
        vec4 texel = texture2D( map, vMapUv );
        float l = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
        vec3 tone = uSkin * (l / 0.42);
        diffuseColor.rgb *= mix(texel.rgb, tone, 0.85);
        // a sock between the shoe and the trouser hem
        if (vRawY < uSock) diffuseColor.rgb = vec3(0.93, 0.93, 0.95) * (0.9 + 0.1 * texel.r);
      `)},t.userData.uSkin=n,t.userData.uFootCut=i,t.userData.uSock=s,t.customProgramCacheKey=()=>"skin-tone",t}function a_(r,e){let t=r.geometry;if(t.userData.soft)return;t.userData.soft=!0;let n=t.getAttribute("position"),i=t.getAttribute("uv");r.updateMatrixWorld(!0);let s=r.matrixWorld.clone(),a=s.clone().invert(),o=[],c=new C;for(let d=0;d<n.count;d++){let g=i.getX(d),b=i.getY(d);g>.15&&g<.22&&b>.245&&b<.285&&o.push(c.fromBufferAttribute(n,d).applyMatrix4(s).clone())}if(o.length<6)return;let l=o.reduce((d,g)=>d+g.x,0)/o.length,h=o.reduce((d,g)=>g.x<d.x?g:d),u=o.reduce((d,g)=>g.x>d.x?g:d),f=Math.max(.012,Math.abs(u.x-h.x)*.42);for(let d=0;d<n.count;d++){c.fromBufferAttribute(n,d).applyMatrix4(s);for(let g of[h,u]){let b=c.distanceTo(g);if(b>f)continue;let m=(1-b/f)**2;c.y+=.0032*m,c.x+=Math.sign(g.x-l)*.0012*m,c.z-=.0012*m}c.applyMatrix4(a),n.setXYZ(d,c.x,c.y,c.z)}n.needsUpdate=!0;for(let d of e){if(!/Hair/i.test(d.material.name))continue;let g=d.geometry;if(g.userData.soft)continue;g.userData.soft=!0;let b=g.getAttribute("position");d.updateMatrixWorld(!0);let m=d.matrixWorld.clone(),p=m.clone().invert();for(let x=0;x<b.count;x++){c.fromBufferAttribute(b,x).applyMatrix4(m);let y=Math.max(0,1-Math.abs(c.x-l)/.045);c.y+=.0035*y,c.applyMatrix4(p),b.setXYZ(x,c.x,c.y,c.z)}b.needsUpdate=!0}}var Sp=()=>({lock:new C,yaw:0,w:0,down:!1,off:new C,offYaw:0,step:null}),Tn=r=>Math.atan2(Math.sin(r),Math.cos(r)),Bn=new C(0,1,0),o_=new Be,Tp=new Be,[Au,li,Ru,Xa,Cu,c_,l_,wp,Pu,h_,u_,kr,Os]=Array.from({length:13},()=>new C),Ap=new ke,Rp=new ke,Cp=new ke,ja=new ke,Br=new ke,hi=new ke,on=new ke,Kn=new ke;function Vt(r,e){return Tp.extractRotation(r.matrixWorld),e.setFromRotationMatrix(Tp)}function Pp(r,e,t){e.lengthSq()<1e-10||t.lengthSq()<1e-10||(on.setFromUnitVectors(e.normalize(),t.normalize()),Vt(r,hi),on.multiply(hi),r.parent?(Vt(r.parent,Kn),r.quaternion.copy(Kn.invert().multiply(on))):r.quaternion.copy(on))}var Hr=class r{constructor(e,t){this.src=e;this.setLook(t)}src;root=new rt;model;body;mixer;actions=new Map;current=null;bones=new Map;look;extras=[];onDressed=null;wanted=null;setLook(e){let t=[e.bottom,e.top],n=this.src.clothes;if(this.wanted=null,!n.has(e.body,t)){if(this.wanted=e,n.load(e.body,t).catch(()=>n.load(e.body,t)).then(()=>{this.wanted===e&&(this.setLook(e),this.root.visible=!0,this.onDressed?.())},()=>{this.wanted=null}),this.model)return;this.root.visible=!1}let i=this.current?.getClip().name;this.model&&(this.root.remove(this.model),this.mixer.stopAllAction()),this.look=e;let s={p:this.root.position.clone(),q:this.root.quaternion.clone(),s:this.root.scale.clone()};this.root.position.set(0,0,0),this.root.quaternion.identity(),this.root.scale.set(1,1,1),this.root.updateMatrixWorld(!0);let a=Yc(this.src.bodies[e.body]);this.model=a,this.root.add(a),a.updateMatrixWorld(!0);let o=null,c=[];a.traverse(d=>{let g=d;if(!g.isSkinnedMesh)return;g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1;let b=g.material;/Regular|Male|Female/i.test(b.name)?o=g:c.push(g)}),this.body=o,this.body.skeleton.bones.forEach(d=>this.bones.set(d.name,d)),a_(this.body,c),this.body.material=r_(this.body.material,e.skin);for(let d of c){let g=d.material.clone();g.vertexColors=!1,/Hair/i.test(g.name)&&(g.color=new se(e.hairColor).lerp(new se(e.skin),.25).multiplyScalar(1.6),g.roughness=.7,g.transparent=!0,g.opacity=.82),/Eye(?!brow)/i.test(g.name)&&(g.roughness=.15,g.envMapIntensity=1.2,this.eyelids(g,d.geometry,e.skin)),d.material=g}let l=d=>{if(!d||d==="none")return;let g=this.src.hair[d];g&&g.traverse(b=>{let m=b;if(!m.isSkinnedMesh)return;let p=m.material.clone();p.color=new se(e.hairColor).multiplyScalar(1.75),p.roughness=.62,p.side=xt;let x=new Si(m.geometry,p),y=m.skeleton.bones.map(_=>this.bones.get(_.name));x.bind(new ms(y,m.skeleton.boneInverses),this.body.bindMatrix),x.castShadow=!0,x.frustumCulled=!1,this.body.parent.add(x)})};this.measureHandAndMouth(),l(e.hair),l(e.beard);let h=i_(this.body);for(let[d,g]of[["Head",this.headFwd],["spine_03",this.chestFwd]]){let b=this.bones.get(d);b&&g.set(0,0,1).applyQuaternion(Vt(b,new ke).invert())}for(let d of["l","r"]){let g=this.body.skeleton.bones.find(b=>b.name==="ball_"+d);if(g){let b=new C().setFromMatrixPosition(g.matrixWorld);this.stance[d].set(b.x,0,b.z)}}let u=new se(e.sole),f=new se(e.shoes);n.has(e.body,t)&&(this.body.parent.add(n.wear(this.body,e.body,e.bottom,e.bottomColor,e.top),n.wear(this.body,e.body,e.top,e.topColor)),n.cover(this.body,e.body,t)),this.addSneakers(h,f,u),this.setHead(e.head),this.root.position.copy(s.p),this.root.quaternion.copy(s.q),this.root.scale.copy(s.s),this.mixer=new Ta(a),this.actions.clear();for(let d of this.src.clips)this.actions.set(d.name,this.mixer.clipAction(d));this.current=null,this.measureWalk(),this.feetReset(),this.play(i||"Idle_Loop",0)}walkSpeed=.98;contactY=.022;standY=.0155;flatQ={l:new ke,r:new ke};stance={l:new C(.09,0,.2),r:new C(-.09,0,.2)};kneeFwd={l:new C(0,0,1),r:new C(0,0,1)};measureWalk(){let e=this.actions.get("Walk_Loop"),t=this.bones.get("ball_l");if(!e||!t)return;let n=e.getClip().duration,i=72,s=[],a=[];e.reset(),e.setEffectiveWeight(1),e.play(),this.root.updateMatrixWorld(!0);let o=this.root.matrixWorld.clone().invert(),c=new C,l=this.root.getWorldQuaternion(new ke).invert(),h={l:9,r:9},u={l:0,r:0};for(let b=0;b<=i;b++){e.time=n*b/i,this.mixer.update(0),this.root.updateMatrixWorld(!0),c.setFromMatrixPosition(t.matrixWorld).applyMatrix4(o),s.push(c.y),a.push(c.z);for(let m of["l","r"]){let p=this.bones.get("ball_"+m),x=this.bones.get("foot_"+m),y=this.bones.get("thigh_"+m),_=this.bones.get("calf_"+m);if(!p||!x||!y||!_)continue;let E=new C().setFromMatrixPosition(p.matrixWorld).applyMatrix4(o);E.y<.03&&Math.abs(E.z)<h[m]&&(h[m]=Math.abs(E.z),Vt(x,this.flatQ[m]).premultiply(l));let M=new C().setFromMatrixPosition(y.matrixWorld),v=new C().setFromMatrixPosition(_.matrixWorld),T=new C().setFromMatrixPosition(x.matrixWorld).sub(M).normalize(),A=v.sub(M);A.addScaledVector(T,-A.dot(T)),A.length()>u[m]&&(u[m]=A.length(),this.kneeFwd[m].copy(A.normalize().applyQuaternion(Vt(y,new ke).invert())))}}e.stop();let f=Math.min(...s),d=[];this.standY=f+5e-4;for(let b=1;b<=i;b++)s[b]<f+.003&&s[b-1]<f+.003&&d.push(-(a[b]-a[b-1])/(n/i));d.sort((b,m)=>b-m);let g=d.length?d[d.length>>1]:0;g>.3&&g<3&&(this.walkSpeed=g),this.contactY=f+.0065}footOn=0;footHold=!1;footK=0;idleW=0;static HIP_DROP=.05;feet={l:Sp(),r:Sp()};lastRoot=new C;lastYaw=0;settleWait=0;wasHold=!1;stepping(){return!!(this.feet.l.step?.started||this.feet.r.step?.started)}feetReset(){for(let e of["l","r"]){let t=this.feet[e];t.w=0,t.down=!1,t.step=null}this.settleWait=.15}turnSteps(e,t){let n=this.root,i=n.rotation.y,s=Tn(e-i);(n.position.distanceTo(this.lastRoot)>.3||Math.abs(Tn(i-this.lastYaw))>.7)&&this.feetReset(),this.lastRoot.copy(n.position),this.lastYaw=i,n.updateMatrixWorld(!0),o_.copy(n.matrixWorld).invert();let a=s>0?"l":"r",o=a==="l"?"r":"l",c=t*.5;for(let[l,h]of[[a,-t*.12],[o,-t*.44]]){let u=this.stance[l].clone().applyAxisAngle(Bn,e).add(n.position);this.feet[l].step={t:h,dur:c,p0:new C,y0:0,p1:u,y1:e,lift:.06,started:!1}}}footStep(e,t,n,i,s){let a=t.step;if(a.t+=s,a.t<0)return 0;a.started||(a.started=!0,t.w>.001?(a.p0.copy(t.lock),a.y0=t.yaw):(a.p0.copy(n),a.y0=i),a.rel=a.p0.clone().sub(this.root.position).applyAxisAngle(Bn,-i),a.ry0=i);let o=Math.min(1,a.t/a.dur),c=Fe.clamp((o-.12)/.76,0,1),l=c*c*(3-2*c);if(a.p1&&a.rel&&a.ry0!==void 0){let g=Os.copy(a.p1).sub(this.root.position).applyAxisAngle(Bn,-a.y1),b=a.ry0+Tn(a.y1-a.ry0)*l;t.lock.copy(a.rel).lerp(g,l).applyAxisAngle(Bn,b).add(this.root.position).setY(0),t.yaw=a.y0+Tn(a.y1-a.y0)*l,t.w=1,t.down=!0,o>=1&&(t.step=null,this.settleWait=.06);let m=Math.sin(Math.PI*o);return a.lift*m*m}!a.p1&&this.footHold?li.copy(this.stance[e]).applyAxisAngle(Bn,i).add(this.root.position):li.copy(n);let h=a.p1?a.p1.x:li.x,u=a.p1?a.p1.z:li.z,f=a.p1?a.y1:i;t.lock.set(a.p0.x+(h-a.p0.x)*l,0,a.p0.z+(u-a.p0.z)*l),t.yaw=a.y0+Tn(f-a.y0)*l,t.w=1,t.down=!0,o>=1&&(t.step=null,this.settleWait=.06);let d=Math.sin(Math.PI*o);return a.lift*d*d}stepFeet(e){this.footK+=(this.footOn-this.footK)*(1-Math.exp(-e/.22));let t=this.root,n=t.rotation.y,i=Tn(n-this.lastYaw),s=t.position.distanceTo(this.lastRoot)>.3||Math.abs(i)>.7;if(this.lastRoot.copy(t.position),this.lastYaw=n,(s||this.footOn===0&&this.footK<.003)&&(this.feetReset(),this.footOn===0)){this.footK=0;return}t.updateMatrixWorld(!0),this.footHold&&!this.wasHold&&(this.settleWait=Math.max(this.settleWait,.12)),this.wasHold=this.footHold;for(let a of["l","r"]){let o=this.feet[a],c=this.bones.get("ball_"+a);if(!c)continue;let l=Au.setFromMatrixPosition(c.matrixWorld),h=0,u=!1;if(o.step&&(h=this.footStep(a,o,l,n,e),u=!o.step||o.step.started),!u)if(this.footHold&&o.down||l.y+(t.position.y+this.standY-l.y)*this.idleW-t.position.y<this.contactY)!o.down&&o.w<.001?(o.lock.copy(l),o.yaw=n):o.down&&(o.yaw+=i*(this.footHold?o.step&&!o.step.started?.5:0:1)),o.down=!0,o.w=1;else{o.down&&(o.off.set(o.lock.x-l.x,0,o.lock.z-l.z),o.offYaw=Tn(o.yaw-n),o.down=!1),o.w=Math.max(0,o.w-e/.4);let y=o.w*o.w*(3-2*o.w);o.lock.set(l.x+o.off.x*y,0,l.z+o.off.z*y),o.yaw=n+o.offYaw*y}let f=u?1:o.w*o.w*(3-2*o.w),d=this.idleW;if(f<.001&&h===0&&d<.001)continue;let g=this.bones.get("thigh_"+a),b=this.bones.get("calf_"+a),m=this.bones.get("foot_"+a);Ap.copy(g.quaternion),Rp.copy(b.quaternion),Cp.copy(m.quaternion);let p=l.y+(t.position.y+this.standY-l.y)*d;o.w>.001||u?li.set(o.lock.x,p+h,o.lock.z):li.set(l.x,p+h,l.z),this.legIK(a,li,o.w>.001||u?Tn(o.yaw-n):0,d);let x=this.sole[a];if(x.length){let y=9;for(let E of x)y=Math.min(y,kr.copy(E).applyMatrix4(m.matrixWorld).y);let _=t.position.y+.001-y;_>5e-4&&(li.copy(Au.setFromMatrixPosition(this.bones.get("ball_"+a).matrixWorld)),li.y+=_,this.legIK(a,li,0,0))}this.footK<.999&&(g.quaternion.copy(Ap.slerp(g.quaternion,this.footK)),b.quaternion.copy(Rp.slerp(b.quaternion,this.footK)),m.quaternion.copy(Cp.slerp(m.quaternion,this.footK)),g.updateMatrixWorld(!0))}if(this.footHold&&this.footK>.8&&!this.feet.l.step&&!this.feet.r.step&&(this.settleWait-=e,this.settleWait<=0)){let a=null,o=1;for(let c of["l","r"]){let l=this.feet[c];if(!this.bones.get("ball_"+c))continue;let u=Au.copy(this.stance[c]).applyAxisAngle(Bn,n).add(t.position),f=Math.max(Math.hypot(l.lock.x-u.x,l.lock.z-u.z)/.03,Math.abs(Tn(l.yaw-n))/.22);f>o&&(o=f,a=c)}a&&(this.feet[a].step={t:0,dur:.4,p0:new C,y0:0,p1:null,y1:0,lift:.04,started:!1})}}legIK(e,t,n,i){let s=this.bones.get("thigh_"+e),a=this.bones.get("calf_"+e),o=this.bones.get("foot_"+e),c=this.bones.get("ball_"+e);if(!s||!a||!o||!c)return;let l=Ru.setFromMatrixPosition(s.matrixWorld),h=Xa.setFromMatrixPosition(a.matrixWorld),u=Cu.setFromMatrixPosition(o.matrixWorld),f=c_.setFromMatrixPosition(c.matrixWorld);Vt(o,ja),Br.setFromAxisAngle(Bn,n),Kn.copy(this.root.quaternion).multiply(this.flatQ[e]),on.copy(ja).slerp(Kn,i);let d=l_.subVectors(f,u).applyQuaternion(hi.copy(ja).invert()).applyQuaternion(on).applyQuaternion(Br);Br.multiply(on);let g=wp.subVectors(t,d),b=h.distanceTo(l),m=u.distanceTo(h),p=Pu.subVectors(g,l),x=p.length();if(x<1e-4)return;let y=b+m-.002,_=.035,E=x<y-_?Math.max(.08,x):y-_*Math.exp(-(x-(y-_))/_),M=p.multiplyScalar(1/x),v=h_.copy(this.kneeFwd[e]).applyQuaternion(Vt(s,Kn));if(v.addScaledVector(M,-v.dot(M)),v.lengthSq()<1e-8){let P=this.root.rotation.y+n;v.set(Math.sin(P),0,Math.cos(P)).addScaledVector(M,-Math.sin(P)*M.x-Math.cos(P)*M.z)}v.normalize();let T=(b*b-m*m+E*E)/(2*E),A=Math.sqrt(Math.max(0,b*b-T*T)),R=u_.copy(l).addScaledVector(M,T).addScaledVector(v,A);Pp(s,kr.subVectors(h,l),Os.subVectors(R,l)),s.updateMatrixWorld(!0);let D=Xa.setFromMatrixPosition(a.matrixWorld),L=Cu.setFromMatrixPosition(o.matrixWorld),U=wp.copy(l).addScaledVector(M,E);Pp(a,kr.subVectors(L,D),Os.subVectors(U,D)),a.updateMatrixWorld(!0),Vt(a,hi),o.quaternion.copy(hi.invert().multiply(Br)),o.updateMatrixWorld(!0)}footCut=.06;sole={l:[],r:[]};shoes={};addSneakers(e,t,n){let i=this.body,s=this.src.clothes.shoe;if(!s)return;let a=i.geometry,o=a.getAttribute("position"),c=a.getAttribute("skinIndex"),l=a.getAttribute("skinWeight"),h=i.skeleton.bones,u=i.skeleton.boneInverses,f=M=>new C().setFromMatrixPosition(u[M].clone().invert()),d=t.r*.3+t.g*.59+t.b*.11,g=new se("#000000"),b=new se("#f3f1ec"),m=[t,n,d>.55?new se("#2c4a7c"):t.clone().lerp(b,.75),d>.6?b:t.clone().lerp(b,.85),t.clone().lerp(new se("#8d8a86"),.6).multiplyScalar(.55),t.clone().lerp(g,d>.4?.45:.3)],p=.294,x=.061,y=0,_=[];for(let M of["l","r"]){let v=h.findIndex(k=>k.name==="foot_"+M),T=h.findIndex(k=>k.name==="ball_"+M);if(v<0||T<0)continue;let A=new Set;h.forEach((k,ne)=>{/^(foot|ball)/.test(k.name)&&k.name.endsWith("_"+M)&&A.add(ne)});let R=f(v),D=f(T),L=new C(D.x-R.x,0,D.z-R.z).normalize(),U=new C().crossVectors(L,Bn).normalize(),P=1/0,F=-1/0,B=new C;for(let k=0;k<o.count;k++){let ne=0;for(let Ue=0;Ue<4;Ue++)A.has(c.getComponent(k,Ue))&&(ne+=l.getComponent(k,Ue));if(ne<.5)continue;B.fromBufferAttribute(o,k).applyMatrix4(i.bindMatrix);let Se=(B.x-R.x)*L.x+(B.z-R.z)*L.z;P=Math.min(P,Se),F=Math.max(F,Se)}if(!isFinite(P))continue;P-=.011,F+=.013;let z=(F-P)/p,Z=M==="r"?1:-1,G=(k,ne,Se)=>new C(R.x+L.x*(P+k*z)+U.x*Se*Z*z,ne*z,R.z+L.z*(P+k*z)+U.z*Se*Z*z),Y=s.getAttribute("position"),te=s.getAttribute("normal"),Ee=s.getAttribute("_c"),Le=Y.count,j=new Float32Array(Le*3),fe=new Float32Array(Le*3),xe=new Float32Array(Le*3),Ie=G(0,0,0);for(let k=0;k<Le;k++)G(Y.getX(k),Y.getY(k),Y.getZ(k)).toArray(j,k*3),G(te.getX(k),te.getY(k),te.getZ(k)).sub(Ie).normalize().toArray(fe,k*3),m[Math.min(5,Math.round(Ee.getX(k)))].toArray(xe,k*3);let ce=new at,Ne=Array.from(s.index.array);if(Z<0)for(let k=0;k<Ne.length;k+=3){let ne=Ne[k];Ne[k]=Ne[k+1],Ne[k+1]=ne}ce.setAttribute("position",new et(j,3)),ce.setAttribute("normal",new et(fe,3)),ce.setAttribute("color",new et(xe,3)),ce.setIndex(Ne),ce.applyMatrix4(u[v]);let re=new we(ce,new dt({vertexColors:!0,roughness:.5}));re.castShadow=re.receiveShadow=!0,_.push({mesh:re,bone:h[v]}),this.sole[M]=[G(.012,0,0),G(p*.7,0,.012),G(p-.012,.0085,.005)].map(k=>k.applyMatrix4(u[v])),this.shoes[M]=re,y=Math.max(y,x*z)}for(let M of _)M.bone.add(M.mesh);this.footCut=y;let E=i.material.userData;E.uFootCut&&(E.uFootCut.value=this.footCut),E.uSock&&(E.uSock.value=this.footCut+.075),this.shoesWorn=!0,this.floorPair&&(this.floorPair.removeFromParent(),this.floorPair.geometry.dispose(),this.floorPair=null)}shoesWorn=!0;floorPair=null;takeOffShoes(e,t=0){let n=this.shoes.l,i=this.shoes.r;if(!this.shoesWorn||!n||!i)return null;this.root.updateMatrixWorld(!0);let s=[];for(let[o,c]of[["l",n],["r",i]]){let l=this.bones.get("foot_"+o),h=this.sole[o],u=h[0].clone().applyMatrix4(l.matrixWorld),f=h[2].clone().applyMatrix4(l.matrixWorld),d=this.root.quaternion.clone().multiply(this.flatQ[o]),g=h[0].clone().applyQuaternion(d),b=h[2].clone().applyQuaternion(d),p=new ke().setFromAxisAngle(Bn,Math.atan2(f.x-u.x,f.z-u.z)-Math.atan2(b.x-g.x,b.z-g.z)).multiply(d),x=c.geometry.clone().applyMatrix4(new Be().makeRotationFromQuaternion(p));x.computeBoundingBox();let y=h[0].clone().applyQuaternion(p);x.translate(u.x-y.x,t+.002-x.boundingBox.min.y,u.z-y.z),s.push(x)}let a=new we(s_(s[0],s[1]),n.material);return s.forEach(o=>o.dispose()),a.castShadow=a.receiveShadow=!0,a.userData.shoes=!0,e.add(a),this.floorPair=a,this.wearShoes(!1),a}putOnShoes(){this.shoesWorn||(this.floorPair&&(this.floorPair.removeFromParent(),this.floorPair.geometry.dispose(),this.floorPair=null),this.wearShoes(!0))}wearShoes(e){this.shoesWorn=e;for(let n of[this.shoes.l,this.shoes.r])n&&(n.visible=e);let t=this.body.material.userData;t.uFootCut&&(t.uFootCut.value=e?this.footCut:-1)}setHead(e){let t=this.bones.get("Head");t&&t.scale.setScalar(e)}play(e,t=.25,n=!1){let i=this.actions.get(e);return!i||i===this.current||(i.reset(),i.setEffectiveWeight(1),i.setLoop(n?Gc:La,1/0),i.clampWhenFinished=n,i.enabled=!0,i.play(),this.actions.forEach(s=>{s!==i&&s!==this.current&&s.isRunning()&&s.getEffectiveWeight()>0&&(t>0?s.fadeOut(t):s.stop())}),this.current&&t>0?this.current.crossFadeTo(i,t,!1):this.current&&this.current.stop(),this.current=i),i}mix(e,t,n){let i=this.actions.get(e),s=this.actions.get(t);if(!(!i||!s)){for(let a of[i,s])a.isRunning()||(a.reset(),a.setLoop(La,1/0),a.clampWhenFinished=!1,a.play()),a.stopFading(),a.enabled=!0;this.actions.forEach(a=>{a!==i&&a!==s&&a.isRunning()&&(a.stopFading(),a.stop())}),i.setEffectiveWeight(1-n),s.setEffectiveWeight(n),this.current=n>=.5?s:i,n<=0&&s.stop(),n>=1&&i.stop()}}relax=.8;grip=0;carry=0;reach=0;sip=0;held=null;heldTop=new C(0,.06,0);hand=null;mouth=null;measureHandAndMouth(){let e=this.body,t=e.skeleton.bones,n=e.skeleton.boneInverses,i=L=>t.findIndex(U=>U.name===L),s=L=>{let U=i(L);return U<0?null:new C().setFromMatrixPosition(n[U].clone().invert())},a=L=>{let U=i(L),P=new ke;return n[U].decompose(new C,P,new C),P},o=e.geometry,c=o.getAttribute("position"),l=o.getAttribute("uv"),h=new C,u=0,f=new C;for(let L=0;L<c.count;L++){let U=l.getX(L),P=l.getY(L);U>.15&&U<.22&&P>.245&&P<.285&&(h.add(f.fromBufferAttribute(c,L).applyMatrix4(e.bindMatrix)),u++)}let d=i("Head");this.mouth=u>5&&d>=0?h.multiplyScalar(1/u).applyMatrix4(n[d]):null;let g=s("hand_r"),b=s("middle_01_r"),m=s("index_01_r"),p=s("pinky_01_r");if(!g||!b||!m||!p){this.hand=null;return}let x=b.clone().sub(g).normalize(),y=m.clone().sub(p).normalize(),_=new C().crossVectors(x,y).normalize();_.y>0&&_.negate();let E=g.clone().lerp(b,.78).addScaledVector(_,.033+.011),M=a("hand_r"),v=E.clone().applyMatrix4(n[i("hand_r")]),T=new ke().setFromUnitVectors(new C(0,1,0),y),A=M.clone().multiply(T),R=Math.sign(new C().crossVectors(y,x).dot(_))||1,D=[];for(let L of["index","middle","ring","pinky"])[72,62,40].forEach((U,P)=>{let F=`${L}_0${P+1}_r`;i(F)<0||D.push({bone:F,axis:y.clone().applyQuaternion(a(F)).normalize(),angle:R*Fe.degToRad(U)})});[["thumb_01_r",18],["thumb_02_r",30],["thumb_03_r",25]].forEach(([L,U])=>{i(L)<0||D.push({bone:L,axis:x.clone().applyQuaternion(a(L)).normalize(),angle:-R*Fe.degToRad(U)})}),this.hand={pos:v,quat:A,curl:D}}holdPose(e=.033){return this.hand?{pos:this.hand.pos.clone(),quat:this.hand.quat.clone(),r:e}:{pos:new C(0,.09,.04),quat:new ke}}tmp={a:new C,b:new C,c:new C,q:new ke,q2:new ke};reachToMouth(){let e=this.bones.get("upperarm_r"),t=this.bones.get("lowerarm_r"),n=this.bones.get("hand_r"),i=this.bones.get("Head");if(!e||!t||!n||!i||!this.mouth||!this.held)return;let s=Math.max(this.carry,this.reach),a=this.reach,o=[e.quaternion.clone(),t.quaternion.clone(),n.quaternion.clone()];this.root.updateMatrixWorld(!0);let c=xe=>new C().setFromMatrixPosition(xe.matrixWorld),l=xe=>xe.getWorldQuaternion(new ke),h=new C(0,0,1).applyQuaternion(l(this.root)).setY(0).normalize(),u=i.localToWorld(this.mouth.clone()).addScaledVector(h,.012),f=c(e),d=f.clone().sub(c(this.bones.get("neck_01")||i)).setY(0).normalize(),g=f.clone().add(new C(0,-.36,0)).addScaledVector(h,.3).addScaledVector(d,-.02),b=a*a*(3-2*a),m=g.lerp(u,b),p=Fe.degToRad((62+48*this.sip)*b),x=new C(0,Math.cos(p),0).addScaledVector(h,-Math.sin(p)).normalize(),y=l(this.held),_=new C(0,1,0).applyQuaternion(y),M=new ke().setFromUnitVectors(_,x).multiply(l(n)),v=this.held.position.clone().add(this.heldTop.clone().applyQuaternion(this.held.quaternion)),T=m.clone().sub(v.applyQuaternion(M)),A=c(e),R=c(t),D=c(n),L=A.distanceTo(R),U=R.distanceTo(D),P=T.clone().sub(A),F=Fe.clamp(P.length(),.05,L+U-.002),B=P.normalize(),Z=A.clone().sub(c(this.bones.get("neck_01")||i)).setY(0).normalize().multiplyScalar(.55).add(new C(0,-1,0)).addScaledVector(h,-.1);Z.addScaledVector(B,-Z.dot(B)).normalize();let G=(L*L-U*U+F*F)/(2*F),Y=Math.sqrt(Math.max(0,L*L-G*G)),te=A.clone().addScaledVector(B,G).addScaledVector(Z,Y),Ee=(xe,Ie,ce)=>{let Ne=new ke().setFromUnitVectors(Ie.normalize(),ce.normalize()),re=xe.parent?l(xe.parent):new ke,k=Ne.multiply(l(xe));xe.quaternion.copy(re.invert().multiply(k)),xe.updateMatrixWorld(!0)};Ee(e,R.clone().sub(A),te.clone().sub(A));let Le=c(t),j=c(n);Ee(t,j.clone().sub(Le),T.clone().sub(Le));let fe=l(t).invert();n.quaternion.copy(fe.multiply(M)),e.quaternion.copy(o[0].slerp(e.quaternion,s)),t.quaternion.copy(o[1].slerp(t.quaternion,s)),n.quaternion.copy(o[2].slerp(n.quaternion,s))}arms={l:{at:new C,pole:new C(1,-1,0),w:0,keep:"arm",handQ:null,lay:null,surf:null},r:{at:new C,pole:new C(-1,-1,0),w:0,keep:"arm",handQ:null,lay:null,surf:null}};armTo(e){let t=this.arms[e];if(t.w<.001)return;let n=this.bones.get("upperarm_"+e),i=this.bones.get("lowerarm_"+e),s=this.bones.get("hand_"+e);if(!n||!i||!s)return;let a=[n.quaternion.clone(),i.quaternion.clone(),s.quaternion.clone()],o=s.getWorldQuaternion(new ke);n.updateMatrixWorld(!0);let c=A=>new C().setFromMatrixPosition(A.matrixWorld),l=A=>A.getWorldQuaternion(new ke),h=c(n),u=c(i),f=c(s),d=h.distanceTo(u),g=u.distanceTo(f),b=t.at.clone().sub(h),m=Fe.clamp(b.length(),.05,d+g-.004),p=b.normalize(),x=t.pole.clone().addScaledVector(p,-t.pole.dot(p)).normalize(),y=(d*d-g*g+m*m)/(2*m),_=Math.sqrt(Math.max(0,d*d-y*y)),E=h.clone().addScaledVector(p,y).addScaledVector(x,_),M=h.clone().addScaledVector(p,m),v=(A,R,D)=>{let U=new ke().setFromUnitVectors(R.normalize(),D.normalize()).multiply(l(A));A.quaternion.copy((A.parent?l(A.parent):new ke).invert().multiply(U)),A.updateMatrixWorld(!0)};v(n,u.clone().sub(h),E.clone().sub(h));let T=c(i);if(v(i,c(s).sub(T),M.clone().sub(T)),t.handQ?s.quaternion.copy(l(i).invert().multiply(t.handQ)):t.keep==="world"&&s.quaternion.copy(l(i).invert().multiply(o)),t.lay!==null){let A=this.bones.get("middle_01_"+e),R=this.bones.get("index_01_"+e),D=this.bones.get("pinky_01_"+e);if(A&&R&&D){s.updateMatrixWorld(!0);let L=c(s),U=c(A).sub(L).normalize(),P=U.clone().setY(0);if(P.lengthSq()>1e-4){P.normalize().setY(t.lay).normalize();let F=new ke().setFromUnitVectors(U,P),B=c(R).sub(c(D)).applyQuaternion(F),z=B.clone().addScaledVector(P,-B.dot(P)),Z=z.clone().setY(0).addScaledVector(P,-z.clone().setY(0).dot(P)),G=new ke;z.lengthSq()>1e-6&&Z.lengthSq()>1e-6&&(G=new ke().setFromUnitVectors(z.normalize(),Z.normalize()));let Y=G.multiply(F).multiply(l(s));s.quaternion.copy(l(i).invert().multiply(Y))}}}n.quaternion.copy(a[0].slerp(n.quaternion,t.w)),i.quaternion.copy(a[1].slerp(i.quaternion,t.w)),s.quaternion.copy(a[2].slerp(s.quaternion,t.w)),n.updateMatrixWorld(!0),t.surf!==null&&t.surf!==void 0&&this.restFingers(e,t.surf,t.w)}restFingers(e,t,n){for(let i of["thumb","index","middle","ring","pinky"]){for(let b of[1,2,3]){let m=this.bones.get(`${i}_0${b}_${e}`),p=this.rest.get(`${i}_0${b}_${e}`);m&&p&&m.quaternion.slerp(p,.85*n)}let s=this.bones.get(`${i}_01_${e}`),a=this.bones.get(`${i}_04_leaf_${e}`);if(!s||!a)continue;s.updateMatrixWorld(!0);let o=Ru.setFromMatrixPosition(s.matrixWorld),c=Xa.setFromMatrixPosition(a.matrixWorld),l=Pu.subVectors(c,o),h=l.length(),u=t+.011;if(h<1e-4||c.y>=u)continue;let f=Math.asin(Fe.clamp(l.y/h,-1,1)),d=Math.asin(Fe.clamp((u-o.y)/h,-1,1)),g=kr.set(l.z,0,-l.x);g.lengthSq()<1e-8||(g.normalize(),on.setFromAxisAngle(g,-(d-f)*n),Vt(s,hi),on.multiply(hi),Vt(s.parent,Kn),s.quaternion.copy(Kn.invert().multiply(on)),s.updateMatrixWorld(!0))}}gazeAt=null;lookW=0;static GAZE_TAU=.2;gYaw=0;gPitch=0;gPt=new C;gRaw=new C;gVel=new C;gHas=!1;headFwd=new C(0,0,1);chestFwd=new C(0,0,1);headForward(e=new C){let t=this.bones.get("Head");return t?(t.updateWorldMatrix(!0,!1),e.copy(this.headFwd).applyQuaternion(Vt(t,new ke)).normalize()):e.set(0,0,1)}stepGaze(e){let t=this.gazeAt&&!this.lying&&this.upright>.9?1:0;if(this.lookW+=(t-this.lookW)*(1-Math.exp(-e/.12)),this.gazeAt){if(!this.gHas)this.gPt.copy(this.gazeAt),this.gHas=!0;else{Os.subVectors(this.gazeAt,this.gRaw);let p=Os.lengthSq()<.06*.06;p&&this.gPt.add(Os),this.gPt.lerp(this.gazeAt,1-Math.exp(-e/.1)),p&&e>0?this.gVel.lerp(Os.multiplyScalar(1/e),1-Math.exp(-e/.15)):this.gVel.set(0,0,0)}this.gRaw.copy(this.gazeAt)}let n=this.bones.get("Head"),i=this.bones.get("neck_01"),s=this.bones.get("spine_03");if(!n||!i||!s)return;if(this.lookW<.002&&Math.abs(this.gYaw)<1e-4&&Math.abs(this.gPitch)<1e-4){this.gYaw=this.gPitch=0,this.gHas=!!this.gazeAt;return}s.updateMatrixWorld(!0);let a=Ru.setFromMatrixPosition(n.matrixWorld),o=Xa.copy(this.headFwd).applyQuaternion(Vt(n,ja)),c=Cu.copy(this.chestFwd).applyQuaternion(Vt(s,hi)),l=Math.atan2(c.x,c.z),h=0,u=0;if(this.gHas&&this.lookW>.001){let p=Pu.subVectors(this.gPt,a).addScaledVector(this.gVel,r.GAZE_TAU),x=Fe.degToRad,y=Fe.clamp(Tn(Math.atan2(p.x,p.z)-l),-x(70),x(70)),_=Tn(Math.atan2(o.x,o.z)-l),E=Fe.clamp(Math.atan2(p.y,Math.hypot(p.x,p.z)),-x(30),x(20)),M=Math.atan2(o.y,Math.hypot(o.x,o.z));h=Tn(y-_)*this.lookW,u=(E-M)*this.lookW}let f=1-Math.exp(-e/r.GAZE_TAU);this.gYaw+=(h-this.gYaw)*f,this.gPitch+=(u-this.gPitch)*f;let d=kr.crossVectors(o,Bn);d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize();for(let[p,x]of[[i,.4],[n,.6]])on.setFromAxisAngle(Bn,this.gYaw*x),Br.setFromAxisAngle(d,this.gPitch*x),on.multiply(Br).multiply(Vt(p,hi)),Vt(p.parent,Kn),p.quaternion.copy(Kn.invert().multiply(on)),p.updateMatrixWorld(!0);let g=Xa.copy(this.headFwd).applyQuaternion(Vt(n,ja)),b=Tn(Math.atan2(g.x,g.z)-l),m=Fe.degToRad(70);if(Math.abs(b)>m&&Math.abs(g.y)<.7&&Math.abs(c.y)<.7){let p=Fe.clamp(b-Math.sign(b)*m,-.06,.06);on.setFromAxisAngle(Bn,-p).multiply(Vt(n,hi)),Vt(i,Kn),n.quaternion.copy(Kn.invert().multiply(on)),n.updateMatrixWorld(!0)}}calm=1;life=0;static tune={chinAxis:"x",chin:-.2,lookAxis:"y",look:.16,breathAxis:"x",breath:.018};lying=!1;pillow=.62;asleep=0;rest=new Map;legRest=new Map;pelvisRest=new C;eyesShut=!1;lid={value:0};blinkIn=2;blinkT=-1;eyelids(e,t,n){t.computeBoundingBox();let i=t.boundingBox,s={value:new Ze(0,(i.min.y+i.max.y)/2,(i.max.y-i.min.y)/2,0)},a=this.lid,o={value:new se(n).multiplyScalar(.6)};s.value.x=i.max.x-s.value.z,e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uE:s,uLid:a,uSk:o}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vEye;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEye = position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uE; uniform float uLid; uniform vec3 uSk; varying vec3 vEye; float gLid = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
          {
            // across and up the eyeball, in its own radius; the lid's edge is a soft arch when open and hangs lower when closed
            vec2 q = vec2((abs(vEye.x) - uE.x) / uE.z, (vEye.y - uE.y) / uE.z); float edge = mix(1.05, -0.345 + 0.30 * q.x * q.x, uLid), w = fwidth(q.y) + 0.02;
            gLid = smoothstep(edge - w, edge + w, q.y); float lash = 1.0 - smoothstep(0.03, 0.09 + w, abs(q.y - edge));
            vec3 lid = uSk * (0.80 + 0.28 * smoothstep(-0.5, 0.5, q.y)) * (1.0 - 0.35 * smoothstep(0.45, 0.75, q.y));
            diffuseColor.rgb = mix(diffuseColor.rgb, lid, gLid); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02, 0.014, 0.01), lash * smoothstep(0.0, 0.15, uLid) * 0.9);
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.62, gLid);`)},e.customProgramCacheKey=()=>"eyelid"}blink(e){if(this.eyesShut){this.lid.value+=(1-this.lid.value)*(1-Math.exp(-e*2.5)),this.blinkT=-1;return}if(this.blinkT>=0){this.blinkT+=e;let t=this.blinkT/.19;this.lid.value=t<.35?t/.35:t<.5?1:Math.max(0,1-(t-.5)/.5),t>=1&&(this.blinkT=-1,this.lid.value=0,this.blinkIn=Math.random()<.18?.12:1.8+Math.random()*4);return}if(this.lid.value>.001){this.lid.value=Math.max(0,this.lid.value-e*1.6);return}e>0&&(this.blinkIn-=e)<=0&&(this.blinkT=0)}post=new Map;upright=1;update(e){this.blink(e),this.post.forEach((a,o)=>o.quaternion.copy(a)),this.mixer.update(e),this.post.size||this.bones.forEach(a=>this.post.set(a,new ke)),this.post.forEach((a,o)=>a.copy(o.quaternion));let t=this.actions.get("Idle_Calm"),n=t&&t.isRunning()&&t.enabled?t.getEffectiveWeight():0;this.idleW=this.lying?0:n;let i=this.lying?1:n;if(i>.001){this.legRest.size||this.src.bodies[this.look.body].traverse(o=>{/^(thigh|calf|foot|ball)_[lr]$/.test(o.name)&&this.legRest.set(o.name,o.quaternion.clone()),o.name==="pelvis"&&this.pelvisRest.copy(o.position)}),this.legRest.forEach((o,c)=>{let l=this.bones.get(c);l&&l.quaternion.slerp(o,i)});let a=this.bones.get("pelvis");a&&!this.lying&&a.position.lerp(kr.copy(this.pelvisRest).setZ(this.pelvisRest.z-r.HIP_DROP*this.footK),n)}if(this.stepFeet(e),this.relax>0&&(this.rest.size||this.src.bodies[this.look.body].traverse(a=>{/^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(a.name)&&this.rest.set(a.name,a.quaternion.clone())}),this.rest.forEach((a,o)=>{let c=this.bones.get(o);c&&c.quaternion.slerp(a,this.relax*.8)})),this.grip>0&&this.hand)for(let a of this.hand.curl){let o=this.bones.get(a.bone);o&&o.quaternion.multiply(this.tmp.q.setFromAxisAngle(a.axis,a.angle*this.grip))}if(this.life+=e,this.lying||this.pillow>.001||this.asleep>.001){let a=new C(1,0,0),o=new C(0,1,0),c=this.bones.get("neck_01"),l=this.bones.get("Head"),h=this.bones.get("spine_03"),u=this.bones.get("spine_01");c&&c.rotateOnAxis(a,this.pillow*.55),l&&(l.rotateOnAxis(a,this.pillow*.45),l.rotateOnAxis(o,.22*this.asleep));let f=Math.sin(this.life*1.45)*(this.lying?1:0);h&&h.rotateOnAxis(a,f*.014),u&&u.rotateOnAxis(a,-f*.008)}if(this.upright+=((this.lying?0:1)-this.upright)*(1-Math.exp(-e*4)),this.calm>0&&this.upright>.001){let a=r.tune,o=this.calm*this.upright,c=this.life,l=o*(1-this.lookW),h=this.bones.get("Head"),u=this.bones.get("neck_01"),f=this.bones.get("spine_03"),d=g=>g==="x"?new C(1,0,0):g==="y"?new C(0,1,0):new C(0,0,1);f&&f.rotateOnAxis(d(a.breathAxis),Math.sin(c*1.25)*a.breath*o),u&&u.rotateOnAxis(d(a.lookAxis),(Math.sin(c*.33)*.6+Math.sin(c*.13+1.7)*.4)*a.look*l),h&&h.rotateOnAxis(d(a.chinAxis),a.chin*o)}let s=this.bones.get("Head");s&&this.look.head!==1&&s.scale.setScalar(this.look.head),this.stepGaze(e),(this.carry>.001||this.reach>.001)&&this.reachToMouth(),this.armTo("l"),this.armTo("r")}};function d_(r){let e=r.find(c=>c.name==="Idle_Talking_Loop"),t=r.find(c=>c.name==="Walk_Formal_Loop")||r.find(c=>c.name==="Walk_Loop"),n=r.find(c=>c.name==="Jump_Land");if(!e||!t||!n)return null;let i=/^(clavicle|upperarm|lowerarm|hand|index|middle|ring|pinky|thumb)/,s=/^(root|pelvis|thigh|calf|foot|ball)/,a=(c,l,h)=>{let u=[];for(let f of c.tracks){let d=f.name.split(".")[0];if(!h.test(d))continue;let g=Array.from(f.createInterpolant().evaluate(l)),b=f.name.endsWith(".quaternion")?Ln:Xn;u.push(new b(f.name,[0,e.duration],[...g,...g]))}return u},o=e.tracks.filter(c=>{let l=c.name.split(".")[0];return!i.test(l)&&!s.test(l)});return o.push(...a(t,t.duration*.25,i),...a(n,n.duration,s)),new ti("Idle_Calm",e.duration,o)}function f_(r,e){let t=r.find(a=>a.name==="Idle_Calm");if(!t)return null;let n=/^(clavicle|upperarm|lowerarm|hand|index|middle|ring|pinky|thumb)/,i=4,s=[];e.traverse(a=>{if(!a.isBone||n.test(a.name))return;let o=a.quaternion;if(s.push(new Ln(a.name+".quaternion",[0,i],[o.x,o.y,o.z,o.w,o.x,o.y,o.z,o.w])),a.name==="pelvis"||a.name==="root"){let c=a.position;s.push(new Xn(a.name+".position",[0,i],[c.x,c.y,c.z,c.x,c.y,c.z]))}});for(let a of t.tracks)n.test(a.name.split(".")[0])&&s.push(a.clone());return new ti("Lie_Back",i,s)}async function cl(r){let{GLTFLoader:e}=await Promise.resolve().then(()=>($c(),op)),{MeshoptDecoder:t}=await Promise.resolve().then(()=>(Qc(),cp)),n=new e;n.setMeshoptDecoder(t);let i=await n.loadAsync(r),s=f=>f.replace(/^(F|A|H\d+)__/,"");i.scene.traverse(f=>{f.name=s(f.name)});let a=f=>i.scene.children.find(d=>d.name===f),o={};for(let f of i.scene.children)f.name.startsWith("hair_")&&(o[f.name.slice(5)]=f);let c=i.animations.map(f=>{let d=f.clone();return d.tracks.forEach(g=>{let[b,...m]=g.name.split(".");g.name=[s(b),...m].join(".")}),d}),l=d_(c);l&&c.push(l);let h=f_(c,a("body_m"));h&&c.push(h);let u=r.includes("?")?r.slice(r.indexOf("?")):"";return{bodies:{m:a("body_m"),f:a("body_f")},hair:o,clips:c,clothes:new ol(r.slice(0,r.lastIndexOf("/")+1)+"w/",u)}}var p_=`
class Engine extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [{ name: 'rpm', defaultValue: 0 }, { name: 'load', defaultValue: 0 }, { name: 'crank', defaultValue: 0 }, { name: 'pop', defaultValue: 0 }]; }
  constructor() { super(); this.ph = 0; this.cyl = 0; this.env = 0; this.amp = 1; this.lp = 0; this.lp2 = 0; this.hp = 0; this.noise = 0; this.popEnv = 0; this.lastPop = 0; this.rumble = 0; this.rp = 0; }
  process(_in, out, p) {
    const o = out[0][0]; const sr = sampleRate;
    for (let i = 0; i < o.length; i++) {
      const rpm = p.rpm.length > 1 ? p.rpm[i] : p.rpm[0];
      const load = p.load.length > 1 ? p.load[i] : p.load[0];
      const crank = p.crank[0];
      const pop = p.pop.length > 1 ? p.pop[i] : p.pop[0];
      let s = 0;
      if (rpm > 20) {
        // two firings per revolution on a 4-cylinder 4-stroke
        const fire = (rpm / 60) * 2;
        this.ph += fire / sr;
        if (this.ph >= 1) {
          this.ph -= 1; this.cyl = (this.cyl + 1) % 4;
          // each cylinder a little different, rougher at idle
          const rough = 0.12 + 0.25 * Math.max(0, 1 - rpm / 1600);
          this.amp = (0.75 + 0.25 * load) * (1 + (Math.random() - 0.5) * rough) * (this.cyl === 2 ? 0.92 : 1);
          this.env = 1;
        }
        const decay = Math.exp(-(18 + rpm * 0.012) / sr * 60);
        this.env *= decay;
        // the pulse: a sharp thump plus a body resonance
        const t = this.ph;
        const thump = this.env * this.amp * (Math.sin(t * Math.PI * 2) * 0.6 + Math.sin(t * Math.PI * 6) * 0.25 * load);
        s += thump;
        // harmonic body (odd harmonics give the exhaust 'burble')
        const w = this.ph * Math.PI * 2;
        s += (Math.sin(w) + Math.sin(w * 3) * 0.33 + Math.sin(w * 0.5) * 0.45) * 0.22 * (0.5 + load * 0.5);
        // intake / mechanical noise grows with revs and load
        this.noise = this.noise * 0.86 + (Math.random() * 2 - 1) * 0.14;
        s += this.noise * (0.04 + 0.18 * load) * Math.min(1, rpm / 4000);
      }
      if (crank > 0) {
        // starter motor: fast whine plus compression strokes
        this.rp += 11 / sr;
        if (this.rp >= 1) this.rp -= 1;
        s += Math.sin(this.rp * Math.PI * 2) * 0.35 * crank + Math.sin(this.rp * Math.PI * 2 * 18) * 0.08 * crank;
      }
      if (pop > 0.5 && this.popEnv < 0.05 && Math.random() < 0.0009) this.popEnv = 1;
      if (this.popEnv > 0.001) { s += (Math.random() * 2 - 1) * this.popEnv * 1.4; this.popEnv *= Math.exp(-1 / (sr * 0.018)); }
      // soft clip, then one-pole low passes standing in for the exhaust
      s = Math.tanh(s * 1.6);
      const cut = 0.04 + Math.min(0.5, rpm / 9000) * 0.5 + load * 0.08;
      this.lp += (s - this.lp) * cut;
      this.lp2 += (this.lp - this.lp2) * (cut * 1.6);
      // remove DC
      const y = this.lp2 - this.hp; this.hp += y * 0.002;
      o[i] = y * 0.9;
    }
    for (let c = 1; c < out[0].length; c++) out[0][c].set(o);
    return true;
  }
}
registerProcessor('clockin-engine', Engine);
`,ll=class{ctx=null;node=null;out=null;state="off";rpm=0;throttle=0;idle=850;redline=6500;crankT=0;limiterT=0;popUntil=0;lastThrottle=0;muted=!1;onState;async ensure(){if(this.ctx)return!0;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=new e;if(!t.audioWorklet)return!1;let n=URL.createObjectURL(new Blob([p_],{type:"application/javascript"}));try{await t.audioWorklet.addModule(n)}catch{return!1}finally{URL.revokeObjectURL(n)}let i=new AudioWorkletNode(t,"clockin-engine",{numberOfInputs:0,outputChannelCount:[2]}),s=t.createBiquadFilter();s.type="peaking",s.frequency.value=110,s.Q.value=1.4,s.gain.value=7;let a=t.createBiquadFilter();a.type="lowshelf",a.frequency.value=80,a.gain.value=5;let o=t.createDynamicsCompressor();o.threshold.value=-14,o.ratio.value=4;let c=t.createGain();c.gain.value=0,i.connect(s).connect(a).connect(o).connect(c).connect(t.destination);let l=t.createDelay(.2);l.delayTime.value=.045;let h=t.createGain();return h.gain.value=.22,o.connect(l).connect(h).connect(l),h.connect(c),this.ctx=t,this.node=i,this.out=c,!0}set(e,t){let n=this.node?.parameters.get(e);n&&this.ctx&&n.setTargetAtTime(t,this.ctx.currentTime,.015)}async start(){this.state==="off"&&await this.ensure()&&(await this.ctx.resume(),this.state="cranking",this.crankT=0,this.out.gain.setTargetAtTime(this.muted?0:.9,this.ctx.currentTime,.05),this.onState?.("cranking"))}stop(){this.state!=="off"&&(this.state="off",this.throttle=0,this.onState?.("off"))}setMuted(e){this.muted=e,this.out&&this.ctx&&this.out.gain.setTargetAtTime(e||this.state==="off"?0:.9,this.ctx.currentTime,.05)}tick(e){if(!this.node)return;let t=this.ctx.currentTime;if(this.state==="cranking")this.crankT+=e,this.set("crank",this.crankT<.9?1:0),this.rpm=this.crankT<.9?220+Math.sin(this.crankT*40)*60:1500,this.crankT>=.9&&(this.state="running",this.onState?.("running"));else if(this.state==="running"){this.set("crank",0);let n=this.idle+this.throttle*(this.redline+300-this.idle),s=this.throttle>.05?5200*(.4+this.throttle):2600;this.rpm+=Math.sign(n-this.rpm)*Math.min(Math.abs(n-this.rpm),s*e),this.rpm>=this.redline&&(this.rpm=this.redline-260,this.limiterT=.06),this.limiterT>0&&(this.limiterT-=e),this.lastThrottle>.6&&this.throttle<.1&&this.rpm>3500&&(this.popUntil=t+.9),this.lastThrottle=this.throttle}else this.set("crank",0),this.rpm=Math.max(0,this.rpm-2400*e),this.rpm<30&&this.out&&this.out.gain.setTargetAtTime(0,t,.08);this.set("rpm",this.limiterT>0?this.rpm*.4:this.rpm),this.set("load",this.state==="running"?Math.min(1,this.throttle*1.1+(this.limiterT>0?-.5:0)):0),this.set("pop",t<this.popUntil?1:0)}get popping(){return!!this.ctx&&this.ctx.currentTime<this.popUntil}dispose(){this.stop(),this.node?.disconnect(),this.ctx?.close(),this.ctx=null,this.node=null}};an();function hl(r,e,t){let n=new rt,i=.22;for(let[o,c]of r.meshes){c.layers.set(1),c.userData.baked=!0;let l=o.split("|")[0];l==="wallL"&&(c.userData.wallX=-i/2),l==="wallR"&&(c.userData.wallX=e+i/2),l!=="roof"&&n.add(c)}let s=new Mt,a=(o,c,l)=>{let h=new we(new Zt(l[0]-c[0],l[1]-c[1],l[2]-c[2]),s);h.position.set((c[0]+l[0])/2,(c[1]+l[1])/2,(c[2]+l[2])/2),h.visible=!1,o&&(h.userData.id=o),n.add(h)};a(null,[-1,-.2,-1],[e+1,0,t+1]);for(let[o,[c,l]]of Object.entries(r.info.ids))a(o,c,l);return{root:n,hit:a}}function Ip(r,e){let{root:i}=hl(r,9,5.5),s={bench:{x:2.6,z:1.35,face:180,pose:"work"},kneel:{x:6.2,z:2,face:180,pose:"kneel"}},a=[{x0:1.05,x1:4.15,z0:0,z1:.95},{x0:4.45,x1:4.8,z0:0,z1:.3},{x0:4.68,x1:5.56,z0:.15,z1:1.05},{x0:5.52,x1:6.42,z0:.15,z1:1.05},{x0:5.5,x1:6.9,z0:1,z1:1.7},{x0:7.2,x1:8.9,z0:0,z1:.62},{x0:7.1,x1:8.1,z0:3.25,z1:3.95},{x0:8.4,x1:9,z0:4.65,z1:5.3}],o=new we(new rn(3.3,1.35),new Mt({map:r.tex.view_day,toneMapped:!1})),c=o.geometry.attributes.uv;for(let b=0;b<c.count;b++)c.setXY(b,.28+c.getX(b)*.2,.62-c.getY(b)*.4);o.position.set(7,2,-.42),o.layers.set(1),i.add(o);let l=new Sn(1024,220),h=l.ctx;h.fillStyle="#f3f4f1",h.fillRect(0,0,1024,220),h.fillStyle="#1f3d4d",h.font=Qi(104),h.textAlign="center",h.textBaseline="middle",h.fillText(e||"Electronics Lab",512,92,960),h.font=Qi(38,700),h.fillStyle="#3f8f8c",h.fillText("TEST LAB",512,174),l.update();let u=$i(1.72,.37,Nr(l,{rough:.5}),{x:2,y:2.32,z:.012,cast:!1});Fi(u.material),i.add(u);let f=new Sn(512,288),d=Nr(f,{emissive:!0,rough:.2});d.color.set("#101114"),Fi(d);let g=$i(.43,.25,d,{cast:!1});return g.position.set(3.55-.055,.943+.197,.45+.2222),g.userData.id="tester",i.add(g),{id:"work",root:i,spots:s,blocks:a,width:9,depth:5.5,screens:[f],lamps:[],night:!1}}function Dp(r,e){let{root:i}=hl(r,9,5.5),s={bar:{x:4.5,z:.95,face:0,pose:"shake"}},a=[{x0:1.4,x1:7.6,z0:0,z1:.46},{x0:1.7,x1:7.3,z0:1.4,z1:2.15},{x0:.2,x1:1.3,z0:0,z1:.75},{x0:7.7,x1:8.8,z0:0,z1:.75}];for(let h=0;h<6;h++)a.push({x0:2+h*.9,x1:2.5+h*.9,z0:2.3,z1:2.8});for(let[h,u]of[[1.3,4.3],[7.6,4.3]])a.push({x0:h-.4,x1:h+.4,z0:u-.4,z1:u+.4});for(let[h,u]of[[.62,3.92],[1.95,4.78],[8.32,3.98],[6.98,4.84]])a.push({x0:h-.36,x1:h+.36,z0:u-.36,z1:u+.36});let o=new Sn(1024,320),c=o.ctx;c.textAlign="center",c.textBaseline="middle",c.font=Qi(150);let l=e||"The Bar";for(let[h,u]of[[70,.9],[34,1],[12,1]])c.shadowColor=`rgba(255,50,170,${u})`,c.shadowBlur=h,c.lineWidth=9,c.strokeStyle="#ff6fc4",c.strokeText(l,512,160,900);return c.shadowBlur=6,c.shadowColor="#ffd6f0",c.lineWidth=4,c.strokeStyle="#fff2fb",c.strokeText(l,512,160,900),o.update(),i.add($i(1.5,.47,new Mt({map:o.tex,transparent:!0,toneMapped:!1,depthWrite:!1,blending:Ts}),{x:4.5,y:2.56,z:.27,cast:!1})),{id:"bar",root:i,spots:s,blocks:a,width:9,depth:5.5,screens:[],lamps:[],night:!0}}an();var zr=new C(-.76,.5,.56).normalize();function m_(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Iu(r,e){let t=(l,h)=>{let u=Math.sin(l*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},n=Math.floor(r),i=Math.floor(e),s=r-n,a=e-i,o=s*s*(3-2*s),c=a*a*(3-2*a);return t(n,i)*(1-o)*(1-c)+t(n+1,i)*o*(1-c)+t(n,i+1)*(1-o)*c+t(n+1,i+1)*o*c}function g_(r,e,t){let n=1/0;for(let i=0;i<r.length-1;i++){let[s,a]=r[i],[o,c]=r[i+1],l=o-s,h=c-a,u=Math.max(0,Math.min(1,((e-s)*l+(t-a)*h)/(l*l+h*h)));n=Math.min(n,Math.hypot(e-s-l*u,t-a-h*u))}return n}var Lp=new xa([[12,5.7],[13.6,5.95],[15.4,6.6],[17.3,6.9],[19,6.15],[20.6,5.05],[22.3,4.7]].map(([r,e])=>new C(r,0,e))).getPoints(48).map(r=>[r.x,r.z]),ul={x:23.6,z:4.9,r:1.5},b_=.55,x_=[[2,.85],[2.35,1.45],[2.95,1.95],[3.65,2.3],[4.4,2.55],[5.15,2.75],[5.85,2.95],[10.6,4.95],[11,5.35],[11.45,5.7]],v_=`
attribute vec4 aP; attribute vec4 aS; attribute vec4 aC;
uniform float uTime; uniform vec3 uGu, uGv; uniform vec4 uGr; uniform vec3 uFar;
uniform sampler2D uLm; uniform float uMax; uniform vec3 uDay;
varying vec2 vUv; varying vec3 vC; varying float vH; varying vec3 vW;
#include <fog_pars_vertex>
void main() {
  // aP: foot x, height of the card's bottom, foot z, phase;  aS: width, height, cell, how far it bends
  vec3 foot = vec3(aP.x, 0.0, aP.z); vec3 to = cameraPosition - foot; float r = length(to.xz) + 1e-4; vec3 right = vec3(to.z, 0.0, -to.x) / r;
  // the bloom also leans back toward a viewer who looks from above
  float lean = aP.y > 0.01 ? clamp(to.y / (r + to.y), 0.0, 0.8) : 0.0; vec3 up = normalize(vec3(-to.x / r * lean, 1.0 - lean * 0.6, -to.z / r * lean));
  float gust = sin(uTime * 1.3 + aP.x * 0.55 + aP.z * 0.35) * 0.6 + sin(uTime * 2.7 + aP.w * 6.28) * 0.4; float top = aP.y + position.y * aS.y;
  vec3 p = foot + right * position.x * aS.x + (aP.y > 0.01 ? vec3(0.0, aP.y, 0.0) + up * position.y * aS.y : vec3(0.0, position.y * aS.y, 0.0));
  p.x += (0.35 + gust) * aS.w * top * top * 3.0; p.z += gust * 0.4 * aS.w * top * top * 3.0;
  vec4 mvPosition = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
  float cx = mod(aS.z, 4.0), cy = floor(aS.z / 4.0); vUv = vec2((cx + position.x + 0.5) * 0.25, (cy + 1.0 - position.y) * 0.5);
  // the light that falls on the ground where it stands (read once per plant)
  vec3 q = vec3(foot.x, foot.z, 1.0); vec3 l = textureLod(uLm, vec2(dot(uGu, q), dot(uGv, q)), 1.0).rgb; float inside = step(uGr.x, foot.x) * step(foot.x, uGr.y) * step(uGr.z, foot.z) * step(foot.z, uGr.w);
  vec3 E = mix(uFar, l * l * uMax, inside); vH = position.y; vC = aC.rgb * E * uDay; vW = p;
  #include <fog_vertex>
}`,__=`
uniform sampler2D map; uniform vec3 uSun; varying vec2 vUv; varying vec3 vC; varying float vH; varying vec3 vW;
#include <common>
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv); float a = t.a; a = clamp((a - 0.51) / max(fwidth(a), 0.0001) + 0.5, 0.0, 1.0); if (a < 0.05) discard;
  // the evening sun shines through petals and blades when you look toward it
  float thru = pow(max(0.0, dot(normalize(vW - cameraPosition), uSun)), 3.0); vec3 col = t.rgb * vC * (0.62 + 0.55 * vH) * (1.0 + 1.1 * thru);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function y_(r,e,t){let n=new Ea,i=r.length,s=new Float32Array(i*4),a=new Float32Array(i*4),o=new Float32Array(i*4);n.setAttribute("position",new tt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]),r.forEach((u,f)=>{s.set([u.x,u.y,u.z,t()],f*4),a.set([u.w,u.h,u.cell,u.bend],f*4),o.set([...u.c,1],f*4)}),n.setAttribute("aP",new bn(s,4)),n.setAttribute("aS",new bn(a,4)),n.setAttribute("aC",new bn(o,4)),n.instanceCount=i;let c=e.info.groundLM??[0,0,0,0,0,0],l=new hn({vertexShader:v_,fragmentShader:__,fog:!0,side:xt,uniforms:{...Rr.clone(be.fog),map:{value:e.tex.flora},uTime:nt.uTime,uGu:{value:new C(c[0],c[1],c[2])},uGv:{value:new C(c[3],c[4],c[5])},uGr:{value:new Ze(-1.1,27.1,-1.1,13.1)},uFar:{value:new se(1.55,1.12,.8)},uLm:{value:e.lm.garden.day},uMax:{value:e.info.dayMax},uDay:nt.uDay,uSun:{value:zr}}});l.alphaToCoverage=!0,l.blending=Qo,l.blendSrc=Er,l.blendDst=ec,l.blendSrcAlpha=Er,l.blendDstAlpha=Er;let h=new we(n,l);return h.frustumCulled=!1,h.layers.set(1),h.userData.baked=!0,h.raycast=()=>{},h}function Fp(r){let{root:n}=hl(r,27,12.5),i=m_(11),s={lounge:{x:8.2,z:2.4,face:0,pose:"sit"}},a=8.2,o=2.4,c=[{x0:-1,x1:13,z0:-1,z1:.32},{x0:-1,x1:.15,z0:0,z1:9},{x0:12-.15,x1:13,z0:0,z1:4.95},{x0:12-.15,x1:13,z0:6.45,z1:9},{x0:-1,x1:12+.2,z0:8.45,z1:9.1},{x0:a-1.05,x1:a+1.05,z0:o-.6,z1:o+.3},{x0:a-.45,x1:a+.45,z0:3.4,z1:4.3},{x0:5,x1:5.7,z0:.8,z1:1.5}];for(let[A,R]of[[6.5,1.65],[9.9,1.65],[6.5,4.55],[9.9,4.55]])c.push({x0:A-.16,x1:A+.16,z0:R-.16,z1:R+.16});for(let[A,R]of[[10.62,2],[10.62,2.62],[2.8,.62],[3.2,.62],[1.1,.62]])c.push({x0:A-.3,x1:A+.3,z0:R-.3,z1:R+.3});let l=new rt;l.name="pergola-roof",l.userData.area={x0:6.25,x1:10.15,z0:1.4,z1:4.8};for(let[A,R]of r.meshes)A.startsWith("roof|")&&l.add(R);n.add(l);let h=[],u=(A,R,D)=>g_(Lp,A,R)>b_+D&&Math.hypot(A-ul.x,R-ul.z)>ul.r+D,f=(A,R)=>A>6.05&&A<10.35&&R>1.2&&R<5||x_.some(([D,L])=>Math.hypot(D-A,(L-R)*1.2)<.3),d=(A,R)=>[A*(.92+R*.2),A,A*(.88-R*.22)];for(let A=0;A<7600;){let R=i()<.2,D=R&&i()<.5?i()<.5?.05+i()*.2:11.75+i()*.25:i()*12,L=R?.12+i()*(i()<.5?.25:8.2):.15+i()*8.3;if(f(D,L))continue;let U=(R?.1:.046)+i()*.04,P=.5+i()*.3;h.push({x:D,z:L,y:0,w:U*(1.5+i()*.6),h:U,cell:6,c:d(P,Iu(D*.7,L*.7)),bend:.6}),A++}let g=(A,R,D)=>{let L=Iu(A*.32+7,R*.32),U=i()<.2?Math.floor(i()*6):Math.min(5,Math.floor(L*6.2)),P=(.2+i()*.24)*D,F=.85+i()*.35;if(U===5){let z=(.3+i()*.16)*D;h.push({x:A,z:R,y:0,w:z,h:z,cell:5,c:[F,F,F],bend:.5});return}let B=[.105,.085,.075,.062,.1][U]*(.8+i()*.5)*D;h.push({x:A,z:R,y:P-B*.5,w:B,h:B,cell:U,c:[F,F,F],bend:.5}),h.push({x:A,z:R,y:0,w:.16*D,h:P*1.02,cell:6,c:d(.62+i()*.3,.3),bend:.5})},b=(A,R)=>u(A,R,0);for(let A=0;A<9400;){let R=12.35+i()*15.6,D=-5.6+i()*18.4;u(R,D,.06)&&(g(R,D,1),A++)}for(let A=0;A<9200;){let R=12.3+i()*15.8,D=-5.8+i()*18.8;if(!b(R,D))continue;let L=!u(R,D,.3),U=i()<.16&&!L,P=(L?.1:U?.36:.19)+i()*.15;h.push({x:R,z:D,y:0,w:P*(U?.8:1.25),h:P,cell:U?7:6,c:d(.72+i()*.45,.3+Iu(R*.4,D*.4)*.8),bend:.6}),A++}for(let A=0;A<1500;A++){let R=-1+i()*13.4,D=8.45+Math.pow(i(),.8)*1.5,L=.62+(D-8.45)*.3;if(i()<.5)g(R,D,L);else{let U=(.13+i()*.12)*(.8+L*.4);h.push({x:R,z:D,y:0,w:U*1.3,h:U,cell:i()<.12?7:6,c:d(.62+i()*.4,.3+i()*.4),bend:.5})}}for(let A=0;A<1300;A++){let R=-2+i()*14.4,D=9.9+i()*5;if(i()<.45)g(R,D,1.05);else{let L=.2+i()*.2;h.push({x:R,z:D,y:0,w:L*1.3,h:L,cell:i()<.2?7:6,c:d(.7+i()*.4,.4+i()*.5),bend:.5})}}for(let A=0;A<2600;A++){let R=-3+i()*34,D=12.3+Math.pow(i(),1.7)*11;if(i()<.6)g(R,D,1.05+i()*.3);else{let L=.24+i()*.2;h.push({x:R,z:D,y:0,w:L*1.35,h:L,cell:i()<.2?7:6,c:d(.7+i()*.4,.4+i()*.5),bend:.5})}}for(let A=0;A<2300;A++){let R=i()<.84,D=R?27.6+Math.pow(i(),1.4)*34:-1.6-i()*14,L=-5.6+i()*19.5,U=R?1.1+(D-27.6)*.035:1.4;if(i()<.58)g(D,L,U);else{let P=(.26+i()*.24)*U;h.push({x:D,z:L,y:0,w:P*1.4,h:P,cell:i()<.2?7:6,c:d(.72+i()*.4,.4+i()*.5),bend:.45})}}for(let A=0;A<7600;){let R=i(),D=-16+i()*78,L=R<.8?-5-Math.pow(i(),1.25)*46:13+i()*14;if(D<28&&D>12&&L>-5.6&&L<13.1||D<12.2&&D>-1&&L>-7.4&&L<13.1)continue;let U=Math.min(1,Math.max(0,(-L-6)/40));if(i()<.55)g(D,L,1.4+i()*.8+U*1.3);else{let P=(.35+i()*.35)*(1+U*1.2);h.push({x:D,z:L,y:0,w:P*1.8,h:P,cell:i()<.25?7:6,c:d(.75+i()*.4,.5+i()*.5),bend:.35})}A++}n.add(y_(h,r,i)),n.userData.fieldPath=Lp,n.userData.clearing=ul;let m=160,p=Fe.degToRad(-12),x=Fe.degToRad(78),y=new Qn(m,64,24,0,Math.PI*2,Math.PI/2-x,x-p),_=y.attributes.position,E=y.attributes.uv;for(let A=0;A<_.count;A++){let R=_.getX(A),D=_.getY(A),L=_.getZ(A);E.setY(A,1-(Math.asin(Fe.clamp(D/m,-1,1))-p)/(x-p));let U=Math.atan2(R,-L)/(Math.PI*2)+.5,P=A%65;(P===0||P===64)&&(U=(Math.round(U),U)),E.setX(A,U)}for(let A=0;A*65<_.count;A++)for(let R=1;R<65;R++){let D=E.getX(A*65+R-1),L=E.getX(A*65+R);for(;L-D>.5;)L-=1;for(;D-L>.5;)L+=1;E.setX(A*65+R,L)}r.tex.pano.wrapS=zt;let M=new we(y,new Mt({map:r.tex.pano,side:Ft,fog:!1,toneMapped:!1,depthWrite:!1}));M.position.set(13,-8.5,5),M.renderOrder=-1,M.layers.set(1),M.userData.baked=!0,M.raycast=()=>{},n.add(M);let v=new ca("#f3cda6",26,120);return n.traverse(A=>{A.matrixAutoUpdate=A===n,(!A.userData.baked||A===M)&&A.updateMatrix()}),n.updateMatrixWorld(!0),{id:"garden",root:n,spots:s,blocks:c,width:26.6,depth:12.4,screens:[],lamps:[],night:!1,fog:v,mask:(A,R)=>A>12+.25&&u(A,R,-.12)}}var es={more:{}};async function M_(r){let e=r.includes("?")?r.slice(r.indexOf("?")):"",t=r.slice(0,r.lastIndexOf("/")+1),n=await Su(t,"home",["home","garage"],e);await Promise.all([...["view_day","view_dusk","view_night","crumple","duvet","fabric"].map(async s=>{n.tex[s]=await Ji(`${t}tex/${s}.webp${e}`,s!=="crumple",!s.startsWith("view"),4)})]);let i=await Promise.all(["env_day","env_night"].map(s=>Ji(`${t}${s}.webp${e}`,!1,!1,1)));for(let s of i)s.wrapS=zt;return n.env=[i[0],i[1]],n.own.push(...i),n}function Np(r,e){let t=r.includes("?")?r.slice(r.indexOf("?")):"",n=r.slice(0,r.lastIndexOf("/")+1);return es.more[e]||=mp(n,e,t,e==="garden"?["pano","flora"]:e==="work"?["view_day"]:[],e==="garden"?.8:.5).catch(i=>{throw delete es.more[e],new Error(e+": "+(i?.message||i))})}function Du(r,e){return es.home||=M_(r).catch(t=>{throw es.home=void 0,new Error("home: "+(t?.message||t))}),es.people||=cl(e).catch(t=>{throw es.people=void 0,new Error("people: "+(t?.message||t))}),Promise.all([es.people,es.home])}var Up=()=>Math.min(2,window.devicePixelRatio||1),Yn=.2,Ka=class{cols;rows;block;constructor(e,t,n,i=[],s){this.cols=Math.ceil((e+.2)/Yn),this.rows=Math.ceil(t/Yn),this.block=new Uint8Array(this.cols*this.rows);let a=.22,o=(c,l,h,u)=>{for(let f=0;f<this.rows;f++)for(let d=0;d<this.cols;d++){let g=(d+.5)*Yn,b=(f+.5)*Yn;g>c-a&&g<l+a&&b>h-a&&b<u+a&&(this.block[f*this.cols+d]=1)}};for(let c of n)o(c.x0,c.x1,c.z0,c.z1);for(let c of i)o(c.x0,c.x1,c.z0,c.z1);if(s)for(let c=0;c<this.rows;c++)for(let l=0;l<this.cols;l++)s((l+.5)*Yn,(c+.5)*Yn)&&(this.block[c*this.cols+l]=1);o(-1,e+1,-1,.05),o(-1,e+1,t-.2,t+1),o(-1,.1,-1,t+1),o(e-.1,e+1,-1,t+1)}cell(e,t){return[Math.max(0,Math.min(this.cols-1,Math.floor(e/Yn))),Math.max(0,Math.min(this.rows-1,Math.floor(t/Yn)))]}free(e,t){return e>=0&&t>=0&&e<this.cols&&t<this.rows&&!this.block[t*this.cols+e]}nearestFree(e,t){let[n,i]=this.cell(e,t);if(this.free(n,i))return[n,i];for(let s=1;s<12;s++)for(let a=-s;a<=s;a++)for(let o=-s;o<=s;o++)if(Math.max(Math.abs(a),Math.abs(o))===s&&this.free(n+o,i+a))return[n+o,i+a];return[n,i]}line(e,t,n,i){let s=Math.ceil(Math.hypot(n-e,i-t)/(Yn*.5));for(let a=0;a<=s;a++){let o=a/Math.max(1,s),[c,l]=this.cell(e+(n-e)*o,t+(i-t)*o);if(!this.free(c,l))return!1}return!0}path(e,t,n,i){let[s,a]=this.nearestFree(e,t),[o,c]=this.nearestFree(n,i),l=this.cols*this.rows,h=new Float32Array(l).fill(1/0),u=new Int32Array(l).fill(-1),f=[],d=a*this.cols+s,g=c*this.cols+o,b=M=>Math.hypot(M%this.cols-o,Math.floor(M/this.cols)-c),m=new Float32Array(l).fill(1/0);h[d]=0,m[d]=b(d),f.push(d);let p=new Uint8Array(l);for(;f.length;){let M=0;for(let R=1;R<f.length;R++)m[f[R]]<m[f[M]]&&(M=R);let v=f.splice(M,1)[0];if(v===g)break;p[v]=1;let T=v%this.cols,A=Math.floor(v/this.cols);for(let R=-1;R<=1;R++)for(let D=-1;D<=1;D++){if(!R&&!D)continue;let L=T+D,U=A+R;if(!this.free(L,U)||R&&D&&(!this.free(T+D,A)||!this.free(T,A+R)))continue;let P=U*this.cols+L;if(p[P])continue;let F=h[v]+(R&&D?1.414:1);F<h[P]&&(h[P]=F,m[P]=F+b(P),u[P]=v,f.includes(P)||f.push(P))}}if(u[g]===-1&&g!==d)return[new _e(n,i)];let x=[];for(let M=g;M!==-1;M=u[M])x.unshift(new _e((M%this.cols+.5)*Yn,(Math.floor(M/this.cols)+.5)*Yn));x.push(new _e(n,i));let y=[],_=new _e(e,t),E=0;for(;E<x.length;){let M=x.length-1;for(;M>E&&!this.line(_.x,_.y,x[M].x,x[M].y);)M--;y.push(x[M]),_=x[M],E=M+1}return y}},dl=class r{constructor(e,t,n,i,s={}){this.canvas=e;this.people=t;this.baked=n;try{this.renderer=new Ir({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch(g){let b=!0;try{let m=e.getContext("webgl2");b=!m||m.isContextLost()}catch{}throw new Error((b?"gpu-stuck ":"")+"webgl: "+(g?.message||g))}e.addEventListener("webglcontextlost",g=>{g.preventDefault(),this.stop(),this.disposed||this.onEvent?.({type:"lost"})}),e.addEventListener("webglcontextrestored",()=>{this.disposed||(this.onEvent?.({type:"restored"}),this.start())}),this.mark("gl"),this.quality=s.safe||s.low?0:2,this.renderer.setPixelRatio(s.safe?1:s.low?1.25:Up()),this.renderer.shadowMap.enabled=!s.safe,this.renderer.shadowMap.type=_r,this.renderer.toneMapping=As,this.renderer.outputColorSpace=st,this.backdrop(!!s.dark),this.hemi=new _s("#fff6ea","#9c8fb5",s.safe?1.5:s.lite?1.25:.7),this.scene.add(this.hemi),this.sun=new Fn("#fff1dc",2.6),this.sun.castShadow=!s.safe;let a=s.low||Ur?1024:2048;this.sun.shadow.mapSize.set(a,a),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,Object.assign(this.sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:40}),this.sun.shadow.radius=4,this.scene.add(this.sun,this.sun.target),this.fill=new Fn("#dfe6ff",.5),this.fill.position.set(6,4,14),this.scene.add(this.fill),this.rim=new Fn("#d9ccff",.9),this.rim.position.set(0,7,-8),this.scene.add(this.rim,this.rim.target),this.house=Mp(n),Ga(n,!0,[0,0,-.1],[11.5,3.2,7.5],[5.7,1.4,3]),this.scene.add(this.house.root),this.collectWalls(this.house.root);let o=this.house.spots.doorA.z;this.nav=new Ka(On,En,this.house.blocks,[{x0:Mn,x1:Tt,z0:-1,z1:o-.42},{x0:Mn,x1:Tt,z0:o+.42,z1:En+1}]),this.places.home={root:this.house.root,spots:this.house.spots,width:On,nav:this.nav,screens:[this.house.tv,this.house.monitor,this.house.wallscreen],night:!1},this.house.root.traverse(g=>{g.name==="fish"&&this.fish.push(g)});for(let g of this.house.bed.pillows)g.geometry.userData.fine||(g.geometry.dispose(),g.geometry=al());this.house.root.updateMatrixWorld(!0),this.house.root.traverse(g=>{let b=g,m=b.material;if(!(!b.isMesh||!m))for(let[p,x]of[[this.house.tv.tex,this.gz.tv],[this.house.monitor.tex,this.gz.mon]])(m.map===p||m.emissiveMap===p)&&new Gt().setFromObject(b).getCenter(x)}),this.camera.layers.enable(1),this.quilt=new rl(this.house.bed,.66,n),this.quilt.mesh.userData.id="bed",this.house.root.add(this.quilt.mesh),this.screens=this.places.home.screens,this.carBase.copy(this.house.car.position);for(let g of[-.45,.45]){let b=new ys("#fff3d6",0,7,.5,.6,1.2);b.position.set(this.house.car.position.x+2,.65,this.house.car.position.z+g),b.target.position.set(b.position.x+4,.1,b.position.z),this.scene.add(b,b.target),this.headlights.push(b)}this.avatar=new Hr(t,i),this.avatar.onDressed=()=>za(this.avatar.root),this.avatar.root.position.set(4.3,0,3.4),za(this.avatar.root),this.scene.add(this.avatar.root),this.shadowBlob=new we(new rn(.9,.9),new Mt({map:il(),transparent:!0,depthWrite:!1,opacity:.6})),this.shadowBlob.rotation.x=-Math.PI/2,this.scene.add(this.shadowBlob),this.avatar.play("Idle_Calm",0);let c=document.createElement("canvas");c.width=c.height=64;let l=c.getContext("2d"),h=l.createRadialGradient(32,32,2,32,32,30);h.addColorStop(0,"rgba(230,230,240,0.9)"),h.addColorStop(1,"rgba(230,230,240,0)"),l.fillStyle=h,l.fillRect(0,0,64,64),this.puffMat=new Ei({map:new In(c),transparent:!0,depthWrite:!1});let u=document.createElement("canvas");u.width=u.height=64;let f=u.getContext("2d");f&&(f.font="900 52px Rubik, system-ui, sans-serif",f.textAlign="center",f.textBaseline="middle",f.lineWidth=8,f.strokeStyle="#3b3552",f.strokeText("z",32,34),f.fillStyle="#ffffff",f.fillText("z",32,34));let d=new In(u);d.colorSpace=st,this.zMat=new Ei({map:d,transparent:!0,depthWrite:!1}),this.engine.onState=g=>this.onEvent?.({type:"engine",state:g}),this.applyTime(),this.mark("built")}canvas;people;baked;renderer;scene=new Mi;camera=new At(30,1,.3,420);house;avatar;nav;engine=new ll;onEvent;onScreens;raf=0;last=0;w=1;h=1;t=0;path=[];goal=null;activity="idle";zoom=1;yaw=0;pitch=Fe.degToRad(34);yawS=0;pitchS=Fe.degToRad(34);spanT=-1;spanS=-1;camZ=En*.48;fade=[];orbit(e,t){this.yaw=Fe.clamp(this.yaw-e*.0085,-1.95,1.95),this.pitchT=null,this.pitch=Fe.clamp(this.pitch+t*.005,Fe.degToRad(this.placeId==="garden"?8:14),Fe.degToRad(72))}pinch(e){if(!(e>0))return;let t=this.width+1.5;this.spanT=Fe.clamp((this.spanT>0?this.spanT:4.8)/e,1.5,t)}viewAll(e){this.yaw=0;let t=this.placeId==="garden";this.pitchT=null,e||(this.gardenPart=-1),this.pitch=Fe.degToRad(t?e?24:10:34),this.spanT=e?t?15.5:this.width+1.5:Math.min(4.8,this.width+.6),this.zoom=e?0:1}collectWalls(e){for(let t of this.fade){let n=t.mesh.userData.origMats;t.mesh.material=n.length===1?n[0]:n}this.fade=[],e.traverse(t=>{let n=t;if(!n.isMesh||typeof n.userData.wallX!="number")return;let i=Array.isArray(n.material)?n.material:[n.material];n.userData.origMats=i;let s=i.map(a=>a.clone());n.material=s.length===1?s[0]:s,this.fade.push({mesh:n,x:n.userData.wallX,mats:s,a:1})})}camX=5;camZoom=1;sun;hemi;fill;rim;puffs=[];puffMat;zMat;shadowBlob;headlights=[];carBase=new C;prop=null;drinkT=0;quilt;bg=new se("#ede7ff");hourOverride=null;placeId="home";present=!0;places={};width=On;screens=[];nextSwap=0;fish=[];autopilot=!0;idleSince=0;focusX=null;lastAct="idle";focus(e){this.focusX=e}setMuted(e){this.engine.setMuted(e)}smoke(){if(this.seated()){this.after(this.stand(),()=>this.smoke());return}let e=this.house.spots.smoke,t=this.avatar.root.position;if(this.placeId==="home"&&Math.hypot(t.x-e.x,t.z-e.z)>.4){this.doAt("smoke","smoke");return}this.startSmoke()}startSmoke(){this.leaveActivity(),this.path=[],this.goal=null,this.activity="smoke",this.avatar.play("Idle_Talking_Loop",.3),this.setProp("cig"),this.after(24,()=>{this.activity==="smoke"&&this.stand()})}dance(){if(this.seated()){this.after(this.stand(),()=>this.dance());return}this.leaveActivity(),this.path=[],this.goal=null,this.activity="dance",this.avatar.play("Dance_Loop",.3),this.after(12,()=>{this.activity==="dance"&&this.stand()})}seated(){return this.activity==="sit"||this.activity==="tv"||this.activity==="eat"||this.activity==="type"||this.activity==="sleep"}stand(){if(this.activity==="sleep")return this.getUp();let e=this.seated(),t=this.seatSpot;if(this.seatSpot=null,this.leaveActivity(),this.activity="idle",!e)return this.avatar.play("Idle_Calm",.35),0;let n=this.avatar.root,i=n.rotation.y,s=0;t?.seat&&t.pull&&(s=.6,this.moveSeat(t,!0,s),this.settleTo(n.position.x-Math.sin(i)*t.pull,n.position.z-Math.cos(i)*t.pull,i,s));let a=this.avatar.actions.get("Sitting_Exit"),o=a?Math.max(.5,a.getClip().duration-.2):.8;return this.after(s,()=>{this.activity==="idle"&&(this.avatar.play("Sitting_Exit",.3,!0),this.settleTo(n.position.x+Math.sin(i)*.22,n.position.z+Math.cos(i)*.22,i,o))}),this.busyUntil=this.t+s+o,this.after(s+o,()=>{this.activity==="idle"&&this.avatar.play("Idle_Calm",.4)}),s+o}seatSpot=null;seatMoves=[];moveSeat(e,t,n){let i=e.seat;if(i.userData.home||(i.userData.home=i.position.clone()),i.userData.ry0===void 0&&(i.userData.ry0=i.rotation.y),!!i.userData.out===t&&!this.seatMoves.some(c=>c.o===i))return;let s=i.userData.home,a=e.face*Math.PI/180,o=t?e.pull:0;this.seatMoves=this.seatMoves.filter(c=>c.o!==i),this.seatMoves.push({o:i,fx:i.position.x,fz:i.position.z,tx:s.x-Math.sin(a)*o,tz:s.z-Math.cos(a)*o,t:0,dur:n,spin:t?.16:-.12}),i.userData.out=t}seatOut(e){let t=e.face*Math.PI/180,n=e.pull||0;return{x:e.x-Math.sin(t)*n,z:e.z-Math.cos(t)*n}}static SIT_OFF=new C(0,.542,-.33);static LIE_OFF=new C(0,.949,-.043);bedMove=null;bedEnds(){let e=this.house.bed,t=this.house.spots.sleep,n=new C(t.x,e.top+.13,t.z+1.6),i=new ke().setFromEuler(new sn(-Math.PI/2,0,0)),s=n.z-.949,a=new C(e.x1+.13,0,s),o=new ke().setFromEuler(new sn(0,Math.PI/2,0));return{lieRoot:n,lieQ:i,sitRoot:a,sitQ:o}}bedPose(e){let{lieRoot:t,lieQ:n,sitRoot:i,sitQ:s}=this.bedEnds(),a=(m,p,x)=>{let y=Fe.clamp((x-m)/(p-m),0,1);return y*y*(3-2*y)},o=1.05,c=-o*a(0,.35,e)-(Math.PI/2-o)*a(.35,1,e),l=Math.PI/2*(1-a(.3,.8,e)),h=.5*a(0,.35,e)+.5*a(.35,.95,e),u=new ke().setFromEuler(new sn(0,l,0)).multiply(new ke().setFromEuler(new sn(c,0,0))),f=r.SIT_OFF.clone().lerp(r.LIE_OFF,h),d=i.clone().add(r.SIT_OFF.clone().applyQuaternion(s)),g=t.clone().add(r.LIE_OFF.clone().applyQuaternion(n));return{root:d.lerp(g,a(.3,1,e)).sub(f.applyQuaternion(u)),q:u,w:h}}lieDown(){this.bedMove={t:0,dur:2.3,dir:1,then:()=>{let e=this.avatar.root,{lieRoot:t,lieQ:n}=this.bedEnds();e.position.copy(t),e.quaternion.copy(n),this.avatar.lying=!0,this.after(.9,()=>{this.activity!=="sleep"||!this.avatar.lying||(this.quilt.drape(this.skinPoints()),this.quilt.setTop(this.quiltLine(),.035))})}}}quiltLine(){let e=c=>{let l=this.avatar.bones.get(c);return l?l.getWorldPosition(new C):null};this.avatar.root.updateMatrixWorld(!0);let t=e("upperarm_l"),n=e("upperarm_r"),i=e("spine_02"),s=e("spine_01");if(!t||!n||!i||!s)return this.house.spots.sleep.z+.4;let a=(t.z+n.z)/2+.09,o=i.z+(s.z-i.z)*.3;return(a+o)/2}dent={at:new C,d:0,cur:0,t:0,idx:null};headContact(e){let t=this.avatar.body,n=this.dent;if(!n.idx){let s=t.geometry.attributes.skinIndex,a=t.geometry.attributes.skinWeight,o=t.skeleton.bones.findIndex(c=>c.name==="Head");n.idx=[];for(let c=0;c<s.count;c++){let l=0,h=0;for(let u=0;u<4;u++){let f=a.getComponent(c,u);f>h&&(h=f,l=s.getComponent(c,u))}l===o&&n.idx.push(c)}}t.updateMatrixWorld(!0),t.skeleton.update();let i=new C;e.set(0,9,0);for(let s of n.idx)t.getVertexPosition(s,i),i.applyMatrix4(t.matrixWorld),i.y<e.y&&e.copy(i);return e.y<9}stepDent(e,t){let n=this.dent,i=this.house.bed.pillows[1];if(n.t-=e,t&&this.avatar.asleep<.985&&n.t<=0){n.t=.25;let s=new C;if(this.headContact(s)){Or(i,null);let a=yp(i,s.x,s.z,!0);a!==null&&(n.at.copy(s),n.d=Fe.clamp(a-s.y,.02,.04))}}if(t||(n.d=0),Math.abs(n.d-n.cur)<4e-4){n.cur!==n.d&&(n.cur=n.d,n.d>0?Or(i,n.at,n.cur):Or(i,null));return}n.cur+=(n.d-n.cur)*(1-Math.exp(-e*4)),Or(i,n.at,n.cur)}getUp(){let e=this.avatar.lying||this.bedMove!==null;return this.quilt.setTop(1.72,.07),e?(this.after(.45,()=>{this.avatar.lying=!1,this.bedMove={t:0,dur:2,dir:-1,then:()=>{this.quilt.drape(null),this.avatar.putOnShoes(),this.activity="sit",this.stand()}}}),this.activity="sleep",this.busyUntil=this.t+.45+2+1.4,.45+2+1.4):(this.activity="sit",this.avatar.putOnShoes(),this.stand())}skinPoints(){this.avatar.root.updateMatrixWorld(!0);let e=new C,t=[];return this.avatar.root.traverse(n=>{let i=n;if(!i.isMesh||!i.visible||/hair/i.test(i.name))return;let s=i.geometry.attributes.position,a=i.isSkinnedMesh?i:null;a&&a.skeleton.update();for(let o=0;o<s.count;o+=2)a?a.getVertexPosition(o,e):e.fromBufferAttribute(s,o),e.applyMatrix4(i.matrixWorld),t.push(e.x,e.y+.008,e.z)}),t}settle=null;busyUntil=0;walkV=0;settleTo(e,t,n,i){let s=this.avatar.root;this.settle={fx:s.position.x,fz:s.position.z,fr:s.rotation.y,tx:e,tz:t,tr:n,t:0,dur:i}}quality=2;setLow(e){this.setQuality(e?Math.min(this.quality,0):2)}setQuality(e){e!==this.quality&&(this.quality=e,this.renderer.setPixelRatio(Math.min(Up(),[1.25,1.6,2][e])),this.resize(this.w,this.h))}slow=0;fps=60;frames=0;fpsT=0;setUnlocked(e){this.house.setUnlocked(e);let t=this.house.spots.doorA.z,n=new Ka(On,En,[...this.house.blocks,...this.house.unlockBlocks()],[{x0:Mn,x1:Tt,z0:-1,z1:t-.42},{x0:Mn,x1:Tt,z0:t+.42,z1:En+1}]);this.places.home.nav=n,this.placeId==="home"&&(this.nav=n)}timers=[];after(e,t){this.timers.push({at:this.t+e,fn:t})}born=performance.now();mark(e){try{localStorage.setItem("world.stage",`${e}@${((performance.now()-this.born)/1e3).toFixed(1)}s`)}catch{}}ran=0;static async create(e,t,n,i={}){let[s,a]=await Du(n.home,n.people);await s.clothes.load(t.body,[t.bottom,t.top]);try{let o=new r(e,s,a,t,i);return o.homeUrl=n.home,o}catch(o){throw new Error("scene: "+(o?.message||o))}}resize(e,t){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setLook(e){let t=this.avatar.current?.getClip().name;this.avatar.setLook(e),za(this.avatar.root),t&&this.avatar.play(t,0)}setDark(e){this.backdrop(e)}bgDark=null;backdrop(e){if(this.bgDark===e)return;this.bgDark=e;let t=document.createElement("canvas");t.width=96,t.height=160;let n=t.getContext("2d");if(this.scene.background?.dispose?.(),!n){this.scene.background=this.bg.set(e?"#120d33":"#ede7ff");return}n.fillStyle=e?"#120d33":"#ede7ff",n.fillRect(0,0,96,160);let i=n.createRadialGradient(48,76,4,48,80,80);i.addColorStop(0,e?"rgba(74,60,150,0.85)":"rgba(255,252,246,0.95)"),i.addColorStop(.55,e?"rgba(44,34,104,0.45)":"rgba(250,244,250,0.55)"),i.addColorStop(1,e?"rgba(18,13,51,0)":"rgba(237,231,255,0)"),n.fillStyle=i,n.fillRect(0,0,96,160);let s=new In(t);s.colorSpace=st,this.scene.background=s}applyTime(){let e=new Date,t=this.hourOverride??e.getHours()+e.getMinutes()/60,n=t<6||t>=20?1:t>=18?(t-18)/2:t<7?1-(t-6):0;if(this.placeId!=="home"){let c=this.placeId==="garden",l=this.placeId==="bar";this.sun.intensity=c?2.1:l?.75:.95,this.sun.color.set(c?"#ffb873":l?"#ffbe80":"#f4f7ff"),this.hemi.intensity=.3,this.fill.intensity=c?.5:.25,this.fill.color.set(c?"#ffe2c0":"#ffffff"),this.rim.intensity=c?.5:l?.8:.4,this.rim.color.set(c?"#ffd9a8":l?"#ff7cc0":"#e6f0ff"),this.night=l?1:0;for(let h of this.house.lamps)h.userData.target=0;return}this.hemi.groundColor.set("#9c8fb5");let i=t>=17&&t<20?1-Math.abs(t-18.5)/1.5:0,s=t>=6&&t<9?1-(t-6)/3:0,a=Math.max(i,s*.6),o=1-n;this.dayTint.setRGB(1,1,1).lerp(new se(1.06,.8,.56),a).multiplyScalar(o*(1-.35*i)).add(new se(.2,.186,.222).multiplyScalar(n)),this.sun.intensity=1.15*o+.1,this.sun.color.set(a>.3?"#ffd2a0":"#fff0dc"),this.hemi.intensity=.4+.75*n,this.fill.intensity=1.5*n,this.fill.color.set("#ffcf9e"),this.rim.intensity=.55*o+.2,this.rim.color.set(n>.5?"#8f9bff":"#fff2e0");for(let c of this.house.lamps)c.userData.target=n*2.2*(this.wasAsleep?0:1);this.night=n,this.house.setTime(n>.5?"night":i>.3?"dusk":"day")}lastMix="";sunIn=1;dayTint=new se(1,1,1);mixLight(){if(this.placeId!=="home"){if(this.placeId==="garden"){let i=this.avatar.root.position,s=gp(i.x,1.2,i.z,zr);this.sunIn+=(Fe.clamp(s/1.5,.06,1)-this.sunIn)*.12,this.sun.intensity=2.1*this.sunIn}return}let e=Fe.clamp(this.house.lamps[0].intensity/2.2,0,1);nt.uDay.value.copy(this.dayTint),nt.uNight.value.setRGB(2.35*e,2.22*e,2*e),nt.uShade.value.setRGB(1.5*e,1.02*e,.58*e);let t=this.dayTint.r*.35+this.dayTint.g*.45+this.dayTint.b*.2;nt.uEnvMix.value.set(t,e*2.2);let n=`${this.dayTint.r.toFixed(3)},${this.dayTint.b.toFixed(3)},${e.toFixed(2)}`;n!==this.lastMix&&(this.lastMix=n,Eu())}ray=new Es;tap(e,t){let n=new _e(e/this.w*2-1,-(t/this.h)*2+1);this.ray.setFromCamera(n,this.camera);let i=this.ray.intersectObjects(this.scene.children,!0);for(let s of i){let a=s.object;for(;a;){if(a===this.avatar.root){this.onEvent?.({type:"avatar"});return}if(a.userData.id){this.onEvent?.({type:"item",id:a.userData.id});return}a=a.parent}if(s.point.y<.05&&s.point.z>0&&s.point.z<En){this.walkTo(s.point.x,s.point.z),this.onEvent?.({type:"floor"});return}}}walkTo(e,t,n=null){if(this.seated()){let a=this.stand();this.after(a,()=>this.walkTo(e,t,n));return}if(this.bedMove){this.after(this.bedMove.dur-this.bedMove.t+.1,()=>this.walkTo(e,t,n));return}if(this.t<this.busyUntil){this.after(this.busyUntil-this.t,()=>this.walkTo(e,t,n));return}this.settle=null;let i=this.activity;this.leaveActivity();let s=this.avatar.root.position;this.path=this.nav.path(s.x,s.z,e,t),this.goal=n,this.activity="walk",i!=="walk"&&(this.walkV=0,this.turn=null)}static CRUISE=1;static TURN_MIN=Fe.degToRad(100);static TURN_START=Fe.degToRad(35);turn=null;startTurn(e,t=null){let n=this.avatar.root,i=Math.atan2(Math.sin(e-n.rotation.y),Math.cos(e-n.rotation.y)),s=Fe.clamp(.36+.17*Math.abs(i),.5,.9);this.turn={y0:n.rotation.y,y1:n.rotation.y+i,t:0,dur:s,then:t},this.walkV=0,this.avatar.current?.getClip().name!=="Idle_Calm"&&this.avatar.play("Idle_Calm",.3),this.avatar.footOn=1,this.avatar.footHold=!0,this.avatar.turnSteps(n.rotation.y+i,s)}arrivalFace(e){let t=this.avatar.root.position,n=e.spot;if(e.stage==="beside"&&n.seat)return Math.atan2(n.seat.position.x-t.x,n.seat.position.z-t.z);switch(e.act){case"sit":case"tv":case"eat":case"type":case"cook":case"smoke":case"wardrobe":case"fridge":return n.face*Math.PI/180;case"sleep":return Math.PI/2;case"drive":return 0;default:return null}}endWalk(){this.walkV=0;let e=this.goal,t=this.avatar.root,n=e?this.arrivalFace(e):null;if(n!==null&&Math.abs(Math.atan2(Math.sin(n-t.rotation.y),Math.cos(n-t.rotation.y)))>.35){this.startTurn(n,()=>this.arrive());return}this.arrive()}stepWalk(e){let t=this.avatar.root,n=this.avatar;if(this.turn){let E=this.turn;E.t+=e;let M=Math.min(1,E.t/E.dur),v=M*M*(3-2*M);t.rotation.y=E.y0+(E.y1-E.y0)*v,this.walkV=0,M>=1&&(this.turn=null,t.rotation.y=Math.atan2(Math.sin(E.y1),Math.cos(E.y1)),E.then&&E.then());return}let i=this.path[0];if(!i){this.endWalk();return}let s=i.x-t.position.x,a=i.y-t.position.z,o=Math.hypot(s,a),c=this.path.length===1;if(o<(c?.004:.06)){this.path.shift(),this.path.length||this.endWalk();return}let l=Math.atan2(s,a),h=Math.atan2(Math.sin(l-t.rotation.y),Math.cos(l-t.rotation.y)),u=n.current!==n.actions.get("Walk_Loop");if(Math.abs(h)>(u?r.TURN_START:r.TURN_MIN)&&this.walkV<.35){this.startTurn(l);return}if(u&&n.stepping())return;let f=o,d=i.x,g=i.y,b=s/o,m=a/o;for(let E=1;E<this.path.length;E++){let M=this.path[E],v=M.x-d,T=M.y-g,A=Math.hypot(v,T);if(!(A<.001)){if((v*b+T*m)/A<Math.cos(r.TURN_MIN))break;f+=A,d=M.x,g=M.y,b=v/A,m=T/A}}o>.12&&(t.rotation.y+=h*(1-Math.exp(-e*9)));let p=Math.abs(h)>r.TURN_MIN?0:Math.max(.15,1-Math.max(0,Math.abs(h)-.1)/.5),x=r.CRUISE*p*Fe.clamp(Math.sqrt(f/.9),.3,1);this.walkV+=(x-this.walkV)*(1-Math.exp(-e*5));let y=Math.min(1,this.walkV*e/o);t.position.x+=s*y,t.position.z+=a*y;let _=n.actions.get("Walk_Loop");n.current!==_&&(_=n.play("Walk_Loop",.3),_&&(_.time=.4)),_&&(_.timeScale=Math.max(.15,this.walkV/n.walkSpeed))}doAt(e,t){let n=(this.placeId==="home"?this.house.spots:this.places[this.placeId]?.spots??{})[e];if(!n)return;if(n.seat&&n.pull&&!n.seat.userData.out){let s=this.beside(n);this.walkTo(s.x,s.y,{spot:n,act:t,stage:"beside"});return}let i=this.approach(n,t);this.walkTo(i.x,i.y,{spot:n,act:t})}beside(e){let t=e.face*Math.PI/180,n=this.avatar.root.position,i=Math.cos(t),s=-Math.sin(t),a=(n.x-e.x)*i+(n.z-e.z)*s>=0?1:-1;return new _e(e.x+i*a*.55-Math.sin(t)*(e.pull||0)*.5,e.z+s*a*.55-Math.cos(t)*(e.pull||0)*.5)}approach(e,t){let n=e.face*Math.PI/180,i=Math.sin(n),s=Math.cos(n);if(t==="sit"||t==="type"||t==="eat"||t==="tv"){let a=e.seat&&e.pull?this.seatOut(e):e;return new _e(a.x+i*.42,a.z+s*.42)}if(t==="sleep"){let a=this.bedEnds().sitRoot;return new _e(a.x+.37,a.z)}return t==="drive"?new _e(this.house.spots.carDoor.x,this.house.spots.carDoor.z):new _e(e.x,e.z)}leaveActivity(){let e=this.avatar.root;(this.avatar.lying||this.bedMove)&&(this.bedMove=null,this.quilt.drape(null),this.quilt.setTop(1.72,.07),this.dent.d=this.dent.cur=0,Or(this.house.bed.pillows[1],null)),this.avatar.putOnShoes(),this.armMode="none",e.rotation.set(0,e.rotation.y,0),e.position.y=0,e.visible=!0,this.avatar.lying=!1,this.setProp(null),this.activity==="drive"&&this.engine.stop()}arrive(){let e=this.goal;this.goal=null;let t=this.avatar.root;if(!e){this.activity="idle",this.avatar.play("Idle_Calm",.3);return}let n=e.spot,i=n.face*Math.PI/180;if(e.stage==="beside"){this.activity="idle";let s=n.seat.position;this.settleTo(t.position.x,t.position.z,Math.atan2(s.x-t.position.x,s.z-t.position.z),.3),this.avatar.play("Interact",.25,!0),this.busyUntil=this.t+.9,this.after(.35,()=>this.moveSeat(n,!0,.55)),this.after(.9,()=>{let a=this.approach(n,e.act);this.walkTo(a.x,a.y,{spot:n,act:e.act,stage:"front"})});return}switch(this.activity=e.act,e.act){case"sit":case"tv":case"eat":case"type":{let s=i,a=n.seat&&n.pull?n.pull:0;a&&this.moveSeat(n,!0,.3);let o=a?this.seatOut(n):n;this.seatSpot=n,this.settleTo(o.x+Math.sin(s)*.18,o.z+Math.cos(s)*.18,s,.55);let c=this.avatar.play("Sitting_Enter",.35,!0),l=e.act==="tv"?"Sitting_Idle_Loop":e.act==="sit"?"Sitting_Talking_Loop":"Sitting_Idle_Loop";e.act==="eat"&&this.setProp("burger");let h=c?c.getClip().duration:0;this.after(Math.max(.1,h-.15),()=>{this.activity===e.act&&(this.avatar.play(l,.3),a&&(this.moveSeat(n,!1,.75),this.settleTo(n.x+Math.sin(s)*.18,n.z+Math.cos(s)*.18,s,.75)),this.after(a?.6:.2,()=>{this.activity===e.act&&(this.armMode=e.act==="type"?"type":e.act==="eat"?"eat":"none",this.bites=0,this.biteT=-1.5)}))});break}case"sleep":{let{sitRoot:s}=this.bedEnds();this.settleTo(s.x,s.z,Math.PI/2,.55);let a=this.avatar.play("Sitting_Enter",.35,!0),o=a?a.getClip().duration:1;this.quilt.setTop(1.72,.07),this.after(Math.max(.1,o-.15),()=>{this.activity==="sleep"&&this.avatar.play("Sitting_Idle_Loop",.3)}),this.after(o+.3,()=>{if(this.activity!=="sleep"||this.avatar.lying||this.bedMove)return;let c=this.avatar.takeOffShoes(this.scene);if(c){let l=new Gt().setFromObject(c);c.position.x+=Math.max(0,this.house.bed.x1+.21-l.min.x)}}),this.after(o+.6,()=>{this.activity==="sleep"&&!this.avatar.lying&&!this.bedMove&&this.lieDown()});break}case"drive":{this.settleTo(t.position.x,t.position.z,0,.3),this.avatar.play("Interact",.2,!0),this.after(.8,()=>{this.activity==="drive"&&(this.avatar.play("Sitting_Enter",.3,!0),this.settleTo(t.position.x,t.position.z+.5,Math.PI/2,.7))}),this.after(1.5,()=>{this.activity==="drive"&&(t.visible=!1,this.engine.start())});break}case"smoke":{this.settleTo(t.position.x,t.position.z,i,.35),this.after(.35,()=>{this.activity==="smoke"&&this.startSmoke()});break}case"cook":{this.settleTo(n.x,n.z,i,.35),this.avatar.play("Idle_Calm",.3);let s=this.house.stove;this.after(.4,()=>{this.activity==="cook"&&(this.cookT=0,s.food.visible=!0,this.armMode="cook")});break}case"wardrobe":case"fridge":{this.settleTo(t.position.x,t.position.z,i,.35),this.avatar.play("Interact",.3,!0),this.after(1.6,()=>{if(this.activity===e.act&&(this.avatar.play("Idle_Calm",.4),this.activity="idle",e.act==="fridge")){this.setProp("can"),this.activity="drink",this.drinkT=-.7;let s=n.face*Math.PI/180,a=t.position.x-Math.sin(s)*.3,o=t.position.z-Math.cos(s)*.3;this.settleTo(a,o,Math.atan2(this.width*.4-a,En*.75-o),.7)}});break}case"dance":this.avatar.play("Dance_Loop",.3);break;default:this.avatar.play("Idle_Calm",.3)}}setProp(e){if(this.prop&&(this.prop.removeFromParent(),this.prop=null),this.avatar.held=null,this.avatar.grip=0,this.avatar.reach=0,this.avatar.sip=0,this.avatar.carry=0,!e)return;let t=this.avatar.bones.get("hand_r");if(!t)return;let n;if(e==="burger")n=this.baked.dyn.get("burger").clone(!0);else if(e==="shaker"){let s=new rt,a=new dt({color:"#d6d9e0",metalness:.95,roughness:.18});s.add(new we(new Dn(.04,.032,.16,18),a));let o=new we(new Dn(.018,.04,.06,18),a);o.position.y=.11,s.add(o),n=s}else if(e==="cig"){let s=new rt,a=new we(new Dn(.004,.004,.085,8),new dt({color:"#f8f9fa",roughness:.8}));a.rotation.z=Math.PI/2,s.add(a);let o=new we(new Qn(.0055,8,6),new dt({color:"#ff6b2b",emissive:"#ff4d00",emissiveIntensity:2}));o.position.x=.044,o.name="ember",s.add(o),n=s}else if(e==="can"){let s=new rt,a=new dt({color:"#c9ced6",metalness:.9,roughness:.25});s.add(new we(new Dn(.033,.033,.1,24),new dt({color:"#d7263d",metalness:.35,roughness:.3})));let o=new we(new Dn(.028,.033,.012,24),a);o.position.y=.056,s.add(o);let c=new we(new Dn(.033,.029,.01,24),a);c.position.y=-.055,s.add(c);let l=new we(new gr(.007,.0018,6,12),a);l.rotation.x=Math.PI/2,l.position.set(0,.0625,.008),s.add(l),n=s}else n=new we(new Dn(.036,.032,.1,20),new dt({color:"#f4f1ea",roughness:.35}));let i=this.avatar.holdPose();e==="cig"?n.position.set(0,.09,.04):(n.position.copy(i.pos),n.quaternion.copy(i.quat)),t.add(n),n.traverse(s=>{s.castShadow=!0}),za(n),this.prop=n,n.userData.kind=e,this.avatar.held=e==="cig"?null:n,this.avatar.heldTop.set(0,e==="can"?.062:.05,0),this.avatar.grip=e==="cig"?.45:1}homeUrl="";warmUp(){(async()=>{for(let e of["garden","work","bar"]){if(this.disposed)return;await Np(this.homeUrl,e).catch(()=>{})}})()}going=null;ready=new Map;setPlace(e,t="",n=!0){if(e===this.placeId){this.going&&(this.going=null,this.onEvent?.({type:"loading",on:!1}));return}if(e!=="home"&&!this.ready.has(e)){this.going=e,this.onEvent?.({type:"loading",on:!0});let c=()=>Np(this.homeUrl,e);c().catch(c).then(l=>{this.ready.set(e,l),!(this.going!==e||this.disposed)&&(this.going=null,this.setPlace(e,t,n),this.onEvent?.({type:"loading",on:!1}))},l=>{this.going===e&&(this.going=null,this.onEvent?.({type:"error",message:String(l?.message||l)}))});return}if(this.going=null,!this.places[e]){let c=this.ready.get(e),l=e==="work"?Ip(c,t):e==="garden"?Fp(c):Dp(c,t);this.places[e]={root:l.root,spots:l.spots,width:l.width,nav:new Ka(l.width,l.depth,l.blocks,[],l.mask),screens:l.screens,night:l.night,fog:l.fog,blocks:l.blocks}}for(let c of(this.placeId==="home"?this.baked:this.ready.get(this.placeId)).own)c.dispose();let i=this.places[this.placeId],s=this.places[e];i.root!==s.root&&(this.scene.remove(i.root),this.scene.add(s.root),this.collectWalls(s.root)),this.spanS=-1,this.spanT=-1,this.yaw=0,this.pitch=Fe.degToRad(e==="bar"?20:e==="work"?28:34),e!=="home"&&this.engine.stop();for(let c of this.headlights)c.visible=e==="home";this.placeId=e,this.scene.fog=s.fog??null;let a=e==="bar"?2.3:e==="work"?1.12:1;nt.uDay.value.setRGB(a,a,a),nt.uNight.value.setRGB(0,0,0),nt.uEnvMix.value.set(e==="bar"?1.7:1,0),nt.uTv.value.setRGB(0,0,0),e==="home"?Ga(this.baked,!0,[0,0,-.1],[11.5,3.2,7.5],[5.7,1.4,3]):e==="garden"?(Ga(this.ready.get(e),!1,[-400,-2,-400],[430,400,430],[13,1.4,5]),nt.uShade.value.setRGB(1.7,1.2,.62)):(Ga(this.ready.get(e),!1,[0,0,-.1],[9,3.4,8],[4.5,1.5,3.3]),nt.uShade.value.setRGB(1.5,1.02,.58)),this.lastMix="",this.roof=s.root.getObjectByName("pergola-roof")??null,this.roofMats=[],this.roof?.traverse(c=>{let l=c.material;c.isMesh&&l&&!this.roofMats.includes(l)&&this.roofMats.push(l)}),this.roofA=1,this.gardenPart=-1,this.pitchT=null,e==="garden"&&(this.pitch=Fe.degToRad(11)),this.nav=s.nav,this.width=s.width,this.screens=s.screens,this.present=n,this.leaveActivity(),this.path=[],this.goal=null;let o=this.avatar.root;o.visible=n,this.shadowBlob.visible=n,e==="home"?(o.position.set(4.3,0,3.4),o.rotation.y=0,this.activity="idle",this.avatar.play("Idle_Calm",0)):e==="work"?this.startShiftWork(!0):e==="garden"?(o.position.set(7.5,0,3.1),o.rotation.y=0,this.activity="idle",this.avatar.play("Idle_Calm",0)):this.startBar(),this.camX=e==="home"?o.position.x:s.width/2,this.applyTime()}startShiftWork(e){let t=this.places.work.spots[e?"bench":"kneel"],n=this.avatar.root;n.position.set(t.x,0,t.z),n.rotation.y=t.face*Math.PI/180,this.activity=e?"work":"kneel",this.avatar.play(e?"Idle_Talking_Loop":"Fixing_Kneeling",.4),this.nextSwap=this.t+(e?14:8)}startBar(){let e=this.places.bar.spots.bar,t=this.avatar.root;t.position.set(e.x,0,e.z),t.rotation.y=0,this.activity="shake",this.avatar.play("Idle_Talking_Loop",.3),this.setProp("shaker"),this.nextSwap=this.t+6}toggleEngine(){if(this.engine.state==="off")this.doAt("car","drive");else{this.engine.stop();let e=this.avatar.root,t=this.house.spots.carDoor;e.visible=!0,e.position.set(t.x,0,t.z+.4),e.rotation.set(0,Math.PI,0),this.activity="sit",this.avatar.play("Sitting_Idle_Loop",0),this.after(.15,()=>{this.activity==="sit"&&this.stand()})}}gas(e){this.engine.throttle=e?1:0}warm=!1;start(){cancelAnimationFrame(this.raf),this.warm||(this.warm=!0,setTimeout(()=>this.warmUp(),5e3));let e=t=>{let n=Math.min(.05,(t-(this.last||t))/1e3);this.last=t;try{this.step(n),this.renderer.render(this.scene,this.camera)}catch(i){this.onEvent?.({type:"error",message:"frame: "+(i?.message||i)});return}this.frames++,this.ran<2?(this.ran++,this.mark(this.ran===1?"frame1":"frame2")):this.ran===2&&performance.now()-this.born>6e3&&(this.ran=3,this.mark("running")),this.fpsT+=n,this.fpsT>2&&(this.fps=this.frames/this.fpsT,this.frames=0,this.fpsT=0,this.slow=this.fps<40?this.slow+1:0,this.slow>=2&&this.quality>0&&(this.slow=0,this.setQuality(this.quality-1))),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.last=0}step(e){if(this.t+=e,this.timers.length){let F=this.timers.filter(B=>B.at<=this.t);this.timers=this.timers.filter(B=>B.at>this.t),F.forEach(B=>B.fn())}let t=this.avatar.root;if(this.activity==="walk"&&this.stepWalk(e),this.activity!=="walk"&&(this.walkV=0,this.turn=null),this.settle){let F=this.settle;F.t+=e;let B=Math.min(1,F.t/F.dur),z=B*B*(3-2*B),Z=F.tr-F.fr;Z=Math.atan2(Math.sin(Z),Math.cos(Z)),t.position.x=F.fx+(F.tx-F.fx)*z,t.position.z=F.fz+(F.tz-F.fz)*z,t.rotation.y=F.fr+Z*z,B>=1&&(this.settle=null)}if(this.activity!==this.lastAct&&(this.lastAct=this.activity,this.activity==="idle"&&(this.idleSince=this.t)),this.tickNeeds(e),this.autopilot&&this.activity==="sleep"&&this.avatar.lying&&!this.bedMove){let F=this.hourOverride??new Date().getHours();F>=6&&F<23&&this.needs.energy>=.97&&this.stand()}if(this.autopilot&&this.placeId==="home"&&this.present&&this.activity==="idle"&&this.t-this.idleSince>8&&this.engine.state==="off"&&this.t>this.busyUntil&&(this.idleSince=this.t,this.autoNext()),this.present&&this.t>this.nextSwap&&(this.placeId==="work"&&(this.activity==="work"||this.activity==="kneel")?this.startShiftWork(this.activity!=="work"):this.placeId==="bar"&&this.activity==="shake"&&(this.avatar.play("Interact",.3,!0),this.after(1.4,()=>{this.activity==="shake"&&this.avatar.play("Idle_Talking_Loop",.4)}),this.nextSwap=this.t+5+Math.random()*4)),this.activity==="smoke"&&this.prop&&Math.random()<e*3){let F=new C;(this.prop.getObjectByName("ember")||this.prop).getWorldPosition(F);let B=new $n(this.puffMat.clone());B.position.copy(F),B.scale.setScalar(.05),this.scene.add(B),this.puffs.push({m:B,born:this.t,life:2.2,v:new C((Math.random()-.5)*.06,.18,(Math.random()-.5)*.06)})}Math.floor(this.t*2)!==Math.floor((this.t-e)*2)&&this.onScreens?.(this.screens,this.placeId,this.t),this.fish.forEach((F,B)=>{F.position.x=Math.sin(this.t*.6+B*1.7)*.22,F.rotation.y=Math.cos(this.t*.6+B*1.7)>0?0:Math.PI}),this.stepFurniture(e);{let F=this.avatar,B=F.current?.getClip().name,z=this.settle&&Math.hypot(this.settle.tx-this.settle.fx,this.settle.tz-this.settle.fz)>.05;F.footOn=t.visible&&!F.lying&&!this.bedMove&&t.position.y===0&&!z&&(this.activity==="walk"||B==="Idle_Calm")?1:0,F.footHold=B==="Idle_Calm"}this.avatar.gazeAt=this.gazeTarget(),this.avatar.eyesShut=this.activity==="sleep"&&this.avatar.lying,this.avatar.update(e),this.shadowBlob.position.set(t.position.x,.012,t.position.z),this.shadowBlob.visible=t.visible&&this.activity!=="sleep",this.engine.tick(e);let n=this.house.car,i=this.engine.state==="running",s=Math.min(1,this.engine.rpm/6500);if(n.position.copy(this.carBase),this.engine.state!=="off"){let F=.004+s*.01;n.position.y+=Math.sin(this.t*(40+s*120))*F,n.rotation.z=Math.sin(this.t*31)*F*.6}else n.rotation.z=0;for(let F of this.headlights)F.intensity+=((i?18:0)-F.intensity)*Math.min(1,e*6);if(nt.uTime.value=this.t,nt.uCar.value+=((i?1:0)-nt.uCar.value)*Math.min(1,e*6),i&&Math.random()<e*(6+s*30)){let F=new $n(this.puffMat.clone()),B=n.position.x-2.25;F.position.set(B,.25,n.position.z+.45),F.scale.setScalar(.18),this.scene.add(F),this.puffs.push({m:F,born:this.t,life:1.2+Math.random()*.6,v:new C(-.6-s*1.6,.25+Math.random()*.2,(Math.random()-.5)*.2)})}this.puffs=this.puffs.filter(F=>{let B=(this.t-F.born)/F.life;return B>=1?(F.m.removeFromParent(),F.m.material.dispose(),!1):(F.m.position.addScaledVector(F.v,e),F.m.scale.setScalar(F.z?.07+B*.09:F.life>2?.05+B*.35:.18+B*.8),F.z&&(F.m.position.x+=Math.sin(this.t*2.2+F.born)*e*.05),F.m.material.opacity=F.z?Math.min(1,B*5)*(1-B):(1-B)*(this.engine.popping?.9:.55),!0)});let a=!!this.prop&&(this.prop.userData.kind==="can"||this.prop.userData.kind==="mug")&&!["sit","type","eat","tv","sleep","drive"].includes(this.activity);if(this.avatar.carry+=((a?1:0)-this.avatar.carry)*(1-Math.exp(-e*6)),this.activity==="drink"&&this.prop){this.drinkT+=e;let F=6.2,B=Math.floor(Math.max(0,this.drinkT)/F),z=this.drinkT<0?0:this.drinkT-B*F,Z=(G,Y,te)=>{let Ee=Fe.clamp((te-G)/(Y-G),0,1);return Ee*Ee*(3-2*Ee)};this.avatar.reach=Z(0,1,z)*(1-Z(2.9,3.9,z)),this.avatar.sip=Z(1,1.5,z)*(1-Z(2.5,2.9,z)),B>=3&&(this.setProp(null),this.activity="idle")}let o=this.width,c=o+1.5,l=Math.min(4.3,o+.6);this.spanT<0&&(this.spanT=this.zoom>=.5?l:c),this.spanS<0&&(this.spanS=this.spanT);let h=F=>1-Math.exp(-e*F);this.spanS+=(this.spanT-this.spanS)*h(7),this.yawS+=(this.yaw-this.yawS)*h(9),this.pitchS+=(this.pitch-this.pitchS)*h(9);let u=Fe.clamp((c-this.spanS)/Math.max(.01,c-l),0,1);this.camZoom=u;let f=this.activity==="drive"||!t.visible&&this.engine.state!=="off",d=this.focusX!==null?this.focusX:this.placeId!=="home"?this.present?t.position.x:o/2:f?n.position.x:t.position.x,g=f?n.position.z:t.position.z,b=this.spanS/2,m=Math.min(1,Math.abs(this.yawS)/.8),p=b-.4,x=o+.4-b,y=p<x?Math.max(p,Math.min(x,d)):o/2,_=u>.5?y+(d-y)*m:o/2;this.camX+=(_-this.camX)*h(2.5);let E=this.camX*u+o/2*(1-u),M=En*.48+(g-En*.48)*u*(.35+.65*m);this.camZ+=(M-this.camZ)*h(2.5);let v=this.camZ,T=.8+.25*Fe.clamp((l-this.spanS)/(l-1.5),0,1),A=this.w/this.h,R=b/Math.tan(Fe.degToRad(this.camera.fov)/2)/Math.max(.35,A),D=Math.cos(this.pitchS),L=Math.sin(this.pitchS);this.camera.position.set(E+Math.sin(this.yawS)*D*R,T+L*R,v+Math.cos(this.yawS)*D*R),this.camera.lookAt(E,T,v);let U=this.scene.fog;U&&(U.near=R+16,U.far=R+125);let P=this.camera.position;for(let F of this.fade){let Z=(P.x-F.x)*(E-F.x)<0||P.z>En&&Math.abs(P.x-F.x)<.8?.1:1;F.a+=(Z-F.a)*h(10);let G=F.a<.985;for(let Y of F.mats)Y.transparent!==G&&(Y.transparent=G,Y.needsUpdate=!0),Y.opacity=G?F.a:1,Y.depthWrite=!G;F.mesh.userData.baked||(F.mesh.castShadow=!G)}if(this.placeId==="garden"){let F=this.avatar.root.position,B=this.roof?.userData.area,z=F.x>12.6?2:B&&F.x>B.x0&&F.x<B.x1&&F.z>B.z0&&F.z<B.z1?1:0;z!==this.gardenPart&&!(this.spanT>9)&&(this.gardenPart=z,this.pitchT=Fe.degToRad([21,11,9.5][z])),this.pitchT!==null&&(this.pitch+=(this.pitchT-this.pitch)*(1-Math.exp(-e*2.2)),Math.abs(this.pitchT-this.pitch)<.004&&(this.pitchT=null))}if(this.roof){let F=this.roof.userData.area,B=this.avatar.root.position,z=this.avatar.root.visible&&B.x>F.x0&&B.x<F.x1&&B.z>F.z0&&B.z<F.z1&&this.pitch>.33;this.roofA+=((z?0:1)-this.roofA)*(1-Math.exp(-e*6));let Z=this.roofA<.985;this.roof.visible=this.roofA>.015;for(let G of this.roofMats)G.transparent!==Z&&(G.transparent=Z,G.needsUpdate=!0),G.opacity=Z?this.roofA:1,G.depthWrite=!Z}this.placeId==="garden"?(this.sun.position.set(E+zr.x*14,zr.y*14,3+zr.z*14),this.sun.target.position.set(E,0,3)):(this.sun.position.set(E-5,11,9),this.sun.target.position.set(E,0,2)),this.rim.position.set(E+2,7,-8),this.rim.target.position.set(E,.8,3),Math.floor(this.t)!==Math.floor(this.t-e)&&Math.floor(this.t)%30===0&&this.applyTime()}stepFurniture(e){let t=this.avatar.root,n=this.avatar,i=b=>b*b*(3-2*b);if(this.seatMoves=this.seatMoves.filter(b=>{b.t+=e;let m=Math.min(1,b.t/b.dur),p=i(m);return b.o.position.x=b.fx+(b.tx-b.fx)*p,b.o.position.z=b.fz+(b.tz-b.fz)*p,b.o.rotation.y=b.o.userData.ry0+Math.sin(Math.PI*m)*b.spin,m<1}),this.placeId==="home")for(let b of Object.values(this.house.spots)){let m=b.seat;if(!m||!m.userData.out||b===this.seatSpot||this.goal?.spot===b||this.seatMoves.some(x=>x.o===m))continue;let p=m.userData.home;Math.hypot(t.position.x-p.x,t.position.z-p.z)>.85&&this.moveSeat(b,!1,.7)}if(this.bedMove){let b=this.bedMove;b.t+=e;let m=Math.min(1,b.t/b.dur),p=b.dir>0?m:1-m,{root:x,q:y,w:_}=this.bedPose(p);t.position.copy(x),t.quaternion.copy(y),this.avatar.mix("Sitting_Idle_Loop","Lie_Back",_),this.settle=null,m>=1&&(this.bedMove=null,b.then())}this.quilt.update(e);let s=this.activity==="sleep"&&n.lying;if(s&&Math.random()<e*.55){let b=new C;n.bones.get("Head")?.getWorldPosition(b);let m=new $n(this.zMat.clone());m.position.copy(b).add(new C(.05,.18,.05)),m.scale.setScalar(.07),this.scene.add(m),this.puffs.push({m,born:this.t,life:3.2,v:new C(.03,.16,.02),z:!0})}s!==this.wasAsleep&&(this.wasAsleep=s,this.applyTime());let a=1-Math.exp(-e*8);for(let b of this.house.lamps)b.userData.target!==void 0&&(b.intensity+=(b.userData.target-b.intensity)*a);for(let b of this.house.glows){let m=Fe.clamp(b.light.intensity/b.max,0,1);b.halo.material.opacity=m*.42*(b.k??1),b.halo.visible=m>.01}this.mixLight();let o=this.placeId==="home"&&this.activity==="tv";this.tvMix+=((o?1:0)-this.tvMix)*(1-Math.exp(-e*3));let c=(.8+.16*Math.sin(this.t*4.4)+.09*Math.sin(this.t*8.2+1.3)+.05*Math.sin(this.t*21))*this.tvMix*(.25+.75*this.night);nt.uTv.value.setRGB(1*c,1.45*c,2.3*c);let l=this.house.stove,h=this.activity==="cook"&&this.armMode==="cook"&&this.cookT>=0,u=l.burner.material;if(u.emissiveIntensity+=((h?1.8:0)-u.emissiveIntensity)*(1-Math.exp(-e*2)),h){this.cookT+=e;let b=this.cookT,m=Math.max(0,Math.sin(b*2.2))**6;if(l.pan.position.z=.12+Math.sin(b*7)*.012+m*.03,l.pan.rotation.x=-m*.12,l.food.position.y=.018+m*.04,l.food.material.color.set("#c8735e").lerp(new se("#6b3a20"),Math.min(1,b/9)),Math.random()<e*5){let p=new C;l.food.getWorldPosition(p);let x=new $n(this.puffMat.clone());x.position.copy(p).add(new C((Math.random()-.5)*.08,.03,(Math.random()-.5)*.08)),x.scale.setScalar(.05),this.scene.add(x),this.puffs.push({m:x,born:this.t,life:2.4,v:new C((Math.random()-.5)*.05,.22,(Math.random()-.5)*.05)})}b>10&&(this.cookT=-1,l.food.visible=!1,l.pan.position.z=.12,l.pan.rotation.x=0,this.armMode="none",this.activity="idle",this.after(.4,()=>{this.activity==="idle"&&this.doAt("eat","eat")}))}else this.activity!=="cook"&&l.food.visible&&(l.food.visible=!1,this.cookT=-1);if(this.placeId==="home"){let b=this.house.spots.doorA.z,m=Math.hypot(t.position.x-Mn-.1,t.position.z-b)<1.9&&t.visible;this.doorA+=((m?1:0)-this.doorA)*(1-Math.exp(-e*(m?6:2.5))),this.house.door.rotation.y=-1.45*this.doorA*(1+.04*Math.sin(this.doorA*Math.PI));let x=this.activity==="smoke"&&Math.hypot(t.position.x-this.house.spots.smoke.x,t.position.z-this.house.spots.smoke.z)<.6?.42:0;Math.abs(x-this.roll)>.001&&(this.roll+=(x-this.roll)*(1-Math.exp(-e*1.2)),this.house.setRoll(this.roll))}let f=1-Math.exp(-e*3),d=n.lying&&this.activity==="sleep";!n.shoesWorn&&this.activity!=="sleep"&&n.putOnShoes(),this.stepDent(e,d),n.pillow+=((d?.62:0)-n.pillow)*f,n.asleep+=((d?1:0)-n.asleep)*(1-Math.exp(-e*(d?.6:3)));let g=1-Math.exp(-e*7);for(let b of["l","r"]){let m=n.arms[b];if(m.surf=null,d){let y=n.bones.get("pelvis");if(y){let _=y.getWorldPosition(new C);b==="r"?(this.want.set(_.x-.07,_.y+.15,_.z-.1),m.pole.set(-1,-.6,.2),m.lay=-.12):(this.want.set(_.x+.3,this.house.bed.top+.035,_.z),m.pole.set(1,.15,-.4),m.lay=0),m.at.lerp(this.want,m.w<.05?1:g),m.keep="arm",m.handQ=null,m.surf=b==="l"?this.house.bed.top:null}}let p=d?1:0,x=this.activity==="type"||this.activity==="eat"||this.activity==="cook"?this.armMode:"none";if(!d&&x==="type"){let y=this.house.spots.keys,_=this.house.spots.mouse,E=this.t,M=b==="r"?1:-1,v=b==="r"&&Math.sin(E*.45)>.55,T=A=>.011*Math.pow(Math.max(0,Math.sin(E*15+A)),3);v?this.want.set(_.x,_.y+.03,_.z+.085):this.want.set(y.x+M*(.1+.02*Math.sin(E*.8+M)),y.y+.03+T(M*1.3),y.z+.1),m.at.lerp(this.want,m.w<.05?1:g),m.pole.set(M*.7,-1,.5),m.lay=-.18,m.keep="arm",m.handQ=null,p=1}else if(!d&&x==="cook"){let y=this.house.stove;b==="r"?(y.handle.getWorldPosition(m.at),m.pole.set(.8,-1,.4),m.lay=null):(m.at.set(y.pan.parent.position.x-.3,.93,y.pan.parent.position.z+.3),m.pole.set(-.8,-1,.3),m.lay=-.05),m.keep="arm",m.handQ=null,p=1}else if(!d&&x==="eat"){let y=this.house.spots.plate,_=b==="r"?1:-1;this.want.set(y.x+_*.17,y.y+.02+(b==="r"?.05:0),y.z+.36),m.at.lerp(this.want,m.w<.05?1:g),m.pole.set(_*.7,-1,.5),m.lay=b==="r"?null:-.05,m.keep="arm",m.handQ=null,p=b==="r"?1-n.reach:1}m.w+=(p-m.w)*f}if(this.activity==="eat"&&this.armMode==="eat"&&this.prop){this.biteT+=e;let b=5.2,m=this.biteT,p=(x,y,_)=>{let E=Fe.clamp((_-x)/(y-x),0,1);return E*E*(3-2*E)};n.reach=m<0?0:p(0,.9,m)*(1-p(1.9,2.8,m)),n.sip=0,m>1.3&&this.prop.userData.bit!==this.bites&&(this.prop.userData.bit=this.bites,this.prop.scale.multiplyScalar(.84)),m>=b&&(this.biteT=0,this.bites++),this.bites>=4&&(this.setProp(null),this.armMode="none",this.after(2.5,()=>{this.activity==="eat"&&this.stand()}))}}gz={tv:new C(5.4,1.5,.1),mon:new C(7.9,1.05,.3),pt:new C};gazeTarget(){let e=this.gz,t=this.activity;if(!this.avatar.root.visible||this.placeId!=="home"||this.bedMove||this.avatar.lying)return null;if(t==="tv")return e.tv;if(t==="type"&&this.armMode==="type")return e.mon;if(t==="cook"&&this.armMode==="cook")return this.house.stove.pan.getWorldPosition(e.pt);if(t==="eat"&&this.armMode==="eat"){let n=this.house.spots.plate;return e.pt.set(n.x,n.y??.78,n.z)}return null}armMode="none";want=new C;wasAsleep=!1;night=0;roof=null;roofMats=[];roofA=1;gardenPart=-1;pitchT=null;tvMix=0;cookT=-1;doorA=0;roll=0;bites=0;biteT=0;needs={hunger:.35,fun:.6,energy:.8};lastJobs=[];tickNeeds(e){let t=this.needs,n=this.activity,i=s=>Fe.clamp(s,0,1);t.hunger=i(t.hunger+e/420),t.fun=i(t.fun-e/300+(n==="tv"||n==="dance"?e/35:n==="type"?e/60:0)),t.energy=i(t.energy-(n==="sleep"?-e/45:e/900)+(n==="tv"||n==="sit"?e/240:0)),n==="eat"&&this.armMode==="eat"&&this.bites>=3&&(t.hunger=i(t.hunger-e/3)),n==="drink"&&(t.hunger=i(t.hunger-e/60))}autoNext(){let e=this.hourOverride??new Date().getHours()+new Date().getMinutes()/60,t=this.needs,n=(o,c,l=25+Math.random()*20)=>{this.lastJobs=[o,...this.lastJobs].slice(0,3),this.doAt(o,c),c!=="cook"&&c!=="sleep"&&c!=="eat"&&this.after(l,()=>{this.activity===c&&(this.stand(),this.idleSince=this.t)})};if(e>=23||e<6||t.energy<.12){n("sleep","sleep");return}let i=[["kitchen","cook",t.hunger*1.6+(e>=6.5&&e<9?.4:0)+(e>=18&&e<21?.3:0)],["fridge","fridge",.25+t.hunger*.3],["couch","tv",(1-t.fun)*1.1+(1-t.energy)*.6+(e>=19?.3:0)],["desk","type",.5+(e>=9&&e<18?.4:0)]],s=i[0],a=-1;for(let o of i){let c=o[2]*(this.lastJobs[0]===o[0]?.2:this.lastJobs.includes(o[0])?.6:1)*(.75+Math.random()*.5);c>a&&(a=c,s=o)}n(s[0],s[1])}headOnScreen(){let e=this.avatar.bones.get("Head"),t=new C;return e&&this.avatar.root.visible?e.getWorldPosition(t):t.copy(this.house.car.position).add(new C(0,1.3,0)),t.y+=.25,t.project(this.camera),{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h}}disposed=!1;dispose(){if(this.disposed)return;this.mark("closed"),this.disposed=!0,this.stop(),this.engine.dispose();let e=new Set;this.scene.traverse(t=>{let n=t;n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>e.add(i))}),e.forEach(t=>{for(let n of Object.values(t))n&&n.isTexture&&n.dispose();t.dispose()}),this.scene.environment?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};an();an();var fl=class extends Mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Zt;e.deleteAttribute("uv");let t=new dt({side:Ft}),n=new dt,i=new Ii(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new we(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ti(e,n,6),o=new ut;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new we(e,Gr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new we(e,Gr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new we(e,Gr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new we(e,Gr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new we(e,Gr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new we(e,Gr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Gr(r){return new va({color:0,emissive:16777215,emissiveIntensity:r})}var pl=class{constructor(e,t,n){this.canvas=e;if(this.renderer=new Ir({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(Ur?1.5:2,window.devicePixelRatio||1)),this.renderer.toneMapping=As,this.renderer.outputColorSpace=st,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_r,!Ur){let h=new Pr(this.renderer);this.scene.environment=h.fromScene(new fl,.04).texture,this.scene.environmentIntensity=.45,h.dispose()}this.scene.add(new _s("#fff6ea","#9c8fb5",Ur?1.35:.9));let i=new Fn("#fff1dc",2.4);i.position.set(-2,4,4),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-1.5,right:1.5,top:2.5,bottom:-.5}),i.shadow.radius=4,this.scene.add(i);let s=new Fn("#c9b8ff",1.6);s.position.set(3,3,-3),this.scene.add(s);let a=new we(new bs(.75,48),new dt({color:"#ffd84d",roughness:.6}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.scene.add(a);let o=new we(new rn(1.1,1.1),new Mt({map:il(),transparent:!0,depthWrite:!1,opacity:.5}));o.rotation.x=-Math.PI/2,o.position.y=.003,this.scene.add(o),this.human=new Hr(t,n),this.human.play("Idle_Calm",0),this.human.onDressed=()=>this.human.play("Idle_Calm",0),this.scene.add(this.human.root),e.style.touchAction="none";let c=0;e.addEventListener("pointerdown",h=>{this.dragging=!0,c=h.clientX,e.setPointerCapture(h.pointerId)}),e.addEventListener("pointermove",h=>{this.dragging&&(this.target+=(h.clientX-c)*.012,c=h.clientX)});let l=()=>{this.dragging=!1};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l)}canvas;renderer;scene=new Mi;camera=new At(26,1,.1,30);human;spin=.35;target=.35;raf=0;last=0;dragging=!1;w=1;h=1;close=!1;autoSpin=!0;view="full";resize(e,t){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setLook(e){this.human.setLook(e),this.human.play("Idle_Calm",0)}frame(){let e=this.close,t=!e&&this.view==="bust",n=e?1.62:t?1.42:1,i=e?1.6:t?3.5:5;this.camera.position.set(0,n+(e?.05:.35),i),this.camera.lookAt(0,n,0)}start(){let e=t=>{let n=Math.min(.05,(t-(this.last||t))/1e3);this.last=t,this.dragging||(this.autoSpin?this.target+=n*.25:this.target+=(Math.round(this.target/(Math.PI*2))*Math.PI*2-this.target)*Math.min(1,n*1.2)),this.spin+=(this.target-this.spin)*Math.min(1,n*8),this.human.root.rotation.y=this.spin,this.human.update(n),this.frame(),this.renderer.render(this.scene,this.camera),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.last=0}portrait(e=240){let t={w:this.w,h:this.h,close:this.close,spin:this.spin};this.close=!0,this.human.root.rotation.y=.25,this.renderer.setPixelRatio(1),this.resize(e,Math.round(e*1.2)),this.human.update(0),this.camera.position.set(0,1.5,2.6),this.camera.lookAt(0,1.35,0),this.renderer.render(this.scene,this.camera);let n=this.canvas.toDataURL("image/webp",.85);return this.close=t.close,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.resize(t.w,t.h),n}dispose(){this.stop(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var E_={World3D:dl,AvatarStage:pl,preload:Du,loadPeople:cl};window.ClockWorld=E_;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
