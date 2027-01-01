"use strict";(()=>{var Cm=Object.defineProperty;var Js=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var gd=(r,e)=>{for(var t in e)Cm(r,t,{get:e[t],enumerable:!0})};function Pm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Im(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bf(){let r=vr("canvas");return r.style.display="block",r}function xa(...r){let e="THREE."+r.shift();yr?yr("log",e,...r):console.log(e,...r)}function zf(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ne(...r){r=zf(r);let e="THREE."+r.shift();if(yr)yr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ze(...r){r=zf(r);let e="THREE."+r.shift();if(yr)yr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function _s(...r){let e=r.join(" ");e in bd||(bd[e]=!0,Ne(...r))}function Gf(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function mi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[r&255]+Qt[r>>8&255]+Qt[r>>16&255]+Qt[r>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Ze(r,e,t){return Math.max(e,Math.min(t,r))}function Wh(r,e){return(r%e+e)%e}function Dm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Lm(r,e,t){return r!==e?(t-r)/(e-r):0}function ma(r,e,t){return(1-t)*r+t*e}function Fm(r,e,t,n){return ma(r,e,1-Math.exp(-t*n))}function Nm(r,e=1){return e-Math.abs(Wh(r,e*2)-e)}function Um(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function km(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Om(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Hm(r,e){return r+Math.random()*(e-r)}function Bm(r){return r*(.5-Math.random())}function zm(r){r!==void 0&&(xd=r);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gm(r){return r*pa}function Vm(r){return r*Ss}function Wm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function qm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function qh(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Xm(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*f,o*h,o*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xh(r,e){if(e.constructor===Float32Array)return r;let t=nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function jh(r,e){if(e.constructor===Float32Array)return r;let t=nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function jm(){let r={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fn?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[hn]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:at},outputColorSpaceConfig:{drawingBufferColorSpace:at}},[at]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:at}}}),r}function Ci(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function kl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}function Bl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Kl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){gs.fromArray(r,s);let o=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function i0(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function s0(r){Math.abs(r)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),r=Ze(r,-65504,65504),Ri.floatView[0]=r;let e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function r0(r){let e=r>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(r&1023)]+Ri.exponentTable[e],Ri.floatView[0]}function Pd(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=mi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}function Mo(r,e,t,n,i,s){hr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(oa.x=s*hr.x-i*hr.y,oa.y=i*hr.x+s*hr.y):oa.copy(hr),r.copy(e),r.x+=oa.x,r.y+=oa.y,r.applyMatrix4(qf)}function d0(r,e,t,n,i,s,a,o){let c;if(e.side===Bt?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Tn,o),c===null)return null;Po.copy(o),Po.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Po);return l<t.near||l>t.far?null:{distance:l,point:Po.clone(),object:r}}function Io(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,wo),r.getVertexPosition(c,Ao),r.getVertexPosition(l,Ro);let h=d0(r,e,t,n,wo,Ao,Ro,Nd);if(h){let u=new C;Ai.getBarycoord(Nd,wo,Ao,Ro,u),i&&(h.uv=Ai.getInterpolatedAttribute(i,o,c,l,u,new _e)),s&&(h.uv1=Ai.getInterpolatedAttribute(s,o,c,l,u,new _e)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};Ai.getNormal(wo,Ao,Ro,d.normal),h.face=d,h.barycoord=u}return h}function Uo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Qo.fromBufferAttribute(o,i),ec.fromBufferAttribute(o,s),t.distanceSqToSegment(Qo,ec,ih,qd)>n)return;ih.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(ih);if(!(l<e.near||l>e.far))return{distance:l,point:qd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}function Yd(r,e,t,n,i,s,a){let o=uh.distanceSqToPoint(r);if(o<t){let c=new C;uh.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Kh(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}function zs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if($d(i))i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if($d(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function rn(r){let e={};for(let t=0;t<r.length;t++){let n=zs(r[t]);for(let i in n)e[i]=n[i]}return e}function $d(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function b0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Yh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}function Qi(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function fa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function y0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qd(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function _0(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function Xf(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function M0(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function E0(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=Xf(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let c=M0(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}function ef(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function tf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}function S0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ui;case"vector":case"vector2":case"vector3":case"vector4":return ui;case"color":return Fa;case"quaternion":return ni;case"bool":case"boolean":return Ni;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function T0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=S0(r.type);if(r.times===void 0){let n=[],i=[];_0(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),fa(r.settings)&&(t.settings={inTangents:Qi(r.settings.inTangents,Float32Array),outTangents:Qi(r.settings.outTangents,Float32Array)}),t}function nf(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function lf(r,e){return r.distance-e.distance}function bh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)bh(s[a],e,t,!0)}}function $h(r,e,t,n){let i=N0(n);switch(t){case Nh:return r*e;case yc:return r*e/i.components*i.byteLength;case _c:return r*e/i.components*i.byteLength;case is:return r*e*2/i.components*i.byteLength;case Mc:return r*e*2/i.components*i.byteLength;case Uh:return r*e*3/i.components*i.byteLength;case sn:return r*e*4/i.components*i.byteLength;case Ec:return r*e*4/i.components*i.byteLength;case Ba:case za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Ac:return Math.max(r,16)*Math.max(e,8)/4;case Sc:case wc:return Math.max(r,8)*Math.max(e,8)/2;case Rc:case Cc:case Ic:case Dc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Wa:case Lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Yc:case Jc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zc:case $c:return Math.ceil(r/4)*Math.ceil(e/4)*8;case qa:case Qc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(r){switch(r){case xn:case Ih:return{byteLength:1,components:1};case Br:case Dh:case wn:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case si:case bc:case dn:return{byteLength:4,components:1};case Lh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var hf,vh,uf,Ha,Lr,Fr,Tn,Bt,xt,Fs,Nr,Ns,yh,_h,Ur,Us,df,ff,pf,mf,kr,fi,gf,bf,Mh,Eh,xf,vf,yf,_f,Mf,Ef,Sf,Tf,wf,Vo,Wo,qo,gr,Xo,jo,Ko,Yo,fc,Af,Rf,pi,Sh,Th,wh,Ah,Rh,Ch,ks,lh,Cf,Ph,Os,Or,pc,mc,jt,pn,br,Dt,gc,Hs,Lt,Hr,Wn,xn,Ih,Dh,Br,bc,si,dn,wn,xc,vc,Bs,Lh,Fh,Nh,Uh,sn,Pi,zi,yc,_c,is,Mc,Ec,Ba,za,Ga,Va,Sc,Tc,wc,Ac,Rc,Cc,Pc,Ic,Dc,Wa,Lc,Fc,Nc,Uc,kc,Oc,Hc,Bc,zc,Gc,Vc,Wc,qc,Xc,jc,Kc,Yc,Jc,Zc,$c,qa,Qc,el,zr,Pf,Ms,Es,zo,hh,vs,ys,ga,tl,If,kh,Xa,Gr,Df,Oh,ja,Lf,fn,at,hn,ba,ft,Go,Ff,Nf,Uf,kf,Hh,Of,Hf,Bh,zh,Gh,Vh,Bn,xr,bd,yr,Vf,Qn,Qt,xd,pa,Ss,pe,_e,Ce,C,Nl,vd,We,Ul,yd,_d,Qe,Zs,Jo,Km,_r,Ym,Ol,Ht,Ke,Zo,Mn,va,Mr,Ue,$s,Yn,Jm,Zm,Ki,fo,yn,Md,Ed,un,Er,$m,Sd,Qs,_i,po,na,Qm,e0,Td,wd,Ad,Rd,t0,er,Hl,mt,ot,n0,Sr,Wf,Yi,mo,ae,en,ya,Ii,Jn,Mi,zl,Ei,tr,nr,Cd,Gl,Vl,Wl,ql,Xl,jl,Ai,Kt,Si,Zn,go,ir,sr,rr,Ji,Zi,ms,ia,bo,xo,gs,Ri,_a,Ut,vo,a0,Ge,Ma,Ea,ct,o0,sa,Yl,mn,c0,Hn,Jl,ar,_n,ra,Xt,rt,Ts,ln,es,Zl,l0,h0,$n,u0,tn,Di,or,aa,cr,lr,hr,oa,qf,yo,ca,_o,Id,$l,Dd,ei,Ti,Ql,Eo,So,ts,Pt,Ld,bs,To,Fd,wo,Ao,Ro,eh,Co,Nd,Po,Re,la,Ud,kd,f0,Od,Do,th,Hd,nh,ti,Tr,ci,Bd,p0,Sa,En,ur,zd,Lo,Gd,m0,ha,ua,Li,xs,g0,Fo,ns,Vd,$o,wr,Qo,ec,Wd,da,No,ih,qd,ws,Xd,jd,Ta,wa,Ar,Kd,uh,ko,Oo,Aa,Ra,zn,Fi,Ca,Pa,nn,As,Gn,tc,Jd,Zd,sh,rh,ah,Ia,Rs,Sn,li,Rr,Vr,x0,v0,gn,nc,ht,_t,Da,Cr,ic,hi,sc,La,rc,ac,bn,Ni,Fa,Ui,oc,ni,ki,ui,Oi,oi,cc,jf,di,wi,dh,Pr,dr,lc,ii,Cs,Ps,oh,sf,rf,Ir,Ho,Bo,ai,Na,$i,af,of,It,fh,Is,ph,Hi,Ds,mh,Vn,Bi,Ua,ch,ka,fr,pr,Dr,hc,uc,Jh,w0,Zh,A0,R0,C0,P0,I0,D0,L0,gh,gt,dc,F0,Oa,cf,Ls,xh,Qh=Js(()=>{hf=0,vh=1,uf=2,Ha=1,Lr=2,Fr=3,Tn=0,Bt=1,xt=2,Fs=0,Nr=1,Ns=2,yh=3,_h=4,Ur=5,Us=100,df=101,ff=102,pf=103,mf=104,kr=200,fi=201,gf=202,bf=203,Mh=204,Eh=205,xf=206,vf=207,yf=208,_f=209,Mf=210,Ef=211,Sf=212,Tf=213,wf=214,Vo=0,Wo=1,qo=2,gr=3,Xo=4,jo=5,Ko=6,Yo=7,fc=0,Af=1,Rf=2,pi=0,Sh=1,Th=2,wh=3,Ah=4,Rh=5,Ch=6,ks=7,lh="attached",Cf="detached",Ph=300,Os=301,Or=302,pc=303,mc=304,jt=1e3,pn=1001,br=1002,Dt=1003,gc=1004,Hs=1005,Lt=1006,Hr=1007,Wn=1008,xn=1009,Ih=1010,Dh=1011,Br=1012,bc=1013,si=1014,dn=1015,wn=1016,xc=1017,vc=1018,Bs=1020,Lh=35902,Fh=35899,Nh=1021,Uh=1022,sn=1023,Pi=1026,zi=1027,yc=1028,_c=1029,is=1030,Mc=1031,Ec=1033,Ba=33776,za=33777,Ga=33778,Va=33779,Sc=35840,Tc=35841,wc=35842,Ac=35843,Rc=36196,Cc=37492,Pc=37496,Ic=37488,Dc=37489,Wa=37490,Lc=37491,Fc=37808,Nc=37809,Uc=37810,kc=37811,Oc=37812,Hc=37813,Bc=37814,zc=37815,Gc=37816,Vc=37817,Wc=37818,qc=37819,Xc=37820,jc=37821,Kc=36492,Yc=36494,Jc=36495,Zc=36283,$c=36284,qa=36285,Qc=36286,el=2200,zr=2201,Pf=2202,Ms=2300,Es=2301,zo=2302,hh=2303,vs=2400,ys=2401,ga=2402,tl=2500,If=2501,kh=0,Xa=1,Gr=2,Df=3200,Oh=3201,ja=0,Lf=1,fn="",at="srgb",hn="srgb-linear",ba="linear",ft="srgb",Go=7680,Ff=519,Nf=512,Uf=513,kf=514,Hh=515,Of=516,Hf=517,Bh=518,zh=519,Gh=35044,Vh="300 es",Bn=2e3,xr=2001;bd={},yr=null;Vf={[Vo]:Vo,[qo]:Ko,[Xo]:Xo,[gr]:jo,[Wo]:Wo,[Ko]:qo,[Yo]:Yo,[jo]:gr},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,pa=Math.PI/180,Ss=180/Math.PI;pe={DEG2RAD:pa,RAD2DEG:Ss,generateUUID:mi,clamp:Ze,euclideanModulo:Wh,mapLinear:Dm,inverseLerp:Lm,lerp:ma,damp:Fm,pingpong:Nm,smoothstep:Um,smootherstep:km,randInt:Om,randFloat:Hm,randFloatSpread:Bm,seededRandom:zm,degToRad:Gm,radToDeg:Vm,isPowerOfTwo:Wm,ceilPowerOfTwo:qm,floorPowerOfTwo:qh,setQuaternionFromProperEuler:Xm,normalize:jh,denormalize:Xh},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],g=s[a+2],b=s[a+3];if(u!==b||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*b;m<0&&(d=-d,f=-f,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+b*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new C,vd=new Ce,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],b=i[0],m=i[3],p=i[6],x=i[1],_=i[4],y=i[7],S=i[2],E=i[5],v=i[8];return s[0]=a*b+o*x+c*S,s[3]=a*m+o*_+c*E,s[6]=a*p+o*y+c*v,s[1]=l*b+h*x+u*S,s[4]=l*m+h*_+u*E,s[7]=l*p+h*y+u*v,s[2]=d*b+f*x+g*S,s[5]=d*m+f*_+g*E,s[8]=d*p+f*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*c)*b,e[5]=(i*s-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new We,yd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe=jm();Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=vr("canvas")),Zs.width=e.width,Zs.height=e.height;let i=Zs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ci(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Km=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(kl(i[a].image)):s.push(kl(i[a]))}else s=kl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};Ym=0,Ol=new C,Ht=class r extends Qn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=pn,i=pn,s=Lt,a=Wn,o=sn,c=xn,l=r.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=mi(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Ph;Ht.DEFAULT_ANISOTROPY=1;Ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,S=(p+1)/2,E=(h+d)/4,v=(u+b)/4,M=(g+m)/4;return _>y&&_>S?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=v/n):y>S?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=M/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=v/s,i=M/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ht({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mr=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ue=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,a,o,c,l,h,u,d,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,f,g,b,m)}set(e,t,n,i,s,a,o,c,l,h,u,d,f,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Zm)}lookAt(e,t,n){let i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ki.crossVectors(n,yn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ki.crossVectors(n,yn)),Ki.normalize(),fo.crossVectors(yn,Ki),i[0]=Ki.x,i[4]=fo.x,i[8]=yn.x,i[1]=Ki.y,i[5]=fo.y,i[9]=yn.y,i[2]=Ki.z,i[6]=fo.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],S=n[15],E=i[0],v=i[4],M=i[8],T=i[12],w=i[1],P=i[5],F=i[9],k=i[13],I=i[2],z=i[6],H=i[10],L=i[14],N=i[3],U=i[7],W=i[11],J=i[15];return s[0]=a*E+o*w+c*I+l*N,s[4]=a*v+o*P+c*z+l*U,s[8]=a*M+o*F+c*H+l*W,s[12]=a*T+o*k+c*L+l*J,s[1]=h*E+u*w+d*I+f*N,s[5]=h*v+u*P+d*z+f*U,s[9]=h*M+u*F+d*H+f*W,s[13]=h*T+u*k+d*L+f*J,s[2]=g*E+b*w+m*I+p*N,s[6]=g*v+b*P+m*z+p*U,s[10]=g*M+b*F+m*H+p*W,s[14]=g*T+b*k+m*L+p*J,s[3]=x*E+_*w+y*I+S*N,s[7]=x*v+_*P+y*z+S*U,s[11]=x*M+_*F+y*H+S*W,s[15]=x*T+_*k+y*L+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15],x=c*f-l*d,_=o*f-l*u,y=o*d-c*u,S=a*f-l*h,E=a*d-c*h,v=a*u-o*h;return t*(b*x-m*_+p*y)-n*(g*x-m*S+p*E)+i*(g*_-b*S+p*v)-s*(g*y-b*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=t*o-n*a,_=t*c-i*a,y=t*l-s*a,S=n*c-i*o,E=n*l-s*o,v=i*l-s*c,M=h*b-u*g,T=h*m-d*g,w=h*p-f*g,P=u*m-d*b,F=u*p-f*b,k=d*p-f*m,I=x*k-_*F+y*P+S*w-E*T+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(o*k-c*F+l*P)*z,e[1]=(i*F-n*k-s*P)*z,e[2]=(b*v-m*E+p*S)*z,e[3]=(d*E-u*v-f*S)*z,e[4]=(c*w-a*k-l*T)*z,e[5]=(t*k-i*w+s*T)*z,e[6]=(m*y-g*v-p*_)*z,e[7]=(h*v-d*y+f*_)*z,e[8]=(a*F-o*w+l*M)*z,e[9]=(n*w-t*F-s*M)*z,e[10]=(g*E-b*y+p*x)*z,e[11]=(u*y-h*E-f*x)*z,e[12]=(o*T-a*P-c*M)*z,e[13]=(t*P-n*T+i*M)*z,e[14]=(b*_-g*S-m*x)*z,e[15]=(h*S-u*_+d*x)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,g=s*u,b=a*h,m=a*u,p=o*u,x=c*l,_=c*h,y=c*u,S=n.x,E=n.y,v=n.z;return i[0]=(1-(b+p))*S,i[1]=(f+y)*S,i[2]=(g-_)*S,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+p))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(g+_)*v,i[9]=(m-x)*v,i[10]=(1-(d+b))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=$s.set(i[0],i[1],i[2]).length(),o=$s.set(i[4],i[5],i[6]).length(),c=$s.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Yn.copy(this);let l=1/a,h=1/o,u=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,a,o=Bn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===Bn)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===xr)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Bn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===Bn)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===xr)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new C,Yn=new Ue,Jm=new C(0,0,0),Zm=new C(1,1,1),Ki=new C,fo=new C,yn=new C,Md=new Ue,Ed=new Ce,un=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,Sd=new C,Qs=new Ce,_i=new Ue,po=new C,na=new C,Qm=new C,e0=new Ce,Td=new C(1,0,0),wd=new C(0,1,0),Ad=new C(0,0,1),Rd={type:"added"},t0={type:"removed"},er={type:"childadded",child:null},Hl={type:"childremoved",child:null},mt=class r extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new un,n=new Ce,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new We}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(na,po,this.up):_i.lookAt(po,na,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(_i),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),er.child=e,this.dispatchEvent(er),er.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t0),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mt.DEFAULT_UP=new C(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ot=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},mo={h:0,s:0,l:0};ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=Wh(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Bl(a,s,e+1/3),this.g=Bl(a,s,e),this.b=Bl(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t=at){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return Qe.workingToColorSpace(en.copy(this),e),Math.round(Ze(en.r*255,0,255))*65536+Math.round(Ze(en.g*255,0,255))*256+Math.round(Ze(en.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(en.copy(this),t);let n=en.r,i=en.g,s=en.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=at){Qe.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,i=en.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(mo);let n=ma(Yi.h,mo.h,t),i=ma(Yi.s,mo.s,t),s=ma(Yi.l,mo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ae;ae.NAMES=Wf;ya=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new C,Mi=new C,zl=new C,Ei=new C,tr=new C,nr=new C,Cd=new C,Gl=new C,Vl=new C,Wl=new C,ql=new Ke,Xl=new Ke,jl=new Ke,Ai=class r{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jn.subVectors(i,t),Mi.subVectors(n,t),zl.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Mi),c=Jn.dot(zl),l=Mi.dot(Mi),h=Mi.dot(zl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return ql.setScalar(0),Xl.setScalar(0),jl.setScalar(0),ql.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ql,s.x),a.addScaledVector(Xl,s.y),a.addScaledVector(jl,s.z),a}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),Mi.subVectors(e,t),Jn.cross(Mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;tr.subVectors(i,n),nr.subVectors(s,n),Gl.subVectors(e,n);let c=tr.dot(Gl),l=nr.dot(Gl);if(c<=0&&l<=0)return t.copy(n);Vl.subVectors(e,i);let h=tr.dot(Vl),u=nr.dot(Vl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(tr,a);Wl.subVectors(e,s);let f=tr.dot(Wl),g=nr.dot(Wl);if(g>=0&&f<=g)return t.copy(s);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(nr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cd.subVectors(s,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Cd,o);let p=1/(m+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(s,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),bo.subVectors(this.max,ia),ir.subVectors(e.a,ia),sr.subVectors(e.b,ia),rr.subVectors(e.c,ia),Ji.subVectors(sr,ir),Zi.subVectors(rr,sr),ms.subVectors(ir,rr);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-ms.z,ms.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,ms.z,0,-ms.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-ms.y,ms.x,0];return!Kl(t,ir,sr,rr,bo)||(t=[1,0,0,0,1,0,0,0,1],!Kl(t,ir,sr,rr,bo))?!1:(xo.crossVectors(Ji,Zi),t=[xo.x,xo.y,xo.z],Kl(t,ir,sr,rr,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new C,new C,new C,new C,new C,new C,new C,new C],Zn=new C,go=new Kt,ir=new C,sr=new C,rr=new C,Ji=new C,Zi=new C,ms=new C,ia=new C,bo=new C,xo=new C,gs=new C;Ri=i0();_a=class{static toHalfFloat(e){return s0(e)}static fromHalfFloat(e){return r0(e)}},Ut=new C,vo=new _e,a0=0,Ge=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.array)}},Ma=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends Ge{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ct=class extends Ge{constructor(e,t,n){super(new Float32Array(e),t,n)}},o0=new Kt,sa=new C,Yl=new C,mn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):o0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Yl)),this.expandByPoint(sa.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c0=0,Hn=new Ue,Jl=new mt,ar=new C,_n=new Kt,ra=new Kt,Xt=new C,rt=class r extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?Ea:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(_n.min,ra.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,ra.max),_n.expandByPoint(Xt)):(_n.expandByPoint(ra.min),_n.expandByPoint(ra.max))}_n.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(ar.fromBufferAttribute(e,l),Xt.add(ar)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new C,c[T]=new C;let h=new C,u=new C,d=new C,f=new _e,g=new _e,b=new _e,m=new C,p=new C;function x(T,w,P){l[T]=l[w]=l[P]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,w),b.fromBufferAttribute(s,P),u.sub(h),d.sub(h),g.sub(f),b.sub(f);let F=1/(g.x*b.y-b.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(F),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(F),o[T].add(m),o[w].add(m),o[P].add(m),c[T].add(p),c[w].add(p),c[P].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,w=_.length;T<w;++T){let P=_[T],F=P.start,k=P.count;for(let I=F,z=F+k;I<z;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new C,S=new C,E=new C,v=new C;function M(T){E.fromBufferAttribute(i,T),v.copy(E);let w=o[T];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),S.crossVectors(v,w);let F=S.dot(c[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,F)}for(let T=0,w=n.count;T<w;++T)l[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ge(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,s=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};ln=new C,es=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?nl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ge(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.data.array)}},Zl=new C,l0=new C,h0=new We,$n=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zl.subVectors(n,t).cross(l0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||h0.getNormalMatrix(e),i=this.coplanarPoint(Zl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u0=0,tn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Nr,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Eh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Di=class extends tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},aa=new C,cr=new C,lr=new C,hr=new _e,oa=new _e,qf=new Ue,yo=new C,ca=new C,_o=new C,Id=new _e,$l=new _e,Dd=new _e,ei=class extends mt{constructor(e=new Di){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ts(t,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new es(n,3,0,!1)),or.setAttribute("uv",new es(n,2,3,!1))}this.geometry=or,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-lr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Mo(yo.set(-.5,-.5,0),lr,a,cr,i,s),Mo(ca.set(.5,-.5,0),lr,a,cr,i,s),Mo(_o.set(.5,.5,0),lr,a,cr,i,s),Id.set(0,0),$l.set(1,0),Dd.set(1,1);let o=e.ray.intersectTriangle(yo,ca,_o,!1,aa);if(o===null&&(Mo(ca.set(-.5,.5,0),lr,a,cr,i,s),$l.set(0,1),o=e.ray.intersectTriangle(yo,_o,ca,!1,aa),o===null))return;let c=e.ray.origin.distanceTo(aa);c<e.near||c>e.far||t.push({distance:c,point:aa.clone(),uv:Ai.getInterpolation(aa,yo,ca,_o,Id,$l,Dd,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};Ti=new C,Ql=new C,Eo=new C,So=new C,ts=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ql.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(Ql);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=So.dot(this.direction),c=-So.dot(Eo),l=So.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ql).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),i=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,_=n.z-a.z,y=Math.abs(c),S=Math.abs(l),E=Math.abs(h),v,M,T,w,P,F,k,I,z,H,L,N;if(y>=S&&y>=E?(T=c,F=u,z=g,N=p,c>=0?(v=l,M=h,w=d,P=f,k=b,I=m,H=x,L=_):(v=h,M=l,w=f,P=d,k=m,I=b,H=_,L=x)):S>=E?(T=l,F=d,z=b,N=x,l>=0?(v=h,M=c,w=f,P=u,k=m,I=g,H=_,L=p):(v=c,M=h,w=u,P=f,k=g,I=m,H=p,L=_)):(T=h,F=f,z=m,N=_,h>=0?(v=c,M=l,w=u,P=d,k=g,I=b,H=p,L=x):(v=l,M=c,w=d,P=u,k=b,I=g,H=x,L=p)),T===0)return null;let U=v/T,W=M/T,J=1/T,re=w-U*F,Ae=P-W*F,Y=k-U*z,ue=I-W*z,xe=H-U*N,Le=L-W*N,le=xe*ue-Le*Y,ke=re*Le-Ae*xe,ce=Y*Ae-ue*re;if(i){if(le<0||ke<0||ce<0)return null}else if((le<0||ke<0||ce<0)&&(le>0||ke>0||ce>0))return null;let V=le+ke+ce;if(V===0)return null;let ne=J*(le*F+ke*z+ce*N);return(V>0?ne<0:ne>0)?null:this.at(ne/V,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new Ue,bs=new ts,To=new mn,Fd=new C,wo=new C,Ao=new C,Ro=new C,eh=new C,Co=new C,Nd=new C,Po=new C,Re=class extends mt{constructor(e=new rt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(eh.fromBufferAttribute(u,e),a?Co.addScaledVector(eh,h):Co.addScaledVector(eh.sub(t),h))}t.add(Co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),bs.copy(e.ray).recast(e.near),!(To.containsPoint(bs.origin)===!1&&(bs.intersectSphere(To,Fd)===null||bs.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Ld.copy(s).invert(),bs.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=_;y<S;y+=3){let E=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);i=Io(this,p,e,n,l,h,u,E,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=Io(this,a,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=_;y<S;y+=3){let E=y,v=y+1,M=y+2;i=Io(this,p,e,n,l,h,u,E,v,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let x=m,_=m+1,y=m+2;i=Io(this,a,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};la=new Ke,Ud=new Ke,kd=new Ke,f0=new Ke,Od=new Ue,Do=new C,th=new mn,Hd=new Ue,nh=new ts,ti=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(i),e.ray.intersectsSphere(th)!==!1&&(Hd.copy(i).invert(),nh.copy(e.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&nh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ud.fromBufferAttribute(i.attributes.skinIndex,e),kd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(la.copy(t),t.set(0,0,0,0)):(la.set(t.x,t.y,t.z,1),t.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=kd.getComponent(s);if(a!==0){let o=Ud.getComponent(s);Od.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(f0.copy(la).applyMatrix4(Od),a)}}return t.isVector4&&(t.w=la.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ci=class extends Ht{constructor(e=null,t=1,n=1,i,s,a,o,c,l=Dt,h=Dt,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bd=new Ue,p0=new Ue,Sa=class r{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:p0;Bd.multiplyMatrices(o,t[s]),Bd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ci(t,e,e,sn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ne("Skeleton: No bone found with UUID:",s),a=new Tr),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},En=class extends Ge{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Ue,zd=new Ue,Lo=[],Gd=new Kt,m0=new Ue,ha=new Re,ua=new mn,Li=class extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,m0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Gd.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),ua.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ur),zd.multiplyMatrices(n,ur),ha.matrixWorld=zd,ha.raycast(e,Lo);for(let a=0,o=Lo.length;a<o;a++){let c=Lo[a];c.instanceId=s,c.object=this,t.push(c)}Lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(i*this.count),i,this.count,yc,dn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new mn,g0=new _e(.5,.5),Fo=new C,ns=class{constructor(e=new $n,t=new $n,n=new $n,i=new $n,s=new $n,a=new $n){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],b=s[9],m=s[10],p=s[11],x=s[12],_=s[13],y=s[14],S=s[15];if(i[0].setComponents(l-a,f-h,p-g,S-x).normalize(),i[1].setComponents(l+a,f+h,p+g,S+x).normalize(),i[2].setComponents(l+o,f+u,p+b,S+_).normalize(),i[3].setComponents(l-o,f-u,p-b,S-_).normalize(),n)i[4].setComponents(c,d,m,y).normalize(),i[5].setComponents(l-c,f-d,p-m,S-y).normalize();else if(i[4].setComponents(l-c,f-d,p-m,S-y).normalize(),t===Bn)i[5].setComponents(l+c,f+d,p+m,S+y).normalize();else if(t===xr)i[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=g0.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fo.x=i.normal.x>0?e.max.x:e.min.x,Fo.y=i.normal.y>0?e.max.y:e.min.y,Fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new Ue,$o=class r{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Vd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ns),n[i].setFromProjectionMatrix(Vd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ns),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}},wr=class extends tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qo=new C,ec=new C,Wd=new Ue,da=new ts,No=new mn,ih=new C,qd=new C,ws=class extends mt{constructor(e=new rt,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Qo.fromBufferAttribute(t,i-1),ec.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qo.distanceTo(ec);e.setAttribute("lineDistance",new ct(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;Wd.copy(i).invert(),da.copy(e.ray).applyMatrix4(Wd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){let p=h.getX(b),x=h.getX(b+1),_=Uo(this,e,da,c,p,x,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(f),p=Uo(this,e,da,c,b,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){let p=Uo(this,e,da,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Uo(this,e,da,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};Xd=new C,jd=new C,Ta=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Xd.fromBufferAttribute(t,i),jd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xd.distanceTo(jd);e.setAttribute("lineDistance",new ct(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ar=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new Ue,uh=new ts,ko=new mn,Oo=new C,Aa=class extends mt{constructor(e=new rt,t=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;Kd.copy(i).invert(),uh.copy(e.ray).applyMatrix4(Kd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){let m=l.getX(g);Oo.fromBufferAttribute(u,m),Yd(Oo,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,b=f;g<b;g++)Oo.fromBufferAttribute(u,g),Yd(Oo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};Ra=class extends Ht{constructor(e=[],t=Os,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zn=class extends Ht{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fi=class extends Ht{constructor(e,t,n=si,i,s,a,o=Dt,c=Dt,l,h=Pi,u=1){if(h!==Pi&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends Fi{constructor(e,t=si,n=Os,i,s,a=Dt,o=Dt,c,l=Pi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class r extends rt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(b,m,p,x,_,y,S,E,v,M,T){let w=y/v,P=S/M,F=y/2,k=S/2,I=E/2,z=v+1,H=M+1,L=0,N=0,U=new C;for(let W=0;W<H;W++){let J=W*P-k;for(let re=0;re<z;re++){let Ae=re*w-F;U[b]=Ae*x,U[m]=J*_,U[p]=I,l.push(U.x,U.y,U.z),U[b]=0,U[m]=0,U[p]=E>0?1:-1,h.push(U.x,U.y,U.z),u.push(re/v),u.push(1-W/M),L+=1}}for(let W=0;W<M;W++)for(let J=0;J<v;J++){let re=d+J+z*W,Ae=d+J+z*(W+1),Y=d+(J+1)+z*(W+1),ue=d+(J+1)+z*W;c.push(re,Ae,ue),c.push(Ae,Y,ue),N+=6}o.addGroup(f,N,T),f+=N,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},As=class r extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new C,h=new _e;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gn=class r extends rt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,b=[],m=n/2,p=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function x(){let y=new C,S=new C,E=0,v=(t-e)/n;for(let M=0;M<=s;M++){let T=[],w=M/s,P=w*(t-e)+e;for(let F=0;F<=i;F++){let k=F/i,I=k*c+o,z=Math.sin(I),H=Math.cos(I);S.x=P*z,S.y=-w*n+m,S.z=P*H,u.push(S.x,S.y,S.z),y.set(z,v,H).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-w),T.push(g++)}b.push(T)}for(let M=0;M<i;M++)for(let T=0;T<s;T++){let w=b[T][M],P=b[T+1][M],F=b[T+1][M+1],k=b[T][M+1];(e>0||T!==0)&&(h.push(w,P,k),E+=3),(t>0||T!==s-1)&&(h.push(P,F,k),E+=3)}l.addGroup(p,E,0),p+=E}function _(y){let S=g,E=new _e,v=new C,M=0,T=y===!0?e:t,w=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let P=g;for(let F=0;F<=i;F++){let I=F/i*c+o,z=Math.cos(I),H=Math.sin(I);v.x=T*H,v.y=m*w,v.z=T*z,u.push(v.x,v.y,v.z),d.push(0,w,0),E.x=z*.5+.5,E.y=H*.5*w+.5,f.push(E.x,E.y),g++}for(let F=0;F<i;F++){let k=S+F,I=P+F;y===!0?h.push(I,I+1,k):h.push(I+1,I,k),M+=3}l.addGroup(p,M,y===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new _e:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],s=[],a=[],o=new C,c=new Ue;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new C)}s[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ze(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Ze(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};Jd=new C,Zd=new C,sh=new Kh,rh=new Kh,ah=new Kh,Ia=class extends tc{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(Zd.subVectors(i[0],i[1]).add(i[0]),l=Zd);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Jd.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Jd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),sh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,m),rh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,m),ah.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),rh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ah.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(sh.calc(c),rh.calc(c),ah.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Rs=class r extends rt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ze(i,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new C,d=new _e,f=new C,g=new C,b=new C,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(g)}for(let x=0;x<=t;x++){let _=n+x*h*i,y=Math.sin(_),S=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*S,a.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let v=c[3*E+0]*y,M=c[3*E+1],T=c[3*E+0]*S;l.push(v,M,T)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,S=y,E=y+e.length,v=y+e.length+1,M=y+1;s.push(S,E,M),s.push(v,M,E)}this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Sn=class r extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let x=p*d-a;for(let _=0;_<l;_++){let y=_*u-s;g.push(y,-x,0),b.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let _=x+l*p,y=x+l*(p+1),S=x+1+l*(p+1),E=x+1+l*p;f.push(_,y,E),f.push(y,S,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},li=class r extends rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,f=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=a+_*o,S=e*Math.cos(y),E=Math.sqrt(e*e-S*S),v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let T=M/t,w=i+T*s;u.x=-E*Math.cos(w),u.y=S,u.z=E*Math.sin(w),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(T+v,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],y=h[p][x],S=h[p+1][x],E=h[p+1][x+1];(p!==0||a>0)&&f.push(_,y,E),(p!==n-1||c<Math.PI)&&f.push(y,S,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(b,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Rr=class r extends rt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],d=new C,f=new C,g=new C;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let p=0;p<=i;p++){let x=p/i*s;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/i),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=i;m++){let p=(i+1)*b+m-1,x=(i+1)*(b-1)+m-1,_=(i+1)*(b-1)+m,y=(i+1)*b+m;c.push(p,x,y),c.push(x,_,y)}this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Vr={clone:zs,merge:rn},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=b0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_t=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Da=class extends tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cr=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vs,endingEnd:vs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ys:s=e,o=2*t-n;break;case ga:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ys:a=e,c=2*n-t;break;case ga:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,x=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*b+.5*g,y=f*m-f*b;for(let S=0;S!==o;++S)s[S]=p*a[h+S]+x*a[l+S]+_*a[c+S]+y*a[u+S];return s}},La=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},rc=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ac=class extends hi{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(i-t),b=1-g;for(let m=0;m!==o;++m)s[m]=a[l+m]*b+a[c+m]*g;return s}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let b=a[l+g],m=a[c+g],p=f*d+g*2,x=u[p],_=u[p+1],y=e*d+g*2,S=h[y],E=h[y+1],v=E0(n,t,x,S,i);s[g]=Xf(v,b,_,E,m)}return s}};bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),fa(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;fa(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;fa(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Im(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Es;Ni=class extends bn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ms;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;Fa=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}};Fa.prototype.ValueTypeName="color";Ui=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}};Ui.prototype.ValueTypeName="number";oc=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ce.slerpFlat(s,0,a,l-o,a,l,c);return s}},ni=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;ki=class extends bn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ms;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;ui=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}};ui.prototype.ValueTypeName="vector";Oi=class{constructor(e="",t=-1,n=[],i=tl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(T0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=y0(c);c=Qd(c,1,h),l=Qd(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Ui(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};oi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(nf(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!nf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};cc=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new cc,di=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";wi={},dh=class extends Error{constructor(e,t){super(e),this.response=t}},Pr=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=oi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:i});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=wi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,b=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{b+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let E=0,v=h.length;E<v;E++){let M=h[E];M.onProgress&&M.onProgress(S)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new dh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{oi.add(`file:${e}`,l);let h=wi[e];delete wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},dr=new WeakMap,lc=class extends di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=dr.get(a);u===void 0&&(u=[],dr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=vr("img");function c(){h(),t&&t(this);let u=dr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}dr.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),oi.remove(`image:${e}`);let d=dr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}dr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ii=class extends di{constructor(e){super(e)}load(e,t,n,i){let s=new Ht,a=new lc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Cs=class extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ps=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oh=new Ue,sf=new C,rf=new C,Ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=new C,Bo=new Ce,ai=new C,Na=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Bo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Bo,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ho,Bo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Bo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new C,af=new _e,of=new _e,It=class extends Na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,af,of),t.subVectors(of,af)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fh=class extends Ir{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Is=class extends Cs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ph=class extends Ir{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0}},Hi=class extends Cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends Na{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends Ir{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vn=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ua=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ch=new WeakMap,ka=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{ch.has(a)===!0?(i&&i(ch.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ch.set(c,l),oi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fr=-90,pr=1,Dr=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new It(fr,pr,e,t);i.layers=this.layers,this.add(i);let s=new It(fr,pr,e,t);s.layers=this.layers,this.add(s);let a=new It(fr,pr,e,t);a.layers=this.layers,this.add(a);let o=new It(fr,pr,e,t);o.layers=this.layers,this.add(o);let c=new It(fr,pr,e,t);c.layers=this.layers,this.add(c);let l=new It(fr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hc=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ce.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;Ce.multiplyQuaternionsFlat(e,a,e,t,e,n),Ce.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Jh="\\[\\]\\.:\\/",w0=new RegExp("["+Jh+"]","g"),Zh="[^"+Jh+"]",A0="[^"+Jh.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",Zh),C0=/(WCOD+)?/.source.replace("WCOD",A0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),D0=new RegExp("^"+R0+C0+P0+I0+"$"),L0=["material","materials","bones","map"],gh=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(e){let t=D0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);L0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=gh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),c={endingStart:vs,endingEnd:vs};for(let l=0;l!==a;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=zr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case If:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case tl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===Pf;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===el){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ys,i.endingEnd=ys):(e?i.endingStart=this.zeroSlopeAtStart?ys:vs:i.endingStart=ga,t?i.endingEnd=this.zeroSlopeAtEnd?ys:vs:i.endingEnd=ga)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=n,this}},F0=new Float32Array(1),Oa=class extends Qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;g=new uc(gt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new La(new Float32Array(2),new Float32Array(2),1,F0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Oi.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=tl),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new dc(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Oi.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},cf=new Ue,Ls=class{constructor(e,t,n=0,i=1/0){this.ray=new ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(lf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)bh(e[i],this,n,t);return n.sort(lf),n}};xh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function mp(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function O0(r){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let b=u[f];r.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}function vx(r,e,t,n,i,s){let a=new ae(0),o=i===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let y=x.backgroundBlurriness>0;_=e.get(_,y)}return _}function g(x){let _=!1,y=f(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),_=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(x,_){let y=f(_);y&&y.isCubeTexture?(l===void 0&&(l=new Re(new nn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gp),l.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ft,(h!==y||u!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Re(new Sn(2,2),new gn({name:"BackgroundMaterial",uniforms:zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,_){x.getRGB(il,Yh(r)),t.buffers.color.setClear(il.r,il.g,il.b,_,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:b,dispose:p}}function yx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(P,F,k,I,z){let H=!1,L=u(P,I,k,F);s!==L&&(s=L,l(s.object)),H=f(P,I,k,z),H&&g(P,I,k,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(P,F,k,I),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return r.createVertexArray()}function l(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function u(P,F,k,I){let z=I.wireframe===!0,H=n[F.id];H===void 0&&(H={},n[F.id]=H);let L=P.isInstancedMesh===!0?P.id:0,N=H[L];N===void 0&&(N={},H[L]=N);let U=N[k.id];U===void 0&&(U={},N[k.id]=U);let W=U[z];return W===void 0&&(W=d(c()),U[z]=W),W}function d(P){let F=[],k=[],I=[];for(let z=0;z<t;z++)F[z]=0,k[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,F,k,I){let z=s.attributes,H=F.attributes,L=0,N=k.getAttributes();for(let U in N)if(N[U].location>=0){let J=z[U],re=H[U];if(re===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),J===void 0||J.attribute!==re||re&&J.data!==re.data)return!0;L++}return s.attributesNum!==L||s.index!==I}function g(P,F,k,I){let z={},H=F.attributes,L=0,N=k.getAttributes();for(let U in N)if(N[U].location>=0){let J=H[U];J===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let re={};re.attribute=J,J&&J.data&&(re.data=J.data),z[U]=re,L++}s.attributes=z,s.attributesNum=L,s.index=I}function b(){let P=s.newAttributes;for(let F=0,k=P.length;F<k;F++)P[F]=0}function m(P){p(P,0)}function p(P,F){let k=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;k[P]=1,I[P]===0&&(r.enableVertexAttribArray(P),I[P]=1),z[P]!==F&&(r.vertexAttribDivisor(P,F),z[P]=F)}function x(){let P=s.newAttributes,F=s.enabledAttributes;for(let k=0,I=F.length;k<I;k++)F[k]!==P[k]&&(r.disableVertexAttribArray(k),F[k]=0)}function _(P,F,k,I,z,H,L){L===!0?r.vertexAttribIPointer(P,F,k,z,H):r.vertexAttribPointer(P,F,k,I,z,H)}function y(P,F,k,I){b();let z=I.attributes,H=k.getAttributes(),L=F.defaultAttributeValues;for(let N in H){let U=H[N];if(U.location>=0){let W=z[N];if(W===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let J=W.normalized,re=W.itemSize,Ae=e.get(W);if(Ae===void 0)continue;let Y=Ae.buffer,ue=Ae.type,xe=Ae.bytesPerElement,Le=ue===r.INT||ue===r.UNSIGNED_INT||W.gpuType===bc;if(W.isInterleavedBufferAttribute){let le=W.data,ke=le.isInterleavedBuffer===!0?le.stride:le.itemSize,ce=W.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let V=0;V<U.locationSize;V++)p(U.location+V,le.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let V=0;V<U.locationSize;V++)m(U.location+V);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let V=0;V<U.locationSize;V++)_(U.location+V,re/U.locationSize,ue,J,ke*xe,(ce+re/U.locationSize*V)*xe,Le)}else{if(W.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)p(U.location+le,W.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<U.locationSize;le++)m(U.location+le);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let le=0;le<U.locationSize;le++)_(U.location+le,re/U.locationSize,ue,J,re*xe,re/U.locationSize*le*xe,Le)}}else if(L!==void 0){let J=L[N];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(U.location,J);break;case 3:r.vertexAttrib3fv(U.location,J);break;case 4:r.vertexAttrib4fv(U.location,J);break;default:r.vertexAttrib1fv(U.location,J)}}}}x()}function S(){T();for(let P in n){let F=n[P];for(let k in F){let I=F[k];for(let z in I){let H=I[z];for(let L in H)h(H[L].object),delete H[L];delete I[z]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let k in F){let I=F[k];for(let z in I){let H=I[z];for(let L in H)h(H[L].object),delete H[L];delete I[z]}}delete n[P.id]}function v(P){for(let F in n){let k=n[F];for(let I in k){let z=k[I];if(z[P.id]===void 0)continue;let H=z[P.id];for(let L in H)h(H[L].object),delete H[L];delete z[P.id]}}}function M(P){for(let F in n){let k=n[F],I=P.isInstancedMesh===!0?P.id:0,z=k[I];if(z!==void 0){for(let H in z){let L=z[H];for(let N in L)h(L[N].object),delete L[N];delete z[H]}delete k[I],Object.keys(k).length===0&&delete n[F]}}}function T(){w(),a=!0,s!==i&&(s=i,l(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function _x(r,e,t){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Mx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==sn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==xn&&v!==dn&&!M&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:E}}function Ex(r){let e=this,t=null,n=0,i=!1,s=!1,a=new $n,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let x=s?0:n,_=x*4,y=p.clippingState||null;c.value=y,y=h(g,d,_,f);for(let S=0;S!==_;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Yf(r,e,t){return new Ja(r,{minFilter:Wn,generateMipmaps:e,type:wn,colorSpace:hn,depthBuffer:t})}function Za(r,e,t){return new gn({name:r,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Bt,blending:Fs,depthTest:!1,depthWrite:!1})}function Cx(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function Px(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function Ix(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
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
	`)}function Jf(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dx(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===pc||f===mc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new Ja(g.height);return b.fromEquirectangularTexture(r,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===pc||f===mc,b=f===Os||f===Or;if(g||b){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new qr(r)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new qr(r)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===pc?d.mapping=Os:f===mc&&(d.mapping=Or),d}function c(d){let f=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Lx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_s("WebGLRenderer: "+n+" extension not supported."),i}}}function Fx(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let b=s.get(g);b&&(e.remove(b),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,b){return i[b.id]!==void 0||(b.addEventListener("dispose",o),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],r.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,_=m.count>=65535?Ea:Ma,y=new _(Math.ceil(x/3)*6,1),S=y.array;if(b!==null){let v=b.array;p=b.version;for(let M=0,T=0;M<x;M+=3){let w=v[M+0],P=v[M+1],F=v[M+2];S[T++]=w,S[T++]=P,S[T++]=P,S[T++]=F,S[T++]=F,S[T++]=w}}else{p=m.version;for(let v=0,M=0;v<x;v+=3){let T=v+0,w=v+1,P=v+2;S[M++]=T,S[M++]=w,S[M++]=w,S[M++]=P,S[M++]=P,S[M++]=T}}y.version=p;let E=s.get(g);E&&e.remove(E),s.set(g,y)}function d(g){let b=s.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return s.get(g)}function f(){for(let g in i){let b=i[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Nx(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){r.drawElements(n,d,s,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ux(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kx(r,e,t){let n=new WeakMap,i=new Ke;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*S*4*u),v=new va(E,y,S,u);v.type=dn,v.needsUpdate=!0;let M=_*4;for(let w=0;w<u;w++){let P=m[w],F=p[w],k=x[w],I=y*S*4*w;for(let z=0;z<P.count;z++){let H=z*M;f===!0&&(i.fromBufferAttribute(P,z),E[I+H+0]=i.x,E[I+H+1]=i.y,E[I+H+2]=i.z,E[I+H+3]=0),g===!0&&(i.fromBufferAttribute(F,z),E[I+H+4]=i.x,E[I+H+5]=i.y,E[I+H+6]=i.z,E[I+H+7]=0),b===!0&&(i.fromBufferAttribute(k,z),E[I+H+8]=i.x,E[I+H+9]=i.y,E[I+H+10]=i.z,E[I+H+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new _e(y,S)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Ox(r,e,t,n,i){let s=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Bx(r,e,t,n,i,s){let a=new Mn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new rt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new Ds(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,x=null,_=[],y=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),c!==null&&c.setSize(S,E);for(let v=0;v<_.length;v++){let M=_[v];M.setSize&&M.setSize(S,E)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let E=a.width,v=a.height;_.length>0&&o===null&&(o=new Mn(E,v,{type:wn,depthBuffer:!1,stencilBuffer:!1}),c=new Mn(E,v,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&_.some(T=>T.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Fi(E,v),s===!0&&(l.format=zi,l.type=Bs)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let T=0;T<_.length;T++){let w=_[T];w.setSize&&w.setSize(E,v),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(S,E){if(m||S.toneMapping===pi&&_.length===0)return!1;if(x=E,E!==null){let v=E.width,M=E.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return y===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(S,E){S.toneMapping=p,m=!0;let v=a,M=o;for(let T=0;T<_.length;T++){let w=_[T];w.enabled!==!1&&(w.render(S,M,v,E),w.needsSwap!==!1&&(v=M,M=M===o?c:o))}if(g!==S.outputColorSpace||b!==S.toneMapping){g=S.outputColorSpace,b=S.toneMapping,u.defines={},Qe.getTransfer(g)===ft&&(u.defines.SRGB_TRANSFER="");let T=Hx[b];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function jr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=$f[i];if(s===void 0&&(s=new Float32Array(i),$f[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function zt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Gt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function rl(r,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function zx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Gx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2fv(this.addr,e),Gt(t,e)}}function Vx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;r.uniform3fv(this.addr,e),Gt(t,e)}}function Wx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4fv(this.addr,e),Gt(t,e)}}function qx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;np.set(n),r.uniformMatrix2fv(this.addr,!1,np),Gt(t,n)}}function Xx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;tp.set(n),r.uniformMatrix3fv(this.addr,!1,tp),Gt(t,n)}}function jx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;ep.set(n),r.uniformMatrix4fv(this.addr,!1,ep),Gt(t,n)}}function Kx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Yx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2iv(this.addr,e),Gt(t,e)}}function Jx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;r.uniform3iv(this.addr,e),Gt(t,e)}}function Zx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4iv(this.addr,e),Gt(t,e)}}function $x(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Qx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2uiv(this.addr,e),Gt(t,e)}}function ev(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;r.uniform3uiv(this.addr,e),Gt(t,e)}}function tv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4uiv(this.addr,e),Gt(t,e)}}function al(r){return r.version===0&&(r.compareFunction=zh,r.needsUpdate=!0),r}function nv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=al(yp):s=vp,t.setTexture2D(e||s,i)}function iv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ep,i)}function sv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=al(_p):s=Sp,t.setTextureCube(e||s,i)}function rv(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Mp,i)}function av(r){switch(r){case 5126:return zx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Yx;case 35668:case 35672:return Jx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Qx;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(r,e){r.uniform1fv(this.addr,e)}function cv(r,e){let t=jr(e,this.size,2);r.uniform2fv(this.addr,t)}function lv(r,e){let t=jr(e,this.size,3);r.uniform3fv(this.addr,t)}function hv(r,e){let t=jr(e,this.size,4);r.uniform4fv(this.addr,t)}function uv(r,e){let t=jr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function dv(r,e){let t=jr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function fv(r,e){let t=jr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pv(r,e){r.uniform1iv(this.addr,e)}function mv(r,e){r.uniform2iv(this.addr,e)}function gv(r,e){r.uniform3iv(this.addr,e)}function bv(r,e){r.uniform4iv(this.addr,e)}function xv(r,e){r.uniform1uiv(this.addr,e)}function vv(r,e){r.uniform2uiv(this.addr,e)}function yv(r,e){r.uniform3uiv(this.addr,e)}function _v(r,e){r.uniform4uiv(this.addr,e)}function Mv(r,e,t){let n=this.cache,i=e.length,s=rl(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),Gt(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=al(yp):a=vp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function Ev(r,e,t){let n=this.cache,i=e.length,s=rl(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ep,s[a])}function Sv(r,e,t){let n=this.cache,i=e.length,s=rl(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),Gt(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=al(_p):a=Sp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function Tv(r,e,t){let n=this.cache,i=e.length,s=rl(t,i);zt(n,s)||(r.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Mp,s[a])}function wv(r){switch(r){case 5126:return ov;case 35664:return cv;case 35665:return lv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return bv;case 5125:return xv;case 36294:return vv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Tv}}function ip(r,e){r.seq.push(e),r.map[e.id]=e}function Av(r,e,t){let n=r.name,i=n.length;for(eu.lastIndex=0;;){let s=eu.exec(n),a=eu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ip(t,l===void 0?new nu(o,r,e):new iu(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new su(o),ip(t,u)),t=u}}}function sp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}function Pv(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Iv(r){Qe._getMatrix(rp,Qe.workingColorSpace,r);let e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(r)){case ba:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ap(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Pv(r.getShaderSource(e),o)}else return s}function Dv(r,e){let t=Iv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Fv(r,e){let t=Lv[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Nv(){Qe.getLuminanceCoefficients(sl);let r=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function kv(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ov(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ya(r){return r!==""}function op(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ru(r){return r.replace(Hv,Bv)}function Bv(r,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ru(t)}function lp(r){return r.replace(zv,Gv)}function Gv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function hp(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Wv(r){return Vv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Xv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":qv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Kv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":jv[r.combine]||"ENVMAP_BLENDING_NONE"}function Yv(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Wv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xv(t),u=Kv(t),d=Uv(t),f=kv(s),g=i.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(b=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==pi?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Dv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=ru(a),a=op(a,t),a=cp(a,t),o=ru(o),o=op(o,t),o=cp(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+b+a,_=p+m+o,y=sp(i,i.VERTEX_SHADER,x),S=sp(i,i.FRAGMENT_SHADER,_);i.attachShader(g,y),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(w){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(y)||"",k=i.getShaderInfoLog(S)||"",I=P.trim(),z=F.trim(),H=k.trim(),L=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(L=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,y,S);else{let U=ap(i,y,"vertex"),W=ap(i,S,"fragment");ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+U+`
`+W)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(z===""||H==="")&&(N=!1);N&&(w.diagnostics={runnable:L,programLog:I,vertexShader:{log:z,prefix:b},fragmentShader:{log:H,prefix:m}})}i.deleteShader(y),i.deleteShader(S),v=new Wr(i,g),M=Ov(i,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(g,Rv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}function Zv(r){return r===is||r===Wa||r===qa}function $v(r,e,t,n,i,s){let a=new Er,o=new au,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,M,T,w,P,F){let k=w.fog,I=P.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=e.get(v.envMap||z,H),N=d[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&Ne("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=W!==void 0?W.length:0,re=0;I.morphAttributes.position!==void 0&&(re=1),I.morphAttributes.normal!==void 0&&(re=2),I.morphAttributes.color!==void 0&&(re=3);let Ae,Y,ue,xe;if(N){let Se=bi[N];Ae=Se.vertexShader,Y=Se.fragmentShader}else{Ae=v.vertexShader,Y=v.fragmentShader;let Se=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Se,pt),ue=Se.id,xe=pt.id}let Le=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,ce=P.isBatchedMesh===!0,V=!!v.map,ne=!!v.matcap,we=!!L,ie=we&&L.isPMREMTexture===!0,qe=!!v.aoMap,tt=!!v.lightMap,Rt=!!v.bumpMap&&v.wireframe===!1,vt=!!v.normalMap,on=!!v.displacementMap,Ct=!!v.emissiveMap,Vt=!!v.metalnessMap,Un=!!v.roughnessMap,kn=v.anisotropy>0,G=v.clearcoat>0,On=v.diffuseRoughness>0,Mt=v.dispersion>0,Et=v.retroreflectivity>0,Ee=v.iridescence>0,Ot=v.sheen>0,Be=v.transmission>0,Xe=kn&&!!v.anisotropyMap,D=G&&!!v.clearcoatMap,A=G&&!!v.clearcoatNormalMap,X=G&&!!v.clearcoatRoughnessMap,se=On&&!!v.diffuseRoughnessMap,te=Ee&&!!v.iridescenceMap,de=Ee&&!!v.iridescenceThicknessMap,ve=Ot&&!!v.sheenColorMap,$=Ot&&!!v.sheenRoughnessMap,Q=!!v.specularMap,me=!!v.specularColorMap,O=!!v.specularIntensityMap,ee=Be&&!!v.transmissionMap,Z=Be&&!!v.thicknessMap,ge=!!v.gradientMap,he=!!v.alphaMap,fe=v.alphaTest>0,Oe=!!v.alphaHash,$e=!!v.extensions,oe=pi;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(oe=r.toneMapping);let He=ie?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Je={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:Ae,fragmentShader:Y,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:ce,batchingColor:ce&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Le===null?r.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:V,matcap:ne,envMap:we,envMapMode:we&&L.mapping,envMapPMREM:ie,envMapMaxLod:ie?He.length-1:null,envMapSize:ie?He[0].width:null,aoMap:qe,lightMap:tt,bumpMap:Rt,normalMap:vt,displacementMap:on,emissiveMap:Ct,normalMapObjectSpace:vt&&v.normalMapType===Lf,normalMapTangentSpace:vt&&v.normalMapType===ja,packedNormalMap:vt&&v.normalMapType===ja&&Zv(v.normalMap.format),metalnessMap:Vt,roughnessMap:Un,anisotropy:kn,anisotropyMap:Xe,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:On,diffuseRoughnessMap:se,dispersion:Mt,retroreflection:Et,iridescence:Ee,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Ot,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:Q,specularColorMap:me,specularIntensityMap:O,transmission:Be,transmissionMap:ee,thicknessMap:Z,gradientMap:ge,opaque:v.transparent===!1&&v.blending===Nr&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:fe,alphaHash:Oe,combine:v.combine,mapUv:V&&f(v.map.channel),aoMapUv:qe&&f(v.aoMap.channel),lightMapUv:tt&&f(v.lightMap.channel),bumpMapUv:Rt&&f(v.bumpMap.channel),normalMapUv:vt&&f(v.normalMap.channel),displacementMapUv:on&&f(v.displacementMap.channel),emissiveMapUv:Ct&&f(v.emissiveMap.channel),metalnessMapUv:Vt&&f(v.metalnessMap.channel),roughnessMapUv:Un&&f(v.roughnessMap.channel),anisotropyMapUv:Xe&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:O&&f(v.specularIntensityMap.channel),transmissionMapUv:ee&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:he&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(vt||kn),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(V||he),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&vt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:V&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:Ct&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xt,flipSided:v.side===Bt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&v.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function b(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)M.push(T),M.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(m(M,v),p(M,v),M.push(r.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let M=d[v.type],T;if(M){let w=bi[M];T=Vr.clone(w.uniforms)}else T=v.uniforms;return T}function _(v,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new Yv(r,M,v,i),l.push(T),h.set(M,T)),T}function y(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:E}}function Qv(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ey(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function up(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,b,m,p){let x=r[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:p},r[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function c(d,f,g,b,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(d,f,g,b,m,p);g.transmission>0?n.push(_):g.transparent===!0?i.push(_):t.push(_)}function l(d,f,g,b,m,p){let x=o(d,f,g,b,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||ey),n.length>1&&n.sort(f||up),i.length>1&&i.sort(f||up)}function u(){for(let d=e,f=r.length;d<f;d++){let g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:u,sort:h}}function ty(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new dp,r.set(n,[a])):i>=s.length?(a=new dp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function ny(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new ae};break;case"SpotLight":t={position:new C,direction:new C,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function iy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function ry(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ay(r){let e=new ny,t=iy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let i=new C,s=new Ue,a=new Ue;function o(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,x=0,_=0,y=0,S=0,E=0,v=0,M=0,T=0,w=0;l.sort(ry);for(let F=0,k=l.length;F<k;F++){let I=l[F],z=I.color,H=I.intensity,L=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===is?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*H,u+=z.g*H,d+=z.b*H;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],H);w++}else if(I.isSunLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=t.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=N;let re=W.getViewportCount();for(let Ae=0;Ae<re;Ae++)n.sunShadowMatrix[b+Ae]=W.getMatrix(Ae),n.sunShadowCascade[b+Ae]=W._cascadeData[Ae];b+=re,g++}n.sun[f]=U,f++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=t.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=U,m++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(z).multiplyScalar(H),U.distance=L,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[x]=U;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=W.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=N,v++}x++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(z).multiplyScalar(H),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=U,_++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let W=I.shadow,J=t.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=I.shadow.matrix,E++}n.point[p]=U,p++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(H),U.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[y]=U,y++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==_||P.hemiLength!==y||P.numSunShadows!==g||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==v||P.numSpotMaps!==M||P.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=x,P.rectAreaLength=_,P.hemiLength=y,P.numSunShadows=g,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=v,P.numSpotMaps=M,P.numLightProbes=w,n.version=sy++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){let y=l[x];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),d++}else if(y.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function fp(r){let e=new ay(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function oy(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new fp(r),e.set(i,[o])):s>=a.length?(o=new fp(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function dy(r,e,t){let n=new ns,i=new _e,s=new _e,a=new Ke,o=new Cr,c=new ic,l={},h=t.maxTextureSize,u={[Tn]:Bt,[Bt]:Tn,[xt]:xt},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let p=this.type;this.render=function(E,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Lr&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let T=r.getRenderTarget(),w=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Fs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=p!==this.type;k&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=E.length;I<z;I++){let H=E[I],L=H.shadow;if(L===void 0){Ne("WebGLShadowMap:",H,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let N=L.getFrameExtents();i.multiply(N),s.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/N.x),i.x=s.x*N.x,L.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/N.y),i.y=s.y*N.y,L.mapSize.y=s.y));let U=r.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||k===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Fr){if(H.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Mn(i.x,i.y,{format:is,type:wn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),L.map.texture.name=H.name+".shadowMap",L.map.depthTexture=new Fi(i.x,i.y,dn),L.map.depthTexture.name=H.name+".shadowMapDepth",L.map.depthTexture.format=Pi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Dt,L.map.depthTexture.magFilter=Dt}else H.isPointLight?(L.map=new Ja(i.x),L.map.depthTexture=new Ca(i.x,si)):(L.map=new Mn(i.x,i.y),L.map.depthTexture=new Fi(i.x,i.y,si)),L.map.depthTexture.name=H.name+".shadowMap",L.map.depthTexture.format=Pi,this.type===Ha?(L.map.depthTexture.compareFunction=U?Bh:Hh,L.map.depthTexture.minFilter=Lt,L.map.depthTexture.magFilter=Lt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Dt,L.map.depthTexture.magFilter=Dt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==i.x||L.map.height!==i.y)&&L.map.setSize(i.x,i.y);let W=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();H.isPointLight!==!0&&L.updateMatrices(H,M);let J=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let re=0;re<W;re++){let Ae=L.getCamera(re);if(H.isPointLight){let Y=L.camera,ue=L.matrix,xe=H.distance||Y.far;xe!==Y.far&&(Y.far=xe,Y.updateProjectionMatrix()),Ka.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Ka),tu.copy(Y.position),tu.add(hy[re]),Y.up.copy(uy[re]),Y.lookAt(tu),Y.updateMatrixWorld(),ue.makeTranslation(-Ka.x,-Ka.y,-Ka.z),pp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),L._frustum.setFromProjectionMatrix(pp,Y.coordinateSystem,Y.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)r.setRenderTarget(L.map,re),r.clear();else{re===0&&(r.setRenderTarget(L.map),r.clear());let Y=L.getViewport(re);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),F.viewport(a)}n=L.getFrustum(re),y(v,M,Ae,H,J,this.type)}L.isPointLightShadow!==!0&&this.type===Fr&&x(L,M),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(T,w,P)};function x(E,v){let M=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Mn(i.x,i.y,{format:is,type:wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,M,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,M,f,b,null)}function _(E,v,M,T){let w=null,P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)w=P;else if(w=M.isPointLight===!0?c:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=w.uuid,k=v.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let z=I[k];z===void 0&&(z=w.clone(),I[k]=z,v.addEventListener("dispose",S)),w=z}if(w.visible=v.visible,w.wireframe=v.wireframe,T===Fr?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:u[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=r.properties.get(w);F.light=M}return w}function y(E,v,M,T,w,P){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Fr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let I=e.update(E),z=E.material;if(Array.isArray(z)){let H=I.groups;for(let L=0,N=H.length;L<N;L++){let U=H[L],W=z[U.materialIndex];if(W&&W.visible){let J=_(E,W,T,P);E.onBeforeShadow(r,E,v,M,I,J,U),r.renderBufferDirect(M,null,I,J,E,U),E.onAfterShadow(r,E,v,M,I,J,U)}}}else if(z.visible){let H=_(E,z,T,P);E.onBeforeShadow(r,E,v,M,I,H,null),r.renderBufferDirect(M,null,I,H,E,null),E.onAfterShadow(r,E,v,M,I,H,null)}}let k=E.children;for(let I=0,z=k.length;I<z;I++)y(k[I],v,M,T,w,P)}function S(E){E.target.removeEventListener("dispose",S);for(let M in l){let T=l[M],w=E.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function fy(r,e){function t(){let O=!1,ee=new Ke,Z=null,ge=new Ke(0,0,0,0);return{setMask:function(he){Z!==he&&!O&&(r.colorMask(he,he,he,he),Z=he)},setLocked:function(he){O=he},setClear:function(he,fe,Oe,$e,oe){oe===!0&&(he*=$e,fe*=$e,Oe*=$e),ee.set(he,fe,Oe,$e),ge.equals(ee)===!1&&(r.clearColor(he,fe,Oe,$e),ge.copy(ee))},reset:function(){O=!1,Z=null,ge.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,Z=null,ge=null,he=null;return{setReversed:function(fe){if(ee!==fe){let Oe=e.get("EXT_clip_control");fe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=fe;let $e=he;he=null,this.setClear($e)}},getReversed:function(){return ee},setTest:function(fe){fe?le(r.DEPTH_TEST):ke(r.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!O&&(r.depthMask(fe),Z=fe)},setFunc:function(fe){if(ee&&(fe=Vf[fe]),ge!==fe){switch(fe){case Vo:r.depthFunc(r.NEVER);break;case Wo:r.depthFunc(r.ALWAYS);break;case qo:r.depthFunc(r.LESS);break;case gr:r.depthFunc(r.LEQUAL);break;case Xo:r.depthFunc(r.EQUAL);break;case jo:r.depthFunc(r.GEQUAL);break;case Ko:r.depthFunc(r.GREATER);break;case Yo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ge=fe}},setLocked:function(fe){O=fe},setClear:function(fe){he!==fe&&(he=fe,ee&&(fe=1-fe),r.clearDepth(fe))},reset:function(){O=!1,Z=null,ge=null,he=null,ee=!1}}}function i(){let O=!1,ee=null,Z=null,ge=null,he=null,fe=null,Oe=null,$e=null,oe=null;return{setTest:function(He){O||(He?le(r.STENCIL_TEST):ke(r.STENCIL_TEST))},setMask:function(He){ee!==He&&!O&&(r.stencilMask(He),ee=He)},setFunc:function(He,Je,Se){(Z!==He||ge!==Je||he!==Se)&&(r.stencilFunc(He,Je,Se),Z=He,ge=Je,he=Se)},setOp:function(He,Je,Se){(fe!==He||Oe!==Je||$e!==Se)&&(r.stencilOp(He,Je,Se),fe=He,Oe=Je,$e=Se)},setLocked:function(He){O=He},setClear:function(He){oe!==He&&(r.clearStencil(He),oe=He)},reset:function(){O=!1,ee=null,Z=null,ge=null,he=null,fe=null,Oe=null,$e=null,oe=null}}}let s=new t,a=new n,o=new i,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],b=null,m=!1,p=null,x=null,_=null,y=null,S=null,E=null,v=null,M=new ae(0,0,0),T=0,w=!1,P=null,F=null,k=null,I=null,z=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=N>=2);let W=null,J={},re=r.getParameter(r.SCISSOR_BOX),Ae=r.getParameter(r.VIEWPORT),Y=new Ke().fromArray(re),ue=new Ke().fromArray(Ae);function xe(O,ee,Z,ge){let he=new Uint8Array(4),fe=r.createTexture();r.bindTexture(O,fe),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Oe=0;Oe<Z;Oe++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,ge,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(ee+Oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return fe}let Le={};Le[r.TEXTURE_2D]=xe(r.TEXTURE_2D,r.TEXTURE_2D,1),Le[r.TEXTURE_CUBE_MAP]=xe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[r.TEXTURE_2D_ARRAY]=xe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Le[r.TEXTURE_3D]=xe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(r.DEPTH_TEST),a.setFunc(gr),Rt(!1),vt(vh),le(r.CULL_FACE),qe(Fs);function le(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function ke(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function ce(O,ee){return d[O]!==ee?(r.bindFramebuffer(O,ee),d[O]=ee,O===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ee),O===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function V(O,ee){let Z=g,ge=!1;if(O){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));let he=O.textures;if(Z.length!==he.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,Oe=he.length;fe<Oe;fe++)Z[fe]=r.COLOR_ATTACHMENT0+fe;Z.length=he.length,ge=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,ge=!0);ge&&r.drawBuffers(Z)}function ne(O){return b!==O?(r.useProgram(O),b=O,!0):!1}let we={[Us]:r.FUNC_ADD,[df]:r.FUNC_SUBTRACT,[ff]:r.FUNC_REVERSE_SUBTRACT};we[pf]=r.MIN,we[mf]=r.MAX;let ie={[kr]:r.ZERO,[fi]:r.ONE,[gf]:r.SRC_COLOR,[Mh]:r.SRC_ALPHA,[Mf]:r.SRC_ALPHA_SATURATE,[yf]:r.DST_COLOR,[xf]:r.DST_ALPHA,[bf]:r.ONE_MINUS_SRC_COLOR,[Eh]:r.ONE_MINUS_SRC_ALPHA,[_f]:r.ONE_MINUS_DST_COLOR,[vf]:r.ONE_MINUS_DST_ALPHA,[Ef]:r.CONSTANT_COLOR,[Sf]:r.ONE_MINUS_CONSTANT_COLOR,[Tf]:r.CONSTANT_ALPHA,[wf]:r.ONE_MINUS_CONSTANT_ALPHA};function qe(O,ee,Z,ge,he,fe,Oe,$e,oe,He){if(O===Fs){m===!0&&(ke(r.BLEND),m=!1);return}if(m===!1&&(le(r.BLEND),m=!0),O!==Ur){if(O!==p||He!==w){if((x!==Us||S!==Us)&&(r.blendEquation(r.FUNC_ADD),x=Us,S=Us),He)switch(O){case Nr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ns:r.blendFunc(r.ONE,r.ONE);break;case yh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _h:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ze("WebGLState: Invalid blending: ",O);break}else switch(O){case Nr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ns:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",O);break}_=null,y=null,E=null,v=null,M.set(0,0,0),T=0,p=O,w=He}return}he=he||ee,fe=fe||Z,Oe=Oe||ge,(ee!==x||he!==S)&&(r.blendEquationSeparate(we[ee],we[he]),x=ee,S=he),(Z!==_||ge!==y||fe!==E||Oe!==v)&&(r.blendFuncSeparate(ie[Z],ie[ge],ie[fe],ie[Oe]),_=Z,y=ge,E=fe,v=Oe),($e.equals(M)===!1||oe!==T)&&(r.blendColor($e.r,$e.g,$e.b,oe),M.copy($e),T=oe),p=O,w=!1}function tt(O,ee){O.side===xt?ke(r.CULL_FACE):le(r.CULL_FACE);let Z=O.side===Bt;ee&&(Z=!Z),Rt(Z),O.blending===Nr&&O.transparent===!1?qe(Fs):qe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);let ge=O.stencilWrite;o.setTest(ge),ge&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(O){P!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),P=O)}function vt(O){O!==hf?(le(r.CULL_FACE),O!==F&&(O===vh?r.cullFace(r.BACK):O===uf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ke(r.CULL_FACE),F=O}function on(O){O!==k&&(L&&r.lineWidth(O),k=O)}function Ct(O,ee,Z){O?(le(r.POLYGON_OFFSET_FILL),(I!==ee||z!==Z)&&(I=ee,z=Z,a.getReversed()&&(ee=-ee,Z=-Z),r.polygonOffset(ee,Z))):ke(r.POLYGON_OFFSET_FILL)}function Vt(O){O?le(r.SCISSOR_TEST):ke(r.SCISSOR_TEST)}function Un(O){O===void 0&&(O=r.TEXTURE0+H-1),W!==O&&(r.activeTexture(O),W=O)}function kn(O,ee,Z){Z===void 0&&(W===null?Z=r.TEXTURE0+H-1:Z=W);let ge=J[Z];ge===void 0&&(ge={type:void 0,texture:void 0},J[Z]=ge),(ge.type!==O||ge.texture!==ee)&&(W!==Z&&(r.activeTexture(Z),W=Z),r.bindTexture(O,ee||Le[O]),ge.type=O,ge.texture=ee)}function G(){let O=J[W];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function On(){try{r.compressedTexImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Mt(){try{r.compressedTexImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function Et(){try{r.texSubImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Ee(){try{r.texSubImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function Ot(){try{r.compressedTexSubImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Be(){try{r.compressedTexSubImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function Xe(){try{r.texStorage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function D(){try{r.texStorage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function A(){try{r.texImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function X(){try{r.texImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function se(O){return u[O]!==void 0?u[O]:r.getParameter(O)}function te(O,ee){u[O]!==ee&&(r.pixelStorei(O,ee),u[O]=ee)}function de(O){Y.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function ve(O){ue.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),ue.copy(O))}function $(O,ee){let Z=l.get(ee);Z===void 0&&(Z=new WeakMap,l.set(ee,Z));let ge=Z.get(O);ge===void 0&&(ge=r.getUniformBlockIndex(ee,O.name),r.uniformBlockBinding(ee,ge,ge),Z.set(O,ge))}function Q(O,ee,Z){let he=l.get(ee).get(O);c[he]!==Z&&(r.bindBufferBase(r.UNIFORM_BUFFER,he,Z),c[he]=Z)}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,J={},d={},c={},f=new WeakMap,g=[],b=null,m=!1,p=null,x=null,_=null,y=null,S=null,E=null,v=null,M=new ae(0,0,0),T=0,w=!1,P=null,F=null,k=null,I=null,z=null,Y.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:ke,bindFramebuffer:ce,drawBuffers:V,useProgram:ne,setBlending:qe,setMaterial:tt,setFlipSided:Rt,setCullFace:vt,setLineWidth:on,setPolygonOffset:Ct,setScissorTest:Vt,activeTexture:Un,bindTexture:kn,unbindTexture:G,compressedTexImage2D:On,compressedTexImage3D:Mt,texImage2D:A,texImage3D:X,pixelStorei:te,getParameter:se,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:Xe,texStorage3D:D,texSubImage2D:Et,texSubImage3D:Ee,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Be,scissor:de,viewport:ve,reset:me}}function py(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,b=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return m?new OffscreenCanvas(D,A):vr("canvas")}function x(D,A,X){let se=1,te=Xe(D);if((te.width>X||te.height>X)&&(se=X/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let de=Math.floor(se*te.width),ve=Math.floor(se*te.height);d===void 0&&(d=p(de,ve));let $=A?p(de,ve):d;return $.width=de,$.height=ve,$.getContext("2d").drawImage(D,0,0,de,ve),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+ve+")."),$}else return"data"in D&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function _(D){return D.generateMipmaps}function y(D){r.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(D,A,X,se,te,de=!1){if(D!==null){if(r[D]!==void 0)return r[D];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=A;if(A===r.RED&&(X===r.FLOAT&&($=r.R32F),X===r.HALF_FLOAT&&($=r.R16F),X===r.UNSIGNED_BYTE&&($=r.R8),X===r.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),X===r.SHORT&&ve&&($=ve.R16_SNORM_EXT)),A===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.R8UI),X===r.UNSIGNED_SHORT&&($=r.R16UI),X===r.UNSIGNED_INT&&($=r.R32UI),X===r.BYTE&&($=r.R8I),X===r.SHORT&&($=r.R16I),X===r.INT&&($=r.R32I)),A===r.RG&&(X===r.FLOAT&&($=r.RG32F),X===r.HALF_FLOAT&&($=r.RG16F),X===r.UNSIGNED_BYTE&&($=r.RG8),X===r.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),X===r.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RG8UI),X===r.UNSIGNED_SHORT&&($=r.RG16UI),X===r.UNSIGNED_INT&&($=r.RG32UI),X===r.BYTE&&($=r.RG8I),X===r.SHORT&&($=r.RG16I),X===r.INT&&($=r.RG32I)),A===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RGB8UI),X===r.UNSIGNED_SHORT&&($=r.RGB16UI),X===r.UNSIGNED_INT&&($=r.RGB32UI),X===r.BYTE&&($=r.RGB8I),X===r.SHORT&&($=r.RGB16I),X===r.INT&&($=r.RGB32I)),A===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&($=r.RGBA8UI),X===r.UNSIGNED_SHORT&&($=r.RGBA16UI),X===r.UNSIGNED_INT&&($=r.RGBA32UI),X===r.BYTE&&($=r.RGBA8I),X===r.SHORT&&($=r.RGBA16I),X===r.INT&&($=r.RGBA32I)),A===r.RGB&&(X===r.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),X===r.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),A===r.RGBA){let Q=de?ba:Qe.getTransfer(te);X===r.FLOAT&&($=r.RGBA32F),X===r.HALF_FLOAT&&($=r.RGBA16F),X===r.UNSIGNED_BYTE&&($=Q===ft?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),X===r.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(D,A){let X;return D?A===null||A===si||A===Bs?X=r.DEPTH24_STENCIL8:A===dn?X=r.DEPTH32F_STENCIL8:A===Br&&(X=r.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===si||A===Bs?X=r.DEPTH_COMPONENT24:A===dn?X=r.DEPTH_COMPONENT32F:A===Br&&(X=r.DEPTH_COMPONENT16),X}function M(D,A){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dt&&D.minFilter!==Lt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=new WeakRef(D);n.get(D).__ref=A,g.add(A),b.register(D,A,A)}function w(D){let A=n.get(D).__ref;A!==void 0&&(g.delete(A),b.unregister(A))}function P(D){k(D.target)}function F(D){I(D.target)}function k(D){D.removeEventListener("dispose",P),w(D),H(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function I(D){D.removeEventListener("dispose",F),w(D),N(D)}function z(){for(let D of g){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):k(A))}g.clear(),u.clear()}function H(D){let A=n.get(D);if(A.__webglInit===void 0)return;let X=D.source,se=f.get(X);if(se){let te=se[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&L(D),Object.keys(se).length===0&&f.delete(X)}n.remove(D)}function L(D){let A=n.get(D);r.deleteTexture(A.__webglTexture);let X=D.source,se=f.get(X);delete se[A.__cacheKey],a.memory.textures--}function N(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&k(X),D.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let de=0;de<A.__webglFramebuffer[te].length;de++)r.deleteFramebuffer(A.__webglFramebuffer[te][de]);else r.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)r.deleteFramebuffer(A.__webglFramebuffer[te]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let se=D.textures;for(let te=0,de=se.length;te<de;te++){let ve=n.get(se[te]);ve.__webglTexture&&(r.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(se[te])}n.remove(D)}let U=0;function W(){U=0}function J(){return U}function re(D){U=D}function Ae(){let D=U;return D>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,D}function Y(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ue(D,A){let X=n.get(D);if(D.isVideoTexture&&Ot(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let se=D.image;if(se===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(X,D,A);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+A)}function xe(D,A){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){tt(X,D,A);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+A)}function Le(D,A){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){tt(X,D,A);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+A)}function le(D,A){let X=n.get(D);if(D.version>0&&X.__version!==D.version){Rt(X,D,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+A)}let ke={[jt]:r.REPEAT,[pn]:r.CLAMP_TO_EDGE,[br]:r.MIRRORED_REPEAT},ce={[Dt]:r.NEAREST,[gc]:r.NEAREST_MIPMAP_NEAREST,[Hs]:r.NEAREST_MIPMAP_LINEAR,[Lt]:r.LINEAR,[Hr]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},V={[Nf]:r.NEVER,[zh]:r.ALWAYS,[Uf]:r.LESS,[Hh]:r.LEQUAL,[kf]:r.EQUAL,[Bh]:r.GEQUAL,[Of]:r.GREATER,[Hf]:r.NOTEQUAL};function ne(D,A){if(A.type===dn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Lt||A.magFilter===Hr||A.magFilter===Hs||A.magFilter===Wn||A.minFilter===Lt||A.minFilter===Hr||A.minFilter===Hs||A.minFilter===Wn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,ke[A.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,ke[A.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,ke[A.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ce[A.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dt||A.minFilter!==Hs&&A.minFilter!==Wn||A.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function we(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",P),T(A));let se=A.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let de=Y(A);if(de!==D.__cacheKey){te[de]===void 0&&(te[de]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),te[de].usedTimes++;let ve=te[D.__cacheKey];ve!==void 0&&(te[D.__cacheKey].usedTimes--,ve.usedTimes===0&&L(A)),D.__cacheKey=de,D.__webglTexture=te[de].texture}return X}function ie(D,A,X){return Math.floor(Math.floor(D/X)/A)}function qe(D,A,X,se){let de=D.updateRanges;if(de.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,X,se,A.data);else{de.sort((O,ee)=>O.start-ee.start);let ve=0;for(let O=1;O<de.length;O++){let ee=de[ve],Z=de[O],ge=ee.start+ee.count,he=ie(Z.start,A.width,4),fe=ie(ee.start,A.width,4);Z.start<=ge+1&&he===fe&&ie(Z.start+Z.count-1,A.width,4)===he?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ve,de[ve]=Z)}de.length=ve+1;let $=t.getParameter(r.UNPACK_ROW_LENGTH),Q=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let O=0,ee=de.length;O<ee;O++){let Z=de[O],ge=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),fe=ge%A.width,Oe=Math.floor(ge/A.width),$e=he,oe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,fe,Oe,$e,oe,X,se,A.data)}D.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,$),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function tt(D,A,X){let se=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=r.TEXTURE_3D);let te=we(D,A),de=A.source;t.bindTexture(se,D.__webglTexture,r.TEXTURE0+X);let ve=n.get(de);if(de.version!==ve.__version||te===!0){if(t.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let oe=Qe.getPrimaries(Qe.workingColorSpace),He=A.colorSpace===fn?null:Qe.getPrimaries(A.colorSpace),Je=A.colorSpace===fn||oe===He?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=x(A.image,!1,i.maxTextureSize);Q=Be(A,Q);let me=s.convert(A.format,A.colorSpace),O=s.convert(A.type),ee=E(A.internalFormat,me,O,A.normalized,A.colorSpace,A.isVideoTexture);ne(se,A);let Z,ge=A.mipmaps,he=A.isVideoTexture!==!0,fe=ve.__version===void 0||te===!0,Oe=de.dataReady,$e=M(A,Q);if(A.isDepthTexture)ee=v(A.format===zi,A.type),fe&&(he?t.texStorage2D(r.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,ee,Q.width,Q.height,0,me,O,null));else if(A.isDataTexture)if(ge.length>0){he&&fe&&t.texStorage2D(r.TEXTURE_2D,$e,ee,ge[0].width,ge[0].height);for(let oe=0,He=ge.length;oe<He;oe++)Z=ge[oe],he?Oe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Z.width,Z.height,me,O,Z.data):t.texImage2D(r.TEXTURE_2D,oe,ee,Z.width,Z.height,0,me,O,Z.data);A.generateMipmaps=!1}else he?(fe&&t.texStorage2D(r.TEXTURE_2D,$e,ee,Q.width,Q.height),Oe&&qe(A,Q,me,O)):t.texImage2D(r.TEXTURE_2D,0,ee,Q.width,Q.height,0,me,O,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){he&&fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,ee,ge[0].width,ge[0].height,Q.depth);for(let oe=0,He=ge.length;oe<He;oe++)if(Z=ge[oe],A.format!==sn)if(me!==null)if(he){if(Oe)if(A.layerUpdates.size>0){let Je=$h(Z.width,Z.height,A.format,A.type);for(let Se of A.layerUpdates){let pt=Z.data.subarray(Se*Je/Z.data.BYTES_PER_ELEMENT,(Se+1)*Je/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,Se,Z.width,Z.height,1,me,pt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,Q.depth,me,Z.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,Q.depth,me,O,Z.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,Q.depth,0,me,O,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{he&&fe&&t.texStorage2D(r.TEXTURE_2D,$e,ee,ge[0].width,ge[0].height);for(let oe=0,He=ge.length;oe<He;oe++)Z=ge[oe],A.format!==sn?me!==null?he?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,Z.width,Z.height,me,Z.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,ee,Z.width,Z.height,0,Z.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Oe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Z.width,Z.height,me,O,Z.data):t.texImage2D(r.TEXTURE_2D,oe,ee,Z.width,Z.height,0,me,O,Z.data)}else if(A.isDataArrayTexture)if(he){if(fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,ee,Q.width,Q.height,Q.depth),Oe)if(A.layerUpdates.size>0){let oe=$h(Q.width,Q.height,A.format,A.type);for(let He of A.layerUpdates){let Je=Q.data.subarray(He*oe/Q.data.BYTES_PER_ELEMENT,(He+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,He,Q.width,Q.height,1,me,O,Je)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,O,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,me,O,Q.data);else if(A.isData3DTexture)he?(fe&&t.texStorage3D(r.TEXTURE_3D,$e,ee,Q.width,Q.height,Q.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,O,Q.data)):t.texImage3D(r.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,me,O,Q.data);else if(A.isFramebufferTexture){if(fe)if(he)t.texStorage2D(r.TEXTURE_2D,$e,ee,Q.width,Q.height);else{let oe=Q.width,He=Q.height;for(let Je=0;Je<$e;Je++)t.texImage2D(r.TEXTURE_2D,Je,ee,oe,He,0,me,O,null),oe>>=1,He>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in r){let oe=r.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),u.add(A),oe.onpaint=He=>{let Je=He.changedElements;for(let Se of u)Je.includes(Se.image)&&(Se.needsUpdate=!0)},oe.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Q);else{let Je=r.RGBA,Se=r.RGBA,pt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Je,Se,pt,Q)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&fe){let oe=Xe(ge[0]);t.texStorage2D(r.TEXTURE_2D,$e,ee,oe.width,oe.height)}for(let oe=0,He=ge.length;oe<He;oe++)Z=ge[oe],he?Oe&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,me,O,Z):t.texImage2D(r.TEXTURE_2D,oe,ee,me,O,Z);A.generateMipmaps=!1}else if(he){if(fe){let oe=Xe(Q);t.texStorage2D(r.TEXTURE_2D,$e,ee,oe.width,oe.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,O,Q)}else t.texImage2D(r.TEXTURE_2D,0,ee,me,O,Q);_(A)&&A.mipmapsAutoUpdate===!0&&y(se),ve.__version=de.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Rt(D,A,X){if(A.image.length!==6)return;let se=we(D,A),te=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+X);let de=n.get(te);if(te.version!==de.__version||se===!0){t.activeTexture(r.TEXTURE0+X);let ve=Qe.getPrimaries(Qe.workingColorSpace),$=A.colorSpace===fn?null:Qe.getPrimaries(A.colorSpace),Q=A.colorSpace===fn||ve===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!me&&!O?ee[Se]=x(A.image[Se],!0,i.maxCubemapSize):ee[Se]=O?A.image[Se].image:A.image[Se],ee[Se]=Be(A,ee[Se]);let Z=ee[0],ge=s.convert(A.format,A.colorSpace),he=s.convert(A.type),fe=E(A.internalFormat,ge,he,A.normalized,A.colorSpace),Oe=A.isVideoTexture!==!0,$e=de.__version===void 0||se===!0,oe=te.dataReady,He=M(A,Z);ne(r.TEXTURE_CUBE_MAP,A);let Je;if(A.isDepthTexture){if(fe=v(A.format===zi,A.type),$e)if(Oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,fe,Z.width,Z.height);else for(let Se=0;Se<6;Se++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,Z.width,Z.height,0,ge,he,null)}else if(me){Oe&&$e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,He,fe,Z.width,Z.height);for(let Se=0;Se<6;Se++){Je=ee[Se].mipmaps;for(let pt=0;pt<Je.length;pt++){let Wt=Je[pt];A.format!==sn?ge!==null?Oe?oe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,Wt.width,Wt.height,ge,Wt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,fe,Wt.width,Wt.height,0,Wt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,Wt.width,Wt.height,ge,he,Wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,fe,Wt.width,Wt.height,0,ge,he,Wt.data)}}}else{if(Je=A.mipmaps,Oe&&$e){Je.length>0&&He++;let Se=Xe(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,He,fe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(O){Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,ge,he,ee[Se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,ee[Se].width,ee[Se].height,0,ge,he,ee[Se].data);for(let pt=0;pt<Je.length;pt++){let Xi=Je[pt].image[Se].image;Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,Xi.width,Xi.height,ge,he,Xi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,fe,Xi.width,Xi.height,0,ge,he,Xi.data)}}else{Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge,he,ee[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,fe,ge,he,ee[Se]);for(let pt=0;pt<Je.length;pt++){let Wt=Je[pt];Oe?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,ge,he,Wt.image[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,fe,ge,he,Wt.image[Se])}}}_(A)&&A.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),de.__version=te.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function vt(D,A,X,se,te,de){let ve=s.convert(X.format,X.colorSpace),$=s.convert(X.type),Q=E(X.internalFormat,ve,$,X.normalized,X.colorSpace),me=n.get(A),O=n.get(X);if(O.__renderTarget=A,!me.__hasExternalTextures){let ee=Math.max(1,A.width>>de),Z=Math.max(1,A.height>>de);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,de,Q,ee,Z,A.depth,0,ve,$,null):t.texImage2D(te,de,Q,ee,Z,0,ve,$,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Ee(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,te,O.__webglTexture,0,Et(A)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,te,O.__webglTexture,de),t.bindFramebuffer(r.FRAMEBUFFER,null)}function on(D,A,X){if(r.bindRenderbuffer(r.RENDERBUFFER,D),A.depthBuffer){let se=A.depthTexture,te=se&&se.isDepthTexture?se.type:null,de=v(A.stencilBuffer,te),ve=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ee(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et(A),de,A.width,A.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et(A),de,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,de,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ve,r.RENDERBUFFER,D)}else{let se=A.textures;for(let te=0;te<se.length;te++){let de=se[te],ve=s.convert(de.format,de.colorSpace),$=s.convert(de.type),Q=E(de.internalFormat,ve,$,de.normalized,de.colorSpace);Ee(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et(A),Q,A.width,A.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et(A),Q,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Q,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ct(D,A,X){let se=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(A.depthTexture);te.__renderTarget=A;let de=se?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||de.width!==A.width||de.height!==A.height)&&(de.width=A.width,de.height=A.height,A.depthTexture.needsUpdate=!0),se?le(A.depthTexture,0):ue(A.depthTexture,0);let ve=te.__webglTexture,$=Et(A),Q=se?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,me=A.depthTexture.format===zi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pi)Ee(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,Q,ve,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,me,Q,ve,0);else if(A.depthTexture.format===zi)Ee(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,Q,ve,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,me,Q,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(D){let A=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let se=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),se){let te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=se}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let se=0;se<6;se++)Ct(A.__webglFramebuffer[se],D,se);else D.texture.mipmaps.length>0?Ct(A.__webglFramebuffer[0],D,0):Ct(A.__webglFramebuffer,D,0);else if(X){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]===void 0)A.__webglDepthbuffer[se]=r.createRenderbuffer(),on(A.__webglDepthbuffer[se],D,!1);else{let te=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer[se];r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,de)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),on(A.__webglDepthbuffer,D,!1);else{let te=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,de)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Un(D,A,X){let se=n.get(D);A!==void 0&&vt(se.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Vt(D)}function kn(D){let A=D.texture,X=n.get(D),se=n.get(A);D.addEventListener("dispose",F),T(D);let te=D.textures,de=D.isWebGLCubeRenderTarget===!0,ve=te.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=A.version,a.memory.textures++),de){X.__webglFramebuffer=[];for(let $=0;$<6;$++)if(A.mipmaps.length>0){X.__webglFramebuffer[$]=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[$][Q]=r.createFramebuffer()}else X.__webglFramebuffer[$]=r.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let $=0;$<A.mipmaps.length;$++)X.__webglFramebuffer[$]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(ve)for(let $=0,Q=te.length;$<Q;$++){let me=n.get(te[$]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Ee(D)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let Q=te[$];X.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let me=s.convert(Q.format,Q.colorSpace),O=s.convert(Q.type),ee=E(Q.internalFormat,me,O,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),Z=Et(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,ee,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,X.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),on(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(de){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),ne(r.TEXTURE_CUBE_MAP,A);for(let $=0;$<6;$++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)vt(X.__webglFramebuffer[$][Q],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else vt(X.__webglFramebuffer[$],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(A)?y(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,Q=te.length;$<Q;$++){let me=te[$],O=n.get(me),ee=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ee=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,O.__webglTexture),ne(ee,me),vt(X.__webglFramebuffer,D,me,r.COLOR_ATTACHMENT0+$,ee,0),_(me)&&y(ee)}t.unbindTexture()}else{let $=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture($,se.__webglTexture),ne($,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)vt(X.__webglFramebuffer[Q],D,A,r.COLOR_ATTACHMENT0,$,Q);else vt(X.__webglFramebuffer,D,A,r.COLOR_ATTACHMENT0,$,0);_(A)?y($):A.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Vt(D)}function G(D){let A=D.textures;for(let X=0,se=A.length;X<se;X++){let te=A[X];if(_(te)&&te.mipmapsAutoUpdate===!0){let de=S(D),ve=n.get(te).__webglTexture;t.bindTexture(de,ve),y(de),t.unbindTexture()}}}let On=[];function Mt(D){if(D.samples>0){if(Ee(D)===!1){let A=D.textures,X=D.width,se=D.height,te=r.COLOR_BUFFER_BIT,de=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=n.get(D),$=A.length>1;if($)for(let me=0;me<A.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<A.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let O=n.get(A[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,O,0)}r.blitFramebuffer(0,0,X,se,0,0,X,se,te,r.NEAREST),c===!0&&(On.length=0,On.push(r.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&On.push(de),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let me=0;me<A.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let O=n.get(A[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ve.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,O,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let A=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Et(D){return Math.min(i.maxSamples,D.samples)}function Ee(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ot(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Be(D,A){let X=D.colorSpace,se=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==hn&&X!==fn&&(Qe.getTransfer(X)===ft?(se!==sn||te!==xn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",X)),A}function Xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=re,this.setTexture2D=ue,this.setTexture2DArray=xe,this.setTexture3D=Le,this.setTextureCube=le,this.rebindTextures=Un,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ee,this.dispose=z}function my(r,e){function t(n,i=fn){let s,a=Qe.getTransfer(i);if(n===xn)return r.UNSIGNED_BYTE;if(n===xc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ih)return r.BYTE;if(n===Dh)return r.SHORT;if(n===Br)return r.UNSIGNED_SHORT;if(n===bc)return r.INT;if(n===si)return r.UNSIGNED_INT;if(n===dn)return r.FLOAT;if(n===wn)return r.HALF_FLOAT;if(n===Nh)return r.ALPHA;if(n===Uh)return r.RGB;if(n===sn)return r.RGBA;if(n===Pi)return r.DEPTH_COMPONENT;if(n===zi)return r.DEPTH_STENCIL;if(n===yc)return r.RED;if(n===_c)return r.RED_INTEGER;if(n===is)return r.RG;if(n===Mc)return r.RG_INTEGER;if(n===Ec)return r.RGBA_INTEGER;if(n===Ba||n===za||n===Ga||n===Va)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Tc||n===wc||n===Ac)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Wa||n===Lc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Rc||n===Cc)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return s.COMPRESSED_R11_EAC;if(n===Dc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return s.COMPRESSED_RG11_EAC;if(n===Lc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Nc||n===Uc||n===kc||n===Oc||n===Hc||n===Bc||n===zc||n===Gc||n===Vc||n===Wc||n===qc||n===Xc||n===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Yc||n===Jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kc)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===$c||n===qa||n===Qc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}function vy(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yy(r,e,t,n){let i={},s={};function a(x,_){let y=_.program;n.uniformBlockBinding(x,y,i[x.id])}function o(x,_){let y=i[x.id];y===void 0&&(g(x),y=c(x),i[x.id]=y,x.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(x,S);let E=e.render.frame;s[x.id]!==E&&(l(x),s[x.id]=E)}function c(x){let _=r.createBuffer(),y=x.__size,S=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,S),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function l(x){let _=i[x.id],y=x.uniforms,S=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,v=y.length;E<v;E++){let M=y[E];if(Array.isArray(M))for(let T=0,w=M.length;T<w;T++)h(M[T],E,T,S);else h(M,E,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(x,_,y,S){if(d(x,_,y,S)===!0){let E=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let T=0;T<v.length;T++){let w=v[T],P=b(w,!0);u(w,x.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,x.__data)}}function u(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function d(x,_,y,S){let E=x.value,v=_+"_"+y;if(Array.isArray(E)){S[v]===void 0&&(S[v]=[]);let M=S[v],T=!1;for(let w=0;w<E.length;w++)f(E[w],M,w)===!0&&(T=!0);return T}return f(E,S,v)}function f(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let S=_[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let _=x.uniforms,y=0,S=16;for(let v=0,M=_.length;v<M;v++){let T=Array.isArray(_[v])?_[v]:[_[v]];for(let w=0,P=T.length;w<P;w++){let F=T[w],k=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(_[v])||Array.isArray(F.value),z=y;for(let L=0,N=k.length;L<N;L++){let U=k[L],W=b(U,I),J=y%S,re=J%W.boundary,Ae=J+re;y+=re,Ae!==0&&S-Ae<W.storage&&(y+=S-Ae),L===0&&(z=y),y+=W.storage}let H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((y-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let E=y%S;return E>0&&(y+=S-E),x.__size=y,x.__cache={},this}function b(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let _=x.target;_.removeEventListener("dispose",m),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let x in i)r.deleteBuffer(i[x]);i={},s={}}return{bind:a,update:o,dispose:p}}function My(){return gi===null&&(gi=new ci(_y,16,16,is,wn),gi.name="DFG_LUT",gi.minFilter=Lt,gi.magFilter=Lt,gi.wrapS=pn,gi.wrapT=pn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var H0,B0,z0,G0,V0,W0,q0,X0,j0,K0,Y0,J0,Z0,$0,Q0,eg,tg,ng,ig,sg,rg,ag,og,cg,lg,hg,ug,dg,fg,pg,mg,gg,bg,xg,vg,yg,_g,Mg,Eg,Sg,Tg,wg,Ag,Rg,Cg,Pg,Ig,Dg,Lg,Fg,Ng,Ug,kg,Og,Hg,Bg,zg,Gg,Vg,Wg,qg,Xg,jg,Kg,Yg,Jg,Zg,$g,Qg,eb,tb,nb,ib,sb,rb,ab,ob,cb,lb,hb,ub,db,fb,pb,mb,gb,bb,xb,vb,yb,_b,Mb,Eb,Sb,Tb,wb,Ab,Rb,Cb,Pb,Ib,Db,Lb,Fb,Nb,Ub,kb,Ob,Hb,Bb,zb,Gb,Vb,Wb,qb,Xb,jb,Kb,Yb,Jb,Zb,$b,Qb,ex,tx,nx,ix,sx,rx,ax,ox,cx,lx,hx,ux,dx,fx,px,mx,gx,bx,Ye,Me,bi,il,xx,gp,Ja,Kf,Sx,Tx,bp,xp,wx,Ax,Rx,qr,Hx,vp,yp,_p,Mp,Ep,Sp,$f,Qf,ep,tp,np,nu,iu,su,eu,Wr,Rv,Cv,rp,Lv,sl,Hv,zv,Vv,qv,jv,Jv,au,ou,sy,cy,ly,hy,uy,pp,Ka,tu,gy,by,cu,lu,xy,Tp,_y,gi,Xr,Yt=Js(()=>{Qh();Qh();H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,tb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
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
#endif`,cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_b=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eb=`float getShadowMask() {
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
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ob=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hb=`uniform sampler2D t2D;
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
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`uniform float backgroundBlurriness;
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
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,qb=`#if DEPTH_PACKING == 3200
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
}`,Xb=`#define DISTANCE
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
}`,jb=`#define DISTANCE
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
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`uniform float scale;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,Qb=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:H0,alphahash_pars_fragment:B0,alphamap_fragment:z0,alphamap_pars_fragment:G0,alphatest_fragment:V0,alphatest_pars_fragment:W0,aomap_fragment:q0,aomap_pars_fragment:X0,batching_pars_vertex:j0,batching_vertex:K0,begin_vertex:Y0,beginnormal_vertex:J0,bsdfs:Z0,iridescence_fragment:$0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:cg,defaultnormal_vertex:lg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:bg,envmap_pars_fragment:xg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:Mg,fog_fragment:Eg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:wg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Dg,lights_phong_fragment:Lg,lights_phong_pars_fragment:Fg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Ug,lights_fragment_begin:kg,lights_fragment_maps:Og,lights_fragment_end:Hg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:qg,map_pars_fragment:Xg,map_particle_fragment:jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Zg,morphcolor_vertex:$g,morphnormal_vertex:Qg,morphtarget_pars_vertex:eb,morphtarget_vertex:tb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:sb,normal_pars_vertex:rb,normal_vertex:ab,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:cb,clearcoat_normal_fragment_maps:lb,clearcoat_pars_fragment:hb,iridescence_pars_fragment:ub,opaque_fragment:db,packing:fb,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:bb,roughnessmap_fragment:xb,roughnessmap_pars_fragment:vb,shadowmap_pars_fragment:yb,shadowmap_pars_vertex:_b,shadowmap_vertex:Mb,shadowmask_pars_fragment:Eb,skinbase_vertex:Sb,skinning_pars_vertex:Tb,skinning_vertex:wb,skinnormal_vertex:Ab,specularmap_fragment:Rb,specularmap_pars_fragment:Cb,tonemapping_fragment:Pb,tonemapping_pars_fragment:Ib,transmission_fragment:Db,transmission_pars_fragment:Lb,uv_pars_fragment:Fb,uv_pars_vertex:Nb,uv_vertex:Ub,worldpos_vertex:kb,background_vert:Ob,background_frag:Hb,backgroundCube_vert:Bb,backgroundCube_frag:zb,cube_vert:Gb,cube_frag:Vb,depth_vert:Wb,depth_frag:qb,distance_vert:Xb,distance_frag:jb,equirect_vert:Kb,equirect_frag:Yb,linedashed_vert:Jb,linedashed_frag:Zb,meshbasic_vert:$b,meshbasic_frag:Qb,meshlambert_vert:ex,meshlambert_frag:tx,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ax,meshphong_frag:ox,meshphysical_vert:cx,meshphysical_frag:lx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:bx},Me={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},bi={basic:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:rn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:rn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ae(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:rn([Me.points,Me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:rn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:rn([Me.common,Me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:rn([Me.sprite,Me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:rn([Me.common,Me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:rn([Me.lights,Me.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};bi.physical={uniforms:rn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};il={r:0,b:0,g:0},xx=new Ue,gp=new We;gp.set(-1,0,0,0,1,0,0,0,1);Ja=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ra(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Fs});s.uniforms.tEquirect.value=t;let a=new Re(i,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Lt),new Dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Kf=256,Sx=3,Tx=20,bp=256,xp=16,wx=3,Ax=new C,Rx=new ae,qr=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Re(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Ax}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(Rx));let m=new Dr(n,i,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,qh(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===Or?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yf(e,!1,!1),n=Math.log2(e)-Sx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Os||e.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=Px());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/xp);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-wx)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(bp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ix());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};Hx={[Sh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[ks]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};vp=new Ht,yp=new Fi(1,1),_p=new Ca(1),Mp=new va,Ep=new Mr,Sp=new Ra,$f=[],Qf=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=av(t.type)}},iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wv(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Av(o,c,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};Rv=37297,Cv=0;rp=new We;Lv={[Sh]:"Linear",[Th]:"Reinhard",[wh]:"Cineon",[Ah]:"ACESFilmic",[Ch]:"AgX",[ks]:"Neutral",[Rh]:"Custom"};sl=new C;Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Vv={[Ha]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};qv={[Or]:"ENVMAP_MODE_REFRACTION"};jv={[fc]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};Jv=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=Jv++,this.code=e,this.usedTimes=0}};sy=0;cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,hy=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],uy=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],pp=new Ue,Ka=new C,tu=new C;gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:gy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Qn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,b=typeof XRWebGLBinding<"u",m=new cu,p={},x=t.getContextAttributes(),_=null,y=null,S=[],E=[],v=new _e,M=null,T=null,w=new It;w.viewport=new Ke;let P=new It;P.viewport=new Ke;let F=[w,P],k=new hc,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ue=S[Y];return ue===void 0&&(ue=new Sr,S[Y]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Y){let ue=S[Y];return ue===void 0&&(ue=new Sr,S[Y]=ue),ue.getGripSpace()},this.getHand=function(Y){let ue=S[Y];return ue===void 0&&(ue=new Sr,S[Y]=ue),ue.getHandSpace()};function H(Y){let ue=E.indexOf(Y.inputSource);if(ue===-1)return;let xe=S[ue];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,l||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",N);for(let Y=0;Y<S.length;Y++){let ue=E[Y];ue!==null&&(E[Y]=null,S[Y].disconnect(ue))}I=null,z=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(_),f=null,d=null,u=null,i=null,y=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",L),i.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Le=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?zi:Pi,Le=x.stencil?Bs:si);let ke={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Mn(d.textureWidth,d.textureHeight,{format:sn,type:xn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(Y){for(let ue=0;ue<Y.removed.length;ue++){let xe=Y.removed[ue],Le=E.indexOf(xe);Le>=0&&(E[Le]=null,S[Le].disconnect(xe))}for(let ue=0;ue<Y.added.length;ue++){let xe=Y.added[ue],Le=E.indexOf(xe);if(Le===-1){for(let ke=0;ke<S.length;ke++)if(ke>=E.length){E.push(xe),Le=ke;break}else if(E[ke]===null){E[ke]=xe,Le=ke;break}if(Le===-1)break}let le=S[Le];le&&le.connect(xe)}}function U(Y,ue){ue===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ue.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ue=Y.near,xe=Y.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),k.near=P.near=w.near=ue,k.far=P.far=w.far=xe,(I!==k.near||z!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,z=k.far),k.layers.mask=Y.layers.mask|6,w.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let Le=Y.parent,le=k.cameras;U(k,Le);for(let ke=0;ke<le.length;ke++)U(le[ke],Le);k.projectionMatrix.copy(w.projectionMatrix),k.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,k,Le)};function W(Y,ue,xe){xe===null?Y.matrix.copy(ue.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ue.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ue.projectionMatrix),Y.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ss*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return p[Y]};let J=null;function re(Y,ue){if(h=ue.getViewerPose(l||a),g=ue,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Le=!1;xe.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let V=0;V<xe.length;V++){let ne=xe[V],we=null;if(f!==null)we=f.getViewport(ne);else{let qe=u.getViewSubImage(d,ne);we=qe.viewport,V===0&&(e.setRenderTargetTextures(y,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(y))}let ie=F[V];ie===void 0&&(ie=new It,ie.layers.enable(V),ie.viewport=new Ke,F[V]=ie),ie.matrix.fromArray(ne.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ne.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(we.x,we.y,we.width,we.height),V===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(ie)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let V=u.getDepthInformation(xe[0]);V&&V.isValid&&V.texture&&m.init(V,i.renderState)}if(le&&le.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let V=0;V<xe.length;V++){let ne=xe[V].camera;if(ne){let we=p[ne];we||(we=new Pa,p[ne]=we);let ie=u.getCameraImage(ne);we.sourceTexture=ie}}}}for(let xe=0;xe<S.length;xe++){let Le=E[xe],le=S[xe];Le!==null&&le!==void 0&&le.update(Le,ue,l||a)}J&&J(Y,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let Ae=new mp;Ae.setAnimationLoop(re),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},xy=new Ue,Tp=new We;Tp.set(-1,0,0,0,1,0,0,0,1);_y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;Xr=class{constructor(e={}){let{canvas:t=Bf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=f,m=new Set([Ec,Mc,_c]),p=new Set([xn,si,Br,Bs,xc,vc]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,E=null,v=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,F=null,k=null,I=null,z=null;this._outputColorSpace=at;let H=0,L=0,N=null,U=-1,W=null,J=new Ke,re=new Ke,Ae=null,Y=new ae(0),ue=0,xe=t.width,Le=t.height,le=1,ke=null,ce=null,V=new Ke(0,0,xe,Le),ne=new Ke(0,0,xe,Le),we=!1,ie=new ns,qe=new $o,tt=!1,Rt=!1,vt=new Ue,on=new C,Ct=new Ke,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function kn(){return N===null?le:1}let G=n;function On(R,B){return t.getContext(R,B)}let Mt,Et,Ee,Ot,Be,Xe,D,A,X,se,te,de,ve,$,Q,me,O,ee,Z,ge,he,fe,Oe;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Se,!1),G===null){let B="webgl2";if(G=On(B,R),G===null)throw On(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ze("WebGLRenderer: "+R.message),R}function $e(){Mt=new Lx(G),Mt.init(),he=new my(G,Mt),Et=new Mx(G,Mt,e,he),Ee=new fy(G,Mt),Et.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),k=G.createFramebuffer(),I=G.createFramebuffer(),z=G.createFramebuffer(),Ot=new Ux(G),Be=new Qv,Xe=new py(G,Mt,Ee,Be,Et,he,Ot),D=new Dx(w),A=new O0(G),fe=new yx(G,A),X=new Fx(G,A,Ot,fe),se=new Ox(G,X,A,fe,Ot),ee=new kx(G,Et,Xe),Q=new Ex(Be),te=new $v(w,D,Mt,Et,fe,Q),de=new vy(w,Be),ve=new ty,$=new oy(Mt),O=new vx(w,D,Ee,se,g,c),me=new dy(w,se,Et),Oe=new yy(G,Ot,Et,Ee),Z=new _x(G,Mt,Ot),ge=new Nx(G,Mt,Ot),Ot.programs=te.programs,w.capabilities=Et,w.extensions=Mt,w.properties=Be,w.renderLists=ve,w.shadowMap=me,w.state=Ee,w.info=Ot}b!==xn&&(T=new Bx(b,t.width,t.height,o,i,s));let oe=new lu(w,G);this.xr=oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(R){R!==void 0&&(le=R,this.setSize(xe,Le,!1))},this.getSize=function(R){return R.set(xe,Le)},this.setSize=function(R,B,K=!0){if(oe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=R,Le=B,t.width=Math.floor(R*le),t.height=Math.floor(B*le),K===!0&&(t.style.width=R+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(xe*le,Le*le).floor()},this.setDrawingBufferSize=function(R,B,K){xe=R,Le=B,le=K,t.width=Math.floor(R*K),t.height=Math.floor(B*K),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(b===xn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,B,K,q){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,B,K,q),Ee.viewport(J.copy(V).multiplyScalar(kn()).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,B,K,q){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,B,K,q),Ee.scissor(re.copy(ne).multiplyScalar(kn()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(R){Ee.setScissorTest(we=R)},this.setOpaqueSort=function(R){ke=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,K=!0){let q=0;if(R){let j=!1;if(N!==null){let ye=N.texture.format;j=m.has(ye)}if(j){let ye=N.texture.type,Pe=p.has(ye),be=O.getClearColor(),Te=O.getClearAlpha(),Fe=be.r,je=be.g,it=be.b;Pe?(x[0]=Fe,x[1]=je,x[2]=it,x[3]=Te,G.clearBufferuiv(G.COLOR,0,x)):(_[0]=Fe,_[1]=je,_[2]=it,_[3]=Te,G.clearBufferiv(G.COLOR,0,_))}else q|=G.COLOR_BUFFER_BIT}B&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),O.dispose(),ve.dispose(),$.dispose(),Xe.dispose(),Be.dispose(),D.dispose(),se.dispose(),X.dispose(),fe.dispose(),Oe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ad),oe.removeEventListener("sessionend",od),ds.stop()};function He(R){R.preventDefault(),xa("WebGLRenderer: Context Lost."),P=!0}function Je(){xa("WebGLRenderer: Context Restored."),P=!1;let R=Ot.autoReset,B=me.enabled,K=me.autoUpdate,q=me.needsUpdate,j=me.type;$e(),Ot.autoReset=R,me.enabled=B,me.autoUpdate=K,me.needsUpdate=q,me.type=j}function Se(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){let B=R.target;B.removeEventListener("dispose",pt),Wt(B)}function Wt(R){Xi(R),Be.remove(R)}function Xi(R){let B=Be.get(R).programs;B!==void 0&&(B.forEach(function(K){te.releaseProgram(K)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,K,q,j,ye){B===null&&(B=Vt);let Pe=j.isMesh&&j.matrixWorld.determinantAffine()<0,be=wm(R,B,K,q,j);Ee.setMaterial(q,Pe);let Te=K.index,Fe=1;if(q.wireframe===!0){if(Te=X.getWireframeAttribute(K),Te===void 0)return;Fe=2}let je=K.drawRange,it=K.attributes.position,Ie=je.start*Fe,st=(je.start+je.count)*Fe;ye!==null&&(Ie=Math.max(Ie,ye.start*Fe),st=Math.min(st,(ye.start+ye.count)*Fe)),Te!==null?(Ie=Math.max(Ie,0),st=Math.min(st,Te.count)):it!=null&&(Ie=Math.max(Ie,0),st=Math.min(st,it.count));let Nt=st-Ie;if(Nt<0||Nt===1/0)return;fe.setup(j,q,be,K,Te);let yt,bt=Z;if(Te!==null&&(yt=A.get(Te),bt=ge,bt.setIndex(yt)),j.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*kn()),bt.setMode(G.LINES)):bt.setMode(G.TRIANGLES);else if(j.isLine){let Zt=q.linewidth;Zt===void 0&&(Zt=1),Ee.setLineWidth(Zt*kn()),j.isLineSegments?bt.setMode(G.LINES):j.isLineLoop?bt.setMode(G.LINE_LOOP):bt.setMode(G.LINE_STRIP)}else j.isPoints?bt.setMode(G.POINTS):j.isSprite&&bt.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Zt=j._multiDrawStarts,De=j._multiDrawCounts,cn=j._multiDrawCount,dt=Te?A.get(Te).bytesPerElement:1,fs=Be.get(q).currentProgram.getUniforms();for(let $t=0;$t<cn;$t++)fs.setValue(G,"_gl_DrawID",$t),bt.render(Zt[$t]/dt,De[$t])}else if(j.isInstancedMesh)bt.renderInstances(Ie,Nt,j.count);else if(K.isInstancedBufferGeometry){let Zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,De=Math.min(K.instanceCount,Zt);bt.renderInstances(Ie,Nt,De)}else bt.render(Ie,Nt)};function rd(R,B,K,q){F!==null&&R.isNodeMaterial&&F.setObject(q,R),tt===!0&&Q.setState(R,K,!1),R.transparent===!0&&R.side===xt&&R.forceSinglePass===!1?(R.side=Bt,R.needsUpdate=!0,ta(R,B,q),R.side=Tn,R.needsUpdate=!0,ta(R,B,q),R.side=xt):ta(R,B,q)}this.compile=function(R,B,K=null){K===null&&(K=R),F!==null&&F.renderStart(R,B,K),E=$.get(K),E.init(B),M.push(E),K.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),R!==K&&R.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Rt=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,Rt),tt===!0&&Q.setGlobalState(this.clippingPlanes,B),F!==null&&me.render(E.state.shadowsArray,K,B);let q=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let be=ye[Pe];rd(be,K,B,j),q.add(be)}else rd(ye,K,B,j),q.add(ye)}),E=M.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(R,B,K=null){let q=this.compile(R,B,K);return new Promise(j=>{function ye(){if(q.forEach(function(Pe){let Te=Be.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Pe)}),q.size===0){j(R);return}setTimeout(ye,10)}Mt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ll=null;function Sm(R){Ll&&Ll(R)}function ad(){ds.stop()}function od(){ds.start()}let ds=new mp;ds.setAnimationLoop(Sm),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(R){Ll=R,oe.setAnimationLoop(R),R===null?ds.stop():ds.start()},oe.addEventListener("sessionstart",ad),oe.addEventListener("sessionend",od),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(R,B);let K=oe.enabled===!0&&oe.isPresenting===!0,q=T!==null&&(N===null||K)&&T.begin(w,N);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,B,N),E=$.get(R,M.length),E.init(B),E.state.textureUnits=Xe.getTextureUnits(),M.push(E),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qe.setFromArrayCamera(B):ie.setFromProjectionMatrix(vt,Bn,B.reversedDepth),Rt=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,Rt),S=ve.get(R,v.length),S.init(),v.push(S),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Pe=w.xr.getDepthSensingMesh();Pe!==null&&Fl(Pe,B,-1/0,w.sortObjects)}Fl(R,B,0,w.sortObjects),S.finish(),F!==null&&F.updateLights(E.state.lightsArray),w.sortObjects===!0&&S.sort(ke,ce),Un=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Un&&O.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Q.beginShadows();let j=E.state.shadowsArray;if(me.render(j,R,B),tt===!0&&Q.endShadows(),(q&&T.hasRenderPass())===!1){let Pe=S.opaque,be=S.transmissive;if(E.setupLights(),B.isArrayCamera){let Te=B.cameras;if(be.length>0)for(let Fe=0,je=Te.length;Fe<je;Fe++){let it=Te[Fe];ld(Pe,be,R,it)}Un&&O.render(R);for(let Fe=0,je=Te.length;Fe<je;Fe++){let it=Te[Fe];cd(S,R,it,it.viewport)}}else be.length>0&&ld(Pe,be,R,B),Un&&O.render(R),cd(S,R,B)}N!==null&&L===0&&(Xe.updateMultisampleRenderTarget(N),Xe.updateRenderTargetMipmap(N)),q&&T.end(w),R.isScene===!0&&R.onAfterRender(w,R,B),fe.resetDefaultState(),U=-1,W=null,M.pop(),M.length>0?(E=M[M.length-1],Xe.setTextureUnits(E.state.textureUnits),tt===!0&&Q.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function Fl(R,B,K,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Pe=B.isArrayCamera?qe:ie;if(!R.frustumCulled||R.intersectsFrustum(Pe)){q&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);let be=se.update(R),Te=R.material;Te.visible&&S.push(R,be,Te,K,Ct.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Pe=B.isArrayCamera?qe:ie;if(!R.frustumCulled||R.intersectsFrustum(Pe)){let be=se.update(R),Te=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ct.copy(be.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Te)){let Fe=be.groups;for(let je=0,it=Fe.length;je<it;je++){let Ie=Fe[je],st=Te[Ie.materialIndex];st&&st.visible&&S.push(R,be,st,K,Ct.z,Ie,B)}}else Te.visible&&S.push(R,be,Te,K,Ct.z,null,B)}}}let ye=R.children;for(let Pe=0,be=ye.length;Pe<be;Pe++)Fl(ye[Pe],B,K,q)}function cd(R,B,K,q){let{opaque:j,transmissive:ye,transparent:Pe}=R;E.setupLightsView(K),tt===!0&&Q.setGlobalState(w.clippingPlanes,K),q&&Ee.viewport(J.copy(q)),j.length>0&&ho(j,B,K),ye.length>0&&ho(ye,B,K),Pe.length>0&&ho(Pe,B,K),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ld(R,B,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Ie=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Mn(1,1,{generateMipmaps:!0,type:Ie?wn:xn,minFilter:Wn,samples:Math.max(4,Et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ye=E.state.transmissionRenderTarget[q.id],Pe=q.viewport||J;ye.setSize(Pe.z*w.transmissionResolutionScale,Pe.w*w.transmissionResolutionScale);let be=w.getRenderTarget(),Te=w.getActiveCubeFace(),Fe=w.getActiveMipmapLevel();w.setRenderTarget(ye),w.getClearColor(Y),ue=w.getClearAlpha(),ue<1&&w.setClearColor(16777215,.5),w.clear(),Un&&O.render(K);let je=w.toneMapping;w.toneMapping=pi;let it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),tt===!0&&Q.setGlobalState(w.clippingPlanes,q),ho(R,K,q),Xe.updateMultisampleRenderTarget(ye),Xe.updateRenderTargetMipmap(ye),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let st=0,Nt=B.length;st<Nt;st++){let yt=B[st],{object:bt,geometry:Zt,material:De,group:cn}=yt;if(De.side===xt&&bt.layers.test(q.layers)){let dt=De.side;De.side=Bt,De.needsUpdate=!0,hd(bt,K,q,Zt,De,cn),De.side=dt,De.needsUpdate=!0,Ie=!0}}Ie===!0&&(Xe.updateMultisampleRenderTarget(ye),Xe.updateRenderTargetMipmap(ye))}w.setRenderTarget(be,Te,Fe),w.setClearColor(Y,ue),it!==void 0&&(q.viewport=it),w.toneMapping=je}function ho(R,B,K){let q=B.isScene===!0?B.overrideMaterial:null;for(let j=0,ye=R.length;j<ye;j++){let Pe=R[j],{object:be,geometry:Te,group:Fe}=Pe,je=Pe.material;je.allowOverride===!0&&q!==null&&(je=q),be.layers.test(K.layers)&&hd(be,B,K,Te,je,Fe)}}function hd(R,B,K,q,j,ye){F!==null&&j.isNodeMaterial&&F.setObject(R,j),R.onBeforeRender(w,B,K,q,j,ye),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(w,B,K,q,R,ye),j.transparent===!0&&j.side===xt&&j.forceSinglePass===!1?(j.side=Bt,j.needsUpdate=!0,w.renderBufferDirect(K,B,q,j,R,ye),j.side=Tn,j.needsUpdate=!0,w.renderBufferDirect(K,B,q,j,R,ye),j.side=xt):w.renderBufferDirect(K,B,q,j,R,ye),R.onAfterRender(w,B,K,q,j,ye)}function ud(R){let B=0;for(let K of R)K.texture!==null&&B++;return B}function ta(R,B,K){B.isScene!==!0&&(B=Vt);let q=Be.get(R),j=E.state.lights,ye=E.state.shadowsArray,Pe=j.state.version,be=te.getParameters(R,j.state,ye,B,K,E.state.lightProbeGridArray),Te=te.getProgramCacheKey(be),Fe=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=D.get(R.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",pt),Fe=new Map,q.programs=Fe,q.programVariants=new Map);let it=Fe.get(Te);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Pe)return fd(R,be),it}else be.uniforms=te.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,K,be),R.onBeforeCompile(be,w),it=te.acquireProgram(be,Te),Fe.set(Te,it),q.uniforms=be.uniforms;let Ie=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),fd(R,be),q.needsLights=Rm(R),q.lightsStateVersion=Pe,q.needsLights&&(Ie.ambientLightColor.value=j.state.ambient,Ie.lightProbe.value=j.state.probe,Ie.sunLights.value=j.state.sun,Ie.sunLightShadows.value=j.state.sunShadow,Ie.directionalLights.value=j.state.directional,Ie.directionalLightShadows.value=j.state.directionalShadow,Ie.spotLights.value=j.state.spot,Ie.spotLightShadows.value=j.state.spotShadow,Ie.rectAreaLights.value=j.state.rectArea,Ie.ltc_1.value=j.state.rectAreaLTC1,Ie.ltc_2.value=j.state.rectAreaLTC2,Ie.pointLights.value=j.state.point,Ie.pointLightShadows.value=j.state.pointShadow,Ie.hemisphereLights.value=j.state.hemi,Ie.sunShadowMatrix.value=j.state.sunShadowMatrix,Ie.sunShadowCascade.value=j.state.sunShadowCascade,Ie.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ie.spotLightMatrix.value=j.state.spotLightMatrix,Ie.spotLightMap.value=j.state.spotLightMap,Ie.pointShadowMatrix.value=j.state.pointShadowMatrix),q.numLightProbeGrids=ud(E.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function Tm(R,B,K,q,j){let ye=Be.get(R),Pe=ye.currentProgram.id+","+q+","+j,be=ye.programVariants.get(Pe);return be===void 0?(be=ta(R,B,K),ye.programVariants.set(Pe,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=q,ye.toneMapping=j),be}function dd(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Wr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function fd(R,B){let K=Be.get(R);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function wm(R,B,K,q,j){B.isScene!==!0&&(B=Vt),Xe.resetTextureUnits();let ye=B.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,be=N===null?w.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Qe.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=D.get(q.envMap||Pe,Te),je=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,it=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,Nt=!!K.morphAttributes.color,yt=pi;q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(yt=w.toneMapping);let bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Zt=bt!==void 0?bt.length:0,De=Be.get(q),cn=E.state.lights;if(tt===!0&&(Rt===!0||R!==W)){let St=R===W&&q.id===U;Q.setState(q,R,St)}let dt=!1,fs=!1;q.version===De.__version?De.needsLights&&De.lightsStateVersion!==cn.state.version||j.isBatchedMesh&&De.batching===!1||!j.isBatchedMesh&&De.batching===!0||j.isBatchedMesh&&De.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&De.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&De.instancing===!1||!j.isInstancedMesh&&De.instancing===!0||j.isSkinnedMesh&&De.skinning===!1||!j.isSkinnedMesh&&De.skinning===!0||j.isInstancedMesh&&De.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&De.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&De.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&De.instancingMorph===!1&&j.morphTexture!==null||De.envMap!==Fe||q.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==je||De.vertexTangents!==it||De.morphTargets!==Ie||De.morphNormals!==st||De.morphColors!==Nt||De.morphTargetsCount!==Zt||De.numLightProbeGrids!==ud(E.state.lightProbeGridArray)?dt=!0:(De.outputColorSpace!==be||De.toneMapping!==yt)&&(fs=!0):(dt=!0,De.__version=q.version);let $t=De.currentProgram;(dt===!0||fs===!0)&&($t=fs===!0?Tm(q,B,j,be,yt):ta(q,B,j),F&&q.isNodeMaterial&&F.onUpdateProgram(q,$t,De));let uo=!1,ji=!1,ps=!1,ut=$t.getUniforms(),Jt=De.uniforms;if(Ee.useProgram($t.program)&&(uo=!0,ji=!0,ps=!0),q.id!==U&&(U=q.id,ji=!0),uo||W!==R){Ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ut.setValue(G,"projectionMatrix",R.projectionMatrix),ut.setValue(G,"viewMatrix",R.matrixWorldInverse);let qt=ut.map.cameraPosition;qt!==void 0&&qt.setValue(G,on.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&ut.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,ji=!0,ps=!0)}if(De.needsLights&&(cn.state.sunShadowMap.length>0&&ut.setValue(G,"sunShadowMap",cn.state.sunShadowMap,Xe),cn.state.directionalShadowMap.length>0&&ut.setValue(G,"directionalShadowMap",cn.state.directionalShadowMap,Xe),cn.state.spotShadowMap.length>0&&ut.setValue(G,"spotShadowMap",cn.state.spotShadowMap,Xe),cn.state.pointShadowMap.length>0&&ut.setValue(G,"pointShadowMap",cn.state.pointShadowMap,Xe)),j.isSkinnedMesh){ut.setOptional(G,j,"bindMatrix"),ut.setOptional(G,j,"bindMatrixInverse");let St=j.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ut.setValue(G,"boneTexture",St.boneTexture,Xe))}j.isBatchedMesh&&(ut.setOptional(G,j,"batchingTexture"),ut.setValue(G,"batchingTexture",j._matricesTexture,Xe),ut.setOptional(G,j,"batchingIdTexture"),ut.setValue(G,"batchingIdTexture",j._indirectTexture,Xe),ut.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&ut.setValue(G,"batchingColorTexture",j._colorsTexture,Xe));let Kn=K.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ee.update(j,K,$t),(ji||De.receiveShadow!==j.receiveShadow)&&(De.receiveShadow=j.receiveShadow,ut.setValue(G,"receiveShadow",j.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=My()),ji){if(ut.setValue(G,"toneMappingExposure",w.toneMappingExposure),De.needsLights&&Am(Jt,ps),ye&&q.fog===!0&&de.refreshFogUniforms(Jt,ye),de.refreshMaterialUniforms(Jt,q,le,Le,E.state.transmissionRenderTarget[R.id]),De.needsLights&&De.numLightProbeGrids>0){let St=y,qt=0;for(let yi of E.state.lightProbeGridArray)yi.texture!==null&&(St.textures[qt]=yi.texture,St.min[qt]=yi.boundingBox.min,St.max[qt]=yi.boundingBox.max,St.resolution[qt]=yi.resolution,qt++);for(let yi in St)St[yi].length=qt;Jt.probesSH.value=St.textures,Jt.probesMin.value=St.min,Jt.probesMax.value=St.max,Jt.probesResolution.value=St.resolution}Wr.upload(G,dd(De),Jt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Wr.upload(G,dd(De),Jt,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(G,"center",j.center),ut.setValue(G,"modelViewMatrix",j.modelViewMatrix),ut.setValue(G,"normalMatrix",j.normalMatrix),ut.setValue(G,"modelMatrix",j.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let qt=0,yi=St.length;qt<yi;qt++){let md=St[qt];Oe.update(md,$t),Oe.bind(md,$t)}}return $t}function Am(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Rm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(R,B,K){let q=Be.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Be.get(R.texture).__webglTexture=B,Be.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let K=Be.get(R);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,K=0){N=R,H=B,L=K;let q=null,j=!1,ye=!1;if(R){let be=Be.get(R);if(be.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),J.copy(R.viewport),re.copy(R.scissor),Ae=R.scissorTest,Ee.viewport(J),Ee.scissor(re),Ee.setScissorTest(Ae),U=-1;return}else if(be.__webglFramebuffer===void 0)Xe.setupRenderTarget(R);else if(be.__hasExternalTextures)Xe.rebindTextures(R,Be.get(R.texture).__webglTexture,Be.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let je=R.depthTexture;if(be.__boundDepthTexture!==je){if(je!==null&&Be.has(je)&&(R.width!==je.image.width||R.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let Fe=Be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Fe[B])?q=Fe[B][K]:q=Fe[B],j=!0):R.samples>0&&Xe.useMultisampledRTT(R)===!1?q=Be.get(R).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[K]:q=Fe,J.copy(R.viewport),re.copy(R.scissor),Ae=R.scissorTest}else J.copy(V).multiplyScalar(le).floor(),re.copy(ne).multiplyScalar(le).floor(),Ae=we;if(K!==0&&(q=k),Ee.bindFramebuffer(G.FRAMEBUFFER,q)&&Ee.drawBuffers(R,q),Ee.viewport(J),Ee.scissor(re),Ee.setScissorTest(Ae),j){let be=Be.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,K)}else if(ye){let be=B;for(let Te=0;Te<R.textures.length;Te++){let Fe=Be.get(R.textures[Te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,K,be)}}else if(R!==null&&K!==0){let be=Be.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,K)}U=-1};function pd(R){let B=Be.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Et.textureFormatReadable(R.format),B.__typeReadable=Et.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,K,q,j,ye,Pe,be=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te){Ee.bindFramebuffer(G.FRAMEBUFFER,Te);try{let Fe=R.textures[be],je=Fe.format,it=Fe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Ie=pd(Fe);if(Ie.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&K>=0&&K<=R.height-j&&G.readPixels(B,K,q,j,he.convert(je),he.convert(it),ye)}finally{let Fe=N!==null?Be.get(N).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,B,K,q,j,ye,Pe,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te)if(B>=0&&B<=R.width-q&&K>=0&&K<=R.height-j){Ee.bindFramebuffer(G.FRAMEBUFFER,Te);let Fe=R.textures[be],je=Fe.format,it=Fe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let Ie=pd(Fe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,st),G.bufferData(G.PIXEL_PACK_BUFFER,ye.byteLength,G.STREAM_READ),G.readPixels(B,K,q,j,he.convert(je),he.convert(it),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Nt=N!==null?Be.get(N).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Nt);let yt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Gf(G,yt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,st),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ye),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(st),G.deleteSync(yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,K=0){let q=Math.pow(2,-K),j=Math.floor(R.image.width*q),ye=Math.floor(R.image.height*q),Pe=B!==null?B.x:0,be=B!==null?B.y:0;Xe.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Pe,be,j,ye),Ee.unbindTexture()},this.copyTextureToTexture=function(R,B,K=null,q=null,j=0,ye=0){let Pe,be,Te,Fe,je,it,Ie,st,Nt,yt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(K!==null)Pe=K.max.x-K.min.x,be=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,je=K.min.y,it=K.isBox3?K.min.z:0;else{let ut=Math.pow(2,-j);Pe=Math.floor(yt.width*ut),be=Math.floor(yt.height*ut),R.isDataArrayTexture?Te=yt.depth:R.isData3DTexture?Te=Math.floor(yt.depth*ut):Te=1,Fe=0,je=0,it=0}q!==null?(Ie=q.x,st=q.y,Nt=q.z):(Ie=0,st=0,Nt=0);let bt=he.convert(B.format),Zt=he.convert(B.type),De;B.isData3DTexture?(Xe.setTexture3D(B,0),De=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xe.setTexture2DArray(B,0),De=G.TEXTURE_2D_ARRAY):(Xe.setTexture2D(B,0),De=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let cn=Ee.getParameter(G.UNPACK_ROW_LENGTH),dt=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),fs=Ee.getParameter(G.UNPACK_SKIP_PIXELS),$t=Ee.getParameter(G.UNPACK_SKIP_ROWS),uo=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,yt.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yt.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,je),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let ji=R.isDataArrayTexture||R.isData3DTexture,ps=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let ut=Be.get(R),Jt=Be.get(B),Kn=Be.get(ut.__renderTarget),St=Be.get(Jt.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let qt=0;qt<Te;qt++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Be.get(R).__webglTexture,j,it+qt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Be.get(B).__webglTexture,ye,Nt+qt)),G.blitFramebuffer(Fe,je,Fe+Pe,je+be,Ie,st,Ie+Pe,st+be,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Be.has(R)){let ut=Be.get(R),Jt=Be.get(B);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let Kn=0;Kn<Te;Kn++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ut.__webglTexture,j,it+Kn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ut.__webglTexture,j),ps?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.__webglTexture,ye,Nt+Kn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Jt.__webglTexture,ye),j!==0?G.blitFramebuffer(Fe,je,Fe+Pe,je+be,Ie,st,Ie+Pe,st+be,G.COLOR_BUFFER_BIT,G.NEAREST):ps?G.copyTexSubImage3D(De,ye,Ie,st,Nt+Kn,Fe,je,Pe,be):G.copyTexSubImage2D(De,ye,Ie,st,Fe,je,Pe,be);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ps?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(De,ye,Ie,st,Nt,Pe,be,Te,bt,Zt,yt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(De,ye,Ie,st,Nt,Pe,be,Te,bt,yt.data):G.texSubImage3D(De,ye,Ie,st,Nt,Pe,be,Te,bt,Zt,yt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ye,Ie,st,Pe,be,bt,Zt,yt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ye,Ie,st,yt.width,yt.height,bt,yt.data):G.texSubImage2D(G.TEXTURE_2D,ye,Ie,st,Pe,be,bt,Zt,yt);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,cn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,dt),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,fs),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,$t),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,uo),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(De),Ee.unbindTexture()},this.initRenderTarget=function(R){Be.get(R).__webglFramebuffer===void 0&&Xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xe.setTextureCube(R,0):R.isData3DTexture?Xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xe.setTexture2DArray(R,0):Xe.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){H=0,L=0,N=null,Ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}});function hu(r,e){if(e===kh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Gr||e===Xa){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Gr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var wp=Js(()=>{Yt()});function ol(r){let e=new Map,t=new Map,n=r.clone();return Ap(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Ap(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Ap(r.children[n],e.children[n],t)}var uu=Js(()=>{});var Lp={};gd(Lp,{GLTFLoader:()=>vi});function Ey(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Tt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function wy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Tn})),r.DefaultMaterial}function Gs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ay(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Ry(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cy(r){let e,t=r.extensions&&r.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pu(t.attributes):e=r.indices+":"+pu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+pu(r.targets[n]);return e}function pu(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Hu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Py(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Dy(r,e,t){let n=e.attributes,i=new Kt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let h=Hu(Kr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new C,c=new C;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let b=Hu(Kr[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new mn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Ip(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Ou[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Qe.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),xi(r,e),Dy(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ay(r,e.targets,t):r})}var vi,et,mu,gu,bu,xu,vu,yu,_u,Mu,Eu,Su,Tu,wu,Au,Ru,Cu,Pu,Iu,cl,Du,Dp,$a,Rp,Lu,Fu,Nu,Uu,ll,Sy,ku,qn,Kr,Cp,Pp,du,Ou,ss,Ty,fu,Iy,Bu,Qa=Js(()=>{Yt();wp();uu();vi=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new cl(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new cl(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Du(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);a=Bi.resolveURL(l,this.path)}else a=Bi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Pr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dp){try{a[et.KHR_BINARY_GLTF]=new Lu(e)}catch(u){i&&i(u);return}s=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Bu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new gu;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new Fu(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new Nu;break;case et.KHR_MESH_QUANTIZATION:a[u]=new Uu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mu=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],hn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hi(h),l.distance=u;break;case"spot":l=new Is(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},gu=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let i=[];e.color=new ae(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,at))}return Promise.all(i)}},bu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(s,s)}return Promise.all(i)}},vu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},yu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Mu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,at)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Eu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Su=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ae().setRGB(s[0],s[1],s[2],hn),Promise.all(i)}},Tu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ae().setRGB(s[0],s[1],s[2],hn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,at)),Promise.all(i)}},Au=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ru=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?_t:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Cu=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Pu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Iu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},cl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Du=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let b=new Ue,m=new C,p=new Ce,x=new C(1,1,1),_=new Li(g.geometry,g.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,S),c.SCALE&&x.fromBufferAttribute(c.SCALE,S),_.setMatrixAt(S,b.compose(m,p,x));let y=null;for(let S in c)if(S==="_COLOR_0"){let E=c[S];_.instanceColor=new En(E.array,E.itemSize,E.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let v=_.geometry;y=new rt,y.name=v.name;for(let M in v.attributes)y.setAttribute(M,v.attributes[M]);for(let M in v.morphAttributes)y.morphAttributes[M]=v.morphAttributes[M];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let M of v.groups)y.addGroup(M.start,M.count,M.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),_.geometry=y}let E=c[S];y.setAttribute(S,new En(E.array,E.itemSize,E.normalized))}mt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Dp="glTF",$a=12,Rp={JSON:1313821514,BIN:5130562},Lu=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$a,s=new DataView(e,$a),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Rp.JSON){let l=new Uint8Array(e,$a+a,o);this.content=n.decode(l)}else if(c===Rp.BIN){let l=$a+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Ou[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ou[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Kr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let b=f.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(f)},o,l,hn,d)})})}},Nu=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Uu=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},ll=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,b=g-l,m=-2*f+3*d,p=f-d,x=1-m,_=p-d+u;for(let y=0;y!==o;y++){let S=a[b+y+o],E=a[b+y+c]*h,v=a[g+y+o],M=a[g+y]*h;s[y]=x*S+_*E+m*v+p*M}return s}},Sy=new Ce,ku=class extends ll{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Sy.fromArray(s).normalize().toArray(s),s}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cp={9728:Dt,9729:Lt,9984:gc,9985:Hr,9986:Hs,9987:Wn},Pp={33071:pn,33648:br,10497:jt},du={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ty={CUBICSPLINE:void 0,LINEAR:Es,STEP:Ms},fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Iy=new Ue,Bu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ey,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new ii(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Gs(s,o,i),xi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Bi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=du[i.type],o=Kr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Ge(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=du[i.type],l=Kr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(x);_||(b=new l(o,p*f,i.count*f/h),_=new Ts(b,f/h),t.cache.add(x,_)),m=new es(_,c,d%f/h,g)}else o===null?b=new l(i.count*c):b=new l(o,d,i.count*c),m=new Ge(b,c,g);if(i.sparse!==void 0){let p=du.SCALAR,x=Kr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new x(a[1],_,i.sparse.count*p),E=new l(a[2],y,i.sparse.count*c);o!==null&&(m=new Ge(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,M=S.length;v<M;v++){let T=S[v];if(m.setX(T,E[v*c]),c>=2&&m.setY(T,E[v*c+1]),c>=3&&m.setZ(T,E[v*c+2]),c>=4&&m.setW(T,E[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Cp[d.magFilter]||Lt,h.minFilter=Cp[d.minFilter]||Wn,h.wrapS=Pp[d.wrapS]||jt,h.wrapT=Pp[d.wrapT]||jt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==Lt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Ht(m);p.needsUpdate=!0,f(p)}),t.load(Bi.resolveURL(d,s.path),b,void 0,g)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),xi(d,a),d.userData.mimeType=a.mimeType||Py(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ar,tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new wr,tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ht}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],hn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,at)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=xt);let h=s.alphaMode||fu.OPAQUE;if(h===fu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Pt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new _e(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Pt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Pt){let u=s.emissiveFactor;o.emissive=new ae().setRGB(u[0],u[1],u[2],hn)}return s.emissiveTexture!==void 0&&a!==Pt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,at)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),xi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Gs(i,u,s),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ip(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Cy(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Ip(new rt,l,t),l.mode===qn.TRIANGLE_STRIP?d=d.then(f=>hu(f,Xa)):l.mode===qn.TRIANGLE_FAN&&(d=d.then(f=>hu(f,Gr))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?wy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let b=h[f],m=a[f],p,x=l[f];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0){let _=s.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&y?new ti(b,x):new Re(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===qn.LINES)p=new Ta(b,x);else if(m.mode===qn.LINE_STRIP)p=new ws(b,x);else if(m.mode===qn.LINE_LOOP)p=new wa(b,x);else if(m.mode===qn.POINTS)p=new Aa(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ry(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),xi(p,s),m.extensions&&Gs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Gs(i,u[0],s),u[0];let d=new ot;s.extensions&&Gs(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new It(pe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ue;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sa(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],b=f.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let _=0,y=d.length;_<y;_++){let S=d[_],E=f[_],v=g[_],M=b[_],T=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=n._createAnimationTracks(S,E,v,M,T);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}let x=new Oi(s,void 0,p);return xi(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Iy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Tr:l.length>1?h=new ot:l.length===1?h=l[0]:h=new mt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),xi(h,s),s.extensions&&Gs(n,h,s),s.matrix!==void 0){let u=new Ue;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ot;n.name&&(s.name=i.createUniqueName(n.name)),xi(s,n),n.extensions&&Gs(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?s.add(ol(d)):s.add(d)}let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof tn||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ss[s.path]===ss.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ss[s.path]){case ss.weights:h=Ui;break;case ss.rotation:h=ni;break;case ss.translation:case ss.scale:h=ui;break;default:n.itemSize===1?h=Ui:h=ui;break}let u=i.interpolation!==void 0?Ty[i.interpolation]:Es,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let b=new h(c[f]+"."+ss[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ni?ku:ll;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Fp={};gd(Fp,{MeshoptDecoder:()=>rs});var rs,eo=Js(()=>{rs=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),_=0;_<p.length;++_){var y=p.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}for(var S=0,_=0;_<p.length;++_)x[S++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,S)}function c(p,x,_,y,S,E,v){var M=p.exports.sbrk,T=y+3&-4,w=M(T*S),P=M(E.length),F=new Uint8Array(p.exports.memory.buffer);F.set(E,P);var k=x(w,y,S,P,E.length);if(k==0&&v&&v(w,T,S),_.set(F.subarray(w,w+y*S)),M(w-M(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_),S=u.length;S<p;++S)u[S]=f(y);for(var S=p;S<u.length;++S)u[S].object.postMessage({});u.length=p,URL.revokeObjectURL(y)}function b(p,x,_,y,S){for(var E=u[0],v=1;v<u.length;++v)u[v].pending<E.pending&&(E=u[v]);return new Promise(function(M,T){var w=new Uint8Array(_),P=++d;E.pending+=p,E.requests[P]={resolve:M,reject:T},E.object.postMessage({id:P,count:p,size:x,source:w,mode:y,filter:S},[w.buffer])})}function m(p){var x=p.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);c(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:x.id,count:x.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,_,y,S){c(s,s.exports.meshopt_decodeVertexBuffer,p,x,_,y,s.exports[l[S]])},decodeIndexBuffer:function(p,x,_,y){c(s,s.exports.meshopt_decodeIndexBuffer,p,x,_,y)},decodeIndexSequence:function(p,x,_,y){c(s,s.exports.meshopt_decodeIndexSequence,p,x,_,y)},decodeGltfBuffer:function(p,x,_,y,S,E){c(s,s.exports[h[S]],p,x,_,y,s.exports[l[E]])},decodeGltfBufferAsync:function(p,x,_,y,S){return u.length>0?b(p,x,_,h[y],l[S]):a.then(function(){var E=new Uint8Array(p*x);return c(s,s.exports[h[y]],E,p,x,_,s.exports[l[S]]),E})}}})()});Yt();Yt();Qa();eo();var nt={uDay:{value:new ae(1,1,1)},uNight:{value:new ae(0,0,0)},uTv:{value:new ae(0,0,0)},uTvPos:{value:new C(5.4,1.5,.12)},uShade:{value:new ae(0,0,0)},uCar:{value:0},uEnvD:{value:null},uEnvN:{value:null},uEnvMix:{value:new _e(1,0)},uEnvTwo:{value:1},uTime:{value:0},uProbe:{value:null},uPA:{value:new Ke},uPN:{value:new C(1,1,1)},uPY:{value:new Ke(0,1,2,3)},uProbeOn:{value:0},uBoxA:{value:new C(0,0,-.1)},uBoxB:{value:new C(11.5,3.2,7.5)},uEnvC:{value:new C(5.7,1.4,3)},uBody:{value:Array.from({length:8},()=>new Ke(0,-9,0,0))},uMan:{value:new Ke(0,0,0,0)},uPress:{value:Array.from({length:4},()=>new Ke(0,-9,0,.2))},uPressD:{value:Array.from({length:4},()=>new C)},uStir:{value:new Ke(0,0,0,0)}},Op=`
uniform vec4 uBody[8]; uniform vec4 uMan;
float bodyShade(vec3 P, vec3 N) {
  vec3 m = P - uMan.xyz; if (dot(m, m) > uMan.w * uMan.w) return 1.0;
  float o = 1.0;
  for (int i = 0; i < 8; i++) { vec3 q = uBody[i].xyz - P; float d2 = max(dot(q, q), uBody[i].w * uBody[i].w); o *= 1.0 - clamp(dot(N, q) * inversesqrt(d2) + 0.15, 0.0, 1.0) * uBody[i].w * uBody[i].w / d2 * 0.80; }
  return o;
}`,Hp=`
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
}`,Ly=`
#include <common>
#include <shadowmap_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 _col, _ld, _ln; attribute vec2 uv1;
varying vec4 vCol; varying vec3 vLd, vLn, vN, vW; varying float vV; varying vec2 vUv0, vUv1;
#ifdef SHEEN
uniform vec4 uPress[4]; uniform vec3 uPressD[4];
#endif
#ifdef LEAF
uniform vec4 uStir; uniform float uTime, uWind;
#endif
void main() {
  vCol = _col; vLd = _ld.rgb; vLn = _ln.rgb; vV = _ld.a; vUv0 = uv; vUv1 = uv1;
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vN = normalize(mat3(modelMatrix) * objectNormal);
  #ifdef SHEEN
  // cushions give way under him and swell a little round the dent
  for (int i = 0; i < 4; i++) { vec3 q = worldPosition.xyz - uPress[i].xyz; float w = uPress[i].w, r2 = dot(q, q) / (w * w); if (r2 < 7.0) { vec3 D = uPressD[i]; float l = length(D) + 1e-5, f = exp(-r2 * 1.1) - 0.16 * exp(-(sqrt(r2) - 1.7) * (sqrt(r2) - 1.7) * 3.5); worldPosition.xyz += D * f * smoothstep(0.0, 0.6, dot(vN, -D / l)); } }
  #endif
  #ifdef LEAF
  { vec2 q = worldPosition.xz - uStir.xy; float near = exp(-dot(q, q) * 2.2) * smoothstep(0.25, 0.9, worldPosition.y), ph = worldPosition.x * 9.0 + worldPosition.y * 13.0 + worldPosition.z * 7.0; worldPosition.xz += uStir.zw * near * (1.0 + 0.35 * sin(ph)); worldPosition.y -= length(uStir.zw) * near * 0.35;
    float g = sin(uTime * 1.3 + worldPosition.x * 0.55 + worldPosition.z * 0.35) * 0.6 + sin(uTime * 3.1 + ph * 0.35) * 0.4; worldPosition.xyz += vec3(0.9, 0.35, 0.5) * g * uWind; }
  #endif
  vW = worldPosition.xyz;
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`,Fy=`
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
${Hp}
${Op}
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
  vec3 E = (Ed + En) * bodyShade(vW, N);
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
}`;function Bp(r){let e={};r.map&&(e.TEX=""),r.cat==="metal"&&(e.METAL=""),(r.cat==="sheen"||r.cat==="fabric")&&(e.SHEEN=""),r.cat==="leaf"&&(e.LEAF=""),r.cat==="shade"&&(e.SHADE=""),r.cat==="glow"&&(e.GLOW=""),r.cat==="window"&&(e.WINDOW=""),r.cat==="bottle"&&(e.BOTTLE=""),r.cat==="paint"&&(e.PAINT=""),r.cat==="carglass"&&(e.GLASS=""),r.cat==="lens"&&(e.LENS=""),r.cat==="carlight"&&(e.CARLIGHT="");let t=r.cat==="carglass"||r.cat==="lens",n=new gn({vertexShader:Ly,fragmentShader:Fy,defines:e,lights:!0,fog:!0,transparent:t,depthWrite:!t,side:r.cat==="leaf"||r.cat==="shade"||r.cat==="fabric"||r.cat==="sheen"?xt:Tn,uniforms:Vr.merge([Me.lights,Me.fog])}),i=nt,s=1;return Object.assign(n.uniforms,{uDayT:{value:r.day},uNightT:{value:r.night},uDayMax:{value:r.dayMax},uNightMax:{value:r.nightMax},uShadowK:{value:r.shadowK??.5},uDay:i.uDay,uNight:i.uNight,uTv:i.uTv,uTvPos:i.uTvPos,uShade:i.uShade,uCar:i.uCar,uEnvD:i.uEnvD,uEnvN:i.uEnvN,uEnvMix:i.uEnvMix,uEnvTwo:i.uEnvTwo,uBoxA:i.uBoxA,uBoxB:i.uBoxB,uEnvC:i.uEnvC,uBody:i.uBody,uMan:i.uMan,uPress:i.uPress,uPressD:i.uPressD,uStir:i.uStir,uTime:i.uTime,uWind:{value:r.wind??0},opacity:{value:1},map:{value:r.map??null}}),Object.defineProperty(n,"opacity",{get:()=>s,set:a=>{s=a,n.uniforms?.opacity&&(n.uniforms.opacity.value=a)}}),n.clone=(()=>Bp(r)),n}var Ny=`
uniform highp sampler3D uProbe; uniform vec4 uPA, uPY; uniform vec3 uPN; uniform float uProbeOn;
varying vec3 vPw;
vec3 probeLight(vec3 P, vec3 N) {
  float fx = clamp((P.x - uPA.x) * uPA.y, 0.0, uPN.x - 1.0), fz = clamp((P.z - uPA.z) * uPA.w, 0.0, uPN.z - 1.0);
  float y = clamp(P.y, uPY.x, uPY.w), fy = y < uPY.y ? (y - uPY.x) / (uPY.y - uPY.x) : y < uPY.z ? 1.0 + (y - uPY.y) / (uPY.z - uPY.y) : 2.0 + (y - uPY.z) / (uPY.w - uPY.z);
  vec3 u = (vec3(fx, fy, fz) + 0.5) / vec3(uPN.x, uPN.y * 4.0, uPN.z);
  vec3 a = texture(uProbe, u).rgb, bx = texture(uProbe, u + vec3(0.0, 0.25, 0.0)).rgb, by = texture(uProbe, u + vec3(0.0, 0.5, 0.0)).rgb, bz = texture(uProbe, u + vec3(0.0, 0.75, 0.0)).rgb;
  return max(vec3(0.0), a + bx * N.x + by * N.y + bz * N.z);
}
${Hp}`,Np=new WeakSet;function Gi(r){if(Np.has(r)||!r.isMeshStandardMaterial)return r;Np.add(r);let e=r.onBeforeCompile,t=r.customProgramCacheKey?.bind(r);return r.onBeforeCompile=(n,i)=>{e?.call(r,n,i);let s=nt;Object.assign(n.uniforms,{uProbe:s.uProbe,uPA:s.uPA,uPN:s.uPN,uPY:s.uPY,uProbeOn:s.uProbeOn,uEnvD:s.uEnvD,uEnvN:s.uEnvN,uEnvMix:s.uEnvMix,uEnvTwo:s.uEnvTwo,uBoxA:s.uBoxA,uBoxB:s.uBoxB,uEnvC:s.uEnvC,uTv:s.uTv,uTvPos:s.uTvPos,uBody:s.uBody,uMan:s.uMan}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPw;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 pwT = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
pwT = instanceMatrix * pwT;
#endif
vPw = (modelMatrix * pwT).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
#define LIT_ROOM
uniform vec3 uTv, uTvPos;
`+Ny+`
#ifdef BY_HIM
`+Op+`
#endif
`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
      if (uProbeOn > 0.5) {
        vec3 nW = inverseTransformDirection(geometryNormal, viewMatrix);
        #ifdef FORM
        irradiance = probeLight(vPw, normalize(nW) * 1.45) * 0.84 * PI; // (the probes hold only the broad sweep of the light: a face needs its turn from light to shade)
        #else
        irradiance = probeLight(vPw, nW) * PI;
        #endif
        vec3 tl = uTvPos - vPw; float t2 = dot(tl, tl); irradiance += uTv * PI * max(0.0, dot(nW, tl) * inversesqrt(t2)) / (1.2 + t2 * 0.40);
        #ifdef BY_HIM
        irradiance *= bodyShade(vPw, nW);
        #endif
        #if defined( RE_IndirectSpecular )
        vec3 rW = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
        #ifdef FORM
        radiance += min(roomReflect(vPw, rW, material.roughness) * clamp(dot(irradiance, vec3(0.25)), 0.05, 1.0) * 0.55, vec3(0.6));
        #else
        radiance += roomReflect(vPw, rW, material.roughness) * clamp(dot(irradiance, vec3(0.25)), 0.1, 1.0);
        #endif
        #ifdef USE_CLEARCOAT
        clearcoatRadiance += roomReflect(vPw, inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix), 0.05) * clamp(dot(irradiance, vec3(0.3)), 0.15, 1.0);
        #endif
        #endif
      }`)},r.customProgramCacheKey=()=>(t?t():"")+"|lit2"+(e?e.toString().length:0),r.needsUpdate=!0,r}function zp(r,e){Gi(r);let t=e.info.bedLM,n=e.lm.home;if(!t||!n)return;let i=r.onBeforeCompile;r.onBeforeCompile=(s,a)=>{i.call(r,s,a),Object.assign(s.uniforms,{uBedD:{value:n.day},uBedN:{value:n.night},uBedM:{value:new _e(e.info.dayMax,e.info.nightMax)},uBedU:{value:new C(t[0],t[1],t[2])},uBedV:{value:new C(t[3],t[4],t[5])},uDay:nt.uDay,uNight:nt.uNight}),s.fragmentShader=s.fragmentShader.replace("uniform vec3 uTv, uTvPos;","uniform vec3 uTv, uTvPos, uBedU, uBedV, uDay, uNight; uniform sampler2D uBedD, uBedN; uniform vec2 uBedM;").replace("irradiance = probeLight(vPw, nW) * PI;",`irradiance = probeLight(vPw, nW) * PI;
        vec3 bq = vec3(clamp(vPw.x, 0.88, 2.72), clamp(vPw.z, 0.12, 2.42), 1.0); vec2 buv = vec2(dot(uBedU, bq), dot(uBedV, bq));
        vec3 bd = texture2D(uBedD, buv).rgb, bn = texture2D(uBedN, buv).rgb;
        irradiance = mix(irradiance, min(bd * bd * uBedM.x * uDay + bn * bn * uBedM.y * uNight, vec3(1.22, 1.16, 1.08)) * PI * clamp(0.30 + 0.70 * dot(nW, vec3(0.10, 0.93, -0.36)), 0.0, 1.3), smoothstep(0.1, 0.75, nW.y));`)},r.customProgramCacheKey=()=>"quilt"}function to(r){r.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(Gi)})}var zu=null;function Uy(r){if(zu=r,nt.uProbeOn.value=r?1:0,!r)return;let e=r.x[2],t=r.y.length,n=r.z[2];nt.uPA.value.set(r.x[0],(e-1)/(r.x[1]-r.x[0]),r.z[0],(n-1)/(r.z[1]-r.z[0])),nt.uPN.value.set(e,t,n),nt.uPY.value.set(r.y[0],r.y[1],r.y[2],r.y[3]),nt.uProbe.value?.dispose();let i=new Mr(new Uint16Array(e*t*4*n*4),e,t*4,n);i.format=sn,i.type=wn,i.minFilter=i.magFilter=Lt,i.wrapS=i.wrapT=i.wrapR=pn,nt.uProbe.value=i,Gu()}function Gu(){let r=zu,e=nt.uProbe.value;if(!r||!e)return;let t=r.x[2],n=r.y.length,i=r.z[2],s=e.image.data,a=nt.uDay.value,o=nt.uNight.value,c=_a.toHalfFloat,l=new Float32Array(12);for(let h=0;h<i;h++)for(let u=0;u<n;u++)for(let d=0;d<t;d++){let f=((h*n+u)*t+d)*12,g=[a.r,a.g,a.b],b=[o.r,o.g,o.b];for(let p=0;p<4;p++)for(let x=0;x<3;x++)l[p*3+x]=r.day[f+p*3+x]*g[x]+r.night[f+p*3+x]*b[x];let m=1;for(let p=0;p<3;p++)m=Math.min(m,.92*l[p]/(Math.hypot(l[3+p],l[6+p],l[9+p])+1e-5));for(let p=0;p<4;p++){let x=((h*(n*4)+(p*n+u))*t+d)*4,_=p?m:1;s[x]=c(l[p*3]*_),s[x+1]=c(l[p*3+1]*_),s[x+2]=c(l[p*3+2]*_),s[x+3]=c(1)}}e.needsUpdate=!0}var as=(r,e,t,n=8)=>new Promise((i,s)=>new ii().load(r,a=>{a.colorSpace=e?at:fn,a.flipY=!1,t&&(a.wrapS=a.wrapT=jt),a.anisotropy=n,i(a)},void 0,()=>s(new Error("texture "+r)))),Up={wood:"wood",fabric:"fabric",sheen:"fabric",plaster:"plaster",concrete:"concrete",floor:"floor",atlas:"atlas",lawn:"lawn",marble:"marble",brick:"brick"},ky={},hl=null;async function Vu(r,e,t,n="",i=!0,s=.5){let a=new vi;a.setMeshoptDecoder(rs);let o=p=>ky[p]??=as(`${r}tex/${p}.webp${n}`,!0,p!=="atlas"),[c,l]=await Promise.all([a.loadAsync(`${r}${e}.glb${n}`),fetch(`${r}${e}.json${n}`).then(p=>p.json())]),h={};await Promise.all(t.map(async p=>{let[x,_]=await Promise.all([as(`${r}${p}_day.webp${n}`,!1,!1,2),i?as(`${r}${p}_night.webp${n}`,!1,!1,1):null]);!_&&!hl&&(hl=new ci(new Uint8Array([0,0,0,255]),1,1),hl.needsUpdate=!0),h[p]={day:x,night:_??hl}}));let u=new Set,d=[];c.scene.updateMatrixWorld(!0),c.scene.traverse(p=>{p.isMesh&&d.push(p)});let f=p=>p.userData.name||p.name;for(let p of d)u.add(f(p).split("|")[1]||f(p).split("|")[0]);let g={};await Promise.all([...u].map(async p=>{Up[p]&&(g[p]=await o(Up[p]))}));let b=new Map,m=new Map;for(let p of d){let x=f(p),[_,y]=x.split("|"),S=new Re(p.geometry);if(S.name=x,p.matrixWorld.decompose(S.position,S.quaternion,S.scale),_.startsWith("dyn:")){let v=m.get(_.slice(4))??new ot;v.name=_.slice(4),m.set(v.name,v),S.material=Oy(y,g[y]??null),S.castShadow=S.receiveShadow=!0,v.add(S);continue}let E=h[_]?_:(p.geometry.boundingBox??(p.geometry.computeBoundingBox(),p.geometry.boundingBox)).clone().applyMatrix4(p.matrixWorld).min.x>11.55&&h.garage&&_!=="wallM"?"garage":t[0];S.material=Bp({cat:y,map:g[y]??null,day:h[E].day,night:h[E].night,dayMax:l.dayMax,nightMax:l.nightMax,shadowK:s,wind:e==="garden"?.006:0}),y==="glass"&&(S.visible=!1),S.receiveShadow=!0,S.castShadow=!1,S.matrixAutoUpdate=!1,S.updateMatrix(),b.set(x,S)}return{name:e,info:l,meshes:b,dyn:m,tex:g,lm:h,own:Object.values(h).flatMap(p=>i?[p.day,p.night]:[p.day])}}async function Gp(r,e,t,n,i){let[s,a]=await Promise.all([Vu(r,e,[e],t,!1,i),as(`${r}${e}_env.webp${t}`,!1,!1,1)]);return a.wrapS=jt,s.env=[a,a],await Promise.all(n.map(async o=>{s.tex[o]=await as(`${r}tex/${o}.webp${t}`,!0,!1,2),s.own.push(s.tex[o])})),s.own.push(a),s}function no(r,e,t,n,i){let s=nt;r.env&&(s.uEnvD.value=r.env[0],s.uEnvN.value=r.env[1]),s.uEnvTwo.value=e?1:0,s.uBoxA.value.set(...t),s.uBoxB.value.set(...n),s.uEnvC.value.set(...i),Uy(r.info.probes)}function Vp(r,e,t,n){let i=zu;if(!i)return 1;let s=i.x[2],a=i.y.length,o=i.z[2],c=(f,g)=>Math.max(0,Math.min(g,f)),l=c((r-i.x[0])/(i.x[1]-i.x[0])*(s-1),s-1),h=c((t-i.z[0])/(i.z[1]-i.z[0])*(o-1),o-1),u=e<.6?0:e<1.3?1:e<2?2:3,d=0;for(let[f,g]of[[Math.floor(l),1-l%1],[Math.min(s-1,Math.floor(l)+1),l%1]])for(let[b,m]of[[Math.floor(h),1-h%1],[Math.min(o-1,Math.floor(h)+1),h%1]]){let p=((b*a+u)*s+f)*12,x=_=>i.day[p+_*3]*.35+i.day[p+_*3+1]*.5+i.day[p+_*3+2]*.15;d+=g*m*(x(1)*n.x+x(2)*n.y+x(3)*n.z)}return d}var kp=new Map;function Oy(r,e){let t=kp.get(r);if(t)return t;let n=new ht({color:"#ffffff",map:e,metalness:r==="metal"?1:0,roughness:1,side:r==="leaf"||r==="sheen"||r==="fabric"?xt:Tn});return n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 _col; varying vec4 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC = _col;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= vC.rgb * vC.rgb;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vC.a;")},n.customProgramCacheKey=()=>"dyn2"+r,n.defines={...n.defines,BY_HIM:""},Gi(n),kp.set(r,n),n}Yt();var Rn=11.5,Hy=7,By=.22,wt=Rn+By,Xn=wt+Hy,Cn=5.5;function Wu(r,e,t,n,i,s=0){return e.position.set(t,n,i),e.rotation.y=s*Math.PI/180,r.add(e),e}Yt();Yt();var io=new C;function jn(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let l=.5*a/(a+o),h=1-io.angleTo(r)/c;return Math.sign(io[t])===1?h*l:o/(a+o)+l+l*(1-h)}var ul=class r extends nn{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,h=new C(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,b=new C,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),f[x+0]=jn(b,l,"z","y",s,n),f[x+1]=1-jn(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),f[x+0]=1-jn(b,l,"z","y",s,n),f[x+1]=1-jn(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),f[x+0]=1-jn(b,l,"x","z",s,e),f[x+1]=jn(b,l,"z","x",s,n);break;case 3:b.set(0,-1,0),f[x+0]=1-jn(b,l,"x","z",s,e),f[x+1]=1-jn(b,l,"z","x",s,n);break;case 4:b.set(0,0,1),f[x+0]=1-jn(b,l,"x","y",s,e),f[x+1]=1-jn(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),f[x+0]=jn(b,l,"x","y",s,e),f[x+1]=1-jn(b,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Wp=new Map;function os(r,e={}){let t=`${r}|${JSON.stringify(e)}`,n=Wp.get(t);if(!n){let i=e.clearcoat?_t:ht;n=new i({color:new ae(r),roughness:e.rough??.78,metalness:e.metal??0}),e.clearcoat&&n instanceof _t&&(n.clearcoat=e.clearcoat,n.clearcoatRoughness=.06),e.emissive&&(n.emissive=new ae(e.emissive),n.emissiveIntensity=e.ei??1),e.opacity!==void 0&&e.opacity<1&&(n.transparent=!0,n.opacity=e.opacity,n.depthWrite=e.opacity>.6),e.side!==void 0&&(n.side=e.side),e.env!==void 0&&(n.envMapIntensity=e.env),Wp.set(t,n)}return n}function Xp(r,e={}){return r.position.set(e.x??0,e.y??0,e.z??0),r.rotation.set(e.rx??0,e.ry??0,e.rz??0),e.s!==void 0&&r.scale.setScalar(e.s),(e.sx!==void 0||e.sy!==void 0||e.sz!==void 0)&&r.scale.set(e.sx??1,e.sy??1,e.sz??1),e.id&&(r.userData.id=e.id),r.traverse(t=>{t.isMesh&&(t.castShadow=e.cast??!0,t.receiveShadow=e.recv??!0)}),r}var qp=new Map;function jp(r,e){let t=qp.get(r);return t||(t=e(),qp.set(r,t)),t}function so(r,e,t,n,i=.08,s={}){let a=Math.min(i,r/2-.001,e/2-.001,t/2-.001),o=jp(`rb${r}|${e}|${t}|${a}`,()=>{let c=new ul(r,e,t,3,Math.max(.001,a));return c.translate(0,e/2,0),c});return Xp(new Re(o,n),s)}function cs(r,e,t,n={}){let i=jp(`p${r}|${e}`,()=>new Sn(r,e));return Xp(new Re(i,t),{cast:!1,...n})}var Pn=class{constructor(e,t){this.w=e;this.h=t;this.canvas=document.createElement("canvas"),this.canvas.width=e,this.canvas.height=t;let n=this.canvas.getContext("2d");if(!n)throw new Error(`canvas ${e}x${t} unavailable (memory)`);this.ctx=n,this.tex=new zn(this.canvas),this.tex.colorSpace=at,this.tex.anisotropy=4}w;h;canvas;ctx;tex;update(){this.tex.needsUpdate=!0}};function Yr(r,e={}){let t=new ht({map:r.tex,roughness:e.rough??.6,transparent:!!e.transparent});return e.emissive&&(t.emissive=new ae("#ffffff"),t.emissiveMap=r.tex,t.emissiveIntensity=.9),t}var ls=(r,e=900)=>`${e} ${r}px Rubik_900Black, Rubik, system-ui, sans-serif`;var Jr=typeof navigator<"u"&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),dl=null;function Kp(){if(dl)return dl;let r=128,e=document.createElement("canvas");e.width=e.height=r;let t=e.getContext("2d"),n=t.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return n.addColorStop(0,"rgba(0,0,0,0.5)"),n.addColorStop(.55,"rgba(0,0,0,0.22)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,r,r),dl=new zn(e),dl}Yt();var Vs=84,fl=64,qu=.25,Ws=.05,zy=.042,qs=.04,pl=class{constructor(e,t,n){this.b=e;this.top=this.topT=t;let i=(Vs+1)*(fl+1);this.pos=new Float32Array(i*3),this.col=new Float32Array(i*3);let s=new Float32Array(i*2),a=[];for(let c=0;c<fl;c++)for(let l=0;l<Vs;l++){let h=c*(Vs+1)+l,u=h+Vs+1;a.push(h,u,h+1,h+1,u,u+1)}this.geo.setIndex(a),this.geo.setAttribute("position",new Ge(this.pos,3)),this.geo.setAttribute("color",new Ge(this.col,3)),this.geo.setAttribute("uv",new Ge(s,2));let o=new _t({vertexColors:!0,roughness:.95,side:xt,map:n.tex.duvet,normalMap:n.tex.crumple,normalScale:new _e(.48,.48),sheen:.3,sheenRoughness:.8,sheenColor:new ae("#fff4e2")});zp(o,n),this.mesh=new Re(this.geo,o),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.fnx=Math.ceil((e.x1-e.x0)/qs)+1,this.fnz=Math.ceil((e.z1-e.z0)/qs)+1,this.rebuild()}b;mesh;geo=new rt;pos;col;top;topT;roll=.03;rollT=.03;field=null;fnx;fnz;dirty=!0;quiltColor=new ae("#dfd8cb");sheetColor=new ae("#ebe5da");setTop(e,t=.03){this.topT=e,this.rollT=t}drape(e){if(!e){this.field=null,this.dirty=!0;return}let{x0:t,z0:n,top:i}=this.b,s=this.fnx,a=this.fnz,o=new Float32Array(s*a).fill(-1);for(let d=0;d<e.length;d+=3){let f=Math.round((e[d]-t)/qs),g=Math.round((e[d+2]-n)/qs);if(f<0||g<0||f>=s||g>=a)continue;let b=g*s+f;e[d+1]>o[b]&&(o[b]=e[d+1])}let c=6,l=1.2*qs,h=new Float32Array(s*a).fill(i);for(let d=0;d<a;d++)for(let f=0;f<s;f++){let g=i;for(let b=-c;b<=c;b++){let m=d+b;if(!(m<0||m>=a))for(let p=-c;p<=c;p++){let x=f+p;if(x<0||x>=s)continue;let _=o[m*s+x];if(_<0)continue;let y=_-Math.sqrt(p*p+b*b)*l;y>g&&(g=y)}}h[d*s+f]=g}let u=new Float32Array(s*a);for(let d=0;d<a;d++)for(let f=0;f<s;f++){let g=0,b=0;for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++){let x=d+m,_=f+p;x<0||x>=a||_<0||_>=s||(g+=h[x*s+_],b++)}u[d*s+f]=g/b}this.field=u,this.dirty=!0}heightAt(e,t){return this.height(e,t)}height(e,t){let{x0:n,z0:i,top:s}=this.b,a=s+zy;if(this.field){let o=pe.clamp((e-n)/qs,0,this.fnx-1.001),c=pe.clamp((t-i)/qs,0,this.fnz-1.001),l=Math.floor(o),h=Math.floor(c),u=o-l,d=c-h,f=this.fnx,g=this.field,b=g[h*f+l],m=g[h*f+l+1],p=g[(h+1)*f+l],x=g[(h+1)*f+l+1],_=(b*(1-u)+m*u)*(1-d)+(p*(1-u)+x*u)*d;a=Math.max(a,_+.028)}return a}update(e){let t=1-Math.exp(-e*5),n=Math.abs(this.topT-this.top)>.002||Math.abs(this.rollT-this.roll)>.001;return n&&(this.top+=(this.topT-this.top)*t,this.roll+=(this.rollT-this.roll)*t,this.dirty=!0),this.dirty&&this.rebuild(),n}rebuild(){this.dirty=!1;let{x0:e,x1:t,z1:n}=this.b,i=t-e,s=n-this.top+qu,a=i+2*qu,o=h=>{if(h<=0)return[0,0];let u=Ws*Math.PI/2;if(h<u){let d=h/Ws;return[Ws*Math.sin(d),Ws*(1-Math.cos(d))]}return[Ws,Ws+(h-u)]},c=this.geo.attributes.uv,l=.17;for(let h=0;h<=fl;h++){let u=h/fl,d=s*(u*u*.35+u*.65),f=this.top+d;for(let g=0;g<=Vs;g++){let b=-qu+g/Vs*a,m=e+b,p=f,x=0;if(b<0){let[F,k]=o(-b);m=e-F,x=k}else if(b>i){let[F,k]=o(b-i);m=t+F,x=k}if(f>n){let[F,k]=o(f-n);p=n+F,x=Math.max(x,k)}let _=this.height(pe.clamp(m,e,t),Math.min(p,n))-x,y=d/l;y<1&&(_+=this.roll*Math.sin(Math.PI*Math.min(1,y*1.15))-(h===0?.012:0));let S=Math.sin(b*5.1+1.3*Math.sin(d*2.3))*Math.sin(d*4.3+.8*Math.sin(b*3.1)),E=Math.sin((b*.8+d)*9.7+2*Math.sin(b*2.2+1)),v=Math.sin((b-d*.6)*14.3+1.7*Math.sin(d*3.7)),M=y<1?y*y:1,T=Math.min(1,Math.max(0,x-Ws*.6)/.16);if(_+=(.0085*S+.0034*Math.max(0,E)*E+.0022*v)*M*(1-.6*T),T>0){let F=T*(.013*Math.sin(d*17+1.5*Math.sin(d*5))+.006*Math.sin(d*41));b<0?m-=F+.004:b>i&&(m+=F+.004),f>n&&(p+=T*(.014*Math.sin(b*15+1.2*Math.sin(b*6))+.006*Math.sin(b*37))+.004),_-=.01*T*Math.sin((b+d)*7)}let w=h*(Vs+1)+g;this.pos[w*3]=m,this.pos[w*3+1]=_,this.pos[w*3+2]=p;let P=y<1?this.sheetColor:this.quiltColor;this.col[w*3]=P.r,this.col[w*3+1]=P.g,this.col[w*3+2]=P.b,c.setXY(w,b*1.15,d*1.15)}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,c.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}dispose(){this.geo.dispose(),this.mesh.material.dispose()}};function ml(r=.66,e=.42,t=.105,n=.016,i=.026,s=34,a=24){let o=[],c=[],l=[],h=[],u=g=>Math.sqrt(Math.max(0,1-g*g*g*g)),d=-i;for(let g of[!0,!1]){let b=o.length/3;for(let m=0;m<=a;m++)for(let p=0;p<=s;p++){let x=-Math.cos(Math.PI*p/s),_=-Math.cos(Math.PI*m/a),y=u(x)*u(_),S=g?d+n/2+(t-n/2)*y:d+n/2-n/2*Math.min(1,y*4),E=1-.075*(1-x*x),v=1-.055*(1-_*_),M=g?.006*y*Math.sin(x*5.2+1.1)*Math.sin(_*3.7+.4)+.0035*y*(1-y)*4*Math.sin(Math.atan2(_,x)*11):0;o.push(x*r/2*v,S+M,_*e/2*E),h.push(x*r*.9,_*e*.9),l.push(g?1:0)}for(let m=0;m<a;m++)for(let p=0;p<s;p++){let x=b+m*(s+1)+p,_=x+1,y=x+s+1,S=y+1;g?c.push(x,y,_,_,y,S):c.push(x,_,y,_,S,y)}}let f=new rt;return f.setAttribute("position",new ct(o,3)),f.setAttribute("uv",new ct(h,2)),f.setIndex(c),f.computeVertexNormals(),f.userData.rest=Float32Array.from(o),f.userData.dentK=Float32Array.from(l),f.userData.fine=!0,f}function Zr(r,e,t=.03,n=.13){let i=r.geometry,s=i.userData.rest;if(!s)return;let a=i.userData.dentK,o=i.attributes.position,c=o.array;if(!e)c.set(s);else{let l=r.worldToLocal(e.clone());for(let h=0;h<o.count;h++){let u=s[h*3],d=s[h*3+1],f=s[h*3+2],g=Math.hypot(u-l.x,f-l.z)/n,b=g<1?(1-g*g)*(1-g*g):0,m=a?a[h]:pe.clamp((d+.04)/.12,0,1);c[h*3]=u,c[h*3+1]=d-t*b*m,c[h*3+2]=f}}o.needsUpdate=!0,i.computeVertexNormals()}function Yp(r,e,t,n=!1){let i=r.geometry,s=i.attributes.position,a=n?i.userData.rest:s.array,o=new Ls(new C(e,5,t),new C(0,-1,0)),c=new Re(new rt,r.material);c.geometry.setAttribute("position",new Ge(Float32Array.from(a),3)),c.geometry.setIndex(i.index),c.matrixWorld.copy(r.matrixWorld);let l=o.intersectObject(c,!1)[0];return c.geometry.dispose(),l?l.point.y:null}var Xs=[2.35,3.3],ro=null;function Gy(){if(ro)return ro;let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d");if(e){let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,222,170,0.95)"),t.addColorStop(.18,"rgba(255,205,140,0.45)"),t.addColorStop(.5,"rgba(255,180,110,0.12)"),t.addColorStop(1,"rgba(255,170,100,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}return ro=new zn(r),ro.colorSpace=at,ro}function Vy(){let r=new ot,e=os("#26262b",{rough:.42,metal:.35}),t=[[.001,.004],[.105,.004],[.114,.008],[.128,.044],[.131,.046],[.134,.044],[.12,.004],[.108,0],[.001,0]].map(([a,o])=>new _e(a,o));r.add(new Re(new Rs(t,44),os("#26262b",{rough:.42,metal:.35,side:xt})));let n=new ot;n.add(so(.018,.009,.07,e,.004,{y:-.006,z:.03})),n.add(so(.027,.02,.14,os("#6d4630",{rough:.5}),.009,{y:-.011,z:.13})),n.position.set(0,.044,.125),n.rotation.set(.18,.5,0),n.rotation.order="YXZ",r.add(n);let i=new mt;i.position.set(0,0,.17),n.add(i);let s=new Re(new Rs([[.001,0],[.07,0],[.08,.008],[.079,.018],[.066,.026],[.001,.029]].map(([a,o])=>new _e(a,o)),26),new ht({color:"#7a3f22",roughness:.7}));return s.position.y=.008,s.visible=!1,r.add(s),{pan:r,food:s,handle:i}}function Jp(r){let e=new ot,t={},n=[],i=[],s=[],a={x:wt+3.65,z:3},o=new ot;o.position.set(a.x,0,a.z),e.add(o);let c={};for(let[ce,V]of r.meshes){V.layers.set(1),V.userData.baked=!0;let ne=ce.split("|")[0];if(ne==="wallL"&&(V.userData.wallX=-.11),ne==="wallM"&&(V.userData.wallX=Rn+.11),ne==="wallR"&&(V.userData.wallX=Xn+.11),ne.startsWith("hide_")&&(c[ne.slice(5)]??=[]).push(V),ne==="car"){V.userData.m0??=V.matrix.clone(),V.matrix.copy(V.userData.m0).premultiply(new Ue().makeTranslation(-a.x,0,-a.z)),o.add(V);continue}e.add(V)}let l=new Pt,h=(ce,V,ne)=>{let we=new Re(new nn(ne[0]-V[0],ne[1]-V[1],ne[2]-V[2]),l);we.position.set((V[0]+ne[0])/2,(V[1]+ne[1])/2,(V[2]+ne[2])/2),we.visible=!1,ce&&(we.userData.id=ce),e.add(we)};h(null,[-.3,-.2,-.3],[Xn+.3,0,Cn+.1]);for(let[ce,[V,ne]]of Object.entries(r.info.ids))ce!=="nightstand"&&h(ce,V,ne);let u={day:r.tex.view_day,dusk:r.tex.view_dusk,night:r.tex.view_night},d=new Pt({map:u.day,toneMapped:!1});for(let[ce,V,ne,we]of[[.98,2.62,1.36,2.46],[8.74,9.98,1.14,2.36],[3.66,4.44,.04,2.38],[wt+3.6,wt+5.3,1.6,2.38]]){let ie=V-ce+.5,qe=we-ne+.45,tt=(ce+V)/2,Rt=(ne+we)/2-.1,vt=new Sn(ie,qe),on=vt.attributes.uv;for(let Vt=0;Vt<on.count;Vt++)on.setXY(Vt,(tt+(on.getX(Vt)-.5)*ie)/19,1-(Rt+(on.getY(Vt)-.5)*qe+.4)/3.3);let Ct=new Re(vt,d);Ct.position.set(tt,Rt,-.42),Ct.layers.set(1),e.add(Ct)}let f=(ce,V,ne,we,ie=1)=>{let qe=new Hi("#ffd49a",0,.01);qe.visible=!1,qe.position.set(ce,V,ne),e.add(qe),i.push(qe);let tt=new ei(new Di({map:Gy(),color:"#ffd9a6",transparent:!0,opacity:0,depthWrite:!1,blending:Ns,toneMapped:!1}));tt.position.set(ce,V,ne+.02),tt.scale.setScalar(we),tt.visible=!1,tt.raycast=()=>{},e.add(tt),s.push({light:qe,halo:tt,max:2.2,k:ie})};f(.4,.79,.23,.95),f(3.2,.79,.23,.95),f(6.66,1.5,.42,1.5),f(9.81,.98,3.74,.6),f(7.46,1.2,.27,.45,.8);let g=1.8,b=1.74,m=.52,p=r.tex.crumple,x=[];for(let ce of[-1,1]){let V=new Re(ml(),new _t({color:ce<0?"#e9e4da":"#e3dccf",roughness:.95,normalMap:p,normalScale:new _e(.55,.55),sheen:.35,sheenRoughness:.8,sheenColor:new ae("#fff4e2")}));V.position.set(g+ce*.43,m+.026,.42),V.castShadow=V.receiveShadow=!0,e.add(V),x.push(V)}let _={x0:g-b/2,x1:g+b/2,z0:.13,z1:2.33,top:m,pillows:x};h("bed",[_.x0,.1,0],[_.x1,.62,_.z1]),n.push({x0:.88,x1:2.72,z0:0,z1:2.4}),t.sleep={x:g+.43,y:m,z:.45,face:0,pose:"sleep"};for(let ce of[.33,3.27])n.push({x0:ce-.3,x1:ce+.3,z0:0,z1:.55});n.push({x0:0,x1:.66,z0:3.55,z1:4.95}),t.wardrobe={x:1.05,z:4.25,face:-90},n.push({x0:4.52,x1:6.28,z0:0,z1:.55});let y=new Pn(512,288),S=(ce,V,ne)=>{let we=Yr(ce,{emissive:!0,rough:.12});we.color.set("#111114"),we.emissiveIntensity=1.15,Gi(we);let ie=cs(V,ne,we,{cast:!1});return ie.receiveShadow=!1,ie},E=S(y,1.46,.82);E.position.set(5.4,1.51,.0608),E.userData.id="tv",e.add(E),n.push({x0:4.36,x1:6.44,z0:3.78,z1:4.8}),t.couch={x:5.4,y:.493,z:4.25,face:180,pose:"sit"},n.push({x0:4.75,x1:6.05,z0:1.98,z1:2.66}),n.push({x0:3.72,x1:4.2,z0:4.42,z1:4.95}),n.push({x0:6.48,x1:6.84,z0:.24,z1:.6}),n.push({x0:7.18,x1:8.62,z0:0,z1:.75});let v=new Pn(512,300),M=S(v,.735,.43);M.position.set(7.9,.775+.238+.2275,.2135),M.userData.id="desk",e.add(M),t.keys={x:7.9,y:.795,z:.6,face:180},t.mouse={x:8.32,y:.8,z:.6,face:180};let T=ce=>{let V=r.dyn.get(ce);if(!V)throw new Error("home.glb: no "+ce);return V.clone(!0)},w=Wu(e,T("chair"),7.9,0,.98,180);w.userData.id="desk",t.desk={x:7.9,y:.49,z:.98,face:180,pose:"type",seat:w,pull:.42},n.push({x0:8.7,x1:11.4,z0:0,z1:.68}),t.kitchen={x:10.21,z:1,face:180,pose:"cook"};let{pan:P,food:F,handle:k}=Vy(),I=new ot;I.position.set(10.39,0,.32),P.position.set(-.18,.915,.12);let z=new Re(new As(.075,36),new ht({color:"#170c0b",emissive:"#ff3b1a",emissiveIntensity:0,roughness:.5}));z.rotation.x=-Math.PI/2,z.position.set(-.18,.9118,.12),I.add(P,z),I.userData.id="stove",e.add(I);let H={pan:P,food:F,burner:z,handle:k};n.push({x0:10.78,x1:11.5,z0:1.2,z1:1.9}),t.fridge={x:10.2,z:1.55,face:90};let L=Wu(e,T("stool"),9.6,0,4.62,0);L.userData.id="eat",n.push({x0:9.1,x1:10.1,z0:3.4,z1:4.4}),h("eat",[9.15,0,3.45],[10.05,.8,4.35]),t.eat={x:9.6,y:.49,z:4.62,face:180,pose:"sit",seat:L,pull:.36};let N=new Re(new Rs([[.001,.006],[.07,.006],[.118,.017],[.121,.0155],[.075,.001],[.001,0]].map(([ce,V])=>new _e(ce,V)),56),os("#f6f1e7",{rough:.25,side:xt}));N.position.set(9.6,.7645,4.02),N.castShadow=!1,e.add(N),t.plate={x:9.6,y:.78,z:4.02,face:0},n.push({x0:10.84,x1:11.5,z0:4.5,z1:5.5});let U=T("door");U.position.set(Rn-.05,0,Xs[0]+.02),U.userData.id="door",e.add(U),n.push({x0:Rn-.98,x1:Rn-.1,z0:Xs[0],z1:Xs[0]+.05}),t.doorA={x:Rn-.55,z:(Xs[0]+Xs[1])/2,face:90},t.doorG={x:wt+.55,z:(Xs[0]+Xs[1])/2,face:-90},n.push({x0:wt+1.4,x1:wt+5.9,z0:2,z1:4}),t.car={x:wt+3.4,y:.35,z:2.7,face:90,pose:"drive"},t.carDoor={x:wt+3.75,z:1.5,face:0};let J=r.dyn.get("slat").children.map(ce=>{let V=ce,ne=new Li(V.geometry,V.material,11);return ne.userData.base=V.matrix.clone(),V.updateMatrix(),ne.userData.base.copy(V.matrix),ne.receiveShadow=!0,ne.castShadow=!1,ne.frustumCulled=!1,e.add(ne),ne}),re=ce=>{let V=new Ue;for(let ne of J){for(let we=0;we<11;we++){let ie=.02+we*.205+ce*1.05;V.makeTranslation(Xn-.02,ie<2.1?Math.min(ie,2.08):-50,2.8).multiply(ne.userData.base),ne.setMatrixAt(we,V)}ne.instanceMatrix.needsUpdate=!0}};re(0),t.smoke={x:Xn-.8,z:2.8,face:90},n.push({x0:wt+.7,x1:wt+2.7,z0:0,z1:.8},{x0:Xn-1.75,x1:Xn,z0:0,z1:.6},{x0:wt+3,x1:wt+3.8,z0:.15,z1:.95},{x0:wt,x1:wt+.62,z0:3.3,z1:5.3},{x0:wt,x1:wt+.5,z0:1.3,z1:1.8});let Ae={},Y=(ce,V,ne,we,ie,qe=0)=>(V.userData.id=ce,V.visible=!1,V.position.set(ne,we,ie),V.rotation.y=qe,Ae[ce]=V,e.add(V),V);Y("plant",T("u_plant"),4.05,0,.46),Y("piggy",T("u_piggy"),7.36,.775,.44,-.6);{let ce=T("u_monitor"),V=new Pn(256,160);V.ctx.fillStyle="#101a2e",V.ctx.fillRect(0,0,256,160),V.ctx.strokeStyle="#ffc933",V.ctx.lineWidth=4,V.ctx.beginPath();for(let we=0;we<256;we+=12)V.ctx.lineTo(we,120-we*.3+Math.sin(we/18)*12);V.ctx.stroke(),V.update();let ne=S(V,.58,.36);ne.position.set(0,.41,.0105),ce.add(ne),Y("monitor",ce,8.43,.775,.2,-.42)}{let ce=new Pn(512,380),V=ce.ctx;V.fillStyle="#fffaf0",V.fillRect(0,0,512,380),V.strokeStyle="#c9a24a",V.lineWidth=10,V.strokeRect(22,22,468,336),V.lineWidth=2,V.strokeRect(36,36,440,308),V.fillStyle="#2b1b6e",V.font=ls(54),V.textAlign="center",V.fillText("DIPLOMA",256,140),V.font=ls(27,600),V.fillText("Practical Engineer \xB7 Electronics",256,200),V.fillStyle="#b5342b",V.beginPath(),V.arc(256,288,32,0,7),V.fill(),ce.update();let ne=new ot;ne.add(so(.56,.44,.03,os("#5e3d28",{rough:.45}),.006)),ne.add(cs(.51,.385,Yr(ce,{rough:.7}),{y:.22,z:.0165})),Y("diploma",ne,3.2,1.42,.02)}Y("sofa",T("u_sofa"),3.4,0,3,Math.PI/2),Y("tv",T("u_tv"),4.88,.62,.3);{let ce=T("u_aquarium"),V=new Re(new nn(.64,.38,.34),new _t({color:"#8fdcff",transparent:!0,opacity:.32,roughness:.04,emissive:"#2aa7d8",emissiveIntensity:.18}));V.position.y=.52+.19,ce.add(V);for(let ne=0;ne<4;ne++){let we=new Re(new li(.026,14,10),os(["#ff922b","#ffd43b","#f06595","#4dabf7"][ne],{rough:.3,emissive:"#331100",ei:.2}));we.scale.set(1.7,1,.55),we.position.set(-.2+ne*.13,.66+ne%2*.12,0),we.name="fish",ce.add(we)}Y("aquarium",ce,.24,0,2.98,Math.PI/2)}let ue=new Pn(512,288);{let ce=new ot;ce.add(so(1.25,.72,.035,os("#19181d",{rough:.35}),.008));let V=S(ue,1.215,.685);V.position.set(0,.36,.0185),ce.add(V),Y("wallscreen",ce,7.9,1.5,.03)}Y("trophy",T("u_trophy"),4.72,.62,.3);{let ce=new Pn(1024,256),V=ce.ctx;V.font=ls(150),V.textAlign="center",V.textBaseline="middle",V.shadowColor="#19d3a2",V.shadowBlur=36,V.fillStyle="#c8fff0",V.fillText("CLOCK IN",512,128),ce.update();let ne=new ot;ne.add(cs(1.2,.3,new Pt({map:ce.tex,transparent:!0,toneMapped:!1,depthWrite:!1}),{y:0,cast:!1})),Y("neon",ne,5.4,2.2,.03)}let xe=ce=>{for(let[V,ne]of Object.entries(Ae))ne.visible=ce.has(V);for(let[V,ne]of Object.entries(c))for(let we of ne)we.visible=!ce.has(V)},Le=()=>{let ce=[];for(let V of Object.values(Ae)){if(!V.visible)continue;let ne=new Kt().setFromObject(V);ne.isEmpty()||ne.min.y>.3||ne.max.y<.15||ce.push({x0:ne.min.x+.05,x1:ne.max.x-.05,z0:ne.min.z+.05,z1:ne.max.z-.05})}return ce},le="",ke=ce=>{ce!==le&&(le=ce,d.map=u[ce],d.needsUpdate=!0)};return nt.uTvPos.value.set(5.4,1.5,.12),e.traverse(ce=>{let V=ce;if(!(!V.isMesh||V.userData.baked))for(let ne of Array.isArray(V.material)?V.material:[V.material])ne!==d&&ne!==l&&Gi(ne)}),{root:e,spots:t,tv:y,monitor:v,lamps:i,car:o,paintCar:()=>{},setTime:ke,blocks:n,setUnlocked:xe,wallscreen:ue,bed:_,glows:s,door:U,setRoll:re,stove:H,unlockBlocks:Le}}Yt();uu();Yt();Qa();eo();Yt();var Wy=176,gl=new Ue,Zp=new Ce,ao=new C,qy=new C,oo=class{constructor(e,t){this.mesh=e;let n=e.geometry,i=n.attributes.position,s=n.attributes.normal,a=n.attributes.skinIndex,o=n.attributes.skinWeight,c=n.attributes.aE,l=i.count,h=i.array,u=this.n=Math.min(Wy,l),d=new Float32Array(l).fill(1e9),f=new Int32Array(u),g=0;for(let v=1;v<l;v++)h[v*3+1]<h[g*3+1]&&(g=v);for(let v=0;v<u;v++){f[v]=g;let M=0,T=0,w=h[g*3],P=h[g*3+1],F=h[g*3+2];for(let k=0;k<l;k++){let I=h[k*3]-w,z=h[k*3+1]-P,H=h[k*3+2]-F,L=I*I+z*z+H*H;L<d[k]&&(d[k]=L),d[k]>M&&(M=d[k],T=k)}g=T}this.idx=f,this.P=new Float32Array(u*3),this.N=new Float32Array(u*3),this.J=new Uint16Array(u*4),this.W=new Float32Array(u*4),this.room=new Float32Array(u),this.back=new Float32Array(u);let b=t.count,m=new Float32Array(b*3);for(let v=0;v<b;v++)m[v*3]=t.getX(v),m[v*3+1]=t.getY(v),m[v*3+2]=t.getZ(v);for(let v=0;v<u;v++){let M=f[v];ao.fromBufferAttribute(i,M).toArray(this.P,v*3),qy.fromBufferAttribute(s,M).toArray(this.N,v*3);for(let I=0;I<4;I++)this.J[v*4+I]=a.getComponent(M,I),this.W[v*4+I]=o.getComponent(M,I);let T=1e9;for(let I=0;I<b;I++){let z=m[I*3]-ao.x,H=m[I*3+1]-ao.y,L=m[I*3+2]-ao.z,N=z*z+H*H+L*L;N<T&&(T=N)}T=Math.sqrt(T);let w=c.getX(M)/255*.05,P=c.getY(M)/255*.05,F=c.getZ(M)%16,k=F<.5&&P<.045&&w>.045?1-P/.045:0;this.room[v]=pe.clamp((T-.009)*.75+(w<.045?.01*(1-w/.045):0),0,.034)*(1-k),this.back[v]=pe.clamp(T-.007,0,.02)}let p=(v,M)=>{let T=0;for(let w=0;w<4;w++)for(let P=0;P<4;P++)this.J[v*4+w]===this.J[M*4+P]&&(T+=Math.min(this.W[v*4+w],this.W[M*4+P]));return T},x=[],_=[],y=new Set;for(let v=0;v<u;v++){let M=[];for(let T=0;T<u;T++)if(T!==v){let w=Math.hypot(this.P[v*3]-this.P[T*3],this.P[v*3+1]-this.P[T*3+1],this.P[v*3+2]-this.P[T*3+2]);w<.17&&p(v,T)>.35&&M.push([w,T])}M.sort((T,w)=>T[0]-w[0]);for(let[T,w]of M.slice(0,7)){let P=Math.min(v,w)*1e3+Math.max(v,w);y.has(P)||(y.add(P),x.push(v,w),_.push(T))}}this.edge=Int32Array.from(x),this.el=Float32Array.from(_);let S=new Uint16Array(l*4),E=new Float32Array(l*4);for(let v=0;v<l;v++){let M=[0,0,0],T=[1e9,1e9,1e9],w=h[v*3],P=h[v*3+1],F=h[v*3+2];for(let H=0;H<u;H++){let L=(this.P[H*3]-w)**2+(this.P[H*3+1]-P)**2+(this.P[H*3+2]-F)**2;if(L>T[2])continue;let N=0;for(let U=0;U<4;U++)for(let W=0;W<4;W++)a.getComponent(v,U)===this.J[H*4+W]&&(N+=Math.min(o.getComponent(v,U),this.W[H*4+W]));L*=1+6*(1-N)*(1-N),L<T[0]?(T[2]=T[1],M[2]=M[1],T[1]=T[0],M[1]=M[0],T[0]=L,M[0]=H):L<T[1]?(T[2]=T[1],M[2]=M[1],T[1]=L,M[1]=H):L<T[2]&&(T[2]=L,M[2]=H)}let k=Math.sqrt(T[2])*1.35+.01,I=T.map(H=>Math.max(0,1-Math.sqrt(H)/k)**2+1e-4),z=I[0]+I[1]+I[2];for(let H=0;H<3;H++)S[v*4+H]=M[H],E[v*4+H]=I[H]/z}n.setAttribute("aNet",new Ge(S,4)),n.setAttribute("aNetW",new Ge(E,4)),this.data=new Float32Array(u*2*4),this.tex=new ci(this.data,u,2,sn,dn),this.tex.needsUpdate=!0,this.uniforms={uNet:{value:this.tex},uNetN:{value:u}},this.down=new Float32Array(u*3),this.x=new Float32Array(u*3),this.v=new Float32Array(u*3),this.t=new Float32Array(u*3),this.t0=new Float32Array(u*3),this.nr=new Float32Array(u*3),this.g=new Float32Array(u*3)}mesh;uniforms;data;tex;idx;n;P;N;J;W;room;back;edge;el;down;x;v;t;t0;nr;g;fresh=!0;learn(){this.place();let e=this.mesh.skeleton.bones,t=this.mesh.skeleton.boneInverses;for(let n=0;n<this.n;n++){let i=this.J[n*4];gl.multiplyMatrices(e[i].matrixWorld,t[i]),Zp.setFromRotationMatrix(gl).invert(),ao.set(0,-1,0).applyQuaternion(Zp).toArray(this.down,n*3)}}place(){let e=this.mesh.skeleton,t=e.boneMatrices,n=this.n,{P:i,N:s,J:a,W:o,t:c,nr:l,g:h,down:u}=this;e.update();for(let d=0;d<n;d++){let f=0,g=0,b=0,m=0,p=0,x=0,_=i[d*3],y=i[d*3+1],S=i[d*3+2],E=s[d*3],v=s[d*3+1],M=s[d*3+2];for(let I=0;I<4;I++){let z=o[d*4+I];if(z===0)continue;let H=a[d*4+I]*16;f+=z*(t[H]*_+t[H+4]*y+t[H+8]*S+t[H+12]),g+=z*(t[H+1]*_+t[H+5]*y+t[H+9]*S+t[H+13]),b+=z*(t[H+2]*_+t[H+6]*y+t[H+10]*S+t[H+14]),m+=z*(t[H]*E+t[H+4]*v+t[H+8]*M),p+=z*(t[H+1]*E+t[H+5]*v+t[H+9]*M),x+=z*(t[H+2]*E+t[H+6]*v+t[H+10]*M)}c[d*3]=f,c[d*3+1]=g,c[d*3+2]=b;let T=1/Math.max(1e-6,Math.hypot(m,p,x));l[d*3]=m*T,l[d*3+1]=p*T,l[d*3+2]=x*T;let w=a[d*4]*16,P=u[d*3],F=u[d*3+1],k=u[d*3+2];h[d*3]=-(t[w]*P+t[w+4]*F+t[w+8]*k),h[d*3+1]=-1-(t[w+1]*P+t[w+5]*F+t[w+9]*k),h[d*3+2]=-(t[w+2]*P+t[w+6]*F+t[w+10]*k)}}step(e,t){if(e<=0)return;let{n,x:i,v:s,t:a,t0:o,nr:c,g:l,room:h,back:u,edge:d,el:f}=this;o.set(a),this.place(),(this.fresh||Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2])>.35)&&(i.set(a),s.fill(0),o.set(a),this.fresh=!1);let g=Math.min(4,Math.max(1,Math.round(e*60))),b=Math.min(e,.08)/g,m=Math.exp(-b*3.2),p=46;for(let x=1;x<=g;x++){let _=x/g,y=t?t.x:0,S=t?t.y:0,E=t?t.z:0;for(let v=0;v<n;v++){let M=v*3,T=h[v],w=o[M]+(a[M]-o[M])*_,P=o[M+1]+(a[M+1]-o[M+1])*_,F=o[M+2]+(a[M+2]-o[M+2])*_;if(T<=0){i[M]=w,i[M+1]=P,i[M+2]=F;continue}let k=i[M],I=i[M+1],z=i[M+2];s[M]=s[M]*m+(p*(w-k)+l[M]*5.5+y)*b,s[M+1]=s[M+1]*m+(p*(P-I)+l[M+1]*5.5+S)*b,s[M+2]=s[M+2]*m+(p*(F-z)+l[M+2]*5.5+E)*b,i[M]+=s[M]*b,i[M+1]+=s[M+1]*b,i[M+2]+=s[M+2]*b,this.hold(v,w,P,F,T,u[v],c),s[M]=(i[M]-k)/b,s[M+1]=(i[M+1]-I)/b,s[M+2]=(i[M+2]-z)/b}for(let v=0;v<2;v++)for(let M=0;M<f.length;M++){let T=d[M*2]*3,w=d[M*2+1]*3,P=h[T/3],F=h[w/3],k=P+F;if(!(k<=0))for(let I=0;I<3;I++){let z=(i[T+I]-o[T+I]-(a[T+I]-o[T+I])*_-(i[w+I]-o[w+I]-(a[w+I]-o[w+I])*_))*.16;i[T+I]-=z*P/k*2,i[w+I]+=z*F/k*2}}}this.write()}hold(e,t,n,i,s,a,o){let c=e*3,l=this.x,h=l[c]-t,u=l[c+1]-n,d=l[c+2]-i,f=h*o[c]+u*o[c+1]+d*o[c+2],g=-Math.min(a,s);if(f<g){let p=g-f;h+=o[c]*p,u+=o[c+1]*p,d+=o[c+2]*p}let b=Math.hypot(h,u,d),m=s*Math.tanh(b/s);if(b>1e-7){let p=m/b;h*=p,u*=p,d*=p}l[c]=t+h,l[c+1]=n+u,l[c+2]=i+d}write(){let{n:e,x:t,t:n,nr:i,data:s,edge:a,el:o}=this;gl.copy(this.mesh.matrixWorld).invert();let c=gl.elements,l=new Float32Array(e*3),h=new Float32Array(e),u=new Float32Array(e);for(let d=0;d<e;d++){let f=d*3,g=t[f]-n[f],b=t[f+1]-n[f+1],m=t[f+2]-n[f+2];u[d]=g*i[f]+b*i[f+1]+m*i[f+2],s[d*4]=c[0]*g+c[4]*b+c[8]*m,s[d*4+1]=c[1]*g+c[5]*b+c[9]*m,s[d*4+2]=c[2]*g+c[6]*b+c[10]*m}for(let d=0;d<o.length;d++){let f=a[d*2],g=a[d*2+1],b=f*3,m=g*3,p=n[m]-n[b],x=n[m+1]-n[b+1],_=n[m+2]-n[b+2],y=p*p+x*x+_*_+1e-6,S=(u[g]-u[f])/y;l[b]+=p*S,l[b+1]+=x*S,l[b+2]+=_*S,l[m]+=p*S,l[m+1]+=x*S,l[m+2]+=_*S,h[f]++,h[g]++}for(let d=0;d<e;d++){let f=d*3,g=2/Math.max(1,h[d]),b=l[f]*g,m=l[f+1]*g,p=l[f+2]*g,x=(e+d)*4;s[x]=c[0]*b+c[4]*m+c[8]*p,s[x+1]=c[1]*b+c[5]*m+c[9]*p,s[x+2]=c[2]*b+c[6]*m+c[10]*p}this.tex.needsUpdate=!0}static patch(e){return e.replace("#include <common>",`#include <common>
attribute vec4 aNet, aNetW; uniform sampler2D uNet; uniform float uNetN;
vec3 net(float row) { ivec3 i = ivec3(aNet.xyz + 0.5); int r = int(row); return texelFetch(uNet, ivec2(i.x, r), 0).xyz * aNetW.x + texelFetch(uNet, ivec2(i.y, r), 0).xyz * aNetW.y + texelFetch(uNet, ivec2(i.z, r), 0).xyz * aNetW.z; }`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
objectNormal = normalize(objectNormal - net(1.0));`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
transformed += net(0.0);`)}dispose(){this.tex.dispose()}};var $p={polo:{normal:"pique_n",tile:.04,bump:.75,rough:.92,sheen:.24,stitch:[.02,0,.3]},tee:{normal:"jersey_n",tile:.04,bump:.38,rough:.95,sheen:.24,stitch:[.019,.023,.28]},longsleeve:{normal:"jersey_n",tile:.04,bump:.38,rough:.95,sheen:.24,stitch:[.019,.023,.28]},tank:{normal:"jersey_n",tile:.046,bump:.45,rough:.95,sheen:.22,stitch:[.019,.023,.28]},hoodie:{normal:"fleece_n",tile:.16,bump:.5,rough:1,sheen:.8,stitch:[.004,.009,.25]},jeans:{normal:"denim_n",tile:.055,bump:.7,map:"denim",mapTile:.16,rough:.88,sheen:.15,stitch:[.013,0,1],thread:"#a87842"},chinos:{normal:"twill_n",tile:.05,bump:.5,rough:.9,sheen:.25,stitch:[.03,0,.22]},shorts:{normal:"twill_n",tile:.05,bump:.5,rough:.9,sheen:.25,stitch:[.03,0,.22]},joggers:{normal:"fleece_n",tile:.16,bump:.4,rough:1,sheen:.6,stitch:[.004,0,.2]}},bl=class{constructor(e,t){this.base=e;this.q=t}base;q;g=new Map;busy=new Map;tex=new Map;shoe=null;shoeP=null;has(e,t){return!!this.shoe&&t.every(n=>this.g.has(e+"_"+n))}load(e,t){return this.shoeP||=this.fetchShoe().catch(n=>{throw this.shoeP=null,n}),Promise.all([this.shoeP,...t.map(n=>{let i=e+"_"+n;if(this.g.has(i))return Promise.resolve();let s=this.busy.get(i);if(!s){let a=$p[n];s=Promise.all([this.fetch(i),this.texture(a.normal,!1),a.map?this.texture(a.map,!0):null]).then(()=>{this.busy.delete(i)},o=>{throw this.busy.delete(i),new Error("clothes: "+i+" "+(o?.message||o))}),this.busy.set(i,s)}return s})]).then(()=>{})}async texture(e,t){if(this.tex.has(e))return;let n=await new ii().loadAsync(`${this.base}tex/${e}.webp${this.q}`);n.wrapS=n.wrapT=jt,n.anisotropy=8,n.colorSpace=t?at:fn,this.tex.set(e,n)}async fetchShoe(){let e=new vi;e.setMeshoptDecoder(rs);let t=await e.loadAsync(`${this.base}shoe.glb${this.q}`);t.scene.updateMatrixWorld(!0),t.scene.traverse(n=>{let i=n;if(!i.isMesh)return;let s=new rt,a=i.geometry.attributes.position,o=a.count,c=new Float32Array(o*3),l=new C;for(let h=0;h<o;h++)l.fromBufferAttribute(a,h).applyMatrix4(i.matrixWorld).toArray(c,h*3);s.setAttribute("position",new Ge(c,3)),s.setAttribute("normal",i.geometry.attributes.normal),s.setAttribute("_c",i.geometry.attributes._c),s.setIndex(i.geometry.index),this.shoe=s})}async fetch(e){let t=new vi;t.setMeshoptDecoder(rs);let n=await t.loadAsync(`${this.base}cl_${e}.glb${this.q}`),i=null,s="";n.scene.updateMatrixWorld(!0),n.scene.traverse(T=>{T.isMesh&&(i=T),typeof T.userData.hid=="string"&&(s=T.userData.hid)});let a=i.geometry,o=i.matrixWorld,c=a.attributes.position.count,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),d=new Uint16Array(c*4),f=new Float32Array(c*4),g=new Float32Array(c*4),b=new C,m=a.attributes.position,p=a.attributes.normal,x=a.attributes._uv,_=a.attributes._j,y=a.attributes._w,S=a.attributes._e;for(let T=0;T<c;T++){b.fromBufferAttribute(m,T).applyMatrix4(o).toArray(l,T*3),b.fromBufferAttribute(p,T).normalize().toArray(h,T*3),u[T*2]=x.getX(T)*4,u[T*2+1]=x.getY(T)*4;for(let w=0;w<4;w++)d[T*4+w]=_.getComponent(T,w),f[T*4+w]=y.getComponent(T,w),g[T*4+w]=S.getComponent(T,w)}let E=new rt;E.setAttribute("position",new Ge(l,3)),E.setAttribute("normal",new Ge(h,3)),E.setAttribute("uv",new Ge(u,2)),E.setAttribute("skinIndex",new Ge(d,4)),E.setAttribute("skinWeight",new Ge(f,4)),E.setAttribute("aE",new Ge(g,4)),E.setIndex(a.index);let v=Uint8Array.from(atob(s),T=>T.charCodeAt(0)),M=new Uint8Array(v.length*8);for(let T=0;T<M.length;T++)M[T]=v[T>>3]>>7-(T&7)&1;this.g.set(e,{geo:E,hides:M})}tuck(e,t){let n=t.attributes.position,i=e.attributes.position,s=e.attributes.normal,a=new Float32Array(i.array),o=1/0;for(let l=0;l<n.count;l++)Math.abs(n.getX(l))<.2&&(o=Math.min(o,n.getY(l)));for(let l=0;l<i.count;l++){let h=.016*pe.smoothstep(i.getY(l),o-.004,o+.03);h>0&&(a[l*3]-=s.getX(l)*h,a[l*3+2]-=s.getZ(l)*h)}let c=new rt;for(let[l,h]of Object.entries(e.attributes))c.setAttribute(l,l==="position"?new Ge(a,3):h);return c.setIndex(e.index),c.userData.own=!0,c}wear(e,t,n,i,s){let a=this.g.get(t+"_"+n),o=s?this.tuck(a.geo,this.g.get(t+"_"+s).geo):a.geo,c=$p[n],l=this.tex.get(c.normal).clone();l.repeat.set(1/c.tile,1/c.tile);let h=c.map?this.tex.get(c.map).clone():null;h&&h.repeat.set(1/c.mapTile,1/c.mapTile);let u=new ae(i),d=u.r*.3+u.g*.6+u.b*.1<.04,f=new _t({color:u,map:h,normalMap:l,normalScale:new _e(c.bump,c.bump),roughness:c.rough,sheen:c.sheen,sheenRoughness:.75,sheenColor:u.clone().lerp(new ae("#ffffff"),.55),side:xt});f.defines.FORM="";let g=new ti(o,f),b=new oo(g,e.geometry.attributes.position),m={value:new Ke(c.stitch[0],c.stitch[1]||-1,c.stitch[2],d?1:0)},p={value:new ae(c.thread||"#000000")},x=n==="jeans";return f.onBeforeCompile=_=>{_.uniforms.uS=m,_.uniforms.uT=p,Object.assign(_.uniforms,b.uniforms),_.vertexShader=oo.patch(_.vertexShader).replace("#include <common>",`#include <common>
attribute vec4 aE; varying vec4 vE; varying vec2 vFab;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE = aE; vFab = uv;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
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
            if (kd > 1.5 && kd < 2.5 && en < 0.04) { ${x?"st = max(st, row(en, 0.0040, 0.0010) * 0.38);":"st = max(st, row(en, 0.0035, 0.0010) * 0.7);"} diffuseColor.rgb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0004, 0.0014 + fwidth(en), en)); }
            st *= dash;
            ${x?"diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 2.6 + 0.05, vec3(0.42, 0.50, 0.60), 0.35), clamp(wear * 1.5, 0.0, 0.8)); diffuseColor.rgb = mix(diffuseColor.rgb, uT, st * 0.9);":"diffuseColor.rgb = mix(diffuseColor.rgb, uS.w > 0.5 ? diffuseColor.rgb * 1.8 + 0.012 : diffuseColor.rgb * 0.55, st * uS.z * 2.2);"}
            if (mt > 0.5 && mt < 1.5) { float r = vFab.x / 0.0036, k = clamp(1.4 - fwidth(r) * 1.6, 0.0, 1.0); diffuseColor.rgb *= 1.0 - k * 0.30 * smoothstep(0.15, 0.95, abs(fract(r) - 0.5) * 2.0); }
            if (mt > 1.5 && mt < 2.5) { gBtn = 1.0; diffuseColor.rgb = mix(vec3(0.80, 0.78, 0.73), diffuseColor.rgb, 0.22); }
            diffuseColor.rgb *= mix(0.30, 1.0, pow(ao, 1.25));
            if (!gl_FrontFacing) diffuseColor.rgb *= 0.55;
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.28, gBtn);`)},f.customProgramCacheKey=()=>"cloth2"+(x?"j":"")+(h?"m":""),g.userData.drape=b,g.bind(e.skeleton,e.bindMatrix),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,g}cover(e,t,n){let i=e.geometry,s=i.index,a=n.map(L=>this.g.get(t+"_"+L).hides),o=[],c=i.attributes.skinIndex,l=i.attributes.skinWeight,h=e.skeleton.bones.map(L=>L.name==="Head"||L.name==="neck_01"),u=L=>{let N=0;for(let U=0;U<4;U++)h[c.getComponent(L,U)]&&(N+=l.getComponent(L,U));return N>.35},d=i.attributes.position.count,f=new Uint8Array(d),g=new Uint16Array(d),b=new Uint16Array(d);for(let L=0;L<d;L++)f[L]=a.some(N=>N[L])&&!u(L)?1:0;for(let L=0;L<3;L++){g.fill(0),b.fill(0);for(let N=0;N<s.count;N+=3)for(let U=0;U<3;U++){let W=s.getX(N+U),J=s.getX(N+(U+1)%3),re=s.getX(N+(U+2)%3);g[W]+=2,b[W]+=f[J]+f[re]}for(let N=0;N<d;N++)!f[N]&&g[N]&&b[N]>=g[N]*.66&&!u(N)&&(f[N]=1)}let m=i.attributes.position,p=i.attributes.normal,x=new Map,_=new Int32Array(d),y=new C,S=new Int32Array(d).map((L,N)=>N);for(let L=0;L<d;L++){y.fromBufferAttribute(m,L);let N=`${Math.round(y.x*2e4)},${Math.round(y.y*2e4)},${Math.round(y.z*2e4)}`,U=x.get(N);U===void 0&&x.set(N,U=L),_[L]=U}let E=e.skeleton.bones.findIndex(L=>L.name==="neck_01"),v=new C().setFromMatrixPosition(e.skeleton.boneInverses[E].clone().invert()),M=L=>{for(;S[L]!==L;)S[L]=S[S[L]],L=S[L];return L},T=new Uint8Array(d),w=new Set,P=e.skeleton.bones.map(L=>/^(Head|neck|hand|index|middle|ring|pinky|thumb|lowerarm|foot|ball|calf)/.test(L.name));for(let L=0;L<d;L++)f[L]||(T[_[L]]=1);for(let L=0;L<s.count;L+=3)for(let N=0;N<3;N++){let U=_[s.getX(L+N)],W=_[s.getX(L+(N+1)%3)];T[U]&&T[W]&&(S[M(U)]=M(W))}for(let L=0;L<d;L++)if(T[_[L]]){let N=0;for(let U=0;U<4;U++)P[c.getComponent(L,U)]&&(N+=l.getComponent(L,U));(N>.5||m.getY(L)>v.y-.15&&Math.abs(m.getX(L))<.11)&&w.add(M(_[L]))}for(let L=0;L<d;L++)!f[L]&&!w.has(M(_[L]))&&(f[L]=1);let F=L=>f[L];for(let L=0;L<s.count;L+=3){let N=s.getX(L),U=s.getX(L+1),W=s.getX(L+2);F(N)&&F(U)&&F(W)||o.push(N,U,W)}let k=new Float32Array(d*3);for(let L=0;L<d;L++)y.fromBufferAttribute(m,L).toArray(k,L*3);let I=new Uint8Array(d),z=new Float32Array(d);for(let L=0;L<d;L++)f[L]&&(I[_[L]]=1,z[_[L]]=.005);for(let L of[.0046,.003,.0012]){let N=I.slice();for(let U=0;U<s.count;U+=3){let W=[_[s.getX(U)],_[s.getX(U+1)],_[s.getX(U+2)]];if(I[W[0]]||I[W[1]]||I[W[2]])for(let J of W)N[J]||(N[J]=1,z[J]=L)}I=N}for(let L=0;L<d;L++){let N=z[_[L]];N>0&&!u(L)&&(k[L*3]-=p.getX(L)*N,k[L*3+1]-=p.getY(L)*N,k[L*3+2]-=p.getZ(L)*N)}let H=new rt;for(let[L,N]of Object.entries(i.attributes))H.setAttribute(L,L==="position"?new Ge(k,3):N);H.setIndex(o),H.userData={own:!0},e.geometry=H}};Yt();Qa();eo();var Xu=.04,Ku=["blink","smile","brow","jaw"];function ju(r){let e=r.geometry,t=new rt,n=e.attributes.position,i=n.count,s=new Float32Array(i*3),a=new C,o=e.attributes;for(let h=0;h<i;h++)a.fromBufferAttribute(n,h).applyMatrix4(r.matrixWorld).toArray(s,h*3);if(t.setAttribute("position",new Ge(s,3)),o.normal){let h=new Float32Array(i*3);for(let u=0;u<i;u++)a.fromBufferAttribute(o.normal,u).normalize().toArray(h,u*3);t.setAttribute("normal",new Ge(h,3))}let c=(h,u)=>{o[h]&&t.setAttribute(u,o[h])};if(c("_uv","uv"),c("_m","aM"),c("_x","aX"),c("_d","aD"),c("_c","color"),o._j){let h=new Uint16Array(i*4);for(let u=0;u<i*4;u++)h[u]=o._j.getComponent(u>>2,u&3);t.setAttribute("skinIndex",new Ge(h,4)),t.setAttribute("skinWeight",o._w)}let l=[];for(let h of Ku){let u=o["_e"+h],d=new Float32Array(i*3);if(u)for(let f=0;f<i;f++)d[f*3]=u.getX(f)*Xu,d[f*3+1]=u.getY(f)*Xu,d[f*3+2]=u.getZ(f)*Xu;l.push(new Ge(d,3))}return Ku.some(h=>o["_e"+h])&&(t.morphAttributes.position=l,t.morphTargetsRelative=!0),t.setIndex(e.index),t}var xl=class{constructor(e,t){this.base=e;this.q=t}base;q;parts=new Map;heads=new Map;tex=new Map;busy=new Map;need(e){let t=n=>n&&n!=="none"?["hair_"+e.body+"_"+n]:[];return["head_"+e.body,"hair_"+e.body+"_brows",...t(e.hair),...e.body==="m"||e.beard!=="none"?t(e.beard):[]]}texs(e){return["strands",`head_${e.body}_c`,`head_${e.body}_n`,`body_${e.body}_c`,`body_${e.body}_n`]}has(e){return this.need(e).every(t=>this.parts.has(t)||this.heads.has(t))&&this.texs(e).every(t=>this.tex.has(t))}load(e){let t=(n,i)=>{let s=this.busy.get(n);return s||(s=i().then(()=>{this.busy.delete(n)},a=>{throw this.busy.delete(n),new Error("look: "+n+" "+(a?.message||a))}),this.busy.set(n,s)),s};return Promise.all([...this.need(e).filter(n=>!this.parts.has(n)&&!this.heads.has(n)).map(n=>t(n,()=>this.fetch(n))),...this.texs(e).filter(n=>!this.tex.has(n)).map(n=>t("tex "+n,()=>this.texture(n)))]).then(()=>{})}async texture(e){let t=await new ii().loadAsync(`${this.base}tex/${e}.webp${this.q}`);t.flipY=!1,t.anisotropy=8,t.colorSpace=e.endsWith("_c")?at:fn,this.tex.set(e,t)}async fetch(e){let t=new vi;t.setMeshoptDecoder(rs);let n=await t.loadAsync(`${this.base}${e}.glb${this.q}`);n.scene.updateMatrixWorld(!0);let i={},s={};n.scene.traverse(a=>{a.isMesh&&(i[a.name.replace(/_\d+$/,"")]=a),a.userData.eye&&(s=a.userData)}),e.startsWith("head_")?this.heads.set(e,{head:ju(i.head),teeth:ju(i.teeth),eye:new C(...s.eye),R:s.R,mouth:new C(...s.mouth)}):this.parts.set(e,{geo:ju(i.hair),extras:s})}t(e){return this.tex.get(e)}hair(e,t){return this.parts.get("hair_"+e+"_"+t)?.geo}head(e){return this.heads.get("head_"+e)}};function Qp(r,e){if(!r||r.userData.lifted)return;r.userData.lifted=!0;let t=r.attributes.position,n=e.x+.0125;for(let i=0;i<t.count;i++){let s=Math.abs(t.getX(i))-n,a=t.getY(i)-e.y,o=t.getZ(i)-e.z-.004;Math.abs(s)>.03||Math.abs(a)>.035||o<-.03||t.setY(i,t.getY(i)+.0016*Math.exp(-((s/.0085)**2)-(a/.012)**2)+.001*Math.exp(-(((s+.004)/.013)**2)-((a-.02)/.008)**2))}t.needsUpdate=!0}function Yu(r,e,t,n){let i=new ht({map:r,normalMap:e,normalScale:new _e(n?1.5:1.15,n?1.5:1.15),roughness:.52,metalness:0});i.defines.FORM="";let s=new ae(t.hairColor),a={uSkin:{value:new ae(t.skin)},uHair:{value:s},uBeard:{value:new Ke(0,0,0,0)},uCrown:{value:9},uFootCut:{value:.06},uSock:{value:.135},uUnder:{value:new Ke(0,0,0,0)}};return i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBind;${n?`
attribute vec4 aM, aX; varying vec4 vM, vX; uniform vec4 uUnder;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind = position;${n?`
vM = aM; vX = aX;
// the shoulders go in a little under his shirt (x: how far; y, z: the neck's height and depth)
transformed -= normal * uUnder.x * smoothstep(0.072, 0.112, length(position.xz - vec2(0.0, uUnder.z))) * (1.0 - smoothstep(uUnder.y + 0.03, uUnder.y + 0.07, position.y));`:""}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSkin, uHair; uniform vec4 uBeard; uniform float uCrown, uFootCut, uSock; varying vec3 vBind; float gOil = 0.3, gHair = 0.0;${n?`
varying vec4 vM, vX;`:""}
        float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("void main() {",n?"void main() {":`void main() {
  if (vBind.y < uFootCut) discard; // the foot is inside the shoe`).replace("#include <map_fragment>",`{
          vec3 k = texture2D(map, vMapUv).rgb * 1.6 * vec3(0.84, 0.85, 0.89); diffuseColor.rgb = uSkin * k;
          ${n?`float fine = vn(vBind * 1700.0), soft = vn(vBind * 260.0);
          float b = dot(vM.rgb, uBeard.xyz), s = vM.a * uBeard.w * (1.0 - smoothstep(uCrown - 0.03, uCrown, vBind.y));
          gHair = clamp(max(b * (0.80 + 0.45 * soft), s * (0.95 + 0.25 * soft)) - 0.04, 0.0, 1.0);
          float d = gHair * mix(mix(0.62, 1.0, fine), 1.0, smoothstep(0.5, 0.9, gHair)); vec3 root = mix(uSkin * vec3(0.30, 0.31, 0.35), uHair * 0.95, mix(0.62, 0.90, gHair));
          diffuseColor.rgb = mix(diffuseColor.rgb, root, clamp(d * 1.12, 0.0, 0.97));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(uSkin * 0.45, uHair, 0.5), vX.a * 0.45);`:"if (vBind.y < uSock) diffuseColor.rgb = vec3(0.86, 0.86, 0.88);"}
        }`).replace("#include <normal_fragment_maps>",`{
          vec3 q = texture2D(normalMap, vNormalMapUv).xyz; vec2 nxy = (q.xy * 2.0 - 1.0) * normalScale; gOil = q.z; if (vBind.y < uSock) nxy *= 0.2;
          normal = normalize(tbn * vec3(nxy, sqrt(max(0.05, 1.0 - dot(nxy, nxy)))));
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.56, 0.29, gOil) + 0.25 * gHair;").replace("#include <lights_physical_pars_fragment>",Ye.lights_physical_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/,`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
        vec3 wr = vec3(0.34, 0.13, 0.08); vec3 irradiance = pow(clamp((dot(geometryNormal, directLight.direction) + wr) / (1.0 + wr), 0.0, 1.0), vec3(1.25)) * directLight.color;`).replace("reflectedLight.directSpecular += irradiance * specularBRDF","reflectedLight.directSpecular += dotNL * min(directLight.color, vec3(1.6)) * 0.62 * specularBRDF"))},i.customProgramCacheKey=()=>"skin6"+(n?"f":"b"),i.userData.U=a,i}function Xy(r,e,t,n){let i=new ht({color:e,roughness:1,metalness:0,side:xt});i.defines.FORM="",i.alphaToCoverage=!0,i.blending=Ur,i.blendSrc=fi,i.blendDst=kr,i.blendSrcAlpha=fi,i.blendDstAlpha=fi;let s={value:r};return i.onBeforeCompile=a=>{Object.assign(a.uniforms,{uS:s,uSway:t}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aX, aD; uniform vec3 uSway; varying vec4 vX; varying vec2 vUvH; varying vec3 vT; varying vec3 vBind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vX = aX; vUvH = uv; vBind = position; vT = normalize(normalMatrix * aD.xyz);
        ${n==="hair"?"float far = aX.z * 0.20; float hang = clamp(far * far * 34.0 + aX.w * aX.w * 1.0, 0.0, 1.3); vec3 sw = uSway * hang; transformed += sw - aD.xyz * dot(sw, sw) * 1.6 * hang;":""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uS; varying vec4 vX; varying vec2 vUvH; varying vec3 vT; varying vec3 vBind; float gSh = 0.5; vec3 gTint = vec3(1.0);`).replace("#include <map_fragment>",`{
          vec3 t = texture2D(uS, vUvH).rgb; float a = t.b; vec2 dx = dFdx(vUvH * vec2(1024.0, 512.0)), dy = dFdy(vUvH * vec2(1024.0, 512.0)); float lod = 0.5 * log2(max(dot(dx, dx), dot(dy, dy)) + 1e-6);
          // near: single strands with clean edges; far: the strands melt into a soft, thinning tuft
          float far = clamp(lod * 0.5, 0.0, 1.0); a = mix(clamp((a - 0.40) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0), smoothstep(0.06, 0.74, a), far);
          a += (fract(52.9829189 * fract(dot(gl_FragCoord.xy + vX.x * 97.0, vec2(0.06711056, 0.00583715)))) - 0.5) * 0.30 * step(0.03, a) * step(a, 0.97); if (a < 0.06) discard; diffuseColor.a = clamp(a, 0.0, 1.0);
          gSh = t.r; float id = vX.x;
          gTint = diffuseColor.rgb * mix(0.60, 1.50, gSh) * mix(0.92, 1.09, id) + vec3(0.006, 0.004, 0.002);
          diffuseColor.rgb = gTint * ${n==="beard"?"mix(0.55, 1.0, vX.y)":n==="brow"?"0.85":"mix(0.26, 1.0, vX.y) * mix(0.75, 1.0, smoothstep(0.0, 0.12, vUvH.y))"};
        }`).replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <normal_fragment_maps>","").replace("#include <lights_physical_pars_fragment>",Ye.lights_physical_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/,`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
        // light passes among the strands: softer than on a solid, and a strand shines in a band across its length
        vec3 TT = normalize(vT), LH = normalize(directLight.direction + geometryViewDir); float sl = length(cross(TT, directLight.direction)); vec3 irradiance = (0.45 * clamp(dot(geometryNormal, directLight.direction) * 0.65 + 0.35, 0.0, 1.0) + 0.55 * sl * dotNL) * directLight.color;
        float front = smoothstep(-0.15, 0.45, dot(geometryNormal, directLight.direction)); float t1 = dot(normalize(TT - geometryNormal * (0.10 + 0.10 * (gSh - 0.5))), LH), t2 = dot(normalize(TT + geometryNormal * (0.14 - 0.12 * (gSh - 0.5))), LH);
        reflectedLight.directSpecular += directLight.color * front * (pow(max(0.0, 1.0 - t1 * t1), 60.0) * 0.028 + pow(max(0.0, 1.0 - t2 * t2), 12.0) * 0.26 * gTint) * mix(0.3, 1.0, vX.y) * ${n==="beard"?"0.45":"1.0"};`).replace("reflectedLight.directSpecular += irradiance * specularBRDF","reflectedLight.directSpecular += 0.0 * specularBRDF")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #ifdef LIT_ROOM
        if (uProbeOn > 0.5) {
          vec3 TT = normalize(vT), nb = normalize(geometryViewDir - TT * dot(geometryViewDir, TT)); nb = normalize(mix(nb, geometryNormal, 0.35)); vec3 rw = inverseTransformDirection(reflect(-geometryViewDir, nb), viewMatrix);
          reflectedLight.directSpecular += roomReflect(vPw, rw, 0.42) * clamp(dot(irradiance, vec3(0.25)), 0.08, 1.0) * (0.022 + 0.20 * gTint) * mix(0.25, 1.0, vX.y) * (0.5 + gSh) * ${n==="beard"?"0.5":"1.0"};
        }
        #endif`)},i.customProgramCacheKey=()=>"hair4"+n,i}function jy(r){let e=[0,0,1],t=[],n=28,i=[4,8,12,16,20,24,28,33,42,55,70,88,108];i.forEach(c=>{let l=c*Math.PI/180;for(let h=0;h<n;h++){let u=2*Math.PI*h/n;e.push(Math.sin(l)*Math.cos(u),Math.sin(l)*Math.sin(u),Math.cos(l))}});for(let c=0;c<n;c++)t.push(0,1+c,1+(c+1)%n);for(let c=0;c<i.length-1;c++)for(let l=0;l<n;l++){let h=1+c*n+l,u=1+c*n+(l+1)%n;t.push(h,h+n,u+n,h,u+n,u)}let s=new rt,a=new Float32Array(e),o=new Float32Array(e.length);for(let c=0;c<e.length;c+=3){let l=Math.acos(Math.min(1,e[c+2]))*57.3,h=r*(1+.042*pe.smoothstep(30-l,0,22));o[c]=e[c],o[c+1]=e[c+1],o[c+2]=e[c+2],a[c]*=h,a[c+1]*=h,a[c+2]*=h}return s.setAttribute("position",new Ge(a,3)),s.setAttribute("normal",new Ge(o,3)),s.setIndex(t),s.userData.own=!0,s}function Ky(r,e){let t=new ht({color:"#ffffff",roughness:.08,metalness:0}),n={value:new _e};return t.userData.uRot=n,t.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLid:r,uRot:n}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE, vEV;`).replace("#include <project_vertex>",`#include <project_vertex>
vE = normal; vEV = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz - position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uLid; uniform vec2 uRot; varying vec3 vE, vEV; float gIris = 0.0;
        float eh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float en(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1, 0)), f.x), mix(eh(i + vec2(0, 1)), eh(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <map_fragment>",`{
          vec3 n = normalize(vE), v = normalize(vEV); float c = n.z;
          // the iris lies a little behind the cornea: look through it along the bent ray
          vec2 p = n.xy; float ir = 0.395; if (c > 0.80) p -= (v.xy / max(v.z, 0.35)) * 0.10 * (1.0 - smoothstep(0.10, 0.42, length(n.xy))); float r = length(p) / ir, a = atan(p.y, p.x);
          vec3 scl = mix(vec3(0.80, 0.775, 0.75), vec3(0.74, 0.50, 0.45), smoothstep(0.45, 0.95, abs(n.x)) * 0.55); float vein = smoothstep(0.66, 0.90, en(vec2(a * 6.0 + en(n.xy * 9.0) * 2.0, r * 2.2))) * smoothstep(0.5, 0.95, length(n.xy)); scl = mix(scl, vec3(0.70, 0.33, 0.30), vein * 0.22);
          float fib = en(vec2(a * 17.0, r * 2.6)) * 0.6 + en(vec2(a * 41.0, r * 5.0)) * 0.4, pup = 0.34; vec3 ic = mix(vec3(0.175, 0.078, 0.028), vec3(0.055, 0.024, 0.010), smoothstep(0.42, 0.95, r)) * (0.55 + 0.95 * fib); ic += vec3(0.10, 0.045, 0.012) * (1.0 - smoothstep(0.42, 0.62, r)) * fib; ic *= 1.0 - 0.78 * smoothstep(0.80, 1.0, r); ic *= smoothstep(pup - 0.03, pup + 0.05, r);
          // light gathers on the far side of the iris, as through a lens
          ic *= 1.0 + 0.9 * smoothstep(-0.2, 0.8, -p.y / ir) * smoothstep(0.35, 0.6, r);
          float w = fwidth(r) + 0.05; gIris = 1.0 - smoothstep(1.0 - w, 1.0 + w * 0.8, r); vec3 col = mix(scl, ic, gIris);
          // the shade of the upper lid and the corners (in the head's frame, the ball turns under it)
          float cy = cos(uRot.x), sy = sin(uRot.x), up = n.y * cy + n.z * sy, fw = n.z * cy - n.y * sy; float ang = atan(up, fw); float lidA = mix(0.30, -0.42, uLid); col *= mix(0.34, 1.0, (1.0 - smoothstep(-0.34, 0.02, ang - lidA))) * mix(0.60, 1.0, smoothstep(-0.66, -0.34, ang)); col *= mix(1.0, 0.55, smoothstep(0.62, 0.95, abs(n.x)));
          col = mix(col, vec3(0.05, 0.022, 0.016), smoothstep(0.80, 0.96, uLid));
          diffuseColor.rgb = col;
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.07, 0.6, smoothstep(0.7, 0.95, uLid));").replace("#include <opaque_fragment>",`{
          // a small, steady catch light: it is what makes a look alive
          vec3 nv = normalize(vNormal), R = reflect(-normalize(vViewPosition), nv); float s = smoothstep(0.985, 0.993, dot(R, normalize(vec3(-0.42, 0.55, 0.72)))) * (1.0 - smoothstep(0.3, 0.6, uLid)); float lum = dot(reflectedLight.indirectDiffuse + reflectedLight.directDiffuse, vec3(0.5)); outgoingLight += s * (0.25 + 1.4 * clamp(lum * 2.0, 0.0, 1.0)) * 0.55;
        }
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"eye2",t}var vl=class{constructor(e,t,n,i){this.bone=t;let s=n.head(i.body),a=e.skeleton.bones.indexOf(t);this.inv=e.skeleton.boneInverses[a].clone(),Qp(s.head,s.eye),Qp(n.hair(i.body,"brows"),s.eye);let o=Yu(n.t(`head_${i.body}_c`),n.t(`head_${i.body}_n`),i,!0),c=o.userData.U,l=i.beard,h=i.body==="m";c.uBeard.value.set(l==="Beard"?.92:h&&l==="none"?.13:h?.15:0,l==="Moustache"?.75:0,l==="MuttonChops"?.75:0,i.hair==="none"?.13:i.hair==="Buzzed"||i.hair==="Mohawk"?.86:.98),i.hair==="Balding"&&(c.uCrown.value=i.body==="m"?1.762:1.72);let u=e.skeleton.bones.findIndex(x=>x.name==="neck_01"),d=new C().setFromMatrixPosition(e.skeleton.boneInverses[u].clone().invert());c.uUnder.value.set(i.top==="tank"?0:.008,d.y,d.z,0),this.head=new ti(s.head,o),this.head.name="head",this.head.bind(e.skeleton,e.bindMatrix),this.head.castShadow=this.head.receiveShadow=!0,this.head.frustumCulled=!1,e.parent.add(this.head),this.morphed.push(this.head),this.rig.matrixAutoUpdate=!1,this.rig.matrix.copy(this.inv),this.rig.name="face",t.add(this.rig);let f=new Re(s.teeth,new ht({vertexColors:!0,roughness:.28}));f.name="teeth",this.rig.add(f),this.morphed.push(f);let g=jy(s.R);for(let x of[1,-1]){let _=new Re(g,Ky(this.lid,x));_.position.set(s.eye.x*x,s.eye.y,s.eye.z),_.name="eye",_.receiveShadow=!0,this.rig.add(_),this.eyes.push(_)}let b=new ae(i.hairColor),m=n.t("strands"),p=(x,_,y)=>{let S=x&&x!=="none"?n.hair(i.body,x):void 0;if(!S)return;let E=new Re(S,Xy(m,y,this.sway,_));E.name="hair-"+_,E.castShadow=_==="hair",E.receiveShadow=!0,E.frustumCulled=!1,_==="hair"&&(E.customDepthMaterial=new Cr({depthPacking:Oh,side:xt})),this.rig.add(E),S.morphAttributes.position&&this.morphed.push(E)};p("brows","brow",b.clone().lerp(new ae("#1c120c"),.35)),p(i.hair,"hair",b),p(i.beard,"beard",b.clone().multiplyScalar(.95));for(let x of this.morphed)x.updateMorphTargets()}bone;rig=new ot;head;lid={value:0};sway={value:new C};eyes=[];morphed=[];inv;amount={blink:0,smile:0,brow:0,jaw:0};mouthAt(e,t){return e.head(t).mouth.clone().applyMatrix4(this.inv)}eyesAt(e,t){let n=e.head(t).eye;return new C(0,n.y,n.z).applyMatrix4(this.inv)}v=new C;lastP=new C;lastV=new C;fresh=!0;tmp=new C;m3=new We;swing(e,t){if(e<=0)return;let n=this.tmp.setFromMatrixPosition(this.bone.matrixWorld);if(this.fresh||n.distanceTo(this.lastP)>.4){this.lastP.copy(n),this.lastV.set(0,0,0),this.v.set(0,0,0),this.sway.value.set(0,0,0),this.fresh=!1;return}let i=(n.x-this.lastP.x)/e,s=(n.y-this.lastP.y)/e,a=(n.z-this.lastP.z)/e,o=Math.min(1,e*14),c=this.lastV.x,l=this.lastV.y,h=this.lastV.z;this.lastV.x+=(i-c)*o,this.lastV.y+=(s-l)*o,this.lastV.z+=(a-h)*o,this.lastP.copy(n);let u=this.tmp.set(-(this.lastV.x-c)/e*.01-this.lastV.x*.02,-(this.lastV.y-l)/e*.008,-(this.lastV.z-h)/e*.01-this.lastV.z*.02);t&&u.addScaledVector(t,.016),this.m3.setFromMatrix4(this.bone.matrixWorld).invert(),u.applyMatrix3(this.m3);let d=this.sway.value,f=Math.max(1,Math.ceil(e/.012)),g=e/f;for(let b=0;b<f;b++)this.v.x+=((u.x-d.x)*150-this.v.x*9)*g,this.v.y+=((u.y-d.y)*190-this.v.y*11)*g,this.v.z+=((u.z-d.z)*150-this.v.z*9)*g,d.x+=this.v.x*g,d.y+=this.v.y*g,d.z+=this.v.z*g;d.length()>.07&&d.setLength(.07)}aim(e,t){for(let n of this.eyes)n.rotation.set(-t,e,0,"YXZ"),n.material.userData.uRot.value.set(t,e)}apply(){let e=this.amount,t=.1,n=t+(1-t)*e.blink;this.lid.value=n;for(let i of this.morphed){let s=i.morphTargetInfluences;s&&Ku.forEach((a,o)=>{s[o]=a==="blink"?n:e[a]})}}dispose(){this.rig.removeFromParent(),this.head.removeFromParent()}};Yt();var In=()=>new Ce,lt=(r=0,e=0,t=0)=>new C(r,e,t),Dn=Math.PI/180,Ju=lt(1,0,0),tm=lt(0,1,0),_l=lt(0,0,1),Ve=(r,e=0,t=0)=>In().setFromAxisAngle(tm,e*Dn).multiply(In().setFromAxisAngle(Ju,r*Dn)).multiply(In().setFromAxisAngle(_l,t*Dn)),Zu=r=>new Ce(r.x,-r.y,-r.z,r.w),js=["l","r"],Ml=class{names=[];up=[];W=[];P=[];rootInv=new Ue;at=new Map;constructor(e){let t=e.skeleton.bones,n=e.skeleton.boneInverses,i=[],s=o=>{t.includes(o)&&i.push(o),o.children.forEach(s)},a=t.find(o=>!t.includes(o.parent));s(a);for(let o of i){let c=n[t.indexOf(o)].clone().invert(),l=lt(),h=In();c.decompose(l,h,lt()),this.at.set(o.name,this.names.length),this.names.push(o.name),this.P.push(l),this.W.push(h),this.up.push(i.indexOf(o.parent)),o===a&&this.rootInv.copy(c).invert()}}p(e){return this.P[this.at.get(e)]}solve(e,t){let n=[],i=[],s=this.at.get("pelvis");return this.names.forEach((a,o)=>{let c=this.up[o],l=c<0?In():n[c].clone();e[a]&&l.multiply(e[a]),n.push(l),i.push(c<0?this.P[o].clone():this.P[o].clone().sub(this.P[c]).applyQuaternion(n[c]).add(i[c])),o===s&&i[o].copy(this.P[o]).add(t)}),{D:n,at:i}}local(e,t){let{D:n}=this.solve(e,t),i=new Map;return this.names.forEach((s,a)=>{let o=this.up[a];o<0||i.set(s,n[o].clone().multiply(this.W[o]).invert().multiply(n[a].clone().multiply(this.W[a])))}),{q:i,p:this.p("pelvis").clone().add(t).applyMatrix4(this.rootInv)}}leg(e,t,n,i,s,a){this.limb(e,t,["thigh_"+n,"calf_"+n,"foot_"+n],i,s,_l,a)}reach(e,t,n,i,s,a){this.limb(e,t,["upperarm_"+n,"lowerarm_"+n,"hand_"+n],i,s,_l.clone().negate(),a)}limb(e,t,[n,i,s],a,o,c,l){let{D:h,at:u}=this.solve(e,t),d=this.at.get(n),f=h[this.up[d]],g=this.P[d],b=this.p(i),m=this.p(s),p=u[d],x=g.distanceTo(b),_=b.distanceTo(m),y=a.clone().sub(p),S=Math.min(y.length(),x+_-8e-4),E=y.normalize(),v=(x*x-_*_+S*S)/(2*S),M=Math.sqrt(Math.max(0,x*x-v*v)),T=o.clone().addScaledVector(E,-o.dot(E)).normalize(),w=p.clone().addScaledVector(E,v).addScaledVector(T,M),P=p.clone().addScaledVector(E,S),F=lt().crossVectors(c,m.clone().sub(g)).normalize(),k=lt().crossVectors(T,E).normalize(),I=(N,U)=>{let W=N.clone().normalize(),J=U.clone().addScaledVector(W,-U.dot(W)).normalize();return new Ue().makeBasis(J,W,lt().crossVectors(J,W))},z=(N,U)=>In().setFromRotationMatrix(I(U,k).multiply(I(N,F).transpose())),H=z(b.clone().sub(g),w.clone().sub(p)),L=z(m.clone().sub(b),P.clone().sub(w));e[n]=f.clone().invert().multiply(H),e[i]=H.clone().invert().multiply(L),e[s]=L.clone().invert().multiply(l)}};function ri(r,e=1,t){let n={index:[13,20,11,3],middle:[19,25,14,0],ring:[24,28,16,-3],pinky:[28,30,17,-7]},i=(s,a)=>{for(let o of t?[t]:js)r[s+"_"+o]=o==="l"?a.clone():Zu(a)};for(let s of Object.keys(n)){let[a,o,c,l]=n[s];i(s+"_01",Ve(0,l*.6,-a*e)),i(s+"_02",Ve(0,0,-o*e)),i(s+"_03",Ve(0,0,-c*e))}i("thumb_01",In().setFromAxisAngle(lt(.5,.55,.67).normalize(),13*Dn)),i("thumb_02",In().setFromAxisAngle(lt(.62,.7,.35).normalize(),12*Dn)),i("thumb_03",In().setFromAxisAngle(lt(.62,.7,.35).normalize(),16*Dn))}function $u(r,e,t,n,i,s,a=[0,0,0]){let o=(c,l)=>{r[c+"_"+e]=e==="l"?l:Zu(l)};o("clavicle",Ve(0,0,-4-.04*(90-n)).premultiply(In().setFromAxisAngle(tm,-t*.06*Dn))),o("upperarm",In().setFromAxisAngle(Ju,-t*Dn).multiply(In().setFromAxisAngle(_l,-(84-n)*Dn)).multiply(In().setFromAxisAngle(Ju,i*Dn))),o("lowerarm",Ve(0,-s,0)),o("hand",Ve(a[0],a[1],a[2]))}function Ks(r,e,t,n,i){let s=new Float32Array(n+1),a=new Float32Array((n+1)*3),o=new Map,c=new Map;for(let h=0;h<=n;h++){s[h]=t*h/n;let u=i(h%n/n),{q:d,p:f}=e.local(u.rel,u.p);f.toArray(a,h*3),d.forEach((g,b)=>{let m=o.get(b);m||o.set(b,m=new Float32Array((n+1)*4));let p=c.get(b);p&&p.dot(g)<0&&g.set(-g.x,-g.y,-g.z,-g.w),c.set(b,g),g.toArray(m,h*4)})}let l=[new ui("pelvis.position",s,a)];return o.forEach((h,u)=>l.push(new ni(u+".quaternion",s,h))),new Oi(r,t,l)}var yl={wide:.098,out:9,lead:.022};function El(r,e,t={}){let n={},i=Math.abs(e),s=r.p("thigh_l"),a=r.p("foot_l"),o=e*.04+(t.sway||0)*.006,c=-e*3.4,l=lt(o,-.0035-i*.0045,.012+(t.sway||0)*.004);n.pelvis=Ve(2.5,-e*3+(t.turn||0)*.3,c),n.spine_01=Ve(-3.5+(t.lean||0)*.3,(t.turn||0)*.25,-c*.62),n.spine_02=Ve(-1+(t.lean||0)*.3,(t.turn||0)*.25,-c*.55),n.spine_03=Ve(1.5+(t.lean||0)*.4-(t.breath||0)*.9,(t.turn||0)*.2+e*1.2,-c*.28),n.neck_01=Ve(3+(t.breath||0)*.5,e*.8,c*.16),n.Head=Ve(-3,e*.8,c*.16);for(let h of js){let u=h==="l"?1:-1,d=Math.max(0,-e*u),f=yl.out+d*6,g=lt(u*(yl.wide*(s.x/.0912)**.3+.012*d),a.y,a.z+(h==="l"?yl.lead:-yl.lead)*.5+.004);r.leg(n,l,h,g,lt(Math.sin((f+2)*Dn)*u,0,Math.cos((f+2)*Dn)),Ve(0,f*u,0));let b=(t.sway||0)*1.2,m=t.arms??1;$u(n,h,-1.5+b+2*u*(t.turn||0)*.1,11+d*1.5+m*0,16,13+3*d+b,[0,-4,-4])}return ri(n),{rel:n,p:l}}function nm(r){let e=[[0,.72],[.2,.8],[.27,-.55],[.48,-.7],[.55,.06],[.68,0],[.74,.66],[1,.72]],t=s=>{let a=0;for(;a<e.length-2&&s>e[a+1][0];)a++;let[o,c]=e[a],[l,h]=e[a+1];return c+(h-c)*pe.smootherstep(s,o,l)},n=30,i=(s,a,o)=>Math.sin(2*Math.PI*(s*o)+a);return Ks("Idle_Calm",r,n,240,s=>El(r,t(s),{breath:i(7,0,s),sway:.6*i(5,1,s)+.5*i(3,2.4,s),turn:3*i(2,.6,s)+1.6*i(3,2,s),lean:1.2*i(3,4,s)}))}function Qu(r){let e=r.length,t=i=>{let s=(i%e+e)%e,a=Math.floor(i/e);return[r[s][0]+100*a,r[s][1]]},n=i=>{let[s,a]=t(i-1),[o,c]=t(i),[l,h]=t(i+1),u=(c-a)/(o-s),d=(h-c)/(l-o);return u*d<=0?0:2*u*d/(u+d)};return i=>{let s=(i%1+1)%1*100,a=-1;for(;t(a+1)[0]<=s;)a++;let[o,c]=t(a),[l,h]=t(a+1),u=l-o,d=(s-o)/u,f=n(a)*u,g=n(a+1)*u;return(2*d**3-3*d*d+1)*c+(d**3-2*d*d+d)*f+(-2*d**3+3*d*d)*h+(d**3-d*d)*g}}var Yy=Qu([[0,24],[8,21.5],[18,11.5],[30,.5],[42,-9],[51,-13.5],[58,-10.5],[66,2],[75,16.5],[84,25],[91,26.5]]),Jy=Qu([[0,4],[6,10.5],[13,16.5],[20,15],[30,8],[39,5],[47,7.5],[54,18],[61,38],[68,56],[73,60],[79,53],[86,33],[93,10],[97,3.5]]),Zy=Qu([[0,0],[4,-4.5],[8,-5.5],[15,-.5],[25,5],[37,8.5],[45,9.5],[52,2],[58,-12],[63,-17],[70,-8],[78,0],[88,2.5],[95,1.5]]);function em(r,e,t,n=1){let i={},s=(u,d)=>Math.cos(2*Math.PI*(u*e-d)),a=-4.5*n*s(1,0),o=-3.2*n*Math.sin(2*Math.PI*(e-.03))-.8*Math.sin(2*Math.PI*(3*e)),c=.02*Math.sin(2*Math.PI*(e-.04)),l=1.1*s(2,.08);i.pelvis=Ve(4.5+l*.5,a,o),i.spine_01=Ve(-3,-a*.55,-o*.6),i.spine_02=Ve(.2-l*.3,-a*.6,-o*.42),i.spine_03=Ve(2.2,-a*.55,-o*.22),i.neck_01=Ve(1,a*.35,o*.1),i.Head=Ve(-4-l*.2,a*.35,o*.1);let h=i.pelvis;for(let u of js){let d=u==="l"?1:-1,f=u==="l"?e:e+.5,g=Yy(f)*n,b=2+Jy(f)*(.45+.55*n),m=Zy(f)*(.35+.65*n),p=Ve(0,d*4,0).multiply(Ve(-g,0,-d*2.9)),x=p.clone().multiply(Ve(b-6.4,0,d*1.2)),_=x.clone().multiply(Ve(6.4-m-.2,d*1.5,d*1.7));i["thigh_"+u]=h.clone().invert().multiply(p),i["calf_"+u]=p.clone().invert().multiply(x),i["foot_"+u]=x.clone().invert().multiply(_);let y=(f%1+1)%1*100,S=Math.max(0,b-g-m),E=pe.smoothstep(y,36,44)*(1-pe.smoothstep(y,60,68));i["ball_"+u]=Ve(-Math.min(38,S)*E*.92-4*pe.smoothstep(y,86,94)*(1-pe.smoothstep(y,97,100)));let v=f+.5,M=4+17*n*Math.cos(2*Math.PI*(v-.02))-1.5*Math.cos(4*Math.PI*v),T=21+9*n*Math.cos(2*Math.PI*(v-.09));$u(i,u,M,9.5-1.5*Math.cos(2*Math.PI*v),18+4*Math.cos(2*Math.PI*v),T,[0,-5-5*Math.cos(2*Math.PI*(v-.16)),-4])}return ri(i,1.12),{rel:i,p:lt(c,-t(i),0)}}function ed(r,e,t="Walk_Loop",n=1){let s=[];for(let o=0;o<48;o++)s.push(em(r,o/48,e,n).p.y);let a=s.map((o,c)=>{let l=0,h=0;for(let u=-3;u<=3;u++){let d=Math.exp(-u*u/4.5);l+=d*s[(c+u+48)%48],h+=d}return l/h});return Ks(t,r,1.12,48,o=>{let c=em(r,o,e,n);return c.p.y=a[Math.round(o*48)%48],c})}function td(r){let e=js.map(t=>{let n=r.p("ball_"+t),i=r.p("foot_"+t);return{s:t,heel:lt(i.x,0,i.z-.062),ball:lt(n.x,0,n.z+.004),toe:lt(n.x,.006,n.z+.09)}});return t=>{let{D:n,at:i}=r.solve(t,lt()),s=9;for(let a of e){let o=r.at.get("foot_"+a.s),c=r.at.get("ball_"+a.s),l=(h,u)=>h.clone().sub(r.P[u]).applyQuaternion(n[u]).add(i[u]).y;s=Math.min(s,l(a.heel,o),l(a.ball,o),l(a.toe,c))}return s}}function im(r){let e={};for(let t of js)$u(e,t,2,16,10,12);return ri(e),Ks("Lie_Back",r,4,2,()=>({rel:e,p:lt()}))}var Ft=(r,e,t)=>Math.sin(2*Math.PI*(r*t)+e);function sm(r){return Ks("Sit_Back",r,12,72,e=>{let t={},n=Ft(3,0,e),i=Ft(1,.7,e),s=lt(.004*i,.543-r.p("pelvis").y,-.331-r.p("pelvis").z);t.pelvis=Ve(-12,1.2*i,.5*i),t.spine_01=Ve(-2,0,0),t.spine_02=Ve(2,0,-.4*i),t.spine_03=Ve(5-1*n,1.5*i,0),t.neck_01=Ve(5+.5*n,0,0),t.Head=Ve(0,2*Ft(1,2,e),.8*i);for(let a of js){let o=a==="l"?1:-1,c=a==="l"?14:10;r.leg(t,s,a,lt(o*(a==="l"?.19:.15),r.p("foot_l").y,a==="l"?.2:.09),lt(o*.16,.6,1),Ve(0,o*c,0)),t["clavicle_"+a]=a==="l"?Ve(0,2,-5):Zu(Ve(0,2,-5));let{at:l}=r.solve(t,s),h=l[r.at.get("thigh_"+a)],u=l[r.at.get("calf_"+a)],d=h.clone().lerp(u,a==="l"?.6:.5).add(lt(o*.035,.096+.002*n,-.05)),f=Math.atan2(u.y-h.y,u.z-h.z)/Dn;r.reach(t,s,a,d,lt(o*.75,-.45,-.5),Ve(-f+6,o*-68,0).multiply(Ve(0,0,o*-2)))}return ri(t,.75),{rel:t,p:s}})}function rm(r){return Ks("Stand_Work",r,8,96,e=>{let t=El(r,.25*Ft(1,0,e),{lean:9,breath:Ft(2,0,e),turn:2.5*Ft(1,1,e)}),{rel:n,p:i}=t;n.neck_01=Ve(14+Ft(3,0,e),2*Ft(2,1,e),0),n.Head=Ve(11+1.5*Ft(2,2,e),4*Ft(2,1,e),0);for(let s of js){let a=s==="l"?1:-1,o=s==="l"?0:1.9,c=Math.max(0,Ft(3,o,e))**2,l=lt(a*(.13+.05*Ft(2,o,e)),.985+.05*c+.006*Ft(11,o,e),.34+.05*Ft(3,o+1,e));r.reach(n,i,s,l,lt(a*.55,-1,-.45),Ve(8,a*(-62+8*Ft(2,o,e)),0).multiply(Ve(a*22+9*Ft(5,o,e),0,0)))}return ri(n,1.5),t})}function am(r){return Ks("Shake",r,2,60,e=>{let t=Ft(6,0,e),n=El(r,.12*Ft(1,0,e),{lean:1,turn:-5+1.5*Ft(6,.6,e),breath:Ft(1,0,e)}),{rel:i,p:s}=n;i.neck_01=Ve(2+.5*Ft(6,1,e),4,0),i.Head=Ve(-1,5,2);let a=lt(-.1,1.285+.045*t,.3+.055*t);return r.reach(i,s,"r",a.clone().add(lt(-.085,-.035,-.045)),lt(-.95,-.75,-.3),Ve(-14,58,0).multiply(Ve(62,0,0))),r.reach(i,s,"l",a.clone().add(lt(.095,.02,-.045)),lt(.95,-.75,-.3),Ve(-14,-58,0).multiply(Ve(62,0,0))),ri(i,2,"l"),ri(i,1,"r"),n})}function om(r){return Ks("Reach",r,2,60,e=>{let t=pe.smootherstep,n=t(e,.02,.32)*(1-t(e,.56,.9)),i=t(e,.34,.54),s=El(r,.25*n,{lean:7*n*(1-.7*i),turn:9*n*(1-i)}),{rel:a,p:o}=s,{at:c}=r.solve(a,o),l=c[r.at.get("hand_r")].clone(),h=r.solve(a,o).D[r.at.get("hand_r")].clone(),u=lt(-.17,1.19,.375-.13*i),d=l.lerp(u,n).add(lt(-.05*Math.sin(Math.PI*n),0,.1*Math.sin(Math.PI*n)));return r.reach(a,o,"r",d,lt(-.5,-1,-.55),h.slerp(Ve(-6,82,0).multiply(Ve(70,0,0)),n)),a.neck_01=Ve(4*n+2,-3*n,0),a.Head=Ve(5*n-2,-4*n,0),ri(a),ri(a,1+1.3*t(e,.28,.36)*(1-t(e,.54,.62)),"r"),s})}var cm=1.07;function $y(r){r.updateMatrixWorld(!0);let e=r.skeleton.bones,t=n=>{let i=e.find(s=>s.name===n);return i?new C().setFromMatrixPosition(i.matrixWorld):new C};return{sh:t("upperarm_l"),el:t("lowerarm_l"),wr:t("hand_l"),hip:t("pelvis"),kn:t("calf_l"),an:t("foot_l"),ball:t("ball_l"),neck:t("neck_01"),sp3:t("spine_03")}}function Qy(r,e){let t=new rt;for(let n of["position","normal","color"]){let i=r.getAttribute(n),s=e.getAttribute(n),a=new Float32Array(i.count*3+s.count*3);for(let c=0;c<i.count;c++)a[c*3]=i.getX(c),a[c*3+1]=i.getY(c),a[c*3+2]=i.getZ(c);let o=i.count*3;for(let c=0;c<s.count;c++)a[o+c*3]=s.getX(c),a[o+c*3+1]=s.getY(c),a[o+c*3+2]=s.getZ(c);t.setAttribute(n,new Ge(a,3))}if(r.index&&e.index){let n=r.getAttribute("position").count;t.setIndex([...Array.from(r.index.array),...Array.from(e.index.array,i=>i+n)])}return t}var lm=()=>({lock:new C,yaw:0,w:0,down:!1,off:new C,offYaw:0,step:null}),vn=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ln=new C(0,1,0),e_=new Ue,hm=new Ue,[um,Vi,Sl,co,nd,t_,n_,dm,Tl,i_,s_,hs,us]=Array.from({length:13},()=>new C),fm=new Ce,pm=new Ce,mm=new Ce,Ys=new Ce,Wi=new Ce,Fn=new Ce,kt=new Ce,an=new Ce;function At(r,e){return hm.extractRotation(r.matrixWorld),e.setFromRotationMatrix(hm)}function gm(r,e,t){e.lengthSq()<1e-10||t.lengthSq()<1e-10||(kt.setFromUnitVectors(e.normalize(),t.normalize()),At(r,Fn),kt.multiply(Fn),r.parent?(At(r.parent,an),r.quaternion.copy(an.invert().multiply(kt))):r.quaternion.copy(kt))}var $r=class r{constructor(e,t){this.src=e;this.setLook(t)}src;root=new ot;model;body;mixer;actions=new Map;current=null;bones=new Map;look;extras=[];onDressed=null;wanted=null;setLook(e){let t=[e.bottom,e.top],n=this.src.clothes,i=this.src.looks;if(this.wanted=null,!n.has(e.body,t)||!i.has(e)){this.wanted=e;let f=()=>Promise.all([n.load(e.body,t),i.load(e)]);f().catch(f).then(()=>{this.wanted===e&&(this.setLook(e),this.root.visible=!0,this.onDressed?.())},()=>{this.wanted=null}),this.model||(this.root.visible=!1);return}let s=this.current?.getClip().name;if(this.model){let f=this.model;this.root.remove(f),this.mixer.stopAllAction(),setTimeout(()=>f.traverse(g=>{let b=g;b.isMesh&&(b.geometry.userData.own&&b.geometry.dispose(),b.material.dispose(),b.isSkinnedMesh&&b.skeleton.dispose())}),1500)}this.look=e;let a={p:this.root.position.clone(),q:this.root.quaternion.clone(),s:this.root.scale.clone()};this.root.position.set(0,0,0),this.root.quaternion.identity(),this.root.scale.set(1,1,1),this.root.updateMatrixWorld(!0);let o=ol(this.src.bodies[e.body]);this.model=o,this.root.add(o),o.updateMatrixWorld(!0);let c=null;o.traverse(f=>{let g=f;g.isSkinnedMesh&&(g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,c=g)}),this.body=c,this.body.skeleton.bones.forEach(f=>this.bones.set(f.name,f)),this.body.material=Yu(i.t(`body_${e.body}_c`),i.t(`body_${e.body}_n`),e,!1),this.face=new vl(this.body,this.bones.get("Head"),i,e),this.mouth=this.face.mouthAt(i,e.body),this.eyesMid=this.face.eyesAt(i,e.body),this.measureHand();let l=$y(this.body);for(let[f,g]of[["Head",this.headFwd],["spine_03",this.chestFwd]]){let b=this.bones.get(f);b&&g.set(0,0,1).applyQuaternion(At(b,new Ce).invert())}this.faceQ.copy(At(this.bones.get("Head"),new Ce)).invert();let h=new ae(e.sole),u=new ae(e.shoes),d=[n.wear(this.body,e.body,e.bottom,e.bottomColor,e.top),n.wear(this.body,e.body,e.top,e.topColor)];this.body.parent.add(...d),this.nets.forEach(f=>f.dispose()),this.nets=d.map(f=>f.userData.drape),n.cover(this.body,e.body,t),this.addSneakers(l,u,h);for(let f of["l","r"]){let g=this.bones.get("ball_"+f);g&&this.ballRest[f].copy(g.quaternion)}this.bones.get("Head")?.scale.setScalar(cm),this.root.position.copy(a.p),this.root.quaternion.copy(a.q),this.root.scale.copy(a.s),this.mixer=new Oa(o),this.actions.clear();for(let f of[...this.src.clips,...this.src.moves[e.body].clips])this.actions.set(f.name,this.mixer.clipAction(f));this.current=null,this.measureWalk(),this.feetReset(),this.play("Idle_Calm",0),this.mixer.update(0),this.root.updateMatrixWorld(!0),this.nets.forEach(f=>f.learn()),this.play(s||"Idle_Calm",0)}walkSpeed=.98;shortSpeed=.5;contactY=.022;standY=.0155;flatQ={l:new Ce,r:new Ce};stance={l:new C(.09,0,.2),r:new C(-.09,0,.2)};kneeFwd={l:new C(0,0,1),r:new C(0,0,1)};measureWalk(){let e=this.actions.get("Walk_Loop"),t=this.bones.get("ball_l");if(!e||!t)return;let n=e.getClip().duration,i=72,s=[],a=[];e.reset(),e.setEffectiveWeight(1),e.play(),this.root.updateMatrixWorld(!0);let o=this.root.matrixWorld.clone().invert(),c=new C,l=this.root.getWorldQuaternion(new Ce).invert(),h={l:9,r:9},u={l:0,r:0};for(let p=0;p<=i;p++){e.time=n*p/i,this.mixer.update(0),this.root.updateMatrixWorld(!0),c.setFromMatrixPosition(t.matrixWorld).applyMatrix4(o),s.push(c.y),a.push(c.z);for(let x of["l","r"]){let _=this.bones.get("ball_"+x),y=this.bones.get("foot_"+x),S=this.bones.get("thigh_"+x),E=this.bones.get("calf_"+x);if(!_||!y||!S||!E)continue;let v=new C().setFromMatrixPosition(_.matrixWorld).applyMatrix4(o);v.y<.03&&Math.abs(v.z)<h[x]&&(h[x]=Math.abs(v.z),At(y,this.flatQ[x]).premultiply(l));let M=new C().setFromMatrixPosition(S.matrixWorld),T=new C().setFromMatrixPosition(E.matrixWorld),w=new C().setFromMatrixPosition(y.matrixWorld).sub(M).normalize(),P=T.sub(M);P.addScaledVector(w,-P.dot(w)),P.length()>u[x]&&(u[x]=P.length(),this.kneeFwd[x].copy(P.normalize().applyQuaternion(At(S,new Ce).invert())))}}e.stop();let d=Math.min(...s),f=[];this.standY=d+5e-4;for(let p=1;p<=i;p++)s[p]<d+.003&&s[p-1]<d+.003&&f.push(-(a[p]-a[p-1])/(n/i));f.sort((p,x)=>p-x);let g=f.length?f[f.length>>1]:0;g>.3&&g<3&&(this.walkSpeed=g);let b=this.actions.get("Walk_Short");if(b){b.reset(),b.setEffectiveWeight(1),b.play();let p=[],x=[],_=[];for(let y=0;y<=i;y++)b.time=n*y/i,this.mixer.update(0),this.root.updateMatrixWorld(!0),c.setFromMatrixPosition(t.matrixWorld).applyMatrix4(o),p.push(c.z),x.push(c.y);for(let y=1;y<=i;y++)x[y]<d+.004&&x[y-1]<d+.004&&_.push(-(p[y]-p[y-1])/(n/i));_.sort((y,S)=>y-S),_.length&&_[_.length>>1]>.15&&(this.shortSpeed=_[_.length>>1]),b.stop()}this.contactY=d+.0065;let m=this.actions.get("Idle_Calm");if(m){m.reset(),m.setEffectiveWeight(1),m.play(),m.time=0,this.mixer.update(0),this.root.updateMatrixWorld(!0);for(let p of["l","r"]){let x=this.bones.get("ball_"+p);x&&this.stance[p].setFromMatrixPosition(x.matrixWorld).applyMatrix4(o).setY(0)}m.stop()}}footOn=0;footHold=!1;footK=0;ballRest={l:new Ce,r:new Ce};idleW=0;feet={l:lm(),r:lm()};lastRoot=new C;lastYaw=0;settleWait=0;wasHold=!1;stepping(){return!!(this.feet.l.step?.started||this.feet.r.step?.started)}feetReset(){for(let e of["l","r"]){let t=this.feet[e];t.w=0,t.down=!1,t.step=null}this.settleWait=.15}turnSteps(e,t){let n=this.root,i=n.rotation.y,s=vn(e-i);(n.position.distanceTo(this.lastRoot)>.3||Math.abs(vn(i-this.lastYaw))>.7)&&this.feetReset(),this.lastRoot.copy(n.position),this.lastYaw=i,n.updateMatrixWorld(!0),e_.copy(n.matrixWorld).invert();let a=s>0?"l":"r",o=a==="l"?"r":"l",c=t*.5;for(let[l,h]of[[a,-t*.12],[o,-t*.44]]){let u=this.stance[l].clone().applyAxisAngle(Ln,e).add(n.position);this.feet[l].step={t:h,dur:c,p0:new C,y0:0,p1:u,y1:e,lift:.06,started:!1}}}footStep(e,t,n,i,s){let a=t.step;if(a.t+=s,a.t<0)return 0;a.started||(a.started=!0,t.w>.001?(a.p0.copy(t.lock),a.y0=t.yaw):(a.p0.copy(n),a.y0=i),a.rel=a.p0.clone().sub(this.root.position).applyAxisAngle(Ln,-i),a.ry0=i);let o=Math.min(1,a.t/a.dur),c=pe.clamp((o-.12)/.76,0,1),l=c*c*(3-2*c);if(a.p1&&a.rel&&a.ry0!==void 0){let g=us.copy(a.p1).sub(this.root.position).applyAxisAngle(Ln,-a.y1),b=a.ry0+vn(a.y1-a.ry0)*l;t.lock.copy(a.rel).lerp(g,l).applyAxisAngle(Ln,b).add(this.root.position).setY(0),t.yaw=a.y0+vn(a.y1-a.y0)*l,t.w=1,t.down=!0,o>=1&&(t.step=null,this.settleWait=.06);let m=Math.sin(Math.PI*o);return a.lift*m*m}!a.p1&&this.footHold?Vi.copy(this.stance[e]).applyAxisAngle(Ln,i).add(this.root.position):Vi.copy(n);let h=a.p1?a.p1.x:Vi.x,u=a.p1?a.p1.z:Vi.z,d=a.p1?a.y1:i;t.lock.set(a.p0.x+(h-a.p0.x)*l,0,a.p0.z+(u-a.p0.z)*l),t.yaw=a.y0+vn(d-a.y0)*l,t.w=1,t.down=!0,o>=1&&(t.step=null,this.settleWait=.06);let f=Math.sin(Math.PI*o);return a.lift*f*f}stepFeet(e){this.footK+=(this.footOn-this.footK)*(1-Math.exp(-e/.22));let t=this.root,n=t.rotation.y,i=vn(n-this.lastYaw),s=t.position.distanceTo(this.lastRoot)>.3||Math.abs(i)>.7;if(this.lastRoot.copy(t.position),this.lastYaw=n,(s||this.footOn===0&&this.footK<.003)&&(this.feetReset(),this.footOn===0)){this.footK=0;return}t.updateMatrixWorld(!0),this.footHold&&!this.wasHold&&(this.settleWait=Math.max(this.settleWait,.12)),this.wasHold=this.footHold;for(let a of["l","r"]){let o=this.feet[a],c=this.bones.get("ball_"+a);if(!c)continue;let l=um.setFromMatrixPosition(c.matrixWorld),h=0,u=!1;if(o.step&&(h=this.footStep(a,o,l,n,e),u=!o.step||o.step.started),!u)if(this.footHold&&o.down||l.y+(t.position.y+this.standY-l.y)*this.idleW-t.position.y<this.contactY)!o.down&&o.w<.001?(o.lock.copy(l),o.yaw=n):o.down&&(o.yaw+=i*(this.footHold?o.step&&!o.step.started?.5:0:1)),o.down=!0,o.w=1;else{o.down&&(o.off.set(o.lock.x-l.x,0,o.lock.z-l.z),o.offYaw=vn(o.yaw-n),o.down=!1),o.w=Math.max(0,o.w-e/.4);let y=o.w*o.w*(3-2*o.w);o.lock.set(l.x+o.off.x*y,0,l.z+o.off.z*y),o.yaw=n+o.offYaw*y}let d=u?1:o.w*o.w*(3-2*o.w),f=this.idleW;if(d<.001&&h===0&&f<.001)continue;let g=this.bones.get("thigh_"+a),b=this.bones.get("calf_"+a),m=this.bones.get("foot_"+a);fm.copy(g.quaternion),pm.copy(b.quaternion),mm.copy(m.quaternion);let p=l.y+(t.position.y+this.standY-l.y)*f;o.w>.001||u?Vi.set(o.lock.x,p+h,o.lock.z):Vi.set(l.x,p+h,l.z);let x=o.w>.001||u?vn(o.yaw-n):0,_=this.sole[a];if(_.length){an.copy(t.quaternion).multiply(this.flatQ[a]),kt.copy(At(m,Ys)).slerp(an,f),Wi.setFromAxisAngle(Ln,x).multiply(kt),Fn.copy(c.quaternion).multiply(an.copy(this.ballRest[a]).invert());let y=9;_.forEach((S,E)=>{hs.copy(S).sub(c.position),E===2&&hs.applyQuaternion(Fn),y=Math.min(y,hs.applyQuaternion(Wi).y)}),Vi.y=Math.max(Vi.y,t.position.y+.001-y)}this.legIK(a,Vi,x,f),this.footK<.999&&(g.quaternion.copy(fm.slerp(g.quaternion,this.footK)),b.quaternion.copy(pm.slerp(b.quaternion,this.footK)),m.quaternion.copy(mm.slerp(m.quaternion,this.footK)),g.updateMatrixWorld(!0))}if(this.footHold&&this.footK>.8&&!this.feet.l.step&&!this.feet.r.step&&(this.settleWait-=e,this.settleWait<=0)){let a=null,o=1;for(let c of["l","r"]){let l=this.feet[c];if(!this.bones.get("ball_"+c))continue;let u=um.copy(this.stance[c]).applyAxisAngle(Ln,n).add(t.position),d=Math.max(Math.hypot(l.lock.x-u.x,l.lock.z-u.z)/.03,Math.abs(vn(l.yaw-n))/.22);d>o&&(o=d,a=c)}a&&(this.feet[a].step={t:0,dur:.46,p0:new C,y0:0,p1:null,y1:0,lift:.04,started:!1})}}legIK(e,t,n,i){let s=this.bones.get("thigh_"+e),a=this.bones.get("calf_"+e),o=this.bones.get("foot_"+e),c=this.bones.get("ball_"+e);if(!s||!a||!o||!c)return;let l=Sl.setFromMatrixPosition(s.matrixWorld),h=co.setFromMatrixPosition(a.matrixWorld),u=nd.setFromMatrixPosition(o.matrixWorld),d=t_.setFromMatrixPosition(c.matrixWorld);At(o,Ys),Wi.setFromAxisAngle(Ln,n),an.copy(this.root.quaternion).multiply(this.flatQ[e]),kt.copy(Ys).slerp(an,i);let f=n_.subVectors(d,u).applyQuaternion(Fn.copy(Ys).invert()).applyQuaternion(kt).applyQuaternion(Wi);Wi.multiply(kt);let g=dm.subVectors(t,f),b=h.distanceTo(l),m=u.distanceTo(h),p=Tl.subVectors(g,l),x=p.length();if(x<1e-4)return;let _=u.distanceTo(l),y=Math.max(8e-4,b+m-.0012-_),S=x<=_?Math.max(.08,x):_+y*(1-Math.exp(-(x-_)/y)),E=p.multiplyScalar(1/x),v=i_.copy(this.kneeFwd[e]).applyQuaternion(At(s,an));if(v.addScaledVector(E,-v.dot(E)),v.lengthSq()<1e-8){let I=this.root.rotation.y+n;v.set(Math.sin(I),0,Math.cos(I)).addScaledVector(E,-Math.sin(I)*E.x-Math.cos(I)*E.z)}v.normalize();let M=(b*b-m*m+S*S)/(2*S),T=Math.sqrt(Math.max(0,b*b-M*M)),w=s_.copy(l).addScaledVector(E,M).addScaledVector(v,T);gm(s,hs.subVectors(h,l),us.subVectors(w,l)),s.updateMatrixWorld(!0);let P=co.setFromMatrixPosition(a.matrixWorld),F=nd.setFromMatrixPosition(o.matrixWorld),k=dm.copy(l).addScaledVector(E,S);gm(a,hs.subVectors(F,P),us.subVectors(k,P)),a.updateMatrixWorld(!0),At(a,Fn),o.quaternion.copy(Fn.invert().multiply(Wi)),o.updateMatrixWorld(!0)}footCut=.06;sole={l:[],r:[]};shoes={};addSneakers(e,t,n){let i=this.body,s=this.src.clothes.shoe;if(!s)return;let a=i.geometry,o=a.getAttribute("position"),c=a.getAttribute("skinIndex"),l=a.getAttribute("skinWeight"),h=i.skeleton.bones,u=i.skeleton.boneInverses,d=S=>new C().setFromMatrixPosition(u[S].clone().invert()),f=t.r*.3+t.g*.59+t.b*.11,g=new ae("#000000"),b=new ae("#f3f1ec"),m=[t,n,f>.55?new ae("#2c4a7c"):t.clone().lerp(b,.75),f>.6?b:t.clone().lerp(b,.85),t.clone().lerp(new ae("#8d8a86"),.6).multiplyScalar(.55),t.clone().lerp(g,f>.4?.45:.3)],p=.294,x=.061,_=0;for(let S of["l","r"]){let E=h.findIndex(ie=>ie.name==="foot_"+S),v=h.findIndex(ie=>ie.name==="ball_"+S);if(E<0||v<0)continue;let M=new Set;h.forEach((ie,qe)=>{/^(foot|ball)/.test(ie.name)&&ie.name.endsWith("_"+S)&&M.add(qe)});let T=d(E),w=d(v),P=new C(w.x-T.x,0,w.z-T.z).normalize(),F=new C().crossVectors(P,Ln).normalize(),k=1/0,I=-1/0,z=new C;for(let ie=0;ie<o.count;ie++){let qe=0;for(let Rt=0;Rt<4;Rt++)M.has(c.getComponent(ie,Rt))&&(qe+=l.getComponent(ie,Rt));if(qe<.5)continue;z.fromBufferAttribute(o,ie).applyMatrix4(i.bindMatrix);let tt=(z.x-T.x)*P.x+(z.z-T.z)*P.z;k=Math.min(k,tt),I=Math.max(I,tt)}if(!isFinite(k))continue;k-=.011,I+=.013;let H=(I-k)/p,L=S==="r"?1:-1,N=(ie,qe,tt)=>new C(T.x+P.x*(k+ie*H)+F.x*tt*L*H,qe*H,T.z+P.z*(k+ie*H)+F.z*tt*L*H),U=s.getAttribute("position"),W=s.getAttribute("normal"),J=s.getAttribute("_c"),re=U.count,Ae=new Float32Array(re*3),Y=new Float32Array(re*3),ue=new Float32Array(re*3),xe=N(0,0,0),Le=this.look.bottom!=="shorts";for(let ie=0;ie<re;ie++){let qe=N(U.getX(ie),U.getY(ie),U.getZ(ie)),tt=Le?.13*pe.smoothstep(qe.y,.062,.092):0;qe.x+=(T.x-qe.x)*tt,qe.z+=(T.z+P.z*.02-qe.z)*tt,qe.toArray(Ae,ie*3),N(W.getX(ie),W.getY(ie),W.getZ(ie)).sub(xe).normalize().toArray(Y,ie*3),m[Math.min(5,Math.round(J.getX(ie)))].toArray(ue,ie*3)}let le=new rt,ke=Array.from(s.index.array);if(L<0)for(let ie=0;ie<ke.length;ie+=3){let qe=ke[ie];ke[ie]=ke[ie+1],ke[ie+1]=qe}le.setAttribute("position",new Ge(Ae,3)),le.setAttribute("normal",new Ge(Y,3)),le.setAttribute("color",new Ge(ue,3)),le.setIndex(ke),le.userData.own=!0;let ce=new Uint16Array(re*4),V=new Float32Array(re*4),ne=(w.x-T.x)*P.x+(w.z-T.z)*P.z;for(let ie=0;ie<re;ie++){let qe=pe.smoothstep((Ae[ie*3]-T.x)*P.x+(Ae[ie*3+2]-T.z)*P.z,ne-.018,ne+.03);ce[ie*4]=E,ce[ie*4+1]=v,V[ie*4]=1-qe,V[ie*4+1]=qe}le.setAttribute("skinIndex",new Ge(ce,4)),le.setAttribute("skinWeight",new Ge(V,4));let we=new ti(le,new ht({vertexColors:!0,roughness:.5}));we.bind(i.skeleton,i.bindMatrix),we.frustumCulled=!1,we.userData.toFoot=u[E].clone(),we.castShadow=we.receiveShadow=!0,i.parent.add(we),this.sole[S]=[N(.012,0,0),N(p*.7,0,.012),N(p-.012,.0085,.005)].map(ie=>ie.applyMatrix4(u[E])),this.shoes[S]=we,_=Math.max(_,x*H)}this.footCut=_;let y=i.material.userData;y.uFootCut&&(y.uFootCut.value=this.footCut),y.uSock&&(y.uSock.value=this.footCut+.075),this.shoesWorn=!0,this.floorPair&&(this.floorPair.removeFromParent(),this.floorPair.geometry.dispose(),this.floorPair=null)}shoesWorn=!0;floorPair=null;takeOffShoes(e,t=0){let n=this.shoes.l,i=this.shoes.r;if(!this.shoesWorn||!n||!i)return null;this.root.updateMatrixWorld(!0);let s=[];for(let[o,c]of[["l",n],["r",i]]){let l=this.bones.get("foot_"+o),h=this.sole[o],u=h[0].clone().applyMatrix4(l.matrixWorld),d=h[2].clone().applyMatrix4(l.matrixWorld),f=this.root.quaternion.clone().multiply(this.flatQ[o]),g=h[0].clone().applyQuaternion(f),b=h[2].clone().applyQuaternion(f),p=new Ce().setFromAxisAngle(Ln,Math.atan2(d.x-u.x,d.z-u.z)-Math.atan2(b.x-g.x,b.z-g.z)).multiply(f),x=c.geometry.clone().applyMatrix4(c.userData.toFoot).applyMatrix4(new Ue().makeRotationFromQuaternion(p));x.computeBoundingBox();let _=h[0].clone().applyQuaternion(p);x.translate(u.x-_.x,t+.002-x.boundingBox.min.y,u.z-_.z),s.push(x)}let a=new Re(Qy(s[0],s[1]),n.material);return s.forEach(o=>o.dispose()),a.castShadow=a.receiveShadow=!0,a.userData.shoes=!0,e.add(a),this.floorPair=a,this.wearShoes(!1),a}putOnShoes(){this.shoesWorn||(this.floorPair&&(this.floorPair.removeFromParent(),this.floorPair.geometry.dispose(),this.floorPair=null),this.wearShoes(!0))}wearShoes(e){this.shoesWorn=e;for(let n of[this.shoes.l,this.shoes.r])n&&(n.visible=e);let t=this.body.material.userData;t.uFootCut&&(t.uFootCut.value=e?this.footCut:-1)}play(e,t=.25,n=!1){let i=this.actions.get(e);return!i||i===this.current||(i.reset(),i.setEffectiveWeight(1),i.setLoop(n?el:zr,1/0),i.clampWhenFinished=n,i.enabled=!0,i.play(),this.actions.forEach(s=>{s!==i&&s!==this.current&&s.isRunning()&&s.getEffectiveWeight()>0&&(t>0?s.fadeOut(t):s.stop())}),this.current&&t>0?this.current.crossFadeTo(i,t,!1):this.current&&this.current.stop(),this.current=i),i}walkAt(e){let t=this.actions.get("Walk_Loop"),n=this.actions.get("Walk_Short");if(!t||!n)return;this.current!==t&&(this.play("Walk_Loop",.3),t.time=.3*t.getClip().duration),(!n.isRunning()||n.getEffectiveWeight()===0)&&(n.reset(),n.setLoop(zr,1/0),n.play(),n.fadeIn(.3));let i=pe.smoothstep(e,this.shortSpeed*.75,this.walkSpeed*.97),s=Math.max(.2,e/(this.shortSpeed+(this.walkSpeed-this.shortSpeed)*i));t.weight=Math.max(.001,i),n.weight=Math.max(.001,1-i),n.time=t.time,t.timeScale=n.timeScale=s}mix(e,t,n){let i=this.actions.get(e),s=this.actions.get(t);if(!(!i||!s)){for(let a of[i,s])a.isRunning()||(a.reset(),a.setLoop(zr,1/0),a.clampWhenFinished=!1,a.play()),a.stopFading(),a.enabled=!0;this.actions.forEach(a=>{a!==i&&a!==s&&a.isRunning()&&(a.stopFading(),a.stop())}),i.setEffectiveWeight(1-n),s.setEffectiveWeight(n),this.current=n>=.5?s:i,n<=0&&s.stop(),n>=1&&i.stop()}}relax=.85;grip=0;carry=0;reach=0;sip=0;held=null;heldTop=new C(0,.06,0);hand=null;fingers=new C(0,1,0);mouth=null;eyesMid=new C;face;nets=[];wind=null;measureHand(){let e=this.body,t=e.skeleton.bones,n=e.skeleton.boneInverses,i=S=>t.findIndex(E=>E.name===S),s=S=>{let E=i(S);return E<0?null:new C().setFromMatrixPosition(n[E].clone().invert())},a=S=>{let E=i(S),v=new Ce;return n[E].decompose(new C,v,new C),v},o=s("hand_r"),c=s("middle_01_r"),l=s("index_01_r"),h=s("pinky_01_r");if(!o||!c||!l||!h){this.hand=null;return}let u=c.clone().sub(o).normalize(),d=l.clone().sub(h).normalize(),f=new C().crossVectors(u,d).normalize();f.y>0&&f.negate();let g=o.clone().lerp(c,.78).addScaledVector(f,.033+.011),b=a("hand_r");this.fingers.copy(u).applyQuaternion(b);let m=g.clone().applyMatrix4(n[i("hand_r")]),p=new Ce().setFromUnitVectors(new C(0,1,0),d),x=b.clone().multiply(p),_=Math.sign(new C().crossVectors(d,u).dot(f))||1,y=[];for(let S of["index","middle","ring","pinky"])[72,62,40].forEach((E,v)=>{let M=`${S}_0${v+1}_r`;i(M)<0||y.push({bone:M,axis:d.clone().applyQuaternion(a(M)).normalize(),angle:_*pe.degToRad(E)})});[["thumb_01_r",18],["thumb_02_r",30],["thumb_03_r",25]].forEach(([S,E])=>{i(S)<0||y.push({bone:S,axis:u.clone().applyQuaternion(a(S)).normalize(),angle:-_*pe.degToRad(E)})}),this.hand={pos:m,quat:x,curl:y}}holdPose(e=.033){return this.hand?{pos:this.hand.pos.clone(),quat:this.hand.quat.clone(),r:e}:{pos:new C(0,.09,.04),quat:new Ce}}cigPose(){let e=this.body.skeleton.bones,t=this.body.skeleton.boneInverses,n=l=>new C().setFromMatrixPosition(t[e.findIndex(h=>h.name===l)].clone().invert()),i=n("index_02_r").lerp(n("middle_02_r"),.5),s=e.findIndex(l=>l.name==="index_01_r"),a=new Ue().makeRotationX(Math.PI).setPosition(i.x,i.y+.012,i.z).premultiply(t[s]),o=new C,c=new Ce;return a.decompose(o,c,new C),{bone:e[s],pos:o,quat:c}}tmp={a:new C,b:new C,c:new C,q:new Ce,q2:new Ce};reachToMouth(){let e=this.bones.get("upperarm_r"),t=this.bones.get("lowerarm_r"),n=this.bones.get("hand_r"),i=this.bones.get("Head");if(!e||!t||!n||!i||!this.mouth||!this.held)return;let s=Math.max(this.carry,this.reach),a=this.reach,o=[e.quaternion.clone(),t.quaternion.clone(),n.quaternion.clone()];this.root.updateMatrixWorld(!0);let c=xe=>new C().setFromMatrixPosition(xe.matrixWorld),l=xe=>xe.getWorldQuaternion(new Ce),h=new C(0,0,1).applyQuaternion(l(this.root)).setY(0).normalize(),u=i.localToWorld(this.mouth.clone()).addScaledVector(h,.012),d=c(e),f=d.clone().sub(c(this.bones.get("neck_01")||i)).setY(0).normalize(),g=d.clone().add(new C(0,-.36,0)).addScaledVector(h,.3).addScaledVector(f,-.02),b=a*a*(3-2*a),m=g.lerp(u,b),p=pe.degToRad((62+48*this.sip)*b),x=new C(0,Math.cos(p),0).addScaledVector(h,-Math.sin(p)).normalize(),_=l(this.held),y=new C(0,1,0).applyQuaternion(_),E=new Ce().setFromUnitVectors(y,x).multiply(l(n));if(this.held.userData.kind==="cig"){let xe=this.fingers.clone().applyQuaternion(E),Le=new C(0,.62,0).addScaledVector(new C(0,1,0).cross(h),.78);for(let ke of[xe,Le])ke.addScaledVector(x,-ke.dot(x)).normalize();let le=Math.atan2(new C().crossVectors(xe,Le).dot(x),xe.dot(Le));E.premultiply(new Ce().setFromAxisAngle(x,le*b))}let v=n.worldToLocal(this.held.localToWorld(this.heldTop.clone())),M=m.clone().sub(v.applyQuaternion(E)),T=c(e),w=c(t),P=c(n),F=T.distanceTo(w),k=w.distanceTo(P),I=M.clone().sub(T),z=pe.clamp(I.length(),.05,F+k-.002),H=I.normalize(),N=T.clone().sub(c(this.bones.get("neck_01")||i)).setY(0).normalize().multiplyScalar(.55).add(new C(0,-1,0)).addScaledVector(h,-.1);N.addScaledVector(H,-N.dot(H)).normalize();let U=(F*F-k*k+z*z)/(2*z),W=Math.sqrt(Math.max(0,F*F-U*U)),J=T.clone().addScaledVector(H,U).addScaledVector(N,W),re=(xe,Le,le)=>{let ke=new Ce().setFromUnitVectors(Le.normalize(),le.normalize()),ce=xe.parent?l(xe.parent):new Ce,V=ke.multiply(l(xe));xe.quaternion.copy(ce.invert().multiply(V)),xe.updateMatrixWorld(!0)};re(e,w.clone().sub(T),J.clone().sub(T));let Ae=c(t),Y=c(n);re(t,Y.clone().sub(Ae),M.clone().sub(Ae));let ue=l(t).invert();n.quaternion.copy(ue.multiply(E)),e.quaternion.copy(o[0].slerp(e.quaternion,s)),t.quaternion.copy(o[1].slerp(t.quaternion,s)),n.quaternion.copy(o[2].slerp(n.quaternion,s))}arms={l:{at:new C,pole:new C(1,-1,0),w:0,keep:"arm",handQ:null,lay:null,surf:null},r:{at:new C,pole:new C(-1,-1,0),w:0,keep:"arm",handQ:null,lay:null,surf:null}};armTo(e){let t=this.arms[e];if(t.w<.001)return;let n=this.bones.get("upperarm_"+e),i=this.bones.get("lowerarm_"+e),s=this.bones.get("hand_"+e);if(!n||!i||!s)return;let a=[n.quaternion.clone(),i.quaternion.clone(),s.quaternion.clone()],o=s.getWorldQuaternion(new Ce);n.updateMatrixWorld(!0);let c=T=>new C().setFromMatrixPosition(T.matrixWorld),l=T=>T.getWorldQuaternion(new Ce),h=c(n),u=c(i),d=c(s),f=h.distanceTo(u),g=u.distanceTo(d),b=t.at.clone().sub(h),m=pe.clamp(b.length(),.05,f+g-.004),p=b.normalize(),x=t.pole.clone().addScaledVector(p,-t.pole.dot(p)).normalize(),_=(f*f-g*g+m*m)/(2*m),y=Math.sqrt(Math.max(0,f*f-_*_)),S=h.clone().addScaledVector(p,_).addScaledVector(x,y),E=h.clone().addScaledVector(p,m),v=(T,w,P)=>{let k=new Ce().setFromUnitVectors(w.normalize(),P.normalize()).multiply(l(T));T.quaternion.copy((T.parent?l(T.parent):new Ce).invert().multiply(k)),T.updateMatrixWorld(!0)};v(n,u.clone().sub(h),S.clone().sub(h));let M=c(i);if(v(i,c(s).sub(M),E.clone().sub(M)),t.handQ?s.quaternion.copy(l(i).invert().multiply(t.handQ)):t.keep==="world"&&s.quaternion.copy(l(i).invert().multiply(o)),t.lay!==null){let T=this.bones.get("middle_01_"+e),w=this.bones.get("index_01_"+e),P=this.bones.get("pinky_01_"+e);if(T&&w&&P){s.updateMatrixWorld(!0);let F=c(s),k=c(T).sub(F).normalize(),I=k.clone().setY(0);if(I.lengthSq()>1e-4){I.normalize().setY(t.lay).normalize();let z=new Ce().setFromUnitVectors(k,I),H=c(w).sub(c(P)).applyQuaternion(z),L=H.clone().addScaledVector(I,-H.dot(I)),N=L.clone().setY(0).addScaledVector(I,-L.clone().setY(0).dot(I)),U=new Ce;L.lengthSq()>1e-6&&N.lengthSq()>1e-6&&(U=new Ce().setFromUnitVectors(L.normalize(),N.normalize()));let W=U.multiply(z).multiply(l(s));s.quaternion.copy(l(i).invert().multiply(W))}}}n.quaternion.copy(a[0].slerp(n.quaternion,t.w)),i.quaternion.copy(a[1].slerp(i.quaternion,t.w)),s.quaternion.copy(a[2].slerp(s.quaternion,t.w)),n.updateMatrixWorld(!0),t.surf!==null&&t.surf!==void 0&&this.restFingers(e,t.surf,t.w)}restFingers(e,t,n){for(let i of["thumb","index","middle","ring","pinky"]){for(let b of[1,2,3]){let m=this.bones.get(`${i}_0${b}_${e}`),p=this.rest.get(`${i}_0${b}_${e}`);m&&p&&m.quaternion.slerp(p,.85*n)}let s=this.bones.get(`${i}_01_${e}`),a=this.bones.get(`${i}_04_leaf_${e}`);if(!s||!a)continue;s.updateMatrixWorld(!0);let o=Sl.setFromMatrixPosition(s.matrixWorld),c=co.setFromMatrixPosition(a.matrixWorld),l=Tl.subVectors(c,o),h=l.length(),u=t+.011;if(h<1e-4||c.y>=u)continue;let d=Math.asin(pe.clamp(l.y/h,-1,1)),f=Math.asin(pe.clamp((u-o.y)/h,-1,1)),g=hs.set(l.z,0,-l.x);g.lengthSq()<1e-8||(g.normalize(),kt.setFromAxisAngle(g,-(f-d)*n),At(s,Fn),kt.multiply(Fn),At(s.parent,an),s.quaternion.copy(an.invert().multiply(kt)),s.updateMatrixWorld(!0))}}gazeAt=null;lookW=0;static GAZE_TAU=.2;gYaw=0;gPitch=0;gPt=new C;gRaw=new C;gVel=new C;gHas=!1;headFwd=new C(0,0,1);chestFwd=new C(0,0,1);lips(e){let t=this.bones.get("Head");return t&&this.mouth?t.localToWorld(e.copy(this.mouth)):e}headForward(e=new C){let t=this.bones.get("Head");return t?(t.updateWorldMatrix(!0,!1),e.copy(this.headFwd).applyQuaternion(At(t,new Ce)).normalize()):e.set(0,0,1)}stepGaze(e){let t=this.gazeAt&&!this.lying&&this.upright>.9?1:0;if(this.lookW+=(t-this.lookW)*(1-Math.exp(-e/.12)),this.gazeAt){if(!this.gHas)this.gPt.copy(this.gazeAt),this.gHas=!0;else{us.subVectors(this.gazeAt,this.gRaw);let p=us.lengthSq()<.06*.06;p&&this.gPt.add(us),this.gPt.lerp(this.gazeAt,1-Math.exp(-e/.1)),p&&e>0?this.gVel.lerp(us.multiplyScalar(1/e),1-Math.exp(-e/.15)):this.gVel.set(0,0,0)}this.gRaw.copy(this.gazeAt)}let n=this.bones.get("Head"),i=this.bones.get("neck_01"),s=this.bones.get("spine_03");if(!n||!i||!s)return;if(this.lookW<.002&&Math.abs(this.gYaw)<1e-4&&Math.abs(this.gPitch)<1e-4){this.gYaw=this.gPitch=0,this.gHas=!!this.gazeAt;return}s.updateMatrixWorld(!0);let a=Sl.setFromMatrixPosition(n.matrixWorld),o=co.copy(this.headFwd).applyQuaternion(At(n,Ys)),c=nd.copy(this.chestFwd).applyQuaternion(At(s,Fn)),l=Math.atan2(c.x,c.z),h=0,u=0;if(this.gHas&&this.lookW>.001){let p=Tl.subVectors(this.gPt,a).addScaledVector(this.gVel,r.GAZE_TAU),x=pe.degToRad,_=pe.clamp(vn(Math.atan2(p.x,p.z)-l),-x(70),x(70)),y=vn(Math.atan2(o.x,o.z)-l),S=pe.clamp(Math.atan2(p.y,Math.hypot(p.x,p.z)),-x(30),x(20)),E=Math.atan2(o.y,Math.hypot(o.x,o.z));h=vn(_-y)*this.lookW,u=(S-E)*this.lookW}let d=1-Math.exp(-e/r.GAZE_TAU);this.gYaw+=(h-this.gYaw)*d,this.gPitch+=(u-this.gPitch)*d;let f=hs.crossVectors(o,Ln);f.lengthSq()<1e-6&&f.set(1,0,0),f.normalize();for(let[p,x]of[[i,.4],[n,.6]])kt.setFromAxisAngle(Ln,this.gYaw*x),Wi.setFromAxisAngle(f,this.gPitch*x),kt.multiply(Wi).multiply(At(p,Fn)),At(p.parent,an),p.quaternion.copy(an.invert().multiply(kt)),p.updateMatrixWorld(!0);let g=co.copy(this.headFwd).applyQuaternion(At(n,Ys)),b=vn(Math.atan2(g.x,g.z)-l),m=pe.degToRad(70);if(Math.abs(b)>m&&Math.abs(g.y)<.7&&Math.abs(c.y)<.7){let p=pe.clamp(b-Math.sign(b)*m,-.06,.06);kt.setFromAxisAngle(Ln,-p).multiply(At(n,Fn)),At(i,an),n.quaternion.copy(an.invert().multiply(kt)),n.updateMatrixWorld(!0)}}calm=1;life=0;static tune={chinAxis:"x",chin:-.03,lookAxis:"y",look:.14,breathAxis:"x",breath:.006};lying=!1;pillow=0;asleep=0;rest=new Map;legRest=new Map;eyesShut=!1;smile=.34;talk=0;chew=0;blinkIn=2;blinkT=-1;blink(e){let t=this.face.amount;if(this.eyesShut){t.blink+=(1-t.blink)*(1-Math.exp(-e*2.5)),this.blinkT=-1;return}if(this.blinkT>=0){this.blinkT+=e;let n=this.blinkT/.21;t.blink=n<.32?pe.smoothstep(n,0,.32):n<.44?1:1-pe.smoothstep(n,.44,1),n>=1&&(this.blinkT=-1,t.blink=0,this.blinkIn=Math.random()<.18?.12:1.8+Math.random()*4);return}if(t.blink>.001){t.blink=Math.max(0,t.blink-e*1.6);return}e>0&&(this.blinkIn-=e)<=0&&(this.blinkT=0)}browT=0;express(e){let t=this.face.amount,n=this.life,i=1-Math.exp(-e*5),s=this.eyesShut?1:0,a=s?.06:pe.clamp(this.smile+.1*Math.sin(n*.21)*Math.sin(n*.083+1),0,1);t.smile+=(a-t.smile)*i*.5,(this.browT-=e)<0&&(this.browT=3+Math.random()*6);let o=s?0:Math.max(0,this.gPitch)*.9+(this.browT<.9&&this.talk>0?.35:0)+.06*Math.sin(n*.37);t.brow+=(pe.clamp(o,-.1,.8)-t.brow)*i;let c=Math.max(0,Math.sin(n*17)*.6+Math.sin(n*11.3+1.1)*.5)*(.55+.45*Math.sin(n*2.3)),l=.5-.5*Math.cos(n*2*Math.PI*1.35),h=this.talk*(.12+.85*c)+this.chew*.2*l+this.reach*.3*(this.chew>0?0:1);t.jaw+=(pe.clamp(h,0,1)-t.jaw)*(1-Math.exp(-e*22)),this.face.apply()}eyeY=0;eyeP=0;dart={y:0,p:0,t:0};stepEyes(e){let t=this.bones.get("Head");t.updateWorldMatrix(!0,!0);let n=0,i=0;if((this.dart.t-=e)<=0&&(this.dart.t=.7+Math.random()*2.2,this.dart.y=(Math.random()-.5)*.14,this.dart.p=(Math.random()-.5)*.06),!this.eyesShut){if(this.gHas&&this.lookW>.3){let a=Sl.copy(this.eyesMid).applyMatrix4(t.matrixWorld),o=kt.copy(At(t,Ys)).multiply(this.faceQ),c=Tl.subVectors(this.gRaw,a).applyQuaternion(o.invert());n=Math.atan2(c.x,c.z),i=Math.atan2(c.y,Math.hypot(c.x,c.z))}n=pe.clamp(n+this.dart.y,-.55,.55),i=pe.clamp(i+this.dart.p*.7,-.42,.3)}let s=1-Math.exp(-e/.022);this.eyeY+=(n-this.eyeY)*s,this.eyeP+=(i-this.eyeP)*s,this.face.aim(this.eyeY,this.eyeP)}faceQ=new Ce;bodyP=new C;bodyYaw=0;bodyV=0;leanF={x:0,v:0};leanS={x:0,v:0};stepBody(e){let t=this.root;if(e<=0)return;let n=t.position.x-this.bodyP.x,i=t.position.z-this.bodyP.z,s=vn(t.rotation.y-this.bodyYaw),a=Math.hypot(n,i)>.3||Math.abs(s)>.7;this.bodyP.copy(t.position),this.bodyYaw=t.rotation.y;let o=this.footOn>0&&!a&&!this.lying,c=o?(n*Math.sin(t.rotation.y)+i*Math.cos(t.rotation.y))/e:0,l=o?pe.clamp(s/e,-3,3):0,h=pe.clamp((c-this.bodyV)/.12,-2.5,2.5);this.bodyV+=(c-this.bodyV)*(1-Math.exp(-e/.12));let u=[pe.clamp(h*.05+this.bodyV*.022,-.075,.1),pe.clamp(-this.bodyV*l*.055,-.09,.09)];if([this.leanF,this.leanS].forEach((g,b)=>{let m=Math.ceil(e/.02),p=e/m;for(let x=0;x<m;x++)g.v+=((u[b]-g.x)*70-g.v*13)*p,g.x+=g.v*p}),Math.abs(this.leanF.x)+Math.abs(this.leanS.x)<1e-4)return;t.updateMatrixWorld(!0);let d=hs.set(1,0,0).applyQuaternion(t.quaternion),f=us.set(0,0,1).applyQuaternion(t.quaternion);for(let[g,b]of[["pelvis",.45],["spine_01",.35],["spine_02",.3],["neck_01",-.35],["Head",-.35]]){let m=this.bones.get(g);m&&(kt.setFromAxisAngle(d,this.leanF.x*b).multiply(Wi.setFromAxisAngle(f,this.leanS.x*b)).multiply(At(m,Fn)),At(m.parent,an),m.quaternion.copy(an.invert().multiply(kt)),m.updateMatrixWorld(!0))}}post=new Map;upright=1;update(e){if(this.blink(e),this.post.forEach((n,i)=>i.quaternion.copy(n)),this.mixer.update(e),this.post.size||this.bones.forEach(n=>this.post.set(n,new Ce)),this.post.forEach((n,i)=>n.copy(i.quaternion)),this.lying&&(this.legRest.size||this.src.bodies[this.look.body].traverse(n=>{/^(thigh|calf|foot|ball)_[lr]$/.test(n.name)&&this.legRest.set(n.name,n.quaternion.clone())}),this.legRest.forEach((n,i)=>{let s=this.bones.get(i);s&&s.quaternion.copy(n)})),this.stepBody(e),this.stepFeet(e),this.relax>0&&(this.rest.size||this.src.bodies[this.look.body].traverse(n=>{/^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(n.name)&&this.rest.set(n.name,n.quaternion.clone())}),this.src.moves[this.look.body].hand.forEach((n,i)=>{let s=this.bones.get(i);s&&s.quaternion.slerp(n,this.relax)})),this.grip>0&&this.hand)for(let n of this.hand.curl){let i=this.bones.get(n.bone);i&&i.quaternion.multiply(this.tmp.q.setFromAxisAngle(n.axis,n.angle*this.grip))}if(this.life+=e,this.lying||this.pillow>.001||this.asleep>.001){let n=new C(1,0,0),i=new C(0,1,0),s=this.bones.get("neck_01"),a=this.bones.get("Head"),o=this.bones.get("spine_03"),c=this.bones.get("spine_01");s&&s.rotateOnAxis(n,this.pillow*.55),a&&(a.rotateOnAxis(n,this.pillow*.45),a.rotateOnAxis(i,.22*this.asleep));let l=Math.sin(this.life*1.45)*(this.lying?1:0);o&&o.rotateOnAxis(n,l*.014),c&&c.rotateOnAxis(n,-l*.008)}if(this.upright+=((this.lying?0:1)-this.upright)*(1-Math.exp(-e*4)),this.calm>0&&this.upright>.001){let n=r.tune,i=this.calm*this.upright,s=this.life,a=i*(1-this.lookW),o=this.bones.get("Head"),c=this.bones.get("neck_01"),l=this.bones.get("spine_03"),h=u=>u==="x"?new C(1,0,0):u==="y"?new C(0,1,0):new C(0,0,1);l&&l.rotateOnAxis(h(n.breathAxis),Math.sin(s*1.25)*n.breath*i),c&&c.rotateOnAxis(h(n.lookAxis),(Math.sin(s*.33)*.6+Math.sin(s*.13+1.7)*.4)*n.look*a),o&&o.rotateOnAxis(h(n.chinAxis),n.chin*i)}let t=this.bones.get("Head");t&&t.scale.setScalar(cm),this.stepGaze(e),this.stepEyes(e),this.express(e),(this.carry>.001||this.reach>.001)&&this.reachToMouth(),this.armTo("l"),this.armTo("r"),this.root.updateMatrixWorld(!0),this.face.swing(e,this.wind);for(let n of this.nets)n.step(e,this.wind)}};async function wl(r){let{GLTFLoader:e}=await Promise.resolve().then(()=>(Qa(),Lp)),{MeshoptDecoder:t}=await Promise.resolve().then(()=>(eo(),Fp)),n=new e;n.setMeshoptDecoder(t);let i=await n.loadAsync(r),s=u=>u.replace(/^(F|A)__/,"");i.scene.traverse(u=>{u.name=s(u.name)});let a=u=>i.scene.children.find(d=>d.name===u),o=i.animations.map(u=>{let d=u.clone();return d.tracks.forEach(f=>{let[g,...b]=f.name.split(".");f.name=[s(g),...b].join(".")}),d}),c=u=>{let d=null;a("body_"+u).traverse(p=>{p.isSkinnedMesh&&(d=p)});let f=new Ml(d),g={};ri(g);let{q:b}=f.local(g,new C),m=new Map([...b].filter(([p])=>/^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(p)));return{clips:[nm(f),ed(f,td(f)),ed(f,td(f),"Walk_Short",.52),im(f),sm(f),rm(f),am(f),om(f)],hand:m}},l=r.includes("?")?r.slice(r.indexOf("?")):"",h=r.slice(0,r.lastIndexOf("/")+1)+"w/";return{bodies:{m:a("body_m"),f:a("body_f")},clips:o.filter(u=>u.name!=="Walk_Loop"),moves:{m:c("m"),f:c("f")},clothes:new bl(h,l),looks:new xl(h,l)}}var r_=`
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
`,Al=class{ctx=null;node=null;out=null;state="off";rpm=0;throttle=0;idle=850;redline=6500;crankT=0;limiterT=0;popUntil=0;lastThrottle=0;muted=!1;onState;async ensure(){if(this.ctx)return!0;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=new e;if(!t.audioWorklet)return!1;let n=URL.createObjectURL(new Blob([r_],{type:"application/javascript"}));try{await t.audioWorklet.addModule(n)}catch{return!1}finally{URL.revokeObjectURL(n)}let i=new AudioWorkletNode(t,"clockin-engine",{numberOfInputs:0,outputChannelCount:[2]}),s=t.createBiquadFilter();s.type="peaking",s.frequency.value=110,s.Q.value=1.4,s.gain.value=7;let a=t.createBiquadFilter();a.type="lowshelf",a.frequency.value=80,a.gain.value=5;let o=t.createDynamicsCompressor();o.threshold.value=-14,o.ratio.value=4;let c=t.createGain();c.gain.value=0,i.connect(s).connect(a).connect(o).connect(c).connect(t.destination);let l=t.createDelay(.2);l.delayTime.value=.045;let h=t.createGain();return h.gain.value=.22,o.connect(l).connect(h).connect(l),h.connect(c),this.ctx=t,this.node=i,this.out=c,!0}set(e,t){let n=this.node?.parameters.get(e);n&&this.ctx&&n.setTargetAtTime(t,this.ctx.currentTime,.015)}async start(){this.state==="off"&&await this.ensure()&&(await this.ctx.resume(),this.state="cranking",this.crankT=0,this.out.gain.setTargetAtTime(this.muted?0:.9,this.ctx.currentTime,.05),this.onState?.("cranking"))}stop(){this.state!=="off"&&(this.state="off",this.throttle=0,this.onState?.("off"))}setMuted(e){this.muted=e,this.out&&this.ctx&&this.out.gain.setTargetAtTime(e||this.state==="off"?0:.9,this.ctx.currentTime,.05)}tick(e){if(!this.node)return;let t=this.ctx.currentTime;if(this.state==="cranking")this.crankT+=e,this.set("crank",this.crankT<.9?1:0),this.rpm=this.crankT<.9?220+Math.sin(this.crankT*40)*60:1500,this.crankT>=.9&&(this.state="running",this.onState?.("running"));else if(this.state==="running"){this.set("crank",0);let n=this.idle+this.throttle*(this.redline+300-this.idle),s=this.throttle>.05?5200*(.4+this.throttle):2600;this.rpm+=Math.sign(n-this.rpm)*Math.min(Math.abs(n-this.rpm),s*e),this.rpm>=this.redline&&(this.rpm=this.redline-260,this.limiterT=.06),this.limiterT>0&&(this.limiterT-=e),this.lastThrottle>.6&&this.throttle<.1&&this.rpm>3500&&(this.popUntil=t+.9),this.lastThrottle=this.throttle}else this.set("crank",0),this.rpm=Math.max(0,this.rpm-2400*e),this.rpm<30&&this.out&&this.out.gain.setTargetAtTime(0,t,.08);this.set("rpm",this.limiterT>0?this.rpm*.4:this.rpm),this.set("load",this.state==="running"?Math.min(1,this.throttle*1.1+(this.limiterT>0?-.5:0)):0),this.set("pop",t<this.popUntil?1:0)}get popping(){return!!this.ctx&&this.ctx.currentTime<this.popUntil}dispose(){this.stop(),this.node?.disconnect(),this.ctx?.close(),this.ctx=null,this.node=null}};Yt();function Rl(r,e,t){let n=new ot,i=.22;for(let[o,c]of r.meshes){c.layers.set(1),c.userData.baked=!0;let l=o.split("|")[0];l==="wallL"&&(c.userData.wallX=-i/2),l==="wallR"&&(c.userData.wallX=e+i/2),l!=="roof"&&n.add(c)}let s=new Pt,a=(o,c,l)=>{let h=new Re(new nn(l[0]-c[0],l[1]-c[1],l[2]-c[2]),s);h.position.set((c[0]+l[0])/2,(c[1]+l[1])/2,(c[2]+l[2])/2),h.visible=!1,o&&(h.userData.id=o),n.add(h)};a(null,[-1,-.2,-1],[e+1,0,t+1]);for(let[o,[c,l]]of Object.entries(r.info.ids))a(o,c,l);return{root:n,hit:a}}function bm(r,e){let{root:i}=Rl(r,9,5.5),s={bench:{x:2.6,z:1.35,face:180,pose:"work"},kneel:{x:6.2,z:2,face:180,pose:"kneel"}},a=[{x0:1.05,x1:4.15,z0:0,z1:.95},{x0:4.45,x1:4.8,z0:0,z1:.3},{x0:4.68,x1:5.56,z0:.15,z1:1.05},{x0:5.52,x1:6.42,z0:.15,z1:1.05},{x0:5.5,x1:6.9,z0:1,z1:1.7},{x0:7.2,x1:8.9,z0:0,z1:.62},{x0:7.1,x1:8.1,z0:3.25,z1:3.95},{x0:8.4,x1:9,z0:4.65,z1:5.3}],o=new Re(new Sn(3.3,1.35),new Pt({map:r.tex.view_day,toneMapped:!1})),c=o.geometry.attributes.uv;for(let b=0;b<c.count;b++)c.setXY(b,.28+c.getX(b)*.2,.62-c.getY(b)*.4);o.position.set(7,2,-.42),o.layers.set(1),i.add(o);let l=new Pn(1024,220),h=l.ctx;h.fillStyle="#f3f4f1",h.fillRect(0,0,1024,220),h.fillStyle="#1f3d4d",h.font=ls(104),h.textAlign="center",h.textBaseline="middle",h.fillText(e||"Electronics Lab",512,92,960),h.font=ls(38,700),h.fillStyle="#3f8f8c",h.fillText("TEST LAB",512,174),l.update();let u=cs(1.72,.37,Yr(l,{rough:.5}),{x:2,y:2.32,z:.012,cast:!1});Gi(u.material),i.add(u);let d=new Pn(512,288),f=Yr(d,{emissive:!0,rough:.2});f.color.set("#101114"),Gi(f);let g=cs(.43,.25,f,{cast:!1});return g.position.set(3.55-.055,.943+.197,.45+.2222),g.userData.id="tester",i.add(g),{id:"work",root:i,spots:s,blocks:a,width:9,depth:5.5,screens:[d],lamps:[],night:!1}}function xm(r,e){let{root:i}=Rl(r,9,5.5),s={bar:{x:4.5,z:.95,face:0,pose:"shake"}},a=[{x0:1.4,x1:7.6,z0:0,z1:.46},{x0:1.7,x1:7.3,z0:1.4,z1:2.15},{x0:.2,x1:1.3,z0:0,z1:.75},{x0:7.7,x1:8.8,z0:0,z1:.75}];for(let h=0;h<6;h++)a.push({x0:2+h*.9,x1:2.5+h*.9,z0:2.3,z1:2.8});for(let[h,u]of[[1.3,4.3],[7.6,4.3]])a.push({x0:h-.4,x1:h+.4,z0:u-.4,z1:u+.4});for(let[h,u]of[[.62,3.92],[1.95,4.78],[8.32,3.98],[6.98,4.84]])a.push({x0:h-.36,x1:h+.36,z0:u-.36,z1:u+.36});let o=new Pn(1024,320),c=o.ctx;c.textAlign="center",c.textBaseline="middle",c.font=ls(150);let l=e||"The Bar";for(let[h,u]of[[70,.9],[34,1],[12,1]])c.shadowColor=`rgba(255,50,170,${u})`,c.shadowBlur=h,c.lineWidth=9,c.strokeStyle="#ff6fc4",c.strokeText(l,512,160,900);return c.shadowBlur=6,c.shadowColor="#ffd6f0",c.lineWidth=4,c.strokeStyle="#fff2fb",c.strokeText(l,512,160,900),o.update(),i.add(cs(1.5,.47,new Pt({map:o.tex,transparent:!0,toneMapped:!1,depthWrite:!1,blending:Ns}),{x:4.5,y:2.56,z:.27,cast:!1})),{id:"bar",root:i,spots:s,blocks:a,width:9,depth:5.5,screens:[],lamps:[],night:!0}}Yt();var Qr=new C(-.76,.5,.56).normalize();function a_(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function id(r,e){let t=(l,h)=>{let u=Math.sin(l*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},n=Math.floor(r),i=Math.floor(e),s=r-n,a=e-i,o=s*s*(3-2*s),c=a*a*(3-2*a);return t(n,i)*(1-o)*(1-c)+t(n+1,i)*o*(1-c)+t(n,i+1)*(1-o)*c+t(n+1,i+1)*o*c}function o_(r,e,t){let n=1/0;for(let i=0;i<r.length-1;i++){let[s,a]=r[i],[o,c]=r[i+1],l=o-s,h=c-a,u=Math.max(0,Math.min(1,((e-s)*l+(t-a)*h)/(l*l+h*h)));n=Math.min(n,Math.hypot(e-s-l*u,t-a-h*u))}return n}var vm=new Ia([[12,5.7],[13.6,5.95],[15.4,6.6],[17.3,6.9],[19,6.15],[20.6,5.05],[22.3,4.7]].map(([r,e])=>new C(r,0,e))).getPoints(48).map(r=>[r.x,r.z]),Cl={x:23.6,z:4.9,r:1.5},c_=.55,l_=[[2,.85],[2.35,1.45],[2.95,1.95],[3.65,2.3],[4.4,2.55],[5.15,2.75],[5.85,2.95],[10.6,4.95],[11,5.35],[11.45,5.7]],h_=`
attribute vec4 aP; attribute vec4 aS; attribute vec4 aC;
uniform float uTime; uniform vec3 uGu, uGv; uniform vec4 uGr; uniform vec3 uFar;
uniform sampler2D uLm; uniform float uMax; uniform vec3 uDay; uniform vec4 uMan, uStir;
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
  // they part round his legs, and nod after him
  vec2 away = foot.xz - uMan.xz; float dm = length(away) + 1e-3, by = uMan.w > 0.0 ? 1.0 - smoothstep(0.10, 0.62, dm) : 0.0, hi = min(1.0, top * 1.6);
  p.xz += away / dm * by * 0.26 * hi; p.y -= by * 0.10 * hi * hi; vec2 st = foot.xz - uStir.xy; p.xz += uStir.zw * 1.5 * exp(-dot(st, st) * 1.5) * hi;
  vec4 mvPosition = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
  float cx = mod(aS.z, 4.0), cy = floor(aS.z / 4.0); vUv = vec2((cx + position.x + 0.5) * 0.25, (cy + 1.0 - position.y) * 0.5);
  // the light that falls on the ground where it stands (read once per plant)
  vec3 q = vec3(foot.x, foot.z, 1.0); vec3 l = textureLod(uLm, vec2(dot(uGu, q), dot(uGv, q)), 1.0).rgb; float inside = step(uGr.x, foot.x) * step(foot.x, uGr.y) * step(uGr.z, foot.z) * step(foot.z, uGr.w);
  vec3 E = mix(uFar, l * l * uMax, inside); vH = position.y; vC = aC.rgb * E * uDay; vW = p;
  #include <fog_vertex>
}`,u_=`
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
}`;function d_(r,e,t){let n=new Ua,i=r.length,s=new Float32Array(i*4),a=new Float32Array(i*4),o=new Float32Array(i*4);n.setAttribute("position",new ct([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]),r.forEach((u,d)=>{s.set([u.x,u.y,u.z,t()],d*4),a.set([u.w,u.h,u.cell,u.bend],d*4),o.set([...u.c,1],d*4)}),n.setAttribute("aP",new En(s,4)),n.setAttribute("aS",new En(a,4)),n.setAttribute("aC",new En(o,4)),n.instanceCount=i;let c=e.info.groundLM??[0,0,0,0,0,0],l=new gn({vertexShader:h_,fragmentShader:u_,fog:!0,side:xt,uniforms:{...Vr.clone(Me.fog),map:{value:e.tex.flora},uTime:nt.uTime,uMan:nt.uMan,uStir:nt.uStir,uGu:{value:new C(c[0],c[1],c[2])},uGv:{value:new C(c[3],c[4],c[5])},uGr:{value:new Ke(-1.1,27.1,-1.1,13.1)},uFar:{value:new ae(1.55,1.12,.8)},uLm:{value:e.lm.garden.day},uMax:{value:e.info.dayMax},uDay:nt.uDay,uSun:{value:Qr}}});l.alphaToCoverage=!0,l.blending=Ur,l.blendSrc=fi,l.blendDst=kr,l.blendSrcAlpha=fi,l.blendDstAlpha=fi;let h=new Re(n,l);return h.frustumCulled=!1,h.layers.set(1),h.userData.baked=!0,h.raycast=()=>{},h}function ym(r){let{root:n}=Rl(r,27,12.5),i=a_(11),s={lounge:{x:8.2,z:2.4,face:0,pose:"sit"}},a=8.2,o=2.4,c=[{x0:-1,x1:13,z0:-1,z1:.32},{x0:-1,x1:.15,z0:0,z1:9},{x0:12-.15,x1:13,z0:0,z1:4.95},{x0:12-.15,x1:13,z0:6.45,z1:9},{x0:-1,x1:12+.2,z0:8.45,z1:9.1},{x0:a-1.05,x1:a+1.05,z0:o-.6,z1:o+.3},{x0:a-.45,x1:a+.45,z0:3.4,z1:4.3},{x0:5,x1:5.7,z0:.8,z1:1.5}];for(let[T,w]of[[6.5,1.65],[9.9,1.65],[6.5,4.55],[9.9,4.55]])c.push({x0:T-.16,x1:T+.16,z0:w-.16,z1:w+.16});for(let[T,w]of[[10.62,2],[10.62,2.62],[2.8,.62],[3.2,.62],[1.1,.62]])c.push({x0:T-.3,x1:T+.3,z0:w-.3,z1:w+.3});let l=new ot;l.name="pergola-roof",l.userData.area={x0:6.25,x1:10.15,z0:1.4,z1:4.8};for(let[T,w]of r.meshes)T.startsWith("roof|")&&l.add(w);n.add(l);let h=[],u=(T,w,P)=>o_(vm,T,w)>c_+P&&Math.hypot(T-Cl.x,w-Cl.z)>Cl.r+P,d=(T,w)=>T>6.05&&T<10.35&&w>1.2&&w<5||l_.some(([P,F])=>Math.hypot(P-T,(F-w)*1.2)<.3),f=(T,w)=>[T*(.92+w*.2),T,T*(.88-w*.22)];for(let T=0;T<7600;){let w=i()<.2,P=w&&i()<.5?i()<.5?.05+i()*.2:11.75+i()*.25:i()*12,F=w?.12+i()*(i()<.5?.25:8.2):.15+i()*8.3;if(d(P,F))continue;let k=(w?.1:.046)+i()*.04,I=.5+i()*.3;h.push({x:P,z:F,y:0,w:k*(1.5+i()*.6),h:k,cell:6,c:f(I,id(P*.7,F*.7)),bend:.6}),T++}let g=(T,w,P)=>{let F=id(T*.32+7,w*.32),k=i()<.2?Math.floor(i()*6):Math.min(5,Math.floor(F*6.2)),I=(.2+i()*.24)*P,z=.85+i()*.35;if(k===5){let L=(.3+i()*.16)*P;h.push({x:T,z:w,y:0,w:L,h:L,cell:5,c:[z,z,z],bend:.5});return}let H=[.105,.085,.075,.062,.1][k]*(.8+i()*.5)*P;h.push({x:T,z:w,y:I-H*.5,w:H,h:H,cell:k,c:[z,z,z],bend:.5}),h.push({x:T,z:w,y:0,w:.16*P,h:I*1.02,cell:6,c:f(.62+i()*.3,.3),bend:.5})},b=(T,w)=>u(T,w,0);for(let T=0;T<9400;){let w=12.35+i()*15.6,P=-5.6+i()*18.4;u(w,P,.06)&&(g(w,P,1),T++)}for(let T=0;T<9200;){let w=12.3+i()*15.8,P=-5.8+i()*18.8;if(!b(w,P))continue;let F=!u(w,P,.3),k=i()<.16&&!F,I=(F?.1:k?.36:.19)+i()*.15;h.push({x:w,z:P,y:0,w:I*(k?.8:1.25),h:I,cell:k?7:6,c:f(.72+i()*.45,.3+id(w*.4,P*.4)*.8),bend:.6}),T++}for(let T=0;T<1500;T++){let w=-1+i()*13.4,P=8.45+Math.pow(i(),.8)*1.5,F=.62+(P-8.45)*.3;if(i()<.5)g(w,P,F);else{let k=(.13+i()*.12)*(.8+F*.4);h.push({x:w,z:P,y:0,w:k*1.3,h:k,cell:i()<.12?7:6,c:f(.62+i()*.4,.3+i()*.4),bend:.5})}}for(let T=0;T<1300;T++){let w=-2+i()*14.4,P=9.9+i()*5;if(i()<.45)g(w,P,1.05);else{let F=.2+i()*.2;h.push({x:w,z:P,y:0,w:F*1.3,h:F,cell:i()<.2?7:6,c:f(.7+i()*.4,.4+i()*.5),bend:.5})}}for(let T=0;T<2600;T++){let w=-3+i()*34,P=12.3+Math.pow(i(),1.7)*11;if(i()<.6)g(w,P,1.05+i()*.3);else{let F=.24+i()*.2;h.push({x:w,z:P,y:0,w:F*1.35,h:F,cell:i()<.2?7:6,c:f(.7+i()*.4,.4+i()*.5),bend:.5})}}for(let T=0;T<2300;T++){let w=i()<.84,P=w?27.6+Math.pow(i(),1.4)*34:-1.6-i()*14,F=-5.6+i()*19.5,k=w?1.1+(P-27.6)*.035:1.4;if(i()<.58)g(P,F,k);else{let I=(.26+i()*.24)*k;h.push({x:P,z:F,y:0,w:I*1.4,h:I,cell:i()<.2?7:6,c:f(.72+i()*.4,.4+i()*.5),bend:.45})}}for(let T=0;T<7600;){let w=i(),P=-16+i()*78,F=w<.8?-5-Math.pow(i(),1.25)*46:13+i()*14;if(P<28&&P>12&&F>-5.6&&F<13.1||P<12.2&&P>-1&&F>-7.4&&F<13.1)continue;let k=Math.min(1,Math.max(0,(-F-6)/40));if(i()<.55)g(P,F,1.4+i()*.8+k*1.3);else{let I=(.35+i()*.35)*(1+k*1.2);h.push({x:P,z:F,y:0,w:I*1.8,h:I,cell:i()<.25?7:6,c:f(.75+i()*.4,.5+i()*.5),bend:.35})}T++}n.add(d_(h,r,i)),n.userData.fieldPath=vm,n.userData.clearing=Cl;let m=160,p=pe.degToRad(-12),x=pe.degToRad(78),_=new li(m,64,24,0,Math.PI*2,Math.PI/2-x,x-p),y=_.attributes.position,S=_.attributes.uv;for(let T=0;T<y.count;T++){let w=y.getX(T),P=y.getY(T),F=y.getZ(T);S.setY(T,1-(Math.asin(pe.clamp(P/m,-1,1))-p)/(x-p));let k=Math.atan2(w,-F)/(Math.PI*2)+.5,I=T%65;(I===0||I===64)&&(k=(Math.round(k),k)),S.setX(T,k)}for(let T=0;T*65<y.count;T++)for(let w=1;w<65;w++){let P=S.getX(T*65+w-1),F=S.getX(T*65+w);for(;F-P>.5;)F-=1;for(;P-F>.5;)F+=1;S.setX(T*65+w,F)}r.tex.pano.wrapS=jt;let E=new Re(_,new Pt({map:r.tex.pano,side:Bt,fog:!1,toneMapped:!1,depthWrite:!1}));E.position.set(13,-8.5,5),E.renderOrder=-1,E.layers.set(1),E.userData.baked=!0,E.raycast=()=>{},n.add(E);let v=new ya("#f3cda6",26,120);return n.traverse(T=>{T.matrixAutoUpdate=T===n,(!T.userData.baked||T===E)&&T.updateMatrix()}),n.updateMatrixWorld(!0),{id:"garden",root:n,spots:s,blocks:c,width:26.6,depth:12.4,screens:[],lamps:[],night:!1,fog:v,mask:(T,w)=>T>12+.25&&u(T,w,-.12)}}var qi={more:{}};async function f_(r){let e=r.includes("?")?r.slice(r.indexOf("?")):"",t=r.slice(0,r.lastIndexOf("/")+1),n=await Vu(t,"home",["home","garage"],e);await Promise.all([...["view_day","view_dusk","view_night","crumple","duvet","fabric"].map(async s=>{n.tex[s]=await as(`${t}tex/${s}.webp${e}`,s!=="crumple",!s.startsWith("view"),4)})]);let i=await Promise.all(["env_day","env_night"].map(s=>as(`${t}${s}.webp${e}`,!1,!1,1)));for(let s of i)s.wrapS=jt;return n.env=[i[0],i[1]],n.own.push(...i),n}function _m(r,e){let t=r.includes("?")?r.slice(r.indexOf("?")):"",n=r.slice(0,r.lastIndexOf("/")+1);return qi.more[e]||=Gp(n,e,t,e==="garden"?["pano","flora"]:e==="work"?["view_day"]:[],e==="garden"?.8:.5).catch(i=>{throw delete qi.more[e],new Error(e+": "+(i?.message||i))})}function sd(r,e,t){qi.home||=f_(r).catch(i=>{throw qi.home=void 0,new Error("home: "+(i?.message||i))}),qi.people||=wl(e).catch(i=>{throw qi.people=void 0,new Error("people: "+(i?.message||i))});let n=t?qi.people.then(async i=>(await Promise.all([i.clothes.load(t.body,[t.bottom,t.top]),i.looks.load(t)]),i)):qi.people;return Promise.all([n,qi.home])}var Mm=()=>Math.min(2,window.devicePixelRatio||1),Em=new Set(["Idle_Calm","Reach","Stand_Work","Shake"]),Nn=.2,lo=class{cols;rows;block;solid;constructor(e,t,n,i=[],s){this.cols=Math.ceil((e+.2)/Nn),this.rows=Math.ceil(t/Nn),this.block=new Uint8Array(this.cols*this.rows),this.solid=[...n,...i];let a=.22,o=(c,l,h,u)=>{for(let d=0;d<this.rows;d++)for(let f=0;f<this.cols;f++){let g=(f+.5)*Nn,b=(d+.5)*Nn;g>c-a&&g<l+a&&b>h-a&&b<u+a&&(this.block[d*this.cols+f]=1)}};for(let c of n)o(c.x0,c.x1,c.z0,c.z1);for(let c of i)o(c.x0,c.x1,c.z0,c.z1);if(s)for(let c=0;c<this.rows;c++)for(let l=0;l<this.cols;l++)s((l+.5)*Nn,(c+.5)*Nn)&&(this.block[c*this.cols+l]=1);o(-1,e+1,-1,.05),o(-1,e+1,t-.2,t+1),o(-1,.1,-1,t+1),o(e-.1,e+1,-1,t+1)}cell(e,t){return[Math.max(0,Math.min(this.cols-1,Math.floor(e/Nn))),Math.max(0,Math.min(this.rows-1,Math.floor(t/Nn)))]}free(e,t){return e>=0&&t>=0&&e<this.cols&&t<this.rows&&!this.block[t*this.cols+e]}nearestFree(e,t,n=e,i=t){let[s,a]=this.cell(e,t);if(this.free(s,a))return[s,a];let o=[s,a],c=1/0;for(let l=-11;l<=11;l++)for(let h=-11;h<=11;h++){if(!this.free(s+h,a+l))continue;let u=(s+h+.5)*Nn,d=(a+l+.5)*Nn,f=Math.hypot(u-e,d-t)+.3*Math.hypot(u-n,d-i);f<c&&(c=f,o=[s+h,a+l])}return o}clear(e,t,n,i){let s=Math.hypot(n-e,i-t),a=Math.ceil(s/.05);for(let o=0;o<=a;o++){let c=o/Math.max(1,a),l=e+(n-e)*c,h=t+(i-t)*c,u=Math.min(c,1-c)*s;if(this.free(...this.cell(l,h)))continue;if(u>.8)return!1;let d=u<.35?.03:.15;if(this.solid.some(f=>l>f.x0-d&&l<f.x1+d&&h>f.z0-d&&h<f.z1+d))return!1}return!0}line(e,t,n,i){let s=Math.ceil(Math.hypot(n-e,i-t)/(Nn*.5));for(let a=0;a<=s;a++){let o=a/Math.max(1,s),[c,l]=this.cell(e+(n-e)*o,t+(i-t)*o);if(!this.free(c,l))return!1}return!0}path(e,t,n,i){if(this.clear(e,t,n,i))return[new _e(n,i)];let[s,a]=this.nearestFree(e,t,n,i),[o,c]=this.nearestFree(n,i,e,t),l=this.cols*this.rows,h=new Float32Array(l).fill(1/0),u=new Int32Array(l).fill(-1),d=[],f=a*this.cols+s,g=c*this.cols+o,b=E=>Math.hypot(E%this.cols-o,Math.floor(E/this.cols)-c),m=new Float32Array(l).fill(1/0);h[f]=0,m[f]=b(f),d.push(f);let p=new Uint8Array(l);for(;d.length;){let E=0;for(let w=1;w<d.length;w++)m[d[w]]<m[d[E]]&&(E=w);let v=d.splice(E,1)[0];if(v===g)break;p[v]=1;let M=v%this.cols,T=Math.floor(v/this.cols);for(let w=-1;w<=1;w++)for(let P=-1;P<=1;P++){if(!w&&!P)continue;let F=M+P,k=T+w;if(!this.free(F,k)||w&&P&&(!this.free(M+P,T)||!this.free(M,T+w)))continue;let I=k*this.cols+F;if(p[I])continue;let z=h[v]+(w&&P?1.414:1);z<h[I]&&(h[I]=z,m[I]=z+b(I),u[I]=v,d.includes(I)||d.push(I))}}if(u[g]===-1&&g!==f)return[new _e(n,i)];let x=[];for(let E=g;E!==-1;E=u[E])x.unshift(new _e((E%this.cols+.5)*Nn,(Math.floor(E/this.cols)+.5)*Nn));x.push(new _e(n,i));let _=[],y=new _e(e,t),S=0;for(;S<x.length;){let E=x.length-1;for(;E>S&&!this.line(y.x,y.y,x[E].x,x[E].y)&&!(E===x.length-1&&this.clear(y.x,y.y,n,i));)E--;_.push(x[E]),y=x[E],S=E+1}return _}},Pl=class r{constructor(e,t,n,i,s={}){this.canvas=e;this.people=t;this.baked=n;try{this.renderer=new Xr({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch(g){let b=!0;try{let m=e.getContext("webgl2");b=!m||m.isContextLost()}catch{}throw new Error((b?"gpu-stuck ":"")+"webgl: "+(g?.message||g))}e.addEventListener("webglcontextlost",g=>{g.preventDefault(),this.stop(),this.disposed||this.onEvent?.({type:"lost"})}),e.addEventListener("webglcontextrestored",()=>{this.disposed||(this.onEvent?.({type:"restored"}),this.start())}),this.mark("gl"),this.quality=s.safe||s.low?0:2,this.renderer.setPixelRatio(s.safe?1:s.low?1.25:Mm()),this.renderer.shadowMap.enabled=!s.safe,this.renderer.shadowMap.type=Lr,this.renderer.toneMapping=ks,this.renderer.outputColorSpace=at,this.backdrop(!!s.dark),this.hemi=new Ps("#fff6ea","#9c8fb5",s.safe?1.5:s.lite?1.25:.7),this.scene.add(this.hemi),this.sun=new Vn("#fff1dc",2.6),this.sun.castShadow=!s.safe;let a=s.low||Jr?1024:2048;this.sun.shadow.mapSize.set(a,a),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,Object.assign(this.sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:40}),this.sun.shadow.radius=4,this.scene.add(this.sun,this.sun.target),this.fill=new Vn("#dfe6ff",.5),this.fill.position.set(6,4,14),this.scene.add(this.fill),this.rim=new Vn("#d9ccff",.9),this.rim.position.set(0,7,-8),this.scene.add(this.rim,this.rim.target),this.house=Jp(n),no(n,!0,[0,0,-.1],[11.5,3.2,7.5],[5.7,1.4,3]),this.scene.add(this.house.root),this.collectWalls(this.house.root);let o=this.house.spots.doorA.z;this.nav=new lo(Xn,Cn,this.house.blocks,[{x0:Rn,x1:wt,z0:-1,z1:o-.42},{x0:Rn,x1:wt,z0:o+.42,z1:Cn+1}]),this.places.home={root:this.house.root,spots:this.house.spots,width:Xn,nav:this.nav,screens:[this.house.tv,this.house.monitor,this.house.wallscreen],night:!1},this.house.root.traverse(g=>{g.name==="fish"&&this.fish.push(g)});for(let g of this.house.bed.pillows)g.geometry.userData.fine||(g.geometry.dispose(),g.geometry=ml());this.house.root.updateMatrixWorld(!0),this.house.root.traverse(g=>{let b=g,m=b.material;if(!(!b.isMesh||!m))for(let[p,x]of[[this.house.tv.tex,this.gz.tv],[this.house.monitor.tex,this.gz.mon]])(m.map===p||m.emissiveMap===p)&&new Kt().setFromObject(b).getCenter(x)}),this.camera.layers.enable(1),this.quilt=new pl(this.house.bed,.66,n),this.quilt.mesh.userData.id="bed",this.house.root.add(this.quilt.mesh),this.screens=this.places.home.screens,this.carBase.copy(this.house.car.position);for(let g of[-.45,.45]){let b=new Is("#fff3d6",0,7,.5,.6,1.2);b.position.set(this.house.car.position.x+2,.65,this.house.car.position.z+g),b.target.position.set(b.position.x+4,.1,b.position.z),this.scene.add(b,b.target),this.headlights.push(b)}this.avatar=new $r(t,i),this.avatar.onDressed=()=>to(this.avatar.root),this.avatar.root.position.set(4.3,0,3.4),to(this.avatar.root),this.scene.add(this.avatar.root),this.avatar.play("Idle_Calm",0);let c=document.createElement("canvas");c.width=c.height=64;let l=c.getContext("2d"),h=l.createRadialGradient(32,32,2,32,32,30);h.addColorStop(0,"rgba(230,230,240,0.9)"),h.addColorStop(1,"rgba(230,230,240,0)"),l.fillStyle=h,l.fillRect(0,0,64,64),this.puffMat=new Di({map:new zn(c),transparent:!0,depthWrite:!1});let u=document.createElement("canvas");u.width=u.height=64;let d=u.getContext("2d");d&&(d.font="900 52px Rubik, system-ui, sans-serif",d.textAlign="center",d.textBaseline="middle",d.lineWidth=8,d.strokeStyle="#3b3552",d.strokeText("z",32,34),d.fillStyle="#ffffff",d.fillText("z",32,34));let f=new zn(u);f.colorSpace=at,this.zMat=new Di({map:f,transparent:!0,depthWrite:!1}),this.engine.onState=g=>this.onEvent?.({type:"engine",state:g}),this.applyTime(),this.mark("built")}canvas;people;baked;renderer;scene=new Ii;camera=new It(30,1,.3,420);house;avatar;nav;engine=new Al;onEvent;onScreens;raf=0;last=0;w=1;h=1;t=0;path=[];goal=null;activity="idle";zoom=1;yaw=0;pitch=pe.degToRad(34);yawS=0;pitchS=pe.degToRad(34);spanT=-1;spanS=-1;camZ=Cn*.48;fade=[];orbit(e,t){this.yaw=pe.clamp(this.yaw-e*.0085,-1.95,1.95),this.pitchT=null,this.pitch=pe.clamp(this.pitch+t*.005,pe.degToRad(this.placeId==="garden"?8:14),pe.degToRad(72))}pinch(e){if(!(e>0))return;let t=this.width+1.5;this.spanT=pe.clamp((this.spanT>0?this.spanT:4.8)/e,1.5,t)}viewAll(e){this.yaw=0;let t=this.placeId==="garden";this.pitchT=null,e||(this.gardenPart=-1),this.pitch=pe.degToRad(t?e?24:10:34),this.spanT=e?t?15.5:this.width+1.5:Math.min(4.8,this.width+.6),this.zoom=e?0:1}collectWalls(e){for(let t of this.fade){let n=t.mesh.userData.origMats;t.mesh.material=n.length===1?n[0]:n}this.fade=[],e.traverse(t=>{let n=t;if(!n.isMesh||typeof n.userData.wallX!="number")return;let i=Array.isArray(n.material)?n.material:[n.material];n.userData.origMats=i;let s=i.map(a=>a.clone());n.material=s.length===1?s[0]:s,this.fade.push({mesh:n,x:n.userData.wallX,mats:s,a:1})})}camX=5;camZoom=1;sun;hemi;fill;rim;puffs=[];puffMat;zMat;headlights=[];carBase=new C;prop=null;drinkT=0;quilt;bg=new ae("#ede7ff");hourOverride=null;placeId="home";present=!0;places={};width=Xn;screens=[];nextSwap=0;fish=[];autopilot=!0;idleSince=0;focusX=null;lastAct="idle";focus(e){this.focusX=e}setMuted(e){this.engine.setMuted(e)}smoke(){if(this.seated()){this.after(this.stand(),()=>this.smoke());return}let e=this.house.spots.smoke,t=this.avatar.root.position;if(this.placeId==="home"&&Math.hypot(t.x-e.x,t.z-e.z)>.4){this.doAt("smoke","smoke");return}this.startSmoke()}startSmoke(){this.leaveActivity(),this.path=[],this.goal=null,this.activity="smoke",this.avatar.play("Idle_Calm",.3),this.setProp("cig"),this.drinkT=-1.2,this.after(24,()=>{this.activity==="smoke"&&this.stand()})}dance(){if(this.seated()){this.after(this.stand(),()=>this.dance());return}this.leaveActivity(),this.path=[],this.goal=null,this.activity="dance",this.avatar.play("Dance_Loop",.3),this.after(12,()=>{this.activity==="dance"&&this.stand()})}seated(){return this.activity==="sit"||this.activity==="tv"||this.activity==="eat"||this.activity==="type"||this.activity==="sleep"}stand(){if(this.activity==="sleep")return this.getUp();let e=this.seated(),t=this.seatSpot;if(this.seatSpot=null,this.leaveActivity(),this.activity="idle",!e)return this.avatar.play("Idle_Calm",.35),0;let n=this.avatar.root,i=n.rotation.y,s=0;t?.seat&&t.pull&&(s=.6,this.moveSeat(t,!0,s),this.settleTo(n.position.x-Math.sin(i)*t.pull,n.position.z-Math.cos(i)*t.pull,i,s));let a=this.avatar.actions.get("Sitting_Exit"),o=a?Math.max(.5,a.getClip().duration-.2):.8;return this.after(s,()=>{this.activity==="idle"&&(this.avatar.play("Sitting_Exit",.3,!0),this.settleTo(n.position.x+Math.sin(i)*.22,n.position.z+Math.cos(i)*.22,i,o))}),this.busyUntil=this.t+s+o,this.after(s+o,()=>{this.activity==="idle"&&this.avatar.play("Idle_Calm",.4)}),s+o}seatSpot=null;seatMoves=[];moveSeat(e,t,n){let i=e.seat;if(i.userData.home||(i.userData.home=i.position.clone()),i.userData.ry0===void 0&&(i.userData.ry0=i.rotation.y),!!i.userData.out===t&&!this.seatMoves.some(c=>c.o===i))return;let s=i.userData.home,a=e.face*Math.PI/180,o=t?e.pull:0;this.seatMoves=this.seatMoves.filter(c=>c.o!==i),this.seatMoves.push({o:i,fx:i.position.x,fz:i.position.z,tx:s.x-Math.sin(a)*o,tz:s.z-Math.cos(a)*o,t:0,dur:n,spin:t?.16:-.12}),i.userData.out=t}seatOut(e){let t=e.face*Math.PI/180,n=e.pull||0;return{x:e.x-Math.sin(t)*n,z:e.z-Math.cos(t)*n}}static SIT_OFF=new C(0,.542,-.33);static LIE_OFF=new C(0,.949,-.043);bedMove=null;bedEnds(){let e=this.house.bed,t=this.house.spots.sleep,n=new C(t.x,e.top+.13,t.z+1.6),i=new Ce().setFromEuler(new un(-Math.PI/2,0,0)),s=n.z-.949,a=new C(e.x1+.13,0,s),o=new Ce().setFromEuler(new un(0,Math.PI/2,0));return{lieRoot:n,lieQ:i,sitRoot:a,sitQ:o}}bedPose(e){let{lieRoot:t,lieQ:n,sitRoot:i,sitQ:s}=this.bedEnds(),a=(m,p,x)=>{let _=pe.clamp((x-m)/(p-m),0,1);return _*_*(3-2*_)},o=1.05,c=-o*a(0,.35,e)-(Math.PI/2-o)*a(.35,1,e),l=Math.PI/2*(1-a(.3,.8,e)),h=.5*a(0,.35,e)+.5*a(.35,.95,e),u=new Ce().setFromEuler(new un(0,l,0)).multiply(new Ce().setFromEuler(new un(c,0,0))),d=r.SIT_OFF.clone().lerp(r.LIE_OFF,h),f=i.clone().add(r.SIT_OFF.clone().applyQuaternion(s)),g=t.clone().add(r.LIE_OFF.clone().applyQuaternion(n));return{root:f.lerp(g,a(.3,1,e)).sub(d.applyQuaternion(u)),q:u,w:h}}lieDown(){this.bedMove={t:0,dur:2.3,dir:1,then:()=>{let e=this.avatar.root,{lieRoot:t,lieQ:n}=this.bedEnds();e.position.copy(t),e.quaternion.copy(n),this.avatar.lying=!0,this.after(.9,()=>{this.activity!=="sleep"||!this.avatar.lying||(this.quilt.drape(this.skinPoints()),this.quilt.setTop(this.quiltLine(),.035))})}}}quiltLine(){let e=c=>{let l=this.avatar.bones.get(c);return l?l.getWorldPosition(new C):null};this.avatar.root.updateMatrixWorld(!0);let t=e("upperarm_l"),n=e("upperarm_r"),i=e("spine_02"),s=e("spine_01");if(!t||!n||!i||!s)return this.house.spots.sleep.z+.4;let a=(t.z+n.z)/2+.09,o=i.z+(s.z-i.z)*.3;return(a+o)/2}dent={at:new C,d:0,cur:0,t:0,idx:null};headContact(e){let t=this.avatar.body,n=this.dent;if(!n.idx){let s=t.geometry.attributes.skinIndex,a=t.geometry.attributes.skinWeight,o=t.skeleton.bones.findIndex(c=>c.name==="Head");n.idx=[];for(let c=0;c<s.count;c++){let l=0,h=0;for(let u=0;u<4;u++){let d=a.getComponent(c,u);d>h&&(h=d,l=s.getComponent(c,u))}l===o&&n.idx.push(c)}}t.updateMatrixWorld(!0),t.skeleton.update();let i=new C;e.set(0,9,0);for(let s of n.idx)t.getVertexPosition(s,i),i.applyMatrix4(t.matrixWorld),i.y<e.y&&e.copy(i);return e.y<9}stepDent(e,t){let n=this.dent,i=this.house.bed.pillows[1];if(n.t-=e,t&&this.avatar.asleep<.985&&n.t<=0){n.t=.25;let s=new C;if(this.headContact(s)){Zr(i,null);let a=Yp(i,s.x,s.z,!0);a!==null&&(n.at.copy(s),n.d=pe.clamp(a-s.y,.02,.04))}}if(t||(n.d=0),Math.abs(n.d-n.cur)<4e-4){n.cur!==n.d&&(n.cur=n.d,n.d>0?Zr(i,n.at,n.cur):Zr(i,null));return}n.cur+=(n.d-n.cur)*(1-Math.exp(-e*4)),Zr(i,n.at,n.cur)}getUp(){let e=this.avatar.lying||this.bedMove!==null;return this.quilt.setTop(1.72,.07),e?(this.after(.45,()=>{this.avatar.lying=!1,this.bedMove={t:0,dur:2,dir:-1,then:()=>{this.quilt.drape(null),this.avatar.putOnShoes(),this.activity="sit",this.stand()}}}),this.activity="sleep",this.busyUntil=this.t+.45+2+1.4,.45+2+1.4):(this.activity="sit",this.avatar.putOnShoes(),this.stand())}skinPoints(){this.avatar.root.updateMatrixWorld(!0);let e=new C,t=[];return this.avatar.root.traverse(n=>{let i=n;if(!i.isMesh||!i.visible||/hair/i.test(i.name))return;let s=i.geometry.attributes.position,a=i.isSkinnedMesh?i:null;a&&a.skeleton.update();for(let o=0;o<s.count;o+=2)a?a.getVertexPosition(o,e):e.fromBufferAttribute(s,o),e.applyMatrix4(i.matrixWorld),t.push(e.x,e.y+.008,e.z)}),t}settle=null;busyUntil=0;walkV=0;settleTo(e,t,n,i){let s=this.avatar.root;this.settle={fx:s.position.x,fz:s.position.z,fr:s.rotation.y,tx:e,tz:t,tr:n,t:0,dur:i}}quality=2;setLow(e){this.setQuality(e?Math.min(this.quality,0):2)}setQuality(e){e!==this.quality&&(this.quality=e,this.renderer.setPixelRatio(Math.min(Mm(),[1.25,1.6,2][e])),this.resize(this.w,this.h))}slow=0;fps=60;frames=0;fpsT=0;setUnlocked(e){this.house.setUnlocked(e);let t=this.house.spots.doorA.z,n=new lo(Xn,Cn,[...this.house.blocks,...this.house.unlockBlocks()],[{x0:Rn,x1:wt,z0:-1,z1:t-.42},{x0:Rn,x1:wt,z0:t+.42,z1:Cn+1}]);this.places.home.nav=n,this.placeId==="home"&&(this.nav=n)}timers=[];after(e,t){this.timers.push({at:this.t+e,fn:t})}born=performance.now();mark(e){try{localStorage.setItem("world.stage",`${e}@${((performance.now()-this.born)/1e3).toFixed(1)}s`)}catch{}}ran=0;static async create(e,t,n,i={}){let[s,a]=await sd(n.home,n.people,t);try{let o=new r(e,s,a,t,i);return o.homeUrl=n.home,o}catch(o){throw new Error("scene: "+(o?.message||o))}}resize(e,t){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setLook(e){let t=this.avatar.current?.getClip().name;this.avatar.setLook(e),to(this.avatar.root),t&&this.avatar.play(t,0)}setDark(e){this.backdrop(e)}bgDark=null;backdrop(e){if(this.bgDark===e)return;this.bgDark=e;let t=document.createElement("canvas");t.width=96,t.height=160;let n=t.getContext("2d");if(this.scene.background?.dispose?.(),!n){this.scene.background=this.bg.set(e?"#120d33":"#ede7ff");return}n.fillStyle=e?"#120d33":"#ede7ff",n.fillRect(0,0,96,160);let i=n.createRadialGradient(48,76,4,48,80,80);i.addColorStop(0,e?"rgba(74,60,150,0.85)":"rgba(255,252,246,0.95)"),i.addColorStop(.55,e?"rgba(44,34,104,0.45)":"rgba(250,244,250,0.55)"),i.addColorStop(1,e?"rgba(18,13,51,0)":"rgba(237,231,255,0)"),n.fillStyle=i,n.fillRect(0,0,96,160);let s=new zn(t);s.colorSpace=at,this.scene.background=s}applyTime(){let e=new Date,t=this.hourOverride??e.getHours()+e.getMinutes()/60,n=t<6||t>=20?1:t>=18?(t-18)/2:t<7?1-(t-6):0;if(this.placeId!=="home"){let c=this.placeId==="garden",l=this.placeId==="bar";this.sun.intensity=c?2.1:l?.75:.95,this.sun.color.set(c?"#ffb873":l?"#ffbe80":"#f4f7ff"),this.hemi.intensity=.3,this.fill.intensity=c?.5:.25,this.fill.color.set(c?"#ffe2c0":"#ffffff"),this.rim.intensity=c?.5:l?.8:.4,this.rim.color.set(c?"#ffd9a8":l?"#ff7cc0":"#e6f0ff"),this.night=l?1:0;for(let h of this.house.lamps)h.userData.target=0;return}this.hemi.groundColor.set("#9c8fb5");let i=t>=17&&t<20?1-Math.abs(t-18.5)/1.5:0,s=t>=6&&t<9?1-(t-6)/3:0,a=Math.max(i,s*.6),o=1-n;this.dayTint.setRGB(1,1,1).lerp(new ae(1.06,.8,.56),a).multiplyScalar(o*(1-.35*i)).add(new ae(.2,.186,.222).multiplyScalar(n)),this.sun.intensity=1.15*o+.1,this.sun.color.set(a>.3?"#ffd2a0":"#fff0dc"),this.hemi.intensity=.4+.75*n,this.fill.intensity=1.5*n,this.fill.color.set("#ffcf9e"),this.rim.intensity=.55*o+.2,this.rim.color.set(n>.5?"#8f9bff":"#fff2e0");for(let c of this.house.lamps)c.userData.target=n*2.2*(this.wasAsleep?0:1);this.night=n,this.house.setTime(n>.5?"night":i>.3?"dusk":"day")}lastMix="";sunIn=1;dayTint=new ae(1,1,1);mixLight(){if(this.placeId!=="home"){if(this.placeId==="garden"){let i=this.avatar.root.position,s=Vp(i.x,1.2,i.z,Qr);this.sunIn+=(pe.clamp(s/1.5,.06,1)-this.sunIn)*.12,this.sun.intensity=2.1*this.sunIn}return}let e=pe.clamp(this.house.lamps[0].intensity/2.2,0,1);nt.uDay.value.copy(this.dayTint),nt.uNight.value.setRGB(2.35*e,2.22*e,2*e),nt.uShade.value.setRGB(1.5*e,1.02*e,.58*e);let t=this.dayTint.r*.35+this.dayTint.g*.45+this.dayTint.b*.2;nt.uEnvMix.value.set(t,e*2.2);let n=`${this.dayTint.r.toFixed(3)},${this.dayTint.b.toFixed(3)},${e.toFixed(2)}`;n!==this.lastMix&&(this.lastMix=n,Gu())}ray=new Ls;tap(e,t){let n=new _e(e/this.w*2-1,-(t/this.h)*2+1);this.ray.setFromCamera(n,this.camera);let i=this.ray.intersectObjects(this.scene.children,!0);for(let s of i){let a=s.object;for(;a;){if(a===this.avatar.root){this.onEvent?.({type:"avatar"});return}if(a.userData.id){this.onEvent?.({type:"item",id:a.userData.id});return}a=a.parent}if(s.point.y<.05&&s.point.z>0&&s.point.z<Cn){this.walkTo(s.point.x,s.point.z),this.onEvent?.({type:"floor"});return}}}walkTo(e,t,n=null){if(this.seated()){let a=this.stand();this.after(a,()=>this.walkTo(e,t,n));return}if(this.bedMove){this.after(this.bedMove.dur-this.bedMove.t+.1,()=>this.walkTo(e,t,n));return}if(this.t<this.busyUntil){this.after(this.busyUntil-this.t,()=>this.walkTo(e,t,n));return}this.settle=null;let i=this.activity;this.leaveActivity();let s=this.avatar.root.position;this.path=this.nav.path(s.x,s.z,e,t),this.goal=n,this.activity="walk",i!=="walk"&&(this.walkV=0,this.turn=null)}static CRUISE=1;static TURN_MIN=pe.degToRad(100);static TURN_START=pe.degToRad(35);turn=null;startTurn(e,t=null){let n=this.avatar.root,i=Math.atan2(Math.sin(e-n.rotation.y),Math.cos(e-n.rotation.y)),s=pe.clamp(.62+.3*Math.abs(i),.75,1.35);this.turn={y0:n.rotation.y,y1:n.rotation.y+i,t:0,dur:s,then:t},this.walkV=0,this.avatar.current?.getClip().name!=="Idle_Calm"&&this.avatar.play("Idle_Calm",.3),this.avatar.footOn=1,this.avatar.footHold=!0,this.avatar.turnSteps(n.rotation.y+i,s)}arrivalFace(e){let t=this.avatar.root.position,n=e.spot;if(e.stage==="beside"&&n.seat)return Math.atan2(n.seat.position.x-t.x,n.seat.position.z-t.z);switch(e.act){case"sit":case"tv":case"eat":case"type":case"cook":case"smoke":case"wardrobe":case"fridge":return n.face*Math.PI/180;case"sleep":return Math.PI/2;case"drive":return 0;default:return null}}endWalk(){this.walkV=0;let e=this.goal,t=this.avatar.root,n=e?this.arrivalFace(e):null;if(n!==null&&Math.abs(Math.atan2(Math.sin(n-t.rotation.y),Math.cos(n-t.rotation.y)))>.35){this.startTurn(n,()=>this.arrive());return}this.arrive()}stepWalk(e){let t=this.avatar.root,n=this.avatar;if(this.turn){let y=this.turn;y.t+=e;let S=Math.min(1,y.t/y.dur),E=S*S*(3-2*S);t.rotation.y=y.y0+(y.y1-y.y0)*E,this.walkV=0,S>=1&&(this.turn=null,t.rotation.y=Math.atan2(Math.sin(y.y1),Math.cos(y.y1)),y.then&&y.then());return}let i=this.path[0];if(!i){this.endWalk();return}let s=i.x-t.position.x,a=i.y-t.position.z,o=Math.hypot(s,a),c=this.path.length===1;if(o<(c?.004:.06)){this.path.shift(),this.path.length||this.endWalk();return}let l=Math.atan2(s,a),h=Math.atan2(Math.sin(l-t.rotation.y),Math.cos(l-t.rotation.y)),u=n.current!==n.actions.get("Walk_Loop");if(Math.abs(h)>(u?r.TURN_START:r.TURN_MIN)&&this.walkV<.35){this.startTurn(l);return}if(u&&n.stepping())return;let d=o,f=i.x,g=i.y,b=s/o,m=a/o;for(let y=1;y<this.path.length;y++){let S=this.path[y],E=S.x-f,v=S.y-g,M=Math.hypot(E,v);if(!(M<.001)){if((E*b+v*m)/M<Math.cos(r.TURN_MIN))break;d+=M,f=S.x,g=S.y,b=E/M,m=v/M}}o>.12&&(t.rotation.y+=h*(1-Math.exp(-e*9)));let p=Math.abs(h)>r.TURN_MIN?0:Math.max(.15,1-Math.max(0,Math.abs(h)-.1)/.5),x=r.CRUISE*p*pe.clamp(Math.sqrt(d/.9),.3,1);this.walkV+=(x-this.walkV)*(1-Math.exp(-e*5));let _=Math.min(1,this.walkV*e/o);t.position.x+=s*_,t.position.z+=a*_,n.walkAt(this.walkV)}doAt(e,t){let n=(this.placeId==="home"?this.house.spots:this.places[this.placeId]?.spots??{})[e];if(!n)return;if(n.seat&&n.pull&&!n.seat.userData.out){let s=this.beside(n);this.walkTo(s.x,s.y,{spot:n,act:t,stage:"beside"});return}let i=this.approach(n,t);this.walkTo(i.x,i.y,{spot:n,act:t})}beside(e){let t=e.face*Math.PI/180,n=this.avatar.root.position,i=Math.cos(t),s=-Math.sin(t),a=(n.x-e.x)*i+(n.z-e.z)*s>=0?1:-1;return new _e(e.x+i*a*.55-Math.sin(t)*(e.pull||0)*.5,e.z+s*a*.55-Math.cos(t)*(e.pull||0)*.5)}seatAhead(e){return e===this.house.spots.couch?.3:e===this.places.garden?.spots.lounge?.23:.18}approach(e,t){let n=e.face*Math.PI/180,i=Math.sin(n),s=Math.cos(n);if(t==="sit"||t==="type"||t==="eat"||t==="tv"){let a=e.seat&&e.pull?this.seatOut(e):e,o=.24+this.seatAhead(e);return new _e(a.x+i*o,a.z+s*o)}if(t==="sleep"){let a=this.bedEnds().sitRoot;return new _e(a.x+.37,a.z)}return t==="drive"?new _e(this.house.spots.carDoor.x,this.house.spots.carDoor.z):new _e(e.x,e.z)}leaveActivity(){let e=this.avatar.root;(this.avatar.lying||this.bedMove)&&(this.bedMove=null,this.quilt.drape(null),this.quilt.setTop(1.72,.07),this.dent.d=this.dent.cur=0,Zr(this.house.bed.pillows[1],null)),this.avatar.putOnShoes(),this.armMode="none",e.rotation.set(0,e.rotation.y,0),e.position.y=0,e.visible=!0,this.avatar.lying=!1,this.setProp(null),this.activity==="drive"&&this.engine.stop()}arrive(){let e=this.goal;this.goal=null;let t=this.avatar.root;if(!e){this.activity="idle",this.avatar.play("Idle_Calm",.3);return}let n=e.spot,i=n.face*Math.PI/180;if(e.stage==="beside"){this.activity="idle";let s=n.seat.position;this.settleTo(t.position.x,t.position.z,Math.atan2(s.x-t.position.x,s.z-t.position.z),.3),this.avatar.play("Reach",.25,!0),this.busyUntil=this.t+.9,this.after(.35,()=>this.moveSeat(n,!0,.55)),this.after(.9,()=>{let a=this.approach(n,e.act);this.walkTo(a.x,a.y,{spot:n,act:e.act,stage:"front"})});return}switch(this.activity=e.act,e.act){case"sit":case"tv":case"eat":case"type":{let s=i,a=n.seat&&n.pull?n.pull:0;a&&this.moveSeat(n,!0,.3);let o=a?this.seatOut(n):n;this.seatSpot=n;let c=this.seatAhead(n);this.settleTo(o.x+Math.sin(s)*c,o.z+Math.cos(s)*c,s,.55);let l=this.avatar.play("Sitting_Enter",.35,!0),h=e.act==="tv"||e.act==="sit",u=h?"Sit_Back":"Sitting_Idle_Loop";e.act==="eat"&&this.setProp("burger");let d=l?l.getClip().duration:0;this.after(Math.max(.1,d-.15),()=>{this.activity===e.act&&(this.avatar.play(u,h?.9:.3),a&&(this.moveSeat(n,!1,.75),this.settleTo(n.x+Math.sin(s)*.18,n.z+Math.cos(s)*.18,s,.75)),this.after(a?.6:.2,()=>{this.activity===e.act&&(this.armMode=e.act==="type"?"type":e.act==="eat"?"eat":"none",this.bites=0,this.biteT=-1.5)}))});break}case"sleep":{let{sitRoot:s}=this.bedEnds();this.settleTo(s.x,s.z,Math.PI/2,.55);let a=this.avatar.play("Sitting_Enter",.35,!0),o=a?a.getClip().duration:1;this.quilt.setTop(1.72,.07),this.after(Math.max(.1,o-.15),()=>{this.activity==="sleep"&&this.avatar.play("Sitting_Idle_Loop",.3)}),this.after(o+.3,()=>{if(this.activity!=="sleep"||this.avatar.lying||this.bedMove)return;let c=this.avatar.takeOffShoes(this.scene);if(c){let l=new Kt().setFromObject(c);c.position.x+=Math.max(0,this.house.bed.x1+.21-l.min.x)}}),this.after(o+.6,()=>{this.activity==="sleep"&&!this.avatar.lying&&!this.bedMove&&this.lieDown()});break}case"drive":{this.settleTo(t.position.x,t.position.z,0,.3),this.avatar.play("Reach",.2,!0),this.after(.8,()=>{this.activity==="drive"&&(this.avatar.play("Sitting_Enter",.3,!0),this.settleTo(t.position.x,t.position.z+.5,Math.PI/2,.7))}),this.after(1.5,()=>{this.activity==="drive"&&(t.visible=!1,this.engine.start())});break}case"smoke":{this.settleTo(t.position.x,t.position.z,i,.35),this.after(.35,()=>{this.activity==="smoke"&&this.startSmoke()});break}case"cook":{this.settleTo(n.x,n.z,i,.35),this.avatar.play("Idle_Calm",.3);let s=this.house.stove;this.after(.4,()=>{this.activity==="cook"&&(this.cookT=0,s.food.visible=!0,this.armMode="cook")});break}case"wardrobe":case"fridge":{this.settleTo(t.position.x,t.position.z,i,.35),this.avatar.play("Reach",.3,!0),this.after(1.6,()=>{if(this.activity===e.act&&(this.avatar.play("Idle_Calm",.4),this.activity="idle",e.act==="fridge")){this.setProp("can"),this.activity="drink",this.drinkT=-.7;let s=n.face*Math.PI/180,a=t.position.x-Math.sin(s)*.3,o=t.position.z-Math.cos(s)*.3;this.settleTo(a,o,Math.atan2(this.width*.4-a,Cn*.75-o),.7)}});break}case"dance":this.avatar.play("Dance_Loop",.3);break;default:this.avatar.play("Idle_Calm",.3)}}setProp(e){if(this.prop&&(this.prop.removeFromParent(),this.prop=null),this.avatar.held=null,this.avatar.grip=0,this.avatar.reach=0,this.avatar.sip=0,this.avatar.carry=0,!e)return;let t=this.avatar.bones.get("hand_r");if(!t)return;let n;if(e==="burger")n=this.baked.dyn.get("burger").clone(!0);else if(e==="shaker"){let s=new ot,a=new ht({color:"#d6d9e0",metalness:.95,roughness:.18});s.add(new Re(new Gn(.04,.032,.16,18),a));let o=new Re(new Gn(.018,.04,.06,18),a);o.position.y=.11,s.add(o),n=s}else if(e==="cig"){let s=new ot,a=new Re(new Gn(.004,.004,.085,8),new ht({color:"#f8f9fa",roughness:.8}));s.add(a);let o=new Re(new li(.0055,8,6),new ht({color:"#ff6b2b",emissive:"#ff4d00",emissiveIntensity:2}));o.position.y=-.044,o.name="ember",s.add(o),n=s}else if(e==="can"){let s=new ot,a=new ht({color:"#c9ced6",metalness:.9,roughness:.25});s.add(new Re(new Gn(.033,.033,.1,24),new ht({color:"#d7263d",metalness:.35,roughness:.3})));let o=new Re(new Gn(.028,.033,.012,24),a);o.position.y=.056,s.add(o);let c=new Re(new Gn(.033,.029,.01,24),a);c.position.y=-.055,s.add(c);let l=new Re(new Rr(.007,.0018,6,12),a);l.rotation.x=Math.PI/2,l.position.set(0,.0625,.008),s.add(l),n=s}else n=new Re(new Gn(.036,.032,.1,20),new ht({color:"#f4f1ea",roughness:.35}));let i=this.avatar.holdPose();if(e==="cig"){let s=this.avatar.cigPose();n.position.copy(s.pos),n.quaternion.copy(s.quat),s.bone.add(n)}else n.position.copy(i.pos),n.quaternion.copy(i.quat),t.add(n);n.traverse(s=>{s.castShadow=!0}),to(n),this.prop=n,n.userData.kind=e,this.avatar.held=n,this.avatar.heldTop.set(0,e==="can"?.062:e==="cig"?.04:.05,0),this.avatar.grip=e==="cig"?.12:1}homeUrl="";warmUp(){(async()=>{for(let e of["garden","work","bar"]){if(this.disposed)return;await _m(this.homeUrl,e).catch(()=>{})}})()}going=null;ready=new Map;setPlace(e,t="",n=!0){if(e===this.placeId){this.going&&(this.going=null,this.onEvent?.({type:"loading",on:!1}));return}if(e!=="home"&&!this.ready.has(e)){this.going=e,this.onEvent?.({type:"loading",on:!0});let c=()=>_m(this.homeUrl,e);c().catch(c).then(l=>{this.ready.set(e,l),!(this.going!==e||this.disposed)&&(this.going=null,this.setPlace(e,t,n),this.onEvent?.({type:"loading",on:!1}))},l=>{this.going===e&&(this.going=null,this.onEvent?.({type:"error",message:String(l?.message||l)}))});return}if(this.going=null,!this.places[e]){let c=this.ready.get(e),l=e==="work"?bm(c,t):e==="garden"?ym(c):xm(c,t);this.places[e]={root:l.root,spots:l.spots,width:l.width,nav:new lo(l.width,l.depth,l.blocks,[],l.mask),screens:l.screens,night:l.night,fog:l.fog,blocks:l.blocks}}for(let c of(this.placeId==="home"?this.baked:this.ready.get(this.placeId)).own)c.dispose();let i=this.places[this.placeId],s=this.places[e];i.root!==s.root&&(this.scene.remove(i.root),this.scene.add(s.root),this.collectWalls(s.root)),this.spanS=-1,this.spanT=-1,this.yaw=0,this.pitch=pe.degToRad(e==="bar"?20:e==="work"?28:34),e!=="home"&&this.engine.stop();for(let c of this.headlights)c.visible=e==="home";this.placeId=e,this.scene.fog=s.fog??null;let a=e==="bar"?2.3:e==="work"?1.12:1;nt.uDay.value.setRGB(a,a,a),nt.uNight.value.setRGB(0,0,0),nt.uEnvMix.value.set(e==="bar"?1.7:1,0),nt.uTv.value.setRGB(0,0,0),e==="home"?no(this.baked,!0,[0,0,-.1],[11.5,3.2,7.5],[5.7,1.4,3]):e==="garden"?(no(this.ready.get(e),!1,[-400,-2,-400],[430,400,430],[13,1.4,5]),nt.uShade.value.setRGB(1.7,1.2,.62)):(no(this.ready.get(e),!1,[0,0,-.1],[9,3.4,8],[4.5,1.5,3.3]),nt.uShade.value.setRGB(1.5,1.02,.58)),this.lastMix="",this.roof=s.root.getObjectByName("pergola-roof")??null,this.roofMats=[],this.roof?.traverse(c=>{let l=c.material;c.isMesh&&l&&!this.roofMats.includes(l)&&this.roofMats.push(l)}),this.roofA=1,this.gardenPart=-1,this.pitchT=null,e==="garden"&&(this.pitch=pe.degToRad(11)),this.nav=s.nav,this.width=s.width,this.screens=s.screens,this.present=n,this.leaveActivity(),this.path=[],this.goal=null;let o=this.avatar.root;o.visible=n,e==="home"?(o.position.set(4.3,0,3.4),o.rotation.y=0,this.activity="idle",this.avatar.play("Idle_Calm",0)):e==="work"?this.startShiftWork(!0):e==="garden"?(o.position.set(7.5,0,3.1),o.rotation.y=0,this.activity="idle",this.avatar.play("Idle_Calm",0)):this.startBar(),this.camX=e==="home"?o.position.x:s.width/2,this.applyTime()}startShiftWork(e){let t=this.places.work.spots[e?"bench":"kneel"],n=this.avatar.root;n.position.set(t.x,0,t.z),n.rotation.y=t.face*Math.PI/180,this.activity=e?"work":"kneel",this.avatar.play(e?"Stand_Work":"Fixing_Kneeling",.4),this.nextSwap=this.t+(e?14:8)}startBar(){let e=this.places.bar.spots.bar,t=this.avatar.root;t.position.set(e.x,0,e.z),t.rotation.y=0,this.activity="shake",this.avatar.play("Shake",.3),this.setProp("shaker"),this.nextSwap=this.t+6}toggleEngine(){if(this.engine.state==="off")this.doAt("car","drive");else{this.engine.stop();let e=this.avatar.root,t=this.house.spots.carDoor;e.visible=!0,e.position.set(t.x,0,t.z+.4),e.rotation.set(0,Math.PI,0),this.activity="sit",this.avatar.play("Sitting_Idle_Loop",0),this.after(.15,()=>{this.activity==="sit"&&this.stand()})}}gas(e){this.engine.throttle=e?1:0}warm=!1;start(){cancelAnimationFrame(this.raf),this.warm||(this.warm=!0,setTimeout(()=>this.warmUp(),5e3));let e=t=>{let n=Math.min(.05,(t-(this.last||t))/1e3);this.last=t;try{this.step(n),this.renderer.render(this.scene,this.camera)}catch(i){this.onEvent?.({type:"error",message:"frame: "+(i?.message||i)});return}this.frames++,this.ran<2?(this.ran++,this.mark(this.ran===1?"frame1":"frame2")):this.ran===2&&performance.now()-this.born>6e3&&(this.ran=3,this.mark("running")),this.fpsT+=n,this.fpsT>2&&(this.fps=this.frames/this.fpsT,this.frames=0,this.fpsT=0,this.slow=this.fps<40?this.slow+1:0,this.slow>=2&&this.quality>0&&(this.slow=0,this.setQuality(this.quality-1))),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.last=0}step(e){if(this.t+=e,this.timers.length){let N=this.timers.filter(U=>U.at<=this.t);this.timers=this.timers.filter(U=>U.at>this.t),N.forEach(U=>U.fn())}let t=this.avatar.root;if(this.activity==="walk"&&this.stepWalk(e),this.activity!=="walk"&&(this.walkV=0,this.turn=null),this.settle){let N=this.settle;N.t+=e;let U=Math.min(1,N.t/N.dur),W=U*U*(3-2*U),J=N.tr-N.fr;J=Math.atan2(Math.sin(J),Math.cos(J)),t.position.x=N.fx+(N.tx-N.fx)*W,t.position.z=N.fz+(N.tz-N.fz)*W,t.rotation.y=N.fr+J*W,U>=1&&(this.settle=null)}if(this.activity!==this.lastAct&&(this.lastAct=this.activity,this.activity==="idle"&&(this.idleSince=this.t)),this.tickNeeds(e),this.autopilot&&this.activity==="sleep"&&this.avatar.lying&&!this.bedMove){let N=this.hourOverride??new Date().getHours();N>=6&&N<23&&this.needs.energy>=.97&&this.stand()}if(this.autopilot&&this.placeId==="home"&&this.present&&this.activity==="idle"&&this.t-this.idleSince>8&&this.engine.state==="off"&&this.t>this.busyUntil&&(this.idleSince=this.t,this.autoNext()),this.present&&this.t>this.nextSwap&&(this.placeId==="work"&&(this.activity==="work"||this.activity==="kneel")?this.startShiftWork(this.activity!=="work"):this.placeId==="bar"&&this.activity==="shake"&&(this.avatar.play("Reach",.3,!0),this.after(1.4,()=>{this.activity==="shake"&&this.avatar.play("Shake",.4)}),this.nextSwap=this.t+5+Math.random()*4)),this.activity==="smoke"&&this.prop){this.drinkT+=e;let N=8.5,U=this.drinkT<0?0:this.drinkT%N,W=pe.smootherstep;if(this.avatar.reach=W(U,0,1.1)*(1-W(U,2.5,3.6)),this.avatar.sip=.35,U>3.3&&U<4.3&&Math.random()<e*16){let J=new ei(this.puffMat.clone()),re=this.avatar.lips(new C),Ae=this.avatar.headForward();J.position.copy(re).addScaledVector(Ae,.02),J.scale.setScalar(.03),this.scene.add(J),this.puffs.push({m:J,born:this.t,life:2.3,v:new C(Ae.x*.22+(Math.random()-.5)*.04,.05+Math.random()*.05,Ae.z*.22+(Math.random()-.5)*.04)})}}if(this.activity==="smoke"&&this.prop&&Math.random()<e*3){let N=new C;(this.prop.getObjectByName("ember")||this.prop).getWorldPosition(N);let U=new ei(this.puffMat.clone());U.position.copy(N),U.scale.setScalar(.05),this.scene.add(U),this.puffs.push({m:U,born:this.t,life:2.2,v:new C((Math.random()-.5)*.06,.18,(Math.random()-.5)*.06)})}Math.floor(this.t*2)!==Math.floor((this.t-e)*2)&&this.onScreens?.(this.screens,this.placeId,this.t),this.fish.forEach((N,U)=>{N.position.x=Math.sin(this.t*.6+U*1.7)*.22,N.rotation.y=Math.cos(this.t*.6+U*1.7)>0?0:Math.PI}),this.stepFurniture(e);{let N=this.avatar,U=N.current?.getClip().name,W=this.settle&&Math.hypot(this.settle.tx-this.settle.fx,this.settle.tz-this.settle.fz)>.05;N.footOn=t.visible&&!N.lying&&!this.bedMove&&t.position.y===0&&!W&&(this.activity==="walk"||Em.has(U))?1:0,N.footHold=Em.has(U)}this.avatar.gazeAt=this.gazeTarget(),this.talkT=Math.max(0,this.talkT-e);let n=1-Math.exp(-e*7),i=this.avatar,s=this.activity;if(i.talk+=((this.talkT>0?1:0)-i.talk)*n,i.chew+=((s==="eat"&&this.bites>0&&i.reach<.25?1:0)-i.chew)*n,i.smile+=((this.talkT>0?.55:s==="dance"?.75:s==="tv"||s==="sit"?.32:s==="type"||s==="work"||s==="kneel"?.1:.34)-i.smile)*n*.4,this.avatar.eyesShut=this.activity==="sleep"&&this.avatar.lying,this.placeId==="garden"){let N=this.t,U=.45+.35*Math.sin(N*.31)*Math.sin(N*.17+1)+.2*Math.sin(N*1.9+Math.sin(N*.7));this.avatar.wind=this.breeze.set(.9*U,.12*Math.sin(N*2.3)*U,.35*U*Math.sin(N*.43))}else this.avatar.wind=null;this.avatar.update(e),this.stepTouch(e),this.engine.tick(e);let a=this.house.car,o=this.engine.state==="running",c=Math.min(1,this.engine.rpm/6500);if(a.position.copy(this.carBase),this.engine.state!=="off"){let N=.004+c*.01;a.position.y+=Math.sin(this.t*(40+c*120))*N,a.rotation.z=Math.sin(this.t*31)*N*.6}else a.rotation.z=0;for(let N of this.headlights)N.intensity+=((o?18:0)-N.intensity)*Math.min(1,e*6);if(nt.uTime.value=this.t,nt.uCar.value+=((o?1:0)-nt.uCar.value)*Math.min(1,e*6),o&&Math.random()<e*(6+c*30)){let N=new ei(this.puffMat.clone()),U=a.position.x-2.25;N.position.set(U,.25,a.position.z+.45),N.scale.setScalar(.18),this.scene.add(N),this.puffs.push({m:N,born:this.t,life:1.2+Math.random()*.6,v:new C(-.6-c*1.6,.25+Math.random()*.2,(Math.random()-.5)*.2)})}this.puffs=this.puffs.filter(N=>{let U=(this.t-N.born)/N.life;return U>=1?(N.m.removeFromParent(),N.m.material.dispose(),!1):(N.m.position.addScaledVector(N.v,e),N.m.scale.setScalar(N.z?.07+U*.09:N.life>2?.05+U*.35:.18+U*.8),N.z&&(N.m.position.x+=Math.sin(this.t*2.2+N.born)*e*.05),N.m.material.opacity=N.z?Math.min(1,U*5)*(1-U):(1-U)*(this.engine.popping?.9:.55),!0)});let l=!!this.prop&&(this.prop.userData.kind==="can"||this.prop.userData.kind==="mug")&&!["sit","type","eat","tv","sleep","drive"].includes(this.activity);if(this.avatar.carry+=((l?1:0)-this.avatar.carry)*(1-Math.exp(-e*6)),this.activity==="drink"&&this.prop){this.drinkT+=e;let N=6.2,U=Math.floor(Math.max(0,this.drinkT)/N),W=this.drinkT<0?0:this.drinkT-U*N,J=(re,Ae,Y)=>{let ue=pe.clamp((Y-re)/(Ae-re),0,1);return ue*ue*(3-2*ue)};this.avatar.reach=J(0,1,W)*(1-J(2.9,3.9,W)),this.avatar.sip=J(1,1.5,W)*(1-J(2.5,2.9,W)),U>=3&&(this.setProp(null),this.activity="idle")}let h=this.width,u=h+1.5,d=Math.min(4.3,h+.6);this.spanT<0&&(this.spanT=this.zoom>=.5?d:u),this.spanS<0&&(this.spanS=this.spanT);let f=N=>1-Math.exp(-e*N);this.spanS+=(this.spanT-this.spanS)*f(7),this.yawS+=(this.yaw-this.yawS)*f(9),this.pitchS+=(this.pitch-this.pitchS)*f(9);let g=pe.clamp((u-this.spanS)/Math.max(.01,u-d),0,1);this.camZoom=g;let b=this.activity==="drive"||!t.visible&&this.engine.state!=="off",m=this.focusX!==null?this.focusX:this.placeId!=="home"?this.present?t.position.x:h/2:b?a.position.x:t.position.x,p=b?a.position.z:t.position.z,x=this.spanS/2,_=Math.min(1,Math.abs(this.yawS)/.8),y=x-.4,S=h+.4-x,E=y<S?Math.max(y,Math.min(S,m)):h/2,v=g>.5?E+(m-E)*_:h/2;this.camX+=(v-this.camX)*f(2.5);let M=this.camX*g+h/2*(1-g),T=Cn*.48+(p-Cn*.48)*g*(.35+.65*_);this.camZ+=(T-this.camZ)*f(2.5);let w=this.camZ,P=.8+.25*pe.clamp((d-this.spanS)/(d-1.5),0,1),F=this.w/this.h,k=x/Math.tan(pe.degToRad(this.camera.fov)/2)/Math.max(.35,F),I=Math.cos(this.pitchS),z=Math.sin(this.pitchS);this.camera.position.set(M+Math.sin(this.yawS)*I*k,P+z*k,w+Math.cos(this.yawS)*I*k),this.camera.lookAt(M,P,w);let H=this.scene.fog;H&&(H.near=k+16,H.far=k+125);let L=this.camera.position;for(let N of this.fade){let J=(L.x-N.x)*(M-N.x)<0||L.z>Cn&&Math.abs(L.x-N.x)<.8?.1:1;N.a+=(J-N.a)*f(10);let re=N.a<.985;for(let Ae of N.mats)Ae.transparent!==re&&(Ae.transparent=re,Ae.needsUpdate=!0),Ae.opacity=re?N.a:1,Ae.depthWrite=!re;N.mesh.userData.baked||(N.mesh.castShadow=!re)}if(this.placeId==="garden"){let N=this.avatar.root.position,U=this.roof?.userData.area,W=N.x>12.6?2:U&&N.x>U.x0&&N.x<U.x1&&N.z>U.z0&&N.z<U.z1?1:0;W!==this.gardenPart&&!(this.spanT>9)&&(this.gardenPart=W,this.pitchT=pe.degToRad([21,11,9.5][W])),this.pitchT!==null&&(this.pitch+=(this.pitchT-this.pitch)*(1-Math.exp(-e*2.2)),Math.abs(this.pitchT-this.pitch)<.004&&(this.pitchT=null))}if(this.roof){let N=this.roof.userData.area,U=this.avatar.root.position,W=this.avatar.root.visible&&U.x>N.x0&&U.x<N.x1&&U.z>N.z0&&U.z<N.z1&&this.pitch>.33;this.roofA+=((W?0:1)-this.roofA)*(1-Math.exp(-e*6));let J=this.roofA<.985;this.roof.visible=this.roofA>.015;for(let re of this.roofMats)re.transparent!==J&&(re.transparent=J,re.needsUpdate=!0),re.opacity=J?this.roofA:1,re.depthWrite=!J}this.placeId==="garden"?(this.sun.position.set(M+Qr.x*14,Qr.y*14,3+Qr.z*14),this.sun.target.position.set(M,0,3)):(this.sun.position.set(M-5,11,9),this.sun.target.position.set(M,0,2)),this.rim.position.set(M+2,7,-8),this.rim.target.position.set(M,.8,3),Math.floor(this.t)!==Math.floor(this.t-e)&&Math.floor(this.t)%30===0&&this.applyTime()}sink={k:0,v:0,at:new C,f:0};stir={x:0,z:0,vx:0,vz:0,px:0,pz:0};stepTouch(e){let t=nt,n=this.avatar,i=n.root,s=t.uBody.value,a=i.visible,o=this.tmpV,c=P=>{let F=n.bones.get(P);return F?o.setFromMatrixPosition(F.matrixWorld):o.set(0,-9,0)},l=(P,F,k,I=0)=>{let z=c(F);s[P].set(z.x,z.y+I,z.z,a?k:0)};l(0,"ball_l",.075,.035),l(1,"ball_r",.075,.035),l(2,"pelvis",.15),l(3,"spine_03",.155),l(4,"hand_l",.05),l(5,"hand_r",.05),l(6,"calf_l",.065),l(7,"calf_r",.065);let h=c("pelvis"),u=h.y<.75;t.uMan.value.set(h.x,u?h.y:.7,h.z,a?1.9:0);let d=this.sink,f=a&&this.seatSpot!==null&&(this.seatSpot===this.house.spots.couch||this.seatSpot===this.places.garden?.spots.lounge)&&this.seated(),g=f?pe.clamp((.66-h.y)/.11,0,1):0,b=Math.max(1,Math.ceil(e/.02)),m=e/b;for(let P=0;P<b;P++)d.v+=((g-d.k)*90-d.v*11)*m,d.k+=d.v*m;f&&(d.at.copy(h),d.f=i.rotation.y);let p=Math.max(0,d.k),x=Math.sin(d.f),_=Math.cos(d.f),y=t.uPress.value,S=t.uPressD.value,E=this.seatSpot?.y??.49;y[0].set(d.at.x,E,d.at.z,.19),S[0].set(0,-.046*p,0);for(let[P,F]of[[1,1],[2,-1]])y[P].set(d.at.x+x*.2+_*.11*F,E,d.at.z+_*.2-x*.11*F,.12),S[P].set(0,-.024*p,0);y[3].set(d.at.x-x*.13,.78,d.at.z-_*.13,.22),S[3].set(-x*.045*p,0,-_*.045*p);let v=this.stir,M=Math.hypot(i.position.x-v.px,i.position.z-v.pz)>.4,T=e>0&&!M&&a?(i.position.x-v.px)/e:0,w=e>0&&!M&&a?(i.position.z-v.pz)/e:0;v.px=i.position.x,v.pz=i.position.z;for(let P=0;P<b;P++)v.vx+=((T*.055-v.x)*55-v.vx*4.5)*m,v.vz+=((w*.055-v.z)*55-v.vz*4.5)*m,v.x+=v.vx*m,v.z+=v.vz*m;t.uStir.value.set(i.position.x,i.position.z,v.x,v.z)}tmpV=new C;stepFurniture(e){let t=this.avatar.root,n=this.avatar,i=b=>b*b*(3-2*b);if(this.seatMoves=this.seatMoves.filter(b=>{b.t+=e;let m=Math.min(1,b.t/b.dur),p=i(m);return b.o.position.x=b.fx+(b.tx-b.fx)*p,b.o.position.z=b.fz+(b.tz-b.fz)*p,b.o.rotation.y=b.o.userData.ry0+Math.sin(Math.PI*m)*b.spin,m<1}),this.placeId==="home")for(let b of Object.values(this.house.spots)){let m=b.seat;if(!m||!m.userData.out||b===this.seatSpot||this.goal?.spot===b||this.seatMoves.some(x=>x.o===m))continue;let p=m.userData.home;Math.hypot(t.position.x-p.x,t.position.z-p.z)>.85&&this.moveSeat(b,!1,.7)}if(this.bedMove){let b=this.bedMove;b.t+=e;let m=Math.min(1,b.t/b.dur),p=b.dir>0?m:1-m,{root:x,q:_,w:y}=this.bedPose(p);t.position.copy(x),t.quaternion.copy(_),this.avatar.mix("Sitting_Idle_Loop","Lie_Back",y),this.settle=null,m>=1&&(this.bedMove=null,b.then())}this.quilt.update(e);let s=this.activity==="sleep"&&n.lying;if(s&&Math.random()<e*.55){let b=new C;n.bones.get("Head")?.getWorldPosition(b);let m=new ei(this.zMat.clone());m.position.copy(b).add(new C(.05,.18,.05)),m.scale.setScalar(.07),this.scene.add(m),this.puffs.push({m,born:this.t,life:3.2,v:new C(.03,.16,.02),z:!0})}s!==this.wasAsleep&&(this.wasAsleep=s,this.applyTime());let a=1-Math.exp(-e*8);for(let b of this.house.lamps)b.userData.target!==void 0&&(b.intensity+=(b.userData.target-b.intensity)*a);for(let b of this.house.glows){let m=pe.clamp(b.light.intensity/b.max,0,1);b.halo.material.opacity=m*.42*(b.k??1),b.halo.visible=m>.01}this.mixLight();let o=this.placeId==="home"&&this.activity==="tv";this.tvMix+=((o?1:0)-this.tvMix)*(1-Math.exp(-e*3));let c=(.8+.16*Math.sin(this.t*4.4)+.09*Math.sin(this.t*8.2+1.3)+.05*Math.sin(this.t*21))*this.tvMix*(.25+.75*this.night);nt.uTv.value.setRGB(1*c,1.45*c,2.3*c);let l=this.house.stove,h=this.activity==="cook"&&this.armMode==="cook"&&this.cookT>=0,u=l.burner.material;if(u.emissiveIntensity+=((h?1.8:0)-u.emissiveIntensity)*(1-Math.exp(-e*2)),h){this.cookT+=e;let b=this.cookT,m=Math.max(0,Math.sin(b*2.2))**6;if(l.pan.position.z=.12+Math.sin(b*7)*.012+m*.03,l.pan.rotation.x=-m*.12,l.food.position.y=.018+m*.04,l.food.material.color.set("#c8735e").lerp(new ae("#6b3a20"),Math.min(1,b/9)),Math.random()<e*5){let p=new C;l.food.getWorldPosition(p);let x=new ei(this.puffMat.clone());x.position.copy(p).add(new C((Math.random()-.5)*.08,.03,(Math.random()-.5)*.08)),x.scale.setScalar(.05),this.scene.add(x),this.puffs.push({m:x,born:this.t,life:2.4,v:new C((Math.random()-.5)*.05,.22,(Math.random()-.5)*.05)})}b>10&&(this.cookT=-1,l.food.visible=!1,l.pan.position.z=.12,l.pan.rotation.x=0,this.armMode="none",this.activity="idle",this.after(.4,()=>{this.activity==="idle"&&this.doAt("eat","eat")}))}else this.activity!=="cook"&&l.food.visible&&(l.food.visible=!1,this.cookT=-1);if(this.placeId==="home"){let b=this.house.spots.doorA.z,m=Math.hypot(t.position.x-Rn-.1,t.position.z-b)<1.9&&t.visible;this.doorA+=((m?1:0)-this.doorA)*(1-Math.exp(-e*(m?6:2.5))),this.house.door.rotation.y=-1.45*this.doorA*(1+.04*Math.sin(this.doorA*Math.PI));let x=this.activity==="smoke"&&Math.hypot(t.position.x-this.house.spots.smoke.x,t.position.z-this.house.spots.smoke.z)<.6?.42:0;Math.abs(x-this.roll)>.001&&(this.roll+=(x-this.roll)*(1-Math.exp(-e*1.2)),this.house.setRoll(this.roll))}let d=1-Math.exp(-e*3),f=n.lying&&this.activity==="sleep";!n.shoesWorn&&this.activity!=="sleep"&&n.putOnShoes(),this.stepDent(e,f),n.pillow+=((f?.62:0)-n.pillow)*d,n.asleep+=((f?1:0)-n.asleep)*(1-Math.exp(-e*(f?.6:3)));let g=1-Math.exp(-e*7);for(let b of["l","r"]){let m=n.arms[b];if(m.surf=null,f){let _=n.bones.get("pelvis");if(_){let y=_.getWorldPosition(new C);b==="r"?(this.want.set(y.x-.07,y.y+.15,y.z-.1),m.pole.set(-1,-.6,.2),m.lay=-.12):(this.want.set(y.x+.3,this.house.bed.top+.035,y.z),m.pole.set(1,.15,-.4),m.lay=0),m.at.lerp(this.want,m.w<.05?1:g),m.keep="arm",m.handQ=null,m.surf=b==="l"?this.house.bed.top:null}}let p=f?1:0,x=this.activity==="type"||this.activity==="eat"||this.activity==="cook"?this.armMode:"none";if(!f&&x==="type"){let _=this.house.spots.keys,y=this.house.spots.mouse,S=this.t,E=b==="r"?1:-1,v=b==="r"&&Math.sin(S*.45)>.55,M=T=>.011*Math.pow(Math.max(0,Math.sin(S*15+T)),3);v?this.want.set(y.x,y.y+.03,y.z+.085):this.want.set(_.x+E*(.1+.02*Math.sin(S*.8+E)),_.y+.03+M(E*1.3),_.z+.1),m.at.lerp(this.want,m.w<.05?1:g),m.pole.set(E*.7,-1,.5),m.lay=-.18,m.keep="arm",m.handQ=null,p=1}else if(!f&&x==="cook"){let _=this.house.stove;b==="r"?(_.handle.getWorldPosition(m.at),m.pole.set(.8,-1,.4),m.lay=null):(m.at.set(_.pan.parent.position.x-.3,.93,_.pan.parent.position.z+.3),m.pole.set(-.8,-1,.3),m.lay=-.05),m.keep="arm",m.handQ=null,p=1}else if(!f&&x==="eat"){let _=this.house.spots.plate,y=b==="r"?1:-1;this.want.set(_.x+y*.17,_.y+.02+(b==="r"?.05:0),_.z+.36),m.at.lerp(this.want,m.w<.05?1:g),m.pole.set(y*.7,-1,.5),m.lay=b==="r"?null:-.05,m.keep="arm",m.handQ=null,p=b==="r"?1-n.reach:1}m.w+=(p-m.w)*d}if(this.activity==="eat"&&this.armMode==="eat"&&this.prop){this.biteT+=e;let b=5.2,m=this.biteT,p=(x,_,y)=>{let S=pe.clamp((y-x)/(_-x),0,1);return S*S*(3-2*S)};n.reach=m<0?0:p(0,.9,m)*(1-p(1.9,2.8,m)),n.sip=0,m>1.3&&this.prop.userData.bit!==this.bites&&(this.prop.userData.bit=this.bites,this.prop.scale.multiplyScalar(.84)),m>=b&&(this.biteT=0,this.bites++),this.bites>=4&&(this.setProp(null),this.armMode="none",this.after(2.5,()=>{this.activity==="eat"&&this.stand()}))}}gz={tv:new C(5.4,1.5,.1),mon:new C(7.9,1.05,.3),pt:new C};gazeTarget(){let e=this.gz,t=this.activity;if(!this.avatar.root.visible||this.bedMove||this.avatar.lying)return null;let n=this.avatar.root.position;if(this.turn)return e.pt.set(n.x+Math.sin(this.turn.y1)*2,1.45,n.z+Math.cos(this.turn.y1)*2);if(t==="walk"&&this.path.length){let i=1.5,s=n.x,a=n.z;for(let c of this.path){let l=Math.hypot(c.x-s,c.y-a),h=Math.min(1,i/Math.max(1e-4,l));if(s+=(c.x-s)*h,a+=(c.y-a)*h,i-=l,i<=0)break}let o=Math.hypot(s-n.x,a-n.z);return o>.5?e.pt.set(n.x+(s-n.x)/o*2,1.42,n.z+(a-n.z)/o*2):null}if(this.talkT>0){let i=this.camera.position;if(Math.cos(Math.atan2(i.x-n.x,i.z-n.z)-this.avatar.root.rotation.y)>.1)return e.pt.copy(i)}if((t==="idle"||t==="sit")&&Math.sin(this.t*.37)+Math.sin(this.t*.23+2)>1.05){let i=this.camera.position,s=Math.atan2(i.x-n.x,i.z-n.z)-this.avatar.root.rotation.y;if(Math.cos(s)>.45&&i.y-1.6<.55*Math.hypot(i.x-n.x,i.z-n.z))return e.pt.copy(i)}if(this.placeId!=="home")return null;if(t==="tv")return e.tv;if(t==="type"&&this.armMode==="type")return e.mon;if(t==="cook"&&this.armMode==="cook")return this.house.stove.pan.getWorldPosition(e.pt);if(t==="eat"&&this.armMode==="eat"){let i=this.house.spots.plate;return e.pt.set(i.x,i.y??.78,i.z)}return null}armMode="none";want=new C;wasAsleep=!1;breeze=new C;talkT=0;speak(e){this.talkT=Math.max(this.talkT,e)}night=0;roof=null;roofMats=[];roofA=1;gardenPart=-1;pitchT=null;tvMix=0;cookT=-1;doorA=0;roll=0;bites=0;biteT=0;needs={hunger:.35,fun:.6,energy:.8};lastJobs=[];tickNeeds(e){let t=this.needs,n=this.activity,i=s=>pe.clamp(s,0,1);t.hunger=i(t.hunger+e/420),t.fun=i(t.fun-e/300+(n==="tv"||n==="dance"?e/35:n==="type"?e/60:0)),t.energy=i(t.energy-(n==="sleep"?-e/45:e/900)+(n==="tv"||n==="sit"?e/240:0)),n==="eat"&&this.armMode==="eat"&&this.bites>=3&&(t.hunger=i(t.hunger-e/3)),n==="drink"&&(t.hunger=i(t.hunger-e/60))}autoNext(){let e=this.hourOverride??new Date().getHours()+new Date().getMinutes()/60,t=this.needs,n=(o,c,l=25+Math.random()*20)=>{this.lastJobs=[o,...this.lastJobs].slice(0,3),this.doAt(o,c),c!=="cook"&&c!=="sleep"&&c!=="eat"&&this.after(l,()=>{this.activity===c&&(this.stand(),this.idleSince=this.t)})};if(e>=23||e<6||t.energy<.12){n("sleep","sleep");return}let i=[["kitchen","cook",t.hunger*1.6+(e>=6.5&&e<9?.4:0)+(e>=18&&e<21?.3:0)],["fridge","fridge",.25+t.hunger*.3],["couch","tv",(1-t.fun)*1.1+(1-t.energy)*.6+(e>=19?.3:0)],["desk","type",.5+(e>=9&&e<18?.4:0)]],s=i[0],a=-1;for(let o of i){let c=o[2]*(this.lastJobs[0]===o[0]?.2:this.lastJobs.includes(o[0])?.6:1)*(.75+Math.random()*.5);c>a&&(a=c,s=o)}n(s[0],s[1])}headOnScreen(){let e=this.avatar.bones.get("Head"),t=new C;return e&&this.avatar.root.visible?e.getWorldPosition(t):t.copy(this.house.car.position).add(new C(0,1.3,0)),t.y+=.25,t.project(this.camera),{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h}}disposed=!1;dispose(){if(this.disposed)return;this.mark("closed"),this.disposed=!0,this.stop(),this.engine.dispose();let e=new Set;this.scene.traverse(t=>{let n=t;n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(i=>e.add(i))}),e.forEach(t=>{for(let n of Object.values(t))n&&n.isTexture&&n.dispose();t.dispose()}),this.scene.environment?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};Yt();Yt();var Il=class extends Ii{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new nn;e.deleteAttribute("uv");let t=new ht({side:Bt}),n=new ht,i=new Hi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Re(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Li(e,n,6),o=new mt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Re(e,ea(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Re(e,ea(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Re(e,ea(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Re(e,ea(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Re(e,ea(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Re(e,ea(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ea(r){return new Da({color:0,emissive:16777215,emissiveIntensity:r})}var Dl=class{constructor(e,t,n){this.canvas=e;if(this.renderer=new Xr({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(Jr?1.5:2,window.devicePixelRatio||1)),this.renderer.toneMapping=ks,this.renderer.outputColorSpace=at,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Lr,!Jr){let h=new qr(this.renderer);this.scene.environment=h.fromScene(new Il,.04).texture,this.scene.environmentIntensity=.45,h.dispose()}this.scene.add(new Ps("#fff6ea","#9c8fb5",Jr?1.35:.9));let i=new Vn("#fff1dc",2.4);i.position.set(-2,4,4),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-1.5,right:1.5,top:2.5,bottom:-.5}),i.shadow.radius=4,this.scene.add(i);let s=new Vn("#c9b8ff",1.6);s.position.set(3,3,-3),this.scene.add(s);let a=new Re(new As(.75,48),new ht({color:"#ffd84d",roughness:.6}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.scene.add(a);let o=new Re(new Sn(1.1,1.1),new Pt({map:Kp(),transparent:!0,depthWrite:!1,opacity:.5}));o.rotation.x=-Math.PI/2,o.position.y=.003,this.scene.add(o),this.human=new $r(t,n),this.human.play("Idle_Calm",0),this.human.onDressed=()=>this.human.play("Idle_Calm",0),this.scene.add(this.human.root),e.style.touchAction="none";let c=0;e.addEventListener("pointerdown",h=>{this.dragging=!0,c=h.clientX,e.setPointerCapture(h.pointerId)}),e.addEventListener("pointermove",h=>{this.dragging&&(this.target+=(h.clientX-c)*.012,c=h.clientX)});let l=()=>{this.dragging=!1};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l)}canvas;renderer;scene=new Ii;camera=new It(26,1,.1,30);human;spin=.35;target=.35;raf=0;last=0;dragging=!1;w=1;h=1;close=!1;autoSpin=!0;view="full";resize(e,t){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setLook(e){this.human.setLook(e),this.human.play("Idle_Calm",0)}frame(){let e=this.close,t=!e&&this.view==="bust",n=e?1.62:t?1.46:1,i=e?1.6:t?2.5:5;this.camera.position.set(0,n+(e?.05:.35),i),this.camera.lookAt(0,n,0)}start(){let e=t=>{let n=Math.min(.05,(t-(this.last||t))/1e3);this.last=t,this.dragging||(this.autoSpin?this.target+=n*.25:this.target+=(Math.round(this.target/(Math.PI*2))*Math.PI*2-this.target)*Math.min(1,n*1.2)),this.spin+=(this.target-this.spin)*Math.min(1,n*8),this.human.root.rotation.y=this.spin,this.human.update(n),this.frame(),this.renderer.render(this.scene,this.camera),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.last=0}portrait(e=240){let t={w:this.w,h:this.h,close:this.close,spin:this.spin};this.close=!0,this.human.root.rotation.y=.25,this.renderer.setPixelRatio(1),this.resize(e,Math.round(e*1.2)),this.human.update(0),this.camera.position.set(0,1.6,1.95),this.camera.lookAt(0,1.49,0),this.renderer.render(this.scene,this.camera);let n=this.canvas.toDataURL("image/webp",.85);return this.close=t.close,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.resize(t.w,t.h),n}dispose(){this.stop(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var p_={World3D:Pl,AvatarStage:Dl,preload:sd,loadPeople:wl};window.ClockWorld=p_;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
