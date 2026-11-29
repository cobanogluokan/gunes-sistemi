var bp=Object.defineProperty;var Mp=(i,e)=>{for(var t in e)bp(i,t,{get:e[t],enumerable:!0})};var dd=0,Y0=1,hd=2;var Z0=1,fd=2,qn=3,Nn=0,Ut=1,_n=2,Jn=0,Zi=1,sr=2,Q0=3,ec=4,pd=5,Ei=100,md=101,gd=102,xd=103,yd=104,vd=200,_d=201,Sd=202,bd=203,so=204,ao=205,Md=206,wd=207,Ad=208,Pd=209,Td=210,Ed=211,Cd=212,Rd=213,Dd=214,Io=0,Lo=1,Oo=2,Qi=3,Uo=4,No=5,zo=6,Fo=7,tc=0,kd=1,Id=2,fi=0,Ld=1,Od=2,Ud=3,Nd=4,zd=5,Fd=6,Bo=7;var nc=300,ar=301,or=302,Vo=303,Go=304,na=306,Hr=1e3,Zt=1001,oo=1002,on=1003,Bd=1004;var ia=1005;var Qt=1006,Ho=1007;var Tn=1008;var $n=1009,ic=1010,rc=1011,ns=1012,Wo=1013,Ii=1014,Yn=1015,lr=1016,jo=1017,Ko=1018,is=1020,sc=35902,ac=35899,oc=1021,lc=1022,cn=1023,Wr=1026,rs=1027,cc=1028,Xo=1029,qo=1030,Jo=1031;var $o=1033,ra=33776,sa=33777,aa=33778,oa=33779,Yo=35840,Zo=35841,Qo=35842,el=35843,tl=36196,nl=37492,il=37496,rl=37808,sl=37809,al=37810,ol=37811,ll=37812,cl=37813,ul=37814,dl=37815,hl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,yl=36492,vl=36494,_l=36495,Sl=36283,bl=36284,Ml=36285,wl=36286;var Is=2300,lo=2301,io=2302,j0=2400,K0=2401,X0=2402;var Vd=3200,Gd=3201;var Hd=0,Wd=1,Bn="",Dt="srgb",er="srgb-linear",Ls="linear",ht="srgb";var Yi=7680;var q0=519,jd=512,Kd=513,Xd=514,uc=515,qd=516,Jd=517,$d=518,Yd=519,co=35044;var dc="300 es",Un=2e3,Os=2001;function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=jr("canvas");return i.style.display="block",i}var Vu={},Kr=null;function Us(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function Ve(...i){let e="THREE."+i.shift();Kr?Kr("warn",e,...i):console.warn(e,...i)}function Qe(...i){let e="THREE."+i.shift();Kr?Kr("error",e,...i):console.error(e,...i)}function Xr(...i){let e=i.join(" ");e in Vu||(Vu[e]=!0,Ve(...i))}function Qd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,Ds=Math.PI/180,qr=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function fc(i,e){return(i%e+e)%e}function wp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ap(i,e,t){return i!==e?(t-i)/(e-i):0}function ks(i,e,t){return(1-t)*i+t*e}function Pp(i,e,t,n){return ks(i,e,1-Math.exp(-t*n))}function Tp(i,e=1){return e-Math.abs(fc(i,e*2)-e)}function Ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dp(i,e){return i+Math.random()*(e-i)}function kp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(Gu=i);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lp(i){return i*Ds}function Op(i){return i*qr}function Up(i){return(i&i-1)===0&&i!==0}function Np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pc={DEG2RAD:Ds,RAD2DEG:qr,generateUUID:ci,clamp:qe,euclideanModulo:fc,mapLinear:wp,inverseLerp:Ap,lerp:ks,damp:Pp,pingpong:Tp,smoothstep:Ep,smootherstep:Cp,randInt:Rp,randFloat:Dp,randFloatSpread:kp,seededRandom:Ip,degToRad:Lp,radToDeg:Op,isPowerOfTwo:Up,ceilPowerOfTwo:Np,floorPowerOfTwo:zp,setQuaternionFromProperEuler:Fp,normalize:dt,denormalize:On},nt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o>=1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+d*x;m<0&&(h=-h,p=-p,g=-g,x=-x,m=-m);let f=1-o;if(m<.9995){let A=Math.acos(m),M=Math.sin(A);f=Math.sin(f*A)/M,o=Math.sin(o*A)/M,l=l*f+h*o,c=c*f+p*o,u=u*f+g*o,d=d*f+x*o}else{l=l*f+h*o,c=c*f+p*o,u=u*f+g*o,d=d*f+x*o;let A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return b0.copy(this).projectOnVector(e),this.sub(b0)}reflect(e){return this.sub(b0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},b0=new k,Hu=new zn,Oe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],x=r[0],m=r[3],f=r[6],A=r[1],M=r[4],w=r[7],T=r[2],b=r[5],C=r[8];return s[0]=a*x+o*A+l*T,s[3]=a*m+o*M+l*b,s[6]=a*f+o*w+l*C,s[1]=c*x+u*A+d*T,s[4]=c*m+u*M+d*b,s[7]=c*f+u*w+d*C,s[2]=h*x+p*A+g*T,s[5]=h*m+p*M+g*b,s[8]=h*f+p*w+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,g=t*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(M0.makeScale(e,t)),this}rotate(e){return this.premultiply(M0.makeRotation(-e)),this}translate(e,t){return this.premultiply(M0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},M0=new Oe,Wu=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?Ls:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:Ls,toXYZ:Wu,fromXYZ:ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Wu,fromXYZ:ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var rt=Bp();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=jr("canvas")),Tr.width=e.width,Tr.height=e.height;let r=Tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vp=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(w0(r[a].image)):s.push(w0(r[a]))}else s=w0(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function w0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Gp=0,A0=new k,Bt=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zt,r=Zt,s=Qt,a=Tn,o=cn,l=$n,c=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ci(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(A0).x}get height(){return this.source.getSize(A0).y}get depth(){return this.source.getSize(A0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hr:e.x=e.x-Math.floor(e.x);break;case Zt:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hr:e.y=e.y-Math.floor(e.y);break;case Zt:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=nc;Bt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,w=(p+1)/2,T=(f+1)/2,b=(u+h)/4,C=(d+x)/4,I=(g+m)/4;return M>w&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=b/n,s=C/n):w>T?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=b/r,s=I/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=C/s,r=I/s),this.set(n,r,s,t),this}let A=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-x)/A,this.z=(h-u)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Bt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(s,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Oa.subVectors(this.max,Ps),Er.subVectors(e.a,Ps),Cr.subVectors(e.b,Ps),Rr.subVectors(e.c,Ps),Si.subVectors(Cr,Er),bi.subVectors(Rr,Cr),Xi.subVectors(Er,Rr);let t=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Xi.z,Xi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Xi.z,0,-Xi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Xi.y,Xi.x,0];return!P0(t,Er,Cr,Rr,Oa)||(t=[1,0,0,0,1,0,0,0,1],!P0(t,Er,Cr,Rr,Oa))?!1:(Ua.crossVectors(Si,bi),t=[Ua.x,Ua.y,Ua.z],P0(t,Er,Cr,Rr,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new k,new k,new k,new k,new k,new k,new k,new k],kn=new k,La=new yn,Er=new k,Cr=new k,Rr=new k,Si=new k,bi=new k,Xi=new k,Ps=new k,Oa=new k,Ua=new k,qi=new k;function P0(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){qi.fromArray(i,s);let o=r.x*Math.abs(qi.x)+r.y*Math.abs(qi.y)+r.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Hp=new yn,Ts=new k,T0=new k,Pn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(T0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(T0)),this.expandByPoint(Ts.copy(e.center).sub(T0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new k,E0=new k,Na=new k,Mi=new k,C0=new k,za=new k,R0=new k,$r=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){E0.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(E0);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Mi.dot(this.direction),l=-Mi.dot(Na),c=Mi.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(E0).addScaledVector(Na,h),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,s){C0.subVectors(t,e),za.subVectors(n,e),R0.crossVectors(C0,za);let a=this.direction.dot(R0),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,e);let l=o*this.direction.dot(za.crossVectors(Mi,za));if(l<0)return null;let c=o*this.direction.dot(C0.cross(Mi));if(c<0||l+c>a)return null;let u=-o*Mi.dot(R0);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,a,o,l,c,u,d,h,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,h,p,g,x,m)}set(e,t,n,r,s,a,o,l,c,u,d,h,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Dr.setFromMatrixColumn(e,0).length(),s=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,x=c*d;t[0]=h+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wp,e,jp)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),wi.crossVectors(n,mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),wi.crossVectors(n,mn)),wi.normalize(),Fa.crossVectors(mn,wi),r[0]=wi.x,r[4]=Fa.x,r[8]=mn.x,r[1]=wi.y,r[5]=Fa.y,r[9]=mn.y,r[2]=wi.z,r[6]=Fa.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],A=n[3],M=n[7],w=n[11],T=n[15],b=r[0],C=r[4],I=r[8],S=r[12],v=r[1],D=r[5],U=r[9],B=r[13],H=r[2],X=r[6],K=r[10],ne=r[14],j=r[3],ie=r[7],Q=r[11],Pe=r[15];return s[0]=a*b+o*v+l*H+c*j,s[4]=a*C+o*D+l*X+c*ie,s[8]=a*I+o*U+l*K+c*Q,s[12]=a*S+o*B+l*ne+c*Pe,s[1]=u*b+d*v+h*H+p*j,s[5]=u*C+d*D+h*X+p*ie,s[9]=u*I+d*U+h*K+p*Q,s[13]=u*S+d*B+h*ne+p*Pe,s[2]=g*b+x*v+m*H+f*j,s[6]=g*C+x*D+m*X+f*ie,s[10]=g*I+x*U+m*K+f*Q,s[14]=g*S+x*B+m*ne+f*Pe,s[3]=A*b+M*v+w*H+T*j,s[7]=A*C+M*D+w*X+T*ie,s[11]=A*I+M*U+w*K+T*Q,s[15]=A*S+M*B+w*ne+T*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*d-r*c*d-s*o*h+n*c*h+r*o*p-n*l*p)+x*(+t*l*p-t*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*u-n*c*u)+f*(-r*o*u-t*l*d+t*o*h+r*a*d-n*a*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],A=d*m*c-x*h*c+x*l*p-o*m*p-d*l*f+o*h*f,M=g*h*c-u*m*c-g*l*p+a*m*p+u*l*f-a*h*f,w=u*x*c-g*d*c+g*o*p-a*x*p-u*o*f+a*d*f,T=g*d*l-u*x*l-g*o*h+a*x*h+u*o*m-a*d*m,b=t*A+n*M+r*w+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=A*C,e[1]=(x*h*s-d*m*s-x*r*p+n*m*p+d*r*f-n*h*f)*C,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*f+n*l*f)*C,e[3]=(d*l*s-o*h*s-d*r*c+n*h*c+o*r*p-n*l*p)*C,e[4]=M*C,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*f+t*h*f)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*f-t*l*f)*C,e[7]=(a*h*s-u*l*s+u*r*c-t*h*c-a*r*p+t*l*p)*C,e[8]=w*C,e[9]=(g*d*s-u*x*s-g*n*p+t*x*p+u*n*f-t*d*f)*C,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*f+t*o*f)*C,e[11]=(u*o*s-a*d*s-u*n*c+t*d*c+a*n*p-t*o*p)*C,e[12]=T*C,e[13]=(u*x*r-g*d*r+g*n*h-t*x*h-u*n*m+t*d*m)*C,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*C,e[15]=(a*d*r-u*o*r+u*n*l-t*d*l-a*n*h+t*o*h)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,g=s*d,x=a*u,m=a*d,f=o*d,A=l*c,M=l*u,w=l*d,T=n.x,b=n.y,C=n.z;return r[0]=(1-(x+f))*T,r[1]=(p+w)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(p-w)*b,r[5]=(1-(h+f))*b,r[6]=(m+A)*b,r[7]=0,r[8]=(g+M)*C,r[9]=(m-A)*C,r[10]=(1-(h+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Dr.set(r[0],r[1],r[2]).length(),a=Dr.set(r[4],r[5],r[6]).length(),o=Dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],In.copy(this);let c=1/s,u=1/a,d=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Un,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Un)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Os)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Un,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Un)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Os)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new k,In=new ft,Wp=new k(0,0,0),jp=new k(1,1,1),wi=new k,Fa=new k,mn=new k,Ku=new ft,Xu=new zn,Xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kp=0,qu=new k,kr=new zn,ai=new ft,Ba=new k,Es=new k,Xp=new k,qp=new zn,Ju=new k(1,0,0),$u=new k(0,1,0),Yu=new k(0,0,1),Zu={type:"added"},Jp={type:"removed"},Ir={type:"childadded",child:null},D0={type:"childremoved",child:null},ln=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Xn,n=new zn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Oe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Es,Ba,this.up):ai.lookAt(Ba,Es,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(ai),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),D0.child=e,this.dispatchEvent(D0),D0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ln.DEFAULT_UP=new k(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new k,oi=new k,k0=new k,li=new k,Lr=new k,Or=new k,Qu=new k,I0=new k,L0=new k,O0=new k,U0=new it,N0=new it,z0=new it,Ti=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ln.subVectors(e,t),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ln.subVectors(r,t),oi.subVectors(n,t),k0.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(oi),l=Ln.dot(k0),c=oi.dot(oi),u=oi.dot(k0),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return U0.setScalar(0),N0.setScalar(0),z0.setScalar(0),U0.fromBufferAttribute(e,t),N0.fromBufferAttribute(e,n),z0.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(U0,s.x),a.addScaledVector(N0,s.y),a.addScaledVector(z0,s.z),a}static isFrontFacing(e,t,n,r){return Ln.subVectors(n,t),oi.subVectors(e,t),Ln.cross(oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Ln.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Lr.subVectors(r,n),Or.subVectors(s,n),I0.subVectors(e,n);let l=Lr.dot(I0),c=Or.dot(I0);if(l<=0&&c<=0)return t.copy(n);L0.subVectors(e,r);let u=Lr.dot(L0),d=Or.dot(L0);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Lr,a);O0.subVectors(e,s);let p=Lr.dot(O0),g=Or.dot(O0);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Or,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Qu.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Qu,o);let f=1/(m+x+h);return a=x*f,o=h*f,t.copy(n).addScaledVector(Lr,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Va={h:0,s:0,l:0};function F0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rt.workingColorSpace){if(e=fc(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=F0(a,s,e+1/3),this.g=F0(a,s,e),this.b=F0(a,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return rt.workingToColorSpace(Kt.copy(this),e),Math.round(qe(Kt.r*255,0,255))*65536+Math.round(qe(Kt.g*255,0,255))*256+Math.round(qe(Kt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,r=Kt.g,s=Kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Dt){rt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,r=Kt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Va);let n=ks(Ai.h,Va.h,t),r=ks(Ai.s,Va.s,t),s=ks(Ai.l,Va.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new $e;$e.NAMES=eh;var $p=0,hi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Zi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ao,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==q0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fs=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new k,Ga=new nt,Yp=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=co,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==co&&(e.usage=this.usage),e}};var Bs=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zp=0,An=new ft,B0=new ln,Ur=new k,gn=new yn,Cs=new yn,Ot=new k,Pt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Vs:Bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return B0.lookAt(e),B0.updateMatrix(),this.applyMatrix4(B0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(gn.min,Cs.min),gn.expandByPoint(Ot),Ot.addVectors(gn.max,Cs.max),gn.expandByPoint(Ot)):(gn.expandByPoint(Cs.min),gn.expandByPoint(Cs.max))}gn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ot.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ot));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ot.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(e,c),Ot.add(Ur)),r=Math.max(r,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let c=new k,u=new k,d=new k,h=new nt,p=new nt,g=new nt,x=new k,m=new k;function f(I,S,v){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),h.fromBufferAttribute(s,I),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,v),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),o[I].add(x),o[S].add(x),o[v].add(x),l[I].add(m),l[S].add(m),l[v].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,S=A.length;I<S;++I){let v=A[I],D=v.start,U=v.count;for(let B=D,H=D+U;B<H;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new k,w=new k,T=new k,b=new k;function C(I){T.fromBufferAttribute(r,I),b.copy(T);let S=o[I];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),w.crossVectors(b,S);let D=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,D)}for(let I=0,S=A.length;I<S;++I){let v=A[I],D=v.start,U=v.count;for(let B=D,H=D+U;B<H;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new Et(h,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ed=new ft,Ji=new $r,Ha=new Pn,td=new k,Wa=new k,ja=new k,Ka=new k,V0=new k,Xa=new k,nd=new k,qa=new k,Tt=class extends ln{constructor(e=new Pt,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Xa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(V0.fromBufferAttribute(d,e),a?Xa.addScaledVector(V0,u):Xa.addScaledVector(V0.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(Ha.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ha,td)===null||Ji.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(ed.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(ed),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],A=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=A,T=M;w<T;w+=3){let b=o.getX(w),C=o.getX(w+1),I=o.getX(w+2);r=Ja(this,f,e,n,c,u,d,b,C,I),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=o.getX(m),M=o.getX(m+1),w=o.getX(m+2);r=Ja(this,a,e,n,c,u,d,A,M,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],A=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=A,T=M;w<T;w+=3){let b=w,C=w+1,I=w+2;r=Ja(this,f,e,n,c,u,d,b,C,I),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=m,M=m+1,w=m+2;r=Ja(this,a,e,n,c,u,d,A,M,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Qp(i,e,t,n,r,s,a,o){let l;if(e.side===Ut?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Nn,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Ja(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Wa),i.getVertexPosition(l,ja),i.getVertexPosition(c,Ka);let u=Qp(i,e,t,n,Wa,ja,Ka,nd);if(u){let d=new k;Ti.getBarycoord(nd,Wa,ja,Ka,d),r&&(u.uv=Ti.getInterpolatedAttribute(r,o,l,c,d,new nt)),s&&(u.uv1=Ti.getInterpolatedAttribute(s,o,l,c,d,new nt)),a&&(u.normal=Ti.getInterpolatedAttribute(a,o,l,c,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Ti.getNormal(Wa,ja,Ka,h.normal),u.face=h,u.barycoord=d}return u}var Yr=class i extends Pt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function g(x,m,f,A,M,w,T,b,C,I,S){let v=w/C,D=T/I,U=w/2,B=T/2,H=b/2,X=C+1,K=I+1,ne=0,j=0,ie=new k;for(let Q=0;Q<K;Q++){let Pe=Q*D-B;for(let Ye=0;Ye<X;Ye++){let st=Ye*v-U;ie[x]=st*A,ie[m]=Pe*M,ie[f]=H,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[f]=b>0?1:-1,u.push(ie.x,ie.y,ie.z),d.push(Ye/C),d.push(1-Q/I),ne+=1}}for(let Q=0;Q<I;Q++)for(let Pe=0;Pe<C;Pe++){let Ye=h+Pe+X*Q,st=h+Pe+X*(Q+1),ot=h+(Pe+1)+X*(Q+1),lt=h+(Pe+1)+X*Q;l.push(Ye,st,lt),l.push(st,ot,lt),j+=6}o.addGroup(p,j,S),p+=j,h+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let r in n)e[r]=n[r]}return e}function em(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var la={clone:cr,merge:Xt},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gs=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new k,id=new nt,rd=new nt,Ft=class extends Gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,id,rd),t.subVectors(rd,id)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,zr=1,po=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(Nr,zr,e,t);r.layers=this.layers,this.add(r);let s=new Ft(Nr,zr,e,t);s.layers=this.layers,this.add(s);let a=new Ft(Nr,zr,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Nr,zr,e,t);o.layers=this.layers,this.add(o);let l=new Ft(Nr,zr,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Nr,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hs=class extends Bt{constructor(e=[],t=ar,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mo=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yr(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Jn});s.uniforms.tEquirect.value=t;let a=new Tt(r,s),o=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Qt),new po(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},xn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Qr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=co,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new k,Fn=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Us("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Us("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var es=class extends Bt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=on,u=on,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var G0=new k,rm=new k,sm=new Oe,jn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=G0.subVectors(n,t).cross(rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(G0),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sm.getNormalMatrix(e),r=this.coplanarPoint(G0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Pn,am=new nt(.5,.5),$a=new k,Ws=class{constructor(e=new jn,t=new jn,n=new jn,r=new jn,s=new jn,a=new jn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],x=s[9],m=s[10],f=s[11],A=s[12],M=s[13],w=s[14],T=s[15];if(r[0].setComponents(c-a,p-u,f-g,T-A).normalize(),r[1].setComponents(c+a,p+u,f+g,T+A).normalize(),r[2].setComponents(c+o,p+d,f+x,T+M).normalize(),r[3].setComponents(c-o,p-d,f-x,T-M).normalize(),n)r[4].setComponents(l,h,m,w).normalize(),r[5].setComponents(c-l,p-h,f-m,T-w).normalize();else if(r[4].setComponents(c-l,p-h,f-m,T-w).normalize(),t===Un)r[5].setComponents(c+l,p+h,f+m,T+w).normalize();else if(t===Os)r[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=am.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($a.x=r.normal.x>0?e.max.x:e.min.x,$a.y=r.normal.y>0?e.max.y:e.min.y,$a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tr=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xo=new k,yo=new k,sd=new ft,Rs=new $r,Ya=new Pn,H0=new k,ad=new k,nr=class extends ln{constructor(e=new Pt,t=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)xo.fromBufferAttribute(t,r-1),yo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=xo.distanceTo(yo);e.setAttribute("lineDistance",new St(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Ya.radius+=s,e.ray.intersectsSphere(Ya)===!1)return;sd.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(sd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let f=u.getX(x),A=u.getX(x+1),M=Za(this,e,Rs,l,f,A,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),f=Za(this,e,Rs,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let f=Za(this,e,Rs,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Za(this,e,Rs,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Za(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(xo.fromBufferAttribute(o,r),yo.fromBufferAttribute(o,s),t.distanceSqToSegment(xo,yo,H0,ad)>n)return;H0.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(H0);if(!(c<e.near||c>e.far))return{distance:c,point:ad.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var js=class extends nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vo=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new ft,J0=new $r,Qa=new Pn,eo=new k,Ks=class extends ln{constructor(e=new Pt,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Qa.radius+=s,e.ray.intersectsSphere(Qa)===!1)return;od.copy(r).invert(),J0.copy(e.ray).applyMatrix4(od);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,x=p;g<x;g++){let m=c.getX(g);eo.fromBufferAttribute(d,m),ld(eo,m,l,r,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,x=p;g<x;g++)eo.fromBufferAttribute(d,g),ld(eo,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ld(i,e,t,n,r,s,a){let o=J0.distanceSqToPoint(i);if(o<t){let l=new k;J0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xs=class extends Bt{constructor(e,t,n=Ii,r,s,a,o=on,l=on,c,u=Wr,d=1){if(u!==Wr&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qs=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Js=class i extends Pt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],p=[],g=0,x=[],m=n/2,f=0;A(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function A(){let w=new k,T=new k,b=0,C=(t-e)/n;for(let I=0;I<=s;I++){let S=[],v=I/s,D=v*(t-e)+e;for(let U=0;U<=r;U++){let B=U/r,H=B*l+o,X=Math.sin(H),K=Math.cos(H);T.x=D*X,T.y=-v*n+m,T.z=D*K,d.push(T.x,T.y,T.z),w.set(X,C,K).normalize(),h.push(w.x,w.y,w.z),p.push(B,1-v),S.push(g++)}x.push(S)}for(let I=0;I<r;I++)for(let S=0;S<s;S++){let v=x[S][I],D=x[S+1][I],U=x[S+1][I+1],B=x[S][I+1];(e>0||S!==0)&&(u.push(v,D,B),b+=3),(t>0||S!==s-1)&&(u.push(D,U,B),b+=3)}c.addGroup(f,b,0),f+=b}function M(w){let T=g,b=new nt,C=new k,I=0,S=w===!0?e:t,v=w===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,m*v,0),h.push(0,v,0),p.push(.5,.5),g++;let D=g;for(let U=0;U<=r;U++){let H=U/r*l+o,X=Math.cos(H),K=Math.sin(H);C.x=S*K,C.y=m*v,C.z=S*X,d.push(C.x,C.y,C.z),h.push(0,v,0),b.x=X*.5+.5,b.y=K*.5*v+.5,p.push(b.x,b.y),g++}for(let U=0;U<r;U++){let B=T+U,H=D+U;w===!0?u.push(H,H+1,B):u.push(H+1,H,B),I+=3}c.addGroup(f,I,w===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ir=class i extends Pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let A=f*h-a;for(let M=0;M<c;M++){let w=M*d-s;g.push(w,-A,0),x.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<o;A++){let M=A+c*f,w=A+c*(f+1),T=A+1+c*(f+1),b=A+1+c*f;p.push(M,w,b),p.push(w,T,b)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$s=class i extends Pt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/r,p=new k,g=new nt;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let f=s+m/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<r;x++){let m=x*(n+1);for(let f=0;f<n;f++){let A=f+m,M=A,w=A+n+1,T=A+n+2,b=A+1;o.push(M,w,b),o.push(w,T,b)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ci=class i extends Pt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new k,h=new k,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let A=[],M=f/n,w=0;f===0&&a===0?w=.5/t:f===n&&l===Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){let b=T/t;d.x=-e*Math.cos(r+b*s)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(r+b*s)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(b+w,1-M),A.push(c++)}u.push(A)}for(let f=0;f<n;f++)for(let A=0;A<t;A++){let M=u[f][A+1],w=u[f][A],T=u[f+1][A],b=u[f+1][A+1];(f!==0||a>0)&&p.push(M,w,b),(f!==n-1||l<Math.PI)&&p.push(w,T,b)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class extends Pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new k,s=new k;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start,p=d.count;for(let g=h,x=h+p;g<x;g+=3)for(let m=0;m<3;m++){let f=o.getX(g+m),A=o.getX(g+(m+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,A),cd(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,d),cd(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new St(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function cd(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}var _o=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bo=class extends rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:j0,endingEnd:j0}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case K0:s=e,o=2*t-n;break;case X0:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case K0:a=e,l=2*n-t;break;case X0:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,f=-h*m+2*h*x-h*g,A=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,w=p*m-p*x;for(let T=0;T!==o;++T)s[T]=f*a[u+T]+A*a[c+T]+M*a[l+T]+w*a[d+T];return s}},Mo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},wo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&om(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===io,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=lo;var Ri=class extends vn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Is;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};Ao.prototype.ValueTypeName="color";var Po=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};Po.prototype.ValueTypeName="number";var To=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Zs=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends vn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Is;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};Eo.prototype.ValueTypeName="vector";var ro={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Co=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},th=new Co,ts=class{constructor(e){this.manager=e!==void 0?e:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=new WeakMap,Ro=class extends ts{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ro.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Fr.get(a);d===void 0&&(d=[],Fr.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=jr("img");function l(){u(),t&&t(this);let d=Fr.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}Fr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),ro.remove(`image:${e}`);let h=Fr.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(d)}Fr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ro.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Qs=class extends ts{constructor(e){super(e)}load(e,t,n,r){let s=new Bt,a=new Ro(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}};var Do=class extends Gs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ea=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ko=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gc="\\[\\]\\.:\\/",lm=new RegExp("["+gc+"]","g"),xc="[^"+gc+"]",cm="[^"+gc.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",xc),dm=/(WCOD+)?/.source.replace("WCOD",cm),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),pm=new RegExp("^"+um+dm+hm+fm+"$"),mm=["material","materials","bones","map"],$0=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);mm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=$0;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var ki=class extends go{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var ud=new k,no=new k,Br=new k,Vr=new k,W0=new k,gm=new k,xm=new k,ta=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ud.subVectors(e,this.start),no.subVectors(this.end,this.start);let n=no.dot(no),s=no.dot(ud)/n;return t&&(s=qe(s,0,1)),s}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=gm,n=xm){let r=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,u=e.end;Br.subVectors(c,o),Vr.subVectors(u,l),W0.subVectors(o,l);let d=Br.dot(Br),h=Vr.dot(Vr),p=Vr.dot(W0);if(d<=r&&h<=r)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=r)s=0,a=p/h,a=qe(a,0,1);else{let g=Br.dot(W0);if(h<=r)a=0,s=qe(-g/d,0,1);else{let x=Br.dot(Vr),m=d*h-x*x;m!==0?s=qe((x*p-g*h)/m,0,1):s=0,a=(x*s+p)/h,a<0?(a=0,s=qe(-g/d,0,1)):a>1&&(a=1,s=qe((x-g)/d,0,1))}}return t.copy(o).add(Br.multiplyScalar(s)),n.copy(l).add(Vr.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function yc(i,e,t,n){let r=ym(n);switch(t){case oc:return i*e;case cc:return i*e/r.components*r.byteLength;case Xo:return i*e/r.components*r.byteLength;case qo:return i*e*2/r.components*r.byteLength;case Jo:return i*e*2/r.components*r.byteLength;case lc:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case $o:return i*e*4/r.components*r.byteLength;case ra:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case el:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case vl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ml:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i){switch(i){case $n:case ic:return{byteLength:1,components:1};case ns:case rc:case lr:return{byteLength:2,components:1};case jo:case Ko:return{byteLength:2,components:4};case Ii:case Wo:case Yn:return{byteLength:4,components:1};case sc:case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function wh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _m(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,jm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,f1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,v1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,r2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,s2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,a2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o2=`#ifdef USE_SKINNING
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
#endif`,l2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c2=`#ifdef USE_SKINNING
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
#endif`,u2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m2=`#ifdef USE_TRANSMISSION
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S2=`uniform sampler2D t2D;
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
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
}`,T2=`#if DEPTH_PACKING == 3200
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
}`,E2=`#define DISTANCE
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
}`,C2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`uniform float scale;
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
}`,I2=`uniform vec3 diffuse;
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
}`,L2=`#include <common>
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
}`,O2=`uniform vec3 diffuse;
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
}`,U2=`#define LAMBERT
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
}`,N2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z2=`#define MATCAP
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
}`,F2=`#define MATCAP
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
}`,B2=`#define NORMAL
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
}`,V2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G2=`#define PHONG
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
}`,H2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,W2=`#define STANDARD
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
}`,j2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,K2=`#define TOON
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
}`,X2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,q2=`uniform float size;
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
}`,J2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,Y2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Z2=`uniform float rotation;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Sm,alphahash_pars_fragment:bm,alphamap_fragment:Mm,alphamap_pars_fragment:wm,alphatest_fragment:Am,alphatest_pars_fragment:Pm,aomap_fragment:Tm,aomap_pars_fragment:Em,batching_pars_vertex:Cm,batching_vertex:Rm,begin_vertex:Dm,beginnormal_vertex:km,bsdfs:Im,iridescence_fragment:Lm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Fm,color_fragment:Bm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Hm,common:Wm,cube_uv_reflection_fragment:jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Jm,emissivemap_pars_fragment:$m,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Qm,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:f1,envmap_vertex:i1,fog_vertex:r1,fog_pars_vertex:s1,fog_fragment:a1,fog_pars_fragment:o1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:d1,lights_pars_begin:h1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:y1,lights_physical_pars_fragment:v1,lights_fragment_begin:_1,lights_fragment_maps:S1,lights_fragment_end:b1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:P1,map_fragment:T1,map_pars_fragment:E1,map_particle_fragment:C1,map_particle_pars_fragment:R1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:k1,morphinstance_vertex:I1,morphcolor_vertex:L1,morphnormal_vertex:O1,morphtarget_pars_vertex:U1,morphtarget_vertex:N1,normal_fragment_begin:z1,normal_fragment_maps:F1,normal_pars_fragment:B1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:Q1,roughnessmap_fragment:e2,roughnessmap_pars_fragment:t2,shadowmap_pars_fragment:n2,shadowmap_pars_vertex:i2,shadowmap_vertex:r2,shadowmask_pars_fragment:s2,skinbase_vertex:a2,skinning_pars_vertex:o2,skinning_vertex:l2,skinnormal_vertex:c2,specularmap_fragment:u2,specularmap_pars_fragment:d2,tonemapping_fragment:h2,tonemapping_pars_fragment:f2,transmission_fragment:p2,transmission_pars_fragment:m2,uv_pars_fragment:g2,uv_pars_vertex:x2,uv_vertex:y2,worldpos_vertex:v2,background_vert:_2,background_frag:S2,backgroundCube_vert:b2,backgroundCube_frag:M2,cube_vert:w2,cube_frag:A2,depth_vert:P2,depth_frag:T2,distanceRGBA_vert:E2,distanceRGBA_frag:C2,equirect_vert:R2,equirect_frag:D2,linedashed_vert:k2,linedashed_frag:I2,meshbasic_vert:L2,meshbasic_frag:O2,meshlambert_vert:U2,meshlambert_frag:N2,meshmatcap_vert:z2,meshmatcap_frag:F2,meshnormal_vert:B2,meshnormal_frag:V2,meshphong_vert:G2,meshphong_frag:H2,meshphysical_vert:W2,meshphysical_frag:j2,meshtoon_vert:K2,meshtoon_frag:X2,points_vert:q2,points_frag:J2,shadow_vert:$2,shadow_frag:Y2,sprite_vert:Z2,sprite_frag:Q2},ae={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},en={basic:{uniforms:Xt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Xt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Xt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Xt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Xt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new $e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Xt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Xt([ae.points,ae.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Xt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Xt([ae.common,ae.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Xt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Xt([ae.sprite,ae.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Xt([ae.common,ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Xt([ae.lights,ae.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};en.physical={uniforms:Xt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Al={r:0,b:0,g:0},ur=new Xn,e3=new ft;function t3(i,e,t,n,r,s,a){let o=new $e(0),l=s===!0?0:1,c,u,d=null,h=0,p=null;function g(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?t:e).get(w)),w}function x(M){let w=!1,T=g(M);T===null?f(o,l):T&&T.isColor&&(f(T,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,w){let T=g(w);T&&(T.isCubeTexture||T.mapping===na)?(u===void 0&&(u=new Tt(new Yr(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:cr(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ur.copy(w.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e3.makeRotationFromEuler(ur)),u.material.toneMapped=rt.getTransfer(T.colorSpace)!==ht,(d!==T||h!==T.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,p=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Tt(new ir(2,2),new _t({name:"BackgroundMaterial",uniforms:cr(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=rt.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,w){M.getRGB(Al,mc(i)),n.buffers.color.setClear(Al.r,Al.g,Al.b,w,a)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),l=w,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:x,addToRenderList:m,dispose:A}}function n3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(v,D,U,B,H){let X=!1,K=d(B,U,D);s!==K&&(s=K,c(s.object)),X=p(v,B,U,H),X&&g(v,B,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(v,D,U,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,D,U){let B=U.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let X=H[D.id];X===void 0&&(X={},H[D.id]=X);let K=X[B];return K===void 0&&(K=h(l()),X[B]=K),K}function h(v){let D=[],U=[],B=[];for(let H=0;H<t;H++)D[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,D,U,B){let H=s.attributes,X=D.attributes,K=0,ne=U.getAttributes();for(let j in ne)if(ne[j].location>=0){let Q=H[j],Pe=X[j];if(Pe===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Pe=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Pe=v.instanceColor)),Q===void 0||Q.attribute!==Pe||Pe&&Q.data!==Pe.data)return!0;K++}return s.attributesNum!==K||s.index!==B}function g(v,D,U,B){let H={},X=D.attributes,K=0,ne=U.getAttributes();for(let j in ne)if(ne[j].location>=0){let Q=X[j];Q===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor));let Pe={};Pe.attribute=Q,Q&&Q.data&&(Pe.data=Q.data),H[j]=Pe,K++}s.attributes=H,s.attributesNum=K,s.index=B}function x(){let v=s.newAttributes;for(let D=0,U=v.length;D<U;D++)v[D]=0}function m(v){f(v,0)}function f(v,D){let U=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;U[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),H[v]!==D&&(i.vertexAttribDivisor(v,D),H[v]=D)}function A(){let v=s.newAttributes,D=s.enabledAttributes;for(let U=0,B=D.length;U<B;U++)D[U]!==v[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function M(v,D,U,B,H,X,K){K===!0?i.vertexAttribIPointer(v,D,U,H,X):i.vertexAttribPointer(v,D,U,B,H,X)}function w(v,D,U,B){x();let H=B.attributes,X=U.getAttributes(),K=D.defaultAttributeValues;for(let ne in X){let j=X[ne];if(j.location>=0){let ie=H[ne];if(ie===void 0&&(ne==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),ne==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){let Q=ie.normalized,Pe=ie.itemSize,Ye=e.get(ie);if(Ye===void 0)continue;let st=Ye.buffer,ot=Ye.type,lt=Ye.bytesPerElement,q=ot===i.INT||ot===i.UNSIGNED_INT||ie.gpuType===Wo;if(ie.isInterleavedBufferAttribute){let Y=ie.data,ge=Y.stride,F=ie.offset;if(Y.isInstancedInterleavedBuffer){for(let ve=0;ve<j.locationSize;ve++)f(j.location+ve,Y.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ve=0;ve<j.locationSize;ve++)m(j.location+ve);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ve=0;ve<j.locationSize;ve++)M(j.location+ve,Pe/j.locationSize,ot,Q,ge*lt,(F+Pe/j.locationSize*ve)*lt,q)}else{if(ie.isInstancedBufferAttribute){for(let Y=0;Y<j.locationSize;Y++)f(j.location+Y,ie.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Y=0;Y<j.locationSize;Y++)m(j.location+Y);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Y=0;Y<j.locationSize;Y++)M(j.location+Y,Pe/j.locationSize,ot,Q,Pe*lt,Pe/j.locationSize*Y*lt,q)}}else if(K!==void 0){let Q=K[ne];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(j.location,Q);break;case 3:i.vertexAttrib3fv(j.location,Q);break;case 4:i.vertexAttrib4fv(j.location,Q);break;default:i.vertexAttrib1fv(j.location,Q)}}}}A()}function T(){I();for(let v in n){let D=n[v];for(let U in D){let B=D[U];for(let H in B)u(B[H].object),delete B[H];delete D[U]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let U in D){let B=D[U];for(let H in B)u(B[H].object),delete B[H];delete D[U]}delete n[v.id]}function C(v){for(let D in n){let U=n[D];if(U[v.id]===void 0)continue;let B=U[v.id];for(let H in B)u(B[H].object),delete B[H];delete U[v.id]}}function I(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function i3(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function r3(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==$n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yn&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:w,vertexTextures:T,maxSamples:b}}function s3(i){let e=this,t=null,n=0,r=!1,s=!1,a=new jn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let A=s?0:n,M=A*4,w=f.clippingState||null;l.value=w,w=u(g,h,M,p);for(let T=0;T!==M;++T)w[T]=t[T];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,w=p;M!==x;++M,w+=4)a.copy(d[M]).applyMatrix4(A,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function a3(i){let e=new WeakMap;function t(a,o){return o===Vo?a.mapping=ar:o===Go&&(a.mapping=or),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Vo||o===Go)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new mo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Li=4,nh=[.125,.215,.35,.446,.526,.582],hr=20,o3=256,ca=new Do,ih=new $e,vc=null,_c=0,Sc=0,bc=!1,l3=new k,Tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=l3}=s;vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,_c,Sc),this._renderer.xr.enabled=bc,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:lr,format:cn,colorSpace:er,depthBuffer:!1},r=rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=c3(s)),this._blurMaterial=d3(s,e,t),this._ggxMaterial=u3(s,e,t)}return r}_compileMaterial(e){let t=new Tt(new Pt,e);this._renderer.compile(t,ca)}_sceneToCubeUV(e,t,n,r,s){let l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(ih),d.toneMapping=fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tt(new Yr,new Fs({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,f=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,f=!0):(m.color.copy(ih),f=!0);for(let M=0;M<6;M++){let w=M%3;w===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):w===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));let T=this._cubeSize;ss(r,w*T,M>2?T:0,T,T),d.setRenderTarget(r),f&&d.render(x,l),d.render(e,l)}d.toneMapping=p,d.autoClear=h,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ar||e.mapping===or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ca)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=.05+c*.95,p=d*h,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-Li?n-g+Li:0),f=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,ss(s,m,f,3*x,2*x),r.setRenderTarget(s),r.render(o,ca),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,ss(e,m,f,3*x,2*x),r.setRenderTarget(e),r.render(o,ca)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[r];d.material=c;let h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*hr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):hr;m>hr&&Ve(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);let f=[],A=0;for(let C=0;C<hr;++C){let I=C/x,S=Math.exp(-I*I/2);f.push(S),C===0?A+=S:C<m&&(A+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/A;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-n;let w=this._sizeLods[r],T=3*w*(r>M-Li?r-M+Li:0),b=4*(this._cubeSize-w);ss(t,T,b,3*w,2*w),l.setRenderTarget(t),l.render(d,ca)}};function c3(i){let e=[],t=[],n=[],r=i,s=i-Li+1+nh.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Li?l=nh[a-i+Li-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,f=1,A=new Float32Array(x*g*p),M=new Float32Array(m*g*p),w=new Float32Array(f*g*p);for(let b=0;b<p;b++){let C=b%3*2/3-1,I=b>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];A.set(S,x*g*b),M.set(h,m*g*b);let v=[b,b,b,b,b,b];w.set(v,f*g*b)}let T=new Pt;T.setAttribute("position",new Et(A,x)),T.setAttribute("uv",new Et(M,m)),T.setAttribute("faceIndex",new Et(w,f)),n.push(new Tt(T,null)),r>Li&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function rh(i,e,t){let n=new Kn(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function u3(i,e,t){return new _t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:o3,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function d3(i,e,t){let n=new Float32Array(hr),r=new k(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function sh(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function ah(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h3(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Vo||l===Go,u=l===ar||l===or;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Tl(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Tl(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function f3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xr("WebGLRenderer: "+n+" extension not supported."),r}}}function p3(i,e,t,n){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let A=p.array;x=p.version;for(let M=0,w=A.length;M<w;M+=3){let T=A[M+0],b=A[M+1],C=A[M+2];h.push(T,b,b,C,C,T)}}else if(g!==void 0){let A=g.array;x=g.version;for(let M=0,w=A.length/3-1;M<w;M+=3){let T=M+0,b=M+1,C=M+2;h.push(T,b,b,C,C,T)}}else return;let m=new(hc(h)?Vs:Bs)(h,1);m.version=x;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function m3(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*a),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*a,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(h,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,x,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*x[A];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function g3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function x3(i,e,t){let n=new WeakMap,r=new it;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*T*4*d),C=new Ns(b,w,T,d);C.type=Yn,C.needsUpdate=!0;let I=M*4;for(let v=0;v<d;v++){let D=m[v],U=f[v],B=A[v],H=w*T*4*v;for(let X=0;X<D.count;X++){let K=X*I;p===!0&&(r.fromBufferAttribute(D,X),b[H+K+0]=r.x,b[H+K+1]=r.y,b[H+K+2]=r.z,b[H+K+3]=0),g===!0&&(r.fromBufferAttribute(U,X),b[H+K+4]=r.x,b[H+K+5]=r.y,b[H+K+6]=r.z,b[H+K+7]=0),x===!0&&(r.fromBufferAttribute(B,X),b[H+K+8]=r.x,b[H+K+9]=r.y,b[H+K+10]=r.z,b[H+K+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:C,size:new nt(w,T)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function y3(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Ah=new Bt,oh=new Xs(1,1),Ph=new Ns,Th=new fo,Eh=new Hs,lh=[],ch=[],uh=new Float32Array(16),dh=new Float32Array(9),hh=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=lh[r];if(s===void 0&&(s=new Float32Array(r),lh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rl(i,e){let t=ch[e];t===void 0&&(t=new Int32Array(e),ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function S3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function b3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function M3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(kt(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),It(t,n)}}function w3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(kt(t,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),It(t,n)}}function A3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(kt(t,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),It(t,n)}}function P3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function E3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function C3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function R3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function k3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function I3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function L3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(oh.compareFunction=uc,s=oh):s=Ah,t.setTexture2D(e||s,r)}function O3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Th,r)}function U3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Eh,r)}function N3(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ph,r)}function z3(i){switch(i){case 5126:return v3;case 35664:return _3;case 35665:return S3;case 35666:return b3;case 35674:return M3;case 35675:return w3;case 35676:return A3;case 5124:case 35670:return P3;case 35667:case 35671:return T3;case 35668:case 35672:return E3;case 35669:case 35673:return C3;case 5125:return R3;case 36294:return D3;case 36295:return k3;case 36296:return I3;case 35678:case 36198:case 36298:case 36306:case 35682:return L3;case 35679:case 36299:case 36307:return O3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return N3}}function F3(i,e){i.uniform1fv(this.addr,e)}function B3(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function V3(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function G3(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function H3(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W3(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j3(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K3(i,e){i.uniform1iv(this.addr,e)}function X3(i,e){i.uniform2iv(this.addr,e)}function q3(i,e){i.uniform3iv(this.addr,e)}function J3(i,e){i.uniform4iv(this.addr,e)}function $3(i,e){i.uniform1uiv(this.addr,e)}function Y3(i,e){i.uniform2uiv(this.addr,e)}function Z3(i,e){i.uniform3uiv(this.addr,e)}function Q3(i,e){i.uniform4uiv(this.addr,e)}function eg(i,e,t){let n=this.cache,r=e.length,s=Rl(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Ah,s[a])}function tg(i,e,t){let n=this.cache,r=e.length,s=Rl(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Th,s[a])}function ng(i,e,t){let n=this.cache,r=e.length,s=Rl(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Eh,s[a])}function ig(i,e,t){let n=this.cache,r=e.length,s=Rl(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ph,s[a])}function rg(i){switch(i){case 5126:return F3;case 35664:return B3;case 35665:return V3;case 35666:return G3;case 35674:return H3;case 35675:return W3;case 35676:return j3;case 5124:case 35670:return K3;case 35667:case 35671:return X3;case 35668:case 35672:return q3;case 35669:case 35673:return J3;case 5125:return $3;case 36294:return Y3;case 36295:return Z3;case 36296:return Q3;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z3(t.type)}},Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rg(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function fh(i,e){i.seq.push(e),i.map[e.id]=e}function sg(i,e,t){let n=i.name,r=n.length;for(Mc.lastIndex=0;;){let s=Mc.exec(n),a=Mc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){fh(t,c===void 0?new wc(o,i,e):new Ac(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Pc(o),fh(t,d)),t=d}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);sg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function ph(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ag=37297,og=0;function lg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var mh=new Oe;function cg(i){rt._getMatrix(mh,rt.workingColorSpace,i);let e=`mat3( ${mh.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Ls:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+lg(i.getShaderSource(e),o)}else return s}function ug(i,e){let t=cg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dg(i,e){let t;switch(e){case Ld:t="Linear";break;case Od:t="Reinhard";break;case Ud:t="Cineon";break;case Nd:t="ACESFilmic";break;case Fd:t="AgX";break;case Bo:t="Neutral";break;case zd:t="Custom";break;default:Ve("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new k;function hg(){rt.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function pg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ua(i){return i!==""}function xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(gg,yg)}var xg=new Map;function yg(i,e){let t=Je[e];if(t===void 0){let n=xg.get(e);if(n!==void 0)t=Je[n],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tc(t)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(vg,_g)}function _g(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _h(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Z0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case or:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case or:e="ENVMAP_MODE_REFRACTION";break}return e}function wg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tc:e="ENVMAP_BLENDING_MULTIPLY";break;case kd:e="ENVMAP_BLENDING_MIX";break;case Id:e="ENVMAP_BLENDING_ADD";break}return e}function Ag(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sg(t),c=bg(t),u=Mg(t),d=wg(t),h=Ag(t),p=fg(t),g=pg(s),x=r.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ua).join(`
`),f.length>0&&(f+=`
`)):(m=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),f=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Je.tonemapping_pars_fragment:"",t.toneMapping!==fi?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ug("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Tc(a),a=xh(a,t),a=yh(a,t),o=Tc(o),o=xh(o,t),o=yh(o,t),a=vh(a),o=vh(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=A+m+a,w=A+f+o,T=ph(r,r.VERTEX_SHADER,M),b=ph(r,r.FRAGMENT_SHADER,w);r.attachShader(x,T),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(D){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(b)||"",X=U.trim(),K=B.trim(),ne=H.trim(),j=!0,ie=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,b);else{let Q=gh(r,T,"vertex"),Pe=gh(r,b,"fragment");Qe("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+Q+`
`+Pe)}else X!==""?Ve("WebGLProgram: Program Info Log:",X):(K===""||ne==="")&&(ie=!1);ie&&(D.diagnostics={runnable:j,programLog:X,vertexShader:{log:K,prefix:m},fragmentShader:{log:ne,prefix:f}})}r.deleteShader(T),r.deleteShader(b),I=new as(r,x),S=mg(r,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,ag)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var Tg=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cc(e),t.set(e,n)),n}},Cc=class{constructor(e){this.id=Tg++,this.code=e,this.usedTimes=0}};function Eg(i,e,t,n,r,s,a){let o=new zs,l=new Ec,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,D,U,B){let H=U.fog,X=B.geometry,K=S.isMeshStandardMaterial?U.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||K),j=ne&&ne.mapping===na?ne.image.height:null,ie=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&Ve("WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pe=Q!==void 0?Q.length:0,Ye=0;X.morphAttributes.position!==void 0&&(Ye=1),X.morphAttributes.normal!==void 0&&(Ye=2),X.morphAttributes.color!==void 0&&(Ye=3);let st,ot,lt,q;if(ie){let pt=en[ie];st=pt.vertexShader,ot=pt.fragmentShader}else st=S.vertexShader,ot=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),q=l.getFragmentShaderID(S);let Y=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),F=B.isInstancedMesh===!0,ve=B.isBatchedMesh===!0,Ze=!!S.map,Ie=!!S.matcap,_e=!!ne,Ge=!!S.aoMap,E=!!S.lightMap,Ee=!!S.bumpMap,We=!!S.normalMap,et=!!S.displacementMap,Se=!!S.emissiveMap,ct=!!S.metalnessMap,Re=!!S.roughnessMap,Xe=S.anisotropy>0,P=S.clearcoat>0,y=S.dispersion>0,z=S.iridescence>0,J=S.sheen>0,Z=S.transmission>0,W=Xe&&!!S.anisotropyMap,Te=P&&!!S.clearcoatMap,ue=P&&!!S.clearcoatNormalMap,De=P&&!!S.clearcoatRoughnessMap,Ae=z&&!!S.iridescenceMap,ee=z&&!!S.iridescenceThicknessMap,se=J&&!!S.sheenColorMap,ze=J&&!!S.sheenRoughnessMap,Le=!!S.specularMap,me=!!S.specularColorMap,He=!!S.specularIntensityMap,R=Z&&!!S.transmissionMap,de=Z&&!!S.thicknessMap,oe=!!S.gradientMap,le=!!S.alphaMap,te=S.alphaTest>0,$=!!S.alphaHash,be=!!S.extensions,Ke=fi;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let yt={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:st,fragmentShader:ot,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ve,batchingColor:ve&&B._colorsTexture!==null,instancing:F,instancingColor:F&&B.instanceColor!==null,instancingMorph:F&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:er,alphaToCoverage:!!S.alphaToCoverage,map:Ze,matcap:Ie,envMap:_e,envMapMode:_e&&ne.mapping,envMapCubeUVHeight:j,aoMap:Ge,lightMap:E,bumpMap:Ee,normalMap:We,displacementMap:h&&et,emissiveMap:Se,normalMapObjectSpace:We&&S.normalMapType===Wd,normalMapTangentSpace:We&&S.normalMapType===Hd,metalnessMap:ct,roughnessMap:Re,anisotropy:Xe,anisotropyMap:W,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:ue,clearcoatRoughnessMap:De,dispersion:y,iridescence:z,iridescenceMap:Ae,iridescenceThicknessMap:ee,sheen:J,sheenColorMap:se,sheenRoughnessMap:ze,specularMap:Le,specularColorMap:me,specularIntensityMap:He,transmission:Z,transmissionMap:R,thicknessMap:de,gradientMap:oe,opaque:S.transparent===!1&&S.blending===Zi&&S.alphaToCoverage===!1,alphaMap:le,alphaTest:te,alphaHash:$,combine:S.combine,mapUv:Ze&&x(S.map.channel),aoMapUv:Ge&&x(S.aoMap.channel),lightMapUv:E&&x(S.lightMap.channel),bumpMapUv:Ee&&x(S.bumpMap.channel),normalMapUv:We&&x(S.normalMap.channel),displacementMapUv:et&&x(S.displacementMap.channel),emissiveMapUv:Se&&x(S.emissiveMap.channel),metalnessMapUv:ct&&x(S.metalnessMap.channel),roughnessMapUv:Re&&x(S.roughnessMap.channel),anisotropyMapUv:W&&x(S.anisotropyMap.channel),clearcoatMapUv:Te&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(S.sheenRoughnessMap.channel),specularMapUv:Le&&x(S.specularMap.channel),specularColorMapUv:me&&x(S.specularColorMap.channel),specularIntensityMapUv:He&&x(S.specularIntensityMap.channel),transmissionMapUv:R&&x(S.transmissionMap.channel),thicknessMapUv:de&&x(S.thicknessMap.channel),alphaMapUv:le&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(We||Xe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Ze||le),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ye,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Ze&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(A(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function A(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function w(S){let v=g[S.type],D;if(v){let U=en[v];D=la.clone(U.uniforms)}else D=S.uniforms;return D}function T(S,v){let D;for(let U=0,B=u.length;U<B;U++){let H=u[U];if(H.cacheKey===v){D=H,++D.usedTimes;break}}return D===void 0&&(D=new Pg(i,v,S,s),u.push(D)),D}function b(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:I}}function Cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,h,p,g,x,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function o(d,h,p,g,x,m){let f=a(d,h,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(d,h,p,g,x,m){let f=a(d,h,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||Rg),n.length>1&&n.sort(h||Sh),r.length>1&&r.sort(h||Sh)}function u(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Dg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new bh,i.set(n,[a])):r>=s.length?(a=new bh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new $e};break;case"SpotLight":t={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Ig(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Lg=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ug(i){let e=new kg,t=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new ft,a=new ft;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,A=0,M=0,w=0,T=0,b=0,C=0;c.sort(Og);for(let S=0,v=c.length;S<v;S++){let D=c[S],U=D.color,B=D.intensity,H=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*B,d+=U.g*B,h+=U.b*B;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],B);C++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,j=t.get(D);j.shadowIntensity=ne.intensity,j.shadowBias=ne.bias,j.shadowNormalBias=ne.normalBias,j.shadowRadius=ne.radius,j.shadowMapSize=ne.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=K,p++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(U).multiplyScalar(B),K.distance=H,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[x]=K;let ne=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,ne.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[x]=ne.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=ne.intensity,j.shadowBias=ne.bias,j.shadowNormalBias=ne.normalBias,j.shadowRadius=ne.radius,j.shadowMapSize=ne.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=X,w++}x++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(U).multiplyScalar(B),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=K,m++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let ne=D.shadow,j=t.get(D);j.shadowIntensity=ne.intensity,j.shadowBias=ne.bias,j.shadowNormalBias=ne.normalBias,j.shadowRadius=ne.radius,j.shadowMapSize=ne.mapSize,j.shadowCameraNear=ne.camera.near,j.shadowCameraFar=ne.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=K,g++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(B),K.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[f]=K,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==A||I.numPointShadows!==M||I.numSpotShadows!==w||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=w+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=A,I.numPointShadows=M,I.numSpotShadows=w,I.numSpotMaps=T,I.numLightProbes=C,n.version=Lg++)}function l(c,u){let d=0,h=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let M=c[f];if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Mh(i){let e=new Ug(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ng(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Mh(i),e.set(r,[o])):s>=a.length?(o=new Mh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bg(i,e,t){let n=new Ws,r=new nt,s=new nt,a=new it,o=new _o({depthPacking:Gd}),l=new So,c={},u=t.maxTextureSize,d={[Nn]:Ut,[Ut]:Nn,[_n]:_n},h=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:zg,fragmentShader:Fg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z0;let f=this.type;this.render=function(b,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=f!==qn&&this.type===qn,H=f===qn&&this.type!==qn;for(let X=0,K=b.length;X<K;X++){let ne=b[X],j=ne.shadow;if(j===void 0){Ve("WebGLShadowMap:",ne,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let ie=j.getFrameExtents();if(r.multiply(ie),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,j.mapSize.y=s.y)),j.map===null||B===!0||H===!0){let Pe=this.type!==qn?{minFilter:on,magFilter:on}:{};j.map!==null&&j.map.dispose(),j.map=new Kn(r.x,r.y,Pe),j.map.texture.name=ne.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let Q=j.getViewportCount();for(let Pe=0;Pe<Q;Pe++){let Ye=j.getViewport(Pe);a.set(s.x*Ye.x,s.y*Ye.y,s.x*Ye.z,s.y*Ye.w),U.viewport(a),j.updateMatrices(ne,Pe),n=j.getFrustum(),w(C,I,j.camera,ne,this.type)}j.isPointLightShadow!==!0&&this.type===qn&&A(j,I),j.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,D)};function A(b,C){let I=e.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Kn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,I,h,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,I,p,x,null)}function M(b,C,I,S){let v=null,D=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)v=D;else if(v=I.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=v.uuid,B=C.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let X=H[B];X===void 0&&(X=v.clone(),H[B]=X,C.addEventListener("dispose",T)),v=X}if(v.visible=C.visible,v.wireframe=C.wireframe,S===qn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=i.properties.get(v);U.light=I}return v}function w(b,C,I,S,v){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===qn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let B=e.update(b),H=b.material;if(Array.isArray(H)){let X=B.groups;for(let K=0,ne=X.length;K<ne;K++){let j=X[K],ie=H[j.materialIndex];if(ie&&ie.visible){let Q=M(b,ie,S,v);b.onBeforeShadow(i,b,C,I,B,Q,j),i.renderBufferDirect(I,null,B,Q,b,j),b.onAfterShadow(i,b,C,I,B,Q,j)}}}else if(H.visible){let X=M(b,H,S,v);b.onBeforeShadow(i,b,C,I,B,X,null),i.renderBufferDirect(I,null,B,X,b,null),b.onAfterShadow(i,b,C,I,B,X,null)}}let U=b.children;for(let B=0,H=U.length;B<H;B++)w(U[B],C,I,S,v)}function T(b){b.target.removeEventListener("dispose",T);for(let I in c){let S=c[I],v=b.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Vg={[Io]:Lo,[Oo]:zo,[Uo]:Fo,[Qi]:No,[Lo]:Io,[zo]:Oo,[Fo]:Uo,[No]:Qi};function Gg(i,e){function t(){let R=!1,de=new it,oe=null,le=new it(0,0,0,0);return{setMask:function(te){oe!==te&&!R&&(i.colorMask(te,te,te,te),oe=te)},setLocked:function(te){R=te},setClear:function(te,$,be,Ke,yt){yt===!0&&(te*=Ke,$*=Ke,be*=Ke),de.set(te,$,be,Ke),le.equals(de)===!1&&(i.clearColor(te,$,be,Ke),le.copy(de))},reset:function(){R=!1,oe=null,le.set(-1,0,0,0)}}}function n(){let R=!1,de=!1,oe=null,le=null,te=null;return{setReversed:function($){if(de!==$){let be=e.get("EXT_clip_control");$?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),de=$;let Ke=te;te=null,this.setClear(Ke)}},getReversed:function(){return de},setTest:function($){$?Y(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function($){oe!==$&&!R&&(i.depthMask($),oe=$)},setFunc:function($){if(de&&($=Vg[$]),le!==$){switch($){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=$}},setLocked:function($){R=$},setClear:function($){te!==$&&(de&&($=1-$),i.clearDepth($),te=$)},reset:function(){R=!1,oe=null,le=null,te=null,de=!1}}}function r(){let R=!1,de=null,oe=null,le=null,te=null,$=null,be=null,Ke=null,yt=null;return{setTest:function(pt){R||(pt?Y(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(pt){de!==pt&&!R&&(i.stencilMask(pt),de=pt)},setFunc:function(pt,Wn,Dn){(oe!==pt||le!==Wn||te!==Dn)&&(i.stencilFunc(pt,Wn,Dn),oe=pt,le=Wn,te=Dn)},setOp:function(pt,Wn,Dn){($!==pt||be!==Wn||Ke!==Dn)&&(i.stencilOp(pt,Wn,Dn),$=pt,be=Wn,Ke=Dn)},setLocked:function(pt){R=pt},setClear:function(pt){yt!==pt&&(i.clearStencil(pt),yt=pt)},reset:function(){R=!1,de=null,oe=null,le=null,te=null,$=null,be=null,Ke=null,yt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,A=null,M=null,w=null,T=null,b=null,C=new $e(0,0,0),I=0,S=!1,v=null,D=null,U=null,B=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ne=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=ne>=1):j.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=ne>=2);let ie=null,Q={},Pe=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),st=new it().fromArray(Pe),ot=new it().fromArray(Ye);function lt(R,de,oe,le){let te=new Uint8Array(4),$=i.createTexture();i.bindTexture(R,$),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<oe;be++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(de+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return $}let q={};q[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Qi),Ee(!1),We(Y0),Y(i.CULL_FACE),Ge(Jn);function Y(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function ge(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function F(R,de){return d[R]!==de?(i.bindFramebuffer(R,de),d[R]=de,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=de),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ve(R,de){let oe=p,le=!1;if(R){oe=h.get(de),oe===void 0&&(oe=[],h.set(de,oe));let te=R.textures;if(oe.length!==te.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let $=0,be=te.length;$<be;$++)oe[$]=i.COLOR_ATTACHMENT0+$;oe.length=te.length,le=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,le=!0);le&&i.drawBuffers(oe)}function Ze(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let Ie={[Ei]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};Ie[xd]=i.MIN,Ie[yd]=i.MAX;let _e={[vd]:i.ZERO,[_d]:i.ONE,[Sd]:i.SRC_COLOR,[so]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[Md]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(R,de,oe,le,te,$,be,Ke,yt,pt){if(R===Jn){x===!0&&(ge(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),R!==pd){if(R!==m||pt!==S){if((f!==Ei||w!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,w=Ei),pt)switch(R){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.ONE,i.ONE);break;case Q0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",R);break}else switch(R){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Q0:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",R);break}A=null,M=null,T=null,b=null,C.set(0,0,0),I=0,m=R,S=pt}return}te=te||de,$=$||oe,be=be||le,(de!==f||te!==w)&&(i.blendEquationSeparate(Ie[de],Ie[te]),f=de,w=te),(oe!==A||le!==M||$!==T||be!==b)&&(i.blendFuncSeparate(_e[oe],_e[le],_e[$],_e[be]),A=oe,M=le,T=$,b=be),(Ke.equals(C)===!1||yt!==I)&&(i.blendColor(Ke.r,Ke.g,Ke.b,yt),C.copy(Ke),I=yt),m=R,S=!1}function E(R,de){R.side===_n?ge(i.CULL_FACE):Y(i.CULL_FACE);let oe=R.side===Ut;de&&(oe=!oe),Ee(oe),R.blending===Zi&&R.transparent===!1?Ge(Jn):Ge(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let le=R.stencilWrite;o.setTest(le),le&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Se(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(R){v!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),v=R)}function We(R){R!==dd?(Y(i.CULL_FACE),R!==D&&(R===Y0?i.cullFace(i.BACK):R===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),D=R}function et(R){R!==U&&(K&&i.lineWidth(R),U=R)}function Se(R,de,oe){R?(Y(i.POLYGON_OFFSET_FILL),(B!==de||H!==oe)&&(i.polygonOffset(de,oe),B=de,H=oe)):ge(i.POLYGON_OFFSET_FILL)}function ct(R){R?Y(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Re(R){R===void 0&&(R=i.TEXTURE0+X-1),ie!==R&&(i.activeTexture(R),ie=R)}function Xe(R,de,oe){oe===void 0&&(ie===null?oe=i.TEXTURE0+X-1:oe=ie);let le=Q[oe];le===void 0&&(le={type:void 0,texture:void 0},Q[oe]=le),(le.type!==R||le.texture!==de)&&(ie!==oe&&(i.activeTexture(oe),ie=oe),i.bindTexture(R,de||q[R]),le.type=R,le.texture=de)}function P(){let R=Q[ie];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function J(){try{i.texSubImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function Z(){try{i.texSubImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function ue(){try{i.texStorage2D(...arguments)}catch(R){R("WebGLState:",R)}}function De(){try{i.texStorage3D(...arguments)}catch(R){R("WebGLState:",R)}}function Ae(){try{i.texImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function ee(){try{i.texImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function se(R){st.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),st.copy(R))}function ze(R){ot.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ot.copy(R))}function Le(R,de){let oe=c.get(de);oe===void 0&&(oe=new WeakMap,c.set(de,oe));let le=oe.get(R);le===void 0&&(le=i.getUniformBlockIndex(de,R.name),oe.set(R,le))}function me(R,de){let le=c.get(de).get(R);l.get(de)!==le&&(i.uniformBlockBinding(de,le,R.__bindingPointIndex),l.set(de,le))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ie=null,Q={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,A=null,M=null,w=null,T=null,b=null,C=new $e(0,0,0),I=0,S=!1,v=null,D=null,U=null,B=null,H=null,st.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Y,disable:ge,bindFramebuffer:F,drawBuffers:ve,useProgram:Ze,setBlending:Ge,setMaterial:E,setFlipSided:Ee,setCullFace:We,setLineWidth:et,setPolygonOffset:Se,setScissorTest:ct,activeTexture:Re,bindTexture:Xe,unbindTexture:P,compressedTexImage2D:y,compressedTexImage3D:z,texImage2D:Ae,texImage3D:ee,updateUBOMapping:Le,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:De,texSubImage2D:J,texSubImage3D:Z,compressedTexSubImage2D:W,compressedTexSubImage3D:Te,scissor:se,viewport:ze,reset:He}}function Hg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return p?new OffscreenCanvas(P,y):jr("canvas")}function x(P,y,z){let J=1,Z=Xe(P);if((Z.width>z||Z.height>z)&&(J=z/Math.max(Z.width,Z.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let W=Math.floor(J*Z.width),Te=Math.floor(J*Z.height);d===void 0&&(d=g(W,Te));let ue=y?g(W,Te):d;return ue.width=W,ue.height=Te,ue.getContext("2d").drawImage(P,0,0,W,Te),Ve("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+Te+")."),ue}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,y,z,J,Z=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let W=y;if(y===i.RED&&(z===i.FLOAT&&(W=i.R32F),z===i.HALF_FLOAT&&(W=i.R16F),z===i.UNSIGNED_BYTE&&(W=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.R8UI),z===i.UNSIGNED_SHORT&&(W=i.R16UI),z===i.UNSIGNED_INT&&(W=i.R32UI),z===i.BYTE&&(W=i.R8I),z===i.SHORT&&(W=i.R16I),z===i.INT&&(W=i.R32I)),y===i.RG&&(z===i.FLOAT&&(W=i.RG32F),z===i.HALF_FLOAT&&(W=i.RG16F),z===i.UNSIGNED_BYTE&&(W=i.RG8)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RG8UI),z===i.UNSIGNED_SHORT&&(W=i.RG16UI),z===i.UNSIGNED_INT&&(W=i.RG32UI),z===i.BYTE&&(W=i.RG8I),z===i.SHORT&&(W=i.RG16I),z===i.INT&&(W=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGB8UI),z===i.UNSIGNED_SHORT&&(W=i.RGB16UI),z===i.UNSIGNED_INT&&(W=i.RGB32UI),z===i.BYTE&&(W=i.RGB8I),z===i.SHORT&&(W=i.RGB16I),z===i.INT&&(W=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),z===i.UNSIGNED_INT&&(W=i.RGBA32UI),z===i.BYTE&&(W=i.RGBA8I),z===i.SHORT&&(W=i.RGBA16I),z===i.INT&&(W=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),y===i.RGBA){let Te=Z?Ls:rt.getTransfer(J);z===i.FLOAT&&(W=i.RGBA32F),z===i.HALF_FLOAT&&(W=i.RGBA16F),z===i.UNSIGNED_BYTE&&(W=Te===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function w(P,y){let z;return P?y===null||y===Ii||y===is?z=i.DEPTH24_STENCIL8:y===Yn?z=i.DEPTH32F_STENCIL8:y===ns&&(z=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===is?z=i.DEPTH_COMPONENT24:y===Yn?z=i.DEPTH_COMPONENT32F:y===ns&&(z=i.DEPTH_COMPONENT16),z}function T(P,y){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==Qt?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function b(P){let y=P.target;y.removeEventListener("dispose",b),I(y),y.isVideoTexture&&u.delete(y)}function C(P){let y=P.target;y.removeEventListener("dispose",C),v(y)}function I(P){let y=n.get(P);if(y.__webglInit===void 0)return;let z=P.source,J=h.get(z);if(J){let Z=J[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(P),Object.keys(J).length===0&&h.delete(z)}n.remove(P)}function S(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let z=P.source,J=h.get(z);delete J[y.__cacheKey],a.memory.textures--}function v(P){let y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let Z=0;Z<y.__webglFramebuffer[J].length;Z++)i.deleteFramebuffer(y.__webglFramebuffer[J][Z]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=P.textures;for(let J=0,Z=z.length;J<Z;J++){let W=n.get(z[J]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(z[J])}n.remove(P)}let D=0;function U(){D=0}function B(){let P=D;return P>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function H(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function X(P,y){let z=n.get(P);if(P.isVideoTexture&&ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let J=P.image;if(J===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,P,y);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function K(P,y){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){q(z,P,y);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function ne(P,y){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){q(z,P,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function j(P,y){let z=n.get(P);if(P.version>0&&z.__version!==P.version){Y(z,P,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let ie={[Hr]:i.REPEAT,[Zt]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},Q={[on]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},Pe={[jd]:i.NEVER,[Yd]:i.ALWAYS,[Kd]:i.LESS,[uc]:i.LEQUAL,[Xd]:i.EQUAL,[$d]:i.GEQUAL,[qd]:i.GREATER,[Jd]:i.NOTEQUAL};function Ye(P,y){if(y.type===Yn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Qt||y.magFilter===Ho||y.magFilter===ia||y.magFilter===Tn||y.minFilter===Qt||y.minFilter===Ho||y.minFilter===ia||y.minFilter===Tn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ie[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ie[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ie[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Q[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Q[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==ia&&y.minFilter!==Tn||y.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function st(P,y){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",b));let J=y.source,Z=h.get(J);Z===void 0&&(Z={},h.set(J,Z));let W=H(y);if(W!==P.__cacheKey){Z[W]===void 0&&(Z[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[W].usedTimes++;let Te=Z[P.__cacheKey];Te!==void 0&&(Z[P.__cacheKey].usedTimes--,Te.usedTimes===0&&S(y)),P.__cacheKey=W,P.__webglTexture=Z[W].texture}return z}function ot(P,y,z){return Math.floor(Math.floor(P/z)/y)}function lt(P,y,z,J){let W=P.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,J,y.data);else{W.sort((ee,se)=>ee.start-se.start);let Te=0;for(let ee=1;ee<W.length;ee++){let se=W[Te],ze=W[ee],Le=se.start+se.count,me=ot(ze.start,y.width,4),He=ot(se.start,y.width,4);ze.start<=Le+1&&me===He&&ot(ze.start+ze.count-1,y.width,4)===me?se.count=Math.max(se.count,ze.start+ze.count-se.start):(++Te,W[Te]=ze)}W.length=Te+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ee=0,se=W.length;ee<se;ee++){let ze=W[ee],Le=Math.floor(ze.start/4),me=Math.ceil(ze.count/4),He=Le%y.width,R=Math.floor(Le/y.width),de=me,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,He,R,de,oe,z,J,y.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function q(P,y,z){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let Z=st(P,y),W=y.source;t.bindTexture(J,P.__webglTexture,i.TEXTURE0+z);let Te=n.get(W);if(W.version!==Te.__version||Z===!0){t.activeTexture(i.TEXTURE0+z);let ue=rt.getPrimaries(rt.workingColorSpace),De=y.colorSpace===Bn?null:rt.getPrimaries(y.colorSpace),Ae=y.colorSpace===Bn||ue===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ee=x(y.image,!1,r.maxTextureSize);ee=Re(y,ee);let se=s.convert(y.format,y.colorSpace),ze=s.convert(y.type),Le=M(y.internalFormat,se,ze,y.colorSpace,y.isVideoTexture);Ye(J,y);let me,He=y.mipmaps,R=y.isVideoTexture!==!0,de=Te.__version===void 0||Z===!0,oe=W.dataReady,le=T(y,ee);if(y.isDepthTexture)Le=w(y.format===rs,y.type),de&&(R?t.texStorage2D(i.TEXTURE_2D,1,Le,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Le,ee.width,ee.height,0,se,ze,null));else if(y.isDataTexture)if(He.length>0){R&&de&&t.texStorage2D(i.TEXTURE_2D,le,Le,He[0].width,He[0].height);for(let te=0,$=He.length;te<$;te++)me=He[te],R?oe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,se,ze,me.data):t.texImage2D(i.TEXTURE_2D,te,Le,me.width,me.height,0,se,ze,me.data);y.generateMipmaps=!1}else R?(de&&t.texStorage2D(i.TEXTURE_2D,le,Le,ee.width,ee.height),oe&&lt(y,ee,se,ze)):t.texImage2D(i.TEXTURE_2D,0,Le,ee.width,ee.height,0,se,ze,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){R&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Le,He[0].width,He[0].height,ee.depth);for(let te=0,$=He.length;te<$;te++)if(me=He[te],y.format!==cn)if(se!==null)if(R){if(oe)if(y.layerUpdates.size>0){let be=yc(me.width,me.height,y.format,y.type);for(let Ke of y.layerUpdates){let yt=me.data.subarray(Ke*be/me.data.BYTES_PER_ELEMENT,(Ke+1)*be/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ke,me.width,me.height,1,se,yt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ee.depth,se,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Le,me.width,me.height,ee.depth,0,me.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,me.width,me.height,ee.depth,se,ze,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Le,me.width,me.height,ee.depth,0,se,ze,me.data)}else{R&&de&&t.texStorage2D(i.TEXTURE_2D,le,Le,He[0].width,He[0].height);for(let te=0,$=He.length;te<$;te++)me=He[te],y.format!==cn?se!==null?R?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,se,me.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Le,me.width,me.height,0,me.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?oe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me.width,me.height,se,ze,me.data):t.texImage2D(i.TEXTURE_2D,te,Le,me.width,me.height,0,se,ze,me.data)}else if(y.isDataArrayTexture)if(R){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,Le,ee.width,ee.height,ee.depth),oe)if(y.layerUpdates.size>0){let te=yc(ee.width,ee.height,y.format,y.type);for(let $ of y.layerUpdates){let be=ee.data.subarray($*te/ee.data.BYTES_PER_ELEMENT,($+1)*te/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,se,ze,be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,se,ze,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ee.width,ee.height,ee.depth,0,se,ze,ee.data);else if(y.isData3DTexture)R?(de&&t.texStorage3D(i.TEXTURE_3D,le,Le,ee.width,ee.height,ee.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,se,ze,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ee.width,ee.height,ee.depth,0,se,ze,ee.data);else if(y.isFramebufferTexture){if(de)if(R)t.texStorage2D(i.TEXTURE_2D,le,Le,ee.width,ee.height);else{let te=ee.width,$=ee.height;for(let be=0;be<le;be++)t.texImage2D(i.TEXTURE_2D,be,Le,te,$,0,se,ze,null),te>>=1,$>>=1}}else if(He.length>0){if(R&&de){let te=Xe(He[0]);t.texStorage2D(i.TEXTURE_2D,le,Le,te.width,te.height)}for(let te=0,$=He.length;te<$;te++)me=He[te],R?oe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,ze,me):t.texImage2D(i.TEXTURE_2D,te,Le,se,ze,me);y.generateMipmaps=!1}else if(R){if(de){let te=Xe(ee);t.texStorage2D(i.TEXTURE_2D,le,Le,te.width,te.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ze,ee)}else t.texImage2D(i.TEXTURE_2D,0,Le,se,ze,ee);m(y)&&f(J),Te.__version=W.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Y(P,y,z){if(y.image.length!==6)return;let J=st(P,y),Z=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let W=n.get(Z);if(Z.version!==W.__version||J===!0){t.activeTexture(i.TEXTURE0+z);let Te=rt.getPrimaries(rt.workingColorSpace),ue=y.colorSpace===Bn?null:rt.getPrimaries(y.colorSpace),De=y.colorSpace===Bn||Te===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,se=[];for(let $=0;$<6;$++)!Ae&&!ee?se[$]=x(y.image[$],!0,r.maxCubemapSize):se[$]=ee?y.image[$].image:y.image[$],se[$]=Re(y,se[$]);let ze=se[0],Le=s.convert(y.format,y.colorSpace),me=s.convert(y.type),He=M(y.internalFormat,Le,me,y.colorSpace),R=y.isVideoTexture!==!0,de=W.__version===void 0||J===!0,oe=Z.dataReady,le=T(y,ze);Ye(i.TEXTURE_CUBE_MAP,y);let te;if(Ae){R&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,He,ze.width,ze.height);for(let $=0;$<6;$++){te=se[$].mipmaps;for(let be=0;be<te.length;be++){let Ke=te[be];y.format!==cn?Le!==null?R?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,0,0,Ke.width,Ke.height,Le,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,He,Ke.width,Ke.height,0,Ke.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,0,0,Ke.width,Ke.height,Le,me,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,He,Ke.width,Ke.height,0,Le,me,Ke.data)}}}else{if(te=y.mipmaps,R&&de){te.length>0&&le++;let $=Xe(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,He,$.width,$.height)}for(let $=0;$<6;$++)if(ee){R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,se[$].width,se[$].height,Le,me,se[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,se[$].width,se[$].height,0,Le,me,se[$].data);for(let be=0;be<te.length;be++){let yt=te[be].image[$].image;R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,0,0,yt.width,yt.height,Le,me,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,He,yt.width,yt.height,0,Le,me,yt.data)}}else{R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Le,me,se[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,He,Le,me,se[$]);for(let be=0;be<te.length;be++){let Ke=te[be];R?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,0,0,Le,me,Ke.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,He,Le,me,Ke.image[$])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),W.__version=Z.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ge(P,y,z,J,Z,W){let Te=s.convert(z.format,z.colorSpace),ue=s.convert(z.type),De=M(z.internalFormat,Te,ue,z.colorSpace),Ae=n.get(y),ee=n.get(z);if(ee.__renderTarget=y,!Ae.__hasExternalTextures){let se=Math.max(1,y.width>>W),ze=Math.max(1,y.height>>W);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,W,De,se,ze,y.depth,0,Te,ue,null):t.texImage2D(Z,W,De,se,ze,0,Te,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Z,ee.__webglTexture,0,et(y)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Z,ee.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(P,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let J=y.depthTexture,Z=J&&J.isDepthTexture?J.type:null,W=w(y.stencilBuffer,Z),Te=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=et(y);Se(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,W,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,W,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,W,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{let J=y.textures;for(let Z=0;Z<J.length;Z++){let W=J[Z],Te=s.convert(W.format,W.colorSpace),ue=s.convert(W.type),De=M(W.internalFormat,Te,ue,W.colorSpace),Ae=et(y);z&&Se(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,De,y.width,y.height):Se(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,De,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,De,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let Z=J.__webglTexture,W=et(y);if(y.depthTexture.format===Wr)Se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(y.depthTexture.format===rs)Se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ze(P){let y=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",Z)};J.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=J}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let J=P.texture.mipmaps;J&&J.length>0?ve(y.__webglFramebuffer[0],P):ve(y.__webglFramebuffer,P)}else if(z){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),F(y.__webglDepthbuffer[J],P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),F(y.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(P,y,z){let J=n.get(P);y!==void 0&&ge(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ze(P)}function _e(P){let y=P.texture,z=n.get(P),J=n.get(y);P.addEventListener("dispose",C);let Z=P.textures,W=P.isWebGLCubeRenderTarget===!0,Te=Z.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,a.memory.textures++),W){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let De=0;De<y.mipmaps.length;De++)z.__webglFramebuffer[ue][De]=i.createFramebuffer()}else z.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)z.__webglFramebuffer[ue]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ue=0,De=Z.length;ue<De;ue++){let Ae=n.get(Z[ue]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Se(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<Z.length;ue++){let De=Z[ue];z.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let Ae=s.convert(De.format,De.colorSpace),ee=s.convert(De.type),se=M(De.internalFormat,Ae,ee,De.colorSpace,P.isXRRenderTarget===!0),ze=et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),F(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let De=0;De<y.mipmaps.length;De++)ge(z.__webglFramebuffer[ue][De],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De);else ge(z.__webglFramebuffer[ue],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,De=Z.length;ue<De;ue++){let Ae=Z[ue],ee=n.get(Ae),se=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ee.__webglTexture),Ye(se,Ae),ge(z.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+ue,se,0),m(Ae)&&f(se)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),Ye(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let De=0;De<y.mipmaps.length;De++)ge(z.__webglFramebuffer[De],P,y,i.COLOR_ATTACHMENT0,ue,De);else ge(z.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,ue,0);m(y)&&f(ue),t.unbindTexture()}P.depthBuffer&&Ze(P)}function Ge(P){let y=P.textures;for(let z=0,J=y.length;z<J;z++){let Z=y[z];if(m(Z)){let W=A(P),Te=n.get(Z).__webglTexture;t.bindTexture(W,Te),f(W),t.unbindTexture()}}}let E=[],Ee=[];function We(P){if(P.samples>0){if(Se(P)===!1){let y=P.textures,z=P.width,J=P.height,Z=i.COLOR_BUFFER_BIT,W=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),ue=y.length>1;if(ue)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let De=P.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let ee=n.get(y[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,Z,i.NEAREST),l===!0&&(E.length=0,Ee.length=0,E.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(E.push(W),Ee.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,E))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let ee=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function et(P){return Math.min(r.maxSamples,P.samples)}function Se(P){let y=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ct(P){let y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function Re(P,y){let z=P.colorSpace,J=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==er&&z!==Bn&&(rt.getTransfer(z)===ht?(J!==cn||Z!==$n)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",z)),y}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=ne,this.setTextureCube=j,this.rebindTextures=Ie,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se}function Wg(i,e){function t(n,r=Bn){let s,a=rt.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===rc)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===lc)return i.RGB;if(n===cn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===qo)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===ra||n===sa||n===aa||n===oa)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Qo||n===el)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tl||n===nl)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===il)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===ul||n===dl||n===hl||n===fl||n===pl||n===ml||n===gl||n===xl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===vl||n===_l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===bl||n===Ml||n===wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:jg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends di{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Rc,f={},A=t.getContextAttributes(),M=null,w=null,T=[],b=[],C=new nt,I=null,S=new Ft;S.viewport=new it;let v=new Ft;v.viewport=new it;let D=[S,v],U=new ko,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=T[q];return Y===void 0&&(Y=new Zr,T[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=T[q];return Y===void 0&&(Y=new Zr,T[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=T[q];return Y===void 0&&(Y=new Zr,T[q]=Y),Y.getHandSpace()};function X(q){let Y=b.indexOf(q.inputSource);if(Y===-1)return;let ge=T[Y];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ne);for(let q=0;q<T.length;q++){let Y=b[q];Y!==null&&(b[q]=null,T[q].disconnect(Y))}B=null,H=null,m.reset();for(let q in f)delete f[q];e.setRenderTarget(M),p=null,h=null,d=null,r=null,w=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ne),A.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,F=null,ve=null;A.depth&&(ve=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=A.stencil?rs:Wr,F=A.stencil?is:Ii);let Ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ze),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Kn(h.textureWidth,h.textureHeight,{format:cn,type:$n,depthTexture:new Xs(h.textureWidth,h.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ge={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Kn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(q){for(let Y=0;Y<q.removed.length;Y++){let ge=q.removed[Y],F=b.indexOf(ge);F>=0&&(b[F]=null,T[F].disconnect(ge))}for(let Y=0;Y<q.added.length;Y++){let ge=q.added[Y],F=b.indexOf(ge);if(F===-1){for(let Ze=0;Ze<T.length;Ze++)if(Ze>=b.length){b.push(ge),F=Ze;break}else if(b[Ze]===null){b[Ze]=ge,F=Ze;break}if(F===-1)break}let ve=T[F];ve&&ve.connect(ge)}}let j=new k,ie=new k;function Q(q,Y,ge){j.setFromMatrixPosition(Y.matrixWorld),ie.setFromMatrixPosition(ge.matrixWorld);let F=j.distanceTo(ie),ve=Y.projectionMatrix.elements,Ze=ge.projectionMatrix.elements,Ie=ve[14]/(ve[10]-1),_e=ve[14]/(ve[10]+1),Ge=(ve[9]+1)/ve[5],E=(ve[9]-1)/ve[5],Ee=(ve[8]-1)/ve[0],We=(Ze[8]+1)/Ze[0],et=Ie*Ee,Se=Ie*We,ct=F/(-Ee+We),Re=ct*-Ee;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Re),q.translateZ(ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ve[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Xe=Ie+ct,P=_e+ct,y=et-Re,z=Se+(F-Re),J=Ge*_e/P*Xe,Z=E*_e/P*Xe;q.projectionMatrix.makePerspective(y,z,J,Z,Xe,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Pe(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Y=q.near,ge=q.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),U.near=v.near=S.near=Y,U.far=v.far=S.far=ge,(B!==U.near||H!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,H=U.far),U.layers.mask=q.layers.mask|6,S.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let F=q.parent,ve=U.cameras;Pe(U,F);for(let Ze=0;Ze<ve.length;Ze++)Pe(ve[Ze],F);ve.length===2?Q(U,S,v):U.projectionMatrix.copy(S.projectionMatrix),Ye(q,U,F)};function Ye(q,Y,ge){ge===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return f[q]};let st=null;function ot(q,Y){if(u=Y.getViewerPose(c||a),g=Y,u!==null){let ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let F=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,F=!0);for(let _e=0;_e<ge.length;_e++){let Ge=ge[_e],E=null;if(p!==null)E=p.getViewport(Ge);else{let We=d.getViewSubImage(h,Ge);E=We.viewport,_e===0&&(e.setRenderTargetTextures(w,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(w))}let Ee=D[_e];Ee===void 0&&(Ee=new Ft,Ee.layers.enable(_e),Ee.viewport=new it,D[_e]=Ee),Ee.matrix.fromArray(Ge.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Ge.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(E.x,E.y,E.width,E.height),_e===0&&(U.matrix.copy(Ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),F===!0&&U.cameras.push(Ee)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let _e=d.getDepthInformation(ge[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let _e=0;_e<ge.length;_e++){let Ge=ge[_e].camera;if(Ge){let E=f[Ge];E||(E=new qs,f[Ge]=E);let Ee=d.getCameraImage(Ge);E.sourceTexture=Ee}}}}for(let ge=0;ge<T.length;ge++){let F=b[ge],ve=T[ge];F!==null&&ve!==void 0&&ve.update(F,Y,c||a)}st&&st(q,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let lt=new wh;lt.setAnimationLoop(ot),this.setAnimationLoop=function(q){st=q},this.dispose=function(){}}},dr=new Xn,Xg=new ft;function qg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,mc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,A,M,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,A,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ut&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ut&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),M=A.envMap,w=A.envMapRotation;M&&(m.envMap.value=M,dr.copy(w),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(dr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,M){let w=M.program;n.uniformBlockBinding(A,w)}function c(A,M){let w=r[A.id];w===void 0&&(g(A),w=u(A),r[A.id]=w,A.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(A,T);let b=e.render.frame;s[A.id]!==b&&(h(A),s[A.id]=b)}function u(A){let M=d();A.__bindingPointIndex=M;let w=i.createBuffer(),T=A.__size,b=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let M=r[A.id],w=A.uniforms,T=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,C=w.length;b<C;b++){let I=Array.isArray(w[b])?w[b]:[w[b]];for(let S=0,v=I.length;S<v;S++){let D=I[S];if(p(D,b,S,T)===!0){let U=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],H=0;for(let X=0;X<B.length;X++){let K=B[X],ne=x(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,U+H,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,M,w,T){let b=A.value,C=M+"_"+w;if(T[C]===void 0)return typeof b=="number"||typeof b=="boolean"?T[C]=b:T[C]=b.clone(),!0;{let I=T[C];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return T[C]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(A){let M=A.uniforms,w=0,T=16;for(let C=0,I=M.length;C<I;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,D=S.length;v<D;v++){let U=S[v],B=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=B.length;H<X;H++){let K=B[H],ne=x(K),j=w%T,ie=j%ne.boundary,Q=j+ie;w+=ie,Q!==0&&T-Q<ne.storage&&(w+=T-Q),U.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=ne.storage}}}let b=w%T;return b>0&&(w+=T-b),A.__size=w,A.__cache={},this}function x(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ve("WebGLRenderer: Unsupported uniform value type.",A),M}function m(A){let M=A.target;M.removeEventListener("dispose",m);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(let A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}var $g=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),pi=null;function Yg(){return pi===null&&(pi=new es($g,32,32,qo,lr),pi.minFilter=Qt,pi.magFilter=Qt,pi.wrapS=Zt,pi.wrapT=Zt,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var El=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Set([$o,Jo,Xo]),x=new Set([$n,Ii,ns,is,jo,Ko]),m=new Uint32Array(4),f=new Int32Array(4),A=null,M=null,w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1;this._outputColorSpace=Dt;let I=0,S=0,v=null,D=-1,U=null,B=new it,H=new it,X=null,K=new $e(0),ne=0,j=t.width,ie=t.height,Q=1,Pe=null,Ye=null,st=new it(0,0,j,ie),ot=new it(0,0,j,ie),lt=!1,q=new Ws,Y=!1,ge=!1,F=new ft,ve=new k,Ze=new it,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ge(){return v===null?Q:1}let E=n;function Ee(_,L){return t.getContext(_,L)}try{let _={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",be,!1),E===null){let L="webgl2";if(E=Ee(L,_),E===null)throw Ee(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw _("WebGLRenderer: "+_.message),_}let We,et,Se,ct,Re,Xe,P,y,z,J,Z,W,Te,ue,De,Ae,ee,se,ze,Le,me,He,R,de;function oe(){We=new f3(E),We.init(),He=new Wg(E,We),et=new r3(E,We,e,He),Se=new Gg(E,We),et.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),ct=new g3(E),Re=new Cg,Xe=new Hg(E,We,Se,Re,et,He,ct),P=new a3(b),y=new h3(b),z=new _m(E),R=new n3(E,z),J=new p3(E,z,ct,R),Z=new y3(E,J,z,ct),ze=new x3(E,et,Xe),Ae=new s3(Re),W=new Eg(b,P,y,We,et,R,Ae),Te=new qg(b,Re),ue=new Dg,De=new Ng(We),se=new t3(b,P,y,Se,Z,p,l),ee=new Bg(b,Z,et),de=new Jg(E,ct,et,Se),Le=new i3(E,We,ct),me=new m3(E,We,ct),ct.programs=W.programs,b.capabilities=et,b.extensions=We,b.properties=Re,b.renderLists=ue,b.shadowMap=ee,b.state=Se,b.info=ct}oe();let le=new Dc(b,E);this.xr=le,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let _=We.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=We.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(_){_!==void 0&&(Q=_,this.setSize(j,ie,!1))},this.getSize=function(_){return _.set(j,ie)},this.setSize=function(_,L,V=!0){if(le.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}j=_,ie=L,t.width=Math.floor(_*Q),t.height=Math.floor(L*Q),V===!0&&(t.style.width=_+"px",t.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(j*Q,ie*Q).floor()},this.setDrawingBufferSize=function(_,L,V){j=_,ie=L,Q=V,t.width=Math.floor(_*V),t.height=Math.floor(L*V),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(B)},this.getViewport=function(_){return _.copy(st)},this.setViewport=function(_,L,V,G){_.isVector4?st.set(_.x,_.y,_.z,_.w):st.set(_,L,V,G),Se.viewport(B.copy(st).multiplyScalar(Q).round())},this.getScissor=function(_){return _.copy(ot)},this.setScissor=function(_,L,V,G){_.isVector4?ot.set(_.x,_.y,_.z,_.w):ot.set(_,L,V,G),Se.scissor(H.copy(ot).multiplyScalar(Q).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(_){Se.setScissorTest(lt=_)},this.setOpaqueSort=function(_){Pe=_},this.setTransparentSort=function(_){Ye=_},this.getClearColor=function(_){return _.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,V=!0){let G=0;if(_){let O=!1;if(v!==null){let re=v.texture.format;O=g.has(re)}if(O){let re=v.texture.type,pe=x.has(re),Me=se.getClearColor(),ye=se.getClearAlpha(),Ue=Me.r,Be=Me.g,Ce=Me.b;pe?(m[0]=Ue,m[1]=Be,m[2]=Ce,m[3]=ye,E.clearBufferuiv(E.COLOR,0,m)):(f[0]=Ue,f[1]=Be,f[2]=Ce,f[3]=ye,E.clearBufferiv(E.COLOR,0,f))}else G|=E.COLOR_BUFFER_BIT}L&&(G|=E.DEPTH_BUFFER_BIT),V&&(G|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",be,!1),se.dispose(),ue.dispose(),De.dispose(),Re.dispose(),P.dispose(),y.dispose(),Z.dispose(),R.dispose(),de.dispose(),W.dispose(),le.dispose(),le.removeEventListener("sessionstart",Lu),le.removeEventListener("sessionend",Ou),ji.stop()};function te(_){_.preventDefault(),Us("WebGLRenderer: Context Lost."),C=!0}function $(){Us("WebGLRenderer: Context Restored."),C=!1;let _=ct.autoReset,L=ee.enabled,V=ee.autoUpdate,G=ee.needsUpdate,O=ee.type;oe(),ct.autoReset=_,ee.enabled=L,ee.autoUpdate=V,ee.needsUpdate=G,ee.type=O}function be(_){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ke(_){let L=_.target;L.removeEventListener("dispose",Ke),yt(L)}function yt(_){pt(_),Re.remove(_)}function pt(_){let L=Re.get(_).programs;L!==void 0&&(L.forEach(function(V){W.releaseProgram(V)}),_.isShaderMaterial&&W.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,V,G,O,re){L===null&&(L=Ie);let pe=O.isMesh&&O.matrixWorld.determinant()<0,Me=gp(_,L,V,G,O);Se.setMaterial(G,pe);let ye=V.index,Ue=1;if(G.wireframe===!0){if(ye=J.getWireframeAttribute(V),ye===void 0)return;Ue=2}let Be=V.drawRange,Ce=V.attributes.position,tt=Be.start*Ue,mt=(Be.start+Be.count)*Ue;re!==null&&(tt=Math.max(tt,re.start*Ue),mt=Math.min(mt,(re.start+re.count)*Ue)),ye!==null?(tt=Math.max(tt,0),mt=Math.min(mt,ye.count)):Ce!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,Ce.count));let wt=mt-tt;if(wt<0||wt===1/0)return;R.setup(O,G,Me,V,ye);let At,gt=Le;if(ye!==null&&(At=z.get(ye),gt=me,gt.setIndex(At)),O.isMesh)G.wireframe===!0?(Se.setLineWidth(G.wireframeLinewidth*Ge()),gt.setMode(E.LINES)):gt.setMode(E.TRIANGLES);else if(O.isLine){let ke=G.linewidth;ke===void 0&&(ke=1),Se.setLineWidth(ke*Ge()),O.isLineSegments?gt.setMode(E.LINES):O.isLineLoop?gt.setMode(E.LINE_LOOP):gt.setMode(E.LINE_STRIP)}else O.isPoints?gt.setMode(E.POINTS):O.isSprite&&gt.setMode(E.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Xr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))gt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let ke=O._multiDrawStarts,bt=O._multiDrawCounts,at=O._multiDrawCount,fn=ye?z.get(ye).bytesPerElement:1,Pr=Re.get(G).currentProgram.getUniforms();for(let pn=0;pn<at;pn++)Pr.setValue(E,"_gl_DrawID",pn),gt.render(ke[pn]/fn,bt[pn])}else if(O.isInstancedMesh)gt.renderInstances(tt,wt,O.count);else if(V.isInstancedBufferGeometry){let ke=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,ke);gt.renderInstances(tt,wt,bt)}else gt.render(tt,wt)};function Wn(_,L,V){_.transparent===!0&&_.side===_n&&_.forceSinglePass===!1?(_.side=Ut,_.needsUpdate=!0,Ia(_,L,V),_.side=Nn,_.needsUpdate=!0,Ia(_,L,V),_.side=_n):Ia(_,L,V)}this.compile=function(_,L,V=null){V===null&&(V=_),M=De.get(V),M.init(L),T.push(M),V.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),_!==V&&_.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(M.pushLight(O),O.castShadow&&M.pushShadow(O))}),M.setupLights();let G=new Set;return _.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let re=O.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let Me=re[pe];Wn(Me,V,O),G.add(Me)}else Wn(re,V,O),G.add(re)}),M=T.pop(),G},this.compileAsync=function(_,L,V=null){let G=this.compile(_,L,V);return new Promise(O=>{function re(){if(G.forEach(function(pe){Re.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){O(_);return}setTimeout(re,10)}We.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Dn=null;function mp(_){Dn&&Dn(_)}function Lu(){ji.stop()}function Ou(){ji.start()}let ji=new wh;ji.setAnimationLoop(mp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(_){Dn=_,le.setAnimationLoop(_),_===null?ji.stop():ji.start()},le.addEventListener("sessionstart",Lu),le.addEventListener("sessionend",Ou),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(L),L=le.getCamera()),_.isScene===!0&&_.onBeforeRender(b,_,L,v),M=De.get(_,T.length),M.init(L),T.push(M),F.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(F,Un,L.reversedDepth),ge=this.localClippingEnabled,Y=Ae.init(this.clippingPlanes,ge),A=ue.get(_,w.length),A.init(),w.push(A),le.enabled===!0&&le.isPresenting===!0){let re=b.xr.getDepthSensingMesh();re!==null&&_0(re,L,-1/0,b.sortObjects)}_0(_,L,0,b.sortObjects),A.finish(),b.sortObjects===!0&&A.sort(Pe,Ye),_e=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,_e&&se.addToRenderList(A,_),this.info.render.frame++,Y===!0&&Ae.beginShadows();let V=M.state.shadowsArray;ee.render(V,_,L),Y===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=A.opaque,O=A.transmissive;if(M.setupLights(),L.isArrayCamera){let re=L.cameras;if(O.length>0)for(let pe=0,Me=re.length;pe<Me;pe++){let ye=re[pe];Nu(G,O,_,ye)}_e&&se.render(_);for(let pe=0,Me=re.length;pe<Me;pe++){let ye=re[pe];Uu(A,_,ye,ye.viewport)}}else O.length>0&&Nu(G,O,_,L),_e&&se.render(_),Uu(A,_,L);v!==null&&S===0&&(Xe.updateMultisampleRenderTarget(v),Xe.updateRenderTargetMipmap(v)),_.isScene===!0&&_.onAfterRender(b,_,L),R.resetDefaultState(),D=-1,U=null,T.pop(),T.length>0?(M=T[T.length-1],Y===!0&&Ae.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,w.pop(),w.length>0?A=w[w.length-1]:A=null};function _0(_,L,V,G){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)M.pushLight(_),_.castShadow&&M.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||q.intersectsSprite(_)){G&&Ze.setFromMatrixPosition(_.matrixWorld).applyMatrix4(F);let pe=Z.update(_),Me=_.material;Me.visible&&A.push(_,pe,Me,V,Ze.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||q.intersectsObject(_))){let pe=Z.update(_),Me=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ze.copy(_.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ze.copy(pe.boundingSphere.center)),Ze.applyMatrix4(_.matrixWorld).applyMatrix4(F)),Array.isArray(Me)){let ye=pe.groups;for(let Ue=0,Be=ye.length;Ue<Be;Ue++){let Ce=ye[Ue],tt=Me[Ce.materialIndex];tt&&tt.visible&&A.push(_,pe,tt,V,Ze.z,Ce)}}else Me.visible&&A.push(_,pe,Me,V,Ze.z,null)}}let re=_.children;for(let pe=0,Me=re.length;pe<Me;pe++)_0(re[pe],L,V,G)}function Uu(_,L,V,G){let{opaque:O,transmissive:re,transparent:pe}=_;M.setupLightsView(V),Y===!0&&Ae.setGlobalState(b.clippingPlanes,V),G&&Se.viewport(B.copy(G)),O.length>0&&ka(O,L,V),re.length>0&&ka(re,L,V),pe.length>0&&ka(pe,L,V),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Nu(_,L,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[G.id]===void 0&&(M.state.transmissionRenderTarget[G.id]=new Kn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?lr:$n,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let re=M.state.transmissionRenderTarget[G.id],pe=G.viewport||B;re.setSize(pe.z*b.transmissionResolutionScale,pe.w*b.transmissionResolutionScale);let Me=b.getRenderTarget(),ye=b.getActiveCubeFace(),Ue=b.getActiveMipmapLevel();b.setRenderTarget(re),b.getClearColor(K),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),_e&&se.render(V);let Be=b.toneMapping;b.toneMapping=fi;let Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),Y===!0&&Ae.setGlobalState(b.clippingPlanes,G),ka(_,V,G),Xe.updateMultisampleRenderTarget(re),Xe.updateRenderTargetMipmap(re),We.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let mt=0,wt=L.length;mt<wt;mt++){let At=L[mt],{object:gt,geometry:ke,material:bt,group:at}=At;if(bt.side===_n&&gt.layers.test(G.layers)){let fn=bt.side;bt.side=Ut,bt.needsUpdate=!0,zu(gt,V,G,ke,bt,at),bt.side=fn,bt.needsUpdate=!0,tt=!0}}tt===!0&&(Xe.updateMultisampleRenderTarget(re),Xe.updateRenderTargetMipmap(re))}b.setRenderTarget(Me,ye,Ue),b.setClearColor(K,ne),Ce!==void 0&&(G.viewport=Ce),b.toneMapping=Be}function ka(_,L,V){let G=L.isScene===!0?L.overrideMaterial:null;for(let O=0,re=_.length;O<re;O++){let pe=_[O],{object:Me,geometry:ye,group:Ue}=pe,Be=pe.material;Be.allowOverride===!0&&G!==null&&(Be=G),Me.layers.test(V.layers)&&zu(Me,L,V,ye,Be,Ue)}}function zu(_,L,V,G,O,re){_.onBeforeRender(b,L,V,G,O,re),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),O.onBeforeRender(b,L,V,G,_,re),O.transparent===!0&&O.side===_n&&O.forceSinglePass===!1?(O.side=Ut,O.needsUpdate=!0,b.renderBufferDirect(V,L,G,O,_,re),O.side=Nn,O.needsUpdate=!0,b.renderBufferDirect(V,L,G,O,_,re),O.side=_n):b.renderBufferDirect(V,L,G,O,_,re),_.onAfterRender(b,L,V,G,O,re)}function Ia(_,L,V){L.isScene!==!0&&(L=Ie);let G=Re.get(_),O=M.state.lights,re=M.state.shadowsArray,pe=O.state.version,Me=W.getParameters(_,O.state,re,L,V),ye=W.getProgramCacheKey(Me),Ue=G.programs;G.environment=_.isMeshStandardMaterial?L.environment:null,G.fog=L.fog,G.envMap=(_.isMeshStandardMaterial?y:P).get(_.envMap||G.environment),G.envMapRotation=G.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Ue===void 0&&(_.addEventListener("dispose",Ke),Ue=new Map,G.programs=Ue);let Be=Ue.get(ye);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===pe)return Bu(_,Me),Be}else Me.uniforms=W.getUniforms(_),_.onBeforeCompile(Me,b),Be=W.acquireProgram(Me,ye),Ue.set(ye,Be),G.uniforms=Me.uniforms;let Ce=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ce.clippingPlanes=Ae.uniform),Bu(_,Me),G.needsLights=yp(_),G.lightsStateVersion=pe,G.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Be,G.uniformsList=null,Be}function Fu(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=as.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Bu(_,L){let V=Re.get(_);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function gp(_,L,V,G,O){L.isScene!==!0&&(L=Ie),Xe.resetTextureUnits();let re=L.fog,pe=G.isMeshStandardMaterial?L.environment:null,Me=v===null?b.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:er,ye=(G.isMeshStandardMaterial?y:P).get(G.envMap||pe),Ue=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,mt=!!V.morphAttributes.color,wt=fi;G.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(wt=b.toneMapping);let At=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=At!==void 0?At.length:0,ke=Re.get(G),bt=M.state.lights;if(Y===!0&&(ge===!0||_!==U)){let $t=_===U&&G.id===D;Ae.setState(G,_,$t)}let at=!1;G.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==bt.state.version||ke.outputColorSpace!==Me||O.isBatchedMesh&&ke.batching===!1||!O.isBatchedMesh&&ke.batching===!0||O.isBatchedMesh&&ke.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ke.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ke.instancing===!1||!O.isInstancedMesh&&ke.instancing===!0||O.isSkinnedMesh&&ke.skinning===!1||!O.isSkinnedMesh&&ke.skinning===!0||O.isInstancedMesh&&ke.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ke.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ke.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ke.instancingMorph===!1&&O.morphTexture!==null||ke.envMap!==ye||G.fog===!0&&ke.fog!==re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Ae.numPlanes||ke.numIntersection!==Ae.numIntersection)||ke.vertexAlphas!==Ue||ke.vertexTangents!==Be||ke.morphTargets!==Ce||ke.morphNormals!==tt||ke.morphColors!==mt||ke.toneMapping!==wt||ke.morphTargetsCount!==gt)&&(at=!0):(at=!0,ke.__version=G.version);let fn=ke.currentProgram;at===!0&&(fn=Ia(G,L,O));let Pr=!1,pn=!1,As=!1,Mt=fn.getUniforms(),sn=ke.uniforms;if(Se.useProgram(fn.program)&&(Pr=!0,pn=!0,As=!0),G.id!==D&&(D=G.id,pn=!0),Pr||U!==_){Se.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Mt.setValue(E,"projectionMatrix",_.projectionMatrix),Mt.setValue(E,"viewMatrix",_.matrixWorldInverse);let an=Mt.map.cameraPosition;an!==void 0&&an.setValue(E,ve.setFromMatrixPosition(_.matrixWorld)),et.logarithmicDepthBuffer&&Mt.setValue(E,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Mt.setValue(E,"isOrthographic",_.isOrthographicCamera===!0),U!==_&&(U=_,pn=!0,As=!0)}if(O.isSkinnedMesh){Mt.setOptional(E,O,"bindMatrix"),Mt.setOptional(E,O,"bindMatrixInverse");let $t=O.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Mt.setValue(E,"boneTexture",$t.boneTexture,Xe))}O.isBatchedMesh&&(Mt.setOptional(E,O,"batchingTexture"),Mt.setValue(E,"batchingTexture",O._matricesTexture,Xe),Mt.setOptional(E,O,"batchingIdTexture"),Mt.setValue(E,"batchingIdTexture",O._indirectTexture,Xe),Mt.setOptional(E,O,"batchingColorTexture"),O._colorsTexture!==null&&Mt.setValue(E,"batchingColorTexture",O._colorsTexture,Xe));let wn=V.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ze.update(O,V,fn),(pn||ke.receiveShadow!==O.receiveShadow)&&(ke.receiveShadow=O.receiveShadow,Mt.setValue(E,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(sn.envMap.value=ye,sn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&L.environment!==null&&(sn.envMapIntensity.value=L.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Yg()),pn&&(Mt.setValue(E,"toneMappingExposure",b.toneMappingExposure),ke.needsLights&&xp(sn,As),re&&G.fog===!0&&Te.refreshFogUniforms(sn,re),Te.refreshMaterialUniforms(sn,G,Q,ie,M.state.transmissionRenderTarget[_.id]),as.upload(E,Fu(ke),sn,Xe)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(as.upload(E,Fu(ke),sn,Xe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Mt.setValue(E,"center",O.center),Mt.setValue(E,"modelViewMatrix",O.modelViewMatrix),Mt.setValue(E,"normalMatrix",O.normalMatrix),Mt.setValue(E,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let $t=G.uniformsGroups;for(let an=0,S0=$t.length;an<S0;an++){let Ki=$t[an];de.update(Ki,fn),de.bind(Ki,fn)}}return fn}function xp(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function yp(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(_,L,V){let G=Re.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=L,Re.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let V=Re.get(_);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0};let vp=E.createFramebuffer();this.setRenderTarget=function(_,L=0,V=0){v=_,I=L,S=V;let G=!0,O=null,re=!1,pe=!1;if(_){let ye=Re.get(_);if(ye.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(E.FRAMEBUFFER,null),G=!1;else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(_);else if(ye.__hasExternalTextures)Xe.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ce=_.depthTexture;if(ye.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(_.width!==Ce.image.width||_.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(_)}}let Ue=_.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(pe=!0);let Be=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Be[L])?O=Be[L][V]:O=Be[L],re=!0):_.samples>0&&Xe.useMultisampledRTT(_)===!1?O=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[V]:O=Be,B.copy(_.viewport),H.copy(_.scissor),X=_.scissorTest}else B.copy(st).multiplyScalar(Q).floor(),H.copy(ot).multiplyScalar(Q).floor(),X=lt;if(V!==0&&(O=vp),Se.bindFramebuffer(E.FRAMEBUFFER,O)&&G&&Se.drawBuffers(_,O),Se.viewport(B),Se.scissor(H),Se.setScissorTest(X),re){let ye=Re.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+L,ye.__webglTexture,V)}else if(pe){let ye=L;for(let Ue=0;Ue<_.textures.length;Ue++){let Be=Re.get(_.textures[Ue]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,V,ye)}}else if(_!==null&&V!==0){let ye=Re.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ye.__webglTexture,V)}D=-1},this.readRenderTargetPixels=function(_,L,V,G,O,re,pe,Me=0){if(!(_&&_.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){Se.bindFramebuffer(E.FRAMEBUFFER,ye);try{let Ue=_.textures[Me],Be=Ue.format,Ce=Ue.type;if(!et.textureFormatReadable(Be)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ce)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-G&&V>=0&&V<=_.height-O&&(_.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Me),E.readPixels(L,V,G,O,He.convert(Be),He.convert(Ce),re))}finally{let Ue=v!==null?Re.get(v).__webglFramebuffer:null;Se.bindFramebuffer(E.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(_,L,V,G,O,re,pe,Me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye)if(L>=0&&L<=_.width-G&&V>=0&&V<=_.height-O){Se.bindFramebuffer(E.FRAMEBUFFER,ye);let Ue=_.textures[Me],Be=Ue.format,Ce=Ue.type;if(!et.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,tt),E.bufferData(E.PIXEL_PACK_BUFFER,re.byteLength,E.STREAM_READ),_.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Me),E.readPixels(L,V,G,O,He.convert(Be),He.convert(Ce),0);let mt=v!==null?Re.get(v).__webglFramebuffer:null;Se.bindFramebuffer(E.FRAMEBUFFER,mt);let wt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Qd(E,wt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,tt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,re),E.deleteBuffer(tt),E.deleteSync(wt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,V=0){let G=Math.pow(2,-V),O=Math.floor(_.image.width*G),re=Math.floor(_.image.height*G),pe=L!==null?L.x:0,Me=L!==null?L.y:0;Xe.setTexture2D(_,0),E.copyTexSubImage2D(E.TEXTURE_2D,V,0,0,pe,Me,O,re),Se.unbindTexture()};let _p=E.createFramebuffer(),Sp=E.createFramebuffer();this.copyTextureToTexture=function(_,L,V=null,G=null,O=0,re=null){re===null&&(O!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=O,O=0):re=0);let pe,Me,ye,Ue,Be,Ce,tt,mt,wt,At=_.isCompressedTexture?_.mipmaps[re]:_.image;if(V!==null)pe=V.max.x-V.min.x,Me=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,Be=V.min.y,Ce=V.isBox3?V.min.z:0;else{let wn=Math.pow(2,-O);pe=Math.floor(At.width*wn),Me=Math.floor(At.height*wn),_.isDataArrayTexture?ye=At.depth:_.isData3DTexture?ye=Math.floor(At.depth*wn):ye=1,Ue=0,Be=0,Ce=0}G!==null?(tt=G.x,mt=G.y,wt=G.z):(tt=0,mt=0,wt=0);let gt=He.convert(L.format),ke=He.convert(L.type),bt;L.isData3DTexture?(Xe.setTexture3D(L,0),bt=E.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xe.setTexture2DArray(L,0),bt=E.TEXTURE_2D_ARRAY):(Xe.setTexture2D(L,0),bt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,L.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,L.unpackAlignment);let at=E.getParameter(E.UNPACK_ROW_LENGTH),fn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Pr=E.getParameter(E.UNPACK_SKIP_PIXELS),pn=E.getParameter(E.UNPACK_SKIP_ROWS),As=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,At.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,At.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ue),E.pixelStorei(E.UNPACK_SKIP_ROWS,Be),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ce);let Mt=_.isDataArrayTexture||_.isData3DTexture,sn=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let wn=Re.get(_),$t=Re.get(L),an=Re.get(wn.__renderTarget),S0=Re.get($t.__renderTarget);Se.bindFramebuffer(E.READ_FRAMEBUFFER,an.__webglFramebuffer),Se.bindFramebuffer(E.DRAW_FRAMEBUFFER,S0.__webglFramebuffer);for(let Ki=0;Ki<ye;Ki++)Mt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,O,Ce+Ki),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,re,wt+Ki)),E.blitFramebuffer(Ue,Be,pe,Me,tt,mt,pe,Me,E.DEPTH_BUFFER_BIT,E.NEAREST);Se.bindFramebuffer(E.READ_FRAMEBUFFER,null),Se.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(O!==0||_.isRenderTargetTexture||Re.has(_)){let wn=Re.get(_),$t=Re.get(L);Se.bindFramebuffer(E.READ_FRAMEBUFFER,_p),Se.bindFramebuffer(E.DRAW_FRAMEBUFFER,Sp);for(let an=0;an<ye;an++)Mt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,wn.__webglTexture,O,Ce+an):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,wn.__webglTexture,O),sn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$t.__webglTexture,re,wt+an):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$t.__webglTexture,re),O!==0?E.blitFramebuffer(Ue,Be,pe,Me,tt,mt,pe,Me,E.COLOR_BUFFER_BIT,E.NEAREST):sn?E.copyTexSubImage3D(bt,re,tt,mt,wt+an,Ue,Be,pe,Me):E.copyTexSubImage2D(bt,re,tt,mt,Ue,Be,pe,Me);Se.bindFramebuffer(E.READ_FRAMEBUFFER,null),Se.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else sn?_.isDataTexture||_.isData3DTexture?E.texSubImage3D(bt,re,tt,mt,wt,pe,Me,ye,gt,ke,At.data):L.isCompressedArrayTexture?E.compressedTexSubImage3D(bt,re,tt,mt,wt,pe,Me,ye,gt,At.data):E.texSubImage3D(bt,re,tt,mt,wt,pe,Me,ye,gt,ke,At):_.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,re,tt,mt,pe,Me,gt,ke,At.data):_.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,re,tt,mt,At.width,At.height,gt,At.data):E.texSubImage2D(E.TEXTURE_2D,re,tt,mt,pe,Me,gt,ke,At);E.pixelStorei(E.UNPACK_ROW_LENGTH,at),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,fn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pr),E.pixelStorei(E.UNPACK_SKIP_ROWS,pn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,As),re===0&&L.generateMipmaps&&E.generateMipmap(bt),Se.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&Xe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Xe.setTextureCube(_,0):_.isData3DTexture?Xe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Xe.setTexture2DArray(_,0):Xe.setTexture2D(_,0),Se.unbindTexture()},this.resetState=function(){I=0,S=0,v=null,Se.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Ch=new yn,Dl=new k,ls=class extends ea{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new St(e,3)),this.setAttribute("uv",new St(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ki(t,6,1);return this.setAttribute("instanceStart",new Fn(n,3,0)),this.setAttribute("instanceEnd",new Fn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ki(t,6,1);return this.setAttribute("instanceColorStart",new Fn(n,3,0)),this.setAttribute("instanceColorEnd",new Fn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ys(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ch.setFromBufferAttribute(t),this.boundingBox.union(Ch))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Dl.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Dl)),Dl.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Dl));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new nt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};en.line={uniforms:la.merge([ae.common,ae.fog,ae.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Oi=class extends _t{constructor(e){super({type:"LineMaterial",uniforms:la.clone(en.line.uniforms),vertexShader:en.line.vertexShader,fragmentShader:en.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var kc=new it,Rh=new k,Dh=new k,Vt=new it,Gt=new it,Zn=new it,Ic=new k,Lc=new ft,Ht=new ta,kh=new k,kl=new yn,Il=new Pn,Qn=new it,ei,fr;function Ih(i,e,t){return Qn.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Qn.multiplyScalar(1/Qn.w),Qn.x=fr/t.width,Qn.y=fr/t.height,Qn.applyMatrix4(i.projectionMatrixInverse),Qn.multiplyScalar(1/Qn.w),Math.abs(Math.max(Qn.x,Qn.y))}function Zg(i,e){let t=i.matrixWorld,n=i.geometry,r=n.attributes.instanceStart,s=n.attributes.instanceEnd,a=Math.min(n.instanceCount,r.count);for(let o=0,l=a;o<l;o++){Ht.start.fromBufferAttribute(r,o),Ht.end.fromBufferAttribute(s,o),Ht.applyMatrix4(t);let c=new k,u=new k;ei.distanceSqToSegment(Ht.start,Ht.end,u,c),u.distanceTo(c)<fr*.5&&e.push({point:u,pointOnLine:c,distance:ei.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function Qg(i,e,t){let n=e.projectionMatrix,s=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,u=Math.min(o.instanceCount,l.count),d=-e.near;ei.at(1,Zn),Zn.w=1,Zn.applyMatrix4(e.matrixWorldInverse),Zn.applyMatrix4(n),Zn.multiplyScalar(1/Zn.w),Zn.x*=s.x/2,Zn.y*=s.y/2,Zn.z=0,Ic.copy(Zn),Lc.multiplyMatrices(e.matrixWorldInverse,a);for(let h=0,p=u;h<p;h++){if(Vt.fromBufferAttribute(l,h),Gt.fromBufferAttribute(c,h),Vt.w=1,Gt.w=1,Vt.applyMatrix4(Lc),Gt.applyMatrix4(Lc),Vt.z>d&&Gt.z>d)continue;if(Vt.z>d){let M=Vt.z-Gt.z,w=(Vt.z-d)/M;Vt.lerp(Gt,w)}else if(Gt.z>d){let M=Gt.z-Vt.z,w=(Gt.z-d)/M;Gt.lerp(Vt,w)}Vt.applyMatrix4(n),Gt.applyMatrix4(n),Vt.multiplyScalar(1/Vt.w),Gt.multiplyScalar(1/Gt.w),Vt.x*=s.x/2,Vt.y*=s.y/2,Gt.x*=s.x/2,Gt.y*=s.y/2,Ht.start.copy(Vt),Ht.start.z=0,Ht.end.copy(Gt),Ht.end.z=0;let x=Ht.closestPointToPointParameter(Ic,!0);Ht.at(x,kh);let m=pc.lerp(Vt.z,Gt.z,x),f=m>=-1&&m<=1,A=Ic.distanceTo(kh)<fr*.5;if(f&&A){Ht.start.fromBufferAttribute(l,h),Ht.end.fromBufferAttribute(c,h),Ht.start.applyMatrix4(a),Ht.end.applyMatrix4(a);let M=new k,w=new k;ei.distanceSqToSegment(Ht.start,Ht.end,w,M),t.push({point:w,pointOnLine:M,distance:ei.origin.distanceTo(w),object:i,face:null,faceIndex:h,uv:null,uv1:null})}}}var Ll=class extends Tt{constructor(e=new ls,t=new Oi({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let a=0,o=0,l=t.count;a<l;a++,o+=2)Rh.fromBufferAttribute(t,a),Dh.fromBufferAttribute(n,a),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Rh.distanceTo(Dh);let s=new ki(r,2,1);return e.setAttribute("instanceDistanceStart",new Fn(s,1,0)),e.setAttribute("instanceDistanceEnd",new Fn(s,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ei=e.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;fr=l.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Il.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=fr*.5;else{let d=Math.max(r.near,Il.distanceToPoint(ei.origin));c=Ih(r,d,l.resolution)}if(Il.radius+=c,ei.intersectsSphere(Il)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),kl.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=fr*.5;else{let d=Math.max(r.near,kl.distanceToPoint(ei.origin));u=Ih(r,d,l.resolution)}kl.expandByScalar(u),ei.intersectsBox(kl)!==!1&&(n?Zg(this,t):Qg(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(kc),this.material.uniforms.resolution.value.set(kc.z,kc.w))}};var pr=class extends ls{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let r=0;r<t;r++)n[6*r]=e[r].x,n[6*r+1]=e[r].y,n[6*r+2]=e[r].z||0,n[6*r+3]=e[r+1].x,n[6*r+4]=e[r+1].y,n[6*r+5]=e[r+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var Ol=class extends Ll{constructor(e=new pr,t=new Oi({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var ha=`#include <common>
#include <logdepthbuf_pars_vertex>
`,fa=`#include <logdepthbuf_vertex>
`,Ui=`#include <common>
#include <logdepthbuf_pars_fragment>
`,Ni=`#include <logdepthbuf_fragment>
`,mr=`#include <tonemapping_fragment>
#include <colorspace_fragment>
`,pa=`${ha}
varying vec3 vWorldPos; varying vec3 vLocal; varying vec2 vUv;
void main(){
  vUv = uv; vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  ${fa}
}`,Lh=`
uniform vec4 uOcc[4];
uniform int uOccCount;
uniform float uSunRadius;
float occlusion(vec3 P, vec3 sunPos){
  vec3 S = sunPos - P; float ds = length(S); S /= ds;
  float as = asin(clamp(uSunRadius / ds, 0.0, 1.0));
  float vis = 1.0;
  for (int i = 0; i < 4; i++) {
    if (i >= uOccCount) break;
    vec3 O = uOcc[i].xyz - P; float dO = length(O);
    if (dO > ds || dO < uOcc[i].w * 1.0001) continue;
    O /= dO;
    float ao = asin(clamp(uOcc[i].w / dO, 0.0, 1.0));
    float th = acos(clamp(dot(S, O), -1.0, 1.0));
    float full = ao >= as ? 0.0 : 1.0 - (ao * ao) / (as * as);
    float f = smoothstep(abs(ao - as), as + ao, th);
    vis *= mix(full, 1.0, f);
  }
  return vis;
}`,Oh=`${Ui}
varying vec3 vWorldPos; varying vec3 vLocal; varying vec2 vUv;
uniform sampler2D uMap; uniform sampler2D uNrm; uniform sampler2D uNight; uniform sampler2D uBrc; uniform sampler2D uRingTex;
uniform float uHasMap; uniform vec3 uBaseColor;
uniform vec3 uSunPos; uniform vec3 uSunColor;
uniform mat3 uRot; uniform float uFlat; uniform float uNrmStrength;
uniform vec3 uAtmoColor; uniform float uAtmoStrength;
uniform vec4 uRing; // i\xE7, d\u0131\u015F (ekv. yar\u0131\xE7ap birimi), doku i\xE7, doku d\u0131\u015F
uniform float uRingOpacity;
uniform float uNoData; uniform float uAmbient; uniform float uTime;
${Lh}
void main(){
  vec3 nl = normalize(vec3(vLocal.x, vLocal.y / (1.0 - uFlat), vLocal.z));
  vec3 east = cross(vec3(0.0, 1.0, 0.0), nl);
  float el = length(east); east = el > 1e-5 ? east / el : vec3(1.0, 0.0, 0.0);
  vec3 north = cross(nl, east);
  vec3 nb = nl;
#ifdef HAS_NRM
  vec3 t = texture2D(uNrm, vUv).xyz * 2.0 - 1.0;
  t.xy *= uNrmStrength;
  nb = normalize(east * t.x + north * t.y + nl * max(t.z, 0.2));
#endif
#ifdef EARTH
  vec2 ts = vec2(1.0) / vec2(4096.0, 2048.0);
  float h0 = texture2D(uBrc, vUv).r;
  float he = texture2D(uBrc, vUv + vec2(ts.x, 0.0)).r;
  float hn = texture2D(uBrc, vUv + vec2(0.0, ts.y)).r;
  float clat = max(length(nl.xz), 0.08);
  nb = normalize(nl - (east * (he - h0) / clat + north * (hn - h0)) * 9.0);
#endif
  vec3 N = normalize(uRot * nb);
  vec3 Ns = normalize(uRot * nl);
  vec3 L = normalize(uSunPos - vWorldPos);
  vec3 V = normalize(-vWorldPos);
  vec3 albedo = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uBaseColor;
  float mu0 = dot(N, L), mu0s = dot(Ns, L), mu = max(dot(Ns, V), 0.0);
  float diff;
#if defined(ROCKY)
  float m0 = max(mu0, 0.0);
  float ph = acos(clamp(dot(L, V), -1.0, 1.0));
  diff = (0.45 * m0 + 1.1 * m0 / (m0 + mu + 0.06)) * (1.0 + 0.3 * exp(-ph / 0.09));
  diff *= smoothstep(-0.02, 0.06, mu0s);
#elif defined(GAS)
  float m0 = max(mu0s, 0.0);
  diff = pow(m0, 0.92) * pow(max(mu, 0.03), -0.08);
  diff *= smoothstep(-0.03, 0.08, mu0s + 0.02);
#elif defined(ICE)
  float m0 = max(mu0s, 0.0);
  diff = pow(m0, 0.82) * pow(max(mu, 0.03), -0.18);
  float lat = asin(clamp(nl.y, -1.0, 1.0));
  albedo *= 1.0 + 0.035 * sin(lat * 14.0) + 0.02 * sin(lat * 31.0 + 1.3);
  albedo += vec3(0.06, 0.07, 0.07) * smoothstep(0.55, 0.95, nl.y);
#else
  float w = 0.08;
  diff = clamp((mu0 + w) / (1.0 + w), 0.0, 1.0) * smoothstep(-0.12, 0.08, mu0s);
#endif
  float shadow = occlusion(vWorldPos, uSunPos);
#ifdef RING_SHADOW
  {
    vec3 ps = vec3(vLocal.x, vLocal.y * (1.0 - uFlat), vLocal.z);
    vec3 Ll = transpose(uRot) * L;
    if (abs(Ll.y) > 1e-4) {
      float tt = -ps.y / Ll.y;
      if (tt > 0.0) {
        vec3 hit = ps + Ll * tt; float r = length(hit.xz);
        if (r > uRing.x && r < uRing.y) {
          float a = texture2D(uRingTex, vec2((r - uRing.z) / (uRing.w - uRing.z), 0.5)).a * uRingOpacity;
          shadow *= 1.0 - 0.9 * a;
        }
      }
    }
  }
#endif
  vec3 col = albedo * uSunColor * diff * shadow;
#ifdef EARTH
  vec3 Ll = transpose(uRot) * L;
  float clat2 = max(length(nl.xz), 0.08);
  vec2 off = vec2(dot(Ll, east) / (6.2832 * clat2), dot(Ll, north) / 3.1416) * 0.010;
  float cl = smoothstep(0.25, 0.95, texture2D(uBrc, vUv + off).b);
  col *= 1.0 - 0.45 * cl;
  float rough = texture2D(uBrc, vUv).g;
  float water = 1.0 - smoothstep(0.18, 0.42, rough);
  vec3 H = normalize(L + V);
  float fres = 0.04 + 0.96 * pow(1.0 - max(dot(H, V), 0.0), 5.0);
  float spec = (pow(max(dot(Ns, H), 0.0), 140.0) * 3.0 + pow(max(dot(Ns, H), 0.0), 18.0) * 0.12) * fres;
  col += uSunColor * spec * water * smoothstep(0.0, 0.1, mu0s) * (1.0 - cl) * shadow;
  float nightW = smoothstep(0.08, -0.12, mu0s);
  vec3 city = texture2D(uNight, vUv).rgb;
  col += city * vec3(1.0, 0.78, 0.5) * 1.6 * nightW * (1.0 - 0.6 * cl);
#endif
  if (uNoData > 0.5) { float g = dot(albedo, vec3(0.333)); if (abs(albedo.r - 0.18) < 0.01 && abs(albedo.g - 0.175) < 0.01) col = vec3(g) * uSunColor * diff * shadow * 0.6; }
  col += albedo * uAmbient;
  if (uAtmoStrength > 0.0) {
    float limb = pow(1.0 - mu, 2.2);
    float lit = smoothstep(-0.25, 0.4, mu0s);
    col += uAtmoColor * uSunColor * limb * lit * uAtmoStrength * shadow;
  }
  gl_FragColor = vec4(col, 1.0);
  ${Ni}
  ${mr}
}`,Uh=`${Ui}
varying vec3 vWorldPos; varying vec3 vLocal; varying vec2 vUv;
uniform sampler2D uBrc; uniform vec3 uSunPos; uniform vec3 uSunColor; uniform mat3 uRot; uniform float uOpacity;
${Lh}
void main(){
  float c = smoothstep(0.3, 0.95, texture2D(uBrc, vUv).b) * 0.92;
  if (c < 0.01) discard;
  vec3 N = normalize(uRot * normalize(vLocal));
  vec3 L = normalize(uSunPos - vWorldPos); vec3 V = normalize(-vWorldPos);
  float mu0 = dot(N, L);
  float d = clamp((mu0 + 0.15) / 1.15, 0.0, 1.0);
  vec3 tint = mix(vec3(1.0, 0.55, 0.32), vec3(1.0), smoothstep(-0.05, 0.25, mu0));
  float sh = occlusion(vWorldPos, uSunPos);
  vec3 col = vec3(0.92) * tint * uSunColor * d * sh + vec3(0.004, 0.006, 0.01);
  float edge = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  gl_FragColor = vec4(col, c * uOpacity * (1.0 - 0.5 * edge));
  ${Ni}
  ${mr}
}`,Nh=`${Ui}
varying vec3 vWorldPos;
uniform vec3 uCenter; uniform mat3 uW2U; uniform vec3 uSunPos; uniform vec3 uSunColor;
uniform float uH; uniform vec3 uBetaR; uniform float uDensity; uniform float uIntensity; uniform float uMie;
uniform vec3 uOuter; uniform float uSteps;
vec2 rs(vec3 ro, vec3 rd, float r){ float b = dot(ro, rd); float c = dot(ro, ro) - r * r; float h = b * b - c; if (h < 0.0) return vec2(1e9, -1e9); h = sqrt(h); return vec2(-b - h, -b + h); }
void main(){
  vec3 ro = uW2U * (-uCenter);
  vec3 rd = normalize(uW2U * normalize(vWorldPos));
  vec3 ls = normalize(uW2U * (uSunPos - uCenter));
  float Ra = 1.0 + uH;
  vec2 ta = rs(ro, rd, Ra);
  if (ta.x > ta.y || ta.y < 0.0) discard;
  vec2 tp = rs(ro, rd, 1.0);
  float t0 = max(ta.x, 0.0), t1 = ta.y;
  if (tp.x < tp.y && tp.x > 0.0) t1 = min(t1, tp.x);
  float seg = t1 - t0; if (seg <= 0.0) discard;
  float Hs = uH * 0.24;
  const int NMAX = 12;
  int N = int(uSteps);
  float dt = seg / float(N);
  vec3 sumR = vec3(0.0); float sumM = 0.0; float odV = 0.0;
  for (int i = 0; i < NMAX; i++) {
    if (i >= N) break;
    vec3 p = ro + rd * (t0 + dt * (float(i) + 0.5));
    float h = max(length(p) - 1.0, 0.0);
    float dens = exp(-h / Hs);
    float d = dens * dt;
    odV += d;
    vec2 tl = rs(p, ls, 1.0);
    if (tl.x < tl.y && tl.x > 0.0) continue;
    float tout = rs(p, ls, Ra).y;
    float odS = 0.0; float ds = tout / 3.0;
    for (int j = 0; j < 3; j++) { vec3 q = p + ls * ds * (float(j) + 0.5); odS += exp(-max(length(q) - 1.0, 0.0) / Hs) * ds; }
    vec3 att = exp(-(uBetaR + vec3(uMie)) * uDensity * (odV + odS) * (1.0 / Hs) * 0.35);
    sumR += d * att; sumM += d * dot(att, vec3(0.333));
  }
  float mu = dot(rd, ls);
  float pr = 0.75 * (1.0 + mu * mu);
  float g = 0.72; float pm = (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * mu, 1.5));
  vec3 col = uSunColor * uIntensity * uDensity * (sumR * uBetaR * pr + sumM * uMie * pm * 6.0) / Hs * 0.12;
  if (uOuter.x > 0.0) {
    // Titan gibi cisimlerde d\u0131\u015Fta ince mavi pus katman\u0131
    float rim = smoothstep(Ra * 0.985, Ra * 0.995, length(ro + rd * ((tp.x < tp.y && tp.x > 0.0) ? tp.x : 0.5 * (ta.x + ta.y))));
    col += uOuter * rim * 0.0;
  }
  gl_FragColor = vec4(col, 1.0);
  ${Ni}
  ${mr}
}`,zh=`${ha}
varying vec3 vWorldPos; varying vec3 vLocal;
void main(){
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  ${fa}
}`,Fh=`${Ui}
varying vec3 vWorldPos; varying vec3 vLocal;
uniform sampler2D uRingTex; uniform vec2 uTexRange; uniform float uOpacity;
uniform vec3 uSunPos; uniform vec3 uSunColor; uniform vec3 uCenter; uniform mat3 uW2U; uniform vec3 uNormal;
uniform float uBright; uniform vec3 uTint;
void main(){
  float r = length(vLocal.xy);
  vec4 tx = texture2D(uRingTex, vec2((r - uTexRange.x) / (uTexRange.y - uTexRange.x), 0.5));
  float a = tx.a * uOpacity;
  if (a < 0.002) discard;
  vec3 L = normalize(uSunPos - vWorldPos), V = normalize(-vWorldPos);
  float sl = dot(uNormal, L), sv = dot(uNormal, V);
  float illum = pow(abs(sl), 0.22);
  float same = step(0.0, sl * sv);
  float bright = mix(0.08 + 1.3 * (1.0 - tx.a) * tx.a, 1.0, same);
  vec3 pU = uW2U * (vWorldPos - uCenter); vec3 lU = normalize(uW2U * L);
  float b = dot(pU, lU); float shadow = 1.0;
  if (b < 0.0) { float d2 = dot(pU, pU) - b * b; shadow = smoothstep(0.96, 1.02, sqrt(max(d2, 0.0))); }
  vec3 col = tx.rgb * uTint * uSunColor * illum * bright * shadow * uBright;
  gl_FragColor = vec4(col, a);
  ${Ni}
  ${mr}
}`,Bh=`${ha}
uniform float uPix; uniform float uRadius; varying vec3 vWorldPos; varying float vSide;
void main(){
  vec3 p = position;
  vec4 c = modelMatrix * vec4(p.x, 0.0, p.z, 1.0);
  float h = uPix * length(c.xyz) / uRadius;
  vec4 wp = modelMatrix * vec4(p.x, sign(p.y) * h, p.z, 1.0);
  vWorldPos = wp.xyz; vSide = p.y;
  gl_Position = projectionMatrix * viewMatrix * wp;
  ${fa}
}`,Vh=`${Ui}
varying vec3 vWorldPos; varying float vSide;
uniform vec3 uNormal; uniform vec3 uSunPos; uniform vec3 uSunColor; uniform vec3 uColor; uniform float uOpacity;
void main(){
  vec3 V = normalize(-vWorldPos), L = normalize(uSunPos - vWorldPos);
  float edgeOn = 1.0 - smoothstep(0.0015, 0.012, abs(dot(uNormal, V)));
  if (edgeOn < 0.01) discard;
  float illum = 0.25 + 0.75 * pow(abs(dot(uNormal, L)), 0.3);
  gl_FragColor = vec4(uColor * uSunColor * illum, edgeOn * uOpacity);
  ${Ni}
  ${mr}
}`,Gh=`${Ui}
varying vec3 vWorldPos; varying vec3 vLocal; varying vec2 vUv;
uniform sampler2D uMap; uniform float uHasMap; uniform mat3 uRot; uniform float uTime; uniform float uIntensity;
vec3 hash3(vec3 p){ p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(p) * 43758.5453) * 2.0 - 1.0; }
float noise(vec3 p){ vec3 i = floor(p), f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(dot(hash3(i), f), dot(hash3(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x), mix(dot(hash3(i + vec3(0,1,0)), f - vec3(0,1,0)), dot(hash3(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
             mix(mix(dot(hash3(i + vec3(0,0,1)), f - vec3(0,0,1)), dot(hash3(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x), mix(dot(hash3(i + vec3(0,1,1)), f - vec3(0,1,1)), dot(hash3(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z); }
void main(){
  vec3 n = normalize(vLocal);
  vec3 N = normalize(uRot * n); vec3 V = normalize(-vWorldPos);
  float mu = clamp(dot(N, V), 0.0, 1.0);
  float spots = 1.0;
  if (uHasMap > 0.5) { float s = dot(texture2D(uMap, vUv).rgb, vec3(0.333)); spots = smoothstep(0.25, 0.78, s) * 0.85 + 0.15; }
  // ayr\u0131nt\u0131 seviyesi: ekran t\xFCrevine g\xF6re y\xFCksek frekansl\u0131 g\xFCr\xFClt\xFCy\xFC s\xF6nd\xFCr
  float px = length(fwidth(n));
  float g1 = noise(n * 220.0 + uTime * 0.02) * (1.0 - smoothstep(0.002, 0.008, px));
  float g2 = noise(n * 55.0 - uTime * 0.005) * (1.0 - smoothstep(0.01, 0.03, px));
  float g3 = noise(n * 11.0 + uTime * 0.001);
  float gran = 1.0 + 0.10 * g1 + 0.06 * g2;
  float ld = 1.0 - 0.58 * (1.0 - mu) - 0.22 * (1.0 - mu) * (1.0 - mu);
  vec3 limbCol = mix(vec3(1.0, 0.42, 0.14), vec3(1.0, 0.86, 0.62), pow(mu, 0.35));
  float fac = smoothstep(0.25, 0.6, g3) * pow(1.0 - mu, 2.0) * 0.9;
  vec3 col = limbCol * ld * spots * gran * uIntensity + vec3(1.0, 0.8, 0.5) * fac * uIntensity * 0.35;
  gl_FragColor = vec4(col, 1.0);
  ${Ni}
  ${mr}
}`,Hh=`${ha}
uniform vec3 uCenter; uniform float uSize; varying vec2 vQ;
void main(){
  vQ = position.xy;
  vec4 c = viewMatrix * vec4(uCenter, 1.0);
  c.xy += position.xy * uSize;
  gl_Position = projectionMatrix * c;
  ${fa}
}`,Wh=`${Ui}
varying vec2 vQ; uniform float uCore; uniform float uIntensity; uniform vec3 uColor;
void main(){
  float d = length(vQ);
  if (d > 1.0) discard;
  float x = max(d - uCore, 0.0) / max(1.0 - uCore, 1e-4);
  float g = exp(-x * 9.0) * 0.5 + exp(-x * 3.5) * 0.12 + exp(-x * 24.0) * 0.55;
  g *= smoothstep(1.0, 0.75, d) * step(uCore * 0.98, d);
  gl_FragColor = vec4(uColor * g * uIntensity, 1.0);
  ${Ni}
  ${mr}
}`,jh=`${ha}
uniform vec3 uBody; uniform float uFade; varying float vF;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vF = uFade > 0.0 ? smoothstep(uFade * 0.6, uFade * 2.5, distance(position, uBody)) : 1.0;
  gl_Position = projectionMatrix * viewMatrix * wp;
  ${fa}
}`,Kh=`${Ui}
uniform vec3 uColor; uniform float uOpacity; varying float vF;
void main(){
  float a = uOpacity * vF;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor, a);
  ${Ni}
}`,Xh=`
attribute float aSize; attribute vec3 aColor; uniform float uScale; varying vec3 vColor; varying float vA;
void main(){
  vColor = aColor;
  float s = aSize * uScale;
  vA = clamp(s / 1.6, 0.0, 1.0);
  gl_PointSize = max(s, 1.6);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,qh=`
varying vec3 vColor; varying float vA; uniform float uBright;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0; float d2 = dot(q, q);
  if (d2 > 1.0) discard;
  float a = exp(-d2 * 4.5) * vA;
  gl_FragColor = vec4(vColor * a * uBright, 1.0);
}`,Jh="varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",$h=`
varying vec3 vDir; uniform sampler2D uMap; uniform mat3 uToGal; uniform float uBright; uniform float uHas;
void main(){
  if (uHas < 0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec3 g = normalize(uToGal * normalize(vDir));
  float l = atan(g.y, g.x); float b = asin(clamp(g.z, -1.0, 1.0));
  vec2 uv = vec2(0.5 - l / 6.28318530718, 0.5 + b / 3.14159265359);
  vec3 c = texture2D(uMap, uv).rgb;
  c = max(c - 0.006, 0.0) * uBright;
  gl_FragColor = vec4(c, 1.0);
}`;var ou={};Mp(ou,{AU:()=>qt,BODY_ENUM:()=>Zl,DEG:()=>Sn,EQJ_TO_ECL:()=>Sa,GM_SUN:()=>_a,MAX_DATE:()=>yr,MIN_DATE:()=>Bi,bodyRotation:()=>ru,eclToThree:()=>Gx,eqjToEcl:()=>bn,helioPos:()=>eu,helioState:()=>tu,inclinationTo:()=>Ma,jupiterMoons:()=>iu,makeTime:()=>vr,meanElementOrbit:()=>au,meanElementPosition:()=>e0,mmul:()=>un,moonGeoState:()=>nu,mvec:()=>gs,oscOrbit:()=>ba,planetEquatorFrame:()=>su,poleFrameToEcl:()=>Ql,solveKepler:()=>_f,threeToEcl:()=>Hx,v3:()=>N});var ql=14959787069098932e-8;var Fe=.017453292519943295;var Yh=57.29577951308232;var tx=365.24217,Zh=new Date("2000-01-01T12:00:00Z"),Vn=2*Math.PI,zi=3600*(180/Math.PI),us=484813681109536e-20,af=10800*60,nx=2*af;var ix=af/Math.PI,u_=-.17-5*Math.log10(ix);var rx=24*3600,d_=rx*1e3;var sx=695700,h_=sx/ql,Uc=.996647180302104,f_=Uc*Uc,of=6378.1366,ax=of/ql,p_=of*Uc,ox=6371,lx=88,m_=ox+lx,cx=1738.1,g_=cx/ql;var ux=1736,x_=ux/ql,y_=34/60,Yc=81.30056,Zc=.0002959122082855911;var dx=8887692390113509e-25;var Nc=2825345909524226e-22,zc=8459715185680659e-23,Fc=1292024916781969e-23,Bc=1524358900784276e-23;var v_=dx/Yc;function hs(i){if(!Number.isFinite(i))throw console.trace(),`Value is not a finite number: ${i}`;return i}function cs(i){return i-Math.floor(i)}var we;(function(i){i.Sun="Sun",i.Moon="Moon",i.Mercury="Mercury",i.Venus="Venus",i.Earth="Earth",i.Mars="Mars",i.Jupiter="Jupiter",i.Saturn="Saturn",i.Uranus="Uranus",i.Neptune="Neptune",i.Pluto="Pluto",i.SSB="SSB",i.EMB="EMB",i.Star1="Star1",i.Star2="Star2",i.Star3="Star3",i.Star4="Star4",i.Star5="Star5",i.Star6="Star6",i.Star7="Star7",i.Star8="Star8"})(we||(we={}));var hx=[we.Star1,we.Star2,we.Star3,we.Star4,we.Star5,we.Star6,we.Star7,we.Star8],fx=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function px(i){let e=hx.indexOf(i);return e>=0?fx[e]:null}function lf(i){let e=px(i);return e&&e.dist>0?e:null}var gi;(function(i){i[i.From2000=0]="From2000",i[i.Into2000=1]="Into2000"})(gi||(gi={}));var Fi={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function mx(i){var e,t,n,r,s,a,o;let l=2e3+(i-14)/tx;return l<-500?(e=(l-1820)/100,-20+32*e*e):l<500?(e=l/100,t=e*e,n=e*t,r=t*t,s=t*n,a=n*n,10583.6-1014.41*e+33.78311*t-5.952053*n-.1798452*r+.022174192*s+.0090316521*a):l<1600?(e=(l-1e3)/100,t=e*e,n=e*t,r=t*t,s=t*n,a=n*n,1574.2-556.01*e+71.23472*t+.319781*n-.8503463*r-.005050998*s+.0083572073*a):l<1700?(e=l-1600,t=e*e,n=e*t,120-.9808*e-.01532*t+n/7129):l<1800?(e=l-1700,t=e*e,n=e*t,r=t*t,8.83+.1603*e-.0059285*t+13336e-8*n-r/1174e3):l<1860?(e=l-1800,t=e*e,n=e*t,r=t*t,s=t*n,a=n*n,o=n*r,13.72-.332447*e+.0068612*t+.0041116*n-37436e-8*r+121272e-10*s-1699e-10*a+875e-12*o):l<1900?(e=l-1860,t=e*e,n=e*t,r=t*t,s=t*n,7.62+.5737*e-.251754*t+.01680668*n-.0004473624*r+s/233174):l<1920?(e=l-1900,t=e*e,n=e*t,r=t*t,-2.79+1.494119*e-.0598939*t+.0061966*n-197e-6*r):l<1941?(e=l-1920,t=e*e,n=e*t,21.2+.84493*e-.0761*t+.0020936*n):l<1961?(e=l-1950,t=e*e,n=e*t,29.07+.407*e-t/233+n/2547):l<1986?(e=l-1975,t=e*e,n=e*t,45.45+1.067*e-t/260-n/718):l<2005?(e=l-2e3,t=e*e,n=e*t,r=t*t,s=t*n,63.86+.3345*e-.060374*t+.0017275*n+651814e-9*r+2373599e-11*s):l<2050?(e=l-2e3,62.92+.32217*e+.005589*e*e):l<2150?(e=(l-1820)/100,-20+32*e*e-.5628*(2150-l)):(e=(l-1820)/100,-20+32*e*e)}var gx=mx;function Qh(i){return i+gx(i)/86400}var xa=class i{constructor(e){if(e instanceof i){this.date=e.date,this.ut=e.ut,this.tt=e.tt;return}let t=1e3*3600*24;if(e instanceof Date&&Number.isFinite(e.getTime())){this.date=e,this.ut=(e.getTime()-Zh.getTime())/t,this.tt=Qh(this.ut);return}if(Number.isFinite(e)){this.date=new Date(Zh.getTime()+e*t),this.ut=e,this.tt=Qh(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(e){let t=new i(e);for(;;){let n=e-t.tt;if(Math.abs(n)<1e-12)return t;t=t.AddDays(n)}}toString(){return this.date.toISOString()}AddDays(e){return new i(this.ut+e)}};function yi(i){return i instanceof xa?i:new xa(i)}function xx(i){function e(h){return h%nx*us}let t=i.tt/36525,n=e(128710479305e-5+t*1295965810481e-4),r=e(335779.526232+t*17395272628478e-4),s=e(107226070369e-5+t*1602961601209e-3),a=e(450160.398036-t*69628905431e-4),o=Math.sin(a),l=Math.cos(a),c=(-172064161-174666*t)*o+33386*l,u=(92052331+9086*t)*l+15377*o,d=2*(r-s+a);return o=Math.sin(d),l=Math.cos(d),c+=(-13170906-1675*t)*o-13696*l,u+=(5730336-3015*t)*l-4587*o,d=2*(r+a),o=Math.sin(d),l=Math.cos(d),c+=(-2276413-234*t)*o+2796*l,u+=(978459-485*t)*l+1374*o,d=2*a,o=Math.sin(d),l=Math.cos(d),c+=(2074554+207*t)*o-698*l,u+=(-897492+470*t)*l-291*o,o=Math.sin(n),l=Math.cos(n),c+=(1475877-3633*t)*o+11817*l,u+=(73871-184*t)*l-1924*o,{dpsi:-135e-6+c*1e-7,deps:388e-6+u*1e-7}}function cf(i){var e=i.tt/36525,t=((((-434e-10*e-576e-9)*e+.0020034)*e-1831e-7)*e-46.836769)*e+84381.406;return t/3600}var Ul;function yx(i){if(!Ul||Math.abs(Ul.tt-i.tt)>1e-6){let e=xx(i),t=cf(i),n=t+e.deps/3600;Ul={tt:i.tt,dpsi:e.dpsi,deps:e.deps,ee:e.dpsi*Math.cos(t*Fe)/15,mobl:t,tobl:n}}return Ul}function vx(i,e){let t=i*Fe,n=Math.cos(t),r=Math.sin(t);return[e[0],e[1]*n-e[2]*r,e[1]*r+e[2]*n]}function _x(i,e){return vx(cf(i),e)}var Sx=0;function bx(i){++Sx;let e=i.tt/36525;function t(Ie,_e){let Ge=[],E;for(E=0;E<=_e-Ie;++E)Ge.push(0);return{min:Ie,array:Ge}}function n(Ie,_e,Ge,E){let Ee=[];for(let We=0;We<=_e-Ie;++We)Ee.push(t(Ge,E));return{min:Ie,array:Ee}}function r(Ie,_e,Ge){let E=Ie.array[_e-Ie.min];return E.array[Ge-E.min]}function s(Ie,_e,Ge,E){let Ee=Ie.array[_e-Ie.min];Ee.array[Ge-Ee.min]=E}let a,o,l,c,u,d,h,p,g,x,m,f,A,M,w,T,b,C,I,S,v,D,U,B=n(-6,6,1,4),H=n(-6,6,1,4);function X(Ie,_e){return r(B,Ie,_e)}function K(Ie,_e){return r(H,Ie,_e)}function ne(Ie,_e,Ge){return s(B,Ie,_e,Ge)}function j(Ie,_e,Ge){return s(H,Ie,_e,Ge)}function ie(Ie,_e,Ge,E,Ee){Ee(Ie*Ge-_e*E,_e*Ge+Ie*E)}function Q(Ie){return Math.sin(Vn*Ie)}h=e*e,g=0,U=0,m=0,f=3422.7;var Pe=Q(.19833+.05611*e),Ye=Q(.27869+.04508*e),st=Q(.16827-.36903*e),ot=Q(.34734-5.37261*e),lt=Q(.10498-5.37899*e),q=Q(.42681-.41855*e),Y=Q(.14943-5.37511*e);for(C=.84*Pe+.31*Ye+14.27*st+7.26*ot+.28*lt+.24*q,I=2.94*Pe+.31*Ye+14.27*st+9.34*ot+1.12*lt+.83*q,S=-6.4*Pe-1.89*q,v=.21*Pe+.31*Ye+14.27*st-88.7*ot-15.3*lt+.24*q-1.86*Y,D=C-S,p=-3332e-9*Q(.59734-5.37261*e)-539e-9*Q(.35498-5.37899*e)-64e-9*Q(.39943-5.37511*e),A=Vn*cs(.60643382+1336.85522467*e-313e-8*h)+C/zi,M=Vn*cs(.37489701+1325.55240982*e+2565e-8*h)+I/zi,w=Vn*cs(.99312619+99.99735956*e-44e-8*h)+S/zi,T=Vn*cs(.25909118+1342.2278298*e-892e-8*h)+v/zi,b=Vn*cs(.82736186+1236.85308708*e-397e-8*h)+D/zi,u=1;u<=4;++u){switch(u){case 1:l=M,o=4,c=1.000002208;break;case 2:l=w,o=3,c=.997504612-.002495388*e;break;case 3:l=T,o=4,c=1.000002708+139.978*p;break;case 4:l=b,o=6,c=1;break;default:throw`Internal error: I = ${u}`}for(ne(0,u,1),ne(1,u,Math.cos(l)*c),j(0,u,0),j(1,u,Math.sin(l)*c),d=2;d<=o;++d)ie(X(d-1,u),K(d-1,u),X(1,u),K(1,u),(Ie,_e)=>(ne(d,u,Ie),j(d,u,_e)));for(d=1;d<=o;++d)ne(-d,u,X(d,u)),j(-d,u,-K(d,u))}function ge(Ie,_e,Ge,E){for(var Ee={x:1,y:0},We=[0,Ie,_e,Ge,E],et=1;et<=4;++et)We[et]!==0&&ie(Ee.x,Ee.y,X(We[et],et),K(We[et],et),(Se,ct)=>(Ee.x=Se,Ee.y=ct));return Ee}function F(Ie,_e,Ge,E,Ee,We,et,Se){var ct=ge(Ee,We,et,Se);g+=Ie*ct.y,U+=_e*ct.y,m+=Ge*ct.x,f+=E*ct.x}F(13.902,14.06,-.001,.2607,0,0,0,4),F(.403,-4.01,.394,.0023,0,0,0,3),F(2369.912,2373.36,.601,28.2333,0,0,0,2),F(-125.154,-112.79,-.725,-.9781,0,0,0,1),F(1.979,6.98,-.445,.0433,1,0,0,4),F(191.953,192.72,.029,3.0861,1,0,0,2),F(-8.466,-13.51,.455,-.1093,1,0,0,1),F(22639.5,22609.07,.079,186.5398,1,0,0,0),F(18.609,3.59,-.094,.0118,1,0,0,-1),F(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),F(3.215,5.44,.192,-.0386,1,0,0,-3),F(-38.428,-38.64,.001,.6008,1,0,0,-4),F(-.393,-1.43,-.092,.0086,1,0,0,-6),F(-.289,-1.59,.123,-.0053,0,1,0,4),F(-24.42,-25.1,.04,-.3,0,1,0,2),F(18.023,17.93,.007,.1494,0,1,0,1),F(-668.146,-126.98,-1.302,-.3997,0,1,0,0),F(.56,.32,-.001,-.0037,0,1,0,-1),F(-165.145,-165.06,.054,1.9178,0,1,0,-2),F(-1.877,-6.46,-.416,.0339,0,1,0,-4),F(.213,1.02,-.074,.0054,2,0,0,4),F(14.387,14.78,-.017,.2833,2,0,0,2),F(-.586,-1.2,.054,-.01,2,0,0,1),F(769.016,767.96,.107,10.1657,2,0,0,0),F(1.75,2.01,-.018,.0155,2,0,0,-1),F(-211.656,-152.53,5.679,-.3039,2,0,0,-2),F(1.225,.91,-.03,-.0088,2,0,0,-3),F(-30.773,-34.07,-.308,.3722,2,0,0,-4),F(-.57,-1.4,-.074,.0109,2,0,0,-6),F(-2.921,-11.75,.787,-.0484,1,1,0,2),F(1.267,1.52,-.022,.0164,1,1,0,1),F(-109.673,-115.18,.461,-.949,1,1,0,0),F(-205.962,-182.36,2.056,1.4437,1,1,0,-2),F(.233,.36,.012,-.0025,1,1,0,-3),F(-4.391,-9.66,-.471,.0673,1,1,0,-4),F(.283,1.53,-.111,.006,1,-1,0,4),F(14.577,31.7,-1.54,.2302,1,-1,0,2),F(147.687,138.76,.679,1.1528,1,-1,0,0),F(-1.089,.55,.021,0,1,-1,0,-1),F(28.475,23.59,-.443,-.2257,1,-1,0,-2),F(-.276,-.38,-.006,-.0036,1,-1,0,-3),F(.636,2.27,.146,-.0102,1,-1,0,-4),F(-.189,-1.68,.131,-.0028,0,2,0,2),F(-7.486,-.66,-.037,-.0086,0,2,0,0),F(-8.096,-16.35,-.74,.0918,0,2,0,-2),F(-5.741,-.04,0,-9e-4,0,0,2,2),F(.255,0,0,0,0,0,2,1),F(-411.608,-.2,0,-.0124,0,0,2,0),F(.584,.84,0,.0071,0,0,2,-1),F(-55.173,-52.14,0,-.1052,0,0,2,-2),F(.254,.25,0,-.0017,0,0,2,-3),F(.025,-1.67,0,.0031,0,0,2,-4),F(1.06,2.96,-.166,.0243,3,0,0,2),F(36.124,50.64,-1.3,.6215,3,0,0,0),F(-13.193,-16.4,.258,-.1187,3,0,0,-2),F(-1.187,-.74,.042,.0074,3,0,0,-4),F(-.293,-.31,-.002,.0046,3,0,0,-6),F(-.29,-1.45,.116,-.0051,2,1,0,2),F(-7.649,-10.56,.259,-.1038,2,1,0,0),F(-8.627,-7.59,.078,-.0192,2,1,0,-2),F(-2.74,-2.54,.022,.0324,2,1,0,-4),F(1.181,3.32,-.212,.0213,2,-1,0,2),F(9.703,11.67,-.151,.1268,2,-1,0,0),F(-.352,-.37,.001,-.0028,2,-1,0,-1),F(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),F(.36,.2,-.012,-.0043,2,-1,0,-4),F(-1.167,-1.25,.008,-.0106,1,2,0,0),F(-7.412,-6.12,.117,.0484,1,2,0,-2),F(-.311,-.65,-.032,.0044,1,2,0,-4),F(.757,1.82,-.105,.0112,1,-2,0,2),F(2.58,2.32,.027,.0196,1,-2,0,0),F(2.533,2.4,-.014,-.0212,1,-2,0,-2),F(-.344,-.57,-.025,.0036,0,3,0,-2),F(-.992,-.02,0,0,1,0,2,2),F(-45.099,-.02,0,-.001,1,0,2,0),F(-.179,-9.52,0,-.0833,1,0,2,-2),F(-.301,-.33,0,.0014,1,0,2,-4),F(-6.382,-3.37,0,-.0481,1,0,-2,2),F(39.528,85.13,0,-.7136,1,0,-2,0),F(9.366,.71,0,-.0112,1,0,-2,-2),F(.202,.02,0,0,1,0,-2,-4),F(.415,.1,0,.0013,0,1,2,0),F(-2.152,-2.26,0,-.0066,0,1,2,-2),F(-1.44,-1.3,0,.0014,0,1,-2,2),F(.384,-.04,0,0,0,1,-2,-2),F(1.938,3.6,-.145,.0401,4,0,0,0),F(-.952,-1.58,.052,-.013,4,0,0,-2),F(-.551,-.94,.032,-.0097,3,1,0,0),F(-.482,-.57,.005,-.0045,3,1,0,-2),F(.681,.96,-.026,.0115,3,-1,0,0),F(-.297,-.27,.002,-9e-4,2,2,0,-2),F(.254,.21,-.003,0,2,-2,0,-2),F(-.25,-.22,.004,.0014,1,3,0,-2),F(-3.996,0,0,4e-4,2,0,2,0),F(.557,-.75,0,-.009,2,0,2,-2),F(-.459,-.38,0,-.0053,2,0,-2,2),F(-1.298,.74,0,4e-4,2,0,-2,0),F(.538,1.14,0,-.0141,2,0,-2,-2),F(.263,.02,0,0,1,1,2,0),F(.426,.07,0,-6e-4,1,1,-2,-2),F(-.304,.03,0,3e-4,1,-1,2,0),F(-.372,-.19,0,-.0027,1,-1,-2,2),F(.418,0,0,0,0,0,4,0),F(-.33,-.04,0,0,3,0,2,0);function ve(Ie,_e,Ge,E,Ee){return Ie*ge(_e,Ge,E,Ee).y}x=0,x+=ve(-526.069,0,0,1,-2),x+=ve(-3.352,0,0,1,-4),x+=ve(44.297,1,0,1,-2),x+=ve(-6,1,0,1,-4),x+=ve(20.599,-1,0,1,0),x+=ve(-30.598,-1,0,1,-2),x+=ve(-24.649,-2,0,1,0),x+=ve(-2,-2,0,1,-2),x+=ve(-22.571,0,1,1,-2),x+=ve(10.985,0,-1,1,-2),g+=.82*Q(.7736-62.5512*e)+.31*Q(.0466-125.1025*e)+.35*Q(.5785-25.1042*e)+.66*Q(.4591+1335.8075*e)+.64*Q(.313-91.568*e)+1.14*Q(.148+1331.2898*e)+.21*Q(.5918+1056.5859*e)+.44*Q(.5784+1322.8595*e)+.24*Q(.2275-5.7374*e)+.28*Q(.2965+2.6929*e)+.33*Q(.3132+6.3368*e),a=T+U/zi;let Ze=(1.000002708+139.978*p)*(18518.511+1.189+m)*Math.sin(a)-6.24*Math.sin(3*a)+x;return{geo_eclip_lon:Vn*cs((A+g/zi)/Vn),geo_eclip_lat:Math.PI/(180*3600)*Ze,distance_au:zi*ax/(.999953253*f)}}function uf(i,e){return[i.rot[0][0]*e[0]+i.rot[1][0]*e[1]+i.rot[2][0]*e[2],i.rot[0][1]*e[0]+i.rot[1][1]*e[1]+i.rot[2][1]*e[2],i.rot[0][2]*e[0]+i.rot[1][2]*e[1]+i.rot[2][2]*e[2]]}function df(i,e,t){let n=Mx(e,t);return uf(n,i)}function Mx(i,e){let t=i.tt/36525,n=84381.406,r=((((-951e-10*t+132851e-9)*t-.00114045)*t-1.0790069)*t+5038.481507)*t,s=((((3337e-10*t-467e-9)*t-.00772503)*t+.0512623)*t-.025754)*t+n,a=((((-56e-9*t+170663e-9)*t-.00121197)*t-2.3814292)*t+10.556403)*t;n*=us,r*=us,s*=us,a*=us;let o=Math.sin(n),l=Math.cos(n),c=Math.sin(-r),u=Math.cos(-r),d=Math.sin(-s),h=Math.cos(-s),p=Math.sin(a),g=Math.cos(a),x=g*u-c*p*h,m=g*c*l+p*h*u*l-o*p*d,f=g*c*o+p*h*u*o+l*p*d,A=-p*u-c*g*h,M=-p*c*l+g*h*u*l-o*g*d,w=-p*c*o+g*h*u*o+l*g*d,T=c*d,b=-d*u*l-o*h,C=-d*u*o+h*l;if(e===gi.Into2000)return new xr([[x,m,f],[A,M,w],[T,b,C]]);if(e===gi.From2000)return new xr([[x,A,T],[m,M,b],[f,w,C]]);throw"Invalid precess direction"}function wx(i,e,t){let n=Ax(e,t);return uf(n,i)}function Ax(i,e){let t=yx(i),n=t.mobl*Fe,r=t.tobl*Fe,s=t.dpsi*us,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s),h=u,p=-d*a,g=-d*o,x=d*l,m=u*a*l+o*c,f=u*o*l-a*c,A=d*c,M=u*a*c-o*l,w=u*o*c+a*l;if(e===gi.From2000)return new xr([[h,x,A],[p,m,M],[g,f,w]]);if(e===gi.Into2000)return new xr([[h,p,g],[x,m,f],[A,M,w]]);throw"Invalid precess direction"}var En=class{constructor(e,t,n,r){this.x=e,this.y=t,this.z=n,this.t=r}Length(){return Math.hypot(this.x,this.y,this.z)}},Cn=class{constructor(e,t,n,r,s,a,o){this.x=e,this.y=t,this.z=n,this.vx=r,this.vy=s,this.vz=a,this.t=o}},Gl=class{constructor(e,t,n){this.lat=hs(e),this.lon=hs(t),this.dist=hs(n)}},Vc=class{constructor(e,t,n,r){this.ra=hs(e),this.dec=hs(t),this.dist=hs(n),this.vec=r}};var xr=class{constructor(e){this.rot=e}};function Hl(i){let e=yi(i),t=bx(e),n=t.distance_au*Math.cos(t.geo_eclip_lat),r=[n*Math.cos(t.geo_eclip_lon),n*Math.sin(t.geo_eclip_lon),t.distance_au*Math.sin(t.geo_eclip_lat)],s=_x(e,r),a=df(s,e,gi.Into2000);return new En(a[0],a[1],a[2],e)}function Jl(i){let e=yi(i),t=1e-5,n=e.AddDays(-t),r=e.AddDays(+t),s=Hl(n),a=Hl(r);return new Cn((s.x+a.x)/2,(s.y+a.y)/2,(s.z+a.z)/2,(a.x-s.x)/(2*t),(a.y-s.y)/(2*t),(a.z-s.z)/(2*t),e)}function Px(i){let e=yi(i),t=Jl(e),n=1+Yc;return new Cn(t.x/n,t.y/n,t.z/n,t.vx/n,t.vy/n,t.vz/n,e)}function fs(i,e,t){let n=1,r=0;for(let s of i){let a=0;for(let[l,c,u]of s)a+=l*Math.cos(c+e*u);let o=n*a;t&&(o%=Vn),r+=o,n*=e}return r}function Oc(i,e){let t=1,n=0,r=0,s=0;for(let a of i){let o=0,l=0;for(let[c,u,d]of a){let h=u+e*d;o+=c*d*Math.sin(h),s>0&&(l+=c*Math.cos(h))}r+=s*n*l-t*o,n=t,t*=e,++s}return r}var ga=365250,Gc=0,Hc=1,Wc=2;function jc(i){return new xi(i[0]+44036e-11*i[1]-190919e-12*i[2],-479966e-12*i[0]+.917482137087*i[1]-.397776982902*i[2],.397776982902*i[1]+.917482137087*i[2])}function hf(i,e,t){let n=t*Math.cos(e),r=Math.cos(i),s=Math.sin(i);return[n*r,n*s,t*Math.sin(e)]}function Vl(i,e){let t=e.tt/ga,n=fs(i[Gc],t,!0),r=fs(i[Hc],t,!1),s=fs(i[Wc],t,!1),a=hf(n,r,s);return jc(a).ToAstroVector(e)}function Kc(i,e){let t=e/ga,n=fs(i[Gc],t,!0),r=fs(i[Hc],t,!1),s=fs(i[Wc],t,!1),a=Oc(i[Gc],t),o=Oc(i[Hc],t),l=Oc(i[Wc],t),c=Math.cos(n),u=Math.sin(n),d=Math.cos(r),h=Math.sin(r),p=+(l*d*c)-s*h*c*o-s*d*u*a,g=+(l*d*u)-s*h*u*o+s*d*c*a,x=+(l*h)+s*d*o,m=hf(n,r,s),f=[p/ga,g/ga,x/ga],A=jc(m),M=jc(f);return new ps(e,A,M)}function Nl(i,e,t,n){let r=n/(n+Zc),s=Vl(Fi[t],e);i.x+=r*s.x,i.y+=r*s.y,i.z+=r*s.z}function Tx(i){let e=new En(0,0,0,i);return Nl(e,i,we.Jupiter,Nc),Nl(e,i,we.Saturn,zc),Nl(e,i,we.Uranus,Fc),Nl(e,i,we.Neptune,Bc),e}var Xc=51,Ex=29200,ds=146,mi=201,gr=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],xi=class i{constructor(e,t,n){this.x=e,this.y=t,this.z=n}clone(){return new i(this.x,this.y,this.z)}ToAstroVector(e){return new En(this.x,this.y,this.z,e)}static zero(){return new i(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(e){return new i(this.x+e.x,this.y+e.y,this.z+e.z)}sub(e){return new i(this.x-e.x,this.y-e.y,this.z-e.z)}incr(e){this.x+=e.x,this.y+=e.y,this.z+=e.z}decr(e){this.x-=e.x,this.y-=e.y,this.z-=e.z}mul(e){return new i(e*this.x,e*this.y,e*this.z)}div(e){return new i(this.x/e,this.y/e,this.z/e)}mean(e){return new i((this.x+e.x)/2,(this.y+e.y)/2,(this.z+e.z)/2)}neg(){return new i(-this.x,-this.y,-this.z)}},ps=class i{constructor(e,t,n){this.tt=e,this.r=t,this.v=n}clone(){return new i(this.tt,this.r,this.v)}sub(e){return new i(this.tt,this.r.sub(e.r),this.v.sub(e.v))}};function Cx(i){let[e,[t,n,r],[s,a,o]]=i;return new ps(e,new xi(t,n,r),new xi(s,a,o))}function zl(i,e,t,n){let r=n/(n+Zc),s=Kc(Fi[t],e);return i.r.incr(s.r.mul(r)),i.v.incr(s.v.mul(r)),s}function ma(i,e,t){let n=t.sub(i),r=n.quadrature();return n.mul(e/(r*Math.sqrt(r)))}var ms=class{constructor(e){let t=new ps(e,new xi(0,0,0),new xi(0,0,0));this.Jupiter=zl(t,e,we.Jupiter,Nc),this.Saturn=zl(t,e,we.Saturn,zc),this.Uranus=zl(t,e,we.Uranus,Fc),this.Neptune=zl(t,e,we.Neptune,Bc),this.Jupiter.r.decr(t.r),this.Jupiter.v.decr(t.v),this.Saturn.r.decr(t.r),this.Saturn.v.decr(t.v),this.Uranus.r.decr(t.r),this.Uranus.v.decr(t.v),this.Neptune.r.decr(t.r),this.Neptune.v.decr(t.v),this.Sun=new ps(e,t.r.mul(-1),t.v.mul(-1))}Acceleration(e){let t=ma(e,Zc,this.Sun.r);return t.incr(ma(e,Nc,this.Jupiter.r)),t.incr(ma(e,zc,this.Saturn.r)),t.incr(ma(e,Fc,this.Uranus.r)),t.incr(ma(e,Bc,this.Neptune.r)),t}},Wl=class i{constructor(e,t,n,r){this.tt=e,this.r=t,this.v=n,this.a=r}clone(){return new i(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},jl=class{constructor(e,t){this.bary=e,this.grav=t}};function Kl(i,e,t,n){return new xi(e.x+i*(t.x+i*n.x/2),e.y+i*(t.y+i*n.y/2),e.z+i*(t.z+i*n.z/2))}function ef(i,e,t){return new xi(e.x+i*t.x,e.y+i*t.y,e.z+i*t.z)}function qc(i,e){let t=i-e.tt,n=new ms(i),r=Kl(t,e.r,e.v,e.a),s=n.Acceleration(r).mean(e.a),a=Kl(t,e.r,e.v,s),o=e.v.add(s.mul(t)),l=n.Acceleration(a),c=new Wl(i,a,o,l);return new jl(n,c)}var Rx=[];function ff(i,e){let t=Math.floor(i);return t<0?0:t>=e?e-1:t}function Jc(i){let e=Cx(i),t=new ms(e.tt),n=e.r.add(t.Sun.r),r=e.v.add(t.Sun.v),s=t.Acceleration(n),a=new Wl(e.tt,n,r,s);return new jl(t,a)}function Dx(i,e){let t=gr[0][0];if(e<t||e>gr[Xc-1][0])return null;let n=ff((e-t)/Ex,Xc-1);if(!i[n]){let s=i[n]=[];s[0]=Jc(gr[n]).grav,s[mi-1]=Jc(gr[n+1]).grav;let a,o=s[0].tt;for(a=1;a<mi-1;++a)s[a]=qc(o+=ds,s[a-1]).grav;o=s[mi-1].tt;var r=[];for(r[mi-1]=s[mi-1],a=mi-2;a>0;--a)r[a]=qc(o-=ds,r[a+1]).grav;for(a=mi-2;a>0;--a){let l=a/(mi-1);s[a].r=s[a].r.mul(1-l).add(r[a].r.mul(l)),s[a].v=s[a].v.mul(1-l).add(r[a].v.mul(l)),s[a].a=s[a].a.mul(1-l).add(r[a].a.mul(l))}}return i[n]}function tf(i,e,t){let n=Jc(i),r=Math.ceil((e-n.grav.tt)/t);for(let s=0;s<r;++s)n=qc(s+1===r?e:n.grav.tt+t,n.grav);return n}function pf(i,e){let t,n,r,s=Dx(Rx,i.tt);if(s){let a=ff((i.tt-s[0].tt)/ds,mi-1),o=s[a],l=s[a+1],c=o.a.mean(l.a),u=Kl(i.tt-o.tt,o.r,o.v,c),d=ef(i.tt-o.tt,o.v,c),h=Kl(i.tt-l.tt,l.r,l.v,c),p=ef(i.tt-l.tt,l.v,c),g=(i.tt-o.tt)/ds;t=u.mul(1-g).add(h.mul(g)),n=d.mul(1-g).add(p.mul(g))}else{let a;i.tt<gr[0][0]?a=tf(gr[0],i.tt,-ds):a=tf(gr[Xc-1],i.tt,+ds),t=a.grav.r,n=a.grav.v,r=a.bary}return e&&(r||(r=new ms(i.tt)),t=t.sub(r.Sun.r),n=n.sub(r.Sun.v)),new Cn(t.x,t.y,t.z,n.x,n.y,n.z,i)}var kx=new xr([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]),Fl=[{mu:282489428433814e-21,al:[1.446213296021224,3.5515522861824],a:[[.0028210960212903,0,0]],l:[[-.0001925258348666,4.9369589722645,.01358483658305],[-970803596076e-16,4.3188796477322,.01303413843243],[-8988174165e-14,1.9080016428617,.00305064867158],[-553101050262e-16,1.4936156681569,.01293892891155]],z:[[.0041510849668155,4.089939635545,-.01290686414666],[.0006260521444113,1.446188898627,3.5515522949802],[352747346169e-16,2.1256287034578,.00012727416567]],zeta:[[.0003142172466014,2.7964219722923,-.002315096098],[904169207946e-16,1.0477061879627,-.00056920638196]]},{mu:282483274392893e-21,al:[-.3735263437471362,1.76932271112347],a:[[.0044871037804314,0,0],[4324367498e-16,1.819645606291,1.7822295777568]],l:[[.0008576433172936,4.3188693178264,.01303413830805],[.0004549582875086,1.4936531751079,.01293892881962],[.0003248939825174,1.8196494533458,1.7822295777568],[-.0003074250079334,4.9377037005911,.01358483286724],[.0001982386144784,1.907986905476,.00305101212869],[.0001834063551804,2.1402853388529,.00145009789338],[-.0001434383188452,5.622214036663,.89111478887838],[-771939140944e-16,4.300272437235,2.6733443704266]],z:[[-.0093589104136341,4.0899396509039,-.01290686414666],[.0002988994545555,5.9097265185595,1.7693227079462],[.000213903639035,2.1256289300016,.00012727418407],[.0001980963564781,2.743516829265,.00067797343009],[.0001210388158965,5.5839943711203,320566149e-13],[837042048393e-16,1.6094538368039,-.90402165808846],[823525166369e-16,1.4461887708689,3.5515522949802]],zeta:[[.0040404917832303,1.0477063169425,-.0005692064054],[.0002200421034564,3.3368857864364,-.00012491307307],[.0001662544744719,2.4134862374711,0],[590282470983e-16,5.9719930968366,-3056160225e-14]]},{mu:282498184184723e-21,al:[.2874089391143348,.878207923589328],a:[[.0071566594572575,0,0],[1393029911e-15,1.1586745884981,2.6733443704266]],l:[[.0002310797886226,2.1402987195942,.00145009784384],[-.0001828635964118,4.3188672736968,.01303413828263],[.0001512378778204,4.9373102372298,.01358483481252],[-.0001163720969778,4.300265986149,2.6733443704266],[-955478069846e-16,1.4936612842567,.01293892879857],[815246854464e-16,5.6222137132535,.89111478887838],[-801219679602e-16,1.2995922951532,1.0034433456729],[-607017260182e-16,.64978769669238,.50172167043264]],z:[[.0014289811307319,2.1256295942739,.00012727413029],[.000771093122676,5.5836330003496,320643411e-13],[.0005925911780766,4.0899396636448,-.01290686414666],[.0002045597496146,5.2713683670372,-.12523544076106],[.0001785118648258,.28743156721063,.8782079244252],[.0001131999784893,1.4462127277818,3.5515522949802],[-65877816921e-15,2.2702423990985,-1.7951364394537],[497058888328e-16,5.9096792204858,1.7693227129285]],zeta:[[.0015932721570848,3.3368862796665,-.00012491307058],[.0008533093128905,2.4133881688166,0],[.0003513347911037,5.9720789850127,-3056101771e-14],[-.0001441929255483,1.0477061764435,-.00056920632124]]},{mu:282492144889909e-21,al:[-.3620341291375704,.376486233433828],a:[[.0125879701715314,0,0],[3595204947e-15,.64965776007116,.50172168165034],[27580210652e-16,1.808423578151,3.1750660413359]],l:[[.0005586040123824,2.1404207189815,.00145009793231],[-.0003805813868176,2.7358844897853,2972965062e-14],[.0002205152863262,.649796525964,.5017216724358],[.0001877895151158,1.8084787604005,3.1750660413359],[766916975242e-16,6.2720114319755,1.3928364636651],[747056855106e-16,1.2995916202344,1.0034433456729]],z:[[.0073755808467977,5.5836071576084,3206509914e-14],[.0002065924169942,5.9209831565786,.37648624194703],[.0001589869764021,.28744006242623,.8782079244252],[-.0001561131605348,2.1257397865089,.00012727441285],[.0001486043380971,1.4462134301023,3.5515522949802],[635073108731e-16,5.9096803285954,1.7693227129285],[599351698525e-16,4.1125517584798,-2.7985797954589],[540660842731e-16,5.5390350845569,.00286834082283],[-489596900866e-16,4.6218149483338,-.62695712529519]],zeta:[[.0038422977898495,2.4133922085557,0],[.0022453891791894,5.9721736773277,-3056125525e-14],[-.0002604479450559,3.3368746306409,-.00012491309972],[33211214323e-15,5.5604137742337,.00290037688507]]}],$c=class{constructor(e,t,n,r){this.io=e,this.europa=t,this.ganymede=n,this.callisto=r}};function Ix(i,e,t){let n=t[0],r=t[1],s=t[2],a=t[3],o=t[4],l=t[5],c=Math.sqrt(e/(n*n*n)),u,d,h,p=r+s*Math.sin(r)-a*Math.cos(r);do u=Math.cos(p),d=Math.sin(p),h=(r-p+s*d-a*u)/(1-s*u-a*d),p+=h;while(Math.abs(h)>=1e-12);u=Math.cos(p),d=Math.sin(p);let g=a*u-s*d,x=-s*u-a*d,m=1/(1+x),A=1/(1+Math.sqrt(1-s*s-a*a)),M=n*(u-s-A*a*g),w=n*(d-a+A*s*g),T=c*m*n*(-d-A*a*x),b=c*m*n*(+u+A*s*x),C=2*Math.sqrt(1-o*o-l*l),I=1-2*l*l,S=1-2*o*o,v=2*l*o;return new Cn(M*I+w*v,M*v+w*S,(o*w-M*l)*C,T*I+b*v,T*v+b*S,(o*b-T*l)*C,i)}function Bl(i,e){let t=i.tt+18262.5,n=[0,e.al[0]+t*e.al[1],0,0,0,0];for(let[s,a,o]of e.a)n[0]+=s*Math.cos(a+t*o);for(let[s,a,o]of e.l)n[1]+=s*Math.sin(a+t*o);n[1]%=Vn,n[1]<0&&(n[1]+=Vn);for(let[s,a,o]of e.z){let l=a+t*o;n[2]+=s*Math.cos(l),n[3]+=s*Math.sin(l)}for(let[s,a,o]of e.zeta){let l=a+t*o;n[4]+=s*Math.cos(l),n[5]+=s*Math.sin(l)}let r=Ix(i,e.mu,n);return zx(kx,r)}function mf(i){let e=new xa(i);return new $c(Bl(e,Fl[0]),Bl(e,Fl[1]),Bl(e,Fl[2]),Bl(e,Fl[3]))}function ya(i,e){var t=yi(e);if(i in Fi)return Vl(Fi[i],t);if(i===we.Pluto){let a=pf(t,!0);return new En(a.x,a.y,a.z,t)}if(i===we.Sun)return new En(0,0,0,t);if(i===we.Moon){var n=Vl(Fi.Earth,t),r=Hl(t);return new En(n.x+r.x,n.y+r.y,n.z+r.z,t)}if(i===we.EMB){let a=Vl(Fi.Earth,t),o=Hl(t),l=1+Yc;return new En(a.x+o.x/l,a.y+o.y/l,a.z+o.z/l,t)}if(i===we.SSB)return Tx(t);let s=lf(i);if(s){let a=new Gl(s.dec,15*s.ra,s.dist);return Ox(a,t)}throw`HelioVector: Unknown body "${i}"`}function Lx(i,e){return new Cn(i.r.x,i.r.y,i.r.z,i.v.x,i.v.y,i.v.z,e)}function gf(i,e){let t=yi(e);switch(i){case we.Sun:return new Cn(0,0,0,0,0,0,t);case we.SSB:let n=new ms(t.tt);return new Cn(-n.Sun.r.x,-n.Sun.r.y,-n.Sun.r.z,-n.Sun.v.x,-n.Sun.v.y,-n.Sun.v.z,t);case we.Mercury:case we.Venus:case we.Earth:case we.Mars:case we.Jupiter:case we.Saturn:case we.Uranus:case we.Neptune:let r=Kc(Fi[i],t.tt);return Lx(r,t);case we.Pluto:return pf(t,!0);case we.Moon:case we.EMB:let s=Kc(Fi.Earth,t.tt),a=i==we.Moon?Jl(t):Px(t);return new Cn(a.x+s.r.x,a.y+s.r.y,a.z+s.r.z,a.vx+s.v.x,a.vy+s.v.y,a.vz+s.v.z,t);default:if(lf(i)){let o=ya(i,t);return new Cn(o.x,o.y,o.z,0,0,0,t)}throw`HelioState: Unsupported body "${i}"`}}var nf;(function(i){i[i.Pericenter=0]="Pericenter",i[i.Apocenter=1]="Apocenter"})(nf||(nf={}));function Ox(i,e){e=yi(e);let t=i.lat*Fe,n=i.lon*Fe,r=i.dist*Math.cos(t);return new En(r*Math.cos(n),r*Math.sin(n),i.dist*Math.sin(t),e)}function Ux(i){let e=Nx(i);return new Vc(e.lon/15,e.lat,e.dist,i)}function Nx(i){let e=i.x*i.x+i.y*i.y,t=Math.sqrt(e+i.z*i.z),n,r;if(e===0){if(i.z===0)throw"Zero-length vector not allowed.";r=0,n=i.z<0?-90:90}else r=Yh*Math.atan2(i.y,i.x),r<0&&(r+=360),n=Yh*Math.atan2(i.z,Math.sqrt(e));return new Gl(n,r,t)}function zx(i,e){return new Cn(i.rot[0][0]*e.x+i.rot[1][0]*e.y+i.rot[2][0]*e.z,i.rot[0][1]*e.x+i.rot[1][1]*e.y+i.rot[2][1]*e.z,i.rot[0][2]*e.x+i.rot[1][2]*e.y+i.rot[2][2]*e.z,i.rot[0][0]*e.vx+i.rot[1][0]*e.vy+i.rot[2][0]*e.vz,i.rot[0][1]*e.vx+i.rot[1][1]*e.vy+i.rot[2][1]*e.vz,i.rot[0][2]*e.vx+i.rot[1][2]*e.vy+i.rot[2][2]*e.vz,e.t)}var rf;(function(i){i.Penumbral="penumbral",i.Partial="partial",i.Annular="annular",i.Total="total"})(rf||(rf={}));var sf;(function(i){i[i.Invalid=0]="Invalid",i[i.Ascending=1]="Ascending",i[i.Descending=-1]="Descending"})(sf||(sf={}));var Xl=class{constructor(e,t,n,r){this.ra=e,this.dec=t,this.spin=n,this.north=r}};function Fx(i){let e=wx([0,0,1],i,gi.Into2000),t=df(e,i,gi.Into2000),n=new En(t[0],t[1],t[2],i),r=Ux(n),s=190.41375788700253+360.9856122880876*i.ut;return new Xl(r.ra,r.dec,s,n)}function xf(i,e){let t=yi(e),n=t.tt,r=n/36525,s,a,o;switch(i){case we.Sun:s=286.13,a=63.87,o=84.176+14.1844*n;break;case we.Mercury:s=281.0103-.0328*r,a=61.4155-.0049*r,o=329.5988+6.1385108*n+.01067257*Math.sin(Fe*(174.7910857+4.092335*n))-.00112309*Math.sin(Fe*(349.5821714+8.18467*n))-1104e-7*Math.sin(Fe*(164.3732571+12.277005*n))-2539e-8*Math.sin(Fe*(339.1643429+16.36934*n))-571e-8*Math.sin(Fe*(153.9554286+20.461675*n));break;case we.Venus:s=272.76,a=67.16,o=160.2-1.4813688*n;break;case we.Earth:return Fx(t);case we.Moon:let h=Fe*(125.045-.0529921*n),p=Fe*(250.089-.1059842*n),g=Fe*(260.008+13.0120009*n),x=Fe*(176.625+13.3407154*n),m=Fe*(357.529+.9856003*n),f=Fe*(311.589+26.4057084*n),A=Fe*(134.963+13.064993*n),M=Fe*(276.617+.3287146*n),w=Fe*(34.226+1.7484877*n),T=Fe*(15.134-.1589763*n),b=Fe*(119.743+.0036096*n),C=Fe*(239.961+.1643573*n),I=Fe*(25.053+12.9590088*n);s=269.9949+.0031*r-3.8787*Math.sin(h)-.1204*Math.sin(p)+.07*Math.sin(g)-.0172*Math.sin(x)+.0072*Math.sin(f)-.0052*Math.sin(T)+.0043*Math.sin(I),a=66.5392+.013*r+1.5419*Math.cos(h)+.0239*Math.cos(p)-.0278*Math.cos(g)+.0068*Math.cos(x)-.0029*Math.cos(f)+9e-4*Math.cos(A)+8e-4*Math.cos(T)-9e-4*Math.cos(I),o=38.3213+(13.17635815-14e-13*n)*n+3.561*Math.sin(h)+.1208*Math.sin(p)-.0642*Math.sin(g)+.0158*Math.sin(x)+.0252*Math.sin(m)-.0066*Math.sin(f)-.0047*Math.sin(A)-.0046*Math.sin(M)+.0028*Math.sin(w)+.0052*Math.sin(T)+.004*Math.sin(b)+.0019*Math.sin(C)-.0044*Math.sin(I);break;case we.Mars:s=317.269202-.10927547*r+68e-6*Math.sin(Fe*(198.991226+19139.4819985*r))+238e-6*Math.sin(Fe*(226.292679+38280.8511281*r))+52e-6*Math.sin(Fe*(249.663391+57420.7251593*r))+9e-6*Math.sin(Fe*(266.18351+76560.636795*r))+.419057*Math.sin(Fe*(79.398797+.5042615*r)),a=54.432516-.05827105*r+51e-6*Math.cos(Fe*(122.433576+19139.9407476*r))+141e-6*Math.cos(Fe*(43.058401+38280.8753272*r))+31e-6*Math.cos(Fe*(57.663379+57420.7517205*r))+5e-6*Math.cos(Fe*(79.476401+76560.6495004*r))+1.591274*Math.cos(Fe*(166.325722+.5042615*r)),o=176.049863+350.891982443297*n+145e-6*Math.sin(Fe*(129.071773+19140.0328244*r))+157e-6*Math.sin(Fe*(36.352167+38281.0473591*r))+4e-5*Math.sin(Fe*(56.668646+57420.929536*r))+1e-6*Math.sin(Fe*(67.364003+76560.2552215*r))+1e-6*Math.sin(Fe*(104.79268+95700.4387578*r))+.584542*Math.sin(Fe*(95.391654+.5042615*r));break;case we.Jupiter:let S=Fe*(99.360714+4850.4046*r),v=Fe*(175.895369+1191.9605*r),D=Fe*(300.323162+262.5475*r),U=Fe*(114.012305+6070.2476*r),B=Fe*(49.511251+64.3*r);s=268.056595-.006499*r+117e-6*Math.sin(S)+938e-6*Math.sin(v)+.001432*Math.sin(D)+3e-5*Math.sin(U)+.00215*Math.sin(B),a=64.495303+.002413*r+5e-5*Math.cos(S)+404e-6*Math.cos(v)+617e-6*Math.cos(D)-13e-6*Math.cos(U)+926e-6*Math.cos(B),o=284.95+870.536*n;break;case we.Saturn:s=40.589-.036*r,a=83.537-.004*r,o=38.9+810.7939024*n;break;case we.Uranus:s=257.311,a=-15.175,o=203.81-501.1600928*n;break;case we.Neptune:let H=Fe*(357.85+52.316*r);s=299.36+.7*Math.sin(H),a=43.46-.51*Math.cos(H),o=249.978+541.1397757*n-.48*Math.sin(H);break;case we.Pluto:s=132.993,a=-6.163,o=302.695+56.3625225*n;break;default:throw`Invalid body: ${i}`}let l=a*Fe,c=s*Fe,u=Math.cos(l),d=new En(u*Math.cos(c),u*Math.sin(c),Math.sin(l),t);return new Xl(s/15,a,o,d)}var qt=1495978707e-1,Sn=Math.PI/180,vf=23.4392911*Sn,$l=Math.cos(vf),Yl=Math.sin(vf),_a=132712440018,Bi=Date.UTC(1900,0,1,0,0,0),yr=Date.UTC(2100,11,31,23,59,59),Zl={sun:we.Sun,mercury:we.Mercury,venus:we.Venus,earth:we.Earth,moon:we.Moon,mars:we.Mars,jupiter:we.Jupiter,saturn:we.Saturn,uranus:we.Uranus,neptune:we.Neptune},N={add:(i,e)=>[i[0]+e[0],i[1]+e[1],i[2]+e[2]],sub:(i,e)=>[i[0]-e[0],i[1]-e[1],i[2]-e[2]],scale:(i,e)=>[i[0]*e,i[1]*e,i[2]*e],dot:(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],cross:(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],len:i=>Math.hypot(i[0],i[1],i[2]),norm:i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},lerp:(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t]};function un(i,e){let t=new Array(9);for(let n=0;n<3;n++)for(let r=0;r<3;r++)t[n*3+r]=i[n*3]*e[r]+i[n*3+1]*e[3+r]+i[n*3+2]*e[6+r];return t}var gs=(i,e)=>[i[0]*e[0]+i[1]*e[1]+i[2]*e[2],i[3]*e[0]+i[4]*e[1]+i[5]*e[2],i[6]*e[0]+i[7]*e[1]+i[8]*e[2]],va=i=>{let e=Math.cos(i),t=Math.sin(i);return[e,-t,0,t,e,0,0,0,1]},Qc=i=>{let e=Math.cos(i),t=Math.sin(i);return[1,0,0,0,e,-t,0,t,e]},Sa=[1,0,0,0,$l,Yl,0,-Yl,$l];function bn(i){return[i.x??i[0],$l*(i.y??i[1])+Yl*(i.z??i[2]),-Yl*(i.y??i[1])+$l*(i.z??i[2])]}function Ql(i,e){return un(Sa,un(va((i+90)*Sn),Qc((90-e)*Sn)))}function vr(i){return yi(new Date(i))}function eu(i,e){if(i==="sun")return[0,0,0];let t=ya(Zl[i],e);return N.scale(bn(t),qt)}function tu(i,e){let t=gf(Zl[i],e);return{r:N.scale(bn([t.x,t.y,t.z]),qt),v:N.scale(bn([t.vx,t.vy,t.vz]),qt/86400)}}function nu(i){let e=Jl(i);return{r:N.scale(bn([e.x,e.y,e.z]),qt),v:N.scale(bn([e.vx,e.vy,e.vz]),qt/86400)}}var Bx=["io","europa","ganymede","callisto"];function iu(i){let e=mf(i),t={};for(let n of Bx){let r=e[n];t[n]={r:N.scale(bn([r.x,r.y,r.z]),qt),v:N.scale(bn([r.vx,r.vy,r.vz]),qt/86400)}}return t}function ru(i,e){let t=xf(Zl[i],e),n=un(Sa,un(va((t.ra*15+90)*Sn),un(Qc((90-t.dec)*Sn),va(t.spin*Sn))));return{m:n,pole:[n[2],n[5],n[8]]}}var Vx={mars:[317.68143,52.8865],jupiter:[268.056595,64.495303],saturn:[40.589,83.537],uranus:[77.311,15.175],neptune:[299.36,43.46],earth:[0,90]};function su(i){let e=Vx[i];return Ql(e[0],e[1])}function _f(i,e){i=(i%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;let t=e<.8?i:Math.PI*Math.sign(i||1);for(let n=0;n<30;n++){let r=t-e*Math.sin(t)-i,s=1-e*Math.cos(t),a=r/s;if(t-=a,Math.abs(a)<1e-12)break}return t}function e0(i,e,t){let n=e-i.epochDays,r=n/365.25,s=Math.cos(i.i*Sn),a=s>=0?-1:1,o=5*s*s-1>=0?1:-1,l=(i.node+(i.Pn?a*360*r/i.Pn:0))*Sn,c=(i.w+(i.Pw?o*360*r/i.Pw:0))*Sn,u=(i.M+360*n/i.P)*Sn,d=i.e,h=i.a,p=_f(u,d),g=[h*(Math.cos(p)-d),h*Math.sqrt(1-d*d)*Math.sin(p),0],x=un(t,un(va(l),un(Qc(i.i*Sn),va(c))));return{r:gs(x,g),R:x}}function au(i,e,t,n=360){let{R:r}=e0(i,e,t),s=i.e,a=i.a,o=a*Math.sqrt(1-s*s),l=new Float64Array(n*3);for(let c=0;c<n;c++){let u=c/n*2*Math.PI,d=gs(r,[a*(Math.cos(u)-s),o*Math.sin(u),0]);l[c*3]=d[0],l[c*3+1]=d[1],l[c*3+2]=d[2]}return{pts:l,peri:gs(r,[a*(1-s),0,0]),apo:gs(r,[-a*(1+s),0,0]),normal:gs(r,[0,0,1])}}function ba(i,e,t,n=512){let r=N.cross(i,e),s=N.norm(r),a=N.len(i),o=N.dot(e,e),l=N.sub(N.scale(N.cross(e,r),1/t),N.scale(i,1/a)),c=N.len(l),u=1/(2/a-o/t),d=c>1e-9?N.scale(l,1/c):N.norm(i);c<1e-9&&(c=0);let h=N.cross(s,d),p=u*Math.sqrt(1-c*c),g=new Float64Array(n*3);for(let m=0;m<n;m++){let f=m/n*2*Math.PI,A=Math.cos(f)-c,M=Math.sin(f);g[m*3]=u*A*d[0]+p*M*h[0],g[m*3+1]=u*A*d[1]+p*M*h[1],g[m*3+2]=u*A*d[2]+p*M*h[2]}let x=2*Math.PI*Math.sqrt(u*u*u/t)/86400;return{pts:g,a:u,e:c,normal:s,peri:N.scale(d,u*(1-c)),apo:N.scale(d,-u*(1+c)),period:x}}function Ma(i,e){return Math.acos(Math.max(-1,Math.min(1,N.dot(N.norm(i),N.norm(e)))))/Sn}var Gx=i=>[i[0],i[2],-i[1]],Hx=i=>[i[0],-i[2],i[1]];var wa={sun:{title:"G\xFCne\u015F fotosfer haritas\u0131",credit:"Ruslan Kabatsayev (Stellarium); NASA SDO/HMI g\xF6r\xFCnt\xFCleri",type:"\u0130\u015Flenmi\u015F g\xF6zlem + g\xF6rsel canland\u0131rma",detail:"SDO/HMI s\xFCreklilik g\xF6r\xFCnt\xFClerinden derlenmi\u015F leke haritas\u0131; gran\xFClasyon, kenar kararmas\u0131 ve parlak b\xF6lgeler g\xF6lgelendiricide modellenir.",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",url:"https://github.com/Stellarium/stellarium/tree/master/textures",capture:"SDO/HMI, 2010 sonras\u0131 (tarih belirtilmemi\u015F)"},mercury:{title:"Merk\xFCr k\xFCresel mozai\u011Fi",credit:"Solar System Scope; NASA/JHUAPL/Carnegie Institution (MESSENGER)",type:"Renkleri i\u015Flenmi\u015F g\xF6r\xFCn\xFCr \u0131\u015F\u0131k mozai\u011Fi",detail:"Kabart\u0131 katman\u0131 g\xF6r\xFCnt\xFC parlakl\u0131\u011F\u0131ndan t\xFCretilmi\u015F yakla\u015F\u0131k normal haritas\u0131d\u0131r (ger\xE7ek y\xFCkseklik verisi de\u011Fildir).",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://www.solarsystemscope.com/textures/",capture:"MESSENGER, 2011\u20132015"},venus_clouds:{title:"Ven\xFCs bulut \xF6rt\xFCs\xFC (g\xF6r\xFCn\xFCr \u0131\u015F\u0131k)",credit:"Solar System Scope",type:"G\xF6rsel canland\u0131rma (temsili)",detail:"G\xF6r\xFCn\xFCr \u0131\u015F\u0131kta Ven\xFCs neredeyse \xF6zelliksiz soluk sar\u0131d\u0131r; bu harita bulut yap\u0131s\u0131n\u0131 temsili olarak g\xF6sterir.",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://www.solarsystemscope.com/textures/",capture:"Temsili (\xE7ekim tarihi yok)"},venus_radar:{title:"Ven\xFCs y\xFCzeyi \u2013 Magellan radar haritas\u0131",credit:"Solar System Scope; NASA/JPL (Magellan SAR)",type:"Radar haritas\u0131 (renklendirilmi\u015F)",detail:"Bulutlar\u0131n alt\u0131ndaki y\xFCzey sentetik a\xE7\u0131kl\u0131kl\u0131 radarla haritaland\u0131. Turuncu renkler ger\xE7ek de\u011Fildir; parlakl\u0131k radar yans\u0131t\u0131c\u0131l\u0131\u011F\u0131n\u0131 g\xF6sterir.",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://www.solarsystemscope.com/textures/",capture:"Magellan, 1990\u20131994"},earth:{title:"D\xFCnya g\xFCnd\xFCz, gece, bulut ve kabart\u0131 haritalar\u0131",credit:"Solar System Scope (three.js \xF6rnek paketi); NASA Blue Marble ve Earth at Night verileri",type:"Renkleri i\u015Flenmi\u015F uydu mozai\u011Fi",detail:"G\xFCnd\xFCz: bulutsuz mozaik. Gece: \u015Fehir \u0131\u015F\u0131klar\u0131. Bulut katman\u0131 ayr\u0131 bir k\xFCrede g\xF6sterilir; okyanus parlamas\u0131 p\xFCr\xFCzl\xFCl\xFCk haritas\u0131ndan hesaplan\u0131r.",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets",capture:"MODIS/Blue Marble NG 2004; VIIRS gece \u0131\u015F\u0131klar\u0131"},moon:{title:"Ay albedo haritas\u0131 (LROC WAC)",credit:"Ruslan Kabatsayev (Stellarium); NASA/GSFC/Arizona State University (LRO)",type:"Fotometrik olarak normalize edilmi\u015F g\xF6r\xFCn\xFCr \u0131\u015F\u0131k mozai\u011Fi",detail:"Hapke y\xF6ntemiyle normalize edilmi\u015F LROC WAC verisi; renk dengesi gri tonlara ayarlanm\u0131\u015Ft\u0131r. Kabart\u0131: topografyadan t\xFCretilmi\u015F normal haritas\u0131 (Stellarium, GPL-2.0-or-later).",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",url:"https://github.com/Stellarium/stellarium/tree/master/textures",capture:"LRO, 2009 sonras\u0131"},mars:{title:"Mars k\xFCresel haritas\u0131 ve MOLA kabart\u0131s\u0131",credit:"Solar System Scope (renk); James Hastings-Trew / Planet Pixel Emporium (MOLA tabanl\u0131 kabart\u0131); NASA/USGS/GSFC",type:"Renkleri i\u015Flenmi\u015F mozaik + y\xFCkseklik verisinden kabart\u0131",detail:"Renk haritas\u0131 Viking ve MGS verilerine dayan\u0131r. Kabart\u0131, Mars Global Surveyor lazer altimetresi (MOLA) y\xFCksekliklerinden t\xFCretilmi\u015Ftir.",license:"CC BY 4.0 (renk); Planet Pixel Emporium serbest kullan\u0131m ko\u015Fullar\u0131 (kabart\u0131)",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://planetpixelemporium.com/mars.html",capture:"Viking 1976\u20131980; MGS MOLA 1997\u20132001"},jupiter:{title:"J\xFCpiter haritas\u0131 (Cassini + Juno)",credit:"Askaniy Anpilogov (CelestiaContent); Bj\xF6rn J\xF3nsson; NASA/JPL-Caltech/SSI/SwRI/MSSS",type:"Renkleri i\u015Flenmi\u015F g\xF6r\xFCn\xFCr \u0131\u015F\u0131k haritas\u0131",detail:"Cassini yak\u0131n ge\xE7i\u015Fi (Aral\u0131k 2000) g\xF6r\xFCnt\xFClerinden derlenmi\u015F harita; kutup b\xF6lgeleri Juno verisiyle tamamlanm\u0131\u015F.",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/",url:"https://github.com/CelestiaProject/CelestiaContent",capture:"Cassini 2000; Juno 2016 sonras\u0131"},saturn:{title:"Sat\xFCrn haritas\u0131",credit:"Askaniy Anpilogov (CelestiaContent); Bj\xF6rn J\xF3nsson; NASA/JPL-Caltech/SSI",type:"Renkleri i\u015Flenmi\u015F g\xF6r\xFCn\xFCr \u0131\u015F\u0131k haritas\u0131",detail:"Cassini ve Voyager g\xF6r\xFCnt\xFClerine dayanan bant yap\u0131s\u0131.",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/",url:"https://github.com/CelestiaProject/CelestiaContent",capture:"Cassini 2004\u20132017"},saturn_rings:{title:"Sat\xFCrn halka profili",credit:"Solar System Scope (Cassini verilerine dayal\u0131)",type:"\u0130\u015Flenmi\u015F renk/opakl\u0131k profili",detail:"Halkalar\u0131n radyal renk ve ge\xE7irgenlik profili; g\xF6lgeler g\xF6lgelendiricide hesaplan\u0131r.",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://www.solarsystemscope.com/textures/",capture:"Cassini tabanl\u0131 (tarih belirtilmemi\u015F)"},uranus:{title:"Uran\xFCs (temsili)",credit:"Solar System Scope; bantlar ve kutup parlakl\u0131\u011F\u0131 g\xF6lgelendiricide eklenir",type:"G\xF6rsel canland\u0131rma (temsili)",detail:"Voyager 2 g\xF6r\xFCn\xFCr \u0131\u015F\u0131kta neredeyse \xF6zelliksiz bir disk g\xF6rd\xFC; ton, Voyager 2 ve HST g\xF6zlemlerine uygun se\xE7ilmi\u015Ftir.",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://www.solarsystemscope.com/textures/",capture:"Temsili (Voyager 2, 1986 tonlar\u0131)"},neptune:{title:"Nept\xFCn haritas\u0131",credit:"Askaniy Anpilogov (CelestiaContent); Bj\xF6rn J\xF3nsson; Karkoschka (1994); NASA/JPL (Voyager 2)",type:"Renkleri i\u015Flenmi\u015F g\xF6r\xFCn\xFCr \u0131\u015F\u0131k haritas\u0131",detail:"Voyager 2 g\xF6r\xFCnt\xFClerinden derlenmi\u015F; Voyager d\xF6nemi yay\u0131nlar\u0131n\u0131n a\u015F\u0131r\u0131 doygun mavisi yerine soluk do\u011Fal tonlar.",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/",url:"https://github.com/CelestiaProject/CelestiaContent",capture:"Voyager 2, 1989"},sky:{title:"Y\u0131ld\u0131zlar ve Samanyolu",credit:"Yale Parlak Y\u0131ld\u0131z Katalo\u011Fu (BSC5, Hoffleit & Warren 1991, NASA ADC); Samanyolu: Solar System Scope",type:"Y\u0131ld\u0131z katalo\u011Fu + foto\u011Fraf mozai\u011Fi",detail:"9.096 y\u0131ld\u0131z ger\xE7ek konum, parlakl\u0131k ve renk s\u0131cakl\u0131\u011F\u0131yla \xE7izilir; Samanyolu galaktik koordinatl\u0131 panoramad\u0131r.",license:"Kamu mal\u0131 (BSC5); CC BY 4.0 (Samanyolu)",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",url:"https://github.com/brettonw/YaleBrightStarCatalog",capture:"Katalog (J2000)"}},xs="Kamu mal\u0131 (ABD h\xFCk\xFCmeti \xE7al\u0131\u015Fmas\u0131)",ut=(i,e,t,n,r,s,a="")=>({title:i,credit:e,type:t,license:n,capture:r,url:s,detail:a,licenseUrl:n.startsWith("CC BY-SA 4")?"https://creativecommons.org/licenses/by-sa/4.0/":n.startsWith("CC BY 4")?"https://creativecommons.org/licenses/by/4.0/":n.startsWith("CC BY 3")?"https://creativecommons.org/licenses/by/3.0/":n.startsWith("CC0")?"https://creativecommons.org/publicdomain/zero/1.0/":n.startsWith("GPL")?"https://www.gnu.org/licenses/old-licenses/gpl-2.0.html":"https://www.nasa.gov/nasa-brand-center/images-and-media/"}),Gn="https://github.com/CelestiaProject/CelestiaContent",tn="https://github.com/Stellarium/stellarium/tree/master/textures",t0="https://github.com/nasa/NASA-3D-Resources";Object.assign(wa,{io:ut("Io mozai\u011Fi","ItzImcool (CelestiaContent); NASA/JPL/USGS (Galileo, Voyager); JunoCam: G. Eichst\xE4dt, J. Perry, J. Rogers","Renkleri i\u015Flenmi\u015F mozaik","CC BY 4.0","Voyager 1979; Galileo 1996\u20132001; Juno 2023\u20132024",Gn),europa:ut("Europa haritas\u0131","Oleg Pluton (Stellarium); NASA/JPL/USGS (Voyager, Galileo)","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)","CC BY 4.0","Voyager 1979; Galileo 1996\u20132003",tn),ganymede:ut("Ganymede haritas\u0131","Askaniy Anpilogov (CelestiaContent); USGS; Bj\xF6rn J\xF3nsson; NASA/JPL/SwRI/MSSS/Brian Swift (Juno)","Renkleri i\u015Flenmi\u015F mozaik","CC BY 3.0","Voyager, Galileo; Juno 2021",Gn),callisto:ut("Callisto haritas\u0131","John van Vliet, RVS (Stellarium); NASA PDS verisi","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)","CC BY-SA 4.0","Voyager 1979; Galileo 1996\u20132001",tn),amalthea:ut("Amalthea haritas\u0131","ItzImcool (CelestiaContent); uzay arac\u0131 g\xF6r\xFCnt\xFClerinin yeniden projeksiyonu","Gri ton mozaik","CC BY 4.0","Voyager, Galileo",Gn,"\u015Eekil k\xFCre olarak temsil edilmi\u015Ftir."),thebe:ut("Thebe haritas\u0131","ItzImcool (CelestiaContent)","Gri ton mozaik","CC BY 4.0","Galileo",Gn,"\u015Eekil k\xFCre olarak temsil edilmi\u015Ftir."),metis:ut("Metis haritas\u0131","ItzImcool (CelestiaContent)","Gri ton mozaik","CC BY 4.0","Galileo",Gn,"\u015Eekil k\xFCre olarak temsil edilmi\u015Ftir."),mimas:ut("Mimas haritas\u0131","Oleg Pluton (Stellarium); NASA/JPL-Caltech/SSI (Cassini)","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)","CC BY 4.0","Cassini 2004\u20132017",tn),enceladus:ut("Enceladus haritas\u0131","NASA/JPL-Caltech/SSI (CICLOPS); renklendirme RVS (Stellarium)","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)",xs,"Cassini 2004\u20132017",tn),tethys:ut("Tethys haritas\u0131","Oleg Pluton (Stellarium); NASA/JPL-Caltech/SSI","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)","CC BY 4.0","Cassini 2004\u20132017",tn),dione:ut("Dione haritas\u0131","NASA/JPL-Caltech/SSI (CICLOPS); renklendirme RVS (Stellarium)","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)",xs,"Cassini 2004\u20132017",tn),rhea:ut("Rhea haritas\u0131","FarGetaNik, Oleg Pluton (Stellarium); NASA/JPL-Caltech/SSI","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)","CC BY 4.0","Cassini 2004\u20132017",tn),iapetus:ut("Iapetus haritas\u0131","Fridger Schrempp (Celestia, Stellarium arac\u0131l\u0131\u011F\u0131yla)","Renkleri i\u015Flenmi\u015F mozaik (d\xFC\u015F\xFCk \xE7\xF6z\xFCn\xFCrl\xFCk)","GPL-2.0-or-later","Voyager, Cassini",tn),hyperion:ut("Hyperion haritas\u0131","Oleg Pluton (Stellarium)","Temsili harita","CC BY 4.0","Cassini",tn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),phoebe:ut("Phoebe haritas\u0131","Oleg Pluton (Stellarium)","Renkleri i\u015Flenmi\u015F mozaik","CC BY 4.0","Cassini 2004",tn),janus:ut("Janus haritas\u0131","Oleg Pluton (Stellarium)","Temsili harita","CC BY 4.0","Cassini",tn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),epimetheus:ut("Epimetheus haritas\u0131","Oleg Pluton (Stellarium)","Temsili harita","CC BY 4.0","Cassini",tn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),prometheus:ut("Prometheus haritas\u0131","Stellarium","Temsili harita","CC BY 4.0","Cassini",tn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),titan:ut("Titan \u2013 g\xF6r\xFCn\xFCr \u0131\u015F\u0131kta pus","ShadowDragon777, AstroChara (CelestiaContent); Gordan Ugarkovi\u0107 ve Kevin M. Gill taraf\u0131ndan i\u015Flenmi\u015F Cassini g\xF6r\xFCnt\xFCleri","\u0130\u015Flenmi\u015F g\xF6r\xFCn\xFCr \u0131\u015F\u0131k g\xF6r\xFCn\xFCm\xFC","CC BY 4.0","Cassini 2004\u20132017",Gn,"Kal\u0131n turuncu pus g\xF6r\xFCn\xFCr \u0131\u015F\u0131kta y\xFCzeyi gizler; pus katman\u0131 g\xF6lgelendiricide modellenir."),titan_ir:ut("Titan \u2013 k\u0131z\u0131l\xF6tesi y\xFCzey haritas\u0131","Askaniy Anpilogov, Pedro Garcia, AstroChara (CelestiaContent); NASA/JPL-Caltech/ASI/USGS; Seignovert ve ark. (2019); Karkoschka ve ark. (2016)","K\u0131z\u0131l\xF6tesi tabanl\u0131 harita (renkler temsili)","CC BY 3.0","Cassini VIMS/ISS, 2004\u20132017",Gn,"Pus katman\u0131n\u0131n alt\u0131n\u0131 g\xF6steren k\u0131z\u0131l\xF6tesi mozaik; insan g\xF6z\xFCyle bu \u015Fekilde g\xF6r\xFClemez."),triton:ut("Triton mozai\u011Fi","Askaniy Anpilogov (CelestiaContent); NASA/JPL-Caltech/USGS (Voyager 2)","Renkleri i\u015Flenmi\u015F mozaik","CC BY 3.0","Voyager 2, 1989",Gn,"Voyager 2 yaln\u0131zca g\xFCney yar\u0131k\xFCrenin bir b\xF6l\xFCm\xFCn\xFC g\xF6r\xFCnt\xFCleyebildi; g\xF6r\xFCnt\xFClenmeyen alanlar gri b\u0131rak\u0131ld\u0131."),miranda:ut("Miranda mozai\u011Fi","ItzImcool (CelestiaContent); Paul Schenk; Ted Stryk; NASA/JPL (Voyager 2)","Gri ton mozaik","CC BY-SA 4.0","Voyager 2, 1986",Gn,"Kuzey yar\u0131k\xFCre g\xF6r\xFCnt\xFClenmedi; gri alan veri yoklu\u011Funu g\xF6sterir."),ariel:ut("Ariel mozai\u011Fi","NASA/JPL-Caltech/USGS (NASA 3D Resources)","Gri ton mozaik",xs,"Voyager 2, 1986",t0,"Kuzey yar\u0131k\xFCre g\xF6r\xFCnt\xFClenmedi; gri alan veri yoklu\u011Funu g\xF6sterir."),umbriel:ut("Umbriel mozai\u011Fi","NASA/JPL-Caltech/USGS (NASA 3D Resources)","Gri ton mozaik",xs,"Voyager 2, 1986",t0,"Kuzey yar\u0131k\xFCre g\xF6r\xFCnt\xFClenmedi; gri alan veri yoklu\u011Funu g\xF6sterir."),titania:ut("Titania mozai\u011Fi","NASA/JPL-Caltech/USGS (NASA 3D Resources)","Gri ton mozaik",xs,"Voyager 2, 1986",t0,"Kuzey yar\u0131k\xFCre g\xF6r\xFCnt\xFClenmedi; gri alan veri yoklu\u011Funu g\xF6sterir."),oberon:ut("Oberon mozai\u011Fi","NASA/JPL-Caltech/USGS (NASA 3D Resources)","Gri ton mozaik",xs,"Voyager 2, 1986",t0,"Kuzey yar\u0131k\xFCre g\xF6r\xFCnt\xFClenmedi; gri alan veri yoklu\u011Funu g\xF6sterir."),phobos:ut("Phobos haritas\u0131","Askaniy Anpilogov (CelestiaContent); Phil Stooke, Small Bodies Maps V3.0 (NASA PDS)","Gri ton mozaik","CC BY 3.0","Viking, MGS, Mars Express",Gn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),deimos:ut("Deimos haritas\u0131","Phil Stooke, Small Bodies Maps V3.0 (NASA PDS), CelestiaContent","Gri ton mozaik","CC0 1.0","Viking",Gn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),proteus:ut("Proteus haritas\u0131","Oleg Pluton (Stellarium)","Temsili harita","CC BY 4.0","Voyager 2, 1989",tn,"D\xFCzensiz \u015Fekil k\xFCre olarak temsil edilmi\u015Ftir."),nereid:ut("Nereid haritas\u0131","Snowfall, Oleg Pluton (Stellarium)","G\xF6rsel canland\u0131rma (temsili)","CC BY 4.0","Temsili",tn,"Nereid hi\xE7bir uzay arac\u0131 taraf\u0131ndan ayr\u0131nt\u0131l\u0131 g\xF6r\xFCnt\xFClenmedi."),generic:{title:"Sade model",credit:"\u2014",type:"G\xF6rsel canland\u0131rma (temsili)",license:"\u2014",capture:"\u2014",url:"",detail:"Bu uydu i\xE7in kullan\u0131labilir y\xFCzey haritas\u0131 yok; n\xF6tr gri bir k\xFCre temsili olarak \xE7izilir. Ger\xE7ek \u015Fekli genellikle d\xFCzensizdir."}});var Aa={id:"sun",name:"G\xFCne\u015F",kind:"star",radius:695700,color:16765562,shading:"sun",tex:"sun",maps:{lo:"lo/sun.jpg",mid:"mid/sun.jpg",hi:"hi/sun.jpg"},summary:"G\xFCne\u015F Sistemi'nin k\xFCtlesinin yakla\u015F\u0131k %99,8'ini bar\u0131nd\u0131ran G2V tipi bir y\u0131ld\u0131z. \xC7ekirdekteki hidrojen f\xFCzyonu, g\xF6r\xFCnen y\xFCzeyi (fotosfer) yakla\u015F\u0131k 5.500 \xB0C s\u0131cakl\u0131kta tutar. Gran\xFClasyon h\xFCcreleri, g\xFCne\u015F lekeleri ve parlak fak\xFClalar fotosferde g\xF6zlenen ba\u015Fl\u0131ca yap\u0131lard\u0131r.",facts:[["\xC7ap","1.391.400 km (D\xFCnya'n\u0131n ~109 kat\u0131)"],["K\xFCtle","1,989 \xD7 10\xB3\u2070 kg"],["Y\xFCzey k\xFCtle\xE7ekimi","274 m/s\xB2 (fotosferde)"],["D\xF6nme s\xFCresi","\u224825,4 g\xFCn (ekvator) \u2013 \u224835 g\xFCn (kutuplar)"],["Eksen e\u011Fikli\u011Fi","7,25\xB0 (eklipti\u011Fe g\xF6re)"],["S\u0131cakl\u0131k","5.772 K etkin s\u0131cakl\u0131k (fotosfer, \u22485.500 \xB0C)","Etkin s\u0131cakl\u0131k, y\u0131ld\u0131z\u0131n yayd\u0131\u011F\u0131 toplam enerjiye e\u015Fde\u011Fer siyah cisim s\u0131cakl\u0131\u011F\u0131d\u0131r; \xE7ekirdek \u224815 milyon K, korona ise 1 milyon K'nin \xFCzerindedir."],["Bile\u015Fim","K\xFCtlece \u2248%73 hidrojen, \u2248%25 helyum, \u2248%2 daha a\u011F\u0131r elementler"],["Ya\u015F","\u22484,6 milyar y\u0131l"]],factSource:"NASA NSSDCA Sun Fact Sheet; IAU 2015 B3 (nominal yar\u0131\xE7ap)"},vi=[{id:"mercury",name:"Merk\xFCr",kind:"planet",radius:2439.7,eqRadius:2440.5,flattening:0,aMean:.387098,color:10131088,shading:"rocky",tex:"mercury",maps:{lo:"lo/mercury.jpg",mid:"mid/mercury.jpg",hi:"hi/mercury.jpg",nrm:"nrm/mercury_nrm.jpg"},nrmStrength:.9,summary:"G\xFCne\u015F'e en yak\u0131n ve en k\xFC\xE7\xFCk gezegen. Atmosferi neredeyse bulunmad\u0131\u011F\u0131 i\xE7in g\xFCnd\xFCz ile gece aras\u0131ndaki s\u0131cakl\u0131k fark\u0131 \xE7ok b\xFCy\xFCkt\xFCr. Y\xFCzeyi, Ay'\u0131 and\u0131ran kraterler ve kilometrelerce uzanan basamak s\u0131rtlarla kapl\u0131d\u0131r.",facts:[["\xC7ap","4.879 km"],["K\xFCtle","3,30 \xD7 10\xB2\xB3 kg"],["Y\xFCzey k\xFCtle\xE7ekimi","3,7 m/s\xB2"],["D\xF6nme s\xFCresi (y\u0131ld\u0131z\u0131l)","58,6 g\xFCn (1.407,6 sa)"],["G\xFCn uzunlu\u011Fu (G\xFCne\u015F g\xFCn\xFC)","175,9 g\xFCn"],["Eksen e\u011Fikli\u011Fi","0,034\xB0"],["Ortalama s\u0131cakl\u0131k","167 \xB0C","T\xFCm y\xFCzeyin ortalamas\u0131d\u0131r; g\xFCnd\xFCz yakla\u015F\u0131k 430 \xB0C'ye \xE7\u0131kar, gece \u2212180 \xB0C'ye kadar d\xFC\u015Fer."],["Atmosfer","\xC7ok seyrek ekzosfer (O, Na, H, He, K); y\xFCzey bas\u0131nc\u0131 \u2248 0"],["Halkalar","Yok"],["Do\u011Fal uydular","Yok"]]},{id:"venus",name:"Ven\xFCs",kind:"planet",radius:6051.8,eqRadius:6051.8,flattening:0,aMean:.723332,color:15257504,shading:"venus",tex:"venus_clouds",maps:{lo:"lo/venus_clouds.jpg",mid:"mid/venus_clouds.jpg",hi:"hi/venus_clouds.jpg"},layers:{radar:{tex:"venus_radar",maps:{lo:"mid/venus_radar.jpg",mid:"mid/venus_radar.jpg",hi:"hi/venus_radar.jpg"},label:"Radar y\xFCzey haritas\u0131 (Magellan)"}},atmo:{color:[1,.78,.45],height:.045,density:2.2,sunset:[1,.6,.3]},summary:"Kal\u0131n karbondioksit atmosferi ve s\xFClf\xFCrik asit bulutlar\u0131yla \xF6rt\xFCl\xFC gezegen. G\xFC\xE7l\xFC sera etkisi nedeniyle G\xFCne\u015F Sistemi'nin en s\u0131cak y\xFCzeyine sahiptir. Kendi ekseni etraf\u0131nda \xE7ok yava\u015F ve ters y\xF6nde d\xF6ner.",facts:[["\xC7ap","12.104 km"],["K\xFCtle","4,87 \xD7 10\xB2\u2074 kg"],["Y\xFCzey k\xFCtle\xE7ekimi","8,9 m/s\xB2"],["D\xF6nme s\xFCresi (y\u0131ld\u0131z\u0131l)","243,0 g\xFCn, ters y\xF6nde (\u22125.832,5 sa)"],["G\xFCn uzunlu\u011Fu (G\xFCne\u015F g\xFCn\xFC)","116,8 g\xFCn"],["Eksen e\u011Fikli\u011Fi","177,4\xB0"],["Ortalama s\u0131cakl\u0131k","464 \xB0C","Y\xFCzey ortalamas\u0131d\u0131r; kal\u0131n atmosfer gece ile g\xFCnd\xFCz aras\u0131ndaki fark\u0131 neredeyse siler."],["Atmosfer","CO\u2082 %96,5 \xB7 N\u2082 %3,5; y\xFCzey bas\u0131nc\u0131 92 bar"],["Halkalar","Yok"],["Do\u011Fal uydular","Yok"]]},{id:"earth",name:"D\xFCnya",kind:"planet",radius:6371,eqRadius:6378.1,flattening:.00335,aMean:1.000001,color:3829173,shading:"earth",tex:"earth",maps:{lo:"lo/earth_day.jpg",mid:"mid/earth_day.jpg",hi:"hi/earth_day.jpg"},night:{lo:"lo/earth_night.jpg",mid:"mid/earth_night.jpg",hi:"hi/earth_night.jpg"},brc:{lo:"lo/earth_brc.jpg",mid:"mid/earth_brc.jpg",hi:"hi/earth_brc.jpg"},atmo:{color:[.32,.55,1],height:.022,density:1,sunset:[1,.45,.2]},summary:"Y\xFCzeyinde s\u0131v\u0131 su bulunan ve ya\u015Fam bar\u0131nd\u0131rd\u0131\u011F\u0131 bilinen tek gezegen. Azot\u2013oksijen atmosferi, okyanuslar ve bulutlar gezegenin enerji dengesini birlikte d\xFCzenler. Tek do\u011Fal uydusu Ay'd\u0131r.",facts:[["\xC7ap","12.756 km (ekvatorda)"],["K\xFCtle","5,97 \xD7 10\xB2\u2074 kg"],["Y\xFCzey k\xFCtle\xE7ekimi","9,8 m/s\xB2"],["D\xF6nme s\xFCresi (y\u0131ld\u0131z\u0131l)","23 sa 56 dk"],["G\xFCn uzunlu\u011Fu (G\xFCne\u015F g\xFCn\xFC)","24,0 sa"],["Eksen e\u011Fikli\u011Fi","23,4\xB0"],["Ortalama s\u0131cakl\u0131k","15 \xB0C","T\xFCm y\xFCzeyin y\u0131ll\u0131k ortalamas\u0131d\u0131r."],["Atmosfer","N\u2082 %78,08 \xB7 O\u2082 %20,95 \xB7 Ar %0,93 \xB7 CO\u2082 \u2248%0,04; de\u011Fi\u015Fken su buhar\u0131; 1 bar"],["Halkalar","Yok"],["Do\u011Fal uydular","1 (Ay)"]]},{id:"mars",name:"Mars",kind:"planet",radius:3389.5,eqRadius:3396.2,flattening:.00589,aMean:1.523679,color:12665870,shading:"mars",tex:"mars",maps:{lo:"lo/mars.jpg",mid:"mid/mars.jpg",hi:"hi/mars.jpg",nrm:"nrm/mars_nrm.jpg"},nrmStrength:1,atmo:{color:[.95,.62,.42],height:.018,density:.55,sunset:[.45,.6,1]},summary:"Demir oksitli tozu nedeniyle k\u0131z\u0131l g\xF6r\xFCnen so\u011Fuk bir \xE7\xF6l gezegeni. Olympus Mons volkan\u0131 ve Valles Marineris kanyon sistemi gibi G\xFCne\u015F Sistemi'nin en b\xFCy\xFCk yer \u015Fekillerini bar\u0131nd\u0131r\u0131r. \u0130nce atmosferi \xE7o\u011Funlukla karbondioksittir; kutuplar\u0131nda su ve CO\u2082 buzu bulunur.",facts:[["\xC7ap","6.792 km"],["K\xFCtle","6,42 \xD7 10\xB2\xB3 kg"],["Y\xFCzey k\xFCtle\xE7ekimi","3,7 m/s\xB2"],["D\xF6nme s\xFCresi (y\u0131ld\u0131z\u0131l)","24 sa 37 dk"],["G\xFCn uzunlu\u011Fu (G\xFCne\u015F g\xFCn\xFC)","24,7 sa"],["Eksen e\u011Fikli\u011Fi","25,2\xB0"],["Ortalama s\u0131cakl\u0131k","\u221265 \xB0C","Y\xFCzey ortalamas\u0131d\u0131r; ekvatorda g\xFCnd\xFCz 20 \xB0C'yi a\u015Fabilir, kutuplarda \u2212125 \xB0C'ye iner."],["Atmosfer","CO\u2082 %95,1 \xB7 N\u2082 %2,6 \xB7 Ar %1,9 \xB7 O\u2082 %0,16; ortalama bas\u0131n\xE7 \u22480,006 bar"],["Halkalar","Yok"],["Do\u011Fal uydular","2 (Phobos, Deimos)"]]},{id:"jupiter",name:"J\xFCpiter",kind:"planet",radius:69911,eqRadius:71492,flattening:.06487,aMean:5.202887,color:14201994,shading:"gas",tex:"jupiter",maps:{lo:"lo/jupiter.jpg",mid:"mid/jupiter.jpg",hi:"hi/jupiter.jpg"},atmo:{color:[.55,.65,.9],height:.012,density:.35,sunset:[1,.7,.5]},rings:{inner:122500,outer:129e3,kind:"faint",color:[.55,.45,.38],opacity:.08},summary:"G\xFCne\u015F Sistemi'nin en b\xFCy\xFCk gezegeni; \xE7o\u011Funlukla hidrojen ve helyumdan olu\u015Fan bir gaz devi. G\xF6rd\xFC\u011F\xFCm\xFCz renkli bantlar, r\xFCzg\xE2rlar\u0131n ay\u0131rd\u0131\u011F\u0131 amonyak bulutlar\u0131n\u0131n \xFCst katmanlar\u0131d\u0131r. B\xFCy\xFCk K\u0131rm\u0131z\u0131 Leke, en az 190 y\u0131ld\u0131r g\xF6zlenen dev bir antisiklondur.",facts:[["\xC7ap","142.984 km (ekvatorda, 1 bar)"],["K\xFCtle","1,898 \xD7 10\xB2\u2077 kg"],["K\xFCtle\xE7ekimi","23,1 m/s\xB2","Kat\u0131 y\xFCzey olmad\u0131\u011F\u0131 i\xE7in 1 bar bas\u0131n\xE7 seviyesinde verilir."],["D\xF6nme s\xFCresi","9 sa 56 dk (Sistem III)"],["Eksen e\u011Fikli\u011Fi","3,1\xB0"],["S\u0131cakl\u0131k","\u2212110 \xB0C","1 bar bas\u0131n\xE7 seviyesindeki s\u0131cakl\u0131kt\u0131r; bulut tepelerinde daha so\u011Fuk, derinlerde \xE7ok daha s\u0131cakt\u0131r."],["Atmosfer","H\u2082 %89,8 \xB7 He %10,2 (CH\u2084, NH\u2083 iz miktarda)"],["Halkalar","Soluk toz halkalar\u0131 (hale, ana halka, t\xFCl halkalar)"]]},{id:"saturn",name:"Sat\xFCrn",kind:"planet",radius:58232,eqRadius:60268,flattening:.09796,aMean:9.536676,color:14929820,shading:"gas",tex:"saturn",maps:{lo:"lo/saturn.jpg",mid:"mid/saturn.jpg",hi:"hi/saturn.jpg"},atmo:{color:[.75,.72,.6],height:.012,density:.3,sunset:[1,.75,.5]},rings:{inner:74e3,outer:141700,kind:"texture",tex:"saturn_rings",map:"rings/saturn_rings.png",mapLo:"rings/saturn_rings_lo.png",texInner:72600,texOuter:141700,opacity:1},summary:"Geni\u015F ve parlak buz halkalar\u0131yla tan\u0131nan gaz devi. Ortalama yo\u011Funlu\u011Fu sudan d\xFC\u015F\xFCkt\xFCr ve h\u0131zl\u0131 d\xF6n\xFC\u015F\xFC nedeniyle kutuplardan belirgin bi\xE7imde bas\u0131kt\u0131r. Halkalar, santimetre ile birka\xE7 metre aras\u0131ndaki su buzu par\xE7ac\u0131klar\u0131ndan olu\u015Fur.",facts:[["\xC7ap","120.536 km (ekvatorda, 1 bar)"],["K\xFCtle","5,68 \xD7 10\xB2\u2076 kg"],["K\xFCtle\xE7ekimi","9,0 m/s\xB2","1 bar bas\u0131n\xE7 seviyesinde verilir."],["D\xF6nme s\xFCresi","\u224810 sa 33 dk"],["Eksen e\u011Fikli\u011Fi","26,7\xB0"],["S\u0131cakl\u0131k","\u2212140 \xB0C","1 bar bas\u0131n\xE7 seviyesindeki s\u0131cakl\u0131kt\u0131r."],["Atmosfer","H\u2082 %96,3 \xB7 He %3,25 (CH\u2084 iz miktarda)"],["Halkalar","D, C, B, A, F, G ve E halkalar\u0131; ana halkalar\u0131n d\u0131\u015F \xE7ap\u0131 \u2248280.000 km, kal\u0131nl\u0131\u011F\u0131 \xE7o\u011Funlukla 10 m\u20131 km"]]},{id:"uranus",name:"Uran\xFCs",kind:"planet",radius:25362,eqRadius:25559,flattening:.02293,aMean:19.189165,color:10475744,shading:"ice",tex:"uranus",maps:{lo:"lo/uranus.jpg",mid:"mid/uranus.jpg",hi:"hi/uranus.jpg"},atmo:{color:[.55,.85,.95],height:.02,density:.6,sunset:[.7,.9,1]},rings:{inner:41837,outer:51149,kind:"uranus",opacity:1},summary:"Ekseni y\xF6r\xFCnge d\xFCzlemine neredeyse yat\u0131k d\xF6nen bir buz devi; bu nedenle mevsimleri a\u015F\u0131r\u0131 u\xE7lara ula\u015F\u0131r. Atmosferindeki metan k\u0131rm\u0131z\u0131 \u0131\u015F\u0131\u011F\u0131 so\u011Furdu\u011Fu i\xE7in a\xE7\u0131k mavi-ye\u015Fil g\xF6r\xFCn\xFCr. Dar ve koyu halkalar\u0131 1977'de ke\u015Ffedildi.",facts:[["\xC7ap","51.118 km (ekvatorda, 1 bar)"],["K\xFCtle","8,68 \xD7 10\xB2\u2075 kg"],["K\xFCtle\xE7ekimi","8,7 m/s\xB2","1 bar bas\u0131n\xE7 seviyesinde verilir."],["D\xF6nme s\xFCresi","17 sa 14 dk, ters y\xF6nde"],["Eksen e\u011Fikli\u011Fi","97,8\xB0"],["S\u0131cakl\u0131k","\u2212195 \xB0C","1 bar bas\u0131n\xE7 seviyesindeki s\u0131cakl\u0131kt\u0131r."],["Atmosfer","H\u2082 %82,5 \xB7 He %15,2 \xB7 CH\u2084 %2,3"],["Halkalar","13 dar halka (en parlak\u0131 \u03B5 halkas\u0131)"]]},{id:"neptune",name:"Nept\xFCn",kind:"planet",radius:24622,eqRadius:24764,flattening:.01708,aMean:30.069923,color:8038358,shading:"ice",tex:"neptune",maps:{lo:"lo/neptune.jpg",mid:"mid/neptune.jpg",hi:"hi/neptune.jpg"},atmo:{color:[.45,.65,1],height:.02,density:.6,sunset:[.7,.85,1]},rings:{inner:41900,outer:62950,kind:"neptune",opacity:1},summary:"G\xFCne\u015F'e en uzak gezegen; G\xFCne\u015F Sistemi'nin en h\u0131zl\u0131 r\xFCzg\xE2rlar\u0131na ve h\u0131zla de\u011Fi\u015Fen bulut sistemlerine sahip bir buz devi. Metan nedeniyle mavi tonludur; yeni analizler rengin Uran\xFCs'e yak\u0131n, soluk bir mavi oldu\u011Funu g\xF6steriyor. En b\xFCy\xFCk uydusu Triton ters y\xF6nde dolan\u0131r.",facts:[["\xC7ap","49.528 km (ekvatorda, 1 bar)"],["K\xFCtle","1,02 \xD7 10\xB2\u2076 kg"],["K\xFCtle\xE7ekimi","11,0 m/s\xB2","1 bar bas\u0131n\xE7 seviyesinde verilir."],["D\xF6nme s\xFCresi","16 sa 6 dk"],["Eksen e\u011Fikli\u011Fi","28,3\xB0"],["S\u0131cakl\u0131k","\u2212200 \xB0C","1 bar bas\u0131n\xE7 seviyesindeki s\u0131cakl\u0131kt\u0131r."],["Atmosfer","H\u2082 %80,0 \xB7 He %19,0 \xB7 CH\u2084 %1,5"],["Halkalar","5 ana soluk halka (Galle, Le Verrier, Lassell, Arago, Adams; Adams'ta yaylar)"]]}],Sf={moon:{name:"Ay",shading:"rocky",tex:"moon",maps:{lo:"lo/moon.jpg",mid:"mid/moon.jpg",hi:"hi/moon.jpg",nrm:"nrm/moon_nrm.jpg"},nrmStrength:1,color:10132120,summary:`D\xFCnya'n\u0131n tek do\u011Fal uydusu. E\u015F zamanl\u0131 d\xF6nme nedeniyle D\xFCnya'ya hep ayn\u0131 y\xFCz\xFCn\xFC g\xF6sterir. Koyu renkli "denizler" eski bazalt lav d\xFCzl\xFCkleri, a\xE7\u0131k renkli b\xF6lgeler ise yo\u011Fun kraterli yaylalard\u0131r.`,facts:[["\xC7ap","3.475 km"],["K\xFCtle","7,35 \xD7 10\xB2\xB2 kg"],["Y\xFCzey k\xFCtle\xE7ekimi","1,6 m/s\xB2"],["D\xF6nme s\xFCresi","27,3 g\xFCn (e\u015F zamanl\u0131)"],["Ortalama s\u0131cakl\u0131k","\u221220 \xB0C","Y\xFCzey ortalamas\u0131d\u0131r; ekvatorda g\xFCnd\xFCz \u2248120 \xB0C, gece \u2248\u2212170 \xB0C."],["Atmosfer","Neredeyse yok (\xE7ok seyrek ekzosfer: He, Ar, Na, K)"]]},phobos:{name:"Phobos",tex:"phobos",summary:"Mars'\u0131n b\xFCy\xFCk ve i\xE7 uydusu. Mars'a her y\xFCzy\u0131lda yakla\u015F\u0131k 2 metre yakla\u015F\u0131r; on milyonlarca y\u0131l i\xE7inde gelgit kuvvetleriyle par\xE7alanmas\u0131 beklenir. Stickney krateriyle tan\u0131n\u0131r."},deimos:{name:"Deimos",tex:"deimos",summary:"Mars'\u0131n k\xFC\xE7\xFCk d\u0131\u015F uydusu. Kal\u0131n bir toz \xF6rt\xFCs\xFC kraterlerini yumu\u015Fatarak y\xFCzeyine p\xFCr\xFCzs\xFCz bir g\xF6r\xFCn\xFCm verir."},io:{name:"Io",tex:"io",summary:"G\xFCne\u015F Sistemi'nin volkanik a\xE7\u0131dan en etkin cismi. J\xFCpiter'in k\xFCtle\xE7ekiminin yaratt\u0131\u011F\u0131 gelgit \u0131s\u0131nmas\u0131 y\xFCzlerce etkin volkan\u0131 besler. K\xFCk\xFCrt bile\u015Fikleri y\xFCzeye sar\u0131, turuncu ve k\u0131rm\u0131z\u0131 tonlar verir."},europa:{name:"Europa",tex:"europa",summary:"Buz kabu\u011Funun alt\u0131nda k\xFCresel bir tuzlu su okyanusu bar\u0131nd\u0131rd\u0131\u011F\u0131 d\xFC\u015F\xFCn\xFClen uydu. Y\xFCzeyindeki uzun \xE7izgiler (lineae) gelgit gerilmelerinin izleridir. Ya\u015Fanabilirlik ara\u015Ft\u0131rmalar\u0131n\u0131n ba\u015Fl\u0131ca hedeflerindendir."},ganymede:{name:"Ganymede",tex:"ganymede",summary:"G\xFCne\u015F Sistemi'nin en b\xFCy\xFCk uydusu; Merk\xFCr'den bile b\xFCy\xFCkt\xFCr. Kendi manyetik alan\u0131na sahip bilinen tek uydudur. Eski koyu b\xF6lgeler ile gen\xE7, oluklu a\xE7\u0131k renkli araziler bir arada g\xF6r\xFCl\xFCr."},callisto:{name:"Callisto",tex:"callisto",summary:"Yo\u011Fun kraterli ve jeolojik olarak sakin y\xFCzeyiyle G\xFCne\u015F Sistemi'nin en ya\u015Fl\u0131 y\xFCzeylerinden birine sahip uydu. Valhalla gibi \xE7ok halkal\u0131 dev \xE7arpma havzalar\u0131 ta\u015F\u0131r."},amalthea:{name:"Amalthea",tex:"amalthea",summary:"J\xFCpiter'in i\xE7 uydular\u0131n\u0131n en b\xFCy\xFC\u011F\xFC; k\u0131rm\u0131z\u0131ms\u0131, uzunca ve d\xFCzensiz bi\xE7imli bir cisimdir."},thebe:{name:"Thebe",tex:"thebe",summary:"J\xFCpiter'in soluk t\xFCl halkalar\u0131ndan birini besleyen k\xFC\xE7\xFCk i\xE7 uydu."},metis:{name:"Metis",tex:"metis",summary:"J\xFCpiter'in ana halkas\u0131n\u0131n i\xE7inde dolanan k\xFC\xE7\xFCk uydu; halkaya toz sa\u011Flad\u0131\u011F\u0131 d\xFC\u015F\xFCn\xFCl\xFCr."},mimas:{name:"Mimas",tex:"mimas",summary:"Kendi \xE7ap\u0131n\u0131n \xFC\xE7te biri b\xFCy\xFCkl\xFC\u011F\xFCndeki Herschel krateriyle tan\u0131nan k\xFC\xE7\xFCk, buzlu uydu."},enceladus:{name:"Enceladus",tex:"enceladus",summary:`G\xFCney kutbundaki "kaplan \xE7izgileri" \xE7atlaklar\u0131ndan uzaya su buhar\u0131 ve buz p\xFCsk\xFCrten k\xFC\xE7\xFCk buz uydusu. Bu p\xFCsk\xFCrmeler Sat\xFCrn'\xFCn E halkas\u0131n\u0131 besler; buz kabu\u011Funun alt\u0131nda k\xFCresel bir okyanus vard\u0131r.`},tethys:{name:"Tethys",tex:"tethys",summary:"Neredeyse tamamen su buzundan olu\u015Fan d\xFC\u015F\xFCk yo\u011Funluklu uydu. Dev Odysseus krateri ve 2.000 km'yi a\u015Fan Ithaca Chasma kanyonu \xF6ne \xE7\u0131kar."},dione:{name:"Dione",tex:"dione",summary:"Arka yar\u0131k\xFCresindeki parlak buz u\xE7urumlar\u0131yla (chasmata) dikkat \xE7eken uydu."},rhea:{name:"Rhea",tex:"rhea",summary:"Sat\xFCrn'\xFCn ikinci b\xFCy\xFCk uydusu; buz ve kaya\xE7tan olu\u015Fan, yo\u011Fun kraterli bir d\xFCnyad\u0131r."},titan:{name:"Titan",tex:"titan",shading:"titan",color:14263130,layers:{ir:{tex:"titan_ir",maps:{lo:"moons/lo/titan_ir.jpg",mid:"moons/hi/titan_ir.jpg",hi:"moons/hi/titan_ir.jpg"},label:"K\u0131z\u0131l\xF6tesi y\xFCzey haritas\u0131 (Cassini)"}},atmo:{color:[1,.58,.22],height:.075,density:.9,sunset:[.55,.65,1],outerBlue:!0},summary:"Sat\xFCrn'\xFCn en b\xFCy\xFCk uydusu ve kal\u0131n atmosferi olan tek uydu. Turuncu pus g\xF6r\xFCn\xFCr \u0131\u015F\u0131kta y\xFCzeyi gizler; k\u0131z\u0131l\xF6tesi ve radar g\xF6zlemleri metan\u2013etan g\xF6llerini ve kum tepelerini ortaya \xE7\u0131kard\u0131. Y\xFCzey bas\u0131nc\u0131 D\xFCnya'dakinden yakla\u015F\u0131k %50 fazlad\u0131r.",facts:[["Atmosfer","N\u2082 \u2248%95\u201398 \xB7 CH\u2084 \u2248%1,5\u20135; y\xFCzey bas\u0131nc\u0131 1,5 bar"],["Y\xFCzey s\u0131cakl\u0131\u011F\u0131","\u2248 \u2212179 \xB0C","Huygens sondas\u0131n\u0131n 2005'te \xF6l\xE7t\xFC\u011F\xFC y\xFCzey s\u0131cakl\u0131\u011F\u0131d\u0131r."]]},hyperion:{name:"Hyperion",tex:"hyperion",summary:"D\xFCzensiz bi\xE7imli, s\xFCngerimsi g\xF6r\xFCn\xFCml\xFC ve kaotik bi\xE7imde d\xF6nen uydu."},iapetus:{name:"Iapetus",tex:"iapetus",summary:"\u0130ki renkli y\xFCzeyiyle \xFCnl\xFC uydu: y\xF6r\xFCngedeki hareket y\xF6n\xFCne bakan yar\u0131k\xFCre koyu, arka yar\u0131k\xFCre parlak buzdur. Ekvatoru boyunca 20 km'ye varan y\xFCkseklikte bir s\u0131rt uzan\u0131r."},phoebe:{name:"Phoebe",tex:"phoebe",summary:"Ters y\xF6nde dolanan, b\xFCy\xFCk olas\u0131l\u0131kla Kuiper Ku\u015Fa\u011F\u0131'ndan yakalanm\u0131\u015F koyu renkli uydu."},janus:{name:"Janus",tex:"janus",summary:"Epimetheus ile neredeyse ayn\u0131 y\xF6r\xFCngeyi payla\u015F\u0131r; iki uydu her d\xF6rt y\u0131lda bir yer de\u011Fi\u015Ftirir."},epimetheus:{name:"Epimetheus",tex:"epimetheus",summary:"Janus ile y\xF6r\xFCnge payla\u015Fan k\xFC\xE7\xFCk, d\xFCzensiz uydu."},prometheus:{name:"Prometheus",tex:"prometheus",summary:'F halkas\u0131n\u0131n i\xE7 kenar\u0131ndaki "\xE7oban" uydu; halkada dalgal\u0131 yap\u0131lar olu\u015Fturur.'},pandora:{name:"Pandora",summary:"F halkas\u0131n\u0131n d\u0131\u015F kenar\u0131ndaki \xE7oban uydu."},pan:{name:"Pan",summary:"A halkas\u0131ndaki Encke bo\u015Flu\u011Funu a\xE7\u0131k tutan, ceviz bi\xE7imli k\xFC\xE7\xFCk uydu."},atlas:{name:"Atlas",summary:"A halkas\u0131n\u0131n hemen d\u0131\u015F\u0131nda dolanan, u\xE7an daire bi\xE7imli k\xFC\xE7\xFCk uydu."},daphnis:{name:"Daphnis",summary:"A halkas\u0131ndaki Keeler bo\u015Flu\u011Funda dolanan ve bo\u015Flu\u011Fun kenarlar\u0131nda dalgalar olu\u015Fturan k\xFC\xE7\xFCk uydu."},miranda:{name:"Miranda",tex:"miranda",summary:"Uran\xFCs'\xFCn be\u015F b\xFCy\xFCk uydusunun en k\xFC\xE7\xFC\u011F\xFC; 20 km'yi a\u015Fan u\xE7urumlar\u0131 ve yamal\u0131 jeolojisiyle \u015Fa\u015F\u0131rt\u0131c\u0131 bir y\xFCzeye sahiptir."},ariel:{name:"Ariel",tex:"ariel",summary:"Uran\xFCs'\xFCn en parlak uydusu; geni\u015F kanyonlar ve g\xF6rece gen\xE7 y\xFCzey \xF6zellikleri ta\u015F\u0131r."},umbriel:{name:"Umbriel",tex:"umbriel",summary:"Uran\xFCs'\xFCn en koyu b\xFCy\xFCk uydusu; yo\u011Fun kraterli y\xFCzeyinde parlak Wunda halkas\u0131 dikkat \xE7eker."},titania:{name:"Titania",tex:"titania",summary:"Uran\xFCs'\xFCn en b\xFCy\xFCk uydusu; kraterler ve uzun faylarla kapl\u0131d\u0131r."},oberon:{name:"Oberon",tex:"oberon",summary:"Uran\xFCs'\xFCn en d\u0131\u015Ftaki b\xFCy\xFCk uydusu; eski ve kraterli bir y\xFCzeye sahiptir."},puck:{name:"Puck",summary:"Voyager 2'nin 1985'te ke\u015Ffetti\u011Fi, Uran\xFCs'\xFCn i\xE7 uydular\u0131n\u0131n en b\xFCy\xFC\u011F\xFC."},triton:{name:"Triton",tex:"triton",summary:`Nept\xFCn'\xFCn en b\xFCy\xFCk uydusu; ters y\xF6nde dolanmas\u0131 yakalanm\u0131\u015F bir Kuiper Ku\u015Fa\u011F\u0131 cismi oldu\u011Funu d\xFC\u015F\xFCnd\xFCr\xFCr. Azot buzu gayzerleri ve "kavun kabu\u011Fu" arazisiyle tan\u0131n\u0131r.`,facts:[["Atmosfer","\xC7ok ince N\u2082 atmosferi (\u224814 mikrobar)"],["Y\xFCzey s\u0131cakl\u0131\u011F\u0131","\u2248 \u2212235 \xB0C","Voyager 2 \xF6l\xE7\xFCmlerine dayanan y\xFCzey s\u0131cakl\u0131\u011F\u0131d\u0131r."]]},proteus:{name:"Proteus",tex:"proteus",summary:"Nept\xFCn'\xFCn ikinci b\xFCy\xFCk uydusu; k\xFCresel olamayacak kadar k\xFC\xE7\xFCk, k\xF6\u015Feli bi\xE7imli koyu bir cisim."},larissa:{name:"Larissa",summary:"Voyager 2'nin g\xF6r\xFCnt\xFCledi\u011Fi d\xFCzensiz bi\xE7imli i\xE7 uydu."},nereid:{name:"Nereid",tex:"nereid",summary:"\xC7ok bas\u0131k (d\u0131\u015Fmerkezli\u011Fi 0,75) y\xF6r\xFCngesiyle bilinen uydu; Nept\xFCn'e uzakl\u0131\u011F\u0131 1,4 ile 9,6 milyon km aras\u0131nda de\u011Fi\u015Fir."}},bf="K\xFC\xE7\xFCk, d\xFCzensiz bi\xE7imli bir uydu. Bu modelde k\xFCre olarak temsil edilmi\u015Ftir.",Mf="Uzak ve e\u011Fik y\xF6r\xFCngeli k\xFC\xE7\xFCk d\xFCzensiz uydu; b\xFCy\xFCk olas\u0131l\u0131kla gezegen taraf\u0131ndan yakalanm\u0131\u015F bir cisim ya da onun par\xE7as\u0131d\u0131r.",__=Object.fromEntries(vi.map(i=>[i.id,i])),S_=["sun",...vi.map(i=>i.id)],lu={earth:"Earth",mars:"Mars",jupiter:"Jupiter",saturn:"Saturn",uranus:"Uranus",neptune:"Neptune"};var n0={meta:{source:"JPL Solar System Dynamics \u2013 Planetary Satellite Mean Elements & Discovery Circumstances",urls:["https://ssd.jpl.nasa.gov/sats/elem/","https://ssd.jpl.nasa.gov/sats/discovery.html"],accessed:"2026-11-26",pageNote:"Ke\u015Fif sayfas\u0131ndaki tarih notu 2023-05-23 olarak g\xF6r\xFCn\xFCyor; liste 2025\u20132026 MPEC duyurular\u0131n\u0131 i\xE7eriyor.",counts:{Earth:1,Mars:2,Jupiter:115,Saturn:293,Uranus:29,Neptune:16}},planets:{Earth:[{id:"moon",name:"Moon",provisional:!1,code:301,ephem:"DE405/LE405",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:384400,e:.0554,w:318.15,M:135.27,i:5.16,node:125.08,P:27.322,Pw:5.997,Pn:18.6,ra:null,dec:null,tilt:null,radius:1737.4,gm:4902.8,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0}],Mars:[{id:"phobos",name:"Phobos",provisional:!1,code:401,ephem:"MAR099",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:9375,e:.015,w:216.3,M:189.7,i:1.1,node:169.2,P:.3187,Pw:1.1,Pn:2.3,ra:317.7,dec:52.9,tilt:0,radius:11.08,gm:7087e-7,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"deimos",name:"Deimos",provisional:!1,code:402,ephem:"MAR099",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:23457,e:0,w:0,M:205,i:1.8,node:54.3,P:1.2625,Pw:0,Pn:56.2,ra:316.6,dec:53.5,tilt:.9,radius:6.2,gm:962e-7,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0}],Jupiter:[{id:"io",name:"Io",provisional:!1,code:501,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:421800,e:.004,w:49.1,M:330.9,i:0,node:0,P:1.762732,Pw:1.333,Pn:0,ra:268.1,dec:64.5,tilt:0,radius:1821.49,gm:5959.91547,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"europa",name:"Europa",provisional:!1,code:502,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:671100,e:.009,w:45,M:345.4,i:.5,node:184,P:3.525463,Pw:1.394,Pn:30.202,ra:268.1,dec:64.5,tilt:0,radius:1560.8,gm:3202.7121,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"ganymede",name:"Ganymede",provisional:!1,code:503,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:1070400,e:.001,w:198.3,M:324.8,i:.2,node:58.5,P:7.155588,Pw:68.301,Pn:137.812,ra:268.2,dec:64.6,tilt:.1,radius:2631.2,gm:9887.83275,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"callisto",name:"Callisto",provisional:!1,code:504,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:1882700,e:.007,w:43.8,M:87.4,i:.3,node:309.1,P:16.69044,Pw:277.921,Pn:577.264,ra:268.7,dec:64.8,tilt:.4,radius:2410.3,gm:7179.2834,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"amalthea",name:"Amalthea",provisional:!1,code:505,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:181400,e:.003,w:180.1,M:310.6,i:.4,node:282.9,P:.499918,Pw:.196,Pn:.393,ra:268.1,dec:64.5,tilt:0,radius:83.5,gm:.16456,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"thebe",name:"Thebe",provisional:!1,code:514,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:221900,e:.018,w:26.6,M:182.1,i:1.1,node:340.4,P:.676105,Pw:.398,Pn:.797,ra:268.1,dec:64.5,tilt:0,radius:49.3,gm:.03015,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"metis",name:"Metis",provisional:!1,code:516,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:128e3,e:0,w:0,M:166,i:0,node:0,P:.294779,Pw:0,Pn:0,ra:268.1,dec:64.5,tilt:0,radius:21.5,gm:.0025,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"adrastea",name:"Adrastea",provisional:!1,code:515,ephem:"JUP365",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:129e3,e:0,w:0,M:214.5,i:0,node:0,P:.29826,Pw:0,Pn:0,ra:268.1,dec:64.5,tilt:0,radius:8.2,gm:14e-5,radiusKnown:!0,major:!0,texture:!1,hasOrbit:!0},{id:"themisto",name:"Themisto",provisional:!1,code:518,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:7397e3,e:.257,w:236.3,M:289.1,i:44.3,node:202.7,P:129.9681,Pw:626.4,Pn:648.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"leda",name:"Leda",provisional:!1,code:513,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11145200,e:.162,w:271.3,M:232.6,i:28.2,node:216.9,P:240.3264,Pw:194.9,Pn:309.4,ra:null,dec:null,tilt:null,radius:11,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"ersa",name:"Ersa",provisional:!1,code:571,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11399400,e:.117,w:300.7,M:270.8,i:29,node:113.7,P:248.6153,Pw:192.6,Pn:306.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"himalia",name:"Himalia",provisional:!1,code:506,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11439e3,e:.16,w:321.1,M:78.3,i:28.4,node:64.2,P:249.909,Pw:187.4,Pn:297.1,ra:null,dec:null,tilt:null,radius:85,gm:.15155,radiusKnown:!0,major:!1,texture:!1,hasOrbit:!0},{id:"pandia",name:"Pandia",provisional:!1,code:565,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11479600,e:.178,w:188.7,M:158.5,i:28.9,node:249.8,P:251.2319,Pw:187.8,Pn:293.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"lysithea",name:"Lysithea",provisional:!1,code:510,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11699100,e:.117,w:48.3,M:328.5,i:27.7,node:9.2,P:258.5035,Pw:178.9,Pn:290.6,ra:null,dec:null,tilt:null,radius:21,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"elara",name:"Elara",provisional:!1,code:507,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11710700,e:.212,w:129.9,M:346.9,i:27.8,node:112.8,P:258.8861,Pw:173,Pn:270.9,ra:null,dec:null,tilt:null,radius:43,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"dia",name:"Dia",provisional:!1,code:553,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:12257900,e:.232,w:164.1,M:320.9,i:29.1,node:293.9,P:277.2472,Pw:169.8,Pn:258.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"carpo",name:"Carpo",provisional:!1,code:546,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17039500,e:.415,w:90.5,M:336.6,i:53.3,node:52.1,P:454.4,Pw:285.1,Pn:182,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"valetudo",name:"Valetudo",provisional:!1,code:562,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18690100,e:.217,w:316.3,M:90.5,i:34.5,node:291.2,P:522.0743,Pw:106.3,Pn:147.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"euporie",name:"Euporie",provisional:!1,code:534,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19261900,e:.148,w:109.5,M:56.4,i:145.5,node:63.4,P:546.1778,Pw:101,Pn:143.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"eupheme",name:"Eupheme",provisional:!1,code:560,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20763400,e:.234,w:73.6,M:339.8,i:147.9,node:227.5,P:611.316,Pw:85.3,Pn:122.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"mneme",name:"Mneme",provisional:!1,code:540,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20815800,e:.24,w:50.1,M:236.1,i:147.8,node:.9,P:613.6104,Pw:80.1,Pn:114.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"euanthe",name:"Euanthe",provisional:!1,code:533,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20822900,e:.243,w:312.4,M:353.5,i:148.1,node:265.2,P:613.9278,Pw:81.1,Pn:116.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"harpalyke",name:"Harpalyke",provisional:!1,code:522,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20887500,e:.239,w:104.3,M:255.4,i:147.8,node:35.6,P:616.7833,Pw:81.2,Pn:116.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"orthosie",name:"Orthosie",provisional:!1,code:535,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20897800,e:.294,w:244.7,M:161.1,i:144.2,node:212.4,P:617.2347,Pw:89.5,Pn:116.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"helike",name:"Helike",provisional:!1,code:545,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20911400,e:.155,w:305.1,M:45.8,i:154.4,node:94.6,P:617.8625,Pw:73.5,Pn:121.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"praxidike",name:"Praxidike",provisional:!1,code:527,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20931100,e:.245,w:182.5,M:128,i:148.2,node:281.3,P:618.7229,Pw:82.5,Pn:119.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"thelxinoe",name:"Thelxinoe",provisional:!1,code:542,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20972300,e:.229,w:307,M:275.1,i:150.7,node:174.9,P:620.5458,Pw:73.6,Pn:111.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"thyone",name:"Thyone",provisional:!1,code:529,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20972700,e:.235,w:105.1,M:242.5,i:147.6,node:240.8,P:620.5875,Pw:85.5,Pn:122.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"ananke",name:"Ananke",provisional:!1,code:512,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21029500,e:.238,w:78.8,M:271.7,i:147.6,node:13.7,P:623.1097,Pw:80.8,Pn:115.5,ra:null,dec:null,tilt:null,radius:14,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"iocaste",name:"Iocaste",provisional:!1,code:524,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21062300,e:.223,w:91.4,M:182,i:148.7,node:268.9,P:624.5479,Pw:79.2,Pn:116.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"hermippe",name:"Hermippe",provisional:!1,code:530,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21103600,e:.22,w:277.2,M:158.6,i:150.2,node:330.3,P:626.3799,Pw:75.1,Pn:113.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"philophrosyne",name:"Philophrosyne",provisional:!1,code:558,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22600200,e:.221,w:.9,M:88.9,i:146.1,node:234.3,P:694.2042,Pw:75.6,Pn:105.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"pasithee",name:"Pasithee",provisional:!1,code:538,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22840800,e:.274,w:207.9,M:237.8,i:164.5,node:318,P:705.409,Pw:52.6,Pn:91.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"eurydome",name:"Eurydome",provisional:!1,code:532,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22894500,e:.287,w:223.4,M:281.8,i:148.9,node:297.7,P:707.8569,Pw:66.9,Pn:95.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"chaldene",name:"Chaldene",provisional:!1,code:521,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22926300,e:.261,w:231.6,M:275.3,i:164.7,node:134.5,P:709.3625,Pw:47.3,Pn:82.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"isonoe",name:"Isonoe",provisional:!1,code:526,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22976300,e:.249,w:131,M:116.3,i:164.9,node:134.1,P:711.6604,Pw:53.2,Pn:93.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"kallichore",name:"Kallichore",provisional:!1,code:544,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23017100,e:.253,w:352.6,M:66.8,i:164.7,node:23.9,P:713.5931,Pw:49.1,Pn:86.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"erinome",name:"Erinome",provisional:!1,code:525,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23027200,e:.272,w:359.9,M:273.1,i:164.3,node:311.2,P:714.0542,Pw:47.5,Pn:82.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"kale",name:"Kale",provisional:!1,code:537,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23047800,e:.262,w:69.2,M:175.9,i:164.6,node:56.7,P:715.016,Pw:49.1,Pn:85.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"eirene",name:"Eirene",provisional:!1,code:557,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23051300,e:.263,w:86.4,M:336.7,i:164.7,node:180,P:715.191,Pw:50.7,Pn:88.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"aitne",name:"Aitne",provisional:!1,code:531,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23059400,e:.273,w:72.2,M:120.6,i:164.5,node:358.4,P:715.5396,Pw:49.8,Pn:86.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"eukelade",name:"Eukelade",provisional:!1,code:547,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23062400,e:.274,w:290.1,M:234.2,i:164.7,node:200.4,P:715.6868,Pw:48.5,Pn:84.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"arche",name:"Arche",provisional:!1,code:543,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23093200,e:.263,w:172.5,M:34,i:164.5,node:333.3,P:717.1056,Pw:51,Pn:89,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"taygete",name:"Taygete",provisional:!1,code:520,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23103400,e:.257,w:207.7,M:116.5,i:164.7,node:300.8,P:717.5917,Pw:52,Pn:91.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"carme",name:"Carme",provisional:!1,code:511,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23139200,e:.261,w:6.5,M:259.5,i:164.6,node:115.5,P:719.2806,Pw:50.9,Pn:89,ra:null,dec:null,tilt:null,radius:23,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"herse",name:"Herse",provisional:!1,code:550,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23146700,e:.258,w:344.1,M:123.1,i:164.4,node:299.5,P:719.6264,Pw:50.9,Pn:88.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"kalyke",name:"Kalyke",provisional:!1,code:523,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23298e3,e:.261,w:240.5,M:224.9,i:164.7,node:37.7,P:726.7007,Pw:47.5,Pn:83.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"hegemone",name:"Hegemone",provisional:!1,code:539,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23342600,e:.357,w:192.2,M:241.1,i:152.5,node:311.5,P:728.7743,Pw:53.9,Pn:78,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"pasiphae",name:"Pasiphae",provisional:!1,code:508,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23463200,e:.412,w:172.8,M:279.3,i:148.3,node:315.7,P:734.4215,Pw:60.6,Pn:79.2,ra:null,dec:null,tilt:null,radius:30,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"sponde",name:"Sponde",provisional:!1,code:536,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23538700,e:.323,w:56.6,M:177.4,i:149.4,node:109.3,P:737.9542,Pw:58.7,Pn:82.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"megaclite",name:"Megaclite",provisional:!1,code:519,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23640100,e:.421,w:309.9,M:116.1,i:149.9,node:292.2,P:742.7715,Pw:55.6,Pn:74.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"cyllene",name:"Cyllene",provisional:!1,code:548,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:2365e4,e:.421,w:174.6,M:153.3,i:146.8,node:253.6,P:743.2062,Pw:65.9,Pn:83.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"sinope",name:"Sinope",provisional:!1,code:509,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23679300,e:.262,w:354.3,M:157.4,i:157.3,node:308,P:744.5951,Pw:57,Pn:93.1,ra:null,dec:null,tilt:null,radius:19,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"aoede",name:"Aoede",provisional:!1,code:541,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23773100,e:.437,w:43.1,M:207.6,i:155.7,node:156.5,P:749.0708,Pw:52.6,Pn:75,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"autonoe",name:"Autonoe",provisional:!1,code:528,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23785200,e:.326,w:61.2,M:134,i:150.7,node:264.8,P:749.6097,Pw:62.8,Pn:90.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"callirrhoe",name:"Callirrhoe",provisional:!1,code:517,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23789400,e:.29,w:13.5,M:117.9,i:144.9,node:278.2,P:749.791,Pw:70.3,Pn:92.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"kore",name:"Kore",provisional:!1,code:549,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24203300,e:.338,w:135.3,M:40.6,i:141.7,node:324.2,P:769.4229,Pw:71.7,Pn:85.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2011-j-4",name:"S/2011 J 4",provisional:!0,code:55527,ephem:"JUP348",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11104600,e:.128,w:46.2,M:314.6,i:28.5,node:342.4,P:239.0521,Pw:198.7,Pn:317.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2018-j-2",name:"S/2018 J 2",provisional:!0,code:55510,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11419700,e:.152,w:288.6,M:115.5,i:28.3,node:91.8,P:249.275,Pw:187.8,Pn:298.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2011-j-3",name:"S/2011 J 3",provisional:!0,code:55509,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11716800,e:.192,w:134.7,M:359.4,i:27.6,node:123.3,P:259.0875,Pw:174.2,Pn:275.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-17",name:"S/2017 J 17",provisional:!0,code:55541,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11776100,e:.164,w:95,M:244.5,i:29,node:322.4,P:261.066,Pw:182.7,Pn:286.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2018-j-4",name:"S/2018 J 4",provisional:!0,code:55520,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16328500,e:.177,w:285,M:138.3,i:50.2,node:52.1,P:426.2646,Pw:297.2,Pn:239.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-18",name:"S/2003 J 18",provisional:!0,code:555,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20332800,e:.102,w:86.2,M:252.5,i:145.7,node:166.8,P:592.3333,Pw:91.2,Pn:131.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-3",name:"S/2021 J 3",provisional:!0,code:55514,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20776600,e:.239,w:218.6,M:167.9,i:147.9,node:141.7,P:611.8736,Pw:84,Pn:120.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2010-j-2",name:"S/2010 J 2",provisional:!0,code:552,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20786900,e:.244,w:28.8,M:292.5,i:148,node:357.3,P:612.3507,Pw:80.5,Pn:115.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2016-j-1",name:"S/2016 J 1",provisional:!0,code:554,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20796700,e:.245,w:298.5,M:215.3,i:145.1,node:247.7,P:612.7812,Pw:92.6,Pn:125.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-16",name:"S/2003 J 16",provisional:!0,code:55506,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20877500,e:.238,w:55.6,M:298.2,i:147.8,node:5.3,P:616.3444,Pw:83.7,Pn:120.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-2",name:"S/2021 J 2",provisional:!0,code:55513,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20926600,e:.242,w:25.9,M:110.8,i:148.1,node:269.5,P:618.5028,Pw:79.2,Pn:114.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-3",name:"S/2017 J 3",provisional:!0,code:564,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20936500,e:.238,w:105.7,M:235.4,i:147.9,node:27.9,P:618.9653,Pw:77,Pn:110.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-1",name:"S/2021 J 1",provisional:!0,code:55512,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20954700,e:.228,w:20.6,M:129.1,i:150.5,node:241.1,P:619.7687,Pw:78.1,Pn:118.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-12",name:"S/2003 J 12",provisional:!0,code:55505,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20959300,e:.235,w:66.1,M:160.7,i:150,node:54.1,P:619.9611,Pw:73.3,Pn:109.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-7",name:"S/2017 J 7",provisional:!0,code:568,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20960400,e:.235,w:288.7,M:353,i:147.4,node:264.9,P:620.0167,Pw:81.2,Pn:115.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-8",name:"S/2021 J 8",provisional:!0,code:55544,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20978900,e:.243,w:34.6,M:85,i:147.1,node:132,P:620.8486,Pw:86.5,Pn:122.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-2",name:"S/2003 J 2",provisional:!0,code:55501,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20992900,e:.225,w:170.6,M:42.3,i:150.1,node:348.4,P:621.4715,Pw:79.3,Pn:119.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2022-j-3",name:"S/2022 J 3",provisional:!0,code:55523,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21015100,e:.248,w:351.6,M:271.7,i:148.1,node:233.1,P:622.4361,Pw:83.4,Pn:119.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-10",name:"S/2017 J 10",provisional:!0,code:55525,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21075800,e:.209,w:195.3,M:157.7,i:145.1,node:329.6,P:625.1493,Pw:91.1,Pn:125.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2010-j-6",name:"S/2010 J 6",provisional:!0,code:55534,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21489800,e:.297,w:73.2,M:87.8,i:149.9,node:279.1,P:643.6715,Pw:72.1,Pn:104.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-9",name:"S/2017 J 9",provisional:!0,code:570,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21764200,e:.197,w:276.4,M:243.3,i:155.4,node:245.3,P:656.0479,Pw:64.5,Pn:106.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2016-j-3",name:"S/2016 J 3",provisional:!0,code:55518,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22719300,e:.251,w:94.7,M:59.1,i:164.6,node:36.8,P:699.7583,Pw:53.4,Pn:93.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2022-j-1",name:"S/2022 J 1",provisional:!0,code:55521,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22744700,e:.257,w:232.4,M:42.2,i:164.5,node:310.9,P:700.9333,Pw:50.2,Pn:87.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2010-j-4",name:"S/2010 J 4",provisional:!0,code:55532,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22793400,e:.278,w:161.9,M:80.4,i:164.6,node:147.5,P:703.1938,Pw:53,Pn:91.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-8",name:"S/2017 J 8",provisional:!0,code:569,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22819600,e:.259,w:330.5,M:349.4,i:164.8,node:97.3,P:704.4181,Pw:53.9,Pn:94.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-13",name:"S/2017 J 13",provisional:!0,code:55537,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22842700,e:.277,w:338.2,M:26.8,i:164.5,node:115.9,P:705.4972,Pw:50.8,Pn:88,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-6",name:"S/2021 J 6",provisional:!0,code:55517,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22870400,e:.271,w:146.2,M:208.5,i:164.9,node:87.2,P:706.7653,Pw:46.9,Pn:81.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-24",name:"S/2003 J 24",provisional:!0,code:55508,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22882400,e:.263,w:84.1,M:121.6,i:164.6,node:208.7,P:707.3347,Pw:53.4,Pn:93.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2011-j-2",name:"S/2011 J 2",provisional:!0,code:556,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22903400,e:.358,w:262.9,M:297.6,i:151.7,node:24.9,P:708.2931,Pw:59,Pn:84.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-4",name:"S/2003 J 4",provisional:!0,code:55502,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22922300,e:.327,w:208.8,M:216.5,i:148.3,node:175.4,P:709.1229,Pw:69.2,Pn:95.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-18",name:"S/2017 J 18",provisional:!0,code:55542,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22923800,e:.254,w:238.8,M:40.6,i:164.9,node:39.9,P:709.2396,Pw:51.3,Pn:90.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-2",name:"S/2017 J 2",provisional:!0,code:563,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22949600,e:.27,w:153,M:278.2,i:164.5,node:359.4,P:710.4208,Pw:46.7,Pn:81,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-11",name:"S/2017 J 11",provisional:!0,code:55526,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22991300,e:.268,w:25.5,M:236.9,i:164.8,node:134.9,P:712.3826,Pw:52.3,Pn:91.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-16",name:"S/2017 J 16",provisional:!0,code:55540,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23007800,e:.268,w:178.6,M:148.8,i:164.7,node:4.7,P:713.1292,Pw:48.3,Pn:84.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-4",name:"S/2021 J 4",provisional:!0,code:55515,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23019700,e:.265,w:140.5,M:218.9,i:164.6,node:129.9,P:713.7056,Pw:51.5,Pn:89.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2022-j-2",name:"S/2022 J 2",provisional:!0,code:55522,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23073400,e:.263,w:357,M:98.9,i:164.7,node:47.7,P:716.2104,Pw:48.3,Pn:84.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2016-j-4",name:"S/2016 J 4",provisional:!0,code:55519,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23113900,e:.294,w:249.4,M:217.5,i:147.1,node:203.2,P:718.0382,Pw:68.6,Pn:94.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2011-j-1",name:"S/2011 J 1",provisional:!0,code:572,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23120800,e:.269,w:50.4,M:225.4,i:164.7,node:253.5,P:718.4153,Pw:51.7,Pn:90.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-19",name:"S/2003 J 19",provisional:!0,code:561,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23153100,e:.264,w:186.8,M:196.9,i:164.6,node:21.9,P:719.9222,Pw:51.6,Pn:90.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-15",name:"S/2017 J 15",provisional:!0,code:55539,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23170300,e:.232,w:58.1,M:324.6,i:149.2,node:304.1,P:720.6535,Pw:66.1,Pn:97.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2010-j-1",name:"S/2010 J 1",provisional:!0,code:551,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23185600,e:.256,w:175.6,M:183.4,i:164.5,node:284.7,P:721.4257,Pw:51,Pn:89.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-9",name:"S/2003 J 9",provisional:!0,code:55503,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23195100,e:.268,w:288.4,M:359.8,i:164.7,node:46.3,P:721.8792,Pw:51.2,Pn:89.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-5",name:"S/2017 J 5",provisional:!0,code:566,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23202e3,e:.261,w:292.5,M:69.3,i:164.7,node:42.3,P:722.1972,Pw:47.7,Pn:83.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2011-j-6",name:"S/2011 J 6",provisional:!0,code:55535,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23238700,e:.261,w:211.5,M:54.2,i:164.9,node:310.6,P:723.934,Pw:49,Pn:85.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-6",name:"S/2017 J 6",provisional:!0,code:567,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23251200,e:.333,w:15.5,M:146,i:149.6,node:312.8,P:724.4688,Pw:62.4,Pn:87.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2018-j-5",name:"S/2018 J 5",provisional:!0,code:55528,ephem:"JUP348",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23269900,e:.261,w:292.4,M:82.9,i:164.9,node:189.4,P:725.3785,Pw:46.8,Pn:81.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-12",name:"S/2017 J 12",provisional:!0,code:55536,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23270500,e:.257,w:330.7,M:273.2,i:164.8,node:236.7,P:725.3986,Pw:47.5,Pn:83.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-7",name:"S/2021 J 7",provisional:!0,code:55543,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23305900,e:.253,w:13.3,M:293.4,i:149.4,node:286.5,P:727.0104,Pw:66.4,Pn:97.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-10",name:"S/2003 J 10",provisional:!0,code:55504,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23384400,e:.257,w:187.6,M:272.8,i:164.6,node:155.7,P:730.7375,Pw:51,Pn:89.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2018-j-3",name:"S/2018 J 3",provisional:!0,code:55511,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23400200,e:.268,w:177.5,M:279,i:164.9,node:135.7,P:731.4875,Pw:50.1,Pn:87.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-14",name:"S/2017 J 14",provisional:!0,code:55538,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23412500,e:.436,w:150.2,M:100.3,i:142.7,node:294.2,P:732.0424,Pw:69.7,Pn:80.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-j-5",name:"S/2021 J 5",provisional:!0,code:55516,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23414600,e:.272,w:273.4,M:236.5,i:164.9,node:154.4,P:732.1528,Pw:50.6,Pn:88.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2024-j-1",name:"S/2024 J 1",provisional:!0,code:55529,ephem:"JUP348",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23462100,e:.273,w:108.8,M:147.7,i:164.7,node:272.4,P:734.3764,Pw:50,Pn:86.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2011-j-5",name:"S/2011 J 5",provisional:!0,code:55530,ephem:"JUP348",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23527800,e:.251,w:90.5,M:66.6,i:164.6,node:43.7,P:737.4646,Pw:46.6,Pn:82,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2010-j-5",name:"S/2010 J 5",provisional:!0,code:55533,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23581e3,e:.257,w:270.4,M:233.7,i:164.6,node:309.5,P:739.9875,Pw:47.7,Pn:83.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2017-j-1",name:"S/2017 J 1",provisional:!0,code:559,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23739600,e:.321,w:74.7,M:250.1,i:145.6,node:251.8,P:747.4382,Pw:72.8,Pn:95.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2003-j-23",name:"S/2003 J 23",provisional:!0,code:55507,ephem:"JUP347",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23824e3,e:.306,w:256.6,M:140.6,i:144.4,node:30.9,P:751.3993,Pw:75.8,Pn:98.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2010-j-3",name:"S/2010 J 3",provisional:!0,code:55531,ephem:"JUP349",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23862900,e:.313,w:30.2,M:40.1,i:148.3,node:312.4,P:753.2771,Pw:62.1,Pn:86.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0}],Saturn:[{id:"mimas",name:"Mimas",provisional:!1,code:601,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:186e3,e:.02,w:160.4,M:275.3,i:1.6,node:66.2,P:.942422,Pw:.493,Pn:.986,ra:40.6,dec:83.5,tilt:0,radius:198.2,gm:2.50349,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"enceladus",name:"Enceladus",provisional:!1,code:602,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:238400,e:.005,w:119.5,M:57,i:0,node:0,P:1.370218,Pw:2.916,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:252.1,gm:7.21037,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"tethys",name:"Tethys",provisional:!1,code:603,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:295e3,e:.001,w:335.3,M:0,i:1.1,node:273,P:1.887802,Pw:.005,Pn:4.982,ra:40.6,dec:83.5,tilt:0,radius:531.1,gm:41.21353,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"dione",name:"Dione",provisional:!1,code:604,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:377700,e:.002,w:116,M:212,i:0,node:0,P:2.736916,Pw:11.698,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:561.4,gm:73.11607,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"rhea",name:"Rhea",provisional:!1,code:605,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:527200,e:.001,w:44.3,M:31.5,i:.3,node:133.7,P:4.517503,Pw:33.939,Pn:35.775,ra:40.6,dec:83.5,tilt:0,radius:763.5,gm:153.94175,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"titan",name:"Titan",provisional:!1,code:606,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:1221900,e:.029,w:78.3,M:11.7,i:.3,node:78.6,P:15.945448,Pw:346.68,Pn:687.37,ra:36.4,dec:84,tilt:.6,radius:2574.76,gm:8978.1371,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"hyperion",name:"Hyperion",provisional:!1,code:607,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:1481500,e:.105,w:214,M:122.9,i:.6,node:87.1,P:21.276658,Pw:20.843,Pn:257.625,ra:40.2,dec:83.6,tilt:.1,radius:135,gm:.37049,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"iapetus",name:"Iapetus",provisional:!1,code:608,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:3561700,e:.028,w:254.5,M:74.8,i:7.6,node:86.5,P:79.331002,Pw:1662.9,Pn:3130.302,ra:288.7,dec:78.9,tilt:14.8,radius:734.3,gm:120.51511,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"phoebe",name:"Phoebe",provisional:!1,code:609,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:12929400,e:.164,w:240.3,M:308,i:175.2,node:192.7,P:550.30391,Pw:468.321,Pn:741.483,ra:276,dec:67.5,tilt:26.7,radius:106.5,gm:.55479,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"janus",name:"Janus",provisional:!1,code:610,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:151500,e:.007,w:11.1,M:111.7,i:.2,node:159.9,P:.697353,Pw:.24,Pn:.482,ra:40.6,dec:83.5,tilt:0,radius:89.2,gm:.12662,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"epimetheus",name:"Epimetheus",provisional:!1,code:611,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:151400,e:.02,w:96.3,M:197.2,i:.3,node:189.8,P:.697012,Pw:.24,Pn:.482,ra:40.6,dec:83.5,tilt:0,radius:58.2,gm:.03514,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"prometheus",name:"Prometheus",provisional:!1,code:616,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:139400,e:.002,w:341.9,M:135.4,i:0,node:0,P:.615878,Pw:.357,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:43.1,gm:.01071,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"pandora",name:"Pandora",provisional:!1,code:617,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:141700,e:.004,w:217.9,M:123.9,i:0,node:0,P:.631369,Pw:.379,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:40.6,gm:.00926,radiusKnown:!0,major:!0,texture:!1,hasOrbit:!0},{id:"pan",name:"Pan",provisional:!1,code:618,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:133600,e:0,w:0,M:146.6,i:0,node:0,P:.575051,Pw:0,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:14,gm:28e-5,radiusKnown:!0,major:!0,texture:!1,hasOrbit:!0},{id:"atlas",name:"Atlas",provisional:!1,code:615,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:137700,e:.001,w:82.3,M:289.1,i:0,node:0,P:.604602,Pw:.342,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:15.1,gm:37e-5,radiusKnown:!0,major:!0,texture:!1,hasOrbit:!0},{id:"daphnis",name:"Daphnis",provisional:!1,code:635,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:136500,e:0,w:0,M:153.6,i:0,node:0,P:.59408,Pw:0,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:3.8,gm:null,radiusKnown:!1,major:!0,texture:!1,hasOrbit:!0},{id:"aegaeon",name:"Aegaeon",provisional:!1,code:653,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:167500,e:0,w:0,M:4.4,i:0,node:0,P:.808115,Pw:0,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:.3,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"methone",name:"Methone",provisional:!1,code:632,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:194700,e:.002,w:315.5,M:0,i:0,node:0,P:1.009549,Pw:.003,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:1.6,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"anthe",name:"Anthe",provisional:!1,code:649,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:198100,e:.002,w:293.4,M:351.4,i:0,node:0,P:1.038898,Pw:1.19,Pn:0,ra:40.6,dec:83.5,tilt:0,radius:.9,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"pallene",name:"Pallene",provisional:!1,code:633,ephem:"SAT415",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:212300,e:.004,w:194.9,M:2,i:.2,node:304.3,P:1.156059,Pw:.79,Pn:1.582,ra:40.6,dec:83.5,tilt:0,radius:2.2,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"telesto",name:"Telesto",provisional:!1,code:613,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:295e3,e:.001,w:66.2,M:360,i:1.2,node:242.1,P:1.887802,Pw:.005,Pn:4.982,ra:40.6,dec:83.5,tilt:0,radius:12,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"calypso",name:"Calypso",provisional:!1,code:614,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:295e3,e:.001,w:221.6,M:-0,i:1.5,node:326.6,P:1.887803,Pw:.005,Pn:4.983,ra:40.6,dec:83.5,tilt:0,radius:10,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"helene",name:"Helene",provisional:!1,code:612,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:377600,e:.007,w:194.3,M:-64.5,i:.2,node:260.8,P:2.736916,Pw:5.825,Pn:11.707,ra:40.6,dec:83.5,tilt:0,radius:18,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"polydeuces",name:"Polydeuces",provisional:!1,code:634,ephem:"SAT441",frame:"Laplace",epoch:"2000-01-01.5",epochDays:0,a:377600,e:.019,w:94.1,M:359,i:.2,node:167.5,P:2.736916,Pw:5.81,Pn:11.692,ra:40.6,dec:83.5,tilt:0,radius:1.3,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"kiviuq",name:"Kiviuq",provisional:!1,code:624,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11307400,e:.275,w:91.8,M:183.2,i:48,node:352.7,P:448.9076,Pw:1376.4,Pn:1214.7,ra:null,dec:null,tilt:null,radius:8,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"ijiraq",name:"Ijiraq",provisional:!1,code:622,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11344700,e:.293,w:68.6,M:83.4,i:49.2,node:152.5,P:451.1201,Pw:1480.8,Pn:1223,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"paaliaq",name:"Paaliaq",provisional:!1,code:620,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:14997700,e:.378,w:237.6,M:318.2,i:48.5,node:353.2,P:685.7153,Pw:846.2,Pn:704.4,ra:null,dec:null,tilt:null,radius:11,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"skathi",name:"Skathi",provisional:!1,code:627,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15575400,e:.281,w:202.3,M:269.3,i:151.6,node:284.1,P:725.7313,Pw:374.9,Pn:561.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"albiorix",name:"Albiorix",provisional:!1,code:626,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16329200,e:.482,w:62.8,M:155,i:36.8,node:111.1,P:779.0701,Pw:384.4,Pn:434.3,ra:null,dec:null,tilt:null,radius:16,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"bebhionn",name:"Bebhionn",provisional:!1,code:637,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17027300,e:.459,w:5.1,M:128.4,i:38.6,node:197.7,P:829.6437,Pw:409.2,Pn:451,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"erriapus",name:"Erriapus",provisional:!1,code:628,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17506900,e:.475,w:279.8,M:14.3,i:37.1,node:146.2,P:864.9236,Pw:362.1,Pn:407.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"skoll",name:"Skoll",provisional:!1,code:647,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17623400,e:.463,w:186.1,M:181.2,i:159.4,node:294,P:873.5736,Pw:232.4,Pn:337.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"tarqeq",name:"Tarqeq",provisional:!1,code:652,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17751e3,e:.144,w:72.2,M:292.8,i:48.7,node:93.3,P:882.8514,Pw:779.6,Pn:686.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"siarnaq",name:"Siarnaq",provisional:!1,code:629,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17881100,e:.308,w:68.4,M:62.7,i:47.8,node:64,P:892.6799,Pw:680.6,Pn:598.3,ra:null,dec:null,tilt:null,radius:20,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"tarvos",name:"Tarvos",provisional:!1,code:621,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18216600,e:.522,w:282.9,M:64.5,i:37.8,node:95.7,P:917.984,Pw:327.3,Pn:352,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"hyrrokkin",name:"Hyrrokkin",provisional:!1,code:644,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18340900,e:.336,w:264.8,M:214.8,i:149.9,node:40.2,P:927.4569,Pw:296.4,Pn:418,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"greip",name:"Greip",provisional:!1,code:651,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:1838e4,e:.317,w:146.2,M:355.9,i:174.2,node:335.8,P:930.4389,Pw:212.7,Pn:376.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"mundilfari",name:"Mundilfari",provisional:!1,code:625,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18588200,e:.211,w:305.4,M:299,i:167.1,node:79.2,P:946.2903,Pw:227,Pn:414.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"gridr",name:"Gridr",provisional:!1,code:654,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19250600,e:.187,w:271.4,M:197,i:163.9,node:330.8,P:997.3319,Pw:225.9,Pn:407.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"bergelmir",name:"Bergelmir",provisional:!1,code:638,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19268100,e:.145,w:133.9,M:255.7,i:158.8,node:207.9,P:998.6187,Pw:246.1,Pn:430.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"jarnsaxa",name:"Jarnsaxa",provisional:!1,code:650,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19273500,e:.218,w:229.2,M:175.5,i:163,node:9.2,P:999.1271,Pw:232.1,Pn:410.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"narvi",name:"Narvi",provisional:!1,code:631,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19285e3,e:.441,w:177.9,M:111.5,i:142.2,node:179,P:999.9417,Pw:323.7,Pn:367.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"suttungr",name:"Suttungr",provisional:!1,code:623,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19391900,e:.116,w:65,M:171,i:175.7,node:253.2,P:1008.2451,Pw:205,Pn:401.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"hati",name:"Hati",provisional:!1,code:643,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19695e3,e:.372,w:10.4,M:270.6,i:165.4,node:316.3,P:1032.0236,Pw:199,Pn:325.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"eggther",name:"Eggther",provisional:!1,code:659,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19844600,e:.157,w:130.1,M:111.7,i:165,node:84.5,P:1043.8035,Pw:218.9,Pn:403,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"farbauti",name:"Farbauti",provisional:!1,code:640,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20290700,e:.249,w:343.6,M:9,i:156.2,node:138,P:1079.1243,Pw:230.5,Pn:374.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"thrymr",name:"Thrymr",provisional:!1,code:630,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20330500,e:.467,w:92.2,M:216.2,i:175,node:247.3,P:1082.2292,Pw:166.6,Pn:263.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"bestla",name:"Bestla",provisional:!1,code:639,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20337800,e:.486,w:85.6,M:33.1,i:138.3,node:283,P:1082.9444,Pw:333.3,Pn:333.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"angrboda",name:"Angrboda",provisional:!1,code:655,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20591500,e:.216,w:104.2,M:263,i:177.7,node:279.1,P:1103.1986,Pw:190.8,Pn:360.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"aegir",name:"Aegir",provisional:!1,code:636,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20664400,e:.255,w:244.7,M:23.5,i:166.1,node:181.9,P:1109.1278,Pw:196.6,Pn:348.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"beli",name:"Beli",provisional:!1,code:661,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20703700,e:.087,w:263.5,M:191.7,i:158.9,node:258.7,P:1112.2687,Pw:220.2,Pn:392.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"gerd",name:"Gerd",provisional:!1,code:657,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20947500,e:.517,w:307.2,M:49.5,i:174.4,node:260.4,P:1131.9062,Pw:147.3,Pn:222.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"gunnlod",name:"Gunnlod",provisional:!1,code:662,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21141800,e:.251,w:24.7,M:311.4,i:160.4,node:293.3,P:1147.7354,Pw:210,Pn:356.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"skrymir",name:"Skrymir",provisional:!1,code:656,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21447400,e:.437,w:68.1,M:68.9,i:175.6,node:177.7,P:1172.7215,Pw:152.5,Pn:247.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"alvaldi",name:"Alvaldi",provisional:!1,code:665,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21993800,e:.238,w:188.1,M:38.3,i:177.4,node:321.8,P:1217.8042,Pw:171.9,Pn:320.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"kari",name:"Kari",provisional:!1,code:645,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22032100,e:.469,w:160.2,M:83.1,i:153,node:288.3,P:1220.9757,Pw:196.7,Pn:264.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"geirrod",name:"Geirrod",provisional:!1,code:666,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22259400,e:.539,w:349.6,M:202.2,i:154.4,node:127.9,P:1240.0465,Pw:177.2,Pn:229.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"fenrir",name:"Fenrir",provisional:!1,code:641,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22330800,e:.137,w:114.5,M:38.6,i:164.5,node:234.6,P:1245.9215,Pw:189.4,Pn:350.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"surtur",name:"Surtur",provisional:!1,code:648,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22748e3,e:.448,w:314.4,M:9.9,i:168.4,node:255.3,P:1281.1396,Pw:142,Pn:222.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"loge",name:"Loge",provisional:!1,code:646,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22919200,e:.191,w:20.5,M:32.1,i:168.1,node:333,P:1295.5243,Pw:161.8,Pn:299.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"ymir",name:"Ymir",provisional:!1,code:619,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22955600,e:.338,w:45.3,M:167.5,i:172.3,node:204.5,P:1298.6819,Pw:154.5,Pn:267.8,ra:null,dec:null,tilt:null,radius:9,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"thiazzi",name:"Thiazzi",provisional:!1,code:663,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23577500,e:.511,w:303.2,M:334.7,i:158.8,node:73.1,P:1351.8319,Pw:144.9,Pn:201.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"fornjot",name:"Fornjot",provisional:!1,code:642,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24936800,e:.213,w:321.9,M:53.5,i:170,node:269.3,P:1470.3618,Pw:150.5,Pn:278.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2009-s-2",name:"S/2009 S 2",provisional:!0,code:65304,ephem:"SAT480",frame:"equatorial",epoch:"2009-02-26.03",epochDays:3343.53,a:117061,e:0,w:0,M:293.4,i:0,node:0,P:.473026,Pw:0,Pn:0,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-1",name:"S/2023 S 1",provisional:!0,code:65236,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11205400,e:.386,w:296.8,M:263.4,i:48.8,node:159.6,P:442.8632,Pw:1336.6,Pn:1092.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-1",name:"S/2019 S 1",provisional:!0,code:65093,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11245400,e:.383,w:86.6,M:36.5,i:49.5,node:185.6,P:445.1701,Pw:1402.9,Pn:1111.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-54",name:"S/2004 S 54",provisional:!0,code:65158,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11277500,e:.373,w:108.4,M:69.3,i:48.1,node:80.2,P:447.141,Pw:1279.3,Pn:1085.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-56",name:"S/2023 S 56",provisional:!0,code:65295,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11287500,e:.358,w:89.8,M:341.9,i:45.4,node:271,P:447.7458,Pw:1103.1,Pn:1051.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-55",name:"S/2004 S 55",provisional:!0,code:65159,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11294700,e:.26,w:80,M:59.6,i:48.9,node:196.6,P:448.1618,Pw:1490.5,Pn:1261.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-11",name:"S/2020 S 11",provisional:!0,code:65202,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11295600,e:.372,w:110.4,M:95.9,i:48.2,node:94.2,P:448.2111,Pw:1293.2,Pn:1093,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-22",name:"S/2019 S 22",provisional:!0,code:65179,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11305100,e:.369,w:100.5,M:223,i:47.3,node:21.1,P:448.775,Pw:1223.6,Pn:1073.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-49",name:"S/2020 S 49",provisional:!0,code:65297,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11305900,e:.373,w:98.2,M:313.4,i:48,node:121.9,P:448.8382,Pw:1271.3,Pn:1083.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-2",name:"S/2023 S 2",provisional:!0,code:65237,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11309900,e:.339,w:117.3,M:257.2,i:45.7,node:253.8,P:449.0535,Pw:1136.4,Pn:1079.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-23",name:"S/2019 S 23",provisional:!0,code:65180,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11310200,e:.255,w:81.5,M:1,i:48.7,node:356.3,P:449.0806,Pw:1460.7,Pn:1253.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-12",name:"S/2020 S 12",provisional:!0,code:65203,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11314500,e:.26,w:81.2,M:350.8,i:50.8,node:70.5,P:449.3271,Pw:1707.3,Pn:1306.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2005-s-4",name:"S/2005 S 4",provisional:!0,code:65129,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11324500,e:.315,w:107.1,M:247.1,i:48,node:169.4,P:449.925,Pw:1334.1,Pn:1161.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-25",name:"S/2019 S 25",provisional:!0,code:65182,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11329400,e:.271,w:73.9,M:358.9,i:48.1,node:213.7,P:450.2181,Pw:1381.7,Pn:1214.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-1",name:"S/2020 S 1",provisional:!0,code:65096,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11338600,e:.337,w:73.2,M:2.1,i:48.2,node:161.7,P:450.7722,Pw:1327.3,Pn:1136.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-48",name:"S/2020 S 48",provisional:!0,code:65289,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11355100,e:.373,w:114.9,M:21.9,i:45.9,node:253.5,P:451.7528,Pw:1110.6,Pn:1030.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-24",name:"S/2019 S 24",provisional:!0,code:65181,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11360500,e:.345,w:74.7,M:79.3,i:46.7,node:205.3,P:452.0743,Pw:1199.1,Pn:1090,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-10",name:"S/2007 S 10",provisional:!0,code:65177,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11364900,e:.367,w:94.2,M:23.6,i:45.8,node:287.1,P:452.3576,Pw:1105,Pn:1033.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-26",name:"S/2019 S 26",provisional:!0,code:65183,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11390900,e:.365,w:111.3,M:164.1,i:48.1,node:119.7,P:453.8882,Pw:1268.7,Pn:1078,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-13",name:"S/2020 S 13",provisional:!0,code:65204,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11415600,e:.373,w:96.4,M:230.4,i:48,node:41.6,P:455.3875,Pw:1248.6,Pn:1064.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-50",name:"S/2023 S 50",provisional:!0,code:65285,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11656500,e:.263,w:326.3,M:79.8,i:166.1,node:29,P:469.8201,Pw:461.2,Pn:813.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-6",name:"S/2023 S 6",provisional:!0,code:65241,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:11953100,e:.336,w:103.7,M:133.4,i:47.4,node:54.4,P:487.909,Pw:1170.5,Pn:1036.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-7",name:"S/2023 S 7",provisional:!0,code:65242,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:12133700,e:.284,w:102.5,M:102.3,i:44.7,node:289.7,P:499.0097,Pw:1009.6,Pn:1016.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-38",name:"S/2023 S 38",provisional:!0,code:65273,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:12823500,e:.909,w:241.2,M:244.7,i:149.2,node:63.4,P:546.3146,Pw:280.4,Pn:256.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-9",name:"S/2023 S 9",provisional:!0,code:65244,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:13167500,e:.141,w:209.8,M:285.2,i:172.2,node:324.8,P:564.1139,Pw:375.5,Pn:722.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-20",name:"S/2006 S 20",provisional:!0,code:65157,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:13193700,e:.206,w:77.4,M:153.1,i:173.1,node:60.9,P:565.7889,Pw:370.8,Pn:697,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-56",name:"S/2004 S 56",provisional:!0,code:65160,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:13670200,e:.339,w:96.4,M:165.7,i:161.6,node:343.2,P:596.6938,Pw:366.9,Pn:596.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-8",name:"S/2023 S 8",provisional:!0,code:65243,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:14018800,e:.122,w:278.8,M:149.6,i:166.9,node:240.1,P:619.691,Pw:359.4,Pn:678.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-62",name:"S/2023 S 62",provisional:!0,code:65302,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:14025900,e:.467,w:206.6,M:241.3,i:155.6,node:355.8,P:620.1486,Pw:354.8,Pn:493.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-11",name:"S/2023 S 11",provisional:!0,code:65246,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:14046100,e:.3,w:76.1,M:334.2,i:170.9,node:193,P:621.4931,Pw:328.3,Pn:580.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-9",name:"S/2006 S 9",provisional:!0,code:65100,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:14406700,e:.249,w:341.9,M:65.2,i:173,node:36,P:645.5771,Pw:321.4,Pn:590.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-21",name:"S/2006 S 21",provisional:!0,code:65168,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:14976500,e:.204,w:157.4,M:40.7,i:169.8,node:328.3,P:684.2764,Pw:308.9,Pn:573.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-22",name:"S/2006 S 22",provisional:!0,code:65169,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15109500,e:.246,w:71.7,M:254.1,i:172,node:231.1,P:693.4146,Pw:301.9,Pn:553.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-13",name:"S/2023 S 13",provisional:!0,code:65248,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15193e3,e:.179,w:107.5,M:173.9,i:168.5,node:134.2,P:699.1799,Pw:313.7,Pn:585.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-10",name:"S/2023 S 10",provisional:!0,code:65245,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15500200,e:.302,w:124.7,M:70.9,i:163,node:308.1,P:720.4931,Pw:302.7,Pn:510.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-12",name:"S/2023 S 12",provisional:!0,code:65247,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15805900,e:.601,w:182.5,M:339.7,i:168.8,node:301,P:741.9167,Pw:215.8,Pn:297.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-5",name:"S/2007 S 5",provisional:!0,code:65101,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15835600,e:.104,w:44.4,M:23.2,i:158.4,node:128.9,P:744.0056,Pw:337.2,Pn:594.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-7",name:"S/2007 S 7",provisional:!0,code:65130,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15931600,e:.217,w:149.6,M:63.4,i:169.3,node:3.8,P:750.7958,Pw:282.6,Pn:520.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-2",name:"S/2007 S 2",provisional:!0,code:65091,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15939100,e:.232,w:46.4,M:10,i:174,node:107.3,P:751.3306,Pw:275.8,Pn:513.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-37",name:"S/2004 S 37",provisional:!0,code:65082,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:15956300,e:.448,w:72.4,M:187.6,i:158.2,node:135.3,P:752.5465,Pw:284.6,Pn:413.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-47",name:"S/2004 S 47",provisional:!0,code:65123,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16050700,e:.291,w:295.4,M:25.2,i:160.9,node:294.8,P:759.2201,Pw:297.7,Pn:496.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-40",name:"S/2004 S 40",provisional:!0,code:65098,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16075600,e:.297,w:127.5,M:291.4,i:169.2,node:37.9,P:760.9993,Pw:266.8,Pn:469.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-14",name:"S/2020 S 14",provisional:!0,code:65205,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16186200,e:.313,w:54.7,M:209.3,i:161.7,node:355.4,P:768.8625,Pw:285.5,Pn:472.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-27",name:"S/2019 S 27",provisional:!0,code:65184,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16267e3,e:.42,w:97.2,M:152.1,i:162.1,node:115.1,P:774.6333,Pw:264.9,Pn:407.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-2",name:"S/2019 S 2",provisional:!0,code:65094,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16560300,e:.279,w:103.2,M:185.1,i:173.3,node:95.3,P:795.6722,Pw:256.9,Pn:464.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-15",name:"S/2020 S 15",provisional:!0,code:65206,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16729200,e:.462,w:275.8,M:141.7,i:37.1,node:338.2,P:807.8243,Pw:394.2,Pn:448.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-14",name:"S/2023 S 14",provisional:!0,code:65249,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16853e3,e:.497,w:351.4,M:62.7,i:171.6,node:291.7,P:816.8618,Pw:219.4,Pn:335,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-55",name:"S/2023 S 55",provisional:!0,code:65294,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16875100,e:.491,w:60.8,M:68.8,i:35.9,node:191.1,P:818.5125,Pw:360.7,Pn:412.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-16",name:"S/2020 S 16",provisional:!0,code:65207,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:16963400,e:.405,w:73.1,M:185.2,i:167.3,node:268.6,P:824.9229,Pw:243,Pn:392.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-16",name:"S/2023 S 16",provisional:!0,code:65251,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17005300,e:.27,w:116.9,M:80,i:162.6,node:270.6,P:827.9111,Pw:273,Pn:467.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-8",name:"S/2007 S 8",provisional:!0,code:65131,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17048900,e:.49,w:258.7,M:6.3,i:36.2,node:202.2,P:831.2111,Pw:354.7,Pn:403.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-29",name:"S/2004 S 29",provisional:!0,code:660,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17063900,e:.485,w:309.5,M:244.1,i:38.6,node:157.9,P:832.2736,Pw:382.2,Pn:414.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-3",name:"S/2019 S 3",provisional:!0,code:65095,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17077400,e:.248,w:129.2,M:150.3,i:166.9,node:243.9,P:833.1917,Pw:261.1,Pn:466.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-17",name:"S/2020 S 17",provisional:!0,code:65208,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17094200,e:.378,w:287.2,M:359,i:148.9,node:210.9,P:834.4472,Pw:330.3,Pn:446.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-53",name:"S/2023 S 53",provisional:!0,code:65292,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17181100,e:.103,w:55,M:179,i:171.2,node:314.6,P:840.8181,Pw:253.7,Pn:491.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-58",name:"S/2023 S 58",provisional:!0,code:65298,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17206e3,e:.093,w:70.6,M:175.6,i:169.6,node:119.3,P:842.6812,Pw:263.2,Pn:507.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-20",name:"S/2023 S 20",provisional:!0,code:65255,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17261e3,e:.442,w:322.1,M:200.6,i:136.5,node:112.7,P:846.7653,Pw:490.3,Pn:476.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-29",name:"S/2019 S 29",provisional:!0,code:65186,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17353900,e:.441,w:332.7,M:133.8,i:37.7,node:306.9,P:853.6229,Pw:377.4,Pn:429.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-18",name:"S/2023 S 18",provisional:!0,code:65253,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17381700,e:.448,w:280,M:169.7,i:36.7,node:78.1,P:855.6535,Pw:373,Pn:432.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-17",name:"S/2023 S 17",provisional:!0,code:65252,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17385300,e:.498,w:246.7,M:128.1,i:35.9,node:240.7,P:855.9354,Pw:332.5,Pn:378,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-7",name:"S/2020 S 7",provisional:!0,code:65132,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17394e3,e:.5,w:298.8,M:215.8,i:161.4,node:175.7,P:856.534,Pw:226.8,Pn:325.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-11",name:"S/2007 S 11",provisional:!0,code:65178,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17434400,e:.499,w:348.9,M:233.9,i:35.5,node:53.9,P:859.5264,Pw:342.1,Pn:392.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-54",name:"S/2023 S 54",provisional:!0,code:65293,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17485100,e:.48,w:60.4,M:48.2,i:37.8,node:120.8,P:863.3486,Pw:353.9,Pn:391.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-60",name:"S/2023 S 60",provisional:!0,code:65300,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17493700,e:.206,w:258.1,M:93.9,i:170.7,node:81.3,P:863.9632,Pw:243,Pn:452.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-28",name:"S/2019 S 28",provisional:!0,code:65185,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17496e3,e:.199,w:95.6,M:307.9,i:158.4,node:268.3,P:864.0938,Pw:285.1,Pn:486.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-31",name:"S/2004 S 31",provisional:!0,code:65067,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17497100,e:.159,w:253.9,M:261.8,i:48,node:82.5,P:863.9229,Pw:777,Pn:705.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-19",name:"S/2023 S 19",provisional:!0,code:65254,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17590300,e:.092,w:205.4,M:325.5,i:48.2,node:50.1,P:870.9229,Pw:778.5,Pn:709.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-3",name:"S/2023 S 3",provisional:!0,code:65238,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17646400,e:.178,w:264,M:272.6,i:46.9,node:93.7,P:875.0007,Pw:688.6,Pn:657.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-30",name:"S/2019 S 30",provisional:!0,code:65187,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17709900,e:.107,w:5.3,M:187.8,i:168.3,node:356.8,P:879.9708,Pw:254.2,Pn:485.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-19",name:"S/2020 S 19",provisional:!0,code:65210,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17726700,e:.159,w:65.5,M:80.4,i:48.1,node:56.1,P:881.0431,Pw:762.4,Pn:689.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-31",name:"S/2019 S 31",provisional:!0,code:65188,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17739100,e:.488,w:37.8,M:35.2,i:39.8,node:173.7,P:882.241,Pw:373.9,Pn:392.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-21",name:"S/2023 S 21",provisional:!0,code:65256,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17755400,e:.077,w:341.9,M:38.7,i:157.3,node:124.2,P:883.3083,Pw:291.9,Pn:511.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-4",name:"S/2023 S 4",provisional:!0,code:65239,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17764600,e:.276,w:9.5,M:123.9,i:170,node:264.4,P:884.1111,Pw:235,Pn:420.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-18",name:"S/2020 S 18",provisional:!0,code:65209,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17777900,e:.18,w:165.9,M:218.7,i:168.9,node:204,P:885.1153,Pw:247.4,Pn:462.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-14",name:"S/2019 S 14",provisional:!0,code:65133,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17852800,e:.172,w:303.2,M:240.9,i:46.2,node:149.6,P:890.5868,Pw:649.3,Pn:639.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-2",name:"S/2020 S 2",provisional:!0,code:65097,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17869e3,e:.152,w:130.7,M:19.2,i:170.7,node:96.2,P:891.8576,Pw:240.2,Pn:457.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-4",name:"S/2019 S 4",provisional:!0,code:65103,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17951900,e:.408,w:247,M:217.8,i:170.1,node:301.4,P:898.0889,Pw:212.9,Pn:347.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-32",name:"S/2019 S 32",provisional:!0,code:65189,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17960500,e:.276,w:281.4,M:20.1,i:46.2,node:218.1,P:898.7083,Pw:610.4,Pn:581.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-20",name:"S/2020 S 20",provisional:!0,code:65211,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:17997300,e:.133,w:230.5,M:330,i:169.8,node:92.9,P:901.525,Pw:238.2,Pn:455.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-3",name:"S/2020 S 3",provisional:!0,code:65102,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18056800,e:.142,w:317.6,M:135.8,i:46,node:216.8,P:905.841,Pw:640.2,Pn:639.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-61",name:"S/2023 S 61",provisional:!0,code:65301,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18067700,e:.557,w:37.7,M:75.3,i:158,node:303.7,P:906.8486,Pw:214.9,Pn:285.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-41",name:"S/2004 S 41",provisional:!0,code:65104,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18095400,e:.301,w:232.6,M:343.6,i:165.7,node:43.6,P:908.8924,Pw:230.2,Pn:396,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2005-s-6",name:"S/2005 S 6",provisional:!0,code:65166,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18107300,e:.084,w:77.4,M:163.4,i:47.7,node:166.5,P:909.5785,Pw:719.1,Pn:673.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-57",name:"S/2004 S 57",provisional:!0,code:65161,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18150500,e:.263,w:60.9,M:202.7,i:167.9,node:39.1,P:913.0736,Pw:230.2,Pn:410.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-6",name:"S/2019 S 6",provisional:!0,code:65116,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18205600,e:.12,w:286.9,M:185.7,i:46.4,node:154.2,P:917.1056,Pw:654,Pn:647,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-24",name:"S/2006 S 24",provisional:!0,code:65171,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18210700,e:.352,w:39.8,M:10.3,i:165.9,node:204.8,P:917.559,Pw:229.6,Pn:382.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-4",name:"S/2020 S 4",provisional:!0,code:65105,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18236400,e:.496,w:157.7,M:178.7,i:40.1,node:67.8,P:919.5174,Pw:357.8,Pn:371.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-30",name:"S/2023 S 30",provisional:!0,code:65265,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18238300,e:.493,w:191.3,M:2.7,i:142.4,node:250,P:919.7139,Pw:330.6,Pn:364.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-42",name:"S/2004 S 42",provisional:!0,code:65108,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18240700,e:.158,w:107.2,M:325.2,i:165.7,node:3.9,P:919.8847,Pw:242.5,Pn:448.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-15",name:"S/2023 S 15",provisional:!0,code:65250,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18241300,e:.549,w:123.2,M:159.7,i:161.9,node:276.6,P:919.9347,Pw:196.5,Pn:271.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-58",name:"S/2004 S 58",provisional:!0,code:65162,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18254500,e:.249,w:120,M:180.1,i:45.7,node:284.5,P:920.8035,Pw:592.2,Pn:582.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-23",name:"S/2006 S 23",provisional:!0,code:65170,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18269700,e:.19,w:72.5,M:309.9,i:43.8,node:257.1,P:921.8632,Pw:555.2,Pn:598.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-24",name:"S/2023 S 24",provisional:!0,code:65259,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18351800,e:.374,w:319.7,M:54.4,i:169.7,node:1.4,P:928.2451,Pw:214.2,Pn:358,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-5",name:"S/2020 S 5",provisional:!0,code:65106,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18391e3,e:.22,w:285.7,M:232,i:48.2,node:214.9,P:931.1889,Pw:686.8,Pn:610.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-34",name:"S/2019 S 34",provisional:!0,code:65191,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18446800,e:.536,w:226.7,M:78.5,i:37.6,node:169.4,P:935.4472,Pw:322.1,Pn:344.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-13",name:"S/2004 S 13",provisional:!0,code:65087,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18453700,e:.265,w:355.4,M:51.9,i:169,node:217.8,P:936.0889,Pw:221.3,Pn:396.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-63",name:"S/2023 S 63",provisional:!0,code:65303,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18482600,e:.266,w:299.9,M:225.6,i:165,node:101.8,P:938.2549,Pw:231,Pn:403.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2005-s-7",name:"S/2005 S 7",provisional:!0,code:65167,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18502500,e:.565,w:132.7,M:181.1,i:34.6,node:269.8,P:939.7451,Pw:274.9,Pn:305.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-6",name:"S/2007 S 6",provisional:!0,code:65107,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18545e3,e:.168,w:19.2,M:347.8,i:166.5,node:324.1,P:942.9785,Pw:230.6,Pn:427.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-35",name:"S/2019 S 35",provisional:!0,code:65192,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18557800,e:.577,w:181.1,M:259,i:157.3,node:63.3,P:943.9993,Pw:200.7,Pn:260.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-25",name:"S/2006 S 25",provisional:!0,code:65172,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18572400,e:.303,w:130.1,M:348.5,i:158.8,node:277.4,P:945.0681,Pw:245.1,Pn:397,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-22",name:"S/2023 S 22",provisional:!0,code:65257,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18577500,e:.182,w:266.5,M:4.2,i:47.5,node:121.8,P:945.3701,Pw:669.1,Pn:620.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-26",name:"S/2006 S 26",provisional:!0,code:65173,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18619300,e:.248,w:2.5,M:201,i:171.9,node:147.8,P:948.6722,Pw:219.7,Pn:402.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-33",name:"S/2019 S 33",provisional:!0,code:65190,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18696100,e:.289,w:46.9,M:245.6,i:170.4,node:186.4,P:954.534,Pw:209,Pn:371.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-1",name:"S/2006 S 1",provisional:!0,code:65089,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18746300,e:.105,w:159.7,M:86.3,i:156.1,node:333.6,P:958.3236,Pw:278.3,Pn:477.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-23",name:"S/2023 S 23",provisional:!0,code:65258,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18783700,e:.35,w:91.2,M:81.8,i:164.8,node:187,P:961.2236,Pw:223.2,Pn:369.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-21",name:"S/2020 S 21",provisional:!0,code:65212,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18862100,e:.307,w:188,M:95.5,i:169.9,node:328.3,P:967.2604,Pw:210.6,Pn:369.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-46",name:"S/2020 S 46",provisional:!0,code:65287,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18892100,e:.207,w:331.2,M:16,i:167.3,node:323.4,P:969.5965,Pw:224.9,Pn:411.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-43",name:"S/2004 S 43",provisional:!0,code:65111,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18935700,e:.432,w:234,M:14.5,i:171.1,node:191.9,P:972.8528,Pw:196.2,Pn:315.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-10",name:"S/2006 S 10",provisional:!0,code:65109,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:18979900,e:.151,w:79.7,M:173.5,i:161.6,node:350.8,P:976.3438,Pw:246.2,Pn:442.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-5",name:"S/2019 S 5",provisional:!0,code:65110,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19090100,e:.216,w:321.5,M:59.4,i:158.8,node:271.1,P:984.8722,Pw:249.9,Pn:424.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-25",name:"S/2023 S 25",provisional:!0,code:65260,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19136600,e:.281,w:293.8,M:186.2,i:166.4,node:216.6,P:988.5278,Pw:210.2,Pn:367.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-59",name:"S/2004 S 59",provisional:!0,code:65163,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19170700,e:.262,w:222.1,M:282.6,i:167.3,node:125.2,P:991.1819,Pw:216.8,Pn:385.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-27",name:"S/2006 S 27",provisional:!0,code:65174,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19205700,e:.14,w:91.6,M:6.1,i:170.5,node:3.7,P:993.7889,Pw:219.7,Pn:420.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-44",name:"S/2023 S 44",provisional:!0,code:65279,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19292400,e:.434,w:166.3,M:232.9,i:167.4,node:179.9,P:1000.4722,Pw:191.2,Pn:301.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-22",name:"S/2020 S 22",provisional:!0,code:65213,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19443e3,e:.059,w:38.4,M:128.8,i:161.3,node:271.4,P:1012.241,Pw:240.6,Pn:440.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-44",name:"S/2004 S 44",provisional:!0,code:65112,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19515400,e:.129,w:176.4,M:292.8,i:167.7,node:39.5,P:1017.9146,Pw:219.2,Pn:414.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-60",name:"S/2004 S 60",provisional:!0,code:65164,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19517e3,e:.28,w:264.3,M:357.6,i:173.8,node:321.7,P:1018.1285,Pw:193.8,Pn:350.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-12",name:"S/2006 S 12",provisional:!0,code:65115,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19570300,e:.542,w:78.1,M:249.6,i:38.6,node:155.1,P:1022.2868,Pw:292.1,Pn:304.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-3",name:"S/2007 S 3",provisional:!0,code:65092,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19614400,e:.15,w:323.1,M:304.5,i:173.8,node:99.3,P:1025.6986,Pw:206.2,Pn:397.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-45",name:"S/2004 S 45",provisional:!0,code:65113,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19693700,e:.551,w:350.6,M:75.7,i:154,node:306,P:1031.8604,Pw:210.7,Pn:269.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-17",name:"S/2004 S 17",provisional:!0,code:65088,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19699e3,e:.162,w:184.5,M:227.6,i:167.9,node:12.5,P:1032.3694,Pw:208.4,Pn:390.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-11",name:"S/2006 S 11",provisional:!0,code:65114,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19711900,e:.143,w:159.9,M:353.1,i:174.1,node:254.4,P:1033.3521,Pw:199.2,Pn:385.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-12",name:"S/2004 S 12",provisional:!0,code:65086,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19801e3,e:.337,w:88.1,M:10.9,i:164.7,node:306,P:1040.3896,Pw:199,Pn:331.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-23",name:"S/2020 S 23",provisional:!0,code:65214,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19801500,e:.089,w:61.5,M:65.1,i:165,node:153.6,P:1040.3757,Pw:218.2,Pn:410,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-27",name:"S/2023 S 27",provisional:!0,code:65262,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19820100,e:.652,w:117,M:91.2,i:151.1,node:306.6,P:1041.8521,Pw:192.5,Pn:218.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-28",name:"S/2023 S 28",provisional:!0,code:65263,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19881e3,e:.575,w:2.3,M:189.6,i:168.7,node:59.6,P:1046.5556,Pw:159.7,Pn:225.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-37",name:"S/2023 S 37",provisional:!0,code:65272,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19889800,e:.215,w:241.2,M:244.7,i:172.3,node:63.4,P:1047.3903,Pw:204.5,Pn:381.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-26",name:"S/2023 S 26",provisional:!0,code:65261,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19894300,e:.306,w:108.2,M:132.2,i:163.9,node:147.4,P:1047.7618,Pw:204.1,Pn:345.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-36",name:"S/2019 S 36",provisional:!0,code:65193,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19903200,e:.161,w:278.1,M:145.8,i:166.9,node:353.4,P:1048.4188,Pw:215.1,Pn:400.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-13",name:"S/2006 S 13",provisional:!0,code:65117,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19953300,e:.313,w:254.7,M:248.5,i:162,node:44.4,P:1052.316,Pw:216.5,Pn:359.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-37",name:"S/2019 S 37",provisional:!0,code:65194,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:19996900,e:.404,w:355.3,M:135.8,i:149.9,node:273.4,P:1055.7771,Pw:256.7,Pn:346.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-48",name:"S/2023 S 48",provisional:!0,code:65283,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20029200,e:.022,w:108.2,M:315.6,i:169.7,node:338.7,P:1058.3493,Pw:212.7,Pn:414.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-29",name:"S/2023 S 29",provisional:!0,code:65264,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20042400,e:.141,w:47,M:162.8,i:172.2,node:227.4,P:1059.4208,Pw:198.7,Pn:382.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-59",name:"S/2023 S 59",provisional:!0,code:65299,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20064e3,e:.467,w:10.5,M:66.5,i:169.5,node:337.9,P:1061.041,Pw:177.6,Pn:275.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2007-s-9",name:"S/2007 S 9",provisional:!0,code:65153,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20174600,e:.36,w:125.3,M:240.3,i:159.3,node:269.4,P:1069.8069,Pw:212.2,Pn:332.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-7",name:"S/2019 S 7",provisional:!0,code:65118,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20185100,e:.233,w:6.3,M:336,i:174.2,node:226.6,P:1070.8007,Pw:197.4,Pn:367.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-8",name:"S/2019 S 8",provisional:!0,code:65119,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20287400,e:.311,w:144.6,M:31.8,i:172.8,node:168.6,P:1078.8604,Pw:187.1,Pn:330.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-9",name:"S/2019 S 9",provisional:!0,code:65120,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20359700,e:.433,w:316.4,M:244.7,i:159.5,node:114.2,P:1084.6194,Pw:189.5,Pn:282.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-32",name:"S/2023 S 32",provisional:!0,code:65267,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20454400,e:.037,w:90.3,M:30,i:169.8,node:195.2,P:1092.2417,Pw:205.3,Pn:400.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-46",name:"S/2004 S 46",provisional:!0,code:65121,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20513800,e:.249,w:298.1,M:209.2,i:177.2,node:281.1,P:1096.9882,Pw:187.8,Pn:348.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-57",name:"S/2023 S 57",provisional:!0,code:65296,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20536100,e:.245,w:183.5,M:318,i:168,node:86.3,P:1098.8285,Pw:199.6,Pn:360,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-24",name:"S/2020 S 24",provisional:!0,code:65215,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20618300,e:.23,w:114.8,M:301.4,i:159.6,node:42.2,P:1105.4083,Pw:217.4,Pn:370.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-11",name:"S/2019 S 11",provisional:!0,code:65124,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20664200,e:.513,w:28.2,M:190.5,i:144.6,node:327.6,P:1109.1097,Pw:245.7,Pn:279.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-10",name:"S/2019 S 10",provisional:!0,code:65122,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20700300,e:.248,w:352.9,M:149.5,i:163.9,node:274.7,P:1111.9924,Pw:204.4,Pn:358.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-31",name:"S/2023 S 31",provisional:!0,code:65266,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20729200,e:.182,w:240.9,M:308.7,i:163,node:261.1,P:1114.2889,Pw:212.9,Pn:382.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-25",name:"S/2020 S 25",provisional:!0,code:65216,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20763700,e:.316,w:329,M:318.1,i:171.8,node:242.2,P:1117.0889,Pw:174,Pn:305.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-34",name:"S/2023 S 34",provisional:!0,code:65269,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20803900,e:.57,w:275.5,M:293.6,i:168.4,node:303,P:1120.3833,Pw:149.4,Pn:211.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-39",name:"S/2023 S 39",provisional:!0,code:65274,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20824500,e:.124,w:351.9,M:345.1,i:164.8,node:118.3,P:1121.9938,Pw:209.2,Pn:389,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-12",name:"S/2019 S 12",provisional:!0,code:65126,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20895e3,e:.476,w:240.2,M:221.1,i:167.1,node:324.7,P:1127.5993,Pw:170.4,Pn:259.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-13",name:"S/2019 S 13",provisional:!0,code:65128,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20964500,e:.318,w:219.8,M:138.5,i:177.3,node:302.5,P:1133.2653,Pw:175.2,Pn:311.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-61",name:"S/2004 S 61",provisional:!0,code:65165,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:20986900,e:.466,w:40.4,M:175.6,i:168.4,node:176.4,P:1135.0646,Pw:169.6,Pn:262.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-14",name:"S/2006 S 14",provisional:!0,code:65125,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21062300,e:.06,w:136.1,M:264.7,i:166.7,node:274.4,P:1141.2708,Pw:196.9,Pn:376.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-40",name:"S/2023 S 40",provisional:!0,code:65275,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21065100,e:.342,w:334.7,M:3.6,i:169.6,node:271.4,P:1141.4813,Pw:169.5,Pn:289.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-15",name:"S/2019 S 15",provisional:!0,code:65134,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21191100,e:.257,w:17.9,M:302.9,i:157.8,node:22,P:1151.6611,Pw:214.1,Pn:352.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-6",name:"S/2020 S 6",provisional:!0,code:65127,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21253300,e:.48,w:27.9,M:271.2,i:166.9,node:7,P:1156.8111,Pw:156.3,Pn:237,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-26",name:"S/2020 S 26",provisional:!0,code:65217,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21264400,e:.273,w:143,M:141.3,i:163.2,node:252.9,P:1157.766,Pw:196.8,Pn:338.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-41",name:"S/2023 S 41",provisional:!0,code:65276,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21286400,e:.279,w:323,M:29.1,i:172.1,node:7.2,P:1159.516,Pw:174.8,Pn:314.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-7",name:"S/2004 S 7",provisional:!0,code:65085,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21327600,e:.511,w:54.9,M:116.9,i:164.8,node:323.8,P:1162.9264,Pw:162.5,Pn:237,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-3",name:"S/2006 S 3",provisional:!0,code:65090,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21353100,e:.432,w:191.6,M:125.3,i:156.1,node:213.3,P:1165.0194,Pw:190.1,Pn:273.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2005-s-5",name:"S/2005 S 5",provisional:!0,code:65135,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21364900,e:.588,w:284.6,M:9.9,i:169.5,node:84.7,P:1165.9562,Pw:137.8,Pn:193,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-47",name:"S/2020 S 47",provisional:!0,code:65288,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21397400,e:.564,w:5.4,M:283.9,i:146.1,node:351.6,P:1168.5778,Pw:222.4,Pn:250.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-33",name:"S/2023 S 33",provisional:!0,code:65268,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21621900,e:.665,w:258.6,M:49.1,i:155.8,node:209.3,P:1187.0667,Pw:147.2,Pn:174.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-16",name:"S/2006 S 16",provisional:!0,code:65137,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21721200,e:.204,w:282.9,M:62.5,i:164.1,node:165.4,P:1195.1285,Pw:188,Pn:337.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-49",name:"S/2023 S 49",provisional:!0,code:65284,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21766500,e:.026,w:110.7,M:82.5,i:171.7,node:193.8,P:1198.9896,Pw:179.6,Pn:353.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-30",name:"S/2020 S 30",provisional:!0,code:65221,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21790700,e:.601,w:352.3,M:60.3,i:154.2,node:132.1,P:1201.0187,Pw:163.9,Pn:201.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-15",name:"S/2006 S 15",provisional:!0,code:65136,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21799600,e:.117,w:224.8,M:313.6,i:161.1,node:12.2,P:1201.6924,Pw:203.8,Pn:368.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-27",name:"S/2020 S 27",provisional:!0,code:65218,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21802300,e:.255,w:314.6,M:32,i:145.3,node:324.5,P:1202.016,Pw:278.1,Pn:377,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-42",name:"S/2023 S 42",provisional:!0,code:65277,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21837e3,e:.059,w:33.2,M:315.9,i:166.7,node:355.1,P:1204.8146,Pw:191,Pn:365,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-28",name:"S/2004 S 28",provisional:!0,code:65077,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21865900,e:.159,w:191.9,M:95.8,i:167.9,node:128.8,P:1207.1833,Pw:179.2,Pn:336,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-32",name:"S/2020 S 32",provisional:!0,code:65223,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21884100,e:.502,w:198.2,M:88.9,i:169.1,node:351.6,P:1208.8486,Pw:150.1,Pn:226,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-28",name:"S/2006 S 28",provisional:!0,code:65175,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21955100,e:.21,w:242.2,M:98.4,i:172.9,node:152.8,P:1214.5257,Pw:176.9,Pn:331.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-8",name:"S/2020 S 8",provisional:!0,code:65140,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21967200,e:.252,w:45,M:181.2,i:161.8,node:41.8,P:1215.6063,Pw:186.2,Pn:319.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-28",name:"S/2020 S 28",provisional:!0,code:65219,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21993700,e:.474,w:226.7,M:2.2,i:160.1,node:60.9,P:1217.8104,Pw:173.6,Pn:251.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-38",name:"S/2019 S 38",provisional:!0,code:65195,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:21998400,e:.399,w:303.7,M:138.3,i:163,node:216.6,P:1218.2743,Pw:176.5,Pn:277.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-48",name:"S/2004 S 48",provisional:!0,code:65139,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22137400,e:.374,w:286.6,M:195,i:161.9,node:194.7,P:1229.8632,Pw:173.2,Pn:275.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-36",name:"S/2023 S 36",provisional:!0,code:65271,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22230600,e:.359,w:157,M:312.2,i:166.3,node:325.1,P:1237.6104,Pw:162.7,Pn:270,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-35",name:"S/2023 S 35",provisional:!0,code:65270,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22269700,e:.151,w:165.5,M:92.9,i:168.5,node:340.9,P:1240.7618,Pw:174.8,Pn:329.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-29",name:"S/2020 S 29",provisional:!0,code:65220,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22301400,e:.047,w:298.7,M:115.9,i:169.1,node:255.9,P:1243.4493,Pw:181.9,Pn:353.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-50",name:"S/2004 S 50",provisional:!0,code:65142,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22345e3,e:.45,w:197.8,M:71.5,i:164,node:175.9,P:1247.1917,Pw:152.9,Pn:233.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-17",name:"S/2006 S 17",provisional:!0,code:65138,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22384200,e:.425,w:149.4,M:206.6,i:168.7,node:274.1,P:1250.4639,Pw:158.2,Pn:253.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-49",name:"S/2004 S 49",provisional:!0,code:65141,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22399400,e:.453,w:199,M:19.2,i:159.8,node:221.2,P:1251.6847,Pw:169.5,Pn:249.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-34",name:"S/2020 S 34",provisional:!0,code:65225,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22435600,e:.154,w:162.8,M:116.4,i:160.6,node:7.7,P:1254.6069,Pw:196.1,Pn:348.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-31",name:"S/2020 S 31",provisional:!0,code:65222,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22457300,e:.238,w:196.2,M:.1,i:163.8,node:148.1,P:1256.5035,Pw:175.5,Pn:309,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-52",name:"S/2023 S 52",provisional:!0,code:65291,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22528e3,e:.124,w:88.7,M:267.3,i:146.2,node:42.8,P:1262.3438,Pw:265.7,Pn:385.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-43",name:"S/2023 S 43",provisional:!0,code:65278,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22563900,e:.264,w:218,M:92.7,i:170.3,node:247.3,P:1265.5667,Pw:164.6,Pn:296.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-17",name:"S/2019 S 17",provisional:!0,code:65145,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22722700,e:.546,w:317,M:40.5,i:155.5,node:125.3,P:1278.9618,Pw:158.6,Pn:207,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-18",name:"S/2006 S 18",provisional:!0,code:65143,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22760600,e:.131,w:62.5,M:14.5,i:169.5,node:47.6,P:1282.0917,Pw:166.1,Pn:317.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-36",name:"S/2020 S 36",provisional:!0,code:65227,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22806200,e:.336,w:139.7,M:216.1,i:168.8,node:26.9,P:1286.0292,Pw:164,Pn:280.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-33",name:"S/2020 S 33",provisional:!0,code:65224,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:22922500,e:.555,w:4.3,M:165.2,i:162.8,node:161.7,P:1295.85,Pw:147,Pn:203.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-35",name:"S/2020 S 35",provisional:!0,code:65226,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23030300,e:.225,w:19.8,M:98,i:174.9,node:344.7,P:1304.9653,Pw:150.7,Pn:282,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-19",name:"S/2019 S 19",provisional:!0,code:65147,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23044400,e:.458,w:305.8,M:335.8,i:151.8,node:248.3,P:1306.1604,Pw:179.3,Pn:239.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-18",name:"S/2019 S 18",provisional:!0,code:65146,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23139500,e:.509,w:304.5,M:340.4,i:154.6,node:230.6,P:1314.2674,Pw:169.4,Pn:225.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-21",name:"S/2004 S 21",provisional:!0,code:65079,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23160900,e:.394,w:174.9,M:198.7,i:153.2,node:112.3,P:1316.1167,Pw:188.1,Pn:268.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-39",name:"S/2004 S 39",provisional:!0,code:65084,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23192400,e:.1,w:223.3,M:83.8,i:165.9,node:168.9,P:1318.7417,Pw:174.4,Pn:328.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-16",name:"S/2019 S 16",provisional:!0,code:65144,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23265200,e:.25,w:280.6,M:351.8,i:162,node:206.7,P:1324.9458,Pw:177.9,Pn:306.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-53",name:"S/2004 S 53",provisional:!0,code:65154,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23279800,e:.24,w:284.3,M:37.3,i:162.6,node:215.7,P:1326.184,Pw:177.5,Pn:309,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-24",name:"S/2004 S 24",provisional:!0,code:65070,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23338200,e:.071,w:338.4,M:122.1,i:37.4,node:354,P:1331.3222,Pw:286.4,Pn:386.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-36",name:"S/2004 S 36",provisional:!0,code:65081,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23390800,e:.625,w:213.4,M:132,i:153.3,node:212.7,P:1335.8042,Pw:145.7,Pn:173.9,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-51",name:"S/2023 S 51",provisional:!0,code:65290,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23431500,e:.191,w:303.4,M:310.9,i:163.3,node:213.5,P:1339.2104,Pw:164.9,Pn:295.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-45",name:"S/2023 S 45",provisional:!0,code:65280,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23438400,e:.633,w:334.1,M:336.8,i:157.4,node:102.2,P:1339.8472,Pw:134.1,Pn:166.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-45",name:"S/2020 S 45",provisional:!0,code:65286,ephem:"SAT459",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23507700,e:.199,w:195.7,M:190.2,i:172.8,node:183.1,P:1345.7917,Pw:150.4,Pn:283.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-38",name:"S/2020 S 38",provisional:!0,code:65229,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23583900,e:.513,w:246.3,M:99.4,i:159.7,node:284,P:1352.4347,Pw:142.2,Pn:199.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-20",name:"S/2019 S 20",provisional:!0,code:65148,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23677900,e:.354,w:198.6,M:281.1,i:156,node:176.6,P:1360.4674,Pw:177.1,Pn:269.2,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-37",name:"S/2020 S 37",provisional:!0,code:65228,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23751800,e:.344,w:211.7,M:182.3,i:174.8,node:25.1,P:1366.8215,Pw:145.4,Pn:252.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-39",name:"S/2019 S 39",provisional:!0,code:65196,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23784500,e:.098,w:327,M:92.5,i:174.5,node:273.1,P:1369.6437,Pw:149.5,Pn:293.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-40",name:"S/2020 S 40",provisional:!0,code:65231,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23785900,e:.412,w:99.4,M:64,i:167.3,node:250.5,P:1369.7562,Pw:135.3,Pn:217,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-19",name:"S/2006 S 19",provisional:!0,code:65149,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:23800500,e:.467,w:19.2,M:195.9,i:175.5,node:281.1,P:1371.0201,Pw:132.3,Pn:209.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-40",name:"S/2019 S 40",provisional:!0,code:65197,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24087800,e:.088,w:242.4,M:347.6,i:161.8,node:44.4,P:1395.8771,Pw:165.8,Pn:303.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-42",name:"S/2019 S 42",provisional:!0,code:65199,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24111600,e:.121,w:84.5,M:351.4,i:163.2,node:318.2,P:1397.975,Pw:172.4,Pn:317.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-34",name:"S/2004 S 34",provisional:!0,code:664,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24145800,e:.279,w:354.5,M:160,i:168.3,node:292.6,P:1400.9299,Pw:142.2,Pn:251.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-39",name:"S/2020 S 39",provisional:!0,code:65230,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24262400,e:.305,w:28.9,M:165.2,i:160.1,node:318.8,P:1411.1451,Pw:164.6,Pn:269.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-41",name:"S/2019 S 41",provisional:!0,code:65198,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24493600,e:.257,w:40,M:320.7,i:157.1,node:11.4,P:1431.2979,Pw:166.7,Pn:272.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-46",name:"S/2023 S 46",provisional:!0,code:65281,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:24708900,e:.336,w:100.4,M:230,i:143.2,node:306.8,P:1450.2715,Pw:229.9,Pn:284.5,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-47",name:"S/2023 S 47",provisional:!0,code:65282,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25102300,e:.101,w:257.3,M:97.5,i:162.5,node:208.4,P:1485.0417,Pw:153.8,Pn:282.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-51",name:"S/2004 S 51",provisional:!0,code:65150,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25207100,e:.201,w:73.4,M:85.1,i:171.2,node:293.7,P:1494.4076,Pw:136.6,Pn:255.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2006-s-29",name:"S/2006 S 29",provisional:!0,code:65176,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25212100,e:.239,w:301.4,M:101.5,i:156.2,node:82.4,P:1494.7833,Pw:175.7,Pn:286.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-10",name:"S/2020 S 10",provisional:!0,code:65155,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25315300,e:.296,w:213.5,M:158.8,i:165.6,node:243.6,P:1503.9681,Pw:135.8,Pn:234.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-42",name:"S/2020 S 42",provisional:!0,code:65233,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25329400,e:.506,w:59.1,M:278.4,i:157.5,node:15.4,P:1505.3118,Pw:128.1,Pn:176.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-9",name:"S/2020 S 9",provisional:!0,code:65151,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25408700,e:.531,w:171,M:46.4,i:161.4,node:15,P:1512.384,Pw:119.9,Pn:167.7,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-s-5",name:"S/2023 S 5",provisional:!0,code:65240,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25583500,e:.599,w:94.9,M:334.2,i:168.8,node:235,P:1528.0368,Pw:111,Pn:153.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-41",name:"S/2020 S 41",provisional:!0,code:65232,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:25876400,e:.402,w:224.9,M:63.1,i:160.2,node:28.3,P:1554.3993,Pw:142.1,Pn:218.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-26",name:"S/2004 S 26",provisional:!0,code:658,ephem:"SAT456",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:26097500,e:.147,w:148.4,M:193.6,i:172.9,node:328.8,P:1574.2535,Pw:142,Pn:273.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-21",name:"S/2019 S 21",provisional:!0,code:65156,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:26439500,e:.155,w:16.7,M:346.4,i:171.9,node:342.8,P:1605.2799,Pw:138.9,Pn:265.6,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2004-s-52",name:"S/2004 S 52",provisional:!0,code:65152,ephem:"SAT457",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:26446400,e:.291,w:292.6,M:333,i:165.4,node:204.7,P:1605.8868,Pw:125.8,Pn:217.1,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-43",name:"S/2020 S 43",provisional:!0,code:65234,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:26657400,e:.203,w:257,M:252.6,i:164.6,node:68.7,P:1625.2931,Pw:131.5,Pn:236.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-43",name:"S/2019 S 43",provisional:!0,code:65200,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:26664100,e:.277,w:108.2,M:306.2,i:165.3,node:116,P:1625.9,Pw:131.4,Pn:228.8,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2019-s-44",name:"S/2019 S 44",provisional:!0,code:65201,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:26796900,e:.512,w:332.7,M:330.6,i:172.6,node:223,P:1638.1104,Pw:111.3,Pn:168.3,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2020-s-44",name:"S/2020 S 44",provisional:!0,code:65235,ephem:"SAT455",frame:"ecliptic",epoch:"2000-01-01.5",epochDays:0,a:27259400,e:.199,w:283.8,M:318,i:168.5,node:28,P:1680.641,Pw:136.5,Pn:252.4,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2009-s1",name:"S/2009 S1",provisional:!0,hasOrbit:!1,major:!1,texture:!1,radius:null,note:"JPL ke\u015Fif listesinde var; ortalama y\xF6r\xFCnge elemanlar\u0131 yay\u0131mlanmam\u0131\u015F."}],Uranus:[{id:"miranda",name:"Miranda",provisional:!1,code:705,ephem:"URA182",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:129846,e:.001,w:154.8,M:73,i:4.4,node:100.9,P:1.413479,Pw:8.939,Pn:17.787,ra:null,dec:null,tilt:null,radius:235.8,gm:4.3,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"ariel",name:"Ariel",provisional:!1,code:701,ephem:"URA182",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:190929,e:.001,w:9.6,M:193.5,i:0,node:0,P:2.520379,Pw:28.901,Pn:0,ra:null,dec:null,tilt:null,radius:578.9,gm:83.5,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"umbriel",name:"Umbriel",provisional:!1,code:702,ephem:"URA182",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:265986,e:.004,w:183.4,M:253,i:.1,node:174.8,P:4.144177,Pw:64.126,Pn:129.945,ra:null,dec:null,tilt:null,radius:584.7,gm:85.1,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"titania",name:"Titania",provisional:!1,code:703,ephem:"URA182",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:436298,e:.002,w:184,M:68.1,i:.1,node:29.5,P:8.705869,Pw:579.928,Pn:1644.649,ra:null,dec:null,tilt:null,radius:788.9,gm:226.9,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"oberon",name:"Oberon",provisional:!1,code:704,ephem:"URA182",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:583511,e:.002,w:132.2,M:143.6,i:.1,node:76.8,P:13.463237,Pw:158.604,Pn:192.798,ra:null,dec:null,tilt:null,radius:761.4,gm:205.3,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"puck",name:"Puck",provisional:!1,code:715,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:86007,e:.009,w:337,M:264.1,i:1.1,node:111.2,P:.7618,Pw:1.9,Pn:3.9,ra:77.3,dec:15.2,tilt:180,radius:81,gm:null,radiusKnown:!1,major:!0,texture:!1,hasOrbit:!0},{id:"cordelia",name:"Cordelia",provisional:!1,code:706,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:49755,e:0,w:0,M:287.4,i:.2,node:1.1,P:.3347,Pw:0,Pn:.6,ra:77.3,dec:15.2,tilt:180,radius:20,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"ophelia",name:"Ophelia",provisional:!1,code:707,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:53765,e:.011,w:19.3,M:213.4,i:.2,node:151.6,P:.3764,Pw:.4,Pn:.8,ra:77.3,dec:15.2,tilt:180,radius:21,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"bianca",name:"Bianca",provisional:!1,code:708,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:59170,e:.006,w:328,M:109.1,i:2.3,node:272.5,P:.4347,Pw:.5,Pn:1.1,ra:77.3,dec:15.2,tilt:180,radius:26,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"cressida",name:"Cressida",provisional:!1,code:709,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:61770,e:.004,w:87.9,M:.5,i:1.8,node:308.2,P:.4639,Pw:.6,Pn:1.2,ra:77.3,dec:15.2,tilt:180,radius:40,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"desdemona",name:"Desdemona",provisional:!1,code:710,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:62663,e:.007,w:137,M:230,i:3.1,node:283.9,P:.4736,Pw:.6,Pn:1.3,ra:77.3,dec:15.2,tilt:180,radius:32,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"juliet",name:"Juliet",provisional:!1,code:711,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:64362,e:.006,w:274.9,M:319.8,i:3,node:141,P:.4931,Pw:.7,Pn:1.4,ra:77.3,dec:15.2,tilt:180,radius:47,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"portia",name:"Portia",provisional:!1,code:712,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:66101,e:.004,w:31.6,M:310.1,i:2.7,node:146.7,P:.5132,Pw:.8,Pn:1.6,ra:77.3,dec:15.2,tilt:180,radius:68,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"rosalind",name:"Rosalind",provisional:!1,code:713,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:69930,e:.003,w:231.8,M:287.7,i:1.7,node:330,P:.5583,Pw:.9,Pn:1.9,ra:77.3,dec:15.2,tilt:180,radius:36,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"cupid",name:"Cupid",provisional:!1,code:727,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:74396,e:.007,w:168,M:3.3,i:2,node:31.1,P:.6125,Pw:1.2,Pn:2.3,ra:77.3,dec:15.2,tilt:180,radius:9,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"belinda",name:"Belinda",provisional:!1,code:714,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:75258,e:.002,w:58.6,M:226.4,i:1.4,node:96.2,P:.6236,Pw:1.2,Pn:2.4,ra:77.3,dec:15.2,tilt:180,radius:45,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"perdita",name:"Perdita",provisional:!1,code:725,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:76418,e:.005,w:296.9,M:168,i:1.6,node:270.4,P:.6382,Pw:1.3,Pn:2.6,ra:77.3,dec:15.2,tilt:180,radius:15,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"mab",name:"Mab",provisional:!1,code:726,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:97737,e:.006,w:318.6,M:250.8,i:1.8,node:307.8,P:.9229,Pw:3.1,Pn:6.1,ra:77.3,dec:15.2,tilt:180,radius:12,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"francisco",name:"Francisco",provisional:!1,code:722,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:4275700,e:.144,w:137.6,M:288.4,i:146.8,node:101.9,P:267,Pw:12473,Pn:14419,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"caliban",name:"Caliban",provisional:!1,code:716,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:7167e3,e:.2,w:349.7,M:241.2,i:141.4,node:174.9,P:580,Pw:8795,Pn:6483,ra:null,dec:null,tilt:null,radius:21,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"stephano",name:"Stephano",provisional:!1,code:720,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:7951400,e:.235,w:17.1,M:164.4,i:143.6,node:193.3,P:677,Pw:5469,Pn:5190,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"trinculo",name:"Trinculo",provisional:!1,code:721,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:8502600,e:.22,w:162.2,M:55.6,i:167.1,node:196.5,P:749,Pw:2589,Pn:4265,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"sycorax",name:"Sycorax",provisional:!1,code:717,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:12193200,e:.52,w:25.4,M:332.1,i:157,node:267.1,P:1286,Pw:1394,Pn:1863,ra:null,dec:null,tilt:null,radius:78,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"margaret",name:"Margaret",provisional:!1,code:723,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:14425e3,e:.642,w:90.7,M:115.9,i:60.5,node:.9,P:1655,Pw:null,Pn:1002,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"prospero",name:"Prospero",provisional:!1,code:718,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:16221e3,e:.441,w:180.4,M:197.6,i:149.4,node:324.5,P:1974,Pw:1154,Pn:1369,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"setebos",name:"Setebos",provisional:!1,code:719,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:17519800,e:.579,w:356.1,M:148,i:153.9,node:244.7,P:2215,Pw:48,Pn:48,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"ferdinand",name:"Ferdinand",provisional:!1,code:724,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:20421400,e:.395,w:166.9,M:172.3,i:169.2,node:223.9,P:2788,Pw:747,Pn:1001,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2025-u-1",name:"S/2025 U 1",provisional:!0,code:75052,ephem:"URA184",frame:"Laplace",epoch:"2025-01-01.0",epochDays:9131.5,a:57844,e:.039,w:313.9,M:275.6,i:4,node:70.8,P:.4201,Pw:.5,Pn:1,ra:77.3,dec:15.2,tilt:180,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2023-u-1",name:"S/2023 U 1",provisional:!0,code:75051,ephem:"URA117",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:7976600,e:.25,w:158.7,M:101.8,i:143.9,node:260.2,P:681,Pw:5078,Pn:5022,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0}],Neptune:[{id:"triton",name:"Triton",provisional:!1,code:801,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:354800,e:0,w:0,M:63,i:157.3,node:177.7,P:5.8792,Pw:675.2,Pn:299.4,ra:null,dec:null,tilt:null,radius:1352.6,gm:1428.49546,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"proteus",name:"Proteus",provisional:!1,code:808,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:117700,e:.001,w:357.2,M:297.4,i:.6,node:355.5,P:1.1229,Pw:6.5,Pn:13.1,ra:null,dec:null,tilt:null,radius:208,gm:2.58342,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"larissa",name:"Larissa",provisional:!1,code:807,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:73600,e:.001,w:222,M:215.1,i:.2,node:317.4,P:.5549,Pw:1.3,Pn:2.5,ra:null,dec:null,tilt:null,radius:96,gm:.25484,radiusKnown:!0,major:!0,texture:!1,hasOrbit:!0},{id:"nereid",name:"Nereid",provisional:!1,code:802,ephem:"NEP105",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:5513900,e:.751,w:296.8,M:318.5,i:5.1,node:319.5,P:360.133039,Pw:7990.433,Pn:9426.334,ra:null,dec:null,tilt:null,radius:170,gm:null,radiusKnown:!0,major:!0,texture:!0,hasOrbit:!0},{id:"naiad",name:"Naiad",provisional:!1,code:803,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:48300,e:.001,w:144.5,M:6.1,i:4.7,node:38.7,P:.2951,Pw:.3,Pn:.6,ra:null,dec:null,tilt:null,radius:33,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"thalassa",name:"Thalassa",provisional:!1,code:804,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:50100,e:.001,w:223.6,M:3,i:.2,node:124.7,P:.3118,Pw:.3,Pn:.7,ra:null,dec:null,tilt:null,radius:41,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"despina",name:"Despina",provisional:!1,code:805,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:52600,e:.001,w:182.1,M:354.1,i:0,node:0,P:.3347,Pw:.8,Pn:299.4,ra:null,dec:null,tilt:null,radius:75,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"galatea",name:"Galatea",provisional:!1,code:806,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:62e3,e:.001,w:113.9,M:12,i:0,node:0,P:.4292,Pw:1.4,Pn:299.4,ra:null,dec:null,tilt:null,radius:88,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"hippocamp",name:"Hippocamp",provisional:!1,code:814,ephem:"NEP098",frame:"equatorial",epoch:"2000-01-01.5",epochDays:0,a:105300,e:.001,w:323.3,M:322.3,i:.3,node:4,P:.9507,Pw:4.4,Pn:8.9,ra:null,dec:null,tilt:null,radius:17,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"halimede",name:"Halimede",provisional:!1,code:809,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:16590500,e:.521,w:157.9,M:135.8,i:119.6,node:198.5,P:1879,Pw:5395,Pn:5156,ra:null,dec:null,tilt:null,radius:31,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"sao",name:"Sao",provisional:!1,code:811,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:22239900,e:.296,w:93.5,M:178.5,i:50.2,node:41.8,P:2919,Pw:null,Pn:4454,ra:null,dec:null,tilt:null,radius:22,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"laomedeia",name:"Laomedeia",provisional:!1,code:812,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:23499900,e:.419,w:146.2,M:248.1,i:36.9,node:57.6,P:3168,Pw:2255,Pn:3154,ra:null,dec:null,tilt:null,radius:21,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"psamathe",name:"Psamathe",provisional:!1,code:810,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:47646600,e:.413,w:148.2,M:183.2,i:127.8,node:302.9,P:9149,Pw:1484,Pn:1333,ra:null,dec:null,tilt:null,radius:20,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"neso",name:"Neso",provisional:!1,code:813,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:49897800,e:.455,w:89.8,M:13.8,i:128.4,node:55.4,P:9805,Pw:null,Pn:1116,ra:null,dec:null,tilt:null,radius:30,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2002-n-5",name:"S/2002 N 5",provisional:!0,code:85051,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:23414700,e:.433,w:59.1,M:303.2,i:46.3,node:258.3,P:3151,Pw:2869,Pn:3121,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0},{id:"s-2021-n-1",name:"S/2021 N 1",provisional:!0,code:85052,ephem:"NEP104",frame:"ecliptic",epoch:"2020-01-01.0",epochDays:7304.5,a:50700200,e:.503,w:90.4,M:237.1,i:135.2,node:258.9,P:10043,Pw:null,Pn:924,ra:null,dec:null,tilt:null,radius:null,gm:null,radiusKnown:!1,major:!1,texture:!1,hasOrbit:!0}]}};var{v3:xt}=ou,jx=28,cu=i=>250*Math.pow(i/6378.1,-.25),Kx=.45,wf={earthMoon:398600.4418+4902.8,jupiter:126686534},Xx=new Set(["io","europa","ganymede","callisto"]),qx={mercury:166e-9,venus:245e-8,earth:304e-8,mars:323e-9,jupiter:955e-6,saturn:286e-6,uranus:437e-7,neptune:515e-7},Af=new ft,Jx=[1,0,0,0,0,1,0,-1,0],$x=[1,0,0,0,0,-1,0,1,0],Pf=i=>new k(i[0],i[2],-i[1]),uu=(i,e)=>i.set(e[0],e[2],-e[1]);function du(i){return Math.pow(i,Kx)/i}function Yx(i){return i<=3?i:3+2.5*Math.log(i/3)}function Zx(i,e,t){let n=i/e;return t*Yx(n)/n}var i0=(i,e)=>Math.exp(Math.log(i)*(1-e)),Qx=Math.tan(.35*Math.PI/180),ey=Math.tan(.9*Math.PI/180);function Tf(i){let e=new Oe;return e.set(i[0],i[1],i[2],i[3],i[4],i[5],i[6],i[7],i[8]),e}function ty(i){let t=new Uint8Array(8192),n=[],r,s,a;i==="uranus"?(r=37e3,s=52500,a=[150,150,155],n=[[41837,3,.35],[42234,3,.45],[42571,3,.35],[44718,8,.5],[45661,8,.35],[47176,3,.3],[47627,4,.8],[48300,6,.45],[50023,3,.2],[51149,58,.95],[39600,2500,.03]]):i==="neptune"?(r=4e4,s=64e3,a=[160,150,140],n=[[42e3,2e3,.05],[53200,113,.35],[55200,4e3,.03],[57200,100,.2],[62932,50,.6]]):(r=92e3,s=23e4,a=[170,140,115],n=[[125750,6500,.5],[111e3,22e3,.12],[16e4,6e4,.05],[2e5,7e4,.03]]);for(let l=0;l<2048;l++){let c=r+(l+.5)/2048*(s-r),u=(s-r)/2048,d=0;for(let[h,p,g]of n){let x=Math.max(p,u*1.2),m=Math.abs(c-h)/(x*.5);d+=g*Math.exp(-m*m*1.8)*Math.min(1,p/u+.15)}d=Math.min(d,1),t[l*4]=a[0],t[l*4+1]=a[1],t[l*4+2]=a[2],t[l*4+3]=Math.round(d*255)}let o=new es(t,2048,1,cn);return o.colorSpace=Dt,o.magFilter=Qt,o.minFilter=Tn,o.generateMipmaps=!0,o.wrapS=Zt,o.needsUpdate=!0,{tex:o,texIn:r,texOut:s}}var s0=class{constructor(e,t,n){this.renderer=e,this.tm=t,this.opts=n,this.scene=new Qr,this.sky=new Qr,this.camera=new Ft(45,1,1,1e12),this.skyCamera=new Ft(45,1,.1,2e3),this.bodies=new Map,this.list=[],this.scaleT=0,this.scaleTarget=0,this.camPos=[0,0,0],this.showOrbits=!0,this.showMoons=!0,this.layers={venusRadar:!1,titanIR:!1},this.time=vr(Date.now()),this.highlight={orbit:null,hover:null},this.sphereHi=new Ci(1,160,80),this.sphereMd=new Ci(1,64,32),this.sphereLo=new Ci(1,24,12),this.quality=n.quality,this._buildSky(),this._buildBodies(),this._buildHighlight()}async _buildSky(){let e=new Ci(900,64,32),t=(()=>{let n=[-.0548755604,-.8734370902,-.4838350155,.4941094279,-.44482963,.7469822445,-.867666149,-.1980763734,.4559837762],r=Sa,s=[r[0],r[3],r[6],r[1],r[4],r[7],r[2],r[5],r[8]];return Tf(un(n,un(s,[1,0,0,0,0,-1,0,1,0])))})();this.skyMat=new _t({vertexShader:Jh,fragmentShader:$h,side:Ut,depthWrite:!1,depthTest:!1,uniforms:{uMap:{value:null},uToGal:{value:t},uBright:{value:1.25},uHas:{value:0}},toneMapped:!1}),this.sky.add(new Tt(e,this.skyMat)),this.tm.load(this.quality.tier==="hi"?"sky/milkyway.jpg":"sky/milkyway_lo.jpg").then(n=>{n&&(this.skyMat.uniforms.uMap.value=n,this.skyMat.uniforms.uHas.value=1)});try{let r=await(await fetch("data/stars.json")).json();this._buildStars(r)}catch(n){console.warn("Y\u0131ld\u0131z katalo\u011Fu y\xFCklenemedi",n)}}_buildStars(e){let t=e.length,n=new Float32Array(t*3),r=new Float32Array(t),s=new Float32Array(t*3);for(let l=0;l<t;l++){let[c,u,d,h]=e[l],p=[Math.cos(u)*Math.cos(c),Math.cos(u)*Math.sin(c),Math.sin(u)],g=bn(p);n[l*3]=g[0]*800,n[l*3+1]=g[2]*800,n[l*3+2]=-g[1]*800;let x=Math.pow(10,-.4*(d-1));r[l]=Math.min(9,1.15+2.6*Math.sqrt(x)*1.6);let m=ny(h),f=Math.min(1.6,.25+1.4*Math.pow(x,.45));s[l*3]=m[0]*f,s[l*3+1]=m[1]*f,s[l*3+2]=m[2]*f}let a=new Pt;a.setAttribute("position",new Et(n,3)),a.setAttribute("aSize",new Et(r,1)),a.setAttribute("aColor",new Et(s,3)),this.starMat=new _t({vertexShader:Xh,fragmentShader:qh,transparent:!0,depthWrite:!1,depthTest:!1,blending:sr,uniforms:{uScale:{value:this.renderer.getPixelRatio()},uBright:{value:1}},toneMapped:!1});let o=new Ks(a,this.starMat);o.frustumCulled=!1,this.sky.add(o)}_buildBodies(){this._addBody({id:"sun",kind:"star",def:Aa,info:Aa,R:Aa.radius,Req:Aa.radius,f:0});for(let e of vi)this._addBody({id:e.id,kind:"planet",def:e,info:e,R:e.radius,Req:e.eqRadius,f:e.flattening,parent:this.bodies.get("sun")});for(let[e,t]of Object.entries(lu))for(let n of n0.planets[t]||[])n.major&&this.addMoon(e,n)}getCatalog(e){return n0.planets[lu[e]]||[]}get catalogMeta(){return n0.meta}addMoon(e,t){if(!t.hasOrbit)return null;let n=t.id==="moon"?"moon":t.id;if(this.bodies.has(n))return this.bodies.get(n);let r=this.bodies.get(e),s=Sf[n]||{name:t.name},a=t.radius||3,o={...s,id:n,kind:"moon",radius:a,color:s.color||9078144,shading:s.shading||"rocky",tex:s.tex||null,maps:s.maps||(s.tex?{lo:`moons/lo/${s.tex}.jpg`,mid:`moons/hi/${s.tex}.jpg`,hi:`moons/hi/${s.tex}.jpg`}:null)},l=n==="moon"?"moon":Xx.has(n)?"galilean":"mean",c=null;l==="mean"&&(c=t.frame==="Laplace"&&t.ra!=null?Ql(t.ra,t.dec):t.frame==="equatorial"?su(e):[1,0,0,0,1,0,0,0,1]);let u=this._addBody({id:n,kind:"moon",def:o,info:o,R:a,Req:a,f:0,parent:r,sat:t,src:l,frameM:c});return u.scaleE=Zx(t.a,r.Req,cu(r.Req)),u.Kexp=cu(r.Req),u}_material(e,t){let n=e.shading,r={};n==="rocky"&&(r.ROCKY=1),n==="gas"&&(r.GAS=1),n==="ice"&&(r.ICE=1),n==="earth"&&(r.EARTH=1),e.maps&&e.maps.nrm&&(r.HAS_NRM=1),e.rings&&e.rings.kind==="texture"&&this.quality.ringShadows&&(r.RING_SHADOW=1),e.rings&&e.rings.kind!=="texture"&&e.rings.kind!=="faint"&&this.quality.ringShadows&&(r.RING_SHADOW=1);let s=new $e(e.color||8947848).convertSRGBToLinear(),o={titan:.72,saturn:1,jupiter:1.02,uranus:1.05,neptune:1.1,venus:.95,mercury:1.2,moon:1.25,mars:1.15,earth:1.12}[e.id]??(e.kind==="moon"?1.2:1),l=e.atmo?n==="venus"?.45:n==="titan"?.6:n==="gas"?.12:n==="ice"?.25:.3:0,c={uMap:{value:null},uNrm:{value:null},uNight:{value:null},uBrc:{value:null},uRingTex:{value:null},uHasMap:{value:0},uBaseColor:{value:new k(s.r,s.g,s.b)},uSunPos:{value:new k},uSunColor:{value:new k(1*o,.985*o,.955*o)},uRot:{value:new Oe},uFlat:{value:t.f||0},uNrmStrength:{value:e.nrmStrength||1},uAtmoColor:{value:new k(...e.atmo?e.atmo.color:[0,0,0])},uAtmoStrength:{value:l},uRing:{value:new it(0,0,0,1)},uRingOpacity:{value:1},uOcc:{value:[new it,new it,new it,new it]},uOccCount:{value:0},uSunRadius:{value:1},uNoData:{value:0},uAmbient:{value:n==="earth"?.0015:.004},uTime:{value:0}};return new _t({vertexShader:pa,fragmentShader:Oh,uniforms:c,defines:r})}_addBody(e){let t={...e,real:[0,0,0],disp:[0,0,0],dispR:e.R,vis:1,rotM:[1,0,0,0,1,0,0,0,1],pole:[0,0,1],name:e.info.name||e.def.name,tier:null,maps:{},orbit:null,children:[],quat:new zn,px:0,dist:1};t.parent&&t.parent.children.push(t);let n=e.def;if(t.group=new xn,t.frame=new xn,t.group.add(t.frame),this.scene.add(t.group),e.kind==="star")t.mat=new _t({vertexShader:pa,fragmentShader:Gh,uniforms:{uMap:{value:null},uHasMap:{value:0},uRot:{value:new Oe},uTime:{value:0},uIntensity:{value:5.5}}}),t.mesh=new Tt(this.sphereHi,t.mat),t.frame.add(t.mesh),t.glowMat=new _t({vertexShader:Hh,fragmentShader:Wh,transparent:!0,depthWrite:!1,blending:sr,uniforms:{uCenter:{value:new k},uSize:{value:1},uCore:{value:.2},uIntensity:{value:1},uColor:{value:new k(1,.72,.42)}}}),t.glow=new Tt(new ir(2,2),t.glowMat),t.glow.frustumCulled=!1,t.glow.renderOrder=5,this.scene.add(t.glow);else{t.mat=this._material(n,t);let r=e.kind==="planet"||e.R>150?this.sphereHi:e.R>20?this.sphereMd:this.sphereMd;t.mesh=new Tt(r,t.mat),t.mesh.scale.set(1,1-(e.f||0),1),t.frame.add(t.mesh),n.shading==="earth"&&(t.cloudMat=new _t({vertexShader:pa,fragmentShader:Uh,transparent:!0,depthWrite:!1,uniforms:{uBrc:{value:null},uSunPos:{value:new k},uSunColor:t.mat.uniforms.uSunColor,uRot:t.mat.uniforms.uRot,uOpacity:{value:0},uOcc:t.mat.uniforms.uOcc,uOccCount:t.mat.uniforms.uOccCount,uSunRadius:t.mat.uniforms.uSunRadius}}),t.clouds=new Tt(this.sphereHi,t.cloudMat),t.clouds.scale.setScalar(1.006),t.clouds.renderOrder=2,t.frame.add(t.clouds)),n.atmo&&this.quality.atmosphere&&this._addAtmosphere(t,n.atmo),n.rings&&this._addRings(t,n.rings)}return t.label=null,this.bodies.set(t.id,t),this.list.push(t),e.kind!=="moon"&&this._loadTier(t,"lo"),t.parent&&this._makeOrbit(t),t}_addAtmosphere(e,t){let n=t.height;e.atmoMat=new _t({vertexShader:pa,fragmentShader:Nh,transparent:!0,depthWrite:!1,blending:sr,uniforms:{uCenter:{value:new k},uW2U:{value:new Oe},uSunPos:{value:new k},uSunColor:{value:new k(1,.985,.955)},uH:{value:n},uBetaR:{value:new k(...t.color)},uDensity:{value:t.density},uIntensity:{value:1.1},uMie:{value:e.def.shading==="mars"?.35:e.def.shading==="titan"?.6:.12},uOuter:{value:new k(0,0,0)},uSteps:{value:this.quality.atmoSteps}}}),e.atmo=new Tt(this.sphereMd,e.atmoMat),e.atmo.scale.set(1+n,(1+n)*(1-(e.f||0)),1+n),e.atmo.renderOrder=3,e.frame.add(e.atmo)}_addRings(e,t){let n=e.Req,r=null,s=t.inner,a=t.outer,o=[1,.97,.92],l=4.6;if(t.kind==="texture")s=t.texInner,a=t.texOuter,this.tm.load(this.quality.tier==="lo"?t.mapLo:t.map,{repeat:!1}).then(h=>{h&&(e.ringMat.uniforms.uRingTex.value=h,e.mat.uniforms.uRingTex.value=h,e.ringMat.visible=!0)});else{let h=ty(t.kind);r=h.tex,s=h.texIn,a=h.texOut,l=t.kind==="faint"?1:3.5}let c=(t.kind==="texture"?t.inner:s)/n,u=(t.kind==="texture"?t.outer:a)/n,d=new $s(c,u,512,1);if(e.ringMat=new _t({vertexShader:zh,fragmentShader:Fh,transparent:!0,depthWrite:!1,side:_n,uniforms:{uRingTex:{value:r},uTexRange:{value:new nt(s/n,a/n)},uOpacity:{value:t.kind==="faint"?.18:1},uSunPos:{value:new k},uSunColor:{value:new k(1,.985,.955)},uCenter:{value:new k},uW2U:{value:new Oe},uNormal:{value:new k},uBright:{value:l},uTint:{value:new k(...o)}}}),e.rings=new Tt(d,e.ringMat),e.rings.rotation.x=-Math.PI/2,e.rings.renderOrder=4,e.frame.add(e.rings),e.ringInfo={inner:c,outer:u,texIn:s/n,texOut:a/n,kind:t.kind},e.mat.uniforms.uRing.value.set(c,u,s/n,a/n),r&&(e.mat.uniforms.uRingTex.value=r),t.kind==="texture"){let h=new Js(u*.985,u*.985,2,256,1,!0);e.edgeMat=new _t({vertexShader:Bh,fragmentShader:Vh,transparent:!0,depthWrite:!1,side:_n,uniforms:{uPix:{value:6e-4},uRadius:{value:1},uNormal:e.ringMat.uniforms.uNormal,uSunPos:e.ringMat.uniforms.uSunPos,uSunColor:e.ringMat.uniforms.uSunColor,uColor:{value:new k(.55,.5,.42)},uOpacity:{value:.85}}}),e.edge=new Tt(h,e.edgeMat),e.edge.renderOrder=4,e.frame.add(e.edge)}}_mapsFor(e){let t=e.def,n=t.maps;return e.id==="venus"&&this.layers.venusRadar&&(n=t.layers.radar.maps),e.id==="titan"&&this.layers.titanIR&&(n=t.layers.ir.maps),n}activeTexKey(e){return e.id==="venus"&&this.layers.venusRadar?"venus_radar":e.id==="titan"&&this.layers.titanIR?"titan_ir":e.def.tex||"generic"}_loadTier(e,t){let n=this._mapsFor(e);if(!n)return;let r=t+"|"+(n[t]||"");if(e.tierKey===r)return;e.tierKey=r,e.tier=t;let s=e.loaded||[],a=[],o=(l,c,u)=>{c&&(a.push(c),this.tm.load(c,{srgb:u}).then(d=>{d&&e.tierKey===r&&(l.value=d,l===e.mat.uniforms.uMap&&(e.mat.uniforms.uHasMap.value=1))}))};if(o(e.mat.uniforms.uMap,n[t]||n.lo,!0),e.def.night&&o(e.mat.uniforms.uNight,e.def.night[t]||e.def.night.lo,!0),e.def.brc){let l=e.def.brc[t]||e.def.brc.lo;a.push(l),this.tm.load(l,{srgb:!1}).then(c=>{c&&e.tierKey===r&&(e.mat.uniforms.uBrc.value=c,e.cloudMat.uniforms.uBrc.value=c,e.cloudMat.uniforms.uOpacity.value=1)})}(n.nrm&&t!=="lo"||n.nrm&&!e.mat.uniforms.uNrm.value)&&o(e.mat.uniforms.uNrm,n.nrm,!1),setTimeout(()=>{for(let l of s)e.loaded.includes(l)||this.tm.release(l)},4e3),e.loaded=a}refreshLayers(){for(let e of["venus","titan"]){let t=this.bodies.get(e);t&&(t.tierKey=null,this._loadTier(t,t.tier||"lo"))}}_updateLOD(e,t){if(!e.def.maps)return;let n=e.px,r=this.quality.tier,s={lo:0,mid:1,hi:2},a=n>230?"hi":n>70?"mid":"lo";if(e.forceTier&&s[e.forceTier]>s[a]&&(a=e.forceTier),s[a]>s[r]&&(a=r),e.tier===null){(e.vis>.01||e.kind!=="moon")&&this._loadTier(e,"lo");return}s[a]>s[e.tier]?(e.downSince=0,this._loadTier(e,a)):s[a]<s[e.tier]?e.downSince?t-e.downSince>6e3&&(e.downSince=0,this._loadTier(e,a)):e.downSince=t:e.downSince=0}_makeOrbit(e){let t=new Pt,n=e.kind==="planet"?720:360;t.setAttribute("position",new Et(new Float32Array(n*3),3));let r=e.kind==="planet"?new $e(9417983):new $e(10471384),s=new _t({vertexShader:jh,fragmentShader:Kh,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new k(r.r,r.g,r.b)},uOpacity:{value:.35},uBody:{value:new k},uFade:{value:0}}}),a=new js(t,s);a.frustumCulled=!1,a.renderOrder=1,this.scene.add(a),e.orbit={line:a,mat:s,geo:t,n,t:null,el:null,base:r,pts:null}}_orbitNeedsUpdate(e,t){let n=e.orbit;if(n.t===null)return!0;let r=n.el?n.el.period:1,s=e.src==="moon"?.05:e.kind==="planet"?Math.max(r*.0015,.2):Math.max(r*.002,.02);return Math.abs(t-n.t)>s}_computeOrbit(e,t,n){let r=e.orbit,s;if(e.kind==="planet")s=ba(n.r,n.v,_a*(1+(qx[e.id]||0)),r.n),s.iDeg=Ma(s.normal,[0,0,1]),s.ref="Ekliptik (J2000)",s.center="G\xFCne\u015F",s.source="Astronomy Engine (VSOP87) durum vekt\xF6r\xFCnden anl\u0131k (osk\xFClat\xF6r) elemanlar";else if(e.src==="moon")s=ba(n.r,n.v,wf.earthMoon,r.n),s.iDeg=Ma(s.normal,[0,0,1]),s.ref="Ekliptik (J2000)",s.center="D\xFCnya",s.source="Astronomy Engine ay teorisi; anl\u0131k (osk\xFClat\xF6r) elemanlar";else if(e.src==="galilean")s=ba(n.r,n.v,wf.jupiter+(e.sat.gm||0),r.n),s.iDeg=Ma(s.normal,e.parent.pole),s.ref="J\xFCpiter ekvatoru",s.center="J\xFCpiter",s.source="Astronomy Engine (Lieske E5 kuram\u0131); anl\u0131k (osk\xFClat\xF6r) elemanlar";else{let o=au(e.sat,t,e.frameM,r.n),l=e.sat;s={pts:o.pts,a:l.a,e:l.e,normal:o.normal,peri:o.peri,apo:o.apo,period:l.P,iDeg:l.i,ref:l.frame==="Laplace"?"Yerel Laplace d\xFCzlemi":l.frame==="equatorial"?`${e.parent.name} ekvatoru`:"Ekliptik (J2000)",center:e.parent.name,source:`JPL ortalama y\xF6r\xFCnge elemanlar\u0131 (${l.ephem}, d\xF6nem ${l.epoch} TDB)`}}let a=r.geo.attributes.position.array;for(let o=0;o<r.n;o++)a[o*3]=s.pts[o*3],a[o*3+1]=s.pts[o*3+2],a[o*3+2]=-s.pts[o*3+1];r.geo.attributes.position.needsUpdate=!0,r.el=s,r.t=t,r.pts=s.pts,this.highlight.orbit===e&&this._setHighlightGeometry(e)}_buildHighlight(){this.hlGeo=new pr,this.hlMat=new Oi({color:16765578,linewidth:2.2,transparent:!0,opacity:.95,depthWrite:!1,worldUnits:!1}),this.hlLine=new Ol(this.hlGeo,this.hlMat),this.hlLine.frustumCulled=!1,this.hlLine.visible=!1,this.hlLine.renderOrder=6,this.scene.add(this.hlLine)}_setHighlightGeometry(e){let t=e.orbit;if(!t||!t.pts)return;let n=t.n,r=new Float32Array((n+1)*3);for(let s=0;s<=n;s++){let a=s%n;r[s*3]=t.pts[a*3],r[s*3+1]=t.pts[a*3+2],r[s*3+2]=-t.pts[a*3+1]}this.hlGeo.dispose(),this.hlGeo=new pr,this.hlGeo.setPositions(r),this.hlLine.geometry=this.hlGeo,this.hlLine.computeLineDistances()}setOrbitHighlight(e){this.highlight.orbit=e&&e.orbit?e:null,this.highlight.orbit&&this._setHighlightGeometry(e),this.hlLine.visible=!!this.highlight.orbit}setScaleMode(e){this.scaleTarget=e?1:0}planetScale(e){return i0(du(e.def.aMean),this.scaleT)}radiusScale(e){return e.kind==="star"?i0(jx,this.scaleT):i0(e.kind==="moon"?e.Kexp:cu(e.Req),this.scaleT)}moonScale(e){return i0(e.scaleE,this.scaleT)}refLength(e){return e?e.dispR:1}update(e,t){let n=vr(e);this.time=n;let r=n.tt,s=1-Math.exp(-t*2.2);this.scaleT+=(this.scaleTarget-this.scaleT)*s,Math.abs(this.scaleTarget-this.scaleT)<1e-4&&(this.scaleT=this.scaleTarget);let a={};for(let u of this.list)if(u.kind==="planet"){let d=tu(u.id,n);a[u.id]=d,u.real=d.r}let o=this.bodies.get("sun");o.real=[0,0,0];let l=null,c=null;for(let u of this.list){if(u.kind!=="moon")continue;let d=u.parent;u.src==="moon"?(c=c||nu(n),u.rel=c.r,a[u.id]=c):u.src==="galilean"?(l=l||iu(n),u.rel=l[u.id].r,a[u.id]=l[u.id]):u.rel=e0(u.sat,r,u.frameM).r,u.real=xt.add(d.real,u.rel)}for(let u of this.list)if(u.kind==="star"||u.kind==="planet"||u.id==="moon"){let d=ru(u.id,n);u.rotM=d.m,u.pole=d.pole}for(let u of this.list)u.orbit&&this._orbitNeedsUpdate(u,r)&&this._computeOrbit(u,r,a[u.id]);for(let u of this.list)if(u.kind==="moon"&&u.id!=="moon"){let d=xt.norm(xt.scale(u.rel,-1)),h=u.orbit&&u.orbit.el?u.orbit.el.normal:[0,0,1];xt.dot(h,u.parent.pole)<0&&(h=xt.scale(h,-1));let p=xt.norm(xt.cross(h,d)),g=xt.cross(d,p);u.rotM=[d[0],p[0],g[0],d[1],p[1],g[1],d[2],p[2],g[2]],u.pole=g}o.disp=[0,0,0],o.dispR=o.R*this.radiusScale(o);for(let u of this.list)u.kind==="planet"&&(u.sP=this.planetScale(u),u.disp=xt.scale(u.real,u.sP),u.dispR=u.Req*this.radiusScale(u));for(let u of this.list)u.kind==="moon"&&(u.sM=this.moonScale(u),u.disp=xt.add(u.parent.disp,xt.scale(u.rel,u.sM)),u.dispR=u.Req*this.radiusScale(u));return this._applySizeCaps(t),n}_applySizeCaps(e){let t=this.viewSys,n=this.camPos;for(let a of this.list)a.dispRNat=a.dispR;let r=0;if(t&&t.kind==="planet"&&n){let a=xt.len(xt.sub(n,t.disp));r=1-r0(25*t.dispRNat,100*t.dispRNat,a)}let s=1-Math.exp(-Math.min(e||0,.25)*3);for(let a of this.list){if(a.kind==="moon")continue;let o=a===t?0:r;if(a.capW=(a.capW||0)+(o-(a.capW||0))*s,a.capW<.001||!n)continue;let l=xt.len(xt.sub(n,a.disp))*(a.kind==="star"?ey:Qx);l>=a.dispR||(a.dispR=Math.exp(Math.log(a.dispR)+(Math.log(l)-Math.log(a.dispR))*a.capW))}}render(e,t,n){this.camPos=e;let r=this.bodies.get("sun"),s=xt.sub(r.disp,e),a=Pf(s),o=t.focalPx,l=n/1e3%1e5,c=this.bodies.get(t.focusId),u=c&&c.kind!=="star"?r0(2.2*c.dispR,7*c.dispR,xt.len(xt.sub(c.disp,e))):1;for(let d of this.list){let h=xt.sub(d.disp,e);uu(d.group.position,h);let p=un(Jx,un(d.rotM,$x));Af.set(p[0],p[1],p[2],0,p[3],p[4],p[5],0,p[6],p[7],p[8],0,0,0,0,1),d.frame.quaternion.setFromRotationMatrix(Af),d.frame.scale.setScalar(d.dispR),d.dist=xt.len(h),d.px=d.dispR/Math.max(d.dist,1e-9)*o,d.Q=p;let g=Tf(p);if(d.kind==="star"){d.mat.uniforms.uRot.value.copy(g),d.mat.uniforms.uTime.value=l,d.glowMat.uniforms.uCenter.value.copy(d.group.position);let b=d.dispR/.34,C=t.height*.3,I=b/d.dist*o;I>C&&(b*=C/I);let S=22;I<S&&(b*=S/I),d.glowMat.uniforms.uSize.value=b,d.glowMat.uniforms.uCore.value=Math.min(.9,d.dispR/b),d.glowMat.uniforms.uIntensity.value=.55,this._updateLOD(d,n);continue}let x=d.mat.uniforms;x.uSunPos.value.copy(a),x.uRot.value.copy(g),x.uTime.value=l,x.uSunRadius.value=r.R*(xt.len(d.disp)||1)/(xt.len(d.real)||1),d.cloudMat&&d.cloudMat.uniforms.uSunPos.value.copy(a);let m=this._occluders(d);x.uOccCount.value=m.length,m.forEach((T,b)=>{let C=Pf(xt.sub(T.disp,e));x.uOcc.value[b].set(C.x,C.y,C.z,T.dispR)});let f=d.f||0,A=new Oe().copy(g).transpose(),M=new Oe().set(1/d.dispR,0,0,0,1/(d.dispR*(1-f)),0,0,0,1/d.dispR);if(A.premultiply(M),d.atmoMat){let T=d.atmoMat.uniforms;T.uCenter.value.copy(d.group.position),T.uW2U.value.copy(A),T.uSunPos.value.copy(a);let b=d.dist<d.dispR*(1+d.def.atmo.height)*1.02;d.atmoMat.side=b?Ut:Nn,d.atmoMat.depthTest=!b}if(d.ringMat){let T=d.ringMat.uniforms;T.uSunPos.value.copy(a),T.uCenter.value.copy(d.group.position),T.uW2U.value.copy(A),T.uNormal.value.set(p[1],p[4],p[7]).normalize(),d.edgeMat&&(d.edgeMat.uniforms.uRadius.value=d.dispR,d.edgeMat.uniforms.uPix.value=1.3/o)}if(d.kind==="moon"){let T=d.parent,b=xt.len(xt.sub(T.disp,e)),C=(d.sat.a||1e5)*d.sM,I=Math.min(C,T.dispR*9),S=1-r0(I*1.4,I*2.8,b);t.focusId===T.id&&(S=Math.max(S,1-r0(I*5,I*12,b)));let v=t.focusId===d.id||t.selectedId===d.id;v&&(S=1),!this.showMoons&&!v&&(S=0),d.vis=S}else d.vis=1;d.group.visible=d.vis>.01,d.group.visible&&this._updateLOD(d,n);let w=d.orbit;if(w){let T=d.parent,b=d.kind==="planet"?d.sP:d.sM;uu(w.line.position,xt.sub(T.disp,e)),w.line.scale.setScalar(b),uu(w.mat.uniforms.uBody.value,xt.sub(d.real,T.real)),w.mat.uniforms.uFade.value=d.dispR*3/b;let C=this.highlight.hover===d,I=this.highlight.orbit===d,S=(d.kind==="planet"?.42:d.R<120?.2:.38)*u;w.mat.uniforms.uOpacity.value=(this.showOrbits||I?1:0)*(C||I?.95:S)*d.vis;let v=C||I?[1,.85,.55]:[w.base.r,w.base.g,w.base.b];w.mat.uniforms.uColor.value.set(v[0],v[1],v[2]),w.line.visible=w.mat.uniforms.uOpacity.value>.003,I&&(this.hlLine.position.copy(w.line.position),this.hlLine.scale.copy(w.line.scale),this.hlMat.opacity=.9*Math.max(d.vis,.3),this.hlMat.resolution.set(t.width,t.height))}}}_occluders(e){if(!this.quality.eclipses)return[];if(e.kind==="moon")return[e.parent];let t=[];for(let n of e.children)n.R>1e3&&n.vis>0&&t.push(n);return t.slice(0,4)}setQuality(e){this.quality=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pixelRatio));for(let t of this.list)t.atmoMat&&(t.atmoMat.uniforms.uSteps.value=e.atmoSteps),t.atmo&&(t.atmo.visible=e.atmosphere),t.tierKey=null,t.tier&&this._loadTier(t,t.tier==="hi"&&e.tier!=="hi"?"mid":t.tier);this.starMat&&(this.starMat.uniforms.uScale.value=this.renderer.getPixelRatio())}};function r0(i,e,t){let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}function ny(i){i=Math.max(1500,Math.min(4e4,i))/100;let e,t,n;i<=66?(e=255,t=99.47*Math.log(i)-161.12,n=i<=19?0:138.52*Math.log(i-10)-305.04):(e=329.7*Math.pow(i-60,-.1332),t=288.12*Math.pow(i-60,-.0755),n=255);let r=s=>Math.min(1,Math.max(0,s/255));return[.55+.45*r(e),.55+.45*r(t),.55+.45*r(n)]}var Lt=Math.PI/180,Ef=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,iy=i=>1-Math.pow(1-i,3),dn=(i,e,t)=>Math.max(e,Math.min(t,i)),Cf=(i,e,t)=>{let n=dn((t-i)/(e-i),0,1);return n*n*(3-2*n)},Rf=i=>new k(i[0],i[2],-i[1]);function hu(i,e,t){let n=dn(N.dot(i,e),-1,1);if(n>.99999)return N.norm(N.lerp(i,e,t));let r=Math.acos(n),s=null;if(n<-.9999){s=Math.abs(i[2])<.9?[0,0,1]:[1,0,0];let o=N.norm(N.cross(i,s));if(e=o,r=Math.PI/2,t*=2,t>1)return hu(o,N.scale(i,-1),t-1)}let a=Math.sin(r);return N.add(N.scale(i,Math.sin((1-t)*r)/a),N.scale(e,Math.sin(t*r)/a))}var a0=class{constructor(e,t,n={}){this.world=e,this.dom=t,this.opts=n,this.focus=e.bodies.get("sun"),this.dist=6e8,this.az=-120*Lt,this.el=22*Lt,this.pan=[0,0,0],this.target={dist:this.dist,az:this.az,el:this.el},this.vel={az:0,el:0},this.flight=null,this.camPos=[0,0,0],this.lookAt=[0,0,0],this.up=[0,0,1],this.ringSide=1,this.listeners=new Set,this.reduced=!!n.reducedMotion}on(e){this.listeners.add(e)}_emit(e,t){for(let n of this.listeners)n(e,t)}frameOf(e){let t=[0,0,1];e&&e.kind==="planet"?t=e.pole:e&&e.kind==="moon"&&e.id!=="moon"&&(t=e.parent.pole),t=N.norm(t);let n=N.cross(t,[0,0,1]);N.len(n)<1e-6&&(n=[1,0,0]),n=N.norm(n);let r=N.cross(t,n);return{up:t,e1:n,e2:r}}offsetFrom(e,t,n,r){let s=Math.cos(r);return N.add(N.add(N.scale(e.e1,t*s*Math.cos(n)),N.scale(e.e2,t*s*Math.sin(n))),N.scale(e.up,t*Math.sin(r)))}anglesFrom(e,t){let n=N.len(t)||1,r=N.dot(t,e.e1),s=N.dot(t,e.e2),a=N.dot(t,e.up);return{dist:n,az:Math.atan2(s,r),el:Math.asin(dn(a/n,-1,1))}}minDist(e){if(!e)return 1;let t=e.kind==="star"?.35:e.def.shading==="gas"||e.def.shading==="ice"?.06:e.def.shading==="earth"?.03:e.def.shading==="titan"?.1:e.def.shading==="venus"?.06:.025;return e.dispR*(1+t)}maxDist(){let e=this.world.bodies.get("neptune");return Math.max(N.len(e.disp)*12,1e9)}idealView(e){let t=this.frameOf(e);if(e.kind==="star")return{frame:t,dist:(e.dispRNat||e.dispR)*4.2,az:this.az,el:18*Lt};let n=N.norm(N.scale(e.disp,-1)),r=this.anglesFrom(t,n),s=e.dispRNat||e.dispR,a=s;e.ringInfo&&e.ringInfo.kind==="texture"&&(a=s*e.ringInfo.outer*.92);let o=this.world.camera,l=Math.min(o.fov*Lt/2,Math.atan(Math.tan(o.fov*Lt/2)*o.aspect))*(o.aspect<1?.72:1),c=e.kind==="moon"?.42:.46,u=a/Math.sin(l*c),d=e.ringInfo&&e.ringInfo.kind==="texture"?(r.el<0?-38:38)*Lt:dn(r.el*.4+16*Lt,-20*Lt,32*Lt),h=r.az+38*Lt;return{frame:t,dist:u,az:h,el:d}}homeView(){let e=this.world.bodies.get("jupiter"),t=this.world.camera.aspect,n=this.frameOf(this.world.bodies.get("sun")),r=this.anglesFrom(n,e.disp).az,s=t<1?2.6/Math.max(t,.45)*.62:t<1.4?2.1:1.8;return{frame:n,dist:N.len(e.disp)*s,az:r-21*Lt,el:13*Lt}}setFocus(e,t=!0){let n=this.frameOf(e),r=N.sub(this.camPos,e.disp),s=this.anglesFrom(n,r);if(this.focus=e,this.pan=t?N.sub(this.lookAt,e.disp):[0,0,0],t){let a=this.anglesFrom(n,N.sub(this.camPos,this.lookAt));Object.assign(this,{dist:a.dist,az:a.az,el:a.el})}else Object.assign(this,{dist:s.dist,az:s.az,el:s.el});this.target={dist:this.dist,az:this.az,el:this.el}}flyTo(e,t={}){let n=t.view||this.idealView(e),r=performance.now(),s=N.add(this.camPos,this.viewDir()),a=this.focus,o=a?N.sub(s,a.disp):[0,0,0],l=N.sub(this.camPos,e.disp),c=Math.max(N.len(l),1e-6),u=Math.abs(Math.log(c/n.dist)),d=Math.acos(dn(N.dot(N.norm(l),N.norm(this.offsetFrom(n.frame,1,n.az,n.el))),-1,1)),h=dn(1.4+u*.38+d*.35,1.6,t.maxDur||7.5);this.reduced&&(h=.001),this.flight={b:e,end:n,t0:r,dur:h,d0:c,dir0:N.norm(l),startLook:s,startFocus:a,startPanOff:o,up0:this.up.slice(),onDone:t.onDone,home:t.home},this.vel.az=this.vel.el=0,this._emit("flightStart",e)}flyHome(){let e=this.world.bodies.get("sun");this.flyTo(e,{view:this.homeView(),home:!0})}cancelFlight(){let e=this.flight;if(!e)return;this.flight=null;let t=e.b,n=this.frameOf(t),r=this.anglesFrom(n,N.sub(this.camPos,this.lookAt));this.focus=t,this.pan=N.sub(this.lookAt,t.disp),Object.assign(this,{dist:r.dist,az:r.az,el:r.el}),this.target={dist:this.dist,az:this.az,el:this.el},this._emit("flightCancel",t)}get flying(){return!!this.flight}rotate(e,t){let n=this.focus&&this.focus.ringInfo&&this.focus.ringInfo.kind==="texture"&&Math.abs(this.target.el)<4*Lt?.3:1;this.vel.az=-e*.0052,this.vel.el=t*.0052*n,this.target.az+=this.vel.az,this.target.el=dn(this.target.el+this.vel.el,-89.3*Lt,89.3*Lt)}zoom(e){this.target.dist=dn(this.target.dist*e,this.minDist(this.focus),this.maxDist())}panBy(e,t,n){let r=this.world.camera,s=this.dist*2*Math.tan(r.fov*Lt/2)/n,a=N.norm(N.sub(this.lookAt,this.camPos)),o=N.norm(N.cross(a,this.up)),l=N.cross(o,a);this.pan=N.add(this.pan,N.add(N.scale(o,-e*s),N.scale(l,t*s)))}resetPan(){this.pan=[0,0,0]}update(e){let t=this.world;if(this.flight)this._stepFlight();else{let l=1-Math.exp(-e*10);if(!this.dragging){let d=Math.exp(-e*5);this.vel.az*=d,this.vel.el*=d,(Math.abs(this.vel.az)>1e-5||Math.abs(this.vel.el)>1e-5)&&(this.target.az+=this.vel.az*e*60*.5,this.target.el=dn(this.target.el+this.vel.el*e*60*.5,-89.3*Lt,89.3*Lt))}this.az+=(this.target.az-this.az)*l,this.el+=(this.target.el-this.el)*l,this.dist=Math.exp(Math.log(this.dist)+(Math.log(this.target.dist)-Math.log(this.dist))*(1-Math.exp(-e*8)));let c=this.frameOf(this.focus);this.up=c.up;let u=N.add(this.focus.disp,this.pan);this.lookAt=u,this.camPos=N.add(u,this.offsetFrom(c,this.dist,this.az,this.el)),this._constrainRings(c)}this._collide();let n=t.camera,r=this.view(),s=Rf(r.dir),a=new ft().lookAt(new k(0,0,0),s.lengthSq()>0?s:new k(0,0,-1),Rf(r.up));n.quaternion.setFromRotationMatrix(a),n.position.set(0,0,0),n.updateMatrixWorld(),t.skyCamera.quaternion.copy(n.quaternion),t.skyCamera.updateMatrixWorld();let o=1e9;for(let l of t.list){if(!l.group.visible&&l!==this.focus)continue;let c=N.len(N.sub(l.disp,this.camPos))-l.dispR*1.25;o=Math.min(o,c)}return n.near=dn(o*.3,.001,5e5),n.far=2e12,this.camPos}view(){let e=N.sub(this.lookAt,this.camPos),t=this.focus,n={dir:e,up:this.up};if(!t||t.kind==="star"||this.flight)return n;let r=N.sub(this.camPos,t.disp),s=N.len(r)/t.dispR-1,a=1-Cf(.25,1.4,s);if(a<=0)return n;let o=N.len(e);if(!(o>0))return n;let l=N.scale(e,1/o),c=w=>{let T=N.sub(w,N.scale(l,N.dot(w,l))),b=N.len(T);return[T,b/(N.len(w)||1)]},[u,d]=c(this.up),h=d>1e-6?N.scale(u,1/N.len(u)):null;if(t.kind==="moon"){let[w,T]=c(N.sub(t.parent.disp,this.camPos));if(T>1e-6){let b=N.scale(w,1/N.len(w)),C=Cf(.04,.25,T),I=h?N.add(N.scale(b,C),N.scale(h,1-C)):b,S=N.len(I);S>1e-6&&(h=N.scale(I,1/S))}}if(!h)return n;let p=this.world.camera.fov*Lt/2,g=Math.asin(dn(1/(1+Math.max(s,0)),0,1)),x=a*Math.max(0,g+.35*p),m=N.add(N.scale(l,Math.cos(x)*o),N.scale(h,Math.sin(x)*o)),f=N.scale(r,1/(N.len(r)||1)),A=N.add(N.scale(this.up,1-a),N.scale(f,a)),M=N.len(A);return{dir:m,up:M>1e-6?N.scale(A,1/M):this.up}}viewDir(){return this.view().dir}_stepFlight(){let e=this.flight,t=performance.now(),n=dn((t-e.t0)/(e.dur*1e3),0,1),r=e.b,s=Ef(n),a=Ef(dn(n*1.15,0,1)),o=iy(dn(n*1.6,0,1)),l=N.norm(this.offsetFrom(e.end.frame,1,e.end.az,e.end.el)),c=hu(e.dir0,l,a),u=Math.exp(Math.log(e.d0)+(Math.log(e.end.dist)-Math.log(e.d0))*s),d=r.disp;this.camPos=N.add(d,N.scale(c,u));let h=e.startFocus?N.add(e.startFocus.disp,e.startPanOff):e.startLook;this.lookAt=N.lerp(h,d,o),this.up=N.norm(hu(N.norm(e.up0),e.end.frame.up,a)),n>=1&&(this.flight=null,this.focus=r,this.pan=[0,0,0],this.dist=e.end.dist,this.az=e.end.az,this.el=e.end.el,this.target={dist:this.dist,az:this.az,el:this.el},this._emit("flightEnd",r),e.onDone&&e.onDone())}_constrainRings(e){let t=this.focus;if(!t||!t.ringInfo||t.ringInfo.kind!=="texture"){this.ringSide=0;return}let n=N.sub(this.camPos,t.disp),r=N.dot(n,t.pole),s=Math.sqrt(Math.max(N.dot(n,n)-r*r,0)),a=t.ringInfo.inner*t.dispR*.995,o=t.ringInfo.outer*t.dispR*1.005,l=t.dispR*6e-4;if(!(s>a&&s<o)){this.ringSide=Math.sign(r)||1;return}let u=this.ringSide||Math.sign(r)||1;if(Math.sign(r)!==u||Math.abs(r)<l){let d=u*l-r;this.camPos=N.add(this.camPos,N.scale(t.pole,d));let h=this.anglesFrom(e,N.sub(this.camPos,N.add(t.disp,this.pan)));this.el=h.el,this.target.el=h.el,this.vel.el=0}this.ringSide=u}_collide(){let e=this.prevCamPos;if(e)for(let t of this.world.list){if(!t.ringInfo||t.ringInfo.kind!=="texture")continue;let n=N.sub(e,t.disp),r=N.sub(this.camPos,t.disp),s=N.dot(n,t.pole),a=N.dot(r,t.pole);if(s===0||Math.sign(s)===Math.sign(a))continue;let o=s/(s-a),l=N.lerp(n,r,o),c=N.len(l);if(c>t.ringInfo.inner*t.dispR*.995&&c<t.ringInfo.outer*t.dispR*1.005){let u=t.dispR*6e-4;this.camPos=N.add(this.camPos,N.scale(t.pole,Math.sign(s)*u-a))}}for(let t of this.world.list){if(t.kind!=="star"&&!t.group.visible)continue;let n=N.sub(this.camPos,t.disp),r=N.len(n),s=t===this.focus?this.minDist(t):t.dispR*1.04;r<s&&r>0&&(this.camPos=N.add(t.disp,N.scale(n,s/r)),t===this.focus&&!this.flight&&(this.dist=Math.max(this.dist,s),this.target.dist=Math.max(this.target.dist,s)))}this.prevCamPos=this.camPos.slice()}};var o0=class{constructor(e,t="textures/"){this.renderer=e,this.base=t,this.cache=new Map,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.maxSize=e.capabilities.maxTextureSize,this.useBitmap=typeof createImageBitmap=="function",this.pending=0,this.listeners=new Set,this.failed=new Set}onChange(e){this.listeners.add(e)}_emit(){for(let e of this.listeners)e(this.pending)}load(e,{srgb:t=!0,repeat:n=!0}={}){let r=this.base+e,s=this.cache.get(r);return s?(s.refs++,s.promise):(s={refs:1,tex:null},this.pending++,this._emit(),s.promise=this._fetch(r).then(a=>(a.colorSpace=t?Dt:Bn,a.anisotropy=this.maxAniso,a.wrapS=n?Hr:Zt,a.wrapT=Zt,a.minFilter=Tn,a.generateMipmaps=!0,a.needsUpdate=!0,s.tex=a,a)).catch(a=>(this.failed.add(e),console.warn("Doku y\xFCklenemedi:",e,a&&a.message),null)).finally(()=>{this.pending--,this._emit()}),this.cache.set(r,s),s.promise)}async _fetch(e){if(this.useBitmap)try{let t=await fetch(e);if(!t.ok)throw new Error("HTTP "+t.status);let n=await t.blob(),r=await createImageBitmap(n,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new Bt(r);return s.flipY=!1,s}catch(t){if(String(t&&t.message).startsWith("HTTP"))throw t;this.useBitmap=!1}return new Promise((t,n)=>new Qs().load(e,t,void 0,()=>n(new Error("y\xFCklenemedi"))))}release(e){let t=this.base+e,n=this.cache.get(t);n&&(n.refs--,n.refs<=0&&(n.tex&&(n.tex.image&&n.tex.image.close&&n.tex.image.close(),n.tex.dispose()),this.cache.delete(t)))}};var Df=i=>Date.parse(i+"T12:00:00Z"),kf=365.25*864e5,ry=(i,e)=>Math.exp(Math.log(i)*(1-e)),ys=[{id:"voyager1",name:"Voyager 1",agency:"NASA",color:"#ffd166",img:"craft/voyager.webp",status:"\xC7al\u0131\u015F\u0131yor \u2014 insan yap\u0131m\u0131 en uzak cisim",text:"J\xFCpiter ve Sat\xFCrn'\xFCn yan\u0131ndan ge\xE7ip G\xFCne\u015F Sistemi'nden \xE7\u0131kt\u0131. 2012'de y\u0131ld\u0131zlararas\u0131 uzaya ge\xE7en ilk ara\xE7 oldu; i\xE7inde D\xFCnya'n\u0131n seslerini ta\u015F\u0131yan alt\u0131n bir plak var.",wiki:"https://en.wikipedia.org/wiki/Voyager_1",wp:[{t:"1977-09-05",at:"earth"},{t:"1979-03-05",at:"jupiter"},{t:"1980-11-12",at:"saturn"},{t:"2040-01-01",line:{ra:17.22,dec:12.1,v:3.6}}],ev:[["1977-09-05","F\u0131rlatma","earth"],["1979-03-05","J\xFCpiter","jupiter"],["1980-11-12","Sat\xFCrn ve Titan","saturn"],["1990-02-14",'"Soluk Mavi Nokta" foto\u011Fraf\u0131',null],["2012-08-25","Y\u0131ld\u0131zlararas\u0131 uzay",null]]},{id:"voyager2",name:"Voyager 2",agency:"NASA",color:"#7fd3ff",img:"craft/voyager.webp",status:"\xC7al\u0131\u015F\u0131yor \u2014 y\u0131ld\u0131zlararas\u0131 uzayda",text:"D\xF6rt dev gezegenin hepsini ziyaret eden tek ara\xE7. Uran\xFCs ve Nept\xFCn'e bug\xFCne kadar giden ba\u015Fka ara\xE7 yok.",wiki:"https://en.wikipedia.org/wiki/Voyager_2",wp:[{t:"1977-08-20",at:"earth"},{t:"1979-07-09",at:"jupiter"},{t:"1981-08-26",at:"saturn"},{t:"1986-01-24",at:"uranus"},{t:"1989-08-25",at:"neptune"},{t:"2040-01-01",line:{ra:20.07,dec:-57.5,v:3.25}}],ev:[["1977-08-20","F\u0131rlatma","earth"],["1979-07-09","J\xFCpiter","jupiter"],["1981-08-26","Sat\xFCrn","saturn"],["1986-01-24","Uran\xFCs","uranus"],["1989-08-25","Nept\xFCn","neptune"],["2018-11-05","Y\u0131ld\u0131zlararas\u0131 uzay",null]]},{id:"pioneer10",name:"Pioneer 10",agency:"NASA",color:"#c9b8ff",img:"craft/pioneer.webp",status:"Sessiz \u2014 son sinyal 2003",text:"Asteroit ku\u015Fa\u011F\u0131n\u0131 ge\xE7en ve J\xFCpiter'in yan\u0131ndan ge\xE7en ilk ara\xE7. \xDCzerinde insanlar\u0131 ve D\xFCnya'n\u0131n yerini g\xF6steren bir plaka ta\u015F\u0131yor.",wiki:"https://en.wikipedia.org/wiki/Pioneer_10",wp:[{t:"1972-03-03",at:"earth"},{t:"1973-12-04",at:"jupiter"},{t:"2040-01-01",line:{ra:5.1,dec:26,v:2.54}}],ev:[["1972-03-03","F\u0131rlatma","earth"],["1973-12-04","J\xFCpiter","jupiter"],["2003-01-23","Son sinyal",null]]},{id:"pioneer11",name:"Pioneer 11",agency:"NASA",color:"#b0e57c",img:"craft/pioneer.webp",status:"Sessiz \u2014 son sinyal 1995",text:"Sat\xFCrn'\xFCn yan\u0131ndan ge\xE7en ilk ara\xE7. Voyager'lara yol g\xF6sterdi.",wiki:"https://en.wikipedia.org/wiki/Pioneer_11",wp:[{t:"1973-04-06",at:"earth"},{t:"1974-12-03",at:"jupiter"},{t:"1979-09-01",at:"saturn"},{t:"2040-01-01",line:{ra:18.87,dec:-8.5,v:2.37}}],ev:[["1973-04-06","F\u0131rlatma","earth"],["1974-12-03","J\xFCpiter","jupiter"],["1979-09-01","Sat\xFCrn","saturn"],["1995-09-30","Son sinyal",null]]},{id:"newhorizons",name:"New Horizons",agency:"NASA",color:"#ff9fb2",img:null,status:"\xC7al\u0131\u015F\u0131yor \u2014 Kuiper Ku\u015Fa\u011F\u0131'nda",text:"Pl\xFCton'un yan\u0131ndan ge\xE7en ilk ara\xE7: kalp bi\xE7imli buz ovas\u0131n\u0131 g\xF6sterdi. Ard\u0131ndan Arrokoth adl\u0131 k\xFC\xE7\xFCk buz d\xFCnyas\u0131n\u0131 ziyaret etti.",wiki:"https://en.wikipedia.org/wiki/New_Horizons",wp:[{t:"2006-01-19",at:"earth"},{t:"2007-02-28",at:"jupiter"},{t:"2015-07-14",at:"pluto"},{t:"2040-01-01",line:{ra:19.35,dec:-20.4,v:2.9}}],ev:[["2006-01-19","F\u0131rlatma","earth"],["2007-02-28","J\xFCpiter","jupiter"],["2015-07-14","Pl\xFCton",null],["2019-01-01","Arrokoth",null]]},{id:"cassini",name:"Cassini\u2013Huygens",agency:"NASA / ESA / ASI",color:"#ffb35c",img:"craft/cassini.webp",status:"Tamamland\u0131 \u2014 2017",text:"Sat\xFCrn \xE7evresinde 13 y\u0131l dola\u015Ft\u0131. Huygens sondas\u0131 Titan'a indi; Enceladus'un gayzerleri ke\u015Ffedildi. G\xF6rev, arac\u0131n Sat\xFCrn'e dalmas\u0131yla bitti.",wiki:"https://en.wikipedia.org/wiki/Cassini%E2%80%93Huygens",wp:[{t:"1997-10-15",at:"earth"},{t:"1998-04-26",at:"venus"},{t:"1999-06-24",at:"venus"},{t:"1999-08-18",at:"earth"},{t:"2000-12-30",at:"jupiter"},{t:"2004-07-01",at:"saturn"},{t:"2017-09-15",at:"saturn"}],ev:[["1997-10-15","F\u0131rlatma","earth"],["1998-04-26","Ven\xFCs","venus"],["1999-08-18","D\xFCnya","earth"],["2000-12-30","J\xFCpiter","jupiter"],["2004-07-01","Sat\xFCrn y\xF6r\xFCngesi","saturn"],["2005-01-14","Huygens Titan'a indi","titan"],["2017-09-15","B\xFCy\xFCk final","saturn"]]},{id:"galileo",name:"Galileo",agency:"NASA",color:"#9ad0a5",img:"craft/galileo.webp",status:"Tamamland\u0131 \u2014 2003",text:"J\xFCpiter y\xF6r\xFCngesine giren ilk ara\xE7. J\xFCpiter'in atmosferine bir sonda b\u0131rakt\u0131 ve Europa'n\u0131n buzunun alt\u0131nda okyanus olabilece\u011Fine dair ipu\xE7lar\u0131 buldu.",wiki:"https://en.wikipedia.org/wiki/Galileo_(spacecraft)",wp:[{t:"1989-10-18",at:"earth"},{t:"1990-02-10",at:"venus"},{t:"1990-12-08",at:"earth"},{t:"1992-12-08",at:"earth"},{t:"1995-12-07",at:"jupiter"},{t:"2003-09-21",at:"jupiter"}],ev:[["1989-10-18","F\u0131rlatma","earth"],["1990-02-10","Ven\xFCs","venus"],["1992-12-08","D\xFCnya","earth"],["1995-12-07","J\xFCpiter y\xF6r\xFCngesi","jupiter"],["2003-09-21","G\xF6rev sonu","jupiter"]]},{id:"juno",name:"Juno",agency:"NASA",color:"#ffe08a",img:"craft/juno.webp",status:"J\xFCpiter y\xF6r\xFCngesinde (2016'dan beri)",text:"J\xFCpiter'in kutuplar\u0131n\u0131n \xFCzerinden ge\xE7erek gezegenin i\xE7ini, manyetik alan\u0131n\u0131 ve uydular\u0131n\u0131 inceliyor. G\xFCne\u015F paneliyle bu kadar uza\u011Fa giden ilk ara\xE7.",wiki:"https://en.wikipedia.org/wiki/Juno_(spacecraft)",wp:[{t:"2011-08-05",at:"earth"},{t:"2013-10-09",at:"earth"},{t:"2016-07-04",at:"jupiter"},{t:"2026-12-31",at:"jupiter"}],ev:[["2011-08-05","F\u0131rlatma","earth"],["2013-10-09","D\xFCnya","earth"],["2016-07-04","J\xFCpiter y\xF6r\xFCngesi","jupiter"],["2024-02-03","Io'ya 1.500 km","io"]]},{id:"messenger",name:"MESSENGER",agency:"NASA",color:"#d7c49e",img:"craft/messenger.webp",status:"Tamamland\u0131 \u2014 2015",text:"Merk\xFCr y\xF6r\xFCngesine giren ilk ara\xE7. G\xFCne\u015F'e bu kadar yak\u0131n olmas\u0131na ra\u011Fmen Merk\xFCr'\xFCn g\xF6lgede kalan kraterlerinde buz buldu.",wiki:"https://en.wikipedia.org/wiki/MESSENGER",wp:[{t:"2004-08-03",at:"earth"},{t:"2005-08-02",at:"earth"},{t:"2006-10-24",at:"venus"},{t:"2007-06-05",at:"venus"},{t:"2008-01-14",at:"mercury"},{t:"2008-10-06",at:"mercury"},{t:"2009-09-29",at:"mercury"},{t:"2011-03-18",at:"mercury"},{t:"2015-04-30",at:"mercury"}],ev:[["2004-08-03","F\u0131rlatma","earth"],["2006-10-24","Ven\xFCs","venus"],["2008-01-14","Merk\xFCr","mercury"],["2011-03-18","Merk\xFCr y\xF6r\xFCngesi","mercury"],["2015-04-30","G\xF6rev sonu","mercury"]]},{id:"bepicolombo",name:"BepiColombo",agency:"ESA / JAXA",color:"#8fb8ff",img:null,status:"Merk\xFCr y\xF6r\xFCngesinde (21 Kas\u0131m 2026)",text:"\u0130ki ara\xE7tan olu\u015Fan g\xF6rev 8 y\u0131ll\u0131k yolculukta D\xFCnya, Ven\xFCs ve Merk\xFCr'\xFCn yan\u0131ndan 9 kez ge\xE7erek h\u0131z ayarlad\u0131; 21 Kas\u0131m 2026'da Merk\xFCr y\xF6r\xFCngesine girdi.",wiki:"https://en.wikipedia.org/wiki/BepiColombo",wp:[{t:"2018-10-20",at:"earth"},{t:"2020-04-10",at:"earth"},{t:"2020-10-15",at:"venus"},{t:"2021-08-10",at:"venus"},{t:"2021-10-01",at:"mercury"},{t:"2022-06-23",at:"mercury"},{t:"2023-06-19",at:"mercury"},{t:"2024-09-04",at:"mercury"},{t:"2024-12-01",at:"mercury"},{t:"2025-01-08",at:"mercury"},{t:"2026-11-21",at:"mercury"},{t:"2028-12-31",at:"mercury"}],ev:[["2018-10-20","F\u0131rlatma","earth"],["2020-10-15","Ven\xFCs","venus"],["2021-10-01","\u0130lk Merk\xFCr ge\xE7i\u015Fi","mercury"],["2026-11-21","Merk\xFCr y\xF6r\xFCngesi","mercury"]]},{id:"curiosity",name:"Curiosity",agency:"NASA",color:"#ff8a5c",img:"craft/curiosity.webp",status:"Mars'ta \xE7al\u0131\u015F\u0131yor (2012'den beri)",text:"Araba b\xFCy\xFCkl\xFC\u011F\xFCnde bir gezgin. Gale kraterinde eski g\xF6l izleri buldu; ya\u015Fam\u0131 destekleyebilecek ko\u015Fullar\u0131n bir zamanlar Mars'ta oldu\u011Funu g\xF6sterdi.",wiki:"https://en.wikipedia.org/wiki/Curiosity_(rover)",wp:[{t:"2011-11-26",at:"earth"},{t:"2012-08-06",at:"mars"},{t:"2030-01-01",at:"mars"}],ev:[["2011-11-26","F\u0131rlatma","earth"],["2012-08-06","Mars'a ini\u015F","mars"]]},{id:"perseverance",name:"Perseverance ve Ingenuity",agency:"NASA",color:"#ff6b6b",img:"craft/perseverance.webp",status:"Mars'ta \xE7al\u0131\u015F\u0131yor (2021'den beri)",text:"Jezero kraterinde ileride D\xFCnya'ya getirilmek \xFCzere kaya \xF6rnekleri topluyor. Yan\u0131ndaki Ingenuity, ba\u015Fka bir gezegende u\xE7an ilk helikopter oldu.",wiki:"https://en.wikipedia.org/wiki/Perseverance_(rover)",wp:[{t:"2020-07-30",at:"earth"},{t:"2021-02-18",at:"mars"},{t:"2030-01-01",at:"mars"}],ev:[["2020-07-30","F\u0131rlatma","earth"],["2021-02-18","Mars'a ini\u015F","mars"],["2021-04-19","Ingenuity'nin ilk u\xE7u\u015Fu","mars"]]},{id:"juice",name:"Juice",agency:"ESA",color:"#5ce1c6",img:null,status:"Yolda \u2014 J\xFCpiter'e Temmuz 2031",text:"J\xFCpiter'in buzlu uydular\u0131 Ganymede, Europa ve Callisto'yu inceleyecek. 2034'te Ganymede y\xF6r\xFCngesine girerek ba\u015Fka bir gezegenin uydusunun \xE7evresinde dolanan ilk ara\xE7 olacak.",wiki:"https://en.wikipedia.org/wiki/Jupiter_Icy_Moons_Explorer",wp:[{t:"2023-04-14",at:"earth"},{t:"2024-08-20",at:"earth"},{t:"2025-08-31",at:"venus"},{t:"2026-09-28",at:"earth"},{t:"2029-01-18",at:"earth"},{t:"2031-07-20",at:"jupiter"},{t:"2035-09-28",at:"jupiter"}],ev:[["2023-04-14","F\u0131rlatma","earth"],["2024-08-20","Ay ve D\xFCnya","earth"],["2025-08-31","Ven\xFCs","venus"],["2026-09-28","D\xFCnya","earth"],["2029-01-18","Son D\xFCnya ge\xE7i\u015Fi","earth"],["2031-07-20","J\xFCpiter (plan)","jupiter"]]},{id:"clipper",name:"Europa Clipper",agency:"NASA",color:"#b7f0ff",img:null,status:"Yolda \u2014 J\xFCpiter'e Nisan 2030",text:"NASA'n\u0131n \u015Fimdiye kadarki en b\xFCy\xFCk gezegen arac\u0131. Europa'n\u0131n buzunun alt\u0131ndaki okyanusun ya\u015Fama uygun olup olmad\u0131\u011F\u0131n\u0131 ara\u015Ft\u0131rmak i\xE7in Europa'n\u0131n yan\u0131ndan 49 kez ge\xE7ecek.",wiki:"https://en.wikipedia.org/wiki/Europa_Clipper",wp:[{t:"2024-10-14",at:"earth"},{t:"2025-03-01",at:"mars"},{t:"2026-12-03",at:"earth"},{t:"2030-04-11",at:"jupiter"},{t:"2034-12-31",at:"jupiter"}],ev:[["2024-10-14","F\u0131rlatma","earth"],["2025-03-01","Mars","mars"],["2026-12-03","D\xFCnya","earth"],["2030-04-11","J\xFCpiter (plan)","jupiter"]]}],vs=Object.fromEntries(ys.map(i=>[i.id,i])),fu={sun:[[1995,"SOHO (ESA/NASA)","30 y\u0131l\u0131 a\u015Fk\u0131n s\xFCredir G\xFCne\u015F'i kesintisiz izliyor; binlerce kuyrukluy\u0131ld\u0131z ke\u015Ffetti."],[2018,"Parker G\xFCne\u015F Sondas\u0131 (NASA)","G\xFCne\u015F'in d\u0131\u015F atmosferine giren ilk ara\xE7. 24 Aral\u0131k 2024'te G\xFCne\u015F y\xFCzeyine 6,1 milyon km yakla\u015Ft\u0131."],[2020,"Solar Orbiter (ESA/NASA)","G\xFCne\u015F'in kutuplar\u0131n\u0131 ilk kez g\xF6r\xFCnt\xFCledi."]],mercury:[[1974,"Mariner 10 (NASA)","Merk\xFCr'\xFCn yan\u0131ndan ge\xE7en ve ilk yak\u0131n foto\u011Fraflar\u0131n\u0131 \xE7eken ara\xE7."],[2011,"MESSENGER (NASA)","Merk\xFCr y\xF6r\xFCngesine giren ilk ara\xE7 (2011\u20132015).","messenger"],[2026,"BepiColombo (ESA/JAXA)","21 Kas\u0131m 2026'da Merk\xFCr y\xF6r\xFCngesine girdi.","bepicolombo"]],venus:[[1962,"Mariner 2 (NASA)","Ba\u015Fka bir gezegene ba\u015Far\u0131yla ula\u015Fan ilk ara\xE7."],[1970,"Venera 7 (SSCB)","Ba\u015Fka bir gezegenin y\xFCzeyinden veri g\xF6nderen ilk ara\xE7."],[1982,"Venera 13 (SSCB)","Ven\xFCs y\xFCzeyinden ilk renkli foto\u011Fraflar\u0131 \xE7ekti."],[1990,"Magellan (NASA)","Kal\u0131n bulutlar\u0131n alt\u0131ndaki y\xFCzeyi radarla haritalad\u0131."],[2015,"Akatsuki (JAXA)","Ven\xFCs'\xFCn atmosferini y\xF6r\xFCngeden inceledi."]],earth:[[1968,"Apollo 8 (NASA)",`Ay'\u0131n arkas\u0131ndan \xFCnl\xFC "D\xFCnya'n\u0131n do\u011Fu\u015Fu" foto\u011Fraf\u0131n\u0131 \xE7ekti.`],[1990,"Voyager 1 (NASA)",`6 milyar km uzaktan D\xFCnya'y\u0131 minicik bir nokta olarak g\xF6steren "Soluk Mavi Nokta" foto\u011Fraf\u0131n\u0131 \xE7ekti.`,"voyager1"],[2026,"Juice ve Europa Clipper","J\xFCpiter yolunda D\xFCnya'n\u0131n yan\u0131ndan ge\xE7erek h\u0131z kazan\u0131yorlar (Juice: 28 Eyl\xFCl 2026, Europa Clipper: 3 Aral\u0131k 2026).","clipper"]],moon:[[1959,"Luna 2 (SSCB)","Ay'a ula\u015Fan ilk insan yap\u0131m\u0131 cisim."],[1966,"Luna 9 (SSCB)","Ay'a yumu\u015Fak ini\u015F yapan ilk ara\xE7."],[1969,"Apollo 11 (NASA)","Neil Armstrong ve Buzz Aldrin, 20 Temmuz 1969'da Ay'da y\xFCr\xFCyen ilk insanlar oldu."],[1972,"Apollo 17 (NASA)","Ay'a inen son insanl\u0131 g\xF6rev."],[2019,"Chang'e 4 (\xC7in)","Ay'\u0131n uzak y\xFCz\xFCne inen ilk ara\xE7."],[2024,"Chang'e 6 (\xC7in)","Ay'\u0131n uzak y\xFCz\xFCnden ilk kez toprak \xF6rne\u011Fi getirdi."],[2026,"Artemis II (NASA)","1 Nisan 2026'da f\u0131rlat\u0131ld\u0131; d\xF6rt astronotu 1972'den bu yana ilk kez Ay'\u0131n \xE7evresine g\xF6t\xFCrd\xFC."]],mars:[[1965,"Mariner 4 (NASA)","Mars'\u0131n ilk yak\u0131n foto\u011Fraflar\u0131n\u0131 \xE7ekti."],[1971,"Mariner 9 (NASA)","Ba\u015Fka bir gezegenin y\xF6r\xFCngesine giren ilk ara\xE7."],[1976,"Viking 1 (NASA)","Mars'a inip y\u0131llarca \xE7al\u0131\u015Fan ilk ara\xE7."],[1997,"Mars Pathfinder (NASA)","Sojourner, Mars'ta dola\u015Fan ilk gezgin oldu."],[2004,"Spirit ve Opportunity (NASA)","\u0130kiz gezginler; Opportunity 14 y\u0131l \xE7al\u0131\u015Ft\u0131."],[2012,"Curiosity (NASA)","Gale kraterinde eski g\xF6l izleri buldu.","curiosity"],[2021,"Perseverance ve Ingenuity (NASA)","\xD6rnek topluyor; Ingenuity ba\u015Fka bir gezegende u\xE7an ilk helikopter.","perseverance"],[2021,"Tianwen-1 ve Zhurong (\xC7in)","\xC7in'in ilk Mars y\xF6r\xFCnge arac\u0131 ve gezgini."]],jupiter:[[1973,"Pioneer 10 (NASA)","J\xFCpiter'in yan\u0131ndan ge\xE7en ilk ara\xE7.","pioneer10"],[1979,"Voyager 1 ve 2 (NASA)","J\xFCpiter'in ince halkas\u0131n\u0131 ve Io'nun volkanlar\u0131n\u0131 ke\u015Ffetti.","voyager1"],[1995,"Galileo (NASA)","J\xFCpiter y\xF6r\xFCngesine giren ilk ara\xE7.","galileo"],[2016,"Juno (NASA)","Kutuplar\u0131n\u0131n \xFCzerinden ge\xE7erek J\xFCpiter'in i\xE7ini inceliyor.","juno"],[2030,"Europa Clipper (NASA)","Nisan 2030'da varacak.","clipper"],[2031,"Juice (ESA)","Temmuz 2031'de varacak.","juice"]],saturn:[[1979,"Pioneer 11 (NASA)","Sat\xFCrn'\xFCn yan\u0131ndan ge\xE7en ilk ara\xE7.","pioneer11"],[1980,"Voyager 1 ve 2 (NASA)","Halkalar\u0131n ayr\u0131nt\u0131l\u0131 yap\u0131s\u0131n\u0131 ilk kez g\xF6sterdi.","voyager2"],[2004,"Cassini\u2013Huygens (NASA/ESA/ASI)","13 y\u0131l Sat\xFCrn'\xFCn \xE7evresinde dola\u015Ft\u0131.","cassini"]],uranus:[[1986,"Voyager 2 (NASA)","Uran\xFCs'e giden tek ara\xE7; 10 yeni uydu ke\u015Ffetti.","voyager2"]],neptune:[[1989,"Voyager 2 (NASA)","Nept\xFCn'e giden tek ara\xE7; B\xFCy\xFCk Karanl\u0131k Leke'yi ve Triton'un gayzerlerini g\xF6rd\xFC.","voyager2"]],titan:[[2005,"Huygens (ESA)","14 Ocak 2005'te Titan'a indi: D\xFCnya'dan en uzak ini\u015F.","cassini"],[2028,"Dragonfly (NASA)","Titan'da u\xE7acak bir drone; f\u0131rlat\u0131lmas\u0131 2028 i\xE7in planlan\u0131yor."]],europa:[[1996,"Galileo (NASA)","Buzun alt\u0131nda tuzlu bir okyanus olabilece\u011Fine dair ilk g\xFC\xE7l\xFC ipu\xE7lar\u0131n\u0131 buldu.","galileo"],[2031,"Europa Clipper (NASA)","Europa'n\u0131n yan\u0131ndan 49 kez ge\xE7ecek.","clipper"]],io:[[1979,"Voyager 1 (NASA)","Ba\u015Fka bir d\xFCnyada etkin volkanlar\u0131 ilk kez g\xF6rd\xFC.","voyager1"],[2024,"Juno (NASA)","Aral\u0131k 2023 ve \u015Eubat 2024'te Io'ya yakla\u015F\u0131k 1.500 km yakla\u015Ft\u0131.","juno"]],ganymede:[[2021,"Juno (NASA)","Ganymede'in yan\u0131ndan yak\u0131n ge\xE7i\u015F yapt\u0131.","juno"],[2034,"Juice (ESA)","Ganymede y\xF6r\xFCngesine girecek.","juice"]],callisto:[[1996,"Galileo (NASA)","Callisto'yu defalarca yak\u0131ndan g\xF6r\xFCnt\xFCledi.","galileo"]],enceladus:[[2015,"Cassini (NASA/ESA/ASI)","G\xFCney kutbundan f\u0131\u015Fk\u0131ran su buhar\u0131 gayzerlerinin i\xE7inden ge\xE7ti.","cassini"]],triton:[[1989,"Voyager 2 (NASA)","Triton'da azot gayzerleri g\xF6rd\xFC.","voyager2"]]},pu={miranda:"uranus",ariel:"uranus",umbriel:"uranus",titania:"uranus",oberon:"uranus",mimas:"saturn",tethys:"saturn",dione:"saturn",rhea:"saturn",iapetus:"saturn",phobos:"mars",deimos:"mars"},Of={sun:"G\xFCne\u015F'in i\xE7ine yakla\u015F\u0131k 1,3 milyon D\xFCnya s\u0131\u011Far. I\u015F\u0131\u011F\u0131n\u0131n bize ula\u015Fmas\u0131 8 dakika 20 saniye s\xFCrer.",mercury:"Merk\xFCr'de bir g\xFCn (g\xFCn do\u011Fumundan sonraki g\xFCn do\u011Fumuna) 176 D\xFCnya g\xFCn\xFC s\xFCrer; bu, Merk\xFCr'\xFCn bir y\u0131l\u0131ndan uzundur.",venus:"Ven\xFCs ters y\xF6nde d\xF6ner: orada G\xFCne\u015F bat\u0131dan do\u011Far. Merk\xFCr'den daha uzak oldu\u011Fu h\xE2lde en s\u0131cak gezegendir (yakla\u015F\u0131k 465 \xB0C).",earth:"D\xFCnya, G\xFCne\u015F'in \xE7evresinde saatte yakla\u015F\u0131k 107.000 km h\u0131zla dolan\u0131r. Bunu hi\xE7 hissetmeyiz!",moon:"Ay her y\u0131l D\xFCnya'dan yakla\u015F\u0131k 3,8 cm uzakla\u015F\u0131yor. Astronotlar\u0131n ayak izleri r\xFCzg\xE2r olmad\u0131\u011F\u0131 i\xE7in milyonlarca y\u0131l kalabilir.",mars:"Mars'taki Olympus Mons yanarda\u011F\u0131 yakla\u015F\u0131k 22 km y\xFCksekli\u011Finde: Everest'in neredeyse 2,5 kat\u0131.",jupiter:"J\xFCpiter'in B\xFCy\xFCk K\u0131rm\u0131z\u0131 Leke'si, i\xE7ine D\xFCnya s\u0131\u011Fabilecek b\xFCy\xFCkl\xFCkte ve y\xFCzlerce y\u0131ld\u0131r s\xFCren bir f\u0131rt\u0131nad\u0131r.",saturn:"Sat\xFCrn sudan daha az yo\u011Fundur: dev bir k\xFCvete s\u0131\u011Fsayd\u0131 y\xFCzerdi. Halkalar\u0131 buz ve kaya par\xE7alar\u0131ndan olu\u015Fur.",uranus:"Uran\xFCs yan yatm\u0131\u015F d\xF6ner. Kutuplar\u0131 42 y\u0131l boyunca G\xFCne\u015F g\xF6r\xFCr, sonraki 42 y\u0131l karanl\u0131kta kal\u0131r.",neptune:"G\xFCne\u015F Sistemi'nin en h\u0131zl\u0131 r\xFCzg\xE2rlar\u0131 Nept\xFCn'de eser: saatte 2.000 km'yi a\u015Far.",titan:"Titan'da ya\u011Fmur ya\u011Far, \u0131rmaklar ve g\xF6ller vard\u0131r; ama bunlar sudan de\u011Fil s\u0131v\u0131 metandan olu\u015Fur.",europa:"Europa'n\u0131n buzunun alt\u0131ndaki okyanusta D\xFCnya'daki b\xFCt\xFCn okyanuslardan daha fazla su olabilir.",io:"Io, G\xFCne\u015F Sistemi'nin en volkanik yeridir: y\xFCzlerce etkin yanarda\u011F\u0131 vard\u0131r.",ganymede:"Ganymede, Merk\xFCr gezegeninden bile b\xFCy\xFCkt\xFCr ve kendi manyetik alan\u0131 olan tek uydudur.",callisto:"Callisto, G\xFCne\u015F Sistemi'nin en \xE7ok kraterle kapl\u0131 y\xFCzeylerinden birine sahiptir.",enceladus:"Enceladus'un g\xFCney kutbundan uzaya su buhar\u0131 ve buz f\u0131\u015Fk\u0131r\u0131r; Sat\xFCrn'\xFCn E halkas\u0131 bu buzdan olu\u015Fur.",triton:"Triton, gezegeninin d\xF6n\xFC\u015F\xFCn\xFCn tersine dolanan tek b\xFCy\xFCk uydudur.",phobos:"Phobos Mars'a her y\xFCzy\u0131lda yakla\u015F\u0131k 2 metre yakla\u015F\u0131yor; milyonlarca y\u0131l sonra par\xE7alan\u0131p bir halka olu\u015Fturabilir.",iapetus:"Iapetus'un bir y\xFCz\xFC k\xF6m\xFCr gibi koyu, \xF6b\xFCr y\xFCz\xFC kar gibi parlakt\u0131r.",mimas:"Mimas'taki dev Herschel krateri, uyduyu Star Wars'taki \xD6l\xFCm Y\u0131ld\u0131z\u0131'na benzetir.",miranda:"Miranda'da G\xFCne\u015F Sistemi'nin bilinen en y\xFCksek u\xE7urumlar\u0131ndan biri olan Verona Rupes vard\u0131r."},mu={sun:"Parker G\xFCne\u015F Sondas\u0131, G\xFCne\u015F'e en \xE7ok yakla\u015Ft\u0131\u011F\u0131nda saatte yakla\u015F\u0131k 690.000 km h\u0131zla gidiyordu: insan yap\u0131m\u0131 en h\u0131zl\u0131 cisim.",mercury:"MESSENGER, Merk\xFCr y\xF6r\xFCngesine 6,5 y\u0131lda girebildi (2004\u20132011). G\xFCne\u015F'e do\u011Fru gitmek, frenlemeyi zorla\u015Ft\u0131r\u0131r.",venus:"Venera 7, Ven\xFCs'e yakla\u015F\u0131k 4 ayda ula\u015Ft\u0131 (1970).",moon:"Apollo 11 astronotlar\u0131 Ay'a yakla\u015F\u0131k 3 g\xFCnde ula\u015Ft\u0131 (1969).",mars:"Perseverance, Mars'a yakla\u015F\u0131k 7 ayda ula\u015Ft\u0131 (2020\u20132021).",jupiter:"Juno, J\xFCpiter'e 5 y\u0131lda ula\u015Ft\u0131 (2011\u20132016). New Horizons ise yan\u0131ndan 13 ayda ge\xE7ti.",saturn:"Cassini, Sat\xFCrn'e yakla\u015F\u0131k 7 y\u0131lda ula\u015Ft\u0131 (1997\u20132004).",uranus:"Voyager 2, Uran\xFCs'e yakla\u015F\u0131k 8,5 y\u0131lda ula\u015Ft\u0131 (1977\u20131986).",neptune:"Voyager 2, Nept\xFCn'e 12 y\u0131lda ula\u015Ft\u0131 (1977\u20131989).",titan:"Huygens, Cassini'nin s\u0131rt\u0131nda yakla\u015F\u0131k 7 y\u0131l yolculuk ettikten sonra Titan'a indi (2005).",europa:"Europa Clipper 2024'te f\u0131rlat\u0131ld\u0131; J\xFCpiter'e 5,5 y\u0131lda (Nisan 2030) varacak."},sy=(i,e)=>{let t=i*Math.PI/12,n=e*Math.PI/180;return bn([Math.cos(n)*Math.cos(t),Math.cos(n)*Math.sin(t),Math.sin(n)])};function If(i,e){if(i==="pluto"){let t=ya(we.Pluto,vr(e));return N.scale(bn([t.x,t.y,t.z]),qt)}return eu(i,vr(e))}var Lf=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[e,Math.atan2(i[1],i[0]),Math.asin(i[2]/e)]},ay=(i,e,t)=>[i*Math.cos(t)*Math.cos(e),i*Math.cos(t)*Math.sin(e),i*Math.sin(t)],l0=class{constructor(e){this.world=e,this.group=new xn,this.group.renderOrder=2,e.scene.add(this.group),this.shown=new Set,this.focus=null,this.items=new Map,this.builtT=-1;for(let t of ys)this._prepare(t)}_prepare(e){let t=e.wp.map(n=>({...n,ms:Df(n.t)}));for(let n=0;n<t.length;n++){let r=t[n];if(r.at&&(r.real=If(r.at,r.ms)),r.line){let s=t[n-1];r.u=sy(r.line.ra,r.line.dec),r.v=r.line.v*qt/kf,r.from=s}}e._wps=t,e.start=t[0].ms,e.end=t[t.length-1].ms,e._events=e.ev.map(([n,r,s])=>({ms:Df(n),t:n,label:r,body:s}))}scaleOf(e,t){let n=this.world;if(e&&e!=="pluto"){let r=n.bodies.get(e);if(r&&r.kind==="planet")return n.planetScale(r)}return t>0?ry(du(t/qt),n.scaleT):1}bodyDisp(e,t){let n=If(e,t);return N.scale(n,this.scaleOf(e,N.len(n)))}posAt(e,t){let n=e._wps;if(t<e.start||t>e.end)return null;let r=0;for(;r<n.length-2&&t>n[r+1].ms;)r++;let s=n[r],a=n[r+1];if(a.line){let T=N.add(s.real,N.scale(a.u,a.v*(t-s.ms))),b=Math.min(1,(t-s.ms)/(2*kf)),C=this.scaleOf(s.at,N.len(s.real)),I=this.scaleOf(null,N.len(T));return N.scale(T,Math.exp(Math.log(C)*(1-b)+Math.log(I)*b))}if(s.at&&s.at===a.at)return this.bodyDisp(s.at,t);let o=(t-s.ms)/(a.ms-s.ms),l=this.bodyDisp(s.at,s.ms),c=this.bodyDisp(a.at,a.ms),[u,d,h]=Lf(l),[p,g,x]=Lf(c),m=g-d;m=(m%(2*Math.PI)+2*Math.PI)%(2*Math.PI);let f=Math.sqrt(N.len(s.real)*N.len(a.real)),A=Math.sqrt(_a/(f*f*f))*(a.ms-s.ms)/1e3,M=Math.max(0,Math.round((A-m)/(2*Math.PI))),w=m+2*Math.PI*M;return ay(Math.exp(Math.log(u)*(1-o)+Math.log(p)*o),d+w*o,h+(x-h)*o)}_build(e){let t=e._wps,n=[];for(let a=0;a<t.length-1;a++){let o=t[a],l=t[a+1],c=(l.ms-o.ms)/864e5,u=Math.ceil(c/20);!l.line&&!(o.at&&o.at===l.at)&&(u=Math.max(u,60)),u=Math.min(Math.max(u,12),900);for(let d=0;d<u;d++)n.push(o.ms+(l.ms-o.ms)*d/u)}n.push(e.end);let r=new Float32Array(n.length*3);n.forEach((a,o)=>{let l=this.posAt(e,a)||[0,0,0];r[o*3]=l[0],r[o*3+1]=l[2],r[o*3+2]=-l[1]});let s=this.items.get(e.id);if(s)s.attr.array=r,s.attr.count=n.length,s.attr.needsUpdate=!0,s.all.geometry.setDrawRange(0,1/0);else{let a=new Et(r,3),o=new Pt;o.setAttribute("position",a);let l=new Pt;l.setAttribute("position",a);let c=new $e(e.color),u=new nr(o,new tr({color:c,transparent:!0,opacity:.3,depthWrite:!1})),d=new nr(l,new tr({color:c,transparent:!0,opacity:.95,depthWrite:!1}));u.frustumCulled=d.frustumCulled=!1;let h=new xn;h.add(u,d),this.group.add(h),s={m:e,g:h,all:u,past:d,attr:a,times:n},this.items.set(e.id,s)}return s.times=n,s}setShown(e,t){let n=vs[e];n&&(t?(this.shown.add(e),(!this.items.has(e)||this.builtFor(e)!==this.world.scaleT)&&(this._build(n),this.items.get(e).t=this.world.scaleT)):this.shown.delete(e))}builtFor(e){let t=this.items.get(e);return t?t.t:null}update(e,t){this.group.position.set(-t[0],-t[2],t[1]);let n=[];for(let[r,s]of this.items){let a=this.shown.has(r);if(s.g.visible=a,!a)continue;Math.abs(s.t-this.world.scaleT)>.001&&(this._build(s.m),s.t=this.world.scaleT);let o=this.focus===r;s.all.material.opacity=o?.45:.22,s.past.material.opacity=o?1:.7;let l=s.times,c=0,u=l.length;for(;c<u;){let h=c+u>>1;l[h]<=e?c=h+1:u=h}s.past.geometry.setDrawRange(0,c);let d=this.posAt(s.m,e);d&&n.push({m:s.m,disp:d})}return n}};function _s(i){let e=(s,a=0)=>s.toLocaleString("tr-TR",{maximumFractionDigits:a,minimumFractionDigits:0});if(i<1)return`${e(i*60)} dakika`;if(i<48)return`${e(i,i<10?1:0)} saat`;let t=i/24;if(t<60)return`${e(t)} g\xFCn`;let n=t/365.25;if(n<2)return`${e(t/30.44)} ay`;if(n<1e3)return`${e(n,n<10?1:0)} y\u0131l`;let r=Math.pow(10,Math.floor(Math.log10(n))-1);return`${e(Math.round(n/r)*r)} y\u0131l`}var ce=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),gu={},Wt=(i=0,e=0)=>{var t;return gu[t=i+"/"+e]||(gu[t]=new Intl.NumberFormat("tr-TR",{maximumFractionDigits:i,minimumFractionDigits:e}))};function c0(i){return i==null||!isFinite(i)?"\u2014":i>=1e9?`${Wt(2).format(i/1e9)} milyar km`:i>=1e6?`${Wt(i>=1e8?1:2).format(i/1e6)} milyon km`:`${Wt(i<100?1:0).format(i)} km`}var Uf=i=>`${Wt(i/qt<.1?5:i/qt<2?4:3).format(i/qt)} AB`;function oy(i){if(i==null||!isFinite(i))return"\u2014";let e=Math.abs(i);return e<2?`${Wt(2).format(i*24)} saat`:e<800?`${Wt(e<10?3:2).format(i)} g\xFCn`:`${Wt(2).format(i/365.25)} y\u0131l (${Wt(0).format(i)} g\xFCn)`}function Vi(i){let e=new Date(i),t=n=>String(n).padStart(2,"0");return`${t(e.getUTCDate())}.${t(e.getUTCMonth()+1)}.${e.getUTCFullYear()} ${t(e.getUTCHours())}:${t(e.getUTCMinutes())}:${t(e.getUTCSeconds())}`}function zf(i){return new Date(i).toISOString().slice(0,19)}var ly=66743e-24,cy=i=>{let e=Math.floor(Math.log10(i)),t=i/10**e,n=String(e).split("").map(r=>"\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"["0123456789".indexOf(r)]||(r==="-"?"\u207B":r)).join("");return`${Wt(2).format(t)} \xD7 10${n}`},Ff=i=>i.kind==="star"?"Y\u0131ld\u0131z":i.kind==="planet"?"Gezegen":`Do\u011Fal uydu \xB7 ${i.parent.name}`;function Pa(i){return`<dl class="facts">${i.map(([e,t,n])=>`<dt>${ce(e)}</dt><dd>${ce(t)}${n?`<small>${ce(n)}</small>`:""}</dd>`).join("")}</dl>`}var uy={ecliptic:"Ekliptik (J2000)",Laplace:"Yerel Laplace d\xFCzlemi",equatorial:"Gezegenin ekvator d\xFCzlemi"};function dy(i){let e=i.sat||{},t=[];e.radius?t.push(["Ortalama \xE7ap",e.radiusKnown?`${Wt(e.radius<50?1:0).format(2*e.radius)} km`:`\u2248${Wt(0).format(2*e.radius)} km`,e.radiusKnown?null:"Yakla\u015F\u0131k de\u011Fer; parlakl\u0131ktan tahmin edilmi\u015Ftir."]):t.push(["\xC7ap","Bilinmiyor (birka\xE7 km d\xFCzeyinde)","Sahnedeki boyut temsilidir."]),e.gm&&(t.push(["K\xFCtle",`${cy(e.gm/ly)} kg`]),e.radius&&t.push(["Y\xFCzey k\xFCtle\xE7ekimi",`${Wt(e.gm/(e.radius*e.radius)*1e3<.1?4:2).format(e.gm/(e.radius*e.radius)*1e3)} m/s\xB2`]));let n=e.frame!=="ecliptic"||i.id==="moon";t.push(["D\xF6nme",n?"E\u015F zamanl\u0131 (d\xF6nme s\xFCresi y\xF6r\xFCnge d\xF6nemine e\u015Fit)":"\xD6l\xE7\xFClmedi / bilinmiyor"]);for(let r of i.info.facts||[])t.push(r);return t}function Bf(i){let e=i.orbit&&i.orbit.el;if(!e)return[];let t=i.kind==="planet",n=i.parent&&i.parent.Req,r=s=>t?`${c0(s)} \xB7 ${Uf(s)}`:`${c0(s)} \xB7 ${Wt(2).format(s/n)} ${i.parent.name} yar\u0131\xE7ap\u0131${s>3e6?" \xB7 "+Uf(s):""}`;return[["Merkez cisim",e.center],["Y\xF6r\xFCnge d\xF6nemi",oy(e.period)],["Yar\u0131 b\xFCy\xFCk eksen",r(e.a)],["D\u0131\u015Fmerkezlik (e)",Wt(4).format(e.e)],["E\u011Fim (i)",`${Wt(2).format(e.iDeg)}\xB0`,`Referans d\xFCzlemi: ${e.ref}`],[t?"En yak\u0131n mesafe (g\xFCnberi)":"En yak\u0131n mesafe",r(e.a*(1-e.e))],[t?"En uzak mesafe (g\xFCn\xF6te)":"En uzak mesafe",r(e.a*(1+e.e))],["Veri kayna\u011F\u0131",e.source]]}function hy(i,e){let s=62*Math.sqrt(1-Math.min(i,.95)**2),a=62*i,o=82,l=54,c=Math.min(Math.abs(e),90)*Math.PI/180;return`<svg class="diagram" viewBox="0 0 300 108" role="img" aria-label="D\u0131\u015Fmerkezlik ${Wt(3).format(i)}, e\u011Fim ${Wt(1).format(e)} derece">
  <ellipse cx="${o}" cy="${l}" rx="62" ry="${s}" fill="none" stroke="#8fb4ff" stroke-width="1.5"/>
  <circle cx="${o+a}" cy="${l}" r="4" fill="#ffc879"/><circle cx="${o-62}" cy="${l}" r="3" fill="#eaf0f8"/><circle cx="${o+62}" cy="${l}" r="3" fill="#eaf0f8"/>
  <text x="${o}" y="106" fill="#9aabc4" font-size="11" text-anchor="middle">\u015Fekil (e)</text>
  <line x1="190" y1="${l}" x2="290" y2="${l}" stroke="#6f7f99" stroke-dasharray="3 3"/>
  <line x1="240" y1="${l}" x2="${240+48*Math.cos(c)}" y2="${l-48*Math.sin(c)}" stroke="#8fb4ff" stroke-width="2"/>
  <line x1="240" y1="${l}" x2="${240-48*Math.cos(c)}" y2="${l+48*Math.sin(c)}" stroke="#8fb4ff" stroke-width="2"/>
  <text x="240" y="106" fill="#9aabc4" font-size="11" text-anchor="middle">e\u011Fim (i) \u2014 kenardan</text></svg>`}function Vf(i){let e=i.orbit&&i.orbit.el;if(!e)return"";let t=2*e.a*e.e;return`<p class="explain"><b>D\u0131\u015Fmerkezlik</b> y\xF6r\xFCngenin \xE7emberden sapmas\u0131n\u0131 g\xF6sterir: 0 tam \xE7ember, 1'e yakla\u015Ft\u0131k\xE7a uzun ve bas\u0131k bir elips. Bu y\xF6r\xFCnge ${e.e<.01?"neredeyse tam bir \xE7emberdir":e.e<.1?"\xE7embere yak\u0131n, hafif bas\u0131k bir elipstir":e.e<.4?"belirgin bi\xE7imde bas\u0131k bir elipstir":"\xE7ok bas\u0131k, uzun bir elipstir"}; en yak\u0131n ve en uzak mesafe aras\u0131ndaki fark ${ce(c0(t))}.</p>
  <p class="explain"><b>E\u011Fim</b> y\xF6r\xFCnge d\xFCzleminin referans d\xFCzlemiyle (${ce(e.ref)}) yapt\u0131\u011F\u0131 a\xE7\u0131d\u0131r. ${e.iDeg>90?"E\u011Fimin 90\xB0'den b\xFCy\xFCk olmas\u0131 cismin ters y\xF6nde (geri y\xF6nl\xFC) doland\u0131\u011F\u0131n\u0131 g\xF6sterir.":"E\u011Fim artt\u0131k\xE7a y\xF6r\xFCngenin yar\u0131s\u0131 referans d\xFCzleminin \xFCst\xFCnde, yar\u0131s\u0131 alt\u0131nda kal\u0131r."}</p>
  ${hy(e.e,e.iDeg>90?180-e.iDeg:e.iDeg)}`}function fy(i,e,t){let n=i.activeTexKey(e),r=wa[n]||wa.generic,s="";e.id==="venus"&&(s=`<div class="layer"><button class="chip" data-act="layer" data-layer="venusRadar" aria-pressed="${i.layers.venusRadar}">${i.layers.venusRadar?"Bulutlar\u0131 g\xF6ster":"Radar y\xFCzey katman\u0131"}</button></div>`),e.id==="titan"&&(s=`<div class="layer"><button class="chip" data-act="layer" data-layer="titanIR" aria-pressed="${i.layers.titanIR}">${i.layers.titanIR?"G\xF6r\xFCn\xFCr \u0131\u015F\u0131\u011Fa d\xF6n":"K\u0131z\u0131l\xF6tesi y\xFCzey katman\u0131"}</button></div>`);let a=i.tm&&e.loaded&&e.loaded.some(o=>i.tm.failed.has(o));return`${s}<p class="src"><b>${ce(r.title)}</b><br>G\xF6r\xFCnt\xFC t\xFCr\xFC: ${ce(r.type)}<br>Kaynak: ${ce(r.credit)}<br>
  Lisans: ${r.licenseUrl?`<a href="${ce(r.licenseUrl)}" target="_blank" rel="noopener">${ce(r.license)}</a>`:ce(r.license)}${r.url?` \xB7 <a href="${ce(r.url)}" target="_blank" rel="noopener">kaynak ba\u011Flant\u0131s\u0131</a>`:""}<br>
  G\xF6r\xFCnt\xFC verisinin \xE7ekim d\xF6nemi: ${ce(r.capture)}<br>Sim\xFClasyon tarihi: ${ce(Vi(t))} UTC${r.detail?`<br>${ce(r.detail)}`:""}${a?"<br><b>Doku y\xFCklenemedi; cisim ge\xE7ici modelle g\xF6steriliyor.</b>":""}</p>`}function Gf(i,e,t,n){let r=[],s=e.info.summary||(e.sat&&e.sat.frame==="ecliptic"?Mf:bf);r.push(`<p class="summary">${ce(s)}</p>`);let a=['<button class="btn primary" data-act="fly">Yakla\u015F</button>'];if(e.orbit&&a.push(`<button class="btn" data-act="showOrbit" aria-pressed="${i.highlight.orbit===e}">Y\xF6r\xFCngeyi g\xF6ster</button>`),e.kind==="moon"&&a.push(`<button class="btn" data-act="select" data-id="${ce(e.parent.id)}">${ce(e.parent.name)}</button>`),r.push(`<div class="actions">${a.join("")}</div>`),r.push(gy(i,e)),r.push("<h3>Genel bilgiler</h3>"),r.push(Pa(e.kind==="moon"?dy(e):e.info.facts)),(e.info.factSource||e.kind==="planet")&&r.push(`<p class="src">Kaynak: ${ce(e.info.factSource||"NASA NSSDCA Planetary Fact Sheet (g\xFCncelleme 13.11.2026); IAU WGCCRE 2015")}</p>`),e.orbit&&(r.push("<h3>Y\xF6r\xFCnge</h3>"),r.push(Pa(Bf(e))),r.push(`<label class="tog"><span>En yak\u0131n ve en uzak noktalar\u0131 sahnede g\xF6ster</span><input type="checkbox" data-act="apsides" ${n.apsides?"checked":""}></label>`),r.push(Vf(e))),(e.kind==="planet"||e.kind==="star")&&r.push(py(i,e)),e.kind==="moon"&&e.sat){let o=e.sat;r.push("<h3>Katalog kayd\u0131</h3>"),r.push(Pa([["Ad / g\xF6sterim",o.name+(o.provisional?" (ge\xE7ici ad)":"")],["JPL kodu",String(o.code??"\u2014")],["Efemeris",o.ephem||"\u2014"],["Referans d\xFCzlemi",uy[o.frame]||o.frame||"\u2014"],["D\xF6nem (epoch)",o.epoch?o.epoch+" TDB":"\u2014"],["G\xF6rsel",o.texture?"Y\xFCzey haritas\u0131 mevcut":"Harita yok \u2014 temsili model"]]))}return r.push("<h3>G\xF6rsel kaynak</h3>"),r.push(fy(i,e,t)),r.join("")}function py(i,e){if(e.kind==="star")return"";let t=i.getCatalog(e.id),n=i.catalogMeta;if(!t.length)return`<h3>Uydular</h3><p>${ce(e.name)}'\xFCn bilinen do\u011Fal uydusu yoktur.</p>`;let s=({earth:["moon"],mars:["phobos","deimos"],jupiter:["io","europa","ganymede","callisto"],saturn:["titan","enceladus","mimas","rhea","iapetus"],uranus:["miranda","ariel","umbriel","titania","oberon"],neptune:["triton","proteus","nereid"]}[e.id]||[]).map(l=>{let c=i.bodies.get(l);return c?`<button class="chip" data-act="select" data-id="${ce(l)}">${ce(c.name)}</button>`:""}).join(""),a=t.filter(l=>l.provisional).length,o=t.map(l=>`<li><button data-act="catalog" data-id="${ce(l.id)}" data-name="${ce(l.name.toLowerCase())}"><span>${ce(l.name)}${l.provisional?'<span class="flag prov">GE\xC7\u0130C\u0130 AD</span>':""}${l.texture?"":'<span class="flag noimg">G\xD6RSEL YOK</span>'}${l.hasOrbit?"":'<span class="flag noorb">Y\xD6R\xDCNGE VER\u0130S\u0130 EKS\u0130K</span>'}</span><span>${l.a?ce(c0(l.a)):"\u2014"}</span></button></li>`).join("");return`<h3>Uydular</h3>
  <p>${ce(e.name)}: <b>${t.length}</b> do\u011Frulanm\u0131\u015F do\u011Fal uydu${a?`, ${a} tanesi ge\xE7ici adl\u0131`:""}. Ba\u015Fl\u0131ca uydular:</p>
  <div class="chips">${s}</div>
  <div class="catalog"><details ${t.length<30?"open":""}><summary>T\xFCm katalog (${t.length})</summary>
  <label class="sr" for="catFilter">Uydu ara</label><input id="catFilter" type="search" placeholder="Uydu ara\u2026" autocomplete="off">
  <ul>${o}</ul></details></div>
  <p class="src">Katalog: ${ce(n.source)} (<a href="${ce(n.urls[0])}" target="_blank" rel="noopener">elemanlar</a>, <a href="${ce(n.urls[1])}" target="_blank" rel="noopener">ke\u015Fif listesi</a>); eri\u015Fim ${ce(n.accessed)}. ${ce(n.pageNote)} Mesafeler: yar\u0131 b\xFCy\xFCk eksen.</p>`}function Hf(i,e,t,n){let r=[];return r.push(`<p class="summary">${ce(e.name)} cisminin ${ce(e.orbit.el.center)} \xE7evresindeki y\xF6r\xFCngesi. Kamera bulundu\u011Fu yerde kal\u0131r; cisme gitmek i\xE7in a\u015Fa\u011F\u0131daki d\xFC\u011Fmeyi kullan\u0131n.</p>`),r.push(`<div class="actions"><button class="btn primary" data-act="select" data-id="${ce(e.id)}">${ce(e.name)} bilgileri</button><button class="btn" data-act="fly">Yakla\u015F</button></div>`),r.push(Pa(Bf(e))),r.push(`<label class="tog"><span>En yak\u0131n ve en uzak noktalar\u0131 sahnede g\xF6ster</span><input type="checkbox" data-act="apsides" ${n.apsides?"checked":""}></label>`),r.push(Vf(e)),r.join("")}function Wf(i){let e=(t,n,r)=>`<label class="tog"><span>${n}</span><input type="checkbox" data-view="${t}" ${r?"checked":""}></label>`;return`<div class="grp"><h3>\xD6l\xE7ek</h3><div class="seg" role="group" aria-label="\xD6l\xE7ek">
    <button data-scale="0" aria-pressed="${!i.real}">Ke\u015Fif \xF6l\xE7e\u011Fi</button><button data-scale="1" aria-pressed="${i.real}">Ger\xE7ek \xF6l\xE7ek</button></div>
    <p class="note">${i.real?"Uzakl\u0131klar ve boyutlar ger\xE7ek oranlarda. K\xFC\xE7\xFCk kalan cisimler halka i\u015Faretleri ve etiketlerle se\xE7ilebilir; i\u015Faretin boyutu cismin boyutunu g\xF6stermez.":"Okunabilirlik i\xE7in gezegen uzakl\u0131klar\u0131 s\u0131k\u0131\u015Ft\u0131r\u0131ld\u0131 (a<sup>0,45</sup>), gezegen yar\u0131\xE7aplar\u0131 140\u2013320\xD7 (k\xFC\xE7\xFCk gezegenler daha \xE7ok), G\xFCne\u015F 28\xD7 b\xFCy\xFCt\xFCld\xFC; uydular gezegenleriyle ayn\u0131 oranda b\xFCy\xFCt\xFCld\xFC, uydu y\xF6r\xFCngeleri ayr\u0131ca s\u0131k\u0131\u015Ft\u0131r\u0131ld\u0131. Y\xF6r\xFCngelerin s\u0131ras\u0131, bi\xE7imi ve y\xF6nelimi korunur; panellerdeki \xF6l\xE7\xFCler ger\xE7ektir."}</p></div>
  <div class="grp"><h3>Katmanlar</h3>
    ${e("orbits","Y\xF6r\xFCngeler",i.orbits)}${e("labels","Etiketler",i.labels)}${e("moons","Uydular",i.moons)}
    ${e("venusRadar","Ven\xFCs: Magellan radar y\xFCzeyi",i.venusRadar)}${e("titanIR","Titan: k\u0131z\u0131l\xF6tesi y\xFCzey",i.titanIR)}</div>
  <div class="grp"><h3>G\xF6r\xFCnt\xFC kalitesi</h3><div class="seg three" role="group" aria-label="Kalite">
    <button data-quality="lo" aria-pressed="${i.quality==="lo"}">D\xFC\u015F\xFCk</button><button data-quality="mid" aria-pressed="${i.quality==="mid"}">Orta</button><button data-quality="hi" aria-pressed="${i.quality==="hi"}">Y\xFCksek</button></div>
    <p class="note">Kalite de\u011Fi\u015Fince tarih, kamera ve se\xE7im korunur. D\xFC\u015F\xFCk kalite \xE7\xF6z\xFCn\xFCrl\xFC\u011F\xFC, atmosfer ayr\u0131nt\u0131s\u0131n\u0131 ve g\xF6lgeleri azalt\u0131r.</p></div>
  <div class="grp"><button class="btn" data-open="sources" style="width:100%">Kaynaklar ve y\xF6ntem</button></div>`}function jf(i){return`<h3>Fare ve dokunma</h3>
  <div class="keys">
    <span>${i?"Tek parmak":"Sol tu\u015Fla s\xFCr\xFCkle"}</span><span>G\xF6r\xFCn\xFCm\xFC odak cismin \xE7evresinde d\xF6nd\xFCr</span>
    <span>${i?"\u0130ki parmak s\u0131k\u0131\u015Ft\u0131r":"Fare tekerle\u011Fi"}</span><span>Yak\u0131nla\u015F / uzakla\u015F</span>
    <span>${i?"\u0130ki parmakla s\xFCr\xFCkle":"Sa\u011F tu\u015F, orta tu\u015F ya da Shift + s\xFCr\xFCkle"}</span><span>G\xF6r\xFCnt\xFCy\xFC kayd\u0131r</span>
    <span>${i?"Dokun":"T\u0131kla"}</span><span>Gezegen, uydu ya da y\xF6r\xFCnge se\xE7; bilgi paneli a\xE7\u0131l\u0131r</span>
    <span>${i?"\xC7ift dokun":"\xC7ift t\u0131kla"}</span><span>Cisme kesintisiz u\xE7</span>
  </div>
  <h3>Klavye</h3>
  <div class="keys">
    <span><kbd>0</kbd>\u2013<kbd>8</kbd></span><span>G\xFCne\u015F ve gezegenleri se\xE7 (0 G\xFCne\u015F, 1 Merk\xFCr \u2026 8 Nept\xFCn)</span>
    <span><kbd>Enter</kbd> / <kbd>F</kbd></span><span>Se\xE7ili cisme u\xE7 (Yakla\u015F)</span>
    <span><kbd>\u2190</kbd><kbd>\u2192</kbd><kbd>\u2191</kbd><kbd>\u2193</kbd></span><span>D\xF6nd\xFCr</span>
    <span><kbd>+</kbd> / <kbd>\u2212</kbd></span><span>Yak\u0131nla\u015F / uzakla\u015F</span>
    <span><kbd>Esc</kbd></span><span>Paneli kapat; ard\u0131ndan bir \xFCst seviyeye d\xF6n</span>
    <span><kbd>H</kbd></span><span>Sisteme d\xF6n</span>
    <span><kbd>Bo\u015Fluk</kbd></span><span>Zaman\u0131 oynat / duraklat</span>
    <span><kbd>,</kbd> / <kbd>.</kbd></span><span>H\u0131z\u0131 azalt / art\u0131r</span>
    <span><kbd>R</kbd></span><span>Zaman y\xF6n\xFCn\xFC \xE7evir</span>
    <span><kbd>T</kbd></span><span>Bug\xFCne d\xF6n</span>
    <span><kbd>L</kbd></span><span>G\xF6k cisimleri ve y\xF6r\xFCngeler listesi</span>
  </div>
  <p>Tab tu\u015Fuyla b\xFCt\xFCn d\xFC\u011Fmelere ve listeye ula\u015F\u0131labilir. 3B g\xF6r\xFCnt\xFC a\xE7\u0131lamazsa liste ve paneller yine \xE7al\u0131\u015F\u0131r.</p>`}function Kf(i,e){let t=Object.entries(wa).filter(([s])=>s!=="generic").map(([s,a])=>`<tr><td>${ce(a.title)}</td><td>${ce(a.type)}</td><td>${ce(a.credit)}</td><td>${ce(a.capture)}</td><td>${a.licenseUrl?`<a href="${ce(a.licenseUrl)}" target="_blank" rel="noopener">${ce(a.license)}</a>`:ce(a.license)}</td><td>${a.url?`<a href="${ce(a.url)}" target="_blank" rel="noopener">ba\u011Flant\u0131</a>`:"\u2014"}</td></tr>`).join(""),n=i.catalogMeta,r=Object.entries(n.counts).map(([s,a])=>`${{Earth:"D\xFCnya",Mars:"Mars",Jupiter:"J\xFCpiter",Saturn:"Sat\xFCrn",Uranus:"Uran\xFCs",Neptune:"Nept\xFCn"}[s]} ${a}`).join(" \xB7 ");return`
  <p>Bu sayfada uygulamadaki her g\xF6rselin ve say\u0131sal verinin kayna\u011F\u0131, t\xFCr\xFC ve kullan\u0131m ko\u015Fullar\u0131 listelenir. G\xF6r\xFCnt\xFC t\xFCrleri: <b>g\xF6r\xFCn\xFCr \u0131\u015F\u0131k mozai\u011Fi/foto\u011Fraf\u0131</b>, <b>renkleri i\u015Flenmi\u015F g\xF6r\xFCnt\xFC</b>, <b>radar haritas\u0131</b>, <b>k\u0131z\u0131l\xF6tesi tabanl\u0131 harita</b> ve <b>g\xF6rsel canland\u0131rma (temsili)</b>. G\xF6r\xFCnt\xFC verisinin \xE7ekim d\xF6nemi, sim\xFClasyon tarihinden ba\u011F\u0131ms\u0131zd\u0131r.</p>
  <h3>G\xF6rseller</h3>
  <div class="tbl"><table><thead><tr><th>G\xF6rsel</th><th>T\xFCr</th><th>Kaynak</th><th>\xC7ekim d\xF6nemi</th><th>Lisans</th><th>Ba\u011Flant\u0131</th></tr></thead><tbody>${t}</tbody></table></div>
  <p>Dosyalar\u0131n eri\u015Fim yollar\u0131: NASA 3D Resources (github.com/nasa/NASA-3D-Resources), CelestiaContent (github.com/CelestiaProject/CelestiaContent, dosya ba\u015F\u0131na .license kay\u0131tlar\u0131), Stellarium (github.com/Stellarium/stellarium, CREDITS.md), Solar System Scope dokular\u0131 (three.js \xF6rnek deposu, pyvista/vtk-data ve a\xE7\u0131k GitHub yans\u0131lar\u0131 \xFCzerinden; \xF6zg\xFCn kaynak solarsystemscope.com/textures), Planet Pixel Emporium (threex.planets deposu). G\xF6r\xFCnt\xFCler uygulama i\xE7inde yeniden boyutland\u0131r\u0131lm\u0131\u015F ve s\u0131k\u0131\u015Ft\u0131r\u0131lm\u0131\u015Ft\u0131r; Mars kabart\u0131s\u0131 MOLA y\xFCkseklik haritas\u0131ndan normal haritas\u0131na d\xF6n\xFC\u015Ft\xFCr\xFClm\xFC\u015F, Uran\xFCs uydular\u0131nda veri olmayan alanlar n\xF6tr griye \xE7evrilmi\u015Ftir.</p>
  <h3>Konum, zaman ve y\xF6nelim</h3>
  <ul>
    <li><b>Gezegenler, Ay ve Galileo uydular\u0131:</b> Astronomy Engine 2.1.19 (Don Cross, MIT lisans\u0131). Gezegenler k\u0131salt\u0131lm\u0131\u015F VSOP87 serileriyle, Ay geli\u015Ftirilmi\u015F ay kuram\u0131yla, Galileo uydular\u0131 Lieske E5 kuram\u0131yla hesaplan\u0131r. K\xFCt\xFCphane, NOVAS ve JPL Horizons'a kar\u015F\u0131 \xB11 yay dakikas\u0131 do\u011Frulukla test edilmi\u015Ftir.</li>
    <li><b>Ba\u011F\u0131ms\u0131z do\u011Frulama:</b> ${ce(e)}</li>
    <li><b>Di\u011Fer uydular:</b> JPL SSD gezegen uydusu ortalama y\xF6r\xFCnge elemanlar\u0131 (presesyonlu Kepler elipsleri). JPL'in belirtti\u011Fi gibi bu elemanlar hassas efemeris i\xE7in de\u011Fildir; uydular\u0131n y\xF6r\xFCnge \xFCzerindeki konumu yakla\u015F\u0131k olup birka\xE7 derece ya da daha fazla sapabilir.</li>
    <li><b>Referans sistemi:</b> g\xFCne\u015F merkezli J2000 ekliptik ve ekinoks (ICRF tabanl\u0131). Uydu y\xF6r\xFCngeleri JPL'in verdi\u011Fi d\xFCzlemlerde (yerel Laplace d\xFCzlemi, gezegen ekvatoru ya da ekliptik) tan\u0131mlan\u0131r. I\u015F\u0131k yolu s\xFCresi ve sap\u0131n\xE7 d\xFCzeltmesi uygulanmaz (geometrik konumlar).</li>
    <li><b>Zaman:</b> sim\xFClasyon saati UTC g\xF6sterilir; hesaplar TT \xF6l\xE7e\u011Finde yap\u0131l\u0131r (\u0394T modeli Astronomy Engine'dendir). Ge\xE7erli tarih aral\u0131\u011F\u0131: ${ce(Vi(Bi).slice(0,10))} \u2013 ${ce(Vi(yr).slice(0,10))}. Gezegenler, uydular, d\xF6nme a\xE7\u0131lar\u0131 ve \u0131\u015F\u0131k y\xF6n\xFC ayn\u0131 saate ba\u011Fl\u0131d\u0131r.</li>
    <li><b>D\xF6nme ve eksen e\u011Fikli\u011Fi:</b> G\xFCne\u015F, gezegenler ve Ay i\xE7in IAU WGCCRE 2015 kutup ve ba\u015Flang\u0131\xE7 meridyeni modelleri (Astronomy Engine). Di\u011Fer uydular e\u015F zamanl\u0131 d\xF6nme varsay\u0131m\u0131yla 0\xB0 boylamlar\u0131 gezegene bakacak bi\xE7imde y\xF6nlendirilir (sal\u0131n\u0131mlar modellenmez). J\xFCpiter ve Sat\xFCrn bulut desenlerinin boylam\u0131 ger\xE7ek tarihle e\u015Fle\u015Fmez.</li>
    <li><b>Y\xF6r\xFCnge \xE7izgileri:</b> gezegenler, Ay ve Galileo uydular\u0131 i\xE7in sim\xFClasyon tarihindeki konum ve h\u0131zdan hesaplanan anl\u0131k (osk\xFClat\xF6r) elipslerdir; cisim her zaman \xE7izginin \xFCzerindedir. Panellerdeki y\xF6r\xFCnge \xF6l\xE7\xFCleri de bu elipslerden gelir.</li>
  </ul>
  <h3>\xD6l\xE7ek</h3>
  <p><b>Ke\u015Fif \xF6l\xE7e\u011Fi:</b> gezegenin G\xFCne\u015F'e uzakl\u0131\u011F\u0131 d' = 1 AB\xB7(a/1 AB)<sup>0,45</sup> ile s\u0131k\u0131\u015Ft\u0131r\u0131l\u0131r ve her y\xF6r\xFCnge kendi oran\u0131yla \xF6l\xE7eklenir (bi\xE7im ve y\xF6nelim korunur). Gezegen yar\u0131\xE7aplar\u0131 K = 250\xB7(R/R<sub>D\xFCnya</sub>)<sup>\u22120,25</sup> katsay\u0131s\u0131yla b\xFCy\xFCt\xFCl\xFCr (Merk\xFCr \u2248320\xD7, D\xFCnya 250\xD7, J\xFCpiter \u2248137\xD7); uydular ba\u011Fl\u0131 olduklar\u0131 gezegenin katsay\u0131s\u0131n\u0131 kullan\u0131r, G\xFCne\u015F 28\xD7 b\xFCy\xFCt\xFCl\xFCr. B\xF6ylece gezegenler aras\u0131ndaki boyut fark\u0131 g\xF6rsel olarak k\xFC\xE7\xFCl\xFCr. Uydu uzakl\u0131klar\u0131 gezegen yar\u0131\xE7ap\u0131 biriminde 3'e kadar korunur, \xF6tesi logaritmik s\u0131k\u0131\u015Ft\u0131r\u0131l\u0131r (x' = 3 + 2,5\xB7ln(x/3)); halkalar gezegenle ayn\u0131 oranda \xF6l\xE7eklenir. Kamera bir gezegen sistemine girdi\u011Finde (\xF6r. Ay'dan D\xFCnya'ya bakarken) o sisteme ait olmayan gezegenlerin g\xF6r\xFCn\xFCr a\xE7\u0131sal yar\u0131\xE7ap\u0131 0,35\xB0, G\xFCne\u015F'inki 0,9\xB0 ile s\u0131n\u0131rlan\u0131r; aksi h\xE2lde b\xFCy\xFCt\xFClm\xFC\u015F gezegenler yak\u0131n kom\u015Fu gibi g\xF6r\xFCn\xFCrd\xFC. G\xF6lge ve tutulma hesaplar\u0131nda G\xFCne\u015F'in ger\xE7ek a\xE7\u0131sal b\xFCy\xFCkl\xFC\u011F\xFC kullan\u0131l\u0131r. Uzakl\u0131klar s\u0131k\u0131\u015Ft\u0131r\u0131ld\u0131\u011F\u0131 i\xE7in ke\u015Fif \xF6l\xE7e\u011Finde bir gezegenden ya da uydudan bak\u0131ld\u0131\u011F\u0131nda di\u011Fer gezegenlerin g\xF6ky\xFCz\xFCndeki y\xF6nleri ger\xE7ek y\xF6nlerinden sapabilir; ger\xE7ek g\xF6ky\xFCz\xFC g\xF6r\xFCn\xFCm\xFC i\xE7in ger\xE7ek \xF6l\xE7ek kullan\u0131lmal\u0131d\u0131r. Y\xFCzeye bir yar\u0131\xE7aptan fazla yakla\u015F\u0131ld\u0131\u011F\u0131nda bak\u0131\u015F yumu\u015Fak\xE7a ufka kalkar; uydu y\xFCzeyinde ufuk ba\u011Fl\u0131 olunan gezegen y\xF6n\xFCnde se\xE7ilir. <b>Ger\xE7ek \xF6l\xE7ek:</b> b\xFCt\xFCn uzakl\u0131k ve boyutlar ger\xE7ek oranlardad\u0131r. \u0130ki mod aras\u0131ndaki ge\xE7i\u015F yumu\u015Fak yap\u0131l\u0131r.</p>
  <h3>Uydu katalo\u011Fu</h3>
  <p>${ce(n.source)} \u2014 <a href="${ce(n.urls[0])}" target="_blank" rel="noopener">${ce(n.urls[0])}</a>, <a href="${ce(n.urls[1])}" target="_blank" rel="noopener">${ce(n.urls[1])}</a>. Eri\u015Fim: ${ce(n.accessed)}. ${ce(n.pageNote)} Say\u0131lar: ${ce(r)}. Ge\xE7ici adl\u0131 (S/yyyy X n) uydular i\u015Faretlidir; ortalama eleman\u0131 yay\u0131mlanmam\u0131\u015F uydular (\xF6r. S/2009 S 1) katalogda \u201Cy\xF6r\xFCnge verisi eksik\u201D olarak g\xF6sterilir. K\xFC\xE7\xFCk uydular\u0131n \xE7o\u011Fu i\xE7in y\xFCzey haritas\u0131 yoktur; sade gri k\xFCre ile temsil edilirler.</p>
  <h3>Fiziksel veriler</h3>
  <p>NASA NSSDCA Planetary Fact Sheet (son g\xFCncelleme 13 Kas\u0131m 2026) ve tekil gezegen bilgi sayfalar\u0131; uydular i\xE7in JPL SSD Planetary Satellite Physical Parameters; G\xFCne\u015F i\xE7in NASA Sun Fact Sheet ve IAU 2015 B3 nominal de\u011Ferleri. Gaz devlerinde k\xFCtle\xE7ekimi ve s\u0131cakl\u0131k 1 bar bas\u0131n\xE7 seviyesinde verilir.</p>
  <h3>Yakla\u015F\u0131k ya da temsili \xF6\u011Feler</h3>
  <ul>
    <li>G\xFCne\u015F y\xFCzeyi: SDO/HMI tabanl\u0131 leke haritas\u0131 \xFCzerine g\xF6lgelendiricide \xFCretilen gran\xFClasyon, kenar kararmas\u0131 ve parlak b\xF6lgeler (g\xF6rsel canland\u0131rma). Kenar par\u0131lt\u0131s\u0131 abart\u0131s\u0131z tutulmu\u015Ftur.</li>
    <li>Atmosferler: tek sa\xE7\u0131l\u0131ml\u0131 yakla\u015F\u0131k \u0131\u015F\u0131k sa\xE7\u0131l\u0131m\u0131 modeli; renkler ve kal\u0131nl\u0131klar g\xF6rsel okunabilirlik i\xE7in ayarlanm\u0131\u015Ft\u0131r. Titan pusu ve Ven\xFCs bulut \xF6rt\xFCs\xFC temsilidir.</li>
    <li>Uran\xFCs y\xFCzeyi ve bantlar\u0131; Uran\xFCs, Nept\xFCn ve J\xFCpiter halkalar\u0131n\u0131n parlakl\u0131\u011F\u0131 (yar\u0131\xE7aplar literat\xFCr de\u011Ferlerinden, g\xF6r\xFCn\xFCrl\xFCk art\u0131r\u0131lm\u0131\u015F).</li>
    <li>K\xFC\xE7\xFCk ve d\xFCzensiz uydular\u0131n \u015Fekli k\xFCre olarak g\xF6sterilir. Hyperion'un kaotik d\xF6nmesi ve Phoebe'nin h\u0131zl\u0131 d\xF6nmesi modellenmez.</li>
    <li>Ayd\u0131nlatma \u015Fiddeti G\xFCne\u015F'e uzakl\u0131kla azalt\u0131lmaz (d\u0131\u015F gezegenler de okunabilir kals\u0131n diye); g\xF6lgeler (halka g\xF6lgeleri, tutulmalar) geometrik olarak hesaplan\u0131r.</li>
    <li>Y\u0131ld\u0131zlar: BSC5 katalo\u011Fundaki 9.096 y\u0131ld\u0131z (\u22486,5 kadire kadar); Samanyolu galaktik koordinatl\u0131 panoramad\u0131r ve sonsuz uzakl\u0131kta kabul edilir.</li>
  </ul>
  <h3>Yaz\u0131l\u0131m</h3>
  <p>three.js r181 (MIT), Astronomy Engine 2.1.19 (MIT), Barlow yaz\u0131 tipi (SIL OFL, Google Fonts). Uygulama kodu bu projeyle birlikte verilir.</p>`}var Xf=Object.fromEntries([["sun","#ffcf6a"],...vi.map(i=>[i.id,"#"+i.color.toString(16).padStart(6,"0")])]),Nf=1495978707e-1,my=299792.458*3600;function gy(i,e){let t=[],n=Of[e.id];n&&t.push(`<div class="fun"><b>Biliyor muydun?</b> ${ce(n)}</div>`);let r=i.bodies.get("earth");if(e.id==="earth")t.push('<h3>Oraya gitmek</h3><p class="hint-p">\u015Eu an buradas\u0131n\u0131z! Di\u011Fer gezegenleri se\xE7erek oraya gitmenin ne kadar s\xFCrece\u011Fini g\xF6r\xFCn.</p>');else if(r&&e.real){let o=Math.max(0,xy(e.real,r.real)-(e.R||0)-6371),l=[["D\xFCnya'dan uzakl\u0131\u011F\u0131",`${yy(o)}${o>.02*Nf?` (${(o/Nf).toLocaleString("tr-TR",{maximumFractionDigits:2})} AB)`:""}`],["I\u015F\u0131k h\u0131z\u0131yla",_s(o/my)],["Roketle (saatte 58.000 km)",_s(o/58e3)],["Yolcu u\xE7a\u011F\u0131yla (saatte 900 km)",_s(o/900)],["Arabayla (saatte 100 km)",_s(o/100)],["Y\xFCr\xFCyerek (saatte 5 km)",_s(o/5)]];t.push(`<h3>Oraya gitmek</h3>${Pa(l)}<p class="src">Uzakl\u0131k sim\xFClasyon tarihine g\xF6re hesaplan\u0131r ve gezegenler hareket ettik\xE7e de\u011Fi\u015Fir. Ger\xE7ek uzay ara\xE7lar\u0131 d\xFCz gitmez, G\xFCne\u015F \xE7evresinde e\u011Fri yollar izler.</p>`);let c=mu[e.id]||e.parent&&mu[e.parent.id];c&&t.push(`<p class="trip"><b>Ger\xE7ekte:</b> ${ce(c)}</p>`)}let s=fu[e.id],a="";return!s&&pu[e.id]&&(s=fu[pu[e.id]],a=`${ce(e.name)} bu ara\xE7lar\u0131n ${ce(e.parent?e.parent.name:"")} ziyaretlerinde g\xF6r\xFCnt\xFClendi.`),s&&s.length&&t.push(`<h3>Buraya giden g\xF6revler</h3><ul class="mlist">${s.map(([o,l,c,u])=>{let d=u&&vs[u];return`<li><span class="yr">${o}</span><div><b>${ce(l)}</b><br>${ce(c)}${d?`<br><button class="btn small" data-act="mission" data-id="${u}"><span class="sw" style="background:${d.color}"></span>${ce(d.name)} rotas\u0131n\u0131 g\xF6ster</button>`:""}</div></li>`}).join("")}</ul>${a?`<p class="src">${a}</p>`:""}`),t.join("")}var xy=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]);function yy(i){return i>=1e9?`${(i/1e9).toLocaleString("tr-TR",{maximumFractionDigits:2})} milyar km`:i>=1e6?`${(i/1e6).toLocaleString("tr-TR",{maximumFractionDigits:1})} milyon km`:`${Math.round(i).toLocaleString("tr-TR")} km`}function qf(i){return`<p class="m-intro">Bir g\xF6rev se\xE7in: rotas\u0131 sahnede \xE7izilir, ara\xE7 se\xE7ili tarihteki yerinde g\xF6r\xFCn\xFCr. Tarih \xE7ipine dokunursan\u0131z zaman o g\xFCne gider. <b>Yolculu\u011Fu izle</b> f\u0131rlatmadan ba\u015Flayarak yolculu\u011Fu h\u0131zland\u0131r\u0131lm\u0131\u015F oynat\u0131r.</p>
  <div class="m-tools"><button class="btn small" data-mact="all">T\xFCm rotalar\u0131 g\xF6ster</button><button class="btn small" data-mact="none">Rotalar\u0131 gizle</button></div>
  ${i.missions.map(e=>{let t=i.shownMissions.has(e.id),n=i.openMission===e.id;return`<article class="mcard${n?" open":""}" data-mid="${e.id}" style="--mc:${e.color}">
      <button class="mhead" data-mact="open" aria-expanded="${n}"><span class="sw"></span><span class="nm">${ce(e.name)}</span><span class="yr">${new Date(e.start).getUTCFullYear()}</span></button>
      ${n?`<div class="mbody">
        ${e.img?`<img src="${e.img}" alt="${ce(e.name)} uzay arac\u0131n\u0131n modeli" loading="lazy">`:""}
        <p class="ag">${ce(e.agency)} \xB7 ${ce(e.status)}</p>
        <p>${ce(e.text)}</p>
        <div class="m-act"><button class="btn primary small" data-mact="play">Yolculu\u011Fu izle</button>
          <button class="btn small" data-mact="toggle" aria-pressed="${t}">${t?"Rotay\u0131 gizle":"Rotay\u0131 g\xF6ster"}</button></div>
        <div class="chips">${e._events.map((r,s)=>`<button class="chip" data-mact="ev" data-i="${s}"><b>${r.t.slice(0,4)}</b> ${ce(r.label)}</button>`).join("")}</div>
        <p class="src">${e.img?"Model g\xF6rseli: NASA 3D Resources. ":""}<a href="${e.wiki}" target="_blank" rel="noopener">Ayr\u0131nt\u0131lar ve foto\u011Fraflar (Vikipedi, \u0130ngilizce)</a></p>
      </div>`:""}
    </article>`}).join("")}
  <p class="src">Rotalar yakla\u015F\u0131kt\u0131r: ara\xE7, kar\u015F\u0131la\u015Fma tarihlerinde ilgili gezegenin konumunda g\xF6sterilir; aradaki yollar G\xFCne\u015F \xE7evresinde yumu\u015Fak e\u011Frilerle \xE7izilir. G\xFCne\u015F Sistemi'nden \xE7\u0131kan ara\xE7lar bilinen y\xF6n ve h\u0131zlar\u0131yla ilerletilir. Kesik \xE7izgi yerine soluk \xE7izgi, hen\xFCz gidilmemi\u015F (ya da planlanan) yolu g\xF6sterir.</p>`}var fe=i=>document.getElementById(i),bu=Math.PI/180,Au=matchMedia("(pointer: coarse)").matches,m0=matchMedia("(prefers-reduced-motion: reduce)").matches,Pu={lo:{tier:"lo",pixelRatio:1,atmosphere:!0,atmoSteps:6,ringShadows:!1,eclipses:!1},mid:{tier:"mid",pixelRatio:1.5,atmosphere:!0,atmoSteps:8,ringShadows:!0,eclipses:!0},hi:{tier:"hi",pixelRatio:2,atmosphere:!0,atmoSteps:11,ringShadows:!0,eclipses:!0}},Ca={get(i,e){try{let t=localStorage.getItem("gs3b."+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("gs3b."+i,JSON.stringify(e))}catch{}}},Sr=Ca.get("quality",null)||(Au||Math.min(screen.width,screen.height)<700?"mid":"hi");navigator.deviceMemory&&navigator.deviceMemory<=3&&(Sr="lo");var Ne={ms:Date.now(),rate:1,playing:!0,dir:1};function tp(){Ne.ms<Bi&&(Ne.ms=Bi,Ne.playing=!1,f0("Ge\xE7erli tarih aral\u0131\u011F\u0131n\u0131n ba\u015F\u0131na ula\u015F\u0131ld\u0131 (1 Ocak 1900).")),Ne.ms>yr&&(Ne.ms=yr,Ne.playing=!1,f0("Ge\xE7erli tarih aral\u0131\u011F\u0131n\u0131n sonuna ula\u015F\u0131ld\u0131 (31 Aral\u0131k 2100)."))}var zt=fe("gl"),hn=null,xe,he,Ss,Ra=!0;try{let i=zt.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1});if(!i)throw new Error("WebGL2 yok");hn=new El({canvas:zt,context:i,antialias:!0,logarithmicDepthBuffer:!0}),hn.toneMapping=Bo,hn.toneMappingExposure=1,hn.outputColorSpace=Dt,hn.autoClear=!1,hn.setPixelRatio(Math.min(window.devicePixelRatio||1,Pu[Sr].pixelRatio))}catch(i){Ra=!1,console.warn(i)}Ra?Ss=new o0(hn):(hn={capabilities:{getMaxAnisotropy:()=>1,maxTextureSize:4096},getPixelRatio:()=>1,setPixelRatio(){}},Ss={load:()=>Promise.resolve(null),release(){},failed:new Set,onChange(){},pending:0});xe=new s0(hn,Ss,{quality:Pu[Sr]});he=new a0(xe,zt,{reducedMotion:m0});var Nt=new l0(xe),je={selected:null,selType:null,apsides:!1,labels:!0,real:!1,hover:null,panelOffset:0,panelOffsetY:0,firstInteraction:!1},ti=1,rn=1;function Tu(){ti=window.innerWidth,rn=window.innerHeight,Ra&&hn.setSize(ti,rn,!1),zt.style.width=ti+"px",zt.style.height=rn+"px";for(let i of[xe.camera,xe.skyCamera])i.aspect=ti/rn,i.updateProjectionMatrix()}var Eu=0;function np(){let i=document.querySelector(".topbar");Eu=i?i.getBoundingClientRect().bottom:0}window.addEventListener("resize",()=>{Tu(),np()});Tu();var g0=fe("planetbar");g0.innerHTML=["sun",...vi.map(i=>i.id)].map((i,e)=>{let t=xe.bodies.get(i);return`<button data-id="${i}" aria-pressed="false" title="${ce(t.name)} (${e})"><span class="dot" style="background:${Xf[i]}"></span>${ce(t.name)}<span class="key">${e}</span></button>`}).join("");g0.addEventListener("click",i=>{let e=i.target.closest("button[data-id]");e&&Jt(xe.bodies.get(e.dataset.id),"body",{fly:!1})});var ni=fe("panel"),Ta=fe("pBody");function Jt(i,e="body",{fly:t=!1,announce:n=!0}={}){i&&(je.selected=i,je.selType=e,e==="orbit"?xe.setOrbitHighlight(i):xe.highlight.orbit&&xe.highlight.orbit!==i&&xe.setOrbitHighlight(null),Cu(),t&&ii(i),n&&Rt(e==="orbit"?`${i.name} y\xF6r\xFCngesi se\xE7ildi`:`${i.name} se\xE7ildi`),ap())}function Cu(){let i=je.selected;if(!i)return;fe("pKind").textContent=je.selType==="orbit"?"Y\xF6r\xFCnge":Ff(i),fe("pTitle").textContent=je.selType==="orbit"?`${i.name} y\xF6r\xFCngesi`:i.name,Ta.innerHTML=je.selType==="orbit"?Hf(xe,i,Ne.ms,je):Gf(xe,i,Ne.ms,je),ni.hidden=!1,ni.classList.remove("collapsed"),Ta.scrollTop=0;let e=fe("catFilter");e&&e.addEventListener("input",()=>{let t=e.value.trim().toLowerCase();for(let n of Ta.querySelectorAll(".catalog li"))n.hidden=t&&!n.firstElementChild.dataset.name.includes(t)})}function Mr(){ni.hidden=!0,je.selected=null,je.selType=null,xe.setOrbitHighlight(null),ap(),zt.focus({preventScroll:!0})}fe("pClose").addEventListener("click",Mr);ni.querySelector(".p-handle").addEventListener("click",()=>ni.classList.toggle("collapsed"));Ta.addEventListener("click",i=>{let e=i.target.closest("[data-act]");if(!e)return;let t=je.selected,n=e.dataset.act;if(n==="fly"&&t)ii(t);else if(n==="showOrbit"&&t){let r=xe.highlight.orbit!==t;xe.setOrbitHighlight(r?t:null),e.setAttribute("aria-pressed",r),Rt(r?`${t.name} y\xF6r\xFCngesi vurguland\u0131`:"Vurgu kald\u0131r\u0131ld\u0131")}else if(n==="select"){let r=xe.bodies.get(e.dataset.id);r&&Jt(r,"body")}else if(n==="catalog")_y(je.selected,e.dataset.id);else if(n==="mission")Ey(e.dataset.id);else if(n==="layer"){let r=e.dataset.layer;ip(r,!xe.layers[r])}});Ta.addEventListener("change",i=>{i.target.dataset.act==="apsides"&&(je.apsides=i.target.checked,je.selected&&je.selected.orbit&&je.apsides&&xe.setOrbitHighlight(je.selected))});function _y(i,e){let t=xe.getCatalog(i.id).find(r=>r.id===e);if(!t)return;if(!t.hasOrbit){f0(`${t.name}: JPL tablosunda y\xF6r\xFCnge eleman\u0131 olmad\u0131\u011F\u0131 i\xE7in 3B sahneye eklenemiyor; yaln\u0131zca katalogda listeleniyor.`);return}let n=xe.addMoon(i.id,t);n&&(n.forceTier=null,Jt(n,"body"))}function ip(i,e){xe.layers[i]=e,xe.refreshLayers(),je.selected&&Cu(),Rt(e?"Katman a\xE7\u0131ld\u0131":"Katman kapat\u0131ld\u0131")}function ii(i){if(i){for(let e of xe.list)e.forceTier=null;i.forceTier="hi",m0&&rp(),he.flyTo(i),Rt(`${i.name} cismine u\xE7uluyor`)}}function Da(){m0&&rp(),je.selected&&je.selected.kind==="moon"&&Mr(),he.flyHome(),Rt("G\xFCne\u015F Sistemi genel g\xF6r\xFCn\xFCm\xFCne d\xF6n\xFCl\xFCyor")}function Mu(){let i=he.focus;i&&i.kind==="moon"?(Jt(i.parent,"body",{announce:!1}),ii(i.parent)):Da()}function rp(){let i=fe("flash");i.style.transition="none",i.style.opacity="0.85",requestAnimationFrame(()=>{i.style.transition="opacity .25s",i.style.opacity="0"})}fe("btnHome").addEventListener("click",Da);fe("btnBack").addEventListener("click",Mu);he.on((i,e)=>{(i==="flightEnd"||i==="flightCancel")&&sp()});function sp(){let i=he.focus,e=[];i&&i.kind==="moon"?e.push(i.parent,i):(i&&i.kind==="planet"||i&&i.kind==="star"&&he.dist<i.dispR*8)&&e.push(i);let t=fe("crumbs"),n=[`<button data-crumb="home" ${e.length?"":'aria-current="location"'}>G\xFCne\u015F Sistemi</button>`];e.forEach((r,s)=>{n.push('<span class="sep" aria-hidden="true">\u2192</span>'),n.push(`<button data-crumb="${r.id}" ${s===e.length-1?'aria-current="location"':""}>${ce(r.name)}</button>`)}),t.innerHTML=n.join(""),fe("btnBack").disabled=!e.length,np()}fe("crumbs").addEventListener("click",i=>{let e=i.target.closest("[data-crumb]");if(e)if(e.dataset.crumb==="home")Da();else{let t=xe.bodies.get(e.dataset.crumb);Jt(t,"body",{announce:!1}),ii(t)}});function ap(){for(let i of g0.querySelectorAll("button"))i.setAttribute("aria-pressed",je.selected&&je.selected.id===i.dataset.id?"true":"false")}var d0=fe("tPlay"),Mn=fe("tSpeed");function Hi(){Ne.rate=Ne.dir*Number(Mn.value),x0()}function x0(){d0.classList.toggle("paused",!Ne.playing),d0.setAttribute("aria-label",Ne.playing?"Duraklat":"Oynat"),fe("tBack").classList.toggle("active",Ne.playing&&Ne.dir<0),fe("tFwd").classList.toggle("active",Ne.playing&&Ne.dir>0)}d0.addEventListener("click",()=>{Ne.playing=!Ne.playing,x0(),Rt(Ne.playing?"Zaman ak\u0131yor":"Zaman duraklat\u0131ld\u0131")});fe("tBack").addEventListener("click",()=>{Ne.dir=-1,Ne.playing=!0,Hi(),Rt("Zaman geri ak\u0131yor")});fe("tFwd").addEventListener("click",()=>{Ne.dir=1,Ne.playing=!0,Hi(),Rt("Zaman ileri ak\u0131yor")});Mn.addEventListener("change",Hi);fe("tNow").addEventListener("click",()=>{Ne.ms=Date.now(),Ne.dir=1,Mn.value="1",Ne.playing=!0,Hi(),Rt("Bug\xFCn\xFCn tarihine d\xF6n\xFCld\xFC")});var br=fe("datepop");fe("tDate").addEventListener("click",()=>{br.hidden=!br.hidden,br.hidden||(fe("tInput").value=zf(Ne.ms),fe("tInput").focus())});fe("tCancel").addEventListener("click",()=>{br.hidden=!0});fe("tApply").addEventListener("click",op);fe("tInput").addEventListener("keydown",i=>{i.key==="Enter"&&op()});function op(){let i=fe("tInput").value;if(!i)return;let e=Date.parse(i.length===16?i+":00Z":i+"Z");if(!isNaN(e)){if(e<Bi||e>yr){f0("Tarih ge\xE7erli aral\u0131\u011F\u0131n d\u0131\u015F\u0131nda: 1900\u20132100 (UTC).");return}Ne.ms=e,br.hidden=!0,Rt(`Sim\xFClasyon tarihi ${Vi(e)} UTC`),je.selected&&Cu()}}x0();var wr=fe("viewmenu");function wu(){wr.innerHTML=Wf({real:je.real,orbits:xe.showOrbits,labels:je.labels,moons:xe.showMoons,venusRadar:xe.layers.venusRadar,titanIR:xe.layers.titanIR,quality:Sr})}fe("btnView").addEventListener("click",()=>{let i=wr.hidden;ws(),wr.hidden=!i,fe("btnView").setAttribute("aria-expanded",i),i&&wu()});wr.addEventListener("click",i=>{if(i.target.closest("[data-open=sources]")){y0("sources");return}let e=i.target.closest("[data-scale]");e&&(lp(e.dataset.scale==="1"),wu());let t=i.target.closest("[data-quality]");t&&(Sr=t.dataset.quality,Ca.set("quality",Sr),xe.setQuality(Pu[Sr]),Tu(),wu(),Rt("G\xF6r\xFCnt\xFC kalitesi de\u011Fi\u015Ftirildi"))});wr.addEventListener("change",i=>{let e=i.target.dataset.view;if(!e)return;let t=i.target.checked;e==="orbits"?xe.showOrbits=t:e==="labels"?je.labels=t:e==="moons"?xe.showMoons=t:ip(e,t)});function lp(i){if(je.real===i)return;je.real=i,he.cancelFlight();let e=he.focus,t=xe.bodies.get("saturn"),n=e&&e.kind!=="star"&&he.dist<e.dispR*40;he.scaleLock=n?{kind:"r",k:he.target.dist/e.dispR}:{kind:"s",k:he.target.dist/N.len(t.disp)},he.resetPan(),xe.setScaleMode(i),Rt(i?"Ger\xE7ek \xF6l\xE7e\u011Fe ge\xE7ildi":"Ke\u015Fif \xF6l\xE7e\u011Fine ge\xE7ildi")}var Ea=fe("listpanel");function Sy(){let i=n=>`<div class="row"><button class="nm" data-sel="${n.id}">${ce(n.name)}</button>${n.orbit?`<button class="orb" data-orb="${n.id}" aria-label="${ce(n.name)} y\xF6r\xFCngesi">Y\xF6r\xFCnge</button>`:""}</div>`,e=xe.bodies.get("sun"),t=xe.list.filter(n=>n.kind==="planet");fe("listBody").innerHTML=`<ul><li>${i(e)}<ul>${t.map(n=>`<li>${i(n)}${n.children.length?`<ul>${n.children.map(r=>`<li>${i(r)}</li>`).join("")}</ul>`:""}</li>`).join("")}</ul></li></ul>
  <p class="src" style="padding:8px">Di\u011Fer uydulara gezegen panelindeki katalog listesinden ula\u015Fabilirsiniz.</p>`}fe("btnList").addEventListener("click",()=>bs());fe("lClose").addEventListener("click",()=>bs(!1));function bs(i){let e=i??Ea.hidden;if(ws(),Ea.hidden=!e,fe("btnList").setAttribute("aria-expanded",e),e){Sy();let t=Ea.querySelector("button.nm");t&&t.focus()}}fe("listBody").addEventListener("click",i=>{let e=i.target.closest("[data-sel]");e&&(Jt(xe.bodies.get(e.dataset.sel),"body"),innerWidth<760&&bs(!1));let t=i.target.closest("[data-orb]");t&&(Jt(xe.bodies.get(t.dataset.orb),"orbit"),innerWidth<760&&bs(!1))});function ws(){window.__misPanel&&(window.__misPanel.hidden=!0),wr.hidden=!0,fe("btnView").setAttribute("aria-expanded","false"),Ea.hidden=!0,fe("btnList").setAttribute("aria-expanded","false"),br.hidden=!0}var Wi=fe("modal"),cp="Proje deposundaki tools/verify_ephem.py beti\u011Fi gezegen konumlar\u0131n\u0131 JPL DE421 efemerisiyle kar\u015F\u0131la\u015Ft\u0131r\u0131r (sonu\xE7lar README dosyas\u0131nda).";fetch("data/accuracy.json").then(i=>i.ok?i.json():null).then(i=>{i&&i.summary&&(cp=i.summary)}).catch(()=>{});function y0(i){ws(),fe("mTitle").textContent=i==="help"?"K\u0131sayollar ve kullan\u0131m":"Kaynaklar ve y\xF6ntem",fe("mBody").innerHTML=i==="help"?jf(Au):Kf(xe,cp),Wi.hidden=!1,fe("mClose").focus()}fe("btnSources").addEventListener("click",()=>y0("sources"));fe("btnHelp").addEventListener("click",()=>y0("help"));fe("mClose").addEventListener("click",()=>{Wi.hidden=!0});Wi.addEventListener("click",i=>{i.target===Wi&&(Wi.hidden=!0)});function Rt(i){fe("live").textContent=i}var h0=0;function f0(i){let e=fe("hint");e.innerHTML=`<span>${ce(i)}</span><button class="btn" id="hintOk">Tamam</button>`,e.hidden=!1,fe("hintOk").onclick=()=>{e.hidden=!0},clearTimeout(h0),h0=setTimeout(()=>{e.hidden=!0},6e3)}function Jf(){if(Ca.get("hintSeen",!1))return;let i=fe("hint");i.innerHTML=Au?'<ul><li><b>Tek parmak</b> d\xF6nd\xFCr</li><li><b>\u0130ki parmak</b> yak\u0131nla\u015F ve kayd\u0131r</li><li><b>Dokun</b> se\xE7</li><li><b>\xC7ift dokun</b> u\xE7</li></ul><button class="btn" id="hintOk">Tamam</button>':'<ul><li><b>S\xFCr\xFCkle</b> d\xF6nd\xFCr</li><li><b>Tekerlek</b> yak\u0131nla\u015F</li><li><b>Sa\u011F t\u0131k / Shift</b> kayd\u0131r</li><li><b>T\u0131kla</b> se\xE7</li><li><b>\xC7ift t\u0131kla</b> u\xE7</li></ul><button class="btn" id="hintOk">Tamam</button>',i.hidden=!1,fe("hintOk").onclick=()=>{i.hidden=!0,Ca.set("hintSeen",!0)},clearTimeout(h0),h0=setTimeout(()=>{i.hidden=!0},11e3)}function Ru(){je.firstInteraction||(je.firstInteraction=!0,Ca.set("hintSeen",!0),setTimeout(()=>{fe("hint").hidden=!0},2500))}var nn=new Map,Rn=null,u0={t:0,x:0,y:0},_i=null;zt.addEventListener("pointerdown",i=>{if(zt.setPointerCapture(i.pointerId),nn.set(i.pointerId,{x:i.clientX,y:i.clientY}),he.flying&&he.cancelFlight(),he.scaleLock=null,Ru(),ws(),he.dragging=!0,nn.size===1)Rn={mode:i.button===2||i.button===1||i.shiftKey?"pan":"rotate",x:i.clientX,y:i.clientY},_i={x:i.clientX,y:i.clientY,t:performance.now(),moved:0};else if(nn.size===2){let[e,t]=[...nn.values()];Rn={mode:"pinch",d:Math.hypot(e.x-t.x,e.y-t.y),cx:(e.x+t.x)/2,cy:(e.y+t.y)/2},_i=null}});zt.addEventListener("pointermove",i=>{if(!nn.has(i.pointerId)){My(i.clientX,i.clientY,i.pointerType==="touch");return}let e=nn.get(i.pointerId);if(nn.set(i.pointerId,{x:i.clientX,y:i.clientY}),!!Rn){if(Rn.mode==="pinch"&&nn.size>=2){let[t,n]=[...nn.values()],r=Math.hypot(t.x-n.x,t.y-n.y),s=(t.x+n.x)/2,a=(t.y+n.y)/2;Rn.d>0&&r>0&&he.zoom(Rn.d/r),he.panBy(s-Rn.cx,a-Rn.cy,rn),Object.assign(Rn,{d:r,cx:s,cy:a})}else if(nn.size===1){let t=i.clientX-e.x,n=i.clientY-e.y;_i&&(_i.moved+=Math.abs(t)+Math.abs(n)),Rn.mode==="pan"?he.panBy(t,n,rn):he.rotate(t,n)}fe("tooltip").hidden=!0}});function up(i){if(nn.has(i.pointerId)){if(nn.delete(i.pointerId),nn.size===0)he.dragging=!1,_i&&_i.moved<8&&performance.now()-_i.t<500&&by(i.clientX,i.clientY,i.pointerType==="touch"),Rn=null,_i=null;else if(nn.size===1){let e=[...nn.values()][0];Rn={mode:"rotate",x:e.x,y:e.y},_i=null}}}zt.addEventListener("pointerup",up);zt.addEventListener("pointercancel",up);zt.addEventListener("contextmenu",i=>i.preventDefault());zt.addEventListener("wheel",i=>{i.preventDefault(),he.flying&&he.cancelFlight(),he.scaleLock=null,Ru();let e=i.deltaMode===1?i.deltaY*33:i.deltaMode===2?i.deltaY*rn:i.deltaY;he.zoom(Math.exp(Math.max(-1.2,Math.min(1.2,e*.0016))))},{passive:!1});zt.addEventListener("pointerleave",()=>{fe("tooltip").hidden=!0,fp(null)});function by(i,e,t){let n=performance.now(),r=n-u0.t<380&&Math.hypot(i-u0.x,e-u0.y)<30;u0={t:n,x:i,y:e};let s=ku(i,e,t);if(r){s&&s.body&&(Jt(s.body,"body",{announce:!1}),ii(s.body));return}s&&(s.type==="body"?Jt(s.body,"body"):Jt(s.body,"orbit"))}var dp=new ft;function v0(i){let e=dp.elements,t=i[0],n=i[1],r=i[2],s=e[3]*t+e[7]*n+e[11]*r+e[15];return s<=0?null:[((e[0]*t+e[4]*n+e[8]*r+e[12])/s*.5+.5)*ti,(1-((e[1]*t+e[5]*n+e[9]*r+e[13])/s*.5+.5))*rn,s]}var Ms=i=>[i[0],i[2],-i[1]];function Du(i){let e=N.sub(i.disp,he.camPos);return v0(Ms(e))}function hp(i,e,t){let n=Math.hypot(i[0],i[1],i[2]),r=[i[0]/n,i[1]/n,i[2]/n];for(let s of xe.list){if(s===t||s.kind==="moon"&&s.vis<.3)continue;let a=Ms(N.sub(s.disp,he.camPos)),o=a[0]*r[0]+a[1]*r[1]+a[2]*r[2];if(o<=0||o>e)continue;if(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]-o*o<(s.dispR*.98)**2)return!0}return!1}function ku(i,e,t){let n=t?22:11,r=null;for(let a of xe.list){if(a.kind==="moon"&&a.vis<.25)continue;let o=Du(a);if(!o)continue;let l=Math.hypot(o[0]-i,o[1]-e),c=Math.max(a.px,0);l<=c+2?(!r||r.inside===!1||a.dist<r.depth)&&(r={type:"body",body:a,depth:a.dist,inside:!0}):l<=Math.max(c,7)+n&&(!r||!r.inside&&l<r.d)&&(r={type:"body",body:a,d:l,depth:a.dist,inside:!1})}if(r)return r;let s=null;for(let a of xe.list){let o=a.orbit;if(!o||!o.pts||!o.line.visible||o.mat.uniforms.uOpacity.value<.05)continue;let l=a.parent,c=a.kind==="planet"?a.sP:a.sM,u=N.sub(l.disp,he.camPos),d=null,h=null,p=o.n;for(let g=0;g<=p;g++){let x=g%p*3,m=Ms([u[0]+o.pts[x]*c,u[1]+o.pts[x+1]*c,u[2]+o.pts[x+2]*c]),f=v0(m);if(f&&d){let A=d[0],M=d[1],w=f[0],T=f[1],b=w-A,C=T-M,I=b*b+C*C||1,S=((i-A)*b+(e-M)*C)/I;S=Math.max(0,Math.min(1,S));let v=A+S*b,D=M+S*C,U=Math.hypot(i-v,e-D);if(U<n){let B=[h[0]+(m[0]-h[0])*S,h[1]+(m[1]-h[1])*S,h[2]+(m[2]-h[2])*S],H=Math.hypot(B[0],B[1],B[2]);(!s||H<s.depth)&&!hp(B,H,null)&&(s={type:"orbit",body:a,depth:H,d:U})}}d=f,h=m}}return s}var xu=0,$f=null;function My(i,e,t){t||($f=[i,e],!xu&&(xu=requestAnimationFrame(()=>{xu=0;let[n,r]=$f,s=ku(n,r,!1),a=fe("tooltip");s?(a.textContent=s.type==="orbit"?`${s.body.name} y\xF6r\xFCngesi`:s.body.name,a.hidden=!1,a.style.transform=`translate(${n+14}px, ${r+12}px)`,zt.style.cursor="pointer"):(a.hidden=!0,zt.style.cursor=""),fp(s&&s.type==="orbit"?s.body:null)})))}function fp(i){xe.highlight.hover=i}var Iu=fe("labels"),Yf=new Map;function wy(i){let e=Yf.get(i.id);return e||(e=document.createElement("div"),e.className="lbl "+(i.kind==="moon"?"moon":"planet"),e.innerHTML=`<span class="mk"></span><span class="tx">${ce(i.name)}</span>`,e.addEventListener("click",t=>{t.stopPropagation(),Jt(i,"body")}),e.addEventListener("dblclick",t=>{t.stopPropagation(),Jt(i,"body",{announce:!1}),ii(i)}),Iu.appendChild(e),Yf.set(i.id,e)),e}function yu(i){i.style.opacity!=="0"&&(i.style.opacity="0",i.style.pointerEvents="none",i.classList.add("hidden"))}var vu=[0,1].map(i=>{let e=document.createElement("div");return e.className="lbl pt hidden",e.innerHTML=`<span class="mk"></span><span class="tx">${i?"En uzak nokta":"En yak\u0131n nokta"}</span>`,Iu.appendChild(e),e});function Ay(){let i=[],e=[];for(let n of xe.list){let r=wy(n),s=je.labels&&n.vis>.35;if(n===je.selected&&(s=!0),n.kind==="moon"&&n.px>rn*.6&&(s=!1),s&&n.kind==="moon"&&n.R<100&&n!==je.selected&&n!==he.focus){let c=N.len(N.sub(n.parent.disp,he.camPos)),u=(n.sat.a||1)*n.sM;c>u*4&&(s=!1)}let a=s?Du(n):null;if(a&&(a[0]<-50||a[0]>ti+50||a[1]<Math.max(-20,Eu+4)||a[1]>rn+20)&&(a=null),!a){yu(r);continue}let o=Ms(N.sub(n.disp,he.camPos));if(hp(o,n.dist-n.dispR,n)){yu(r);continue}let l=n===je.selected?0:n===he.focus?1:n.kind==="star"?2:n.kind==="planet"?3:4+(n.sat&&n.sat.major?0:1);e.push({b:n,el:r,s:a,pri:l})}e.sort((n,r)=>n.pri-r.pri||r.b.R-n.b.R);for(let n of e){let{b:r,el:s,s:a}=n,o=Math.max(r.px,0),l=o<5,c=a[0]+(l?0:Math.min(o,400)*.72+6),u=a[1]+(l?0:Math.min(o,400)*.72),d=r.name.length*7.2+(l?14:4),h=16,p=[c-(l?6:0),u-h/2,c+d,u+h/2],g=n.pri>1&&i.some(x=>p[0]<x[2]&&p[2]>x[0]&&p[1]<x[3]&&p[3]>x[1]);if(g&&!(l&&r.kind!=="moon")){yu(s);continue}g||i.push(p),s.lastElementChild.style.display=g?"none":"",s.classList.remove("hidden"),s.style.pointerEvents="",s.classList.toggle("sel",r===je.selected),s.firstElementChild.style.display=l?"":"none",s.style.transform=`translate3d(${c.toFixed(1)}px, ${(u-7).toFixed(1)}px, 0)`,s.style.opacity=r.kind==="moon"?Math.min(1,r.vis*1.2).toFixed(2):"1"}let t=xe.highlight.orbit;for(let n of vu)n.classList.add("hidden");if(je.apsides&&t&&t.orbit&&t.orbit.el){let n=t.kind==="planet"?t.sP:t.sM,r=t.parent.disp;[t.orbit.el.peri,t.orbit.el.apo].forEach((s,a)=>{let o=Ms(N.sub(N.add(r,N.scale(s,n)),he.camPos)),l=v0(o);l&&(vu[a].classList.remove("hidden"),vu[a].style.transform=`translate3d(${l[0].toFixed(1)}px, ${(l[1]-7).toFixed(1)}px, 0)`)})}}window.addEventListener("keydown",i=>{let e=(i.target.tagName||"").toLowerCase(),t=e==="input"||e==="select"||e==="textarea";if(i.key==="Escape"){if(!Wi.hidden){Wi.hidden=!0;return}if(!wr.hidden||!Ea.hidden||!br.hidden){ws();return}if(!ni.hidden){Mr();return}Mu();return}if(t||i.metaKey||i.ctrlKey||i.altKey||!Wi.hidden)return;let n=i.target===zt||i.target===document.body,r=i.key;if(/^[0-8]$/.test(r)){let a=["sun",...vi.map(o=>o.id)][+r];Jt(xe.bodies.get(a),"body"),i.preventDefault();return}let s=()=>{he.flying&&he.cancelFlight(),Ru()};switch(r){case"Enter":n&&je.selected&&(ii(je.selected),i.preventDefault());break;case"f":case"F":je.selected&&ii(je.selected);break;case"h":case"H":case"Home":Da();break;case"Backspace":n&&(Mu(),i.preventDefault());break;case"+":case"=":case"PageUp":s(),he.zoom(.8),i.preventDefault();break;case"-":case"_":case"PageDown":s(),he.zoom(1.25),i.preventDefault();break;case"ArrowLeft":n&&(s(),he.rotate(-40,0),i.preventDefault());break;case"ArrowRight":n&&(s(),he.rotate(40,0),i.preventDefault());break;case"ArrowUp":n&&(s(),he.rotate(0,30),i.preventDefault());break;case"ArrowDown":n&&(s(),he.rotate(0,-30),i.preventDefault());break;case" ":(n||e==="body")&&(d0.click(),i.preventDefault());break;case",":Mn.selectedIndex=Math.max(0,Mn.selectedIndex-1),Hi(),Rt(Mn.options[Mn.selectedIndex].text);break;case".":Mn.selectedIndex=Math.min(Mn.options.length-1,Mn.selectedIndex+1),Hi(),Rt(Mn.options[Mn.selectedIndex].text);break;case"r":case"R":Ne.dir*=-1,Hi(),Rt(Ne.dir>0?"Zaman ileri ak\u0131yor":"Zaman geri ak\u0131yor");break;case"t":case"T":fe("tNow").click();break;case"l":case"L":bs();break;case"g":case"G":Ar();break;case"?":y0("help");break;default:}});var Zf=performance.now(),Qf="",Py=0,Gi={x:0,y:0};function pp(i){requestAnimationFrame(pp);let e=Math.min(.1,(i-Zf)/1e3);Zf=i,Ne.playing&&(Ne.ms+=Ne.rate*e*1e3,tp());{let c=he.flight?he.flight.b:he.focus;xe.viewSys=c?c.kind==="moon"?c.parent:c:null}if(xe.update(Ne.ms,e),he.scaleLock){let c=he.scaleLock,u=he.focus,d=c.kind==="r"?u.dispR:N.len(xe.bodies.get("saturn").disp);he.dist=he.target.dist=c.k*d,xe.scaleT===xe.scaleTarget&&(he.scaleLock=null)}he.update(e);let t=ti>760,n=!ni.hidden&&t?408/ti:0,r=!ni.hidden&&!t?-Math.min(ni.offsetHeight,rn*.56)/rn:0;Gi.x+=(n-Gi.x)*Math.min(1,e*6),Gi.y+=(r-Gi.y)*Math.min(1,e*6);let s=xe.camera;s.updateProjectionMatrix(),s.projectionMatrix.elements[8]=Gi.x,s.projectionMatrix.elements[9]=Gi.y,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let a=xe.skyCamera;a.updateProjectionMatrix(),a.projectionMatrix.elements[8]=Gi.x,a.projectionMatrix.elements[9]=Gi.y;let o=rn/2/Math.tan(s.fov*bu/2);xe.render(he.camPos,{focalPx:o,width:ti,height:rn,focusId:he.focus&&he.focus.id,selectedId:je.selected&&je.selected.id},i);let l=Nt.update(Ne.ms,he.camPos);if(dp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ra&&(hn.clear(),hn.render(xe.sky,xe.skyCamera),hn.clearDepth(),hn.render(xe.scene,s)),Ay(),Cy(l),++Py%6===0){let c=Vi(Ne.ms);c!==Qf&&(Qf=c,fe("tDateText").textContent=c)}}sp();function Ty(){fe("loading").classList.add("done"),setTimeout(()=>{fe("loading").hidden=!0},900);let i=he.homeView();m0?(he.focus=xe.bodies.get("sun"),Object.assign(he,{dist:i.dist,az:i.az,el:i.el}),he.target={dist:i.dist,az:i.az,el:i.el},Jf()):(Object.assign(he,{dist:i.dist*5.2,az:i.az-75*bu,el:64*bu}),he.target={dist:he.dist,az:he.az,el:he.el},he.update(.016),he.flyTo(xe.bodies.get("sun"),{view:i,home:!0,maxDur:6.5}),he.flight.dur=6.2,setTimeout(Jf,2500))}if(Ra){xe.update(Ne.ms,.016),he.update(.016),requestAnimationFrame(pp);let i=performance.now(),e=()=>{Ss.pending===0||performance.now()-i>7e3?Ty():(fe("ldText").textContent=`Dokular y\xFCkleniyor\u2026 (${Ss.pending})`,setTimeout(e,120))};setTimeout(e,150)}else{fe("loading").hidden=!0,fe("fallback").hidden=!1,zt.hidden=!0,xe.update(Ne.ms,.016),bs(!0);let i=performance.now();setInterval(()=>{let e=performance.now();Ne.playing&&(Ne.ms+=Ne.rate*(e-i),tp()),i=e,xe.update(Ne.ms,.25),fe("tDateText").textContent=Vi(Ne.ms)},250)}var _u=decodeURIComponent(location.hash.slice(1));_u&&xe.bodies.get(_u)&&setTimeout(()=>Jt(xe.bodies.get(_u),"body"),400);window.__app={world:xe,ctrl:he,clock:Ne,state:je,select:Jt,flyTo:ii,goHome:Da,setScale:lp,pick:ku,tm:Ss,project:i=>Du(i)};var p0={missions:ys,shownMissions:Nt.shown,openMission:null},Hn=document.createElement("section");Hn.id="mispanel";Hn.className="drawer";Hn.hidden=!0;Hn.setAttribute("aria-label","Uzay g\xF6revleri");Hn.innerHTML='<div class="d-head"><h2>Uzay g\xF6revleri</h2><button id="misClose" class="btn icon" aria-label="G\xF6revleri kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div id="misBody"></div>';fe("app").appendChild(Hn);window.__misPanel=Hn;var ep='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3 2 5 5.5 5 9.5L15 16H9l-2-3.5C7 8.5 9 5 12 3z"/><circle cx="12" cy="10" r="1.6"/><path d="M9 16l-2.5 4M15 16l2.5 4M12 16v5"/></svg>';{let i=document.createElement("button");i.id="btnMissions",i.className="btn",i.setAttribute("aria-expanded","false"),i.setAttribute("aria-controls","mispanel"),i.title="Uzay g\xF6revleri ve rotalar\u0131 (G)",i.innerHTML=`${ep}<span class="t">G\xF6revler</span>`,fe("btnSources").parentNode.insertBefore(i,fe("btnSources")),i.addEventListener("click",()=>Ar());let e=document.createElement("button");e.id="pbMissions",e.className="pb-missions",e.innerHTML=`${ep}Uzay g\xF6revleri`,e.addEventListener("click",()=>Ar()),g0.appendChild(e)}function _r(){fe("misBody").innerHTML=qf(p0)}function Ar(i){let e=i??Hn.hidden;ws(),Hn.hidden=!e,fe("btnMissions").setAttribute("aria-expanded",e),e&&(innerWidth<=760&&!ni.hidden&&Mr(),_r())}function Ey(i){let e=vs[i];if(!e)return;p0.openMission=i,Nt.setShown(i,!0),Nt.focus=i,innerWidth<=760&&Mr(),Ar(!0);let t=Hn.querySelector(`[data-mid="${i}"]`);t&&t.scrollIntoView({block:"nearest"}),Rt(`${e.name} rotas\u0131 g\xF6steriliyor`)}fe("misClose").addEventListener("click",()=>Ar(!1));fe("misBody").addEventListener("click",i=>{let e=i.target.closest("[data-mact]");if(!e)return;let t=e.dataset.mact,n=e.closest("[data-mid]"),r=n&&vs[n.dataset.mid];if(t==="all"){for(let s of ys)Nt.setShown(s.id,!0);_r(),Rt("B\xFCt\xFCn rotalar g\xF6steriliyor");return}if(t==="none"){for(let s of ys)Nt.setShown(s.id,!1);Nt.focus=null,_r(),Rt("Rotalar gizlendi");return}if(r){if(t==="open"){let s=p0.openMission!==r.id;p0.openMission=s?r.id:null,s&&(Nt.setShown(r.id,!0),Nt.focus=r.id),_r();let a=Hn.querySelector(`[data-mid="${r.id}"]`);a&&a.scrollIntoView({block:"nearest"})}else if(t==="toggle"){let s=!Nt.shown.has(r.id);Nt.setShown(r.id,s),Nt.focus=s?r.id:null,_r()}else if(t==="play")Nt.setShown(r.id,!0),Nt.focus=r.id,Ne.ms=Math.max(Bi,r.start),Ne.dir=1,Mn.value=r.end-r.start<2.2*365.25*864e5?"604800":"2629800",Ne.playing=!0,Hi(),_r(),Ar(!1),je.selected&&Mr(),he.flyHome(),Rt(`${r.name} yolculu\u011Fu f\u0131rlatma g\xFCn\xFCnden oynat\u0131l\u0131yor`);else if(t==="ev"){let s=r._events[Number(e.dataset.i)];if(!s)return;Nt.setShown(r.id,!0),Nt.focus=r.id,Ne.ms=s.ms,Ne.playing=!1,x0(),innerWidth<=760&&Ar(!1);let a=s.body&&xe.bodies.get(s.body);a?(Jt(a,"body",{announce:!1}),ii(a)):(je.selected&&Mr(),he.flyHome()),_r(),Rt(`${Vi(s.ms)}: ${r.name} \u2014 ${s.label}`)}}});var Su=new Map;function Cy(i){let e=new Set;for(let{m:t,disp:n}of i){let r=Su.get(t.id);r||(r=document.createElement("div"),r.className="craft",r.innerHTML=`<i style="background:${t.color};box-shadow:0 0 10px ${t.color}"></i><span>${ce(t.name)}</span>`,Iu.appendChild(r),Su.set(t.id,r));let s=v0(Ms(N.sub(n,he.camPos)));!s||s[0]<-40||s[0]>ti+40||s[1]<Eu||s[1]>rn+20||(r.style.opacity=Nt.focus&&Nt.focus!==t.id?"0.6":"1",r.style.transform=`translate(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px)`,e.add(t.id))}for(let[t,n]of Su)e.has(t)||(n.style.opacity="0")}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

astronomy-engine/esm/astronomy.js:
  (**
      @preserve
  
      Astronomy library for JavaScript (browser and Node.js).
      https://github.com/cosinekitty/astronomy
  
      MIT License
  
      Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>
  
      Permission is hereby granted, free of charge, to any person obtaining a copy
      of this software and associated documentation files (the "Software"), to deal
      in the Software without restriction, including without limitation the rights
      to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
      copies of the Software, and to permit persons to whom the Software is
      furnished to do so, subject to the following conditions:
  
      The above copyright notice and this permission notice shall be included in all
      copies or substantial portions of the Software.
  
      THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
      IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
      FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
      AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
      LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
      OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
      SOFTWARE.
  *)
  (**
   * @fileoverview Astronomy calculation library for browser scripting and Node.js.
   * @author Don Cross <cosinekitty@gmail.com>
   * @license MIT
   *)
*/
