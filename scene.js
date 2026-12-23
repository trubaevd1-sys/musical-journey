var Scene3D=(()=>{var fl=Object.defineProperty;var Kd=Object.getOwnPropertyDescriptor;var $d=Object.getOwnPropertyNames;var Qd=Object.prototype.hasOwnProperty;var ep=(r,e)=>{for(var t in e)fl(r,t,{get:e[t],enumerable:!0})},tp=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of $d(e))!Qd.call(r,i)&&i!==t&&fl(r,i,{get:()=>e[i],enumerable:!(n=Kd(e,i))||n.enumerable});return r};var np=r=>tp(fl({},"__esModule",{value:!0}),r);var Pm={};ep(Pm,{createStage:()=>Rm});var au=0,rc=1,ou=2;var sc=1,lu=2,En=3,Oi=0,Wt=1,Tt=2,ei=0,ar=1,ta=2,ac=3,oc=4,Co=5,es=100,cu=101,hu=102,uu=103,du=104,pu=200,Ro=201,fu=202,mu=203,gu=204,Po=205,vu=206,_u=207,yu=208,xu=209,Mu=210,Su=211,bu=212,Tu=213,wu=214,Io=0,Lo=1,Do=2,na=3,Uo=4,No=5,Fo=6,Oo=7,Eu=0,Au=1,Cu=2,gi=0,Ru=1,Pu=2,Iu=3,Lu=4,Du=5,Uu=6,ia=7,jl="attached",Nu="detached",lc=300,ts=301,or=302,Bo=303,zo=304,ra=306,zr=1e3,kr=1001,qa=1002,Yn=1003,Fu=1004;var sa=1005;var Zn=1006,ko=1007;var lr=1008;var ti=1009,cc=1010,hc=1011,ns=1012,Go=1013,cr=1014,An=1015,ni=1016,Vo=1017,Ho=1018,is=1020,uc=35902,dc=35899,Ou=1021,Bu=1022,Cn=1023,aa=1026,oa=1027,Wo=1028,Xo=1029,zu=1030,pc=1031;var fc=1033,jo=33776,qo=33777,Yo=33778,Zo=33779,mc=35840,gc=35841,vc=35842,_c=35843,yc=36196,xc=37492,Mc=37496,Sc=37808,bc=37809,Tc=37810,wc=37811,Ec=37812,Ac=37813,Cc=37814,Rc=37815,Pc=37816,Ic=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,Fc=36492,Oc=36494,Bc=36495,zc=36283,kc=36284,Gc=36285,Vc=36286;var Rs=2300,Ya=2301,ja=2302,ql=2400,Yl=2401,Zl=2402;var ku=3201;var Gu=0,Vu=1,vi="",tn="srgb",Zi="srgb-linear",Ps="linear",at="srgb";var Yi=7680;var Hu=512,Wu=513,Xu=514,Hc=515,ju=516,qu=517,Yu=518,Zu=519,Za=35044;var Wc="300 es",pi=2e3,Is=2001;var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,Or=Math.PI/180,Gr=180/Math.PI;function Bn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(jt[255&r]+jt[r>>8&255]+jt[r>>16&255]+jt[r>>24&255]+"-"+jt[255&e]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[63&t|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[255&n]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ke(r,e,t){return Math.max(e,Math.min(t,r))}function Jl(r,e){return(r%e+e)%e}function Es(r,e,t){return(1-t)*r+t*e}function On(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Bi={DEG2RAD:Or,RAD2DEG:Gr,generateUUID:Bn,clamp:Ke,euclideanModulo:Jl,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Es,damp:function(r,e,t,n){return Es(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Jl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Mh=r);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Or},radToDeg:function(r){return r*Gr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*m,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*m,o*l);break;case"ZYZ":r.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:st,denormalize:On},me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(d!==_||c!==u||l!==p||h!==m){let f=1-o,v=c*u+l*p+h*m+d*_,g=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,v*g);f=Math.sin(f*w)/T,o=Math.sin(o*w)/T}let x=o*g;if(c=c*f+u*x,l=l*f+p*x,h=h*f+m*x,d=d*f+_*x,f===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-o*p,e[t+2]=l*m+h*p+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),u=c(n/2),p=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new P,Sh=new Yt,je=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],_=i[0],f=i[3],v=i[6],g=i[1],y=i[4],x=i[7],T=i[2],w=i[5],S=i[8];return s[0]=a*_+o*g+c*T,s[3]=a*f+o*y+c*w,s[6]=a*v+o*x+c*S,s[1]=l*_+h*g+d*T,s[4]=l*f+h*y+d*w,s[7]=l*v+h*x+d*S,s[2]=u*_+p*g+m*T,s[5]=u*f+p*y+m*w,s[8]=u*v+p*x+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,p=l*s-a*c,m=t*d+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*c)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new je;function Xc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ls(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ju(){let r=Ls("canvas");return r.style.display="block",r}var bh={};function Vr(r){r in bh||(bh[r]=!0,console.warn(r))}function Ku(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var Th=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let r={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===at&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=Br(i.r),i.g=Br(i.g),i.b=Br(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ps:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Zi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),r}var nt=ip();function di(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Br(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Mr,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=Ls("canvas")),Mr.width=e.width,Mr.height=e.height;let i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*di(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*di(t[n]/255)):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rp=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(vl(i[a].image)):s.push(vl(i[a]))}else s=vl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,_l=new P,nn=class r extends fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Bn(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case kr:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case kr:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=lc,nn.DEFAULT_ANISOTROPY=1;var tt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],_=c[2],f=c[6],v=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,T=(v+1)/2,w=(h+u)/4,S=(d+_)/4,D=(m+f)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=w/n,s=S/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=D/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=S/s,i=D/s),this.set(n,i,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(d-_)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new nn(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ds=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(s,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),_a.subVectors(this.max,ms),Sr.subVectors(e.a,ms),br.subVectors(e.b,ms),Tr.subVectors(e.c,ms),Si.subVectors(br,Sr),bi.subVectors(Tr,br),Wi.subVectors(Sr,Tr);let t=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Wi.y,Wi.x,0];return!!yl(t,Sr,br,Tr,_a)&&(t=[1,0,0,0,1,0,0,0,1],!!yl(t,Sr,br,Tr,_a)&&(ya.crossVectors(Si,bi),t=[ya.x,ya.y,ya.z],yl(t,Sr,br,Tr,_a)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Un).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,va=new gn,Sr=new P,br=new P,Tr=new P,Si=new P,bi=new P,Wi=new P,ms=new P,_a=new P,ya=new P,Xi=new P;function yl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Xi.fromArray(r,s);let o=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ap=new gn,gs=new P,xl=new P,rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ap.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(xl)),this.expandByPoint(gs.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},li=new P,Ml=new P,xa=new P,Ti=new P,Sl=new P,Ma=new P,bl=new P,Pi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ml.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ml);let s=.5*e.distanceTo(t),a=-this.direction.dot(xa),o=Ti.dot(this.direction),c=-Ti.dot(xa),l=Ti.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-o,u=a*o-c,m=s*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ml).addScaledVector(xa,u),p}intersectSphere(e,t){li.subVectors(e.center,this.origin);let n=li.dot(this.direction),i=li.dot(li)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,i,s){Sl.subVectors(t,e),Ma.subVectors(n,e),bl.crossVectors(Sl,Ma);let a,o=this.direction.dot(bl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ti.subVectors(this.origin,e);let c=a*this.direction.dot(Ma.crossVectors(Ti,Ma));if(c<0)return null;let l=a*this.direction.dot(Sl.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(bl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class r{constructor(e,t,n,i,s,a,o,c,l,h,d,u,p,m,_,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,u,p,m,_,f)}set(e,t,n,i,s,a,o,c,l,h,d,u,p,m,_,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=m,v[11]=_,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/wr.setFromMatrixColumn(e,0).length(),s=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,_=l*d;t[0]=u+_*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,_=o*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,lp)}lookAt(e,t,n){let i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),wi.crossVectors(n,pn),wi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),wi.crossVectors(n,pn)),wi.normalize(),Sa.crossVectors(pn,wi),i[0]=wi.x,i[4]=Sa.x,i[8]=pn.x,i[1]=wi.y,i[5]=Sa.y,i[9]=pn.y,i[2]=wi.z,i[6]=Sa.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],_=n[6],f=n[10],v=n[14],g=n[3],y=n[7],x=n[11],T=n[15],w=i[0],S=i[4],D=i[8],N=i[12],L=i[1],V=i[5],O=i[9],j=i[13],U=i[2],$=i[6],Y=i[10],pe=i[14],ue=i[3],Ae=i[7],Ie=i[11],G=i[15];return s[0]=a*w+o*L+c*U+l*ue,s[4]=a*S+o*V+c*$+l*Ae,s[8]=a*D+o*O+c*Y+l*Ie,s[12]=a*N+o*j+c*pe+l*G,s[1]=h*w+d*L+u*U+p*ue,s[5]=h*S+d*V+u*$+p*Ae,s[9]=h*D+d*O+u*Y+p*Ie,s[13]=h*N+d*j+u*pe+p*G,s[2]=m*w+_*L+f*U+v*ue,s[6]=m*S+_*V+f*$+v*Ae,s[10]=m*D+_*O+f*Y+v*Ie,s[14]=m*N+_*j+f*pe+v*G,s[3]=g*w+y*L+x*U+T*ue,s[7]=g*S+y*V+x*$+T*Ae,s[11]=g*D+y*O+x*Y+T*Ie,s[15]=g*N+y*j+x*pe+T*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*c*d-i*l*d-s*o*u+n*l*u+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*u+s*a*u-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*d+t*o*u+i*a*d-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],_=e[13],f=e[14],v=e[15],g=d*f*l-_*u*l+_*c*p-o*f*p-d*c*v+o*u*v,y=m*u*l-h*f*l-m*c*p+a*f*p+h*c*v-a*u*v,x=h*_*l-m*d*l+m*o*p-a*_*p-h*o*v+a*d*v,T=m*d*c-h*_*c-m*o*u+a*_*u+h*o*f-a*d*f,w=t*g+n*y+i*x+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=g*S,e[1]=(_*u*s-d*f*s-_*i*p+n*f*p+d*i*v-n*u*v)*S,e[2]=(o*f*s-_*c*s+_*i*l-n*f*l-o*i*v+n*c*v)*S,e[3]=(d*c*s-o*u*s-d*i*l+n*u*l+o*i*p-n*c*p)*S,e[4]=y*S,e[5]=(h*f*s-m*u*s+m*i*p-t*f*p-h*i*v+t*u*v)*S,e[6]=(m*c*s-a*f*s-m*i*l+t*f*l+a*i*v-t*c*v)*S,e[7]=(a*u*s-h*c*s+h*i*l-t*u*l-a*i*p+t*c*p)*S,e[8]=x*S,e[9]=(m*d*s-h*_*s-m*n*p+t*_*p+h*n*v-t*d*v)*S,e[10]=(a*_*s-m*o*s+m*n*l-t*_*l-a*n*v+t*o*v)*S,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*p-t*o*p)*S,e[12]=T*S,e[13]=(h*_*i-m*d*i+m*n*u-t*_*u-h*n*f+t*d*f)*S,e[14]=(m*o*i-a*_*i-m*n*c+t*_*c+a*n*f-t*o*f)*S,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*u+t*o*u)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,u=s*l,p=s*h,m=s*d,_=a*h,f=a*d,v=o*d,g=c*l,y=c*h,x=c*d,T=n.x,w=n.y,S=n.z;return i[0]=(1-(_+v))*T,i[1]=(p+x)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(p-x)*w,i[5]=(1-(u+v))*w,i[6]=(f+g)*w,i[7]=0,i[8]=(m+y)*S,i[9]=(f-g)*S,i[10]=(1-(u+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=wr.set(i[0],i[1],i[2]).length(),a=wr.set(i[4],i[5],i[6]).length(),o=wr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);let c=1/s,l=1/a,h=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=l,Nn.elements[5]*=l,Nn.elements[6]*=l,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),m,_;if(c)m=s/(a-s),_=a*s/(a-s);else if(o===pi)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==Is)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),_=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i),m,_;if(c)m=1/(a-s),_=a/(a-s);else if(o===pi)m=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==Is)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),_=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new P,Nn=new Ve,op=new P(0,0,0),lp=new P(1,1,1),wi=new P,Sa=new P,pn=new P,Eh=new Ve,Ah=new Yt,vn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},cp=0,Ch=new P,Er=new Yt,ci=new Ve,ba=new P,vs=new P,hp=new P,up=new Yt,Rh=new P(1,0,0),Ph=new P(0,1,0),Ih=new P(0,0,1),Lh={type:"added"},dp={type:"removed"},Ar={type:"childadded",child:null},Tl={type:"childremoved",child:null},ut=class r extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new vn,n=new Yt,i=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new je}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(vs,ba,this.up):ci.lookAt(ba,vs,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Er.setFromRotationMatrix(ci),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dp),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ut.DEFAULT_UP=new P(0,1,0),ut.DEFAULT_MATRIX_AUTO_UPDATE=!0,ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new P,hi=new P,wl=new P,ui=new P,Cr=new P,Rr=new P,Dh=new P,El=new P,Al=new P,Cl=new P,Rl=new tt,Pl=new tt,Il=new tt,jn=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fn.subVectors(i,t),hi.subVectors(n,t),wl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(hi),c=Fn.dot(wl),l=hi.dot(hi),h=hi.dot(wl),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)!==null&&ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Rl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Rl,s.x),a.addScaledVector(Pl,s.y),a.addScaledVector(Il,s.z),a}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),hi.subVectors(e,t),Fn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),.5*Fn.cross(hi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Cr.subVectors(i,n),Rr.subVectors(s,n),El.subVectors(e,n);let c=Cr.dot(El),l=Rr.dot(El);if(c<=0&&l<=0)return t.copy(n);Al.subVectors(e,i);let h=Cr.dot(Al),d=Rr.dot(Al);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Cr,a);Cl.subVectors(e,s);let p=Cr.dot(Cl),m=Rr.dot(Cl);if(m>=0&&p<=m)return t.copy(s);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Rr,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Dh.subVectors(s,i),o=(d-h)/(d-h+(p-m)),t.copy(i).addScaledVector(Dh,o);let v=1/(f+_+u);return a=_*v,o=u*v,t.copy(n).addScaledVector(Cr,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Ll(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=Jl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ll(a,s,e+1/3),this.g=Ll(a,s,e),this.b=Ll(a,s,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=$u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return nt.workingToColorSpace(qt.copy(this),e),65536*Math.round(Ke(255*qt.r,0,255))+256*Math.round(Ke(255*qt.g,0,255))+Math.round(Ke(255*qt.b,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,s=qt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=tn){nt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Ta);let n=Es(Ei.h,Ta.h,t),i=Es(Ei.s,Ta.s,t),s=Es(Ei.l,Ta.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new He;He.NAMES=$u;var pp=0,Jn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bt=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lm=fp();function fp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ct=new P,wa=new me,mp=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}};var Us=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},gp=0,Tn=new Ve,Dl=new ut,Pr=new P,fn=new gn,_s=new gn,Ot=new P,rt=class r extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xc(e)?Ns:Us)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(fn.min,_s.min),fn.expandByPoint(Ot),Ot.addVectors(fn.max,_s.max),fn.expandByPoint(Ot)):(fn.expandByPoint(_s.min),fn.expandByPoint(_s.max))}fn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ot.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ot.fromBufferAttribute(o,l),c&&(Pr.fromBufferAttribute(e,l),Ot.add(Pr)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new P,c[D]=new P;let l=new P,h=new P,d=new P,u=new me,p=new me,m=new me,_=new P,f=new P;function v(D,N,L){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,L),u.fromBufferAttribute(s,D),p.fromBufferAttribute(s,N),m.fromBufferAttribute(s,L),h.sub(l),d.sub(l),p.sub(u),m.sub(u);let V=1/(p.x*m.y-m.x*p.y);isFinite(V)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(V),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(V),o[D].add(_),o[N].add(_),o[L].add(_),c[D].add(f),c[N].add(f),c[L].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let D=0,N=g.length;D<N;++D){let L=g[D],V=L.start;for(let O=V,j=V+L.count;O<j;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new P,x=new P,T=new P,w=new P;function S(D){T.fromBufferAttribute(i,D),w.copy(T);let N=o[D];y.copy(N),y.sub(T.multiplyScalar(T.dot(N))).normalize(),x.crossVectors(w,N);let L=x.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,N=g.length;D<N;++D){let L=g[D],V=L.start;for(let O=V,j=V+L.count;O<j;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new P,s=new P,a=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let _=0,f=c.length;_<f;_++){p=o.isInterleavedBufferAttribute?c[_]*o.data.stride+o.offset:c[_]*h;for(let v=0;v<h;v++)u[m++]=l[p++]}return new St(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new Ve,ji=new Pi,Ea=new rn,Nh=new P,Aa=new P,Ca=new P,Ra=new P,Ul=new P,Pa=new P,Fh=new P,Ia=new P,et=class extends ut{constructor(e=new rt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Pa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(Ul.fromBufferAttribute(d,e),a?Pa.addScaledVector(Ul,h):Pa.addScaledVector(Ul.sub(t),h))}t.add(Pa)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),ji.copy(e.ray).recast(e.near),Ea.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Ea,Nh)===null||ji.origin.distanceToSquared(Nh)>(e.far-e.near)**2))return;Uh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(Uh),n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ji)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let f=u[m],v=a[f.materialIndex];for(let g=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<y;g+=3)i=La(this,v,e,n,l,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=La(this,a,e,n,l,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let f=u[m],v=a[f.materialIndex];for(let g=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<y;g+=3)i=La(this,v,e,n,l,h,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);m<_;m+=3)i=La(this,a,e,n,l,h,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function La(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Aa),r.getVertexPosition(c,Ca),r.getVertexPosition(l,Ra);let h=(function(d,u,p,m,_,f,v,g){let y;if(y=u.side===1?m.intersectTriangle(v,f,_,!0,g):m.intersectTriangle(_,f,v,u.side===0,g),y===null)return null;Ia.copy(g),Ia.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(Ia);return x<p.near||x>p.far?null:{distance:x,point:Ia.clone(),object:d}})(r,e,t,n,Aa,Ca,Ra,Fh);if(h){let d=new P;jn.getBarycoord(Fh,Aa,Ca,Ra,d),i&&(h.uv=jn.getInterpolatedAttribute(i,o,c,l,d,new me)),s&&(h.uv1=jn.getInterpolatedAttribute(s,o,c,l,d,new me)),a&&(h.normal=jn.getInterpolatedAttribute(a,o,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};jn.getNormal(Aa,Ca,Ra,u.normal),h.face=u,h.barycoord=d}return h}var Kn=class r extends rt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;function m(_,f,v,g,y,x,T,w,S,D,N){let L=x/S,V=T/D,O=x/2,j=T/2,U=w/2,$=S+1,Y=D+1,pe=0,ue=0,Ae=new P;for(let Ie=0;Ie<Y;Ie++){let G=Ie*V-j;for(let J=0;J<$;J++){let Z=J*L-O;Ae[_]=Z*g,Ae[f]=G*y,Ae[v]=U,l.push(Ae.x,Ae.y,Ae.z),Ae[_]=0,Ae[f]=0,Ae[v]=w>0?1:-1,h.push(Ae.x,Ae.y,Ae.z),d.push(J/S),d.push(1-Ie/D),pe+=1}}for(let Ie=0;Ie<D;Ie++)for(let G=0;G<S;G++){let J=u+G+$*Ie,Z=u+G+$*(Ie+1),se=u+(G+1)+$*(Ie+1),oe=u+(G+1)+$*Ie;c.push(J,Z,oe),c.push(Z,se,oe),ue+=6}o.addGroup(p,ue,N),p+=ue,u+=pe}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(r){let e={};for(let t=0;t<r.length;t++){let n=hr(r[t]);for(let i in n)e[i]=n[i]}return e}function jc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Qu={clone:hr,merge:Jt},Ht=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ii=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new P,Oh=new me,Bh=new me,Vt=class extends Ii{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Gr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Or*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Gr*Math.atan(Math.tan(.5*Or*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Or*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Qa=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(Ir,1,e,t);i.layers=this.layers,this.add(i);let s=new Vt(Ir,1,e,t);s.layers=this.layers,this.add(s);let a=new Vt(Ir,1,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ir,1,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Ir,1,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Ir,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Is)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fs=class extends nn{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Fs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Kn(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new et(i,s),o=t.minFilter;return t.minFilter===lr&&(t.minFilter=Zn),new Qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ze=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),v=this._getHandJoint(l,_);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ji=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new P,Os=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jr=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,ys=new P,Dr=new P,Ur=new P,Nr=new me,xs=new me,ed=new Ve,Da=new P,Ms=new P,Ua=new P,zh=new me,Nl=new me,kh=new me,Bs=class extends ut{constructor(e=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new to(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Os(n,3,0,!1)),Lr.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Ur.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Na(Da.set(-.5,-.5,0),Ur,a,Dr,i,s),Na(Ms.set(.5,-.5,0),Ur,a,Dr,i,s),Na(Ua.set(.5,.5,0),Ur,a,Dr,i,s),zh.set(0,0),Nl.set(1,0),kh.set(1,1);let o=e.ray.intersectTriangle(Da,Ms,Ua,!1,ys);if(o===null&&(Na(Ms.set(-.5,.5,0),Ur,a,Dr,i,s),Nl.set(0,1),o=e.ray.intersectTriangle(Da,Ua,Ms,!1,ys),o===null))return;let c=e.ray.origin.distanceTo(ys);c<e.near||c>e.far||t.push({distance:c,point:ys.clone(),uv:jn.getInterpolation(ys,Da,Ms,Ua,zh,Nl,kh,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Na(r,e,t,n,i,s){Nr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(xs.x=s*Nr.x-i*Nr.y,xs.y=i*Nr.x+s*Nr.y):xs.copy(Nr),r.copy(e),r.x+=xs.x,r.y+=xs.y,r.applyMatrix4(ed)}var Dm=new P,Um=new P;var Gh=new P,Vh=new tt,Hh=new tt,_p=new P,Wh=new Ve,Fa=new P,Fl=new rn,Xh=new Ve,Ol=new Pi,Ki=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jl,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)!==!1&&(Xh.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(Xh),this.boundingBox!==null&&Ol.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Ol)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Vh.fromBufferAttribute(i.attributes.skinIndex,e),Hh.fromBufferAttribute(i.attributes.skinWeight,e),Gh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Hh.getComponent(s);if(a!==0){let o=Vh.getComponent(s);Wh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(_p.copy(Gh).applyMatrix4(Wh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},$i=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},zs=class extends nn{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,d,u){super(null,a,o,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jh=new Ve,yp=new Ve,ks=class r{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:yp;jh.multiplyMatrices(o,t[s]),jh.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zs(t,e,e,Cn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new $i),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Gs=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Ve,qh=new Ve,Oa=[],Yh=new gn,xp=new Ve,Ss=new et,bs=new rn,zn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Yh.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),bs.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Fr),qh.multiplyMatrices(n,Fr),Ss.matrixWorld=qh,Ss.raycast(e,Oa);for(let a=0,o=Oa.length;a<o;a++){let c=Oa[a];c.instanceId=s,c.object=this,t.push(c)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(i*this.count),i,this.count,Wo,An));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bl=new P,Mp=new P,Sp=new je,wn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bl.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),i=this.coplanarPoint(Bl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new rn,bp=new me(.5,.5),Ba=new P,Li=class{constructor(e=new wn,t=new wn,n=new wn,i=new wn,s=new wn,a=new wn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],p=s[7],m=s[8],_=s[9],f=s[10],v=s[11],g=s[12],y=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-a,p-h,v-m,T-g).normalize(),i[1].setComponents(l+a,p+h,v+m,T+g).normalize(),i[2].setComponents(l+o,p+d,v+_,T+y).normalize(),i[3].setComponents(l-o,p-d,v-_,T-y).normalize(),n)i[4].setComponents(c,u,f,x).normalize(),i[5].setComponents(l-c,p-u,v-f,T-x).normalize();else if(i[4].setComponents(l-c,p-u,v-f,T-x).normalize(),t===pi)i[5].setComponents(l+c,p+u,v+f,T+x).normalize();else{if(t!==Is)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,u,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=bp.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ba.x=i.normal.x>0?e.max.x:e.min.x,Ba.y=i.normal.y>0?e.max.y:e.min.y,Ba.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wn=new Ve,Xn=new Li,no=class r{constructor(){this.coordinateSystem=pi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Wn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Xn.setFromProjectionMatrix(Wn,i.coordinateSystem,i.reversedDepth),Xn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Wn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Xn.setFromProjectionMatrix(Wn,i.coordinateSystem,i.reversedDepth),Xn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Wn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Xn.setFromProjectionMatrix(Wn,i.coordinateSystem,i.reversedDepth),Xn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Wn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Xn.setFromProjectionMatrix(Wn,i.coordinateSystem,i.reversedDepth),Xn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Wn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Xn.setFromProjectionMatrix(Wn,i.coordinateSystem,i.reversedDepth),Xn.containsPoint(e))return!0}return!1}clone(){return new r}};var Kl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Nm=new Ve,Fm=new He(1,1,1),Om=new Li,Bm=new no,zm=new gn,km=new rn,Gm=new P,Vm=new P,Hm=new P,Wm=new Kl,Xm=new et;var jm=new P,qm=new P,Ym=new Ve,Zm=new Pi,Jm=new rn,Km=new P,$m=new P;var Qm=new P,eg=new P;var tg=new Ve,ng=new Pi,ig=new rn,rg=new P;var Qi=class extends nn{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class extends nn{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,d=1){if(h!==aa&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hs=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qr=class r extends rt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=2*n+s,_=i+1,f=new P,v=new P;for(let g=0;g<=m;g++){let y=0,x=0,T=0,w=0;if(g<=n){let N=g/n,L=N*Math.PI/2;x=-h-e*Math.cos(L),T=e*Math.sin(L),w=-e*Math.cos(L),y=N*d}else if(g<=n+s){let N=(g-n)/s;x=N*t-h,T=e,w=0,y=d+N*u}else{let N=(g-n-s)/n,L=N*Math.PI/2;x=h+e*Math.sin(L),T=e*Math.cos(L),w=e*Math.sin(L),y=d+u+N*d}let S=Math.max(0,Math.min(1,y/p)),D=0;g===0?D=.5/i:g===m&&(D=-.5/i);for(let N=0;N<=i;N++){let L=N/i,V=L*Math.PI*2,O=Math.sin(V),j=Math.cos(V);v.x=-T*j,v.y=x,v.z=T*O,o.push(v.x,v.y,v.z),f.set(-T*j,w,T*O),f.normalize(),c.push(f.x,f.y,f.z),l.push(L+D,S)}if(g>0){let N=(g-1)*_;for(let L=0;L<i;L++){let V=N+L,O=N+L+1,j=g*_+L,U=g*_+L+1;a.push(V,O,j),a.push(O,U,j)}}}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},kn=class r extends rt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new P,h=new me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class r extends rt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,_=[],f=n/2,v=0;function g(y){let x=m,T=new me,w=new P,S=0,D=y===!0?e:t,N=y===!0?1:-1;for(let V=1;V<=i;V++)d.push(0,f*N,0),u.push(0,N,0),p.push(.5,.5),m++;let L=m;for(let V=0;V<=i;V++){let O=V/i*c+o,j=Math.cos(O),U=Math.sin(O);w.x=D*U,w.y=f*N,w.z=D*j,d.push(w.x,w.y,w.z),u.push(0,N,0),T.x=.5*j+.5,T.y=.5*U*N+.5,p.push(T.x,T.y),m++}for(let V=0;V<i;V++){let O=x+V,j=L+V;y===!0?h.push(j,j+1,O):h.push(j+1,j,O),S+=3}l.addGroup(v,S,y===!0?1:2),v+=S}(function(){let y=new P,x=new P,T=0,w=(t-e)/n;for(let S=0;S<=s;S++){let D=[],N=S/s,L=N*(t-e)+e;for(let V=0;V<=i;V++){let O=V/i,j=O*c+o,U=Math.sin(j),$=Math.cos(j);x.x=L*U,x.y=-N*n+f,x.z=L*$,d.push(x.x,x.y,x.z),y.set(U,w,$).normalize(),u.push(y.x,y.y,y.z),p.push(O,1-N),D.push(m++)}_.push(D)}for(let S=0;S<i;S++)for(let D=0;D<s;D++){let N=_[D][S],L=_[D+1][S],V=_[D+1][S+1],O=_[D][S+1];(e>0||D!==0)&&(h.push(N,L,O),T+=3),(t>0||D!==s-1)&&(h.push(L,V,O),T+=3)}l.addGroup(v,T,0),v+=T})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class r extends It{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class r extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,_,f){let v=f+1,g=[];for(let y=0;y<=v;y++){g[y]=[];let x=p.clone().lerp(_,y/v),T=m.clone().lerp(_,y/v),w=v-y;for(let S=0;S<=w;S++)g[y][S]=S===0&&y===v?x:x.clone().lerp(T,S/w)}for(let y=0;y<v;y++)for(let x=0;x<2*(v-y)-1;x++){let T=Math.floor(x/2);x%2==0?(c(g[y][T+1]),c(g[y+1][T]),c(g[y][T])):(c(g[y][T+1]),c(g[y+1][T+1]),c(g[y+1][T]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let _=3*p;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function h(p,m,_,f){f<0&&p.x===1&&(a[m]=p.x-1),_.x===0&&_.z===0&&(a[m]=f/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function u(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new P,_=new P,f=new P;for(let v=0;v<t.length;v+=3)l(t[v+0],m),l(t[v+1],_),l(t[v+2],f),o(m,_,f,p)})(i),(function(p){let m=new P;for(let _=0;_<s.length;_+=3)m.x=s[_+0],m.y=s[_+1],m.z=s[_+2],m.normalize().multiplyScalar(p),s[_+0]=m.x,s[_+1]=m.y,s[_+2]=m.z})(n),(function(){let p=new P;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let _=d(p)/2/Math.PI+.5,f=u(p)/Math.PI+.5;a.push(_,1-f)}(function(){let m=new P,_=new P,f=new P,v=new P,g=new me,y=new me,x=new me;for(let T=0,w=0;T<s.length;T+=9,w+=6){m.set(s[T+0],s[T+1],s[T+2]),_.set(s[T+3],s[T+4],s[T+5]),f.set(s[T+6],s[T+7],s[T+8]),g.set(a[w+0],a[w+1]),y.set(a[w+2],a[w+3]),x.set(a[w+4],a[w+5]),v.copy(m).add(_).add(f).divideScalar(3);let S=d(v);h(g,w+0,m,S),h(y,w+2,_,S),h(x,w+4,f,S)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],v=a[m+4],g=Math.max(_,f,v),y=Math.min(_,f,v);g>.9&&y<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},io=class r extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},za=new P,ka=new P,zl=new P,Ga=new jn,ro=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Or*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:f,c:v}=Ga;if(_.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),v.fromBufferAttribute(o,l[2]),Ga.getNormal(zl),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let y=(g+1)%3,x=d[g],T=d[y],w=Ga[h[g]],S=Ga[h[y]],D=`${x}_${T}`,N=`${T}_${x}`;N in u&&u[N]?(zl.dot(u[N].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(S.x,S.y,S.z)),u[N]=null):D in u||(u[D]={index0:l[g],index1:l[y],normal:zl.clone()})}}for(let m in u)if(u[m]){let{index0:_,index1:f}=u[m];za.fromBufferAttribute(o,_),ka.fromBufferAttribute(o,f),p.push(za.x,za.y,za.z),p.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new ke(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new me:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],a=[],o=new P,c=new Ve;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new P)}s[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ke(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Ke(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends _n{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new me){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},so=class extends Yr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Va=new P,kl=new qc,Gl=new qc,Vl=new qc,Gn=class extends _n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(Va.subVectors(i[0],i[1]).add(i[0]),o=Va);let d=i[l%s],u=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(Va.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(c),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),kl.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,m,_,f),Gl.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,m,_,f),Vl.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,m,_,f)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),Gl.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),Vl.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return n.set(kl.calc(h),Gl.calc(h),Vl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zh(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function As(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Cs(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Ws=class extends _n{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cs(e,i.x,s.x,a.x,o.x),Cs(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends _n{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cs(e,i.x,s.x,a.x,o.x),Cs(e,i.y,s.y,a.y,o.y),Cs(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xs=class extends _n{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends _n{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends _n{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(As(e,i.x,s.x,a.x),As(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends _n{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(As(e,i.x,s.x,a.x),As(e,i.y,s.y,a.y),As(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Zh(o,c.x,l.x,h.x,d.x),Zh(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new me().fromArray(i))}return this}},lo=Object.freeze({__proto__:null,ArcCurve:so,CatmullRomCurve3:Gn,CubicBezierCurve:Ws,CubicBezierCurve3:ao,EllipseCurve:Yr,LineCurve:Xs,LineCurve3:oo,QuadraticBezierCurve:js,QuadraticBezierCurve3:qs,SplineCurve:Ys}),co=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new lo[i.type]().fromJSON(i))}return this}},Ui=class extends co{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xs(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new js(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Ws(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ys(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Yr(e,t,n,i,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yn=class extends Ui{constructor(e){super(e),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ui().fromJSON(i))}return this}};function Tp(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Jh(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,d,u,p){let m=[];for(let _=0,f=d.length;_<f;_++){let v=Jh(h,d[_]*p,_<f-1?d[_+1]*p:h.length,p,!1);v===v.next&&(v.steiner=!0),m.push(Lp(v))}m.sort(Rp);for(let _=0;_<m.length;_++)u=Pp(m[_],u);return u})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=t;u<i;u+=t){let p=r[u],m=r[u+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Zs(s,a,t,o,c,l,0),a}function Jh(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let d=o,u=c-l;d<c;d+=l)h+=(a[u]-a[d])*(a[d+1]+a[u+1]),u=d;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Kh(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Kh(a/n|0,r[a],r[a+1],s);return s&&Zr(s,s.next)&&(Ks(s),s=s.next),s}function er(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Zr(n,n.next)&&_t(n.prev,n,n.next)!==0)n=n.next;else{if(Ks(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Zs(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,d){let u=c;do u.z===0&&(u.z=$l(u.x,u.y,l,h,d)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==c);u.prevZ.nextZ=null,u.prevZ=null,(function(p){let m,_=1;do{let f,v=p;p=null;let g=null;for(m=0;v;){m++;let y=v,x=0;for(let w=0;w<_&&(x++,y=y.nextZ,y);w++);let T=_;for(;x>0||T>0&&y;)x!==0&&(T===0||!y||v.z<=y.z)?(f=v,v=v.nextZ,x--):(f=y,y=y.nextZ,T--),g?g.nextZ=f:p=f,f.prevZ=g,g=f;v=y}g.nextZ=null,_*=2}while(m>1)})(u)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Ep(r,n,i,s):wp(r))e.push(c.i,r.i,l.i),Ks(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Zs(r=Ap(er(r),e),e,t,n,i,s,2):a===2&&Cp(r,e,t,n,i,s):Zs(er(r),e,t,n,i,s,1);break}}}function wp(r){let e=r.prev,t=r,n=r.next;if(_t(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),d=Math.min(o,c,l),u=Math.max(i,s,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&ws(i,o,s,c,a,l,m.x,m.y)&&_t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ep(r,e,t,n){let i=r.prev,s=r,a=r.next;if(_t(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,d=s.y,u=a.y,p=Math.min(o,c,l),m=Math.min(h,d,u),_=Math.max(o,c,l),f=Math.max(h,d,u),v=$l(p,m,e,t,n),g=$l(_,f,e,t,n),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=v&&x&&x.z<=g;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&ws(o,h,c,d,l,u,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==i&&x!==a&&ws(o,h,c,d,l,u,x.x,x.y)&&_t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&ws(o,h,c,d,l,u,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=g;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==i&&x!==a&&ws(o,h,c,d,l,u,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ap(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Zr(n,i)&&nd(n,t,t.next,i)&&Js(n,i)&&Js(i,n)&&(e.push(n.i,t.i,i.i),Ks(t),Ks(t.next),t=r=i),t=t.next}while(t!==r);return er(t)}function Cp(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dp(a,o)){let c=id(a,o);return a=er(a,a.next),c=er(c,c.next),Zs(a,e,t,n,i,s,0),void Zs(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Rp(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Pp(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Zr(i,a))return a;do{if(Zr(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let _=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(_<=o&&_>h&&(h=_,l=a.x<a.next.x?a:a.next,_===o))return l}a=a.next}while(a!==s);if(!l)return null;let d=l,u=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=u&&o!==a.x&&td(c<p?o:h,c,u,p,c<p?h:o,c,a.x,a.y)){let _=Math.abs(c-a.y)/(o-a.x);Js(a,i)&&(_<m||_===m&&(a.x>l.x||a.x===l.x&&Ip(l,a)))&&(l=a,m=_)}a=a.next}while(a!==d);return l})(r,e);if(!t)return e;let n=id(t,r);return er(n,n.next),er(t,t.next)}function Ip(r,e){return _t(r.prev,r,e.prev)<0&&_t(e.next,r,r.next)<0}function $l(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Lp(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function td(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function ws(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&td(r,e,t,n,i,s,a,o)}function Dp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&nd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Js(r,e)&&Js(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(_t(r.prev,r,e.prev)||_t(r,e.prev,e))||Zr(r,e)&&_t(r.prev,r,r.next)>0&&_t(e.prev,e,e.next)>0)}function _t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Zr(r,e){return r.x===e.x&&r.y===e.y}function nd(r,e,t,n){let i=Wa(_t(r,e,t)),s=Wa(_t(r,e,n)),a=Wa(_t(t,n,r)),o=Wa(_t(t,n,e));return i!==s&&a!==o||!(i!==0||!Ha(r,t,e))||!(s!==0||!Ha(r,n,e))||!(a!==0||!Ha(t,r,n))||!(o!==0||!Ha(t,e,n))}function Ha(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Wa(r){return r>0?1:r<0?-1:0}function Js(r,e){return _t(r.prev,r,r.next)<0?_t(r,e,r.next)>=0&&_t(r,r.prev,e)>=0:_t(r,e,r.prev)<0||_t(r,r.next,e)<0}function id(r,e){let t=Ql(r.i,r.x,r.y),n=Ql(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Kh(r,e,t,n){let i=Ql(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ks(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ql(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ec=class{static triangulate(e,t,n=2){return Tp(e,t,n)}},qn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];$h(e),Qh(n,e);let a=e.length;t.forEach($h);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Qh(n,t[c]);let o=ec.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function $h(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Qh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Qn=class r extends rt{constructor(e=new yn([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Up,y,x,T,w,S,D=!1;v&&(y=v.getSpacedPoints(h),D=!0,u=!1,x=v.computeFrenetFrames(h,!1),T=new P,w=new P,S=new P),u||(f=0,p=0,m=0,_=0);let N=o.extractPoints(l),L=N.shape,V=N.holes;if(!qn.isClockWise(L)){L=L.reverse();for(let B=0,M=V.length;B<M;B++){let R=V[B];qn.isClockWise(R)&&(V[B]=R.reverse())}}function O(B){let M=10000000000000001e-36,R=B[0];for(let z=1;z<=B.length;z++){let F=z%B.length,ne=B[F],q=ne.x-R.x,K=ne.y-R.y,de=q*q+K*K,we=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(R.x),Math.abs(R.y));de<=M*we*we?(B.splice(F,1),z--):R=ne}}O(L),V.forEach(O);let j=V.length,U=L;for(let B=0;B<j;B++){let M=V[B];L=L.concat(M)}function $(B,M,R){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(M,R)}let Y=L.length;function pe(B,M,R){let z,F,ne,q=B.x-M.x,K=B.y-M.y,de=R.x-B.x,we=R.y-B.y,fe=q*q+K*K,_e=q*we-K*de;if(Math.abs(_e)>Number.EPSILON){let Ue=Math.sqrt(fe),Oe=Math.sqrt(de*de+we*we),Je=M.x-K/Ue,Me=M.y+q/Ue,Te=((R.x-we/Oe-Je)*we-(R.y+de/Oe-Me)*de)/(q*we-K*de);z=Je+q*Te-B.x,F=Me+K*Te-B.y;let xe=z*z+F*F;if(xe<=2)return new me(z,F);ne=Math.sqrt(xe/2)}else{let Ue=!1;q>Number.EPSILON?de>Number.EPSILON&&(Ue=!0):q<-Number.EPSILON?de<-Number.EPSILON&&(Ue=!0):Math.sign(K)===Math.sign(we)&&(Ue=!0),Ue?(z=-K,F=q,ne=Math.sqrt(fe)):(z=q,F=K,ne=Math.sqrt(fe/2))}return new me(z/ne,F/ne)}let ue=[];for(let B=0,M=U.length,R=M-1,z=B+1;B<M;B++,R++,z++)R===M&&(R=0),z===M&&(z=0),ue[B]=pe(U[B],U[R],U[z]);let Ae=[],Ie,G,J=ue.concat();for(let B=0,M=j;B<M;B++){let R=V[B];Ie=[];for(let z=0,F=R.length,ne=F-1,q=z+1;z<F;z++,ne++,q++)ne===F&&(ne=0),q===F&&(q=0),Ie[z]=pe(R[z],R[ne],R[q]);Ae.push(Ie),J=J.concat(Ie)}if(f===0)G=qn.triangulateShape(U,V);else{let B=[],M=[];for(let R=0;R<f;R++){let z=R/f,F=p*Math.cos(z*Math.PI/2),ne=m*Math.sin(z*Math.PI/2)+_;for(let q=0,K=U.length;q<K;q++){let de=$(U[q],ue[q],ne);Pe(de.x,de.y,-F),z===0&&B.push(de)}for(let q=0,K=j;q<K;q++){let de=V[q];Ie=Ae[q];let we=[];for(let fe=0,_e=de.length;fe<_e;fe++){let Ue=$(de[fe],Ie[fe],ne);Pe(Ue.x,Ue.y,-F),z===0&&we.push(Ue)}z===0&&M.push(we)}}G=qn.triangulateShape(B,M)}let Z=G.length,se=m+_;for(let B=0;B<Y;B++){let M=u?$(L[B],J[B],se):L[B];D?(w.copy(x.normals[0]).multiplyScalar(M.x),T.copy(x.binormals[0]).multiplyScalar(M.y),S.copy(y[0]).add(w).add(T),Pe(S.x,S.y,S.z)):Pe(M.x,M.y,0)}for(let B=1;B<=h;B++)for(let M=0;M<Y;M++){let R=u?$(L[M],J[M],se):L[M];D?(w.copy(x.normals[B]).multiplyScalar(R.x),T.copy(x.binormals[B]).multiplyScalar(R.y),S.copy(y[B]).add(w).add(T),Pe(S.x,S.y,S.z)):Pe(R.x,R.y,d/h*B)}for(let B=f-1;B>=0;B--){let M=B/f,R=p*Math.cos(M*Math.PI/2),z=m*Math.sin(M*Math.PI/2)+_;for(let F=0,ne=U.length;F<ne;F++){let q=$(U[F],ue[F],z);Pe(q.x,q.y,d+R)}for(let F=0,ne=V.length;F<ne;F++){let q=V[F];Ie=Ae[F];for(let K=0,de=q.length;K<de;K++){let we=$(q[K],Ie[K],z);D?Pe(we.x,we.y+y[h-1].y,y[h-1].x+R):Pe(we.x,we.y,d+R)}}}function oe(B,M){let R=B.length;for(;--R>=0;){let z=R,F=R-1;F<0&&(F=B.length-1);for(let ne=0,q=h+2*f;ne<q;ne++){let K=Y*ne,de=Y*(ne+1);E(M+z+K,M+F+K,M+F+de,M+z+de)}}}function Pe(B,M,R){c.push(B),c.push(M),c.push(R)}function Ne(B,M,R){b(B),b(M),b(R);let z=i.length/3,F=g.generateTopUV(n,i,z-3,z-2,z-1);X(F[0]),X(F[1]),X(F[2])}function E(B,M,R,z){b(B),b(M),b(z),b(M),b(R),b(z);let F=i.length/3,ne=g.generateSideWallUV(n,i,F-6,F-3,F-2,F-1);X(ne[0]),X(ne[1]),X(ne[3]),X(ne[1]),X(ne[2]),X(ne[3])}function b(B){i.push(c[3*B+0]),i.push(c[3*B+1]),i.push(c[3*B+2])}function X(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(u){let M=0,R=Y*M;for(let z=0;z<Z;z++){let F=G[z];Ne(F[2]+R,F[1]+R,F[0]+R)}M=h+2*f,R=Y*M;for(let z=0;z<Z;z++){let F=G[z];Ne(F[0]+R,F[1]+R,F[2]+R)}}else{for(let M=0;M<Z;M++){let R=G[M];Ne(R[2],R[1],R[0])}for(let M=0;M<Z;M++){let R=G[M];Ne(R[0]+Y*h,R[1]+Y*h,R[2]+Y*h)}}n.addGroup(B,i.length/3-B,0)})(),(function(){let B=i.length/3,M=0;oe(U,M),M+=U.length;for(let R=0,z=V.length;R<z;R++){let F=V[R];oe(F,M),M+=F.length}n.addGroup(B,i.length/3-B,1)})()}this.setAttribute("position",new ke(i,3)),this.setAttribute("uv",new ke(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new lo[i.type]().fromJSON(i)),new r(n,e.options)}},Up={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new me(s,a),new me(o,c),new me(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*s],f=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new me(a,1-c),new me(l,1-d),new me(u,1-m),new me(_,1-v)]:[new me(o,1-c),new me(h,1-d),new me(p,1-m),new me(f,1-v)]}},Jr=class r extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},tr=class r extends rt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ke(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new P,u=new me,p=new P,m=new P,_=new P,f=0,v=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-f,p.z=0*v,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:f=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let g=0;g<=t;g++){let y=n+g*h*i,x=Math.sin(y),T=Math.cos(y);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*x,d.y=e[w].y,d.z=e[w].x*T,a.push(d.x,d.y,d.z),u.x=g/t,u.y=w/(e.length-1),o.push(u.x,u.y);let S=c[3*w+0]*x,D=c[3*w+1],N=c[3*w+0]*T;l.push(S,D,N)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let x=y+g*e.length,T=x,w=x+e.length,S=x+e.length+1,D=x+1;s.push(T,w,D),s.push(S,D,w)}this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ni=class r extends Di{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},sn=class r extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,u=t/c,p=[],m=[],_=[],f=[];for(let v=0;v<h;v++){let g=v*u-a;for(let y=0;y<l;y++){let x=y*d-s;m.push(x,-g,0),_.push(0,0,1),f.push(y/o),f.push(1-v/c)}}for(let v=0;v<c;v++)for(let g=0;g<o;g++){let y=g+l*v,x=g+l*(v+1),T=g+1+l*(v+1),w=g+1+l*v;p.push(y,x,w),p.push(x,T,w)}this.setIndex(p),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ho=class r extends rt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new P,m=new me;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let v=s+f/n*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<i;_++){let f=_*(n+1);for(let v=0;v<n;v++){let g=v+f,y=g,x=g+n+1,T=g+n+2,w=g+1;o.push(y,x,w),o.push(x,T,w)}}this.setIndex(o),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},nr=class r extends rt{constructor(e=new yn([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;qn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let g=m[f];qn.isClockWise(g)===!0&&(m[f]=g.reverse())}let _=qn.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let g=m[f];p=p.concat(g)}for(let f=0,v=p.length;f<v;f++){let g=p[f];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,v=_.length;f<v;f++){let g=_[f],y=g[0]+d,x=g[1]+d,T=g[2]+d;n.push(y,x,T),c+=3}}this.setIndex(n),this.setAttribute("position",new ke(i,3)),this.setAttribute("normal",new ke(s,3)),this.setAttribute("uv",new ke(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},yt=class r extends rt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new P,u=new P,p=[],m=[],_=[],f=[];for(let v=0;v<=n;v++){let g=[],y=v/n,x=0;v===0&&a===0?x=.5/t:v===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let w=T/t;d.x=-e*Math.cos(i+w*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(i+w*s)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(w+x,1-y),g.push(l++)}h.push(g)}for(let v=0;v<n;v++)for(let g=0;g<t;g++){let y=h[v][g+1],x=h[v][g],T=h[v+1][g],w=h[v+1][g+1];(v!==0||a>0)&&p.push(y,x,w),(v!==n-1||c<Math.PI)&&p.push(x,T,w)}this.setIndex(p),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},uo=class r extends Di{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},an=class r extends rt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new P,d=new P,u=new P;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*s,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(_),d.y=(e+t*Math.cos(f))*Math.sin(_),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,v=(i+1)*(p-1)+m,g=(i+1)*p+m;a.push(_,f,g),a.push(f,v,g)}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},po=class r extends rt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],d=new P,u=new P,p=new P,m=new P,_=new P,f=new P,v=new P;for(let y=0;y<=n;++y){let x=y/n*s*Math.PI*2;g(x,s,a,e,p),g(x+.01,s,a,e,m),f.subVectors(m,p),v.addVectors(m,p),_.crossVectors(f,v),v.crossVectors(_,f),_.normalize(),v.normalize();for(let T=0;T<=i;++T){let w=T/i*Math.PI*2,S=-t*Math.cos(w),D=t*Math.sin(w);d.x=p.x+(S*v.x+D*_.x),d.y=p.y+(S*v.y+D*_.y),d.z=p.z+(S*v.z+D*_.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(y/n),h.push(T/i)}}for(let y=1;y<=n;y++)for(let x=1;x<=i;x++){let T=(i+1)*(y-1)+(x-1),w=(i+1)*y+(x-1),S=(i+1)*y+x,D=(i+1)*(y-1)+x;o.push(T,w,D),o.push(w,S,D)}function g(y,x,T,w,S){let D=Math.cos(y),N=Math.sin(y),L=T/x*y,V=Math.cos(L);S.x=w*(2+V)*.5*D,S.y=w*(2+V)*N*.5,S.z=w*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ir=class r extends rt{constructor(e=new qs(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new me,h=new P,d=[],u=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let v=a.normals[f],g=a.binormals[f];for(let y=0;y<=i;y++){let x=y/i*Math.PI*2,T=Math.sin(x),w=-Math.cos(x);c.x=w*v.x+T*g.x,c.y=w*v.y+T*g.y,c.z=w*v.z+T*g.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=i;v++)l.x=f/t,l.y=v/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=i;v++){let g=(i+1)*(f-1)+(v-1),y=(i+1)*f+(v-1),x=(i+1)*f+v,T=(i+1)*(f-1)+v;m.push(g,y,T),m.push(y,x,T)}})()})(),this.setIndex(m),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fo=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,s=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),v=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,v),eu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),eu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function eu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var sg=Object.freeze({__proto__:null,BoxGeometry:Kn,CapsuleGeometry:qr,CircleGeometry:kn,ConeGeometry:$n,CylinderGeometry:It,DodecahedronGeometry:io,EdgesGeometry:ro,ExtrudeGeometry:Qn,IcosahedronGeometry:Jr,LatheGeometry:tr,OctahedronGeometry:Ni,PlaneGeometry:sn,PolyhedronGeometry:Di,RingGeometry:ho,ShapeGeometry:nr,SphereGeometry:yt,TetrahedronGeometry:uo,TorusGeometry:an,TorusKnotGeometry:po,TubeGeometry:ir,WireframeGeometry:fo});var Fi=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zt=class extends Fi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rr=class extends Jn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mo=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Np(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var sr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends sr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:s=e,o=2*t-n;break;case Zl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=e,c=2*n-t;break;case Zl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,f=_*m,v=-u*f+2*u*_-u*m,g=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-p)*f+(1.5+p)*_+.5*m,x=p*f-p*_;for(let T=0;T!==o;++T)s[T]=v*a[h+T]+g*a[l+T]+y*a[c+T]+x*a[d+T];return s}},_o=class extends sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}},yo=class extends sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Np(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ja,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};mn.prototype.ValueTypeName="",mn.prototype.TimeBufferType=Float32Array,mn.prototype.ValueBufferType=Float32Array,mn.prototype.DefaultInterpolation=Ya;var Ci=class extends mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool",Ci.prototype.ValueBufferType=Array,Ci.prototype.DefaultInterpolation=Rs,Ci.prototype.InterpolantFactoryMethodLinear=void 0,Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}};xo.prototype.ValueTypeName="color";var Mo=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}};Mo.prototype.ValueTypeName="number";var So=class extends sr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Yt.slerpFlat(s,0,a,l-o,a,l,c);return s}},$s=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion",$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string",Ri.prototype.ValueBufferType=Array,Ri.prototype.DefaultInterpolation=Rs,Ri.prototype.InterpolantFactoryMethodLinear=void 0,Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends mn{constructor(e,t,n,i){super(e,t,n,i)}};bo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rd=new To,wo=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qs=class extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hl=new Ve,tu=new P,nu=new P,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var iu=new Ve,Ts=new P,Wl=new P,tc=class extends Eo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ts),Wl.copy(n.position),Wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wl),n.updateMatrixWorld(),i.makeTranslation(-Ts.x,-Ts.y,-Ts.z),iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu,n.coordinateSystem,n.reversedDepth)}},mi=class extends Kr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new tc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ea=class extends Ii{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nc=class extends Eo{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ag=new Ve,og=new Ve,lg=new Ve;var Ao=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cg=new P,hg=new Yt,ug=new P,dg=new P,pg=new P;var fg=new P,mg=new Yt,gg=new P,vg=new P;var Yc="\\[\\]\\.:\\/",Fp=new RegExp("["+Yc+"]","g"),Xl="[^"+Yc+"]",Op="[^"+Yc.replace("\\.","")+"]",Bp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Xl)+/(WCOD+)?/.source.replace("WCOD",Op)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl)+"$"),zp=["material","materials","bones","map"],ht=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(e){let t=Bp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);zp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=class{constructor(r,e,t){let n=t||ht.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray],ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _g=new Float32Array(1);var ru=new Ve,Qr=class{constructor(e,t,n=0,i=1/0){this.ray=new Pi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ru),this}intersectObject(e,t=!0,n=[]){return ic(e,this,n,t),n.sort(su),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ic(e[i],this,n,t);return n.sort(su),n}};function su(r,e){return r.distance-e.distance}function ic(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)ic(s[a],e,t,!0)}}var yg=new me;var xg=new P,Mg=new P,Sg=new P,bg=new P,Tg=new P,wg=new P,Eg=new P;var Ag=new P;var Cg=new P,Rg=new Ve,Pg=new Ve;var Ig=new P,Lg=new He,Dg=new He;var Ug=new P,Ng=new P,Fg=new P;var Og=new P,Bg=new Ii;var zg=new gn;var kg=new P;function Zc(r,e,t,n){let i=(function(s){switch(s){case ti:case cc:return{byteLength:1,components:1};case ns:case hc:case ni:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case cr:case Go:case An:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case Wo:case Xo:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case Cn:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cd(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Gp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=r.HALF_FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<l.length;d++){let u=l[h],p=l[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,l[h]=p)}l.length=h+1;for(let d=0,u=l.length;d<u;d++){let p=l[d];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var qe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xn={basic:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Jt([Re.points,Re.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Jt([Re.common,Re.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Jt([Re.sprite,Re.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Jt([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Jt([Re.lights,Re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};xn.physical={uniforms:Jt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Jo={r:0,b:0,g:0},ur=new vn,Vp=new Ve;function Hp(r,e,t,n,i,s,a){let o=new He(0),c,l,h=s===!0?0:1,d=null,u=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function _(f,v){f.getRGB(Jo,jc(r)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(f,v=1){o.set(f),h=v,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let v=!1,g=m(f);g===null?_(o,h):g&&g.isColor&&(_(g,1),v=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,v){let g=m(v);g&&(g.isCubeTexture||g.mapping===ra)?(l===void 0&&(l=new et(new Kn(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:hr(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,x,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),ur.copy(v.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(ur)),l.material.toneMapped=nt.getTransfer(g.colorSpace)!==at,d===g&&u===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new et(new sn(2,2),new Ht({name:"BackgroundMaterial",uniforms:hr(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(g.colorSpace)!==at,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Wp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(v){return r.bindVertexArray(v)}function c(v){return r.deleteVertexArray(v)}function l(v){let g=[],y=[],x=[];for(let T=0;T<t;T++)g[T]=0,y[T]=0,x[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:x,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let g=0,y=v.length;g<y;g++)v[g]=0}function d(v){u(v,0)}function u(v,g){let y=s.newAttributes,x=s.enabledAttributes,T=s.attributeDivisors;y[v]=1,x[v]===0&&(r.enableVertexAttribArray(v),x[v]=1),T[v]!==g&&(r.vertexAttribDivisor(v,g),T[v]=g)}function p(){let v=s.newAttributes,g=s.enabledAttributes;for(let y=0,x=g.length;y<x;y++)g[y]!==v[y]&&(r.disableVertexAttribArray(y),g[y]=0)}function m(v,g,y,x,T,w,S){S===!0?r.vertexAttribIPointer(v,g,y,T,w):r.vertexAttribPointer(v,g,y,x,T,w)}function _(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,g,y,x,T){let w=!1,S=(function(D,N,L){let V=L.wireframe===!0,O=n[D.id];O===void 0&&(O={},n[D.id]=O);let j=O[N.id];j===void 0&&(j={},O[N.id]=j);let U=j[V];return U===void 0&&(U=l(r.createVertexArray()),j[V]=U),U})(x,y,g);s!==S&&(s=S,o(s.object)),w=(function(D,N,L,V){let O=s.attributes,j=N.attributes,U=0,$=L.getAttributes();for(let Y in $)if($[Y].location>=0){let pe=O[Y],ue=j[Y];if(ue===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor)),pe===void 0||pe.attribute!==ue||ue&&pe.data!==ue.data)return!0;U++}return s.attributesNum!==U||s.index!==V})(v,x,y,T),w&&(function(D,N,L,V){let O={},j=N.attributes,U=0,$=L.getAttributes();for(let Y in $)if($[Y].location>=0){let pe=j[Y];pe===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor));let ue={};ue.attribute=pe,pe&&pe.data&&(ue.data=pe.data),O[Y]=ue,U++}s.attributes=O,s.attributesNum=U,s.index=V})(v,x,y,T),T!==null&&e.update(T,r.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,(function(D,N,L,V){h();let O=V.attributes,j=L.getAttributes(),U=N.defaultAttributeValues;for(let $ in j){let Y=j[$];if(Y.location>=0){let pe=O[$];if(pe===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor)),pe!==void 0){let ue=pe.normalized,Ae=pe.itemSize,Ie=e.get(pe);if(Ie===void 0)continue;let G=Ie.buffer,J=Ie.type,Z=Ie.bytesPerElement,se=J===r.INT||J===r.UNSIGNED_INT||pe.gpuType===Go;if(pe.isInterleavedBufferAttribute){let oe=pe.data,Pe=oe.stride,Ne=pe.offset;if(oe.isInstancedInterleavedBuffer){for(let E=0;E<Y.locationSize;E++)u(Y.location+E,oe.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let E=0;E<Y.locationSize;E++)d(Y.location+E);r.bindBuffer(r.ARRAY_BUFFER,G);for(let E=0;E<Y.locationSize;E++)m(Y.location+E,Ae/Y.locationSize,J,ue,Pe*Z,(Ne+Ae/Y.locationSize*E)*Z,se)}else{if(pe.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)u(Y.location+oe,pe.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let oe=0;oe<Y.locationSize;oe++)d(Y.location+oe);r.bindBuffer(r.ARRAY_BUFFER,G);for(let oe=0;oe<Y.locationSize;oe++)m(Y.location+oe,Ae/Y.locationSize,J,ue,Ae*Z,Ae/Y.locationSize*oe*Z,se)}}else if(U!==void 0){let ue=U[$];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(Y.location,ue);break;case 3:r.vertexAttrib3fv(Y.location,ue);break;case 4:r.vertexAttrib4fv(Y.location,ue);break;default:r.vertexAttrib1fv(Y.location,ue)}}}}p()})(v,g,y,x),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let v in n){let g=n[v];for(let y in g){let x=g[y];for(let T in x)c(x[T].object),delete x[T];delete g[y]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let g=n[v.id];for(let y in g){let x=g[y];for(let T in x)c(x[T].object),delete x[T];delete g[y]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let g in n){let y=n[g];if(y[v.id]===void 0)continue;let x=y[v.id];for(let T in x)c(x[T].object),delete x[T];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Xp(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*c[d];t.update(h,n,1)}}}function jp(r,e,t,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===Cn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==ti&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==An&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function qp(r){let e=this,t=null,n=0,i=!1,s=!1,a=new wn,o=new je,c={value:null,needsUpdate:!1};function l(h,d,u,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=c.value,p!==!0||_===null){let f=u+4*m,v=d.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<f)&&(_=new Float32Array(f));for(let g=0,y=u;g!==m;++g,y+=4)a.copy(h[g]).applyMatrix4(v,o),a.normal.toArray(_,y),_[y+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=s?0:n,g=4*v,y=f.clippingState||null;c.value=y,y=l(p,d,g,u);for(let x=0;x!==g;++x)y[x]=t[x];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function Yp(r){let e=new WeakMap;function t(i,s){return s===Bo?i.mapping=ts:s===zo&&(i.mapping=or),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Bo||s===zo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new eo(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var sd=[.125,.215,.35,.446,.526,.582],la=20,Jc=new ea,ad=new He,Kc=null,$c=0,Qc=0,eh=!1,pr=(1+Math.sqrt(5))/2,rs=1/pr,od=[new P(-pr,rs,0),new P(pr,rs,0),new P(-rs,0,pr),new P(rs,0,pr),new P(0,pr,-rs),new P(0,pr,rs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Zp=new P,as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Zp}=s;Kc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,$c,Qc),this._renderer.xr.enabled=eh,e.scissorTest=!1,Ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:ni,format:Cn,colorSpace:Zi,depthBuffer:!1},i=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+sd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let m=1/p;u>a-4?m=sd[u-a+4-1]:u===0&&(m=0),l.push(m);let _=1/(p-2),f=-_,v=1+_,g=[f,f,v,f,v,v,f,f,v,v,f,v],y=6,x=6,T=3,w=2,S=1,D=new Float32Array(T*x*y),N=new Float32Array(w*x*y),L=new Float32Array(S*x*y);for(let O=0;O<y;O++){let j=O%3*2/3-1,U=O>2?0:-1,$=[j,U,0,j+2/3,U,0,j+2/3,U+1,0,j,U,0,j+2/3,U+1,0,j,U+1,0];D.set($,T*x*O),N.set(g,w*x*O);let Y=[O,O,O,O,O,O];L.set(Y,S*x*O)}let V=new rt;V.setAttribute("position",new St(D,T)),V.setAttribute("uv",new St(N,w)),V.setAttribute("faceIndex",new St(L,S)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(la),h=new P(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:hh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Jc)}_sceneToCubeUV(e,t,n,i,s){let a=new Vt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,d=l.toneMapping;l.getClearColor(ad),l.toneMapping=gi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let u=new bt({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),p=new et(new Kn,u),m=!1,_=e.background;_?_.isColor&&(u.color.copy(_),e.background=null,m=!0):(u.color.copy(ad),m=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):v===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let g=this._cubeSize;Ko(i,v*g,f>2?g:0,g,g),l.setRenderTarget(i),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=d,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ts||e.mapping===or;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ko(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Jc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=od[(i-s-1)%od.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new et(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):la;_>la&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],v=0;for(let x=0;x<la;++x){let T=x/m,w=Math.exp(-T*T/2);f.push(w),x===0?v+=w:x<_&&(v+=2*w)}for(let x=0;x<f.length;x++)f[x]=f[x]/v;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-n;let y=this._sizeLods[i];Ko(t,3*y*(i>g-4?i-g+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,Jc)}};function ld(r,e,t){let n=new cn(r,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function cd(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function hd(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Jp(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Bo||s===zo,o=s===ts||s===or;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new as(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new as(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Kp(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $p(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let _=h.array;u=h.version;for(let f=0,v=_.length;f<v;f+=3){let g=_[f+0],y=_[f+1],x=_[f+2];l.push(g,y,y,x,x,g)}}else{if(d===void 0)return;{let _=d.array;u=d.version;for(let f=0,v=_.length/3-1;f<v;f+=3){let g=f+0,y=f+1,x=f+2;l.push(g,y,y,x,x,g)}}}let p=new(Xc(l)?Ns:Us)(l,1);p.version=u;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Qp(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,c[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let u=0;for(let p=0;p<l;p++)u+=c[p]*h[p];t.update(u,n,1)}}}function ef(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function tf(r,e,t){let n=new WeakMap,i=new tt;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==h){let D=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],g=0;u===!0&&(g=1),p===!0&&(g=2),m===!0&&(g=3);let y=a.attributes.position.count*g,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*x*4*h),w=new Ds(T,y,x,h);w.type=An,w.needsUpdate=!0;let S=4*g;for(let N=0;N<h;N++){let L=_[N],V=f[N],O=v[N],j=y*x*4*N;for(let U=0;U<L.count;U++){let $=U*S;u===!0&&(i.fromBufferAttribute(L,U),T[j+$+0]=i.x,T[j+$+1]=i.y,T[j+$+2]=i.z,T[j+$+3]=0),p===!0&&(i.fromBufferAttribute(V,U),T[j+$+4]=i.x,T[j+$+5]=i.y,T[j+$+6]=i.z,T[j+$+7]=0),m===!0&&(i.fromBufferAttribute(O,U),T[j+$+8]=i.x,T[j+$+9]=i.y,T[j+$+10]=i.z,T[j+$+11]=O.itemSize===4?i.w:1)}}d={count:h,texture:w,size:new me(y,x)},n.set(a,d),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function nf(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Rd=new nn,ud=new Vs(1,1),Pd=new Ds,Id=new $a,Ld=new Fs,dd=[],pd=[],fd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function os(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=dd[i];if(s===void 0&&(s=new Float32Array(i),dd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Dt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function el(r,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function rf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function sf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),Dt(t,e)}}function af(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),Dt(t,e)}}function of(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),Dt(t,e)}}function lf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;gd.set(n),r.uniformMatrix2fv(this.addr,!1,gd),Dt(t,n)}}function cf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;md.set(n),r.uniformMatrix3fv(this.addr,!1,md),Dt(t,n)}}function hf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;fd.set(n),r.uniformMatrix4fv(this.addr,!1,fd),Dt(t,n)}}function uf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function df(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),Dt(t,e)}}function pf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),Dt(t,e)}}function ff(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),Dt(t,e)}}function mf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function gf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),Dt(t,e)}}function vf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),Dt(t,e)}}function _f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),Dt(t,e)}}function yf(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(ud.compareFunction=Hc,s=ud):s=Rd,t.setTexture2D(e||s,i)}function xf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Id,i)}function Mf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ld,i)}function Sf(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pd,i)}function bf(r,e){r.uniform1fv(this.addr,e)}function Tf(r,e){let t=os(e,this.size,2);r.uniform2fv(this.addr,t)}function wf(r,e){let t=os(e,this.size,3);r.uniform3fv(this.addr,t)}function Ef(r,e){let t=os(e,this.size,4);r.uniform4fv(this.addr,t)}function Af(r,e){let t=os(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Cf(r,e){let t=os(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Rf(r,e){let t=os(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Pf(r,e){r.uniform1iv(this.addr,e)}function If(r,e){r.uniform2iv(this.addr,e)}function Lf(r,e){r.uniform3iv(this.addr,e)}function Df(r,e){r.uniform4iv(this.addr,e)}function Uf(r,e){r.uniform1uiv(this.addr,e)}function Nf(r,e){r.uniform2uiv(this.addr,e)}function Ff(r,e){r.uniform3uiv(this.addr,e)}function Of(r,e){r.uniform4uiv(this.addr,e)}function Bf(r,e,t){let n=this.cache,i=e.length,s=el(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Rd,s[a])}function zf(r,e,t){let n=this.cache,i=e.length,s=el(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Id,s[a])}function kf(r,e,t){let n=this.cache,i=e.length,s=el(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ld,s[a])}function Gf(r,e,t){let n=this.cache,i=e.length,s=el(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Pd,s[a])}var nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return rf;case 35664:return sf;case 35665:return af;case 35666:return of;case 35674:return lf;case 35675:return cf;case 35676:return hf;case 5124:case 35670:return uf;case 35667:case 35671:return df;case 35668:case 35672:return pf;case 35669:case 35673:return ff;case 5125:return mf;case 36294:return gf;case 36295:return vf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return Sf}})(t.type)}},ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return bf;case 35664:return Tf;case 35665:return wf;case 35666:return Ef;case 35674:return Af;case 35675:return Cf;case 35676:return Rf;case 5124:case 35670:return Pf;case 35667:case 35671:return If;case 35668:case 35672:return Lf;case 35669:case 35673:return Df;case 5125:return Uf;case 36294:return Nf;case 36295:return Ff;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Bf;case 35679:case 36299:case 36307:return zf;case 35680:case 36300:case 36308:case 36293:return kf;case 36289:case 36303:case 36311:case 36292:return Gf}})(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function vd(r,e){r.seq.push(e),r.map[e.id]=e}function Vf(r,e,t){let n=r.name,i=n.length;for(th.lastIndex=0;;){let s=th.exec(n),a=th.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){vd(t,l===void 0?new nh(o,r,e):new ih(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new rh(o),vd(t,h)),t=h}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Vf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function _d(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Hf=0,yd=new je;function xd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function Wf(r,e){let t=(function(n){nt._getMatrix(yd,nt.workingColorSpace,n);let i=`mat3( ${yd.elements.map(s=>s.toFixed(4))} )`;switch(nt.getTransfer(n)){case Ps:return[i,"LinearTransferOETF"];case at:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xf(r,e){let t;switch(e){case Ru:t="Linear";break;case Pu:t="Reinhard";break;case Iu:t="Cineon";break;case Lu:t="ACESFilmic";break;case Uu:t="AgX";break;case ia:t="Neutral";break;case Du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new P;function jf(){return nt.getLuminanceCoefficients($o),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$o.x.toFixed(4)}, ${$o.y.toFixed(4)}, ${$o.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ca(r){return r!==""}function Md(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(r){return r.replace(qf,Zf)}var Yf=new Map;function Zf(r,e){let t=qe[e];if(t===void 0){let n=Yf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return sh(t)}var Jf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(r){return r.replace(Jf,Kf)}function Kf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Td(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function $f(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(V){let O="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===sc?O="SHADOWMAP_TYPE_PCF":V.shadowMapType===lu?O="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===En&&(O="SHADOWMAP_TYPE_VSM"),O})(t),l=(function(V){let O="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case ts:case or:O="ENVMAP_TYPE_CUBE";break;case ra:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(V){let O="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===or&&(O="ENVMAP_MODE_REFRACTION"),O})(t),d=(function(V){let O="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case Eu:O="ENVMAP_BLENDING_MULTIPLY";break;case Au:O="ENVMAP_BLENDING_MIX";break;case Cu:O="ENVMAP_BLENDING_ADD"}return O})(t),u=(function(V){let O=V.envMapCubeUVHeight;if(O===null)return null;let j=Math.log2(O)-2,U=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:U,maxMip:j}})(t),p=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)})(t),m=(function(V){let O=[];for(let j in V){let U=V[j];U!==!1&&O.push("#define "+j+" "+U)}return O.join(`
`)})(s),_=i.createProgram(),f,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),v.length>0&&(v+=`
`)):(f=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),v=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?qe.tonemapping_pars_fragment:"",t.toneMapping!==gi?Xf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Wf("linearToOutputTexel",t.outputColorSpace),jf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=sh(a),a=Md(a,t),a=Sd(a,t),o=sh(o),o=Md(o,t),o=Sd(o,t),a=bd(a),o=bd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=g+f+a,x=g+v+o,T=_d(i,i.VERTEX_SHADER,y),w=_d(i,i.FRAGMENT_SHADER,x);function S(V){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(_)||"",j=i.getShaderInfoLog(T)||"",U=i.getShaderInfoLog(w)||"",$=O.trim(),Y=j.trim(),pe=U.trim(),ue=!0,Ae=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,T,w);else{let Ie=xd(i,T,"vertex"),G=xd(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+$+`
`+Ie+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):Y!==""&&pe!==""||(Ae=!1);Ae&&(V.diagnostics={runnable:ue,programLog:$,vertexShader:{log:Y,prefix:f},fragmentShader:{log:pe,prefix:v}})}i.deleteShader(T),i.deleteShader(w),D=new ss(i,_),N=(function(O,j){let U={},$=O.getProgramParameter(j,O.ACTIVE_ATTRIBUTES);for(let Y=0;Y<$;Y++){let pe=O.getActiveAttrib(j,Y),ue=pe.name,Ae=1;pe.type===O.FLOAT_MAT2&&(Ae=2),pe.type===O.FLOAT_MAT3&&(Ae=3),pe.type===O.FLOAT_MAT4&&(Ae=4),U[ue]={type:pe.type,location:O.getAttribLocation(j,ue),locationSize:Ae}}return U})(i,_)}let D,N;i.attachShader(_,T),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return D===void 0&&S(this),D},this.getAttributes=function(){return N===void 0&&S(this),N};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(_,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hf++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var Qf=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=Qf++,this.code=e,this.usedTimes=0}};function em(r,e,t,n,i,s,a){let o=new Wr,c=new ah,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,g,y,x){let T=y.fog,w=x.geometry,S=f.isMeshStandardMaterial?y.environment:null,D=(f.isMeshStandardMaterial?t:e).get(f.envMap||S),N=D&&D.mapping===ra?D.image.height:null,L=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let V=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,O=V!==void 0?V.length:0,j,U,$,Y,pe=0;if(w.morphAttributes.position!==void 0&&(pe=1),w.morphAttributes.normal!==void 0&&(pe=2),w.morphAttributes.color!==void 0&&(pe=3),L){let Ut=xn[L];j=Ut.vertexShader,U=Ut.fragmentShader}else j=f.vertexShader,U=f.fragmentShader,c.update(f),$=c.getVertexShaderID(f),Y=c.getFragmentShaderID(f);let ue=r.getRenderTarget(),Ae=r.state.buffers.depth.getReversed(),Ie=x.isInstancedMesh===!0,G=x.isBatchedMesh===!0,J=!!f.map,Z=!!f.matcap,se=!!D,oe=!!f.aoMap,Pe=!!f.lightMap,Ne=!!f.bumpMap,E=!!f.normalMap,b=!!f.displacementMap,X=!!f.emissiveMap,B=!!f.metalnessMap,M=!!f.roughnessMap,R=f.anisotropy>0,z=f.clearcoat>0,F=f.dispersion>0,ne=f.iridescence>0,q=f.sheen>0,K=f.transmission>0,de=R&&!!f.anisotropyMap,we=z&&!!f.clearcoatMap,fe=z&&!!f.clearcoatNormalMap,_e=z&&!!f.clearcoatRoughnessMap,Ue=ne&&!!f.iridescenceMap,Oe=ne&&!!f.iridescenceThicknessMap,Je=q&&!!f.sheenColorMap,Me=q&&!!f.sheenRoughnessMap,Te=!!f.specularMap,xe=!!f.specularColorMap,De=!!f.specularIntensityMap,We=K&&!!f.transmissionMap,ft=K&&!!f.thicknessMap,Le=!!f.gradientMap,$e=!!f.alphaMap,Ye=f.alphaTest>0,ot=!!f.alphaHash,Pn=!!f.extensions,H=gi;f.toneMapped&&(ue!==null&&ue.isXRRenderTarget!==!0||(H=r.toneMapping));let Et={shaderID:L,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:U,defines:f.defines,customVertexShaderID:$,customFragmentShaderID:Y,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:G,batchingColor:G&&x._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&x.instanceColor!==null,instancingMorph:Ie&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ue===null?r.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Zi,alphaToCoverage:!!f.alphaToCoverage,map:J,matcap:Z,envMap:se,envMapMode:se&&D.mapping,envMapCubeUVHeight:N,aoMap:oe,lightMap:Pe,bumpMap:Ne,normalMap:E,displacementMap:u&&b,emissiveMap:X,normalMapObjectSpace:E&&f.normalMapType===Vu,normalMapTangentSpace:E&&f.normalMapType===Gu,metalnessMap:B,roughnessMap:M,anisotropy:R,anisotropyMap:de,clearcoat:z,clearcoatMap:we,clearcoatNormalMap:fe,clearcoatRoughnessMap:_e,dispersion:F,iridescence:ne,iridescenceMap:Ue,iridescenceThicknessMap:Oe,sheen:q,sheenColorMap:Je,sheenRoughnessMap:Me,specularMap:Te,specularColorMap:xe,specularIntensityMap:De,transmission:K,transmissionMap:We,thicknessMap:ft,gradientMap:Le,opaque:f.transparent===!1&&f.blending===ar&&f.alphaToCoverage===!1,alphaMap:$e,alphaTest:Ye,alphaHash:ot,combine:f.combine,mapUv:J&&_(f.map.channel),aoMapUv:oe&&_(f.aoMap.channel),lightMapUv:Pe&&_(f.lightMap.channel),bumpMapUv:Ne&&_(f.bumpMap.channel),normalMapUv:E&&_(f.normalMap.channel),displacementMapUv:b&&_(f.displacementMap.channel),emissiveMapUv:X&&_(f.emissiveMap.channel),metalnessMapUv:B&&_(f.metalnessMap.channel),roughnessMapUv:M&&_(f.roughnessMap.channel),anisotropyMapUv:de&&_(f.anisotropyMap.channel),clearcoatMapUv:we&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(f.sheenRoughnessMap.channel),specularMapUv:Te&&_(f.specularMap.channel),specularColorMapUv:xe&&_(f.specularColorMap.channel),specularIntensityMapUv:De&&_(f.specularIntensityMap.channel),transmissionMapUv:We&&_(f.transmissionMap.channel),thicknessMapUv:ft&&_(f.thicknessMap.channel),alphaMapUv:$e&&_(f.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(E||R),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!w.attributes.uv&&(J||$e),fog:!!T,useFog:f.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:x.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:H,decodeVideoTexture:J&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===at,decodeVideoTextureEmissive:X&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===at,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Tt,flipSided:f.side===Wt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Pn&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pn&&f.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)v.push(g),v.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)})(v,f),(function(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)})(v,f),v.push(r.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],g;if(v){let y=xn[v];g=Qu.clone(y.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,v){let g;for(let y=0,x=h.length;y<x;y++){let T=h[y];if(T.cacheKey===v){g=T,++g.usedTimes;break}}return g===void 0&&(g=new $f(r,v,f,s),h.push(g)),g},releaseProgram:function(f){if(--f.usedTimes===0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function tm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function nm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function wd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ed(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?n.push(u):c.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,c,l,h,d){let u=s(a,o,c,l,h,d);c.transmission>0?n.unshift(u):c.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||nm),n.length>1&&n.sort(o||wd),i.length>1&&i.sort(o||wd)}}}function im(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Ed,r.set(e,[i])):t>=n.length?(i=new Ed,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function rm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new He};break;case"SpotLight":t={position:new P,direction:new P,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new P,halfWidth:new P,halfHeight:new P}}return r[e.id]=t,t}}}var sm=0;function am(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function om(r){let e=new rm,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new P);let i=new P,s=new Ve,a=new Ve;return{setup:function(o){let c=0,l=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,u=0,p=0,m=0,_=0,f=0,v=0,g=0,y=0,x=0,T=0;o.sort(am);for(let S=0,D=o.length;S<D;S++){let N=o[S],L=N.color,V=N.intensity,O=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=L.r*V,l+=L.g*V,h+=L.b*V;else if(N.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(N.sh.coefficients[U],V);T++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Y=t.get(N);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=N.shadow.matrix,f++}n.directional[d]=U,d++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(L).multiplyScalar(V),U.distance=O,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[p]=U;let $=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,$.updateMatrices(N),N.castShadow&&x++),n.spotLightMatrix[p]=$.matrix,N.castShadow){let Y=t.get(N);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.spotShadow[p]=Y,n.spotShadowMap[p]=j,g++}p++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(L).multiplyScalar(V),U.halfWidth.set(.5*N.width,0,0),U.halfHeight.set(0,.5*N.height,0),n.rectArea[m]=U,m++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let $=N.shadow,Y=t.get(N);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,n.pointShadow[u]=Y,n.pointShadowMap[u]=j,n.pointShadowMatrix[u]=N.shadow.matrix,v++}n.point[u]=U,u++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(V),U.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[_]=U,_++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let w=n.hash;w.directionalLength===d&&w.pointLength===u&&w.spotLength===p&&w.rectAreaLength===m&&w.hemiLength===_&&w.numDirectionalShadows===f&&w.numPointShadows===v&&w.numSpotShadows===g&&w.numSpotMaps===y&&w.numLightProbes===T||(n.directional.length=d,n.spot.length=p,n.rectArea.length=m,n.point.length=u,n.hemi.length=_,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+y-x,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=T,w.directionalLength=d,w.pointLength=u,w.spotLength=p,w.rectAreaLength=m,w.hemiLength=_,w.numDirectionalShadows=f,w.numPointShadows=v,w.numSpotShadows=g,w.numSpotMaps=y,w.numLightProbes=T,n.version=sm++)},setupView:function(o,c){let l=0,h=0,d=0,u=0,p=0,m=c.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let v=o[_];if(v.isDirectionalLight){let g=n.directional[l];g.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),l++}else if(v.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let g=n.rectArea[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let g=n.hemi[p];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(m),p++}}},state:n}}function Ad(r){let e=new om(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function lm(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Ad(r),e.set(t,[s])):n>=i.length?(s=new Ad(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function cm(r,e,t){let n=new Li,i=new me,s=new me,a=new tt,o=new mo({depthPacking:ku}),c=new go,l={},h=t.maxTextureSize,d={[Oi]:Wt,[Wt]:Oi,[Tt]:Tt},u=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let v=this.type;function g(w,S){let D=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new cn(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,D,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,D,p,_,null)}function y(w,S,D,N){let L=null,V=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(V!==void 0)L=V;else if(L=D.isPointLight===!0?c:o,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=L.uuid,j=S.uuid,U=l[O];U===void 0&&(U={},l[O]=U);let $=U[j];$===void 0&&($=L.clone(),U[j]=$,S.addEventListener("dispose",T)),L=$}return L.visible=S.visible,L.wireframe=S.wireframe,L.side=N===En?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:d[S.side],L.alphaMap=S.alphaMap,L.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,L.map=S.map,L.clipShadows=S.clipShadows,L.clippingPlanes=S.clippingPlanes,L.clipIntersection=S.clipIntersection,L.displacementMap=S.displacementMap,L.displacementScale=S.displacementScale,L.displacementBias=S.displacementBias,L.wireframeLinewidth=S.wireframeLinewidth,L.linewidth=S.linewidth,D.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(r.properties.get(L).light=D),L}function x(w,S,D,N,L){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===En)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let O=e.update(w),j=w.material;if(Array.isArray(j)){let U=O.groups;for(let $=0,Y=U.length;$<Y;$++){let pe=U[$],ue=j[pe.materialIndex];if(ue&&ue.visible){let Ae=y(w,ue,N,L);w.onBeforeShadow(r,w,S,D,O,Ae,pe),r.renderBufferDirect(D,null,O,Ae,w,pe),w.onAfterShadow(r,w,S,D,O,Ae,pe)}}}else if(j.visible){let U=y(w,j,N,L);w.onBeforeShadow(r,w,S,D,O,U,null),r.renderBufferDirect(D,null,O,U,w,null),w.onAfterShadow(r,w,S,D,O,U,null)}}let V=w.children;for(let O=0,j=V.length;O<j;O++)x(V[O],S,D,N,L)}function T(w){w.target.removeEventListener("dispose",T);for(let S in l){let D=l[S],N=w.target.uuid;N in D&&(D[N].dispose(),delete D[N])}}this.render=function(w,S,D){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let N=r.getRenderTarget(),L=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),O=r.state;O.setBlending(ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let j=v!==En&&this.type===En,U=v===En&&this.type!==En;for(let $=0,Y=w.length;$<Y;$++){let pe=w[$],ue=pe.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;i.copy(ue.mapSize);let Ae=ue.getFrameExtents();if(i.multiply(Ae),s.copy(ue.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Ae.x),i.x=s.x*Ae.x,ue.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Ae.y),i.y=s.y*Ae.y,ue.mapSize.y=s.y)),ue.map===null||j===!0||U===!0){let G=this.type!==En?{minFilter:Yn,magFilter:Yn}:{};ue.map!==null&&ue.map.dispose(),ue.map=new cn(i.x,i.y,G),ue.map.texture.name=pe.name+".shadowMap",ue.camera.updateProjectionMatrix()}r.setRenderTarget(ue.map),r.clear();let Ie=ue.getViewportCount();for(let G=0;G<Ie;G++){let J=ue.getViewport(G);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),O.viewport(a),ue.updateMatrices(pe,G),n=ue.getFrustum(),x(S,D,ue.camera,pe,this.type)}ue.isPointLightShadow!==!0&&this.type===En&&g(ue,D),ue.needsUpdate=!1}v=this.type,f.needsUpdate=!1,r.setRenderTarget(N,L,V)}}var hm={[Io]:Lo,[Do]:Fo,[Uo]:Oo,[na]:No,[Lo]:Io,[Fo]:Do,[Oo]:Uo,[No]:na};function um(r,e){let t=new function(){let M=!1,R=new tt,z=null,F=new tt(0,0,0,0);return{setMask:function(ne){z===ne||M||(r.colorMask(ne,ne,ne,ne),z=ne)},setLocked:function(ne){M=ne},setClear:function(ne,q,K,de,we){we===!0&&(ne*=de,q*=de,K*=de),R.set(ne,q,K,de),F.equals(R)===!1&&(r.clearColor(ne,q,K,de),F.copy(R))},reset:function(){M=!1,z=null,F.set(-1,0,0,0)}}},n=new function(){let M=!1,R=!1,z=null,F=null,ne=null;return{setReversed:function(q){if(R!==q){let K=e.get("EXT_clip_control");q?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),R=q;let de=ne;ne=null,this.setClear(de)}},getReversed:function(){return R},setTest:function(q){q?se(r.DEPTH_TEST):oe(r.DEPTH_TEST)},setMask:function(q){z===q||M||(r.depthMask(q),z=q)},setFunc:function(q){if(R&&(q=hm[q]),F!==q){switch(q){case Io:r.depthFunc(r.NEVER);break;case Lo:r.depthFunc(r.ALWAYS);break;case Do:r.depthFunc(r.LESS);break;case na:r.depthFunc(r.LEQUAL);break;case Uo:r.depthFunc(r.EQUAL);break;case No:r.depthFunc(r.GEQUAL);break;case Fo:r.depthFunc(r.GREATER);break;case Oo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}F=q}},setLocked:function(q){M=q},setClear:function(q){ne!==q&&(R&&(q=1-q),r.clearDepth(q),ne=q)},reset:function(){M=!1,z=null,F=null,ne=null,R=!1}}},i=new function(){let M=!1,R=null,z=null,F=null,ne=null,q=null,K=null,de=null,we=null;return{setTest:function(fe){M||(fe?se(r.STENCIL_TEST):oe(r.STENCIL_TEST))},setMask:function(fe){R===fe||M||(r.stencilMask(fe),R=fe)},setFunc:function(fe,_e,Ue){z===fe&&F===_e&&ne===Ue||(r.stencilFunc(fe,_e,Ue),z=fe,F=_e,ne=Ue)},setOp:function(fe,_e,Ue){q===fe&&K===_e&&de===Ue||(r.stencilOp(fe,_e,Ue),q=fe,K=_e,de=Ue)},setLocked:function(fe){M=fe},setClear:function(fe){we!==fe&&(r.clearStencil(fe),we=fe)},reset:function(){M=!1,R=null,z=null,F=null,ne=null,q=null,K=null,de=null,we=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,m=null,_=null,f=null,v=null,g=null,y=null,x=new He(0,0,0),T=0,w=!1,S=null,D=null,N=null,L=null,V=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,U=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec($)[1]),j=U>=1):$.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),j=U>=2);let Y=null,pe={},ue=r.getParameter(r.SCISSOR_BOX),Ae=r.getParameter(r.VIEWPORT),Ie=new tt().fromArray(ue),G=new tt().fromArray(Ae);function J(M,R,z,F){let ne=new Uint8Array(4),q=r.createTexture();r.bindTexture(M,q),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let K=0;K<z;K++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(R,0,r.RGBA,1,1,F,0,r.RGBA,r.UNSIGNED_BYTE,ne):r.texImage2D(R+K,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ne);return q}let Z={};function se(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function oe(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}Z[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),se(r.DEPTH_TEST),n.setFunc(na),b(!1),X(rc),se(r.CULL_FACE),E(ei);let Pe={[es]:r.FUNC_ADD,[cu]:r.FUNC_SUBTRACT,[hu]:r.FUNC_REVERSE_SUBTRACT};Pe[uu]=r.MIN,Pe[du]=r.MAX;let Ne={[pu]:r.ZERO,[Ro]:r.ONE,[fu]:r.SRC_COLOR,[gu]:r.SRC_ALPHA,[Mu]:r.SRC_ALPHA_SATURATE,[yu]:r.DST_COLOR,[vu]:r.DST_ALPHA,[mu]:r.ONE_MINUS_SRC_COLOR,[Po]:r.ONE_MINUS_SRC_ALPHA,[xu]:r.ONE_MINUS_DST_COLOR,[_u]:r.ONE_MINUS_DST_ALPHA,[Su]:r.CONSTANT_COLOR,[bu]:r.ONE_MINUS_CONSTANT_COLOR,[Tu]:r.CONSTANT_ALPHA,[wu]:r.ONE_MINUS_CONSTANT_ALPHA};function E(M,R,z,F,ne,q,K,de,we,fe){if(M!==ei){if(u===!1&&(se(r.BLEND),u=!0),M===Co)ne=ne||R,q=q||z,K=K||F,R===m&&ne===v||(r.blendEquationSeparate(Pe[R],Pe[ne]),m=R,v=ne),z===_&&F===f&&q===g&&K===y||(r.blendFuncSeparate(Ne[z],Ne[F],Ne[q],Ne[K]),_=z,f=F,g=q,y=K),de.equals(x)!==!1&&we===T||(r.blendColor(de.r,de.g,de.b,we),x.copy(de),T=we),p=M,w=!1;else if(M!==p||fe!==w){if(m===es&&v===es||(r.blendEquation(r.FUNC_ADD),m=es,v=es),fe)switch(M){case ar:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ta:r.blendFunc(r.ONE,r.ONE);break;case ac:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case oc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case ar:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ta:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}_=null,f=null,g=null,y=null,x.set(0,0,0),T=0,p=M,w=fe}}else u===!0&&(oe(r.BLEND),u=!1)}function b(M){S!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),S=M)}function X(M){M!==au?(se(r.CULL_FACE),M!==D&&(M===rc?r.cullFace(r.BACK):M===ou?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):oe(r.CULL_FACE),D=M}function B(M,R,z){M?(se(r.POLYGON_OFFSET_FILL),L===R&&V===z||(r.polygonOffset(R,z),L=R,V=z)):oe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:se,disable:oe,bindFramebuffer:function(M,R){return c[M]!==R&&(r.bindFramebuffer(M,R),c[M]=R,M===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=R),M===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(M,R){let z=h,F=!1;if(M){z=l.get(R),z===void 0&&(z=[],l.set(R,z));let ne=M.textures;if(z.length!==ne.length||z[0]!==r.COLOR_ATTACHMENT0){for(let q=0,K=ne.length;q<K;q++)z[q]=r.COLOR_ATTACHMENT0+q;z.length=ne.length,F=!0}}else z[0]!==r.BACK&&(z[0]=r.BACK,F=!0);F&&r.drawBuffers(z)},useProgram:function(M){return d!==M&&(r.useProgram(M),d=M,!0)},setBlending:E,setMaterial:function(M,R){M.side===Tt?oe(r.CULL_FACE):se(r.CULL_FACE);let z=M.side===Wt;R&&(z=!z),b(z),M.blending===ar&&M.transparent===!1?E(ei):E(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let F=M.stencilWrite;i.setTest(F),F&&(i.setMask(M.stencilWriteMask),i.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),i.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),B(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):oe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:b,setCullFace:X,setLineWidth:function(M){M!==N&&(j&&r.lineWidth(M),N=M)},setPolygonOffset:B,setScissorTest:function(M){M?se(r.SCISSOR_TEST):oe(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+O-1),Y!==M&&(r.activeTexture(M),Y=M)},bindTexture:function(M,R,z){z===void 0&&(z=Y===null?r.TEXTURE0+O-1:Y);let F=pe[z];F===void 0&&(F={type:void 0,texture:void 0},pe[z]=F),F.type===M&&F.texture===R||(Y!==z&&(r.activeTexture(z),Y=z),r.bindTexture(M,R||Z[M]),F.type=M,F.texture=R)},unbindTexture:function(){let M=pe[Y];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,R){let z=a.get(R);z===void 0&&(z=new WeakMap,a.set(R,z));let F=z.get(M);F===void 0&&(F=r.getUniformBlockIndex(R,M.name),z.set(M,F))},uniformBlockBinding:function(M,R){let z=a.get(R).get(M);s.get(R)!==z&&(r.uniformBlockBinding(R,z,M.__bindingPointIndex),s.set(R,z))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){Ie.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),Ie.copy(M))},viewport:function(M){G.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),G.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,pe={},c={},l=new WeakMap,h=[],d=null,u=!1,p=null,m=null,_=null,f=null,v=null,g=null,y=null,x=new He(0,0,0),T=0,w=!1,S=null,D=null,N=null,L=null,V=null,Ie.set(0,0,r.canvas.width,r.canvas.height),G.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function dm(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return p?new OffscreenCanvas(E,b):Ls("canvas")}function _(E,b,X){let B=1,M=Ne(E);if((M.width>X||M.height>X)&&(B=X/Math.max(M.width,M.height)),B<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let R=Math.floor(B*M.width),z=Math.floor(B*M.height);d===void 0&&(d=m(R,z));let F=b?m(R,z):d;return F.width=R,F.height=z,F.getContext("2d").drawImage(E,0,0,R,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+R+"x"+z+")."),F}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),E}return E}function f(E){return E.generateMipmaps}function v(E){r.generateMipmap(E)}function g(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(E,b,X,B,M=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let R=b;if(b===r.RED&&(X===r.FLOAT&&(R=r.R32F),X===r.HALF_FLOAT&&(R=r.R16F),X===r.UNSIGNED_BYTE&&(R=r.R8)),b===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(R=r.R8UI),X===r.UNSIGNED_SHORT&&(R=r.R16UI),X===r.UNSIGNED_INT&&(R=r.R32UI),X===r.BYTE&&(R=r.R8I),X===r.SHORT&&(R=r.R16I),X===r.INT&&(R=r.R32I)),b===r.RG&&(X===r.FLOAT&&(R=r.RG32F),X===r.HALF_FLOAT&&(R=r.RG16F),X===r.UNSIGNED_BYTE&&(R=r.RG8)),b===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(R=r.RG8UI),X===r.UNSIGNED_SHORT&&(R=r.RG16UI),X===r.UNSIGNED_INT&&(R=r.RG32UI),X===r.BYTE&&(R=r.RG8I),X===r.SHORT&&(R=r.RG16I),X===r.INT&&(R=r.RG32I)),b===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(R=r.RGB8UI),X===r.UNSIGNED_SHORT&&(R=r.RGB16UI),X===r.UNSIGNED_INT&&(R=r.RGB32UI),X===r.BYTE&&(R=r.RGB8I),X===r.SHORT&&(R=r.RGB16I),X===r.INT&&(R=r.RGB32I)),b===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(R=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(R=r.RGBA16UI),X===r.UNSIGNED_INT&&(R=r.RGBA32UI),X===r.BYTE&&(R=r.RGBA8I),X===r.SHORT&&(R=r.RGBA16I),X===r.INT&&(R=r.RGBA32I)),b===r.RGB&&(X===r.UNSIGNED_INT_5_9_9_9_REV&&(R=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(R=r.R11F_G11F_B10F)),b===r.RGBA){let z=M?Ps:nt.getTransfer(B);X===r.FLOAT&&(R=r.RGBA32F),X===r.HALF_FLOAT&&(R=r.RGBA16F),X===r.UNSIGNED_BYTE&&(R=z===at?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(R=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(R=r.RGB5_A1)}return R!==r.R16F&&R!==r.R32F&&R!==r.RG16F&&R!==r.RG32F&&R!==r.RGBA16F&&R!==r.RGBA32F||e.get("EXT_color_buffer_float"),R}function x(E,b){let X;return E?b===null||b===cr||b===is?X=r.DEPTH24_STENCIL8:b===An?X=r.DEPTH32F_STENCIL8:b===ns&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cr||b===is?X=r.DEPTH_COMPONENT24:b===An?X=r.DEPTH_COMPONENT32F:b===ns&&(X=r.DEPTH_COMPONENT16),X}function T(E,b){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Yn&&E.minFilter!==Zn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function w(E){let b=E.target;b.removeEventListener("dispose",w),(function(X){let B=n.get(X);if(B.__webglInit===void 0)return;let M=X.source,R=u.get(M);if(R){let z=R[B.__cacheKey];z.usedTimes--,z.usedTimes===0&&D(X),Object.keys(R).length===0&&u.delete(M)}n.remove(X)})(b),b.isVideoTexture&&h.delete(b)}function S(E){let b=E.target;b.removeEventListener("dispose",S),(function(X){let B=n.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),n.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(B.__webglFramebuffer[R]))for(let z=0;z<B.__webglFramebuffer[R].length;z++)r.deleteFramebuffer(B.__webglFramebuffer[R][z]);else r.deleteFramebuffer(B.__webglFramebuffer[R]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[R])}else{if(Array.isArray(B.__webglFramebuffer))for(let R=0;R<B.__webglFramebuffer.length;R++)r.deleteFramebuffer(B.__webglFramebuffer[R]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let R=0;R<B.__webglColorRenderbuffer.length;R++)B.__webglColorRenderbuffer[R]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[R]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let M=X.textures;for(let R=0,z=M.length;R<z;R++){let F=n.get(M[R]);F.__webglTexture&&(r.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(M[R])}n.remove(X)})(b)}function D(E){let b=n.get(E);r.deleteTexture(b.__webglTexture);let X=E.source;delete u.get(X)[b.__cacheKey],a.memory.textures--}let N=0;function L(E,b){let X=n.get(E);if(E.isVideoTexture&&(function(B){let M=a.render.frame;h.get(B)!==M&&(h.set(B,M),B.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&X.__version!==E.version){let B=E.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void pe(X,E,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(X.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+b)}let V={[zr]:r.REPEAT,[kr]:r.CLAMP_TO_EDGE,[qa]:r.MIRRORED_REPEAT},O={[Yn]:r.NEAREST,[Fu]:r.NEAREST_MIPMAP_NEAREST,[sa]:r.NEAREST_MIPMAP_LINEAR,[Zn]:r.LINEAR,[ko]:r.LINEAR_MIPMAP_NEAREST,[lr]:r.LINEAR_MIPMAP_LINEAR},j={[Hu]:r.NEVER,[Zu]:r.ALWAYS,[Wu]:r.LESS,[Hc]:r.LEQUAL,[Xu]:r.EQUAL,[Yu]:r.GEQUAL,[ju]:r.GREATER,[qu]:r.NOTEQUAL};function U(E,b){if(b.type!==An||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Zn&&b.magFilter!==ko&&b.magFilter!==sa&&b.magFilter!==lr&&b.minFilter!==Zn&&b.minFilter!==ko&&b.minFilter!==sa&&b.minFilter!==lr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,V[b.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,V[b.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,V[b.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,O[b.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,O[b.minFilter]),b.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,j[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Yn||b.minFilter!==sa&&b.minFilter!==lr||b.type===An&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $(E,b){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));let B=b.source,M=u.get(B);M===void 0&&(M={},u.set(B,M));let R=(function(z){let F=[];return F.push(z.wrapS),F.push(z.wrapT),F.push(z.wrapR||0),F.push(z.magFilter),F.push(z.minFilter),F.push(z.anisotropy),F.push(z.internalFormat),F.push(z.format),F.push(z.type),F.push(z.generateMipmaps),F.push(z.premultiplyAlpha),F.push(z.flipY),F.push(z.unpackAlignment),F.push(z.colorSpace),F.join()})(b);if(R!==E.__cacheKey){M[R]===void 0&&(M[R]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),M[R].usedTimes++;let z=M[E.__cacheKey];z!==void 0&&(M[E.__cacheKey].usedTimes--,z.usedTimes===0&&D(b)),E.__cacheKey=R,E.__webglTexture=M[R].texture}return X}function Y(E,b,X){return Math.floor(Math.floor(E/X)/b)}function pe(E,b,X){let B=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(B=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(B=r.TEXTURE_3D);let M=$(E,b),R=b.source;t.bindTexture(B,E.__webglTexture,r.TEXTURE0+X);let z=n.get(R);if(R.version!==z.__version||M===!0){t.activeTexture(r.TEXTURE0+X);let F=nt.getPrimaries(nt.workingColorSpace),ne=b.colorSpace===vi?null:nt.getPrimaries(b.colorSpace),q=b.colorSpace===vi||F===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let K=_(b.image,!1,i.maxTextureSize);K=Pe(b,K);let de=s.convert(b.format,b.colorSpace),we=s.convert(b.type),fe,_e=y(b.internalFormat,de,we,b.colorSpace,b.isVideoTexture);U(B,b);let Ue=b.mipmaps,Oe=b.isVideoTexture!==!0,Je=z.__version===void 0||M===!0,Me=R.dataReady,Te=T(b,K);if(b.isDepthTexture)_e=x(b.format===oa,b.type),Je&&(Oe?t.texStorage2D(r.TEXTURE_2D,1,_e,K.width,K.height):t.texImage2D(r.TEXTURE_2D,0,_e,K.width,K.height,0,de,we,null));else if(b.isDataTexture)if(Ue.length>0){Oe&&Je&&t.texStorage2D(r.TEXTURE_2D,Te,_e,Ue[0].width,Ue[0].height);for(let xe=0,De=Ue.length;xe<De;xe++)fe=Ue[xe],Oe?Me&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,fe.width,fe.height,de,we,fe.data):t.texImage2D(r.TEXTURE_2D,xe,_e,fe.width,fe.height,0,de,we,fe.data);b.generateMipmaps=!1}else Oe?(Je&&t.texStorage2D(r.TEXTURE_2D,Te,_e,K.width,K.height),Me&&(function(xe,De,We,ft){let Le=xe.updateRanges;if(Le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,De.width,De.height,We,ft,De.data);else{Le.sort((H,Et)=>H.start-Et.start);let $e=0;for(let H=1;H<Le.length;H++){let Et=Le[$e],Ut=Le[H],ct=Et.start+Et.count,ri=Y(Ut.start,De.width,4),si=Y(Et.start,De.width,4);Ut.start<=ct+1&&ri===si&&Y(Ut.start+Ut.count-1,De.width,4)===ri?Et.count=Math.max(Et.count,Ut.start+Ut.count-Et.start):(++$e,Le[$e]=Ut)}Le.length=$e+1;let Ye=r.getParameter(r.UNPACK_ROW_LENGTH),ot=r.getParameter(r.UNPACK_SKIP_PIXELS),Pn=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,De.width);for(let H=0,Et=Le.length;H<Et;H++){let Ut=Le[H],ct=Math.floor(Ut.start/4),ri=Math.ceil(Ut.count/4),si=ct%De.width,Hi=Math.floor(ct/De.width),un=ri;r.pixelStorei(r.UNPACK_SKIP_PIXELS,si),r.pixelStorei(r.UNPACK_SKIP_ROWS,Hi),t.texSubImage2D(r.TEXTURE_2D,0,si,Hi,un,1,We,ft,De.data)}xe.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ye),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ot),r.pixelStorei(r.UNPACK_SKIP_ROWS,Pn)}})(b,K,de,we)):t.texImage2D(r.TEXTURE_2D,0,_e,K.width,K.height,0,de,we,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Oe&&Je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,_e,Ue[0].width,Ue[0].height,K.depth);for(let xe=0,De=Ue.length;xe<De;xe++)if(fe=Ue[xe],b.format!==Cn)if(de!==null)if(Oe){if(Me)if(b.layerUpdates.size>0){let We=Zc(fe.width,fe.height,b.format,b.type);for(let ft of b.layerUpdates){let Le=fe.data.subarray(ft*We/fe.data.BYTES_PER_ELEMENT,(ft+1)*We/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,ft,fe.width,fe.height,1,de,Le)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,fe.width,fe.height,K.depth,de,fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xe,_e,fe.width,fe.height,K.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?Me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,fe.width,fe.height,K.depth,de,we,fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,xe,_e,fe.width,fe.height,K.depth,0,de,we,fe.data)}else{Oe&&Je&&t.texStorage2D(r.TEXTURE_2D,Te,_e,Ue[0].width,Ue[0].height);for(let xe=0,De=Ue.length;xe<De;xe++)fe=Ue[xe],b.format!==Cn?de!==null?Oe?Me&&t.compressedTexSubImage2D(r.TEXTURE_2D,xe,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(r.TEXTURE_2D,xe,_e,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?Me&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,fe.width,fe.height,de,we,fe.data):t.texImage2D(r.TEXTURE_2D,xe,_e,fe.width,fe.height,0,de,we,fe.data)}else if(b.isDataArrayTexture)if(Oe){if(Je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Te,_e,K.width,K.height,K.depth),Me)if(b.layerUpdates.size>0){let xe=Zc(K.width,K.height,b.format,b.type);for(let De of b.layerUpdates){let We=K.data.subarray(De*xe/K.data.BYTES_PER_ELEMENT,(De+1)*xe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,De,K.width,K.height,1,de,we,We)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,de,we,K.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,_e,K.width,K.height,K.depth,0,de,we,K.data);else if(b.isData3DTexture)Oe?(Je&&t.texStorage3D(r.TEXTURE_3D,Te,_e,K.width,K.height,K.depth),Me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,de,we,K.data)):t.texImage3D(r.TEXTURE_3D,0,_e,K.width,K.height,K.depth,0,de,we,K.data);else if(b.isFramebufferTexture){if(Je)if(Oe)t.texStorage2D(r.TEXTURE_2D,Te,_e,K.width,K.height);else{let xe=K.width,De=K.height;for(let We=0;We<Te;We++)t.texImage2D(r.TEXTURE_2D,We,_e,xe,De,0,de,we,null),xe>>=1,De>>=1}}else if(Ue.length>0){if(Oe&&Je){let xe=Ne(Ue[0]);t.texStorage2D(r.TEXTURE_2D,Te,_e,xe.width,xe.height)}for(let xe=0,De=Ue.length;xe<De;xe++)fe=Ue[xe],Oe?Me&&t.texSubImage2D(r.TEXTURE_2D,xe,0,0,de,we,fe):t.texImage2D(r.TEXTURE_2D,xe,_e,de,we,fe);b.generateMipmaps=!1}else if(Oe){if(Je){let xe=Ne(K);t.texStorage2D(r.TEXTURE_2D,Te,_e,xe.width,xe.height)}Me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,we,K)}else t.texImage2D(r.TEXTURE_2D,0,_e,de,we,K);f(b)&&v(B),z.__version=R.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ue(E,b,X,B,M,R){let z=s.convert(X.format,X.colorSpace),F=s.convert(X.type),ne=y(X.internalFormat,z,F,X.colorSpace),q=n.get(b),K=n.get(X);if(K.__renderTarget=b,!q.__hasExternalTextures){let de=Math.max(1,b.width>>R),we=Math.max(1,b.height>>R);M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?t.texImage3D(M,R,ne,de,we,b.depth,0,z,F,null):t.texImage2D(M,R,ne,de,we,0,z,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),oe(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,M,K.__webglTexture,0,se(b)):(M===r.TEXTURE_2D||M>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,B,M,K.__webglTexture,R),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ae(E,b,X){if(r.bindRenderbuffer(r.RENDERBUFFER,E),b.depthBuffer){let B=b.depthTexture,M=B&&B.isDepthTexture?B.type:null,R=x(b.stencilBuffer,M),z=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,F=se(b);oe(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,F,R,b.width,b.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,F,R,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,R,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,E)}else{let B=b.textures;for(let M=0;M<B.length;M++){let R=B[M],z=s.convert(R.format,R.colorSpace),F=s.convert(R.type),ne=y(R.internalFormat,z,F,R.colorSpace),q=se(b);X&&oe(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,q,ne,b.width,b.height):oe(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,q,ne,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ne,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ie(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,E),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(b.depthTexture);X.__renderTarget=b,X.__webglTexture&&b.depthTexture.image.width===b.width&&b.depthTexture.image.height===b.height||(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);let B=X.__webglTexture,M=se(b);if(b.depthTexture.format===aa)oe(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,B,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,B,0);else{if(b.depthTexture.format!==oa)throw new Error("Unknown depthTexture format");oe(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,B,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,B,0)}}function G(E){let b=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let B=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),B){let M=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,B.removeEventListener("dispose",M)};B.addEventListener("dispose",M),b.__depthDisposeCallback=M}b.__boundDepthTexture=B}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let B=E.texture.mipmaps;B&&B.length>0?Ie(b.__webglFramebuffer[0],E):Ie(b.__webglFramebuffer,E)}else if(X){b.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[B]),b.__webglDepthbuffer[B]===void 0)b.__webglDepthbuffer[B]=r.createRenderbuffer(),Ae(b.__webglDepthbuffer[B],E,!1);else{let M=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=b.__webglDepthbuffer[B];r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,R)}}else{let B=E.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Ae(b.__webglDepthbuffer,E,!1);else{let M=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,R)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let J=[],Z=[];function se(E){return Math.min(i.maxSamples,E.samples)}function oe(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pe(E,b){let X=E.colorSpace,B=E.format,M=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==Zi&&X!==vi&&(nt.getTransfer(X)===at?B===Cn&&M===ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Ne(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=N;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),N+=1,E},this.resetTextureUnits=function(){N=0},this.setTexture2D=L,this.setTexture2DArray=function(E,b){let X=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version?pe(X,E,b):t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+b)},this.setTexture3D=function(E,b){let X=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version?pe(X,E,b):t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+b)},this.setTextureCube=function(E,b){let X=n.get(E);E.version>0&&X.__version!==E.version?(function(B,M,R){if(M.image.length!==6)return;let z=$(B,M),F=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+R);let ne=n.get(F);if(F.version!==ne.__version||z===!0){t.activeTexture(r.TEXTURE0+R);let q=nt.getPrimaries(nt.workingColorSpace),K=M.colorSpace===vi?null:nt.getPrimaries(M.colorSpace),de=M.colorSpace===vi||q===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,_e=[];for(let Le=0;Le<6;Le++)_e[Le]=we||fe?fe?M.image[Le].image:M.image[Le]:_(M.image[Le],!0,i.maxCubemapSize),_e[Le]=Pe(M,_e[Le]);let Ue=_e[0],Oe=s.convert(M.format,M.colorSpace),Je=s.convert(M.type),Me=y(M.internalFormat,Oe,Je,M.colorSpace),Te=M.isVideoTexture!==!0,xe=ne.__version===void 0||z===!0,De=F.dataReady,We,ft=T(M,Ue);if(U(r.TEXTURE_CUBE_MAP,M),we){Te&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Me,Ue.width,Ue.height);for(let Le=0;Le<6;Le++){We=_e[Le].mipmaps;for(let $e=0;$e<We.length;$e++){let Ye=We[$e];M.format!==Cn?Oe!==null?Te?De&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e,0,0,Ye.width,Ye.height,Oe,Ye.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e,Me,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e,0,0,Ye.width,Ye.height,Oe,Je,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e,Me,Ye.width,Ye.height,0,Oe,Je,Ye.data)}}}else{if(We=M.mipmaps,Te&&xe){We.length>0&&ft++;let Le=Ne(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Me,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(fe){Te?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,_e[Le].width,_e[Le].height,Oe,Je,_e[Le].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,_e[Le].width,_e[Le].height,0,Oe,Je,_e[Le].data);for(let $e=0;$e<We.length;$e++){let Ye=We[$e].image[Le].image;Te?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e+1,0,0,Ye.width,Ye.height,Oe,Je,Ye.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e+1,Me,Ye.width,Ye.height,0,Oe,Je,Ye.data)}}else{Te?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Oe,Je,_e[Le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Me,Oe,Je,_e[Le]);for(let $e=0;$e<We.length;$e++){let Ye=We[$e];Te?De&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e+1,0,0,Oe,Je,Ye.image[Le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,$e+1,Me,Oe,Je,Ye.image[Le])}}}f(M)&&v(r.TEXTURE_CUBE_MAP),ne.__version=F.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version})(X,E,b):t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+b)},this.rebindTextures=function(E,b,X){let B=n.get(E);b!==void 0&&ue(B.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&G(E)},this.setupRenderTarget=function(E){let b=E.texture,X=n.get(E),B=n.get(b);E.addEventListener("dispose",S);let M=E.textures,R=E.isWebGLCubeRenderTarget===!0,z=M.length>1;if(z||(B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture()),B.__version=b.version,a.memory.textures++),R){X.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[F]=[];for(let ne=0;ne<b.mipmaps.length;ne++)X.__webglFramebuffer[F][ne]=r.createFramebuffer()}else X.__webglFramebuffer[F]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)X.__webglFramebuffer[F]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(z)for(let F=0,ne=M.length;F<ne;F++){let q=n.get(M[F]);q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&oe(E)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let F=0;F<M.length;F++){let ne=M[F];X.__webglColorRenderbuffer[F]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[F]);let q=s.convert(ne.format,ne.colorSpace),K=s.convert(ne.type),de=y(ne.internalFormat,q,K,ne.colorSpace,E.isXRRenderTarget===!0),we=se(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,we,de,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,X.__webglColorRenderbuffer[F])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),Ae(X.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(R){t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture),U(r.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps&&b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ue(X.__webglFramebuffer[F][ne],E,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,ne);else ue(X.__webglFramebuffer[F],E,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);f(b)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(z){for(let F=0,ne=M.length;F<ne;F++){let q=M[F],K=n.get(q),de=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(de=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),U(de,q),ue(X.__webglFramebuffer,E,q,r.COLOR_ATTACHMENT0+F,de,0),f(q)&&v(de)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(F,B.__webglTexture),U(F,b),b.mipmaps&&b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ue(X.__webglFramebuffer[ne],E,b,r.COLOR_ATTACHMENT0,F,ne);else ue(X.__webglFramebuffer,E,b,r.COLOR_ATTACHMENT0,F,0);f(b)&&v(F),t.unbindTexture()}E.depthBuffer&&G(E)},this.updateRenderTargetMipmap=function(E){let b=E.textures;for(let X=0,B=b.length;X<B;X++){let M=b[X];if(f(M)){let R=g(E),z=n.get(M).__webglTexture;t.bindTexture(R,z),v(R),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(oe(E)===!1){let b=E.textures,X=E.width,B=E.height,M=r.COLOR_BUFFER_BIT,R=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,z=n.get(E),F=b.length>1;if(F)for(let q=0;q<b.length;q++)t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,z.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer);let ne=E.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let q=0;q<b.length;q++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(M|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(M|=r.STENCIL_BUFFER_BIT)),F){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,z.__webglColorRenderbuffer[q]);let K=n.get(b[q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,K,0)}r.blitFramebuffer(0,0,X,B,0,0,X,B,M,r.NEAREST),c===!0&&(J.length=0,Z.length=0,J.push(r.COLOR_ATTACHMENT0+q),E.depthBuffer&&E.resolveDepthBuffer===!1&&(J.push(R),Z.push(R),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),F)for(let q=0;q<b.length;q++){t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,z.__webglColorRenderbuffer[q]);let K=n.get(b[q]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,z.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,K,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=oe}function pm(r,e){return{convert:function(t,n=vi){let i,s=nt.getTransfer(n);if(t===ti)return r.UNSIGNED_BYTE;if(t===Vo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Ho)return r.UNSIGNED_SHORT_5_5_5_1;if(t===uc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===dc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===cc)return r.BYTE;if(t===hc)return r.SHORT;if(t===ns)return r.UNSIGNED_SHORT;if(t===Go)return r.INT;if(t===cr)return r.UNSIGNED_INT;if(t===An)return r.FLOAT;if(t===ni)return r.HALF_FLOAT;if(t===Ou)return r.ALPHA;if(t===Bu)return r.RGB;if(t===Cn)return r.RGBA;if(t===aa)return r.DEPTH_COMPONENT;if(t===oa)return r.DEPTH_STENCIL;if(t===Wo)return r.RED;if(t===Xo)return r.RED_INTEGER;if(t===zu)return r.RG;if(t===pc)return r.RG_INTEGER;if(t===fc)return r.RGBA_INTEGER;if(t===jo||t===qo||t===Yo||t===Zo)if(s===at){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===jo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===qo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Yo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Zo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===jo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===qo)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Yo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Zo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===mc||t===gc||t===vc||t===_c){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===mc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===gc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===vc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===_c)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===yc||t===xc||t===Mc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===yc||t===xc)return s===at?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Mc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Sc||t===bc||t===Tc||t===wc||t===Ec||t===Ac||t===Cc||t===Rc||t===Pc||t===Ic||t===Lc||t===Dc||t===Uc||t===Nc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Sc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===bc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Tc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===wc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ec)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ac)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Cc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Rc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Pc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ic)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Lc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Dc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Uc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Nc)return s===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Fc||t===Oc||t===Bc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Fc)return s===at?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Oc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Bc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===zc||t===kc||t===Gc||t===Vc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===zc)return i.COMPRESSED_RED_RGTC1_EXT;if(t===kc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Gc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Vc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===is?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hs(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends fi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",f=new lh,v={},g=t.getContextAttributes(),y=null,x=null,T=[],w=[],S=new me,D=null,N=new Vt;N.viewport=new tt;let L=new Vt;L.viewport=new tt;let V=[N,L],O=new Ao,j=null,U=null;function $(Z){let se=w.indexOf(Z.inputSource);if(se===-1)return;let oe=T[se];oe!==void 0&&(oe.update(Z.inputSource,Z.frame,l||a),oe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<T.length;Z++){let se=w[Z];se!==null&&(w[Z]=null,T[Z].disconnect(se))}j=null,U=null,f.reset();for(let Z in v)delete v[Z];e.setRenderTarget(y),p=null,u=null,d=null,i=null,x=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}function pe(Z){for(let se=0;se<Z.removed.length;se++){let oe=Z.removed[se],Pe=w.indexOf(oe);Pe>=0&&(w[Pe]=null,T[Pe].disconnect(oe))}for(let se=0;se<Z.added.length;se++){let oe=Z.added[se],Pe=w.indexOf(oe);if(Pe===-1){for(let E=0;E<T.length;E++){if(E>=w.length){w.push(oe),Pe=E;break}if(w[E]===null){w[E]=oe,Pe=E;break}}if(Pe===-1)break}let Ne=T[Pe];Ne&&Ne.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=T[Z];return se===void 0&&(se=new Xr,T[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=T[Z];return se===void 0&&(se=new Xr,T[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=T[Z];return se===void 0&&(se=new Xr,T[Z]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",pe),g.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,oe=null,Pe=null;g.depth&&(Pe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=g.stencil?oa:aa,oe=g.stencil?is:cr);let Ne={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ne),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new cn(u.textureWidth,u.textureHeight,{format:Cn,type:ti,depthTexture:new Vs(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new cn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let ue=new P,Ae=new P;function Ie(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let se=Z.near,oe=Z.far;f.texture!==null&&(f.depthNear>0&&(se=f.depthNear),f.depthFar>0&&(oe=f.depthFar)),O.near=L.near=N.near=se,O.far=L.far=N.far=oe,j===O.near&&U===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),j=O.near,U=O.far),O.layers.mask=6|Z.layers.mask,N.layers.mask=3&O.layers.mask,L.layers.mask=5&O.layers.mask;let Pe=Z.parent,Ne=O.cameras;Ie(O,Pe);for(let E=0;E<Ne.length;E++)Ie(Ne[E],Pe);Ne.length===2?(function(E,b,X){ue.setFromMatrixPosition(b.matrixWorld),Ae.setFromMatrixPosition(X.matrixWorld);let B=ue.distanceTo(Ae),M=b.projectionMatrix.elements,R=X.projectionMatrix.elements,z=M[14]/(M[10]-1),F=M[14]/(M[10]+1),ne=(M[9]+1)/M[5],q=(M[9]-1)/M[5],K=(M[8]-1)/M[0],de=(R[8]+1)/R[0],we=z*K,fe=z*de,_e=B/(-K+de),Ue=_e*-K;if(b.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Ue),E.translateZ(_e),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),M[10]===-1)E.projectionMatrix.copy(b.projectionMatrix),E.projectionMatrixInverse.copy(b.projectionMatrixInverse);else{let Oe=z+_e,Je=F+_e,Me=we-Ue,Te=fe+(B-Ue),xe=ne*F/Je*Oe,De=q*F/Je*Oe;E.projectionMatrix.makePerspective(Me,Te,xe,De,Oe,Je),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(O,N,L):O.projectionMatrix.copy(N.projectionMatrix),(function(E,b,X){X===null?E.matrix.copy(b.matrixWorld):(E.matrix.copy(X.matrixWorld),E.matrix.invert(),E.matrix.multiply(b.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(b.projectionMatrix),E.projectionMatrixInverse.copy(b.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Gr*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(Z,O,Pe)},this.getCamera=function(){return O},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(Z){return v[Z]};let G=null,J=new Cd;J.setAnimationLoop(function(Z,se){if(h=se.getViewerPose(l||a),m=se,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Pe=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,Pe=!0);for(let E=0;E<oe.length;E++){let b=oe[E],X=null;if(p!==null)X=p.getViewport(b);else{let M=d.getViewSubImage(u,b);X=M.viewport,E===0&&(e.setRenderTargetTextures(x,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(x))}let B=V[E];B===void 0&&(B=new Vt,B.layers.enable(E),B.viewport=new tt,V[E]=B),B.matrix.fromArray(b.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(b.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(X.x,X.y,X.width,X.height),E===0&&(O.matrix.copy(B.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pe===!0&&O.cameras.push(B)}let Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let E=d.getDepthInformation(oe[0]);E&&E.isValid&&E.texture&&f.init(E,i.renderState)}if(Ne&&Ne.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let E=0;E<oe.length;E++){let b=oe[E].camera;if(b){let X=v[b];X||(X=new Hs,v[b]=X);let B=d.getCameraImage(b);X.sourceTexture=B}}}}for(let oe=0;oe<T.length;oe++){let Pe=w[oe],Ne=T[oe];Pe!==null&&Ne!==void 0&&Ne.update(Pe,se,l||a)}G&&G(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}),this.setAnimationLoop=function(Z){G=Z},this.dispose=function(){}}},dr=new vn,fm=new Ve;function mm(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Wt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Wt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,dr.copy(c),dr.x*=-1,dr.y*=-1,dr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),i.envMapRotation.value.setFromMatrix4(fm.makeRotationFromEuler(dr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,jc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function gm(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,u,p,m){let _=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let v=m[f];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return m[f]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let v=f.uniforms,g=0,y=16;for(let T=0,w=v.length;T<w;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let D=0,N=S.length;D<N;D++){let L=S[D],V=Array.isArray(L.value)?L.value:[L.value];for(let O=0,j=V.length;O<j;O++){let U=l(V[O]),$=g%y,Y=$%U.boundary,pe=$+Y;g+=Y,pe!==0&&y-pe<U.storage&&(g+=y-pe),L.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=U.storage}}}let x=g%y;x>0&&(g+=y-x),f.__size=g,f.__cache={}})(d),p=(function(f){let v=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let g=r.createBuffer(),y=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,g),g})(d),i[d.id]=p,d.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(d,m);let _=e.render.frame;s[d.id]!==_&&((function(f){let v=i[f.id],g=f.uniforms,y=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let x=0,T=g.length;x<T;x++){let w=Array.isArray(g[x])?g[x]:[g[x]];for(let S=0,D=w.length;S<D;S++){let N=w[S];if(c(N,x,S,y)===!0){let L=N.__offset,V=Array.isArray(N.value)?N.value:[N.value],O=0;for(let j=0;j<V.length;j++){let U=V[j],$=l(U);typeof U=="number"||typeof U=="boolean"?(N.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,L+O,N.__data)):U.isMatrix3?(N.__data[0]=U.elements[0],N.__data[1]=U.elements[1],N.__data[2]=U.elements[2],N.__data[3]=0,N.__data[4]=U.elements[3],N.__data[5]=U.elements[4],N.__data[6]=U.elements[5],N.__data[7]=0,N.__data[8]=U.elements[6],N.__data[9]=U.elements[7],N.__data[10]=U.elements[8],N.__data[11]=0):(U.toArray(N.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=_)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Qo=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),f=null,v=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=tn;let w=0,S=0,D=null,N=-1,L=null,V=new tt,O=new tt,j=null,U=new He(0),$=0,Y=t.width,pe=t.height,ue=1,Ae=null,Ie=null,G=new tt(0,0,Y,pe),J=new tt(0,0,Y,pe),Z=!1,se=new Li,oe=!1,Pe=!1,Ne=new Ve,E=new P,b=new tt,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function M(){return D===null?ue:1}let R,z,F,ne,q,K,de,we,fe,_e,Ue,Oe,Je,Me,Te,xe,De,We,ft,Le,$e,Ye,ot,Pn,H=n;function Et(C,ee){return t.getContext(C,ee)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ri,!1),t.addEventListener("webglcontextrestored",si,!1),t.addEventListener("webglcontextcreationerror",Hi,!1),H===null){let ee="webgl2";if(H=Et(ee,C),H===null)throw Et(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function Ut(){R=new Kp(H),R.init(),Ye=new pm(H,R),z=new jp(H,R,e,Ye),F=new um(H,R),z.reversedDepthBuffer&&u&&F.buffers.depth.setReversed(!0),ne=new ef(H),q=new tm,K=new dm(H,R,F,q,z,Ye,ne),de=new Yp(x),we=new Jp(x),fe=new Gp(H),ot=new Wp(H,fe),_e=new $p(H,fe,ne,ot),Ue=new nf(H,_e,fe,ne),ft=new tf(H,z,K),xe=new qp(q),Oe=new em(x,de,we,R,z,ot,xe),Je=new mm(x,q),Me=new im,Te=new lm(R),We=new Hp(x,de,we,F,Ue,p,c),De=new cm(x,Ue,z),Pn=new gm(H,ne,z,F),Le=new Xp(H,R,ne),$e=new Qp(H,R,ne),ne.programs=Oe.programs,x.capabilities=z,x.extensions=R,x.properties=q,x.renderLists=Me,x.shadowMap=De,x.state=F,x.info=ne}Ut();let ct=new ch(x,H);function ri(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function si(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=ne.autoReset,ee=De.enabled,ae=De.autoUpdate,A=De.needsUpdate,I=De.type;Ut(),ne.autoReset=C,De.enabled=ee,De.autoUpdate=ae,De.needsUpdate=A,De.type=I}function Hi(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function un(C){let ee=C.target;ee.removeEventListener("dispose",un),(function(ae){(function(A){let I=q.get(A).programs;I!==void 0&&(I.forEach(function(W){Oe.releaseProgram(W)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))})(ae),q.remove(ae)})(ee)}function cs(C,ee,ae){C.transparent===!0&&C.side===Tt&&C.forceSinglePass===!1?(C.side=Wt,C.needsUpdate=!0,ai(C,ee,ae),C.side=Oi,C.needsUpdate=!0,ai(C,ee,ae),C.side=Tt):ai(C,ee,ae)}this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=R.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=R.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(C){C!==void 0&&(ue=C,this.setSize(Y,pe,!1))},this.getSize=function(C){return C.set(Y,pe)},this.setSize=function(C,ee,ae=!0){ct.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=C,pe=ee,t.width=Math.floor(C*ue),t.height=Math.floor(ee*ue),ae===!0&&(t.style.width=C+"px",t.style.height=ee+"px"),this.setViewport(0,0,C,ee))},this.getDrawingBufferSize=function(C){return C.set(Y*ue,pe*ue).floor()},this.setDrawingBufferSize=function(C,ee,ae){Y=C,pe=ee,ue=ae,t.width=Math.floor(C*ae),t.height=Math.floor(ee*ae),this.setViewport(0,0,C,ee)},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(G)},this.setViewport=function(C,ee,ae,A){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,ee,ae,A),F.viewport(V.copy(G).multiplyScalar(ue).round())},this.getScissor=function(C){return C.copy(J)},this.setScissor=function(C,ee,ae,A){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,ee,ae,A),F.scissor(O.copy(J).multiplyScalar(ue).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(C){F.setScissorTest(Z=C)},this.setOpaqueSort=function(C){Ae=C},this.setTransparentSort=function(C){Ie=C},this.getClearColor=function(C){return C.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(C=!0,ee=!0,ae=!0){let A=0;if(C){let I=!1;if(D!==null){let W=D.texture.format;I=W===fc||W===pc||W===Xo}if(I){let W=D.texture.type,Q=W===ti||W===cr||W===ns||W===is||W===Vo||W===Ho,te=We.getClearColor(),re=We.getClearAlpha(),ce=te.r,ie=te.g,k=te.b;Q?(m[0]=ce,m[1]=ie,m[2]=k,m[3]=re,H.clearBufferuiv(H.COLOR,0,m)):(_[0]=ce,_[1]=ie,_[2]=k,_[3]=re,H.clearBufferiv(H.COLOR,0,_))}else A|=H.COLOR_BUFFER_BIT}ee&&(A|=H.DEPTH_BUFFER_BIT),ae&&(A|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ri,!1),t.removeEventListener("webglcontextrestored",si,!1),t.removeEventListener("webglcontextcreationerror",Hi,!1),We.dispose(),Me.dispose(),Te.dispose(),q.dispose(),de.dispose(),we.dispose(),Ue.dispose(),ot.dispose(),Pn.dispose(),Oe.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ma),ct.removeEventListener("sessionend",vr),Bt.stop()},this.renderBufferDirect=function(C,ee,ae,A,I,W){ee===null&&(ee=X);let Q=I.isMesh&&I.matrixWorld.determinant()<0,te=(function(ye,ze,Qe,Ee,be){ze.isScene!==!0&&(ze=X),K.resetTextureUnits();let lt=ze.fog,wt=Ee.isMeshStandardMaterial?ze.environment:null,zt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Zi,Nt=(Ee.isMeshStandardMaterial?we:de).get(Ee.envMap||wt),vt=Ee.vertexColors===!0&&!!Qe.attributes.color&&Qe.attributes.color.itemSize===4,Sn=!!Qe.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),dn=!!Qe.morphAttributes.position,Vn=!!Qe.morphAttributes.normal,Ln=!!Qe.morphAttributes.color,xt=gi;Ee.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(xt=x.toneMapping));let Mt=Qe.morphAttributes.position||Qe.morphAttributes.normal||Qe.morphAttributes.color,kt=Mt!==void 0?Mt.length:0,Xe=q.get(Ee),Ft=v.state.lights;if(oe===!0&&(Pe===!0||ye!==L)){let bn=ye===L&&Ee.id===N;xe.setState(Ee,ye,bn)}let Gt=!1;Ee.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Ft.state.version||Xe.outputColorSpace!==zt||be.isBatchedMesh&&Xe.batching===!1?Gt=!0:be.isBatchedMesh||Xe.batching!==!0?be.isBatchedMesh&&Xe.batchingColor===!0&&be.colorTexture===null||be.isBatchedMesh&&Xe.batchingColor===!1&&be.colorTexture!==null||be.isInstancedMesh&&Xe.instancing===!1?Gt=!0:be.isInstancedMesh||Xe.instancing!==!0?be.isSkinnedMesh&&Xe.skinning===!1?Gt=!0:be.isSkinnedMesh||Xe.skinning!==!0?be.isInstancedMesh&&Xe.instancingColor===!0&&be.instanceColor===null||be.isInstancedMesh&&Xe.instancingColor===!1&&be.instanceColor!==null||be.isInstancedMesh&&Xe.instancingMorph===!0&&be.morphTexture===null||be.isInstancedMesh&&Xe.instancingMorph===!1&&be.morphTexture!==null||Xe.envMap!==Nt||Ee.fog===!0&&Xe.fog!==lt?Gt=!0:Xe.numClippingPlanes===void 0||Xe.numClippingPlanes===xe.numPlanes&&Xe.numIntersection===xe.numIntersection?(Xe.vertexAlphas!==vt||Xe.vertexTangents!==Sn||Xe.morphTargets!==dn||Xe.morphNormals!==Vn||Xe.morphColors!==Ln||Xe.toneMapping!==xt||Xe.morphTargetsCount!==kt)&&(Gt=!0):Gt=!0:Gt=!0:Gt=!0:Gt=!0:(Gt=!0,Xe.__version=Ee.version);let Xt=Xe.currentProgram;Gt===!0&&(Xt=ai(Ee,ze,be));let xi=!1,fs=!1,ul=!1,At=Xt.getUniforms(),Mi=Xe.uniforms;if(F.useProgram(Xt.program)&&(xi=!0,fs=!0,ul=!0),Ee.id!==N&&(N=Ee.id,fs=!0),xi||L!==ye){F.buffers.depth.getReversed()&&ye.reversedDepth!==!0&&(ye._reversedDepth=!0,ye.updateProjectionMatrix()),At.setValue(H,"projectionMatrix",ye.projectionMatrix),At.setValue(H,"viewMatrix",ye.matrixWorldInverse);let bn=At.map.cameraPosition;bn!==void 0&&bn.setValue(H,E.setFromMatrixPosition(ye.matrixWorld)),z.logarithmicDepthBuffer&&At.setValue(H,"logDepthBufFC",2/(Math.log(ye.far+1)/Math.LN2)),(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)&&At.setValue(H,"isOrthographic",ye.isOrthographicCamera===!0),L!==ye&&(L=ye,fs=!0,ul=!0)}if(be.isSkinnedMesh){At.setOptional(H,be,"bindMatrix"),At.setOptional(H,be,"bindMatrixInverse");let bn=be.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),At.setValue(H,"boneTexture",bn.boneTexture,K))}be.isBatchedMesh&&(At.setOptional(H,be,"batchingTexture"),At.setValue(H,"batchingTexture",be._matricesTexture,K),At.setOptional(H,be,"batchingIdTexture"),At.setValue(H,"batchingIdTexture",be._indirectTexture,K),At.setOptional(H,be,"batchingColorTexture"),be._colorsTexture!==null&&At.setValue(H,"batchingColorTexture",be._colorsTexture,K));let dl=Qe.morphAttributes;dl.position===void 0&&dl.normal===void 0&&dl.color===void 0||ft.update(be,Qe,Xt),(fs||Xe.receiveShadow!==be.receiveShadow)&&(Xe.receiveShadow=be.receiveShadow,At.setValue(H,"receiveShadow",be.receiveShadow)),Ee.isMeshGouraudMaterial&&Ee.envMap!==null&&(Mi.envMap.value=Nt,Mi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ee.isMeshStandardMaterial&&Ee.envMap===null&&ze.environment!==null&&(Mi.envMapIntensity.value=ze.environmentIntensity),fs&&(At.setValue(H,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&(Dn=ul,(Hn=Mi).ambientLightColor.needsUpdate=Dn,Hn.lightProbe.needsUpdate=Dn,Hn.directionalLights.needsUpdate=Dn,Hn.directionalLightShadows.needsUpdate=Dn,Hn.pointLights.needsUpdate=Dn,Hn.pointLightShadows.needsUpdate=Dn,Hn.spotLights.needsUpdate=Dn,Hn.spotLightShadows.needsUpdate=Dn,Hn.rectAreaLights.needsUpdate=Dn,Hn.hemisphereLights.needsUpdate=Dn),lt&&Ee.fog===!0&&Je.refreshFogUniforms(Mi,lt),Je.refreshMaterialUniforms(Mi,Ee,ue,pe,v.state.transmissionRenderTarget[ye.id]),ss.upload(H,yr(Xe),Mi,K));var Hn,Dn;if(Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0&&(ss.upload(H,yr(Xe),Mi,K),Ee.uniformsNeedUpdate=!1),Ee.isSpriteMaterial&&At.setValue(H,"center",be.center),At.setValue(H,"modelViewMatrix",be.modelViewMatrix),At.setValue(H,"normalMatrix",be.normalMatrix),At.setValue(H,"modelMatrix",be.matrixWorld),Ee.isShaderMaterial||Ee.isRawShaderMaterial){let bn=Ee.uniformsGroups;for(let pl=0,Jd=bn.length;pl<Jd;pl++){let xh=bn[pl];Pn.update(xh,Xt),Pn.bind(xh,Xt)}}return Xt})(C,ee,ae,A,I);F.setMaterial(A,Q);let re=ae.index,ce=1;if(A.wireframe===!0){if(re=_e.getWireframeAttribute(ae),re===void 0)return;ce=2}let ie=ae.drawRange,k=ae.attributes.position,le=ie.start*ce,he=(ie.start+ie.count)*ce;W!==null&&(le=Math.max(le,W.start*ce),he=Math.min(he,(W.start+W.count)*ce)),re!==null?(le=Math.max(le,0),he=Math.min(he,re.count)):k!=null&&(le=Math.max(le,0),he=Math.min(he,k.count));let Se=he-le;if(Se<0||Se===1/0)return;let Ce;ot.setup(I,A,te,ae,re);let ge=Le;if(re!==null&&(Ce=fe.get(re),ge=$e,ge.setIndex(Ce)),I.isMesh)A.wireframe===!0?(F.setLineWidth(A.wireframeLinewidth*M()),ge.setMode(H.LINES)):ge.setMode(H.TRIANGLES);else if(I.isLine){let ye=A.linewidth;ye===void 0&&(ye=1),F.setLineWidth(ye*M()),I.isLineSegments?ge.setMode(H.LINES):I.isLineLoop?ge.setMode(H.LINE_LOOP):ge.setMode(H.LINE_STRIP)}else I.isPoints?ge.setMode(H.POINTS):I.isSprite&&ge.setMode(H.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))ge.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let ye=I._multiDrawStarts,ze=I._multiDrawCounts,Qe=I._multiDrawCount,Ee=re?fe.get(re).bytesPerElement:1,be=q.get(A).currentProgram.getUniforms();for(let lt=0;lt<Qe;lt++)be.setValue(H,"_gl_DrawID",lt),ge.render(ye[lt]/Ee,ze[lt])}else if(I.isInstancedMesh)ge.renderInstances(le,Se,I.count);else if(ae.isInstancedBufferGeometry){let ye=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ze=Math.min(ae.instanceCount,ye);ge.renderInstances(le,Se,ze)}else ge.render(le,Se)},this.compile=function(C,ee,ae=null){ae===null&&(ae=C),v=Te.get(ae),v.init(ee),y.push(v),ae.traverseVisible(function(I){I.isLight&&I.layers.test(ee.layers)&&(v.pushLight(I),I.castShadow&&v.pushShadow(I))}),C!==ae&&C.traverseVisible(function(I){I.isLight&&I.layers.test(ee.layers)&&(v.pushLight(I),I.castShadow&&v.pushShadow(I))}),v.setupLights();let A=new Set;return C.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let W=I.material;if(W)if(Array.isArray(W))for(let Q=0;Q<W.length;Q++){let te=W[Q];cs(te,ae,I),A.add(te)}else cs(W,ae,I),A.add(W)}),v=y.pop(),A},this.compileAsync=function(C,ee,ae=null){let A=this.compile(C,ee,ae);return new Promise(I=>{function W(){A.forEach(function(Q){q.get(Q).currentProgram.isReady()&&A.delete(Q)}),A.size!==0?setTimeout(W,10):I(C)}R.get("KHR_parallel_shader_compile")!==null?W():setTimeout(W,10)})};let hs=null;function ma(){Bt.stop()}function vr(){Bt.start()}let Bt=new Cd;function us(C,ee,ae,A){if(C.visible===!1)return;if(C.layers.test(ee.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ee);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||se.intersectsSprite(C)){A&&b.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ne);let W=Ue.update(C),Q=C.material;Q.visible&&f.push(C,W,Q,ae,b.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||se.intersectsObject(C))){let W=Ue.update(C),Q=C.material;if(A&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),b.copy(C.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),b.copy(W.boundingSphere.center)),b.applyMatrix4(C.matrixWorld).applyMatrix4(Ne)),Array.isArray(Q)){let te=W.groups;for(let re=0,ce=te.length;re<ce;re++){let ie=te[re],k=Q[ie.materialIndex];k&&k.visible&&f.push(C,W,k,ae,b.z,ie)}}else Q.visible&&f.push(C,W,Q,ae,b.z,null)}}let I=C.children;for(let W=0,Q=I.length;W<Q;W++)us(I[W],ee,ae,A)}function ga(C,ee,ae,A){let I=C.opaque,W=C.transmissive,Q=C.transparent;v.setupLightsView(ae),oe===!0&&xe.setGlobalState(x.clippingPlanes,ae),A&&F.viewport(V.copy(A)),I.length>0&&_r(I,ee,ae),W.length>0&&_r(W,ee,ae),Q.length>0&&_r(Q,ee,ae),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ds(C,ee,ae,A){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[A.id]===void 0&&(v.state.transmissionRenderTarget[A.id]=new cn(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?ni:ti,minFilter:lr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let I=v.state.transmissionRenderTarget[A.id],W=A.viewport||V;I.setSize(W.z*x.transmissionResolutionScale,W.w*x.transmissionResolutionScale);let Q=x.getRenderTarget(),te=x.getActiveCubeFace(),re=x.getActiveMipmapLevel();x.setRenderTarget(I),x.getClearColor(U),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),B&&We.render(ae);let ce=x.toneMapping;x.toneMapping=gi;let ie=A.viewport;if(A.viewport!==void 0&&(A.viewport=void 0),v.setupLightsView(A),oe===!0&&xe.setGlobalState(x.clippingPlanes,A),_r(C,ae,A),K.updateMultisampleRenderTarget(I),K.updateRenderTargetMipmap(I),R.has("WEBGL_multisampled_render_to_texture")===!1){let k=!1;for(let le=0,he=ee.length;le<he;le++){let Se=ee[le],Ce=Se.object,ge=Se.geometry,ye=Se.material,ze=Se.group;if(ye.side===Tt&&Ce.layers.test(A.layers)){let Qe=ye.side;ye.side=Wt,ye.needsUpdate=!0,yi(Ce,ae,A,ge,ye,ze),ye.side=Qe,ye.needsUpdate=!0,k=!0}}k===!0&&(K.updateMultisampleRenderTarget(I),K.updateRenderTargetMipmap(I))}x.setRenderTarget(Q,te,re),x.setClearColor(U,$),ie!==void 0&&(A.viewport=ie),x.toneMapping=ce}function _r(C,ee,ae){let A=ee.isScene===!0?ee.overrideMaterial:null;for(let I=0,W=C.length;I<W;I++){let Q=C[I],te=Q.object,re=Q.geometry,ce=Q.group,ie=Q.material;ie.allowOverride===!0&&A!==null&&(ie=A),te.layers.test(ae.layers)&&yi(te,ee,ae,re,ie,ce)}}function yi(C,ee,ae,A,I,W){C.onBeforeRender(x,ee,ae,A,I,W),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),I.onBeforeRender(x,ee,ae,A,C,W),I.transparent===!0&&I.side===Tt&&I.forceSinglePass===!1?(I.side=Wt,I.needsUpdate=!0,x.renderBufferDirect(ae,ee,A,I,C,W),I.side=Oi,I.needsUpdate=!0,x.renderBufferDirect(ae,ee,A,I,C,W),I.side=Tt):x.renderBufferDirect(ae,ee,A,I,C,W),C.onAfterRender(x,ee,ae,A,I,W)}function ai(C,ee,ae){ee.isScene!==!0&&(ee=X);let A=q.get(C),I=v.state.lights,W=v.state.shadowsArray,Q=I.state.version,te=Oe.getParameters(C,I.state,W,ee,ae),re=Oe.getProgramCacheKey(te),ce=A.programs;A.environment=C.isMeshStandardMaterial?ee.environment:null,A.fog=ee.fog,A.envMap=(C.isMeshStandardMaterial?we:de).get(C.envMap||A.environment),A.envMapRotation=A.environment!==null&&C.envMap===null?ee.environmentRotation:C.envMapRotation,ce===void 0&&(C.addEventListener("dispose",un),ce=new Map,A.programs=ce);let ie=ce.get(re);if(ie!==void 0){if(A.currentProgram===ie&&A.lightsStateVersion===Q)return xr(C,te),ie}else te.uniforms=Oe.getUniforms(C),C.onBeforeCompile(te,x),ie=Oe.acquireProgram(te,re),ce.set(re,ie),A.uniforms=te.uniforms;let k=A.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(k.clippingPlanes=xe.uniform),xr(C,te),A.needsLights=(function(le){return le.isMeshLambertMaterial||le.isMeshToonMaterial||le.isMeshPhongMaterial||le.isMeshStandardMaterial||le.isShadowMaterial||le.isShaderMaterial&&le.lights===!0})(C),A.lightsStateVersion=Q,A.needsLights&&(k.ambientLightColor.value=I.state.ambient,k.lightProbe.value=I.state.probe,k.directionalLights.value=I.state.directional,k.directionalLightShadows.value=I.state.directionalShadow,k.spotLights.value=I.state.spot,k.spotLightShadows.value=I.state.spotShadow,k.rectAreaLights.value=I.state.rectArea,k.ltc_1.value=I.state.rectAreaLTC1,k.ltc_2.value=I.state.rectAreaLTC2,k.pointLights.value=I.state.point,k.pointLightShadows.value=I.state.pointShadow,k.hemisphereLights.value=I.state.hemi,k.directionalShadowMap.value=I.state.directionalShadowMap,k.directionalShadowMatrix.value=I.state.directionalShadowMatrix,k.spotShadowMap.value=I.state.spotShadowMap,k.spotLightMatrix.value=I.state.spotLightMatrix,k.spotLightMap.value=I.state.spotLightMap,k.pointShadowMap.value=I.state.pointShadowMap,k.pointShadowMatrix.value=I.state.pointShadowMatrix),A.currentProgram=ie,A.uniformsList=null,ie}function yr(C){if(C.uniformsList===null){let ee=C.currentProgram.getUniforms();C.uniformsList=ss.seqWithValue(ee.seq,C.uniforms)}return C.uniformsList}function xr(C,ee){let ae=q.get(C);ae.outputColorSpace=ee.outputColorSpace,ae.batching=ee.batching,ae.batchingColor=ee.batchingColor,ae.instancing=ee.instancing,ae.instancingColor=ee.instancingColor,ae.instancingMorph=ee.instancingMorph,ae.skinning=ee.skinning,ae.morphTargets=ee.morphTargets,ae.morphNormals=ee.morphNormals,ae.morphColors=ee.morphColors,ae.morphTargetsCount=ee.morphTargetsCount,ae.numClippingPlanes=ee.numClippingPlanes,ae.numIntersection=ee.numClipIntersection,ae.vertexAlphas=ee.vertexAlphas,ae.vertexTangents=ee.vertexTangents,ae.toneMapping=ee.toneMapping}Bt.setAnimationLoop(function(C){hs&&hs(C)}),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(C){hs=C,ct.setAnimationLoop(C),C===null?Bt.stop():Bt.start()},ct.addEventListener("sessionstart",ma),ct.addEventListener("sessionend",vr),this.render=function(C,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(ee),ee=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,ee,D),v=Te.get(C,y.length),v.init(ee),y.push(v),Ne.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),se.setFromProjectionMatrix(Ne,pi,ee.reversedDepth),Pe=this.localClippingEnabled,oe=xe.init(this.clippingPlanes,Pe),f=Me.get(C,g.length),f.init(),g.push(f),ct.enabled===!0&&ct.isPresenting===!0){let W=x.xr.getDepthSensingMesh();W!==null&&us(W,ee,-1/0,x.sortObjects)}us(C,ee,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(Ae,Ie),B=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,B&&We.addToRenderList(f,C),this.info.render.frame++,oe===!0&&xe.beginShadows();let ae=v.state.shadowsArray;De.render(ae,C,ee),oe===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let A=f.opaque,I=f.transmissive;if(v.setupLights(),ee.isArrayCamera){let W=ee.cameras;if(I.length>0)for(let Q=0,te=W.length;Q<te;Q++)ds(A,I,C,W[Q]);B&&We.render(C);for(let Q=0,te=W.length;Q<te;Q++){let re=W[Q];ga(f,C,re,re.viewport)}}else I.length>0&&ds(A,I,C,ee),B&&We.render(C),ga(f,C,ee);D!==null&&S===0&&(K.updateMultisampleRenderTarget(D),K.updateRenderTargetMipmap(D)),C.isScene===!0&&C.onAfterRender(x,C,ee),ot.resetDefaultState(),N=-1,L=null,y.pop(),y.length>0?(v=y[y.length-1],oe===!0&&xe.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,g.pop(),f=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,ee,ae){let A=q.get(C);A.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,A.__autoAllocateDepthBuffer===!1&&(A.__useRenderToTexture=!1),q.get(C.texture).__webglTexture=ee,q.get(C.depthTexture).__webglTexture=A.__autoAllocateDepthBuffer?void 0:ae,A.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,ee){let ae=q.get(C);ae.__webglFramebuffer=ee,ae.__useDefaultFramebuffer=ee===void 0};let In=H.createFramebuffer();this.setRenderTarget=function(C,ee=0,ae=0){D=C,w=ee,S=ae;let A=!0,I=null,W=!1,Q=!1;if(C){let te=q.get(C);if(te.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(H.FRAMEBUFFER,null),A=!1;else if(te.__webglFramebuffer===void 0)K.setupRenderTarget(C);else if(te.__hasExternalTextures)K.rebindTextures(C,q.get(C.texture).__webglTexture,q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ie=C.depthTexture;if(te.__boundDepthTexture!==ie){if(ie!==null&&q.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(C)}}let re=C.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Q=!0);let ce=q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(I=Array.isArray(ce[ee])?ce[ee][ae]:ce[ee],W=!0):I=C.samples>0&&K.useMultisampledRTT(C)===!1?q.get(C).__webglMultisampledFramebuffer:Array.isArray(ce)?ce[ae]:ce,V.copy(C.viewport),O.copy(C.scissor),j=C.scissorTest}else V.copy(G).multiplyScalar(ue).floor(),O.copy(J).multiplyScalar(ue).floor(),j=Z;if(ae!==0&&(I=In),F.bindFramebuffer(H.FRAMEBUFFER,I)&&A&&F.drawBuffers(C,I),F.viewport(V),F.scissor(O),F.setScissorTest(j),W){let te=q.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te.__webglTexture,ae)}else if(Q){let te=ee;for(let re=0;re<C.textures.length;re++){let ce=q.get(C.textures[re]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+re,ce.__webglTexture,ae,te)}}else if(C!==null&&ae!==0){let te=q.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,te.__webglTexture,ae)}N=-1},this.readRenderTargetPixels=function(C,ee,ae,A,I,W,Q,te=0){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Q!==void 0&&(re=re[Q]),re){F.bindFramebuffer(H.FRAMEBUFFER,re);try{let ce=C.textures[te],ie=ce.format,k=ce.type;if(!z.textureFormatReadable(ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(k))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=C.width-A&&ae>=0&&ae<=C.height-I&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+te),H.readPixels(ee,ae,A,I,Ye.convert(ie),Ye.convert(k),W))}finally{let ce=D!==null?q.get(D).__webglFramebuffer:null;F.bindFramebuffer(H.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(C,ee,ae,A,I,W,Q,te=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Q!==void 0&&(re=re[Q]),re){if(ee>=0&&ee<=C.width-A&&ae>=0&&ae<=C.height-I){F.bindFramebuffer(H.FRAMEBUFFER,re);let ce=C.textures[te],ie=ce.format,k=ce.type;if(!z.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(k))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,le),H.bufferData(H.PIXEL_PACK_BUFFER,W.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+te),H.readPixels(ee,ae,A,I,Ye.convert(ie),Ye.convert(k),0);let he=D!==null?q.get(D).__webglFramebuffer:null;F.bindFramebuffer(H.FRAMEBUFFER,he);let Se=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ku(H,Se,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,le),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,W),H.deleteBuffer(le),H.deleteSync(Se),W}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,ee=null,ae=0){let A=Math.pow(2,-ae),I=Math.floor(C.image.width*A),W=Math.floor(C.image.height*A),Q=ee!==null?ee.x:0,te=ee!==null?ee.y:0;K.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,ae,0,0,Q,te,I,W),F.unbindTexture()};let ps=H.createFramebuffer(),hl=H.createFramebuffer();this.copyTextureToTexture=function(C,ee,ae=null,A=null,I=0,W=null){let Q,te,re,ce,ie,k,le,he,Se;W===null&&(I!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),W=I,I=0):W=0);let Ce=C.isCompressedTexture?C.mipmaps[W]:C.image;if(ae!==null)Q=ae.max.x-ae.min.x,te=ae.max.y-ae.min.y,re=ae.isBox3?ae.max.z-ae.min.z:1,ce=ae.min.x,ie=ae.min.y,k=ae.isBox3?ae.min.z:0;else{let vt=Math.pow(2,-I);Q=Math.floor(Ce.width*vt),te=Math.floor(Ce.height*vt),re=C.isDataArrayTexture?Ce.depth:C.isData3DTexture?Math.floor(Ce.depth*vt):1,ce=0,ie=0,k=0}A!==null?(le=A.x,he=A.y,Se=A.z):(le=0,he=0,Se=0);let ge=Ye.convert(ee.format),ye=Ye.convert(ee.type),ze;ee.isData3DTexture?(K.setTexture3D(ee,0),ze=H.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(K.setTexture2DArray(ee,0),ze=H.TEXTURE_2D_ARRAY):(K.setTexture2D(ee,0),ze=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ee.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,ee.unpackAlignment);let Qe=H.getParameter(H.UNPACK_ROW_LENGTH),Ee=H.getParameter(H.UNPACK_IMAGE_HEIGHT),be=H.getParameter(H.UNPACK_SKIP_PIXELS),lt=H.getParameter(H.UNPACK_SKIP_ROWS),wt=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ce.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ce.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ce),H.pixelStorei(H.UNPACK_SKIP_ROWS,ie),H.pixelStorei(H.UNPACK_SKIP_IMAGES,k);let zt=C.isDataArrayTexture||C.isData3DTexture,Nt=ee.isDataArrayTexture||ee.isData3DTexture;if(C.isDepthTexture){let vt=q.get(C),Sn=q.get(ee),dn=q.get(vt.__renderTarget),Vn=q.get(Sn.__renderTarget);F.bindFramebuffer(H.READ_FRAMEBUFFER,dn.__webglFramebuffer),F.bindFramebuffer(H.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Ln=0;Ln<re;Ln++)zt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.get(C).__webglTexture,I,k+Ln),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.get(ee).__webglTexture,W,Se+Ln)),H.blitFramebuffer(ce,ie,Q,te,le,he,Q,te,H.DEPTH_BUFFER_BIT,H.NEAREST);F.bindFramebuffer(H.READ_FRAMEBUFFER,null),F.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(I!==0||C.isRenderTargetTexture||q.has(C)){let vt=q.get(C),Sn=q.get(ee);F.bindFramebuffer(H.READ_FRAMEBUFFER,ps),F.bindFramebuffer(H.DRAW_FRAMEBUFFER,hl);for(let dn=0;dn<re;dn++)zt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,I,k+dn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,I),Nt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Sn.__webglTexture,W,Se+dn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Sn.__webglTexture,W),I!==0?H.blitFramebuffer(ce,ie,Q,te,le,he,Q,te,H.COLOR_BUFFER_BIT,H.NEAREST):Nt?H.copyTexSubImage3D(ze,W,le,he,Se+dn,ce,ie,Q,te):H.copyTexSubImage2D(ze,W,le,he,ce,ie,Q,te);F.bindFramebuffer(H.READ_FRAMEBUFFER,null),F.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Nt?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(ze,W,le,he,Se,Q,te,re,ge,ye,Ce.data):ee.isCompressedArrayTexture?H.compressedTexSubImage3D(ze,W,le,he,Se,Q,te,re,ge,Ce.data):H.texSubImage3D(ze,W,le,he,Se,Q,te,re,ge,ye,Ce):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,W,le,he,Q,te,ge,ye,Ce.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,W,le,he,Ce.width,Ce.height,ge,Ce.data):H.texSubImage2D(H.TEXTURE_2D,W,le,he,Q,te,ge,ye,Ce);H.pixelStorei(H.UNPACK_ROW_LENGTH,Qe),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),H.pixelStorei(H.UNPACK_SKIP_PIXELS,be),H.pixelStorei(H.UNPACK_SKIP_ROWS,lt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,wt),W===0&&ee.generateMipmaps&&H.generateMipmap(ze),F.unbindTexture()},this.initRenderTarget=function(C){q.get(C).__webglFramebuffer===void 0&&K.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?K.setTextureCube(C,0):C.isData3DTexture?K.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?K.setTexture2DArray(C,0):K.setTexture2D(C,0),F.unbindTexture()},this.resetState=function(){w=0,S=0,D=null,F.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};for(let r of["standard","physical"])xn[r].fragmentShader=xn[r].fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 vd = normalize( vViewPosition ); float nv = dot( normal, vd ); if ( nv < .11 ) normal = normalize( normal + vd * ( .11 - nv ) ); }`).replace("#include <clearcoat_normal_fragment_begin>",`#ifdef USE_CLEARCOAT
 vec3 clearcoatNormal = normal;
#endif`);var Kt=(r=0,e=0,t=0)=>new P(r,e,t),mr=r=>new He(r),zi=Bi.clamp,fr=Math.PI,Ud=Kt(0,-1,0),mt=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),ls=null;async function Bd(r="/models/bunny.bin"){if(ls)return ls;let e=window.BUNNY?Uint8Array.from(atob(window.BUNNY),l=>l.charCodeAt(0)).buffer:await(await fetch(r)).arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),i=4+t,s=(l,h)=>new h(e,i+n.at[l][0],n.at[l][1]),a=s("pos",Int16Array),o=new Float32Array(a.length);for(let l=0;l<a.length;l++)o[l]=a[l]/32767*n.scale;let c=new rt;return c.setAttribute("position",new St(o,3)),c.setAttribute("normal",new St(s("nor",Int8Array),4,!0)),c.setAttribute("skinIndex",new St(s("si",Uint8Array),4)),c.setAttribute("skinWeight",new St(s("sw",Uint8Array),4,!0)),c.setAttribute("aMask",new St(s("mask",Uint8Array),4,!0)),c.setIndex(new St(s("idx",Uint16Array),1)),ls={g:c,meta:n}}function Nd(r,e){let t=ls.meta.face,n=(a,o)=>{let c=zi((a-t.x0)/(t.x1-t.x0),0,.999)*(t.nx-1),l=zi((o-t.y0)/(t.y1-t.y0),0,.999)*(t.ny-1),h=c|0,d=l|0,u=c-h,p=l-d,m=(_,f)=>t.z[f*t.nx+_];return(m(h,d)*(1-u)+m(h+1,d)*u)*(1-p)+(m(h,d+1)*(1-u)+m(h+1,d+1)*u)*p},i=.03,s=Kt(-(n(r+i,e)-n(r-i,e))/(2*i),-(n(r,e+i)-n(r,e-i))/(2*i),1).normalize();return{p:Kt(r,e,n(r,e)),n:s}}var uh=1024,zd=824;function vm(r,e){let t=ls.meta.face,n=uh/(t.x1-t.x0),i=l=>(l-t.x0)*n,s=l=>(t.y1-l)*n;r.globalCompositeOperation="source-over",r.fillStyle="#000",r.fillRect(0,0,uh,zd),r.globalCompositeOperation="lighter",r.lineCap=r.lineJoin="round";let a=(l,h=.02,d="#f00")=>{r.strokeStyle=d,r.lineWidth=h*n,r.beginPath(),r.moveTo(i(l[0][0]),s(l[0][1]));for(let u=1;u<l.length;u+=2)r.quadraticCurveTo(i(l[u][0]),s(l[u][1]),i(l[u+1][0]),s(l[u+1][1]));r.stroke()};for(let l of[-1,1]){let h=i(l*.475),d=s(1.125),u=r.createRadialGradient(0,0,0,0,0,1),p=e.blush;u.addColorStop(0,`rgba(0,255,0,${p})`),u.addColorStop(.45,`rgba(0,255,0,${p*.72})`),u.addColorStop(1,"rgba(0,255,0,0)"),r.save(),r.translate(h,d),r.scale(.165*n,.105*n),r.fillStyle=u,r.fillRect(-1,-1,2,2),r.restore();let m=l*.325,_=1.29,f=e.eyes==="wink"?l<0?"happy":"open":e.eyes;if(f==="happy"&&a([[m-.088,_-.028],[m,_+.125],[m+.088,_-.028]],.027),f==="closed"&&a([[m-.088,_+.015],[m,_-.085],[m+.088,_+.015]],.025),f==="tight"&&a([[m-l*.07,_+.055],[m+l*0,_+.02],[m+l*.065,_],[m+l*0,_-.02],[m-l*.07,_-.055]],.026),e.lash&&f!=="tight"){let v=f==="open"||f==="sad"?[[.088,.084,.136,.116],[.104,.038,.154,.058]]:f==="closed"?[[.082,.012,.124,-.006],[.06,-.016,.094,-.046]]:[[.084,-.018,.124,.004],[.074,.012,.112,.042]];for(let[g,y,x,T]of v)a([[m+l*g,_+y],[m+l*(g+x)/2,_+(y+T)/2-.004],[m+l*x,_+T]],.015)}e.brow==="sad"&&a([[m+l*.1,_+.185],[m+l*.015,_+.235],[m-l*.065,_+.255]],.02),e.brow==="up"&&a([[m-.055,_+.22],[m,_+.25],[m+.055,_+.22]],.017)}let o=e.mouth,c=l=>{r.fillStyle="#00f",r.beginPath(),l(),r.closePath(),r.fill()};if((o==="smile"||o==="open")&&a([[0,1.19],[0,1.165],[0,1.142]],.015),o==="smile"&&a([[-.078,1.14],[-.062,1.088],[-.018,1.112],[-.006,1.12],[0,1.142],[.006,1.12],[.018,1.112],[.062,1.088],[.078,1.14]],.018),o==="open"||o==="big"){let l=o==="big"?.115:.088,h=o==="big"?.17:.125,d=1.138,u=()=>{r.moveTo(i(-l),s(d)),r.quadraticCurveTo(i(0),s(d-.026),i(l),s(d)),r.bezierCurveTo(i(l*1.05),s(d-h*.9),i(l*.5),s(d-h),i(0),s(d-h)),r.bezierCurveTo(i(-l*.5),s(d-h),i(-l*1.05),s(d-h*.9),i(-l),s(d))};c(u),r.save(),r.beginPath(),u(),r.clip(),r.fillStyle="#0f0",r.beginPath(),r.ellipse(i(0),s(d-h*.98),l*.72*n,h*.46*n,0,0,7),r.fill(),r.restore(),a([[-l,d],[0,d-.026],[l,d]],.014)}o==="kiss"&&(r.fillStyle="#00f",r.beginPath(),r.ellipse(i(0),s(1.115),.026*n,.03*n,0,0,7),r.fill()),o==="o"&&(r.fillStyle="#00f",r.beginPath(),r.ellipse(i(0),s(1.095),.042*n,.052*n,0,0,7),r.fill()),o==="sad"&&a([[-.062,1.078],[-.03,1.128],[0,1.126],[.03,1.128],[.062,1.078]],.018),o==="cry"&&c(()=>{r.moveTo(i(-.1),s(1.02)),r.bezierCurveTo(i(-.1),s(1.16),i(.1),s(1.16),i(.1),s(1.02)),r.quadraticCurveTo(i(0),s(1.055),i(-.1),s(1.02))})}var kd=qe.lights_physical_pars_fragment.replace(`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;`,`float rawNL = dot( geometryNormal, directLight.direction ); float dotNL = saturate( rawNL ); float wr = saturate( ( rawNL + .45 ) / 1.45 );
	vec3 irradiance = dotNL * directLight.color; vec3 softIrr = mix( vec3( dotNL ), vec3( wr, mix( wr * wr, wr, .80 ), mix( wr * wr, wr, .74 ) ), .8 ) * directLight.color;`).replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += softIrr * BRDF_Lambert( material.diffuseColor );");kd.split("softIrr").length!==3&&console.warn("\u041C'\u044F\u043A\u0435 \u0441\u0432\u0456\u0442\u043B\u043E \u043D\u0435 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u043B\u043E\u0441\u044F");function ph(r){r.fragmentShader=r.fragmentShader.replace("#include <lights_physical_pars_fragment>",kd)}var dh=!1,Gd=r=>{dh=r};function fh(r){r.fragmentShader=r.fragmentShader.replace("#include <gradientmap_pars_fragment>","vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) { float d = dot( normal, lightDirection ), w = fwidth( d ) * .8 + .004; return mix( vec3( .12, -.22, -.06 ), vec3( 1. ), smoothstep( -w, w, d - .02 ) ); }")}function _m(r){let e=dh?new rr:new Zt({roughness:.68,sheen:.55,sheenRoughness:.42,sheenColor:mr("#fff"),envMapIntensity:.85});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=`attribute vec4 aMask; varying vec4 vM; varying vec3 vB, vBN; uniform float uPat;
`+t.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vM = aMask; vB = position; vBN = normal;
      float cl = uPat < 0. ? 0. : (1. - smoothstep(.44, .52, aMask.w)) * smoothstep(.27, .33, position.y) * (1. - smoothstep(.55, .63, aMask.z) * smoothstep(.45, .55, aMask.y)) * smoothstep(.22, .27, length(position - vec3(0., .40, -.60))); transformed += normal * cl * .02;`),dh?fh(t):ph(t),t.fragmentShader=`varying vec4 vM; varying vec3 vB, vBN; uniform float uPat, uFlush; uniform vec3 uCol, uSoft, uEar, uTop, uTop2, uBlush; uniform sampler2D uFace; uniform vec4 uRect;
      float ed(float a, float x){ float w = max(fwidth(x), .0015); return smoothstep(a - w, a + w, x); }
      float hrt(vec2 p){ p.x = abs(p.x); p.y += .55; if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .3535; vec2 q = p - vec2(0., 1.); vec2 r = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(q, q), dot(r, r))) * sign(p.x - p.y); }
`+t.fragmentShader.replace("#include <color_fragment>",`
      vec3 col = uCol; float head = smoothstep(.44, .56, vM.w), fr = smoothstep(-.1, .5, vBN.z), arm = vB.y < 1.4 ? ed(.5, vM.y) * (1. - head) : 0.;
      float muz = smoothstep(.36, .16, length((vB.xy - vec2(0., 1.10)) * vec2(.82, 1.25))) * fr * head, tum = smoothstep(.40, .22, length((vB.xy - vec2(0., .50)) * vec2(1.05, .85))) * fr * (1. - head) * (1. - (vB.y < 1.4 ? smoothstep(.42, .5, vM.y) : 0.));
      col = mix(col, uSoft, max(muz, tum));
      col = mix(col, uEar, smoothstep(.40, .62, vM.y) * step(1.7, vB.y));
      { vec2 q = vec2(abs(vB.x) - .275, vB.z - .13); float pad = min(length(q * vec2(1., .8)) - .085, min(length(q - vec2(0., .205)) - .038, length(vec2(abs(q.x) - .085, q.y - .165)) - .034)); float under = smoothstep(-.55, -.8, vBN.y) * step(vB.y, .12) * step(.05, abs(vB.x)); col = mix(col, uEar, under * (1. - smoothstep(-.008, .008, pad))); }
      vec2 fuv = (vB.xy - uRect.xy) / uRect.zw; vec3 fm = texture2D(uFace, fuv).rgb * step(0., vBN.z) * step(.5, vM.w) * step(0., fuv.x) * step(fuv.x, 1.) * step(0., fuv.y) * step(fuv.y, 1.) * smoothstep(.0, .25, vBN.z);
      col = mix(col, uBlush, fm.g * (1. - fm.b) * .8);
      col = mix(col, uBlush, uFlush * head * smoothstep(1.5, 1.0, vB.y) * .22);
      float cloth = 0.;
      if (uPat > -.5) {
        cloth = (1. - ed(.49, vM.w)) * max(ed(.305, vB.y), arm) * (1. - arm * ed(.60, vM.z)) * ed(.235, length(vB - vec3(0., .40, -.60))); vec3 k = uTop; float along = arm > .5 ? vM.z * .62 : vB.y, front = step(0., vBN.z) * (1. - arm);
        if (uPat > .5 && uPat < 1.5) { float q = abs(fract(along * 7.2) - .5); k = mix(uTop, uTop2, ed(.25, q)); }
        if (uPat > 1.5 && uPat < 2.5) k = mix(uTop, uTop2, (1. - ed(0., hrt((vB.xy - vec2(0., .60)) / .17))) * front);
        if (uPat > 2.5 && uPat < 3.5) { float v = (vB.y - .50) * .62 - abs(vB.x); k = mix(uTop, uTop2, ed(0., v) * front); k = mix(k, uTop * .6, (1. - ed(.013, min(length(vB.xy - vec2(0., .60)), length(vB.xy - vec2(0., .70))))) * front); }
        if (uPat > 3.5) { vec2 q = vec2(atan(vB.x, vB.z) * 3.2, along * 7.5); q.x += .5 * mod(floor(q.y), 2.); k = mix(uTop, uTop2, 1. - ed(.19, length(fract(q) - .5))); }
        float hem = max(smoothstep(.365, .355, vB.y) * (1. - arm), smoothstep(.535, .545, vM.z) * arm); k *= mix(1., .88 + .1 * sin(atan(vB.x, vB.z) * 70.), hem * (1. - arm)); k *= mix(1., .9, hem); k *= 1. - .16 * smoothstep(.03, .0, abs(vM.y - .5)) * step(vB.y, 1.2);
        col = mix(col, k, cloth); }
      float edge = uPat > -.5 ? smoothstep(.27, .30, vB.y) * (1. - smoothstep(.30, .33, vB.y)) * (1. - head) * (1. - arm) + (1. - head) * arm * smoothstep(.60, .605, vM.z) * (1. - smoothstep(.62, .68, vM.z)) : 0.; col *= 1. - edge * .22 * (1. - cloth);
      col *= mix(vec3(.74, .50, .50), vec3(1.), smoothstep(.05, .92, vM.x));
      col = mix(col, vec3(.42, .035, .10), fm.b * (1. - fm.g)); col = mix(col, vec3(.93, .27, .36), fm.b * fm.g); col = mix(col, vec3(.10, .03, .045), fm.r);
      diffuseColor.rgb = col;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .92, cloth);`)},e}var ym=r=>new Ht({uniforms:r,vertexShader:"varying vec3 p; varying vec3 n; void main(){ p = position; n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 p; varying vec3 n; uniform vec2 uLook; uniform float uWet, uGain; float bl(vec2 q, float r){ float d = length(q) - r, w = fwidth(d) * 1.2; return 1. - smoothstep(-w, w, d); }
    void main(){ vec2 q = p.xy; vec3 c = mix(vec3(.030, .010, .014), vec3(.33, .115, .085), smoothstep(.35, -.95, q.y) * smoothstep(1.05, .2, length(q * vec2(1.05, .95) + vec2(0., .12)))); c = mix(c, vec3(.62, .30, .20), smoothstep(.62, .0, length((q - vec2(0., -.62)) * vec2(.95, 1.7))) * .55);
      vec2 h = q - uLook * .16; c = mix(c, vec3(1.), bl((h - vec2(-.30, .40)) * vec2(1., .88), .30)); c = mix(c, vec3(1.), bl(h - vec2(.36, -.20), .125) * .95); c = mix(c, vec3(1.), bl(h - vec2(.12, .62), .07) * .8);
      c += uWet * vec3(.55, .75, .95) * smoothstep(-.35, -.8, q.y) * .55; c += vec3(.25, .2, .24) * pow(max(0., 1. - abs(n.z)), 3.) * .5; gl_FragColor = vec4(c * uGain, 1.); }`}),Fd=new yt(1,40,28),Od=(r,e)=>new Zt({color:r,roughness:.25,clearcoat:1,clearcoatRoughness:.1,...e}),xm={milk:{col:"#fffaf4",soft:"#ffffff",ear:"#ffb3c1",blush:"#ff6f8c",nose:"#ff7f98",lash:1},cocoa:{col:"#b98362",soft:"#ffeedd",ear:"#f3b3a4",blush:"#ff5f5c",nose:"#8d3f3a",lash:0}},tl={hands:[[-.64,.43,.22],[.64,.43,.22]],head:[0,0,0],lean:[0,0],ears:[[0,0,0],[0,0,0]],sit:0,face:{},move:"",at:[0,0,0],turn:0,look:1};function mh(r,{shadow:e=!0}={}){let t=xm[r],{g:n,meta:i}=ls,s=i.joints,a={},o=document.createElement("canvas");o.width=uh,o.height=zd;let c=o.getContext("2d"),l=new Qi(o);l.colorSpace=vi,l.anisotropy=4;let h=i.face;Object.assign(a,{uPat:{value:-1},uFlush:{value:0},uCol:{value:mr(t.col)},uSoft:{value:mr(t.soft)},uEar:{value:mr(t.ear)},uBlush:{value:mr(t.blush)},uTop:{value:mr("#fff")},uTop2:{value:mr("#fff")},uFace:{value:l},uRect:{value:new tt(h.x0,h.y0,h.x1-h.x0,h.y1-h.y0)}});let d=new Ki(n,_m(a));d.castShadow=e,d.receiveShadow=!0,d.frustumCulled=!1;let u=Array.from({length:15},()=>new $i),p=new Ze,m=new $i,_=Kt(...i.earAxis),f=(G,J,Z,se,oe)=>(G.position.set(Z,se,oe),J.add(G),G);f(u[0],m,0,.2,0),f(u[1],u[0],0,s.neck[1]-.2,0);for(let[G,J]of[[-1,2],[1,5]]){let Z=f(u[J],u[1],G*s.ear[0],s.ear[1]-s.neck[1],s.ear[2]);Z.quaternion.setFromUnitVectors(Kt(0,1,0),Kt(_.x*G,_.y,_.z)),f(u[J+1],Z,0,.34,0),f(u[J+2],u[J+1],0,.32,0)}let v=[],g=Kt(...s.paw).sub(Kt(...s.arm)).length();for(let[G,J]of[[-1,8],[1,9]]){let Z=f(u[J],u[0],G*s.arm[0],s.arm[1]-.2,s.arm[2]);Z.quaternion.setFromUnitVectors(Ud,Kt((s.paw[0]-s.arm[0])*G,s.paw[1]-s.arm[1],s.paw[2]-s.arm[2]).normalize()),v.push(Z.quaternion.clone()),f(u[J+5],u[0],G*s.arm[0],s.arm[1]-.2,s.arm[2]).quaternion.copy(Z.quaternion)}for(let[G,J]of[[-1,10],[1,11]])f(u[J],m,G*s.hip[0],s.hip[1],s.hip[2]);f(u[12],u[0],0,s.tail[1]-.2,s.tail[2]);let y=[2,5].map(G=>u[G].quaternion.clone());p.add(m,d),p.updateMatrixWorld(!0),d.bind(new ks([...u,m]),new Ve);let x=u[1],T=(G,J,Z,se=0)=>{let{p:oe,n:Pe}=Nd(J,Z);return G.position.copy(oe).addScaledVector(Pe,se).sub(Kt(0,s.neck[1],0)),G.quaternion.setFromUnitVectors(Kt(0,0,1),Pe),x.add(G),G},w=[0,1].map(()=>({uLook:{value:new me},uWet:{value:0},uGain:{value:1}})),S=[-1,1].map((G,J)=>{let Z=new Ze,se=new et(Fd,ym(w[J]));return Z.add(se),Z.userData.r=[.108,.136,.046],se.scale.set(...Z.userData.r),T(Z,G*.325,1.29,-.004)}),D=new et(new yt(1,24,16),Od(t.nose,{roughness:.35}));D.scale.set(.046,.031,.03),T(D,0,1.215,.012);let N=Array.from({length:6},(G,J)=>{let Z=new et(Fd,Od("#bfeaff",{roughness:.05,transparent:!0,opacity:.92}));return Z.visible=!1,x.add(Z),Z.userData.p=J/6,Z}),L={...tl},V={},O="",j=[],U={head:Kt(),lean:[0,0],sit:0,y:0,vy:0,flush:0,hands:[Kt(...tl.hands[0]),Kt(...tl.hands[1])],ear:[0,1].map(()=>({a:[0,0,0],v:[0,0,0]})),at:Kt(),turn:0,gaze:new me,sq:1,vs:0},$=r==="milk"?0:3.7,Y=new Yt,pe=new vn,ue=Kt();function Ae(G){V={eyes:"open",mouth:"smile",blush:.62,brow:"",lash:t.lash,...G}}function Ie(G){let J=JSON.stringify([V,G]);J!==O&&(O=J,vm(c,{...V,eyes:G}),l.needsUpdate=!0,S.forEach((Z,se)=>Z.visible=G==="open"||G==="sad"||G==="wink"&&se===1))}return Ae({}),{root:p,bones:{body:u[0],head:x,earL:u[2],earR:u[5],armL:u[8],armR:u[9],pawL:u[8],pawR:u[9]},mesh:d,armL:g,neckY:s.neck[1],outfit({pat:G=-1,top:J="#fff",top2:Z="#fff",col:se,soft:oe}={}){a.uPat.value=G,a.uTop.value.set(J),a.uTop2.value.set(Z),a.uCol.value.set(se||t.col),a.uSoft.value.set(oe||t.soft),j.forEach(Pe=>Pe.removeFromParent()),j=[]},wear(G,J,Z,se,oe){return G.position.set(Z,se,oe),{head:x,body:u[0],earL:u[2],earR:u[5],armL:u[8],armR:u[9]}[J].add(G),j.push(G),G},onHead(G,J,Z,se=0){return T(G,J,Z,se),j.push(G),G},pose(G){L={...tl,...G},Ae(L.face),L.snap&&(U.at.set(...L.at),U.turn=L.turn)},get pose_(){return L},poke(){U.vs-=5,U.ear.forEach(G=>G.v[0]+=6)},tick(G,J,Z){let se=G+$,oe=L.snap?1e4:6.5,Pe=0,Ne=1+Math.sin(se*2.1)*.011,E=L.head[0]+Math.sin(se*.9)*.018,b=L.head[1]+Math.sin(se*.53)*.05,X=L.head[2]+Math.sin(se*.71)*.035,B=L.lean[0],M=L.lean[1]+Math.sin(se*1.05)*.012,R=V.eyes,z=[0,0],F=[0,0],ne=L.flush||0;if(L.move==="walk"){let Me=G*6.2+(r==="cocoa"?fr:0),Te=Math.sin(Me);Pe=Math.abs(Math.cos(Me))*.055,M+=Te*.055,X-=Te*.05,F=[Te*.62,-Te*.62],z=[-Te*.12,Te*.12],Ne+=Math.cos(Me*2)*.018}if(L.move==="jump"){let Me=(G*1.55+(r==="cocoa"?.5:0))%1,Te=zi((Me-.16)/.62,0,1);Pe=Math.sin(Te*fr)*.62,Ne=Me<.16?1-Math.sin(Me/.16*fr)*.13:Me>.78?1-Math.sin((Me-.78)/.22*fr)*.15:1+Math.sin(Te*fr)*.05,z=[Math.sin(G*19)*.05,-Math.sin(G*19)*.05],F=[-.35*Math.sin(Te*fr),-.35*Math.sin(Te*fr)]}if(L.move==="sob"){let Me=Math.sin(G*10.5);Ne+=Me*.009,E+=Me*.012+Math.max(0,Math.sin(G*1.1))*.06}if(L.move==="sway"){let Me=Math.sin(G*1.7+0);M+=Me*.05,X+=Me*.05,Pe=Math.abs(Me)*.012}if(L.move==="giggle"){let Me=Math.sin(G*13)*Math.max(0,Math.sin(G*.9));Ne+=Me*.012,E-=.03}if(L.kiss){let Me=Bi.smoothstep(Math.sin(G*1.25),-.15,.55);B+=L.kiss[0]*Me,M+=L.kiss[1]*Me,E+=L.kiss[2]*Me,b+=L.kiss[3]*Me,X+=L.kiss[4]*Me,ne+=Me*(L.kiss[5]||0),L.kiss[6]&&Me>.5&&(R=L.kiss[6])}let q=L.look&&Z?Z:{x:0,y:0};b+=q.x*.32*L.look,E+=-q.y*.2*L.look,U.gaze.x=mt(U.gaze.x,q.x,5,J),U.gaze.y=mt(U.gaze.y,q.y,5,J);let K=U.vy;U.vy=(Pe-U.y)/Math.max(J,.004),U.y=Pe;let de=zi((U.vy-K)*.9,-4,4);U.vs+=(-(U.sq-Ne)*190-U.vs*13)*J,U.sq+=U.vs*J,L.snap&&(U.sq=Ne,U.vs=0);let we=zi(U.sq,.72,1.2);U.sit=mt(U.sit,L.sit,oe,J),U.at.x=mt(U.at.x,L.at[0],oe*.8,J),U.at.y=mt(U.at.y,L.at[1],oe*.8,J),U.at.z=mt(U.at.z,L.at[2],oe*.8,J),U.turn=mt(U.turn,L.turn,oe*.8,J),p.position.copy(U.at),p.rotation.y=U.turn,m.position.y=.02+Pe-U.sit*.165,u[0].scale.set(1/Math.sqrt(we),we,1/Math.sqrt(we)),x.scale.set(Math.sqrt(we),1/we*(1+(we-1)*.35),Math.sqrt(we)),U.lean[0]=mt(U.lean[0],B,oe,J),U.lean[1]=mt(U.lean[1],M,oe,J),u[0].rotation.set(U.lean[0],0,U.lean[1]);let fe=U.head.clone();U.head.set(mt(U.head.x,E,oe,J),mt(U.head.y,b,oe,J),mt(U.head.z,X,oe,J)),x.rotation.set(U.head.x,U.head.y,U.head.z),[10,11].forEach((Me,Te)=>{let xe=Te?1:-1;u[Me].rotation.set(-U.sit*1.32+F[Te],U.sit*xe*.34,0),u[Me].position.set(xe*(s.hip[0]+U.sit*.05),s.hip[1]-U.sit*.1,s.hip[2]+U.sit*.3)}),u[12].rotation.y=Math.sin(G*9)*.12*(L.move==="jump"||L.move==="giggle"?2:.5);let _e=Math.max(0,Math.sin(se*.73)-.95)*7,Ue=(U.head.z-fe.z)/Math.max(J,.004),Oe=(U.head.x-fe.x)/Math.max(J,.004);U.ear.forEach((Me,Te)=>{let xe=Te?1:-1,De=[L.ears[Te][0]+Math.sin(se*1.3+Te)*.02+(Te?_e*Math.sin(G*34)*.16:0),L.ears[Te][1]+Math.sin(se*1.1+Te*2)*.025,L.ears[Te][2]],We=[de*-xe*0+Ue*xe*-0+Math.abs(de)*.5,de*2.2-Oe*1.6,de*1.1];L.snap&&(Me.a=De,Me.v=[0,0,0]);for(let ot=0;ot<3;ot++)Me.v[ot]+=((De[ot]-Me.a[ot])*85-Me.v[ot]*9.5+We[ot]*6)*J,Me.a[ot]=zi(Me.a[ot]+Me.v[ot]*J,De[ot]-.7,De[ot]+.7);let ft=Te?5:2,[Le,$e,Ye]=Me.a;Y.setFromEuler(pe.set($e*.5,0,-xe*Le*.55-Ue*.03)),u[ft].quaternion.copy(y[Te]).multiply(Y),u[ft+1].rotation.set($e*.28+Ye*.62,0,-xe*Le*.27-Ue*.04),u[ft+2].rotation.set($e*.22+Ye*.38,0,-xe*Le*.18-Ue*.05)}),[8,9].forEach((Me,Te)=>{let xe=L.hands[Te];U.hands[Te].lerp(ue.set(xe[0],xe[1]+z[Te],xe[2]+(L.move==="walk"?z[Te]*2:0)),1-Math.exp(-oe*1.5*J)),ue.copy(U.hands[Te]),ue.y-=.2,ue.sub(u[Me].position);let De=ue.length();Y.setFromUnitVectors(Ud,ue.normalize()),u[Me].quaternion.copy(Y),u[Me+5].quaternion.copy(v[Te]).slerp(Y,.5);let We=zi(De/g,.75,1.6);u[Me].scale.set(1,We,1)});let Je=Math.sin(se*1.17-2.2)>.994||Math.sin(se*1.17-2.04)>.9975?.1:1;Ie(R),S.forEach((Me,Te)=>{let xe=Me.userData.r,De=Me.children[0];De.scale.set(xe[0]*(L.eye||1),xe[1]*(L.eye||1)*mt(De.scale.y/xe[1]||1,Je,45,J),xe[2]),De.position.set(U.gaze.x*.018,U.gaze.y*.014,0),w[Te].uGain.value=Bi.smoothstep(De.scale.y/xe[1],.22,.6),w[Te].uLook.value.copy(U.gaze),w[Te].uWet.value=mt(w[Te].uWet.value,R==="sad"?1:0,4,J)}),U.flush=mt(U.flush,ne,4,J),a.uFlush.value=U.flush,N.forEach((Me,Te)=>{if(Me.visible=L.move==="sob",!Me.visible)return;let xe=(G*.62+Me.userData.p)%1,De=Te%2?1:-1,We=De*(.36+xe*.13),ft=1.2-Math.min(xe,.55)*.42,Le=Nd(zi(We,-.6,.6),ft);Me.position.copy(Le.p).addScaledVector(Le.n,.012+Math.max(0,xe-.55)*.5),Me.position.y-=s.neck[1]+Math.max(0,xe-.55)**2*3.4,Me.scale.setScalar(.036*Math.min(1,xe*7)),Me.scale.y*=1.35}),L.snap&&(L={...L,snap:0})},dispose(){l.dispose(),d.material.dispose(),d.skeleton.dispose(),S.forEach(G=>G.children[0].material.dispose())}}}var pt=(r=0,e=0,t=0)=>new P(r,e,t),it=r=>new He(r),Be=Math.random,Ge=Math.PI,Pt=Ge*2,$t=Bi.clamp,pa=Bi.smoothstep,Vd={morning:{base:"#ff8a72",metal:"#ffd79a",ground:"#a9d88c",rose:["#ff6f7d","#ffd2c4","#fff4ec"],acc:"#ff4d5e",key:"#fffaf4",ki:2.9,sky:"#ffffff",low:"#ffe9dc",hi:1.25,rim:"#fff0dc",ri:1.6,env:"#f2ece8",ei:.62,bulb:"#ffdf9e",fx:"petals",fc:"#ffc1c9",rib:"#ff6d7a"},sunset:{base:"#b8334a",metal:"#ffcf8a",ground:"#ffb27d",rose:["#ff5a4d","#ffb36b","#ffe0b8"],acc:"#f02c4c",key:"#fff1de",ki:2.9,sky:"#fff6ee",low:"#ffc9ae",hi:1.2,rim:"#ffb27a",ri:2.8,env:"#d9bcae",ei:.7,dark:1,bulb:"#ffd488",fx:"petals",fc:"#ffd9a8",rib:"#d81f45"},lavender:{base:"#8d63e6",metal:"#ffe0b8",ground:"#b79cf0",rose:["#9a6bea","#d9c2ff","#ffffff"],acc:"#8b46e0",key:"#fffafd",ki:2.8,sky:"#ffffff",low:"#eadffc",hi:1.3,rim:"#e6d2ff",ri:1.8,env:"#dfd8ea",ei:.62,bulb:"#ffe9c0",fx:"petals",fc:"#d6bcff",rib:"#9155e6"},night:{base:"#182052",metal:"#e8c98c",ground:"#2f7a72",rose:["#ff6d9a","#ffd0dd","#ffffff"],acc:"#ff4a83",key:"#fff9f3",ki:2.75,sky:"#e6ebff",low:"#8c93c8",hi:1.3,rim:"#8fb0ff",ri:3.4,env:"#767fae",ei:.75,bulb:"#ffc45e",fx:"fire",fc:"#ffe08a",dark:1,rib:"#ff5c8e"},sakura:{base:"#f7799f",metal:"#ffdcc0",ground:"#ffc2d3",rose:["#ff8fb1","#ffd3e0","#ffffff"],acc:"#f0427c",key:"#fffaf8",ki:2.8,sky:"#ffffff",low:"#ffe6ec",hi:1.35,rim:"#ffe0ea",ri:1.6,env:"#efe0e4",ei:.62,bulb:"#ffe2b8",fx:"petals",fc:"#ff9fbe",tree:1,rib:"#ff7ba2"},gold:{base:"#2a0612",metal:"#f1c37a",ground:"#9c1c40",rose:["#d3123f","#a30a2c","#e8395c"],acc:"#ff2f55",key:"#fff9f2",ki:2.95,sky:"#fff6f1",low:"#c98a9a",hi:1.35,rim:"#ffb890",ri:3.2,env:"#97807f",ei:.8,bulb:"#ffb84d",fx:"gold",fc:"#ffcf6b",dark:1,rib:"#c4123c"},hearts3d:{base:"#ff3d74",metal:"#ffe0b0",ground:"#ff9dba",rose:["#ff2f66","#ffb8cc","#ffffff"],acc:"#f5134f",key:"#fffaf8",ki:2.8,sky:"#ffffff",low:"#ffd9e3",hi:1.25,rim:"#ffd6e2",ri:2,env:"#ecc9d3",ei:.62,bulb:"#fff0c4",fx:"hearts",fc:"#ff3d74",rib:"#ff2560"},space3d:{base:"#2b1668",metal:"#bfe6ff",ground:"#8d74e8",rose:["#ff6fd0","#8fe3ff","#ffffff"],acc:"#ff4fb0",key:"#fff8f5",ki:2.75,sky:"#ebe4ff",low:"#a58cd8",hi:1.3,rim:"#ff9bf0",ri:3.4,env:"#8578b4",ei:.75,bulb:"#9fe8ff",fx:"stars",fc:"#fff",dark:1,planets:1,rib:"#e23fb4"}},nl={morning:{wall:"#ffd061",door:"#e2452c",trim:"#fff8ea",floor:"#e9a04a",rug:"#ffe9b8",arch:"#ff9d5c",pot:"#3f7fd1",in:"#fff0c4"},sunset:{wall:"#d4583c",door:"#5d1238",trim:"#ffe6cc",floor:"#8d2c2c",rug:"#ffc794",arch:"#7d1f3c",pot:"#f2b04a",in:"#ffd9a0"},lavender:{wall:"#c3b0f7",door:"#6a2fc9",trim:"#ffffff",floor:"#9a80de",rug:"#e9deff",arch:"#9a7be8",pot:"#f4c04e",in:"#fff2d6"},night:{wall:"#22348c",door:"#ffc53d",trim:"#dfe7ff",floor:"#121b52",rug:"#3d56c4",arch:"#1a2874",pot:"#e8557e",in:"#ffe2a0"},sakura:{wall:"#ffb3c6",door:"#d1265a",trim:"#ffffff",floor:"#f48aa8",rug:"#ffe0e8",arch:"#ff86a7",pot:"#5fae8a",in:"#fff1e2"},gold:{wall:"#15594a",door:"#e0a93f",trim:"#f6ecd2",floor:"#0a332a",rug:"#c89a45",arch:"#0f4337",pot:"#b52a4a",in:"#ffe6b0"},hearts3d:{wall:"#ff85a6",door:"#e01548",trim:"#fff3f6",floor:"#ea5580",rug:"#ffd2de",arch:"#ff5c88",pot:"#ffd15c",in:"#ffe9d8"},space3d:{wall:"#44249a",door:"#35c4e0",trim:"#e9e0ff",floor:"#1d0d55",rug:"#7b55dd",arch:"#321780",pot:"#ff6fc4",in:"#d7f6ff"}},_h=2.06,gr=1.98,ua=1.98,_i=.92,ln=(()=>{let r=new yt(1,56,44),e=r.attributes.position,t=r.attributes.normal,n=(s,a,o)=>(s*s+2.25*o*o+a*a-1)**3-s*s*a**3-.1125*o*o*a**3,i=pt();for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s).normalize();let a=0,o=1.6;for(let m=0;m<26;m++){let _=(a+o)/2;n(i.x*_,i.y*_,i.z*_)<0?a=_:o=_}i.multiplyScalar(a),e.setXYZ(s,i.x,i.y,i.z);let c=.004,l=(m,_,f)=>m*m+2.25*f*f+_*_-1-_*Math.cbrt(m*m+.1125*f*f+1e-5),h=l(i.x+c,i.y,i.z)-l(i.x-c,i.y,i.z),d=l(i.x,i.y+c,i.z)-l(i.x,i.y-c,i.z),u=l(i.x,i.y,i.z+c)-l(i.x,i.y,i.z-c),p=Math.hypot(h,d,u)||1;t.setXYZ(s,h/p,d/p,u/p)}return r.scale(.92,.92,1),r})();function Yd(r,e){let t=[],n=[],i=[];for(let a=0;a<=r;a++){let o=-Pt+17*Ge*a/r,c=Ge/2*Math.exp(-o/(8*Ge)),l=3.6*o%Pt,h=l<0?l+Pt:l,d=1-.5*(1.25*(1-h/Ge)**2-.25)**2;for(let u=0;u<=e;u++){let p=u/e,m=1.95653*p*p*(1.27689*p-1)**2*Math.sin(c),_=d*(p*Math.sin(c)+m*Math.cos(c));t.push(_*Math.sin(o),d*(p*Math.cos(c)-m*Math.sin(c)),_*Math.cos(o));let f=.42+.58*p*p;if(n.push(f,f,f),a<r&&u<e){let v=a*(e+1)+u,g=v+e+1;i.push(v,g,v+1,g,g+1,v+1)}}}let s=new rt;return s.setAttribute("position",new ke(t,3)),s.setAttribute("color",new ke(n,3)),s.setIndex(i),s.computeVertexNormals(),s.translate(0,-.12,0),s}var sl=(()=>{let r=new sn(1,1,6,8),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t)+.5,i=e.getX(t)*2,s=Math.sin(Math.pow(n,.8)*Ge)*.3;e.setXYZ(t,i*s,n,Math.abs(i)*s*.45-n*n*.28)}return r.computeVertexNormals(),r})(),al=(()=>{let r=new yt(1,12,8),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getZ(t);e.setXYZ(t,n*(1-.25*i),e.getY(t)*.1+(n*n+i*i)*.3,i*1.15)}return r.computeVertexNormals(),r})();function dt(r,e,t,n=.08,i=5){let s=new Kn(r,e,t,i*2,i*2,i*2),a=s.attributes.position,o=s.attributes.normal,c=pt(),l=pt(),h=r/2-n,d=e/2-n,u=t/2-n,p=(m,_,f)=>{let v=m/f;return Math.sign(v)*(Math.abs(v)>.001?1:0)*0+m};for(let m=0;m<a.count;m++){c.fromBufferAttribute(a,m);for(let[_,f,v]of[["x",h,r/2],["y",d,e/2],["z",u,t/2]]){let g=Math.abs(c[_])/v;c[_]=Math.sign(c[_])*(g>.999?v:g<.001?0:f+(v-f)*(1-Math.cos(g*Ge/2))*.98)}l.set($t(c.x,-h,h),$t(c.y,-d,d),$t(c.z,-u,u)),c.sub(l),c.lengthSq()>1e-9?c.normalize():c.fromBufferAttribute(o,m),o.setXYZ(m,c.x,c.y,c.z),a.setXYZ(m,l.x+c.x*n,l.y+c.y*n,l.z+c.z*n)}return s}var Rn=(r,e=72,t=0,n=Pt)=>new tr(r.map(i=>new me(i[0],i[1])),e,t,n),Mm=(r,e=64,t=10)=>{let n=new Gn(r.map(i=>pt(i[0],i[1])),!1,"centripetal");return Rn(n.getPoints(r.length*t).map(i=>[Math.max(0,i.x),i.y]),e)},fa=(r,e,t=40,n=!1)=>new ir(new Gn(r.map(i=>pt(...i)),n),t,e,10,n);function yh(r,e,t,n=0){let i=new Gn(r.map(h=>pt(...h))),s=48,a=[],o=[],c=pt(...e).normalize();for(let h=0;h<=s;h++){let d=i.getPoint(h/s),u=i.getTangent(h/s),p=c.clone().applyAxisAngle(u,n*h/s),m=typeof t=="function"?t(h/s):t;for(let _=0;_<=4;_++){let f=_/4*2-1;a.push(d.x+p.x*f*m/2,d.y+p.y*f*m/2,d.z+p.z*f*m/2)}if(h<s)for(let _=0;_<4;_++){let f=h*5+_;o.push(f,f+5,f+1,f+5,f+6,f+1)}}let l=new rt;return l.setAttribute("position",new ke(a,3)),l.setIndex(o),l.computeVertexNormals(),l}var on="dome",da="Unbounded",il="\u041F\u0456\u0434\u0435\u043C\u043E?",cl=(r,e)=>{let t=new rr({color:r});for(let n of["map","vertexColors","side","transparent","opacity","clippingPlanes"])e[n]!==void 0&&(t[n]=e[n]);return t.onBeforeCompile=fh,t},hn=()=>on==="kiss",ol={uRes:{value:new me(1,1)},uW:{value:3}},Sm=r=>new Ht({side:Wt,clipping:!0,clippingPlanes:r||null,uniforms:{uRes:ol.uRes,uW:ol.uW},vertexShader:`#include <common>
    #include <skinning_pars_vertex>
    #include <clipping_planes_pars_vertex>
    uniform vec2 uRes; uniform float uW;
    void main(){
      #include <beginnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <defaultnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      #include <project_vertex>
      #include <clipping_planes_vertex>
      vec2 d = transformedNormal.xy; float l = length(d); if (l > .0001) gl_Position.xy += d / l * uW * 2. / uRes * gl_Position.w; }`,fragmentShader:`#include <clipping_planes_pars_fragment>
    void main(){
      #include <clipping_planes_fragment>
      gl_FragColor = vec4(.045, .006, .026, 1.); }`});function Hd(r){let e=[];r.traverse(t=>{t.isMesh&&!t.userData.hull&&!t.userData.noLine&&!t.material.transparent&&!t.material.isShaderMaterial&&!t.material.isMeshBasicMaterial&&!t.material.vertexColors&&t.geometry!==al&&t.geometry!==sl&&t.geometry.type!=="CircleGeometry"&&t.geometry.type!=="PlaneGeometry"&&!(t.isInstancedMesh&&t.count>60)&&e.push(t)});for(let t of e){let n=Sm(t.material.clippingPlanes),i;t.isSkinnedMesh?(i=new Ki(t.geometry,n),i.bind(t.skeleton,t.bindMatrix),t.parent.add(i)):t.isInstancedMesh?(i=new zn(t.geometry,n,t.count),i.instanceMatrix=t.instanceMatrix,t.add(i)):(i=new et(t.geometry,n),t.add(i)),i.userData.hull=1,i.frustumCulled=!1}}var Fe=(r,e={})=>{if(hn())return cl(r,e);let t=new Zt({color:r,roughness:.7,sheen:.35,sheenRoughness:.5,sheenColor:it("#fff"),...e});return t.onBeforeCompile=ph,t},Rt=(r,e={})=>hn()?cl(r,e):new Zt({color:r,roughness:.22,clearcoat:1,clearcoatRoughness:.08,...e}),ll=(r,e={})=>hn()?cl(r,{side:Tt,...e}):new Zt({color:r,roughness:.42,sheen:1,sheenRoughness:.3,sheenColor:it(r).lerp(it("#fff"),.6),side:Tt,...e}),Gi=(r,e=.2)=>hn()?cl(r,{}):new Fi({color:r,metalness:1,roughness:e}),Vi=(r,e=3)=>new bt({color:it(r).multiplyScalar(e)}),ve=(r,e,t=0,n=0,i=0,s=1)=>{let a=new et(r,e);return a.position.set(t,n,i),a.castShadow=!!s,a.receiveShadow=!0,a},Qt=(r,e,t,n,i,s)=>ve(new yt(r,32,22),e,t,n,i,s),gt=(...r)=>{let e=new Ze;return r.length&&e.add(...r),e},rl=(r,e,t,n,i=0)=>(r.position.set(e,t,n),r.rotation.y=i,r);function Mn(r,e,t,n,i){let s=new zn(r,e,t),a=new ut;for(let o=0;o<t;o++)a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.setScalar(1),n(a,o),a.updateMatrix(),s.setMatrixAt(o,a.matrix),i&&s.setColorAt(o,it(i(o)));return s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s}var Zd=(r,e,t,n)=>{r.beginPath(),r.moveTo(e,t+n*.9),r.bezierCurveTo(e-n*1.35,t-n*.05,e-n*1.05,t-n,e-n*.48,t-n),r.bezierCurveTo(e-n*.18,t-n,e,t-n*.75,e,t-n*.55),r.bezierCurveTo(e,t-n*.75,e+n*.18,t-n,e+n*.48,t-n),r.bezierCurveTo(e+n*1.05,t-n,e+n*1.35,t-n*.05,e,t+n*.9),r.closePath()},ii=(r,e,t)=>{let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new Qi(n);return i.colorSpace=tn,i.anisotropy=8,i},Wd=(r,e)=>new Ht({side:r,transparent:!0,depthWrite:!1,blending:Co,blendSrc:Ro,blendDst:Po,uniforms:e,vertexShader:"varying vec3 n, v, p; void main(){ n = normalMatrix * normal; vec4 m = modelViewMatrix * vec4(position, 1.); v = -m.xyz; p = position; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, v, p; uniform vec3 uTint, uFogC; uniform float uFog, uShow, uBack, uPale, uFlat; uniform vec3 uDot;
    float hh(vec2 p){ p.x = abs(p.x); p.y += .55; if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .3535; vec2 q = p - vec2(0., 1.), r = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(q, q), dot(r, r))) * sign(p.x - p.y); }
    float band(float a, float c, float w, float s){ return smoothstep(w + s, w, abs(a - c)); }
    void main(){ vec3 N = normalize(n), D = normalize(v); float f = clamp(1. - abs(dot(N, D)), 0., 1.); float a = N.x / max(length(N.xz), .001);
      vec3 col = uTint * (pow(f, 3.2) * .62 + pow(f, 9.) * .5); float al = pow(f, 2.5) * .13;
      if (uBack < .5) { float yy = smoothstep(.35, 1.0, p.y) * (1. - smoothstep(2.35, 3.1, p.y)); float k = band(a, -.86, .035, .05) * .30 + band(a, -.765, .008, .015) * .16 + band(a, .90, .015, .05) * .16; col += vec3(1., .985, .96) * k * yy; float top = smoothstep(.10, .0, abs(length(vec2(N.x + .36, N.y - .74)) - .10) - .02) * step(2.2, p.y); col += vec3(1.) * top * .16; al += k * yy * .25; }
      if (uFlat > .5) { col = pow(col * .95, vec3(2.0)); al *= .7; }
      float fg = uFog * (uBack < .5 ? 1. : 0.); float ny = sin(p.x * 9. + sin(p.y * 7.) * 1.7) * sin(p.y * 8. + sin(p.z * 6.) * 1.9) * .5 + .5; vec3 fc = uFogC * (mix(.62, .90, uPale) + mix(.34, .16, uPale) * smoothstep(-.35, .95, N.y) - mix(.16, .09, uPale) * a + .05 * ny) + uFogC * pow(f, 2.2) * .55 + vec3(1., .62, .30) * .30 * smoothstep(1.1, .0, p.y); float fa = mix(.905, .975, pow(f, 1.3)); fa = mix(fa, .96, smoothstep(2.6, 3.8, p.y)); { float rr = length(p.xz); vec2 g = vec2(atan(p.x, p.z) * 5.73, p.y * 2.55 + max(0., p.y - 1.98) * .5); g.x += .5 * mod(floor(g.y), 2.); vec2 c = fract(g) - .5; c.x *= rr * .175 * 2.55; c.x /= .92; float ht = 1. - smoothstep(-.10, .10, hh(c / .20)); ht *= smoothstep(.55, 1.05, rr); fc = mix(fc, uDot * (.75 + .5 * smoothstep(-.2, .9, N.y) - .2 * a), ht * .85); }
      col = mix(col, fc * fa + col * .7, fg); al = mix(al, fa, fg);
      gl_FragColor = vec4(col * uShow, al * uShow);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Xd=(r=_h,e=26)=>{let t=[];for(let n=0;n<=8;n++)t.push([r,gr*n/8]);for(let n=1;n<=e;n++){let i=n/e*Ge/2;t.push([Math.max(1e-4,r*Math.cos(i)),gr+(ua+r-_h)*Math.sin(i)])}return t},ha=(r,e,t=1)=>(r.wear(e,"earL",.06*t,.06,.3),e.rotation.set(-.3,-.05,.42),e),bm=(()=>{let r=new yt(1,30,22),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),s=e.getZ(t),a=(n+1)/2,o=a*a*(3-2*a),c=.3+.78*o;e.setXYZ(t,(n+1)*.5,i*c*.5+o*.03,s*(.2+.16*o)-(s>0?.13*o*Math.exp(-((i/.42)**2)):0))}return r.computeVertexNormals(),r})();function ki(r,e=1){let t=ll(r,{sheen:.6,roughness:.5}),n=new Ze;for(let i of[-1,1]){let s=ve(bm,t);s.scale.set(.42,.42,.42),i<0&&(s.rotation.y=Ge),s.rotation.z=.16*(i<0,1);let a=ve(yh([[0,0,0],[i*.06,-.13,.03],[i*.15,-.27,.02]],[1,.2,0],o=>.07+o*.09,i*.3),t,i*.02,-.03,.02);n.add(s,a)}return n.add(ve(dt(.125,.15,.15,.055),t,0,0,.02)),n.scale.setScalar(e),n}function gh(r,e,t=1){let n=Fe(r,{roughness:.95}),i=new Ze,s=ve(new an(.43,.115,18,56),n);if(s.rotation.x=Ge/2,s.scale.set(1.04,.92,1.05),i.add(s),t){let a=ve(dt(.23,.52,.09,.042),n,.2,-.27,.46);a.rotation.set(-.12,.28,.12);let o=ve(dt(.235,.07,.095,.03),Fe(e),.222,-.44,.478);o.rotation.copy(a.rotation),i.add(a,o,Qt(.125,n,.16,-.02,.46))}return i}function jd(r,e){let t=Fe(r,{roughness:.5}),n=gt(ve(new $n(.27,.62,48),t,0,.28,0),Qt(.095,Fe(e,{roughness:.95}),0,.62,0));for(let i=0;i<3;i++){let s=ve(new an(.245-i*.078,.019,8,44),Fe(e),0,.055+i*.18,0);s.rotation.x=Ge/2,n.add(s)}return n}function Tm(){let r=Rt("#ffffff",{roughness:.35}),e=new Ze,t=new yn;t.moveTo(-.16,-.11),t.quadraticCurveTo(-.17,.12,-.12,.125),t.lineTo(.13,.125),t.quadraticCurveTo(.18,.12,.165,0),t.quadraticCurveTo(.15,-.13,.02,-.13),t.quadraticCurveTo(-.13,-.13,-.16,-.11);let n=new Qn(t,{depth:.05,bevelEnabled:!0,bevelSize:.035,bevelThickness:.02,bevelSegments:4,curveSegments:14}),i=new Qn(t,{depth:.09,bevelEnabled:!1,curveSegments:14});for(let[s,a]of[[-1,"#e8203f"],[1,"#1a8fe8"]]){let o=ve(n,r,s*.29,0,0),c=ve(i,Rt(a,{roughness:.08,emissive:a,emissiveIntensity:.12}),s*.29,0,0,0);o.scale.x=c.scale.x=-s,c.scale.multiplyScalar(.93),o.rotation.y=c.rotation.y=s*.3,e.add(o,c)}return e.add(ve(dt(.16,.06,.06,.025),r,0,.055,.045)),e}var vh={home:{a:{at:[0,0,-.12],sit:1,hands:[[-.46,.8,.86],[.46,.8,.86]],head:[.1,0,.1],ears:[[.12,0,0],[.35,.5,1.5]],face:{blush:1,brow:"up"},look:1,flush:.5},sa:1.34},date:{a:{at:[-.86,0,.18],turn:1.02,hands:[[-.45,.55,.45],[.18,.92,.6]],ears:[[.1,0,0],[.1,.25,.3]],face:{eyes:"closed",mouth:"kiss",blush:.85},look:0,kiss:[.17,0,-.05,0,0,.3]},b:{at:[.66,0,-.1],turn:-.1,hands:[[-.6,.44,.3],[.8,1.12,.34]],ears:[[.12,0,0],[.1,.1,.1]],face:{mouth:"open",blush:.8},look:.4,kiss:[0,-.05,0,.05,-.1,1,"happy"]}},propose:{a:{at:[.78,0,-.12],turn:-.46,hands:[[-.4,1,.74],[.4,1,.74]],ears:[[.05,0,0],[.05,0,0]],face:{mouth:"big",blush:1,brow:"up"},look:.25,move:"giggle",flush:.6,eye:1.08},b:{at:[-.8,0,.1],turn:.5,sit:.55,lean:[.02,0],hands:[[-.02,.58,.86],[.36,.58,.84]],head:[-.12,0,0],ears:[[.1,0,0],[.1,0,0]],face:{blush:.75},look:.25}},coffee:{a:{at:[-.75,.46,-.1],turn:.2,hands:[[-.42,.94,.92],[.32,.94,1]],ears:[[.1,0,0],[.2,.5,1.5]],face:{eyes:"happy",mouth:"smile",blush:.9},look:.3,move:"sway"},b:{at:[.75,.46,-.1],turn:-.2,hands:[[-.32,.94,1],[.42,.94,.92]],ears:[[.08,0,0],[.08,0,0]],face:{mouth:"open",blush:.7},look:.5,move:"sway"}},walk:{a:{at:[-.79,.66,.1],turn:.1,hands:[[-.66,.52,.22],[.7,.58,.16]],ears:[[.15,-.35,0],[.15,-.35,0]],face:{mouth:"open"},look:.4,move:"walk"},b:{at:[.79,.66,.1],turn:-.1,hands:[[-.7,.58,.16],[.66,.52,.22]],ears:[[.12,-.3,0],[.12,-.3,0]],face:{eyes:"happy",mouth:"smile"},look:.4,move:"walk"}},movie:{a:{at:[-.79,.5,.05],sit:1,turn:.06,hands:[[-.6,.5,.4],[.4,.72,.62]],ears:[[.1,0,0],[.1,0,0]],face:{mouth:"open"},look:.2},b:{at:[.79,.5,.05],sit:1,turn:-.06,hands:[[-.5,.72,.6],[.6,.5,.4]],ears:[[.1,0,0],[.2,.5,1.5]],face:{mouth:"big"},look:.2,move:"giggle"}},birthday:{a:{at:[-.86,0,-.14],turn:.14,hands:[[-.84,1.36,.2],[.8,1.3,.28]],ears:[[.3,0,0],[.3,0,0]],face:{mouth:"big",blush:.8},look:.4,move:"sway"},b:{at:[.86,0,-.14],turn:-.14,hands:[[-.26,.84,.66],[.26,.84,.66]],ears:[[.3,0,0],[.3,0,0]],face:{eyes:"happy",mouth:"open",blush:.8},look:.4,move:"giggle"}}},wm={at:[.42,0,2.02],turn:-.1,hands:[[-.52,1.02,.52],[.3,.62,.56]],lean:[.02,-.1],head:[.06,0,-.16],ears:[[.12,0,0],[.35,.5,1.5]],face:{blush:1,brow:"up"},look:1,flush:.5},qd={sit:0,hands:[[-.86,1.42,.15],[.86,1.42,.15]],ears:[[.1,0,0],[.1,0,0]],face:{eyes:"happy",mouth:"big",blush:.9},move:"jump",look:0},Em={at:[0,0,.05],sit:1,hands:[[-.34,.66,.66],[.34,.66,.66]],head:[.16,0,.04],ears:[[1.95,.1,0],[1.95,.1,0]],face:{eyes:"sad",mouth:"sad",brow:"sad",blush:.5},move:"sob",look:.25};function Am(r,e,t,n,i){let s=new Ze,a=[],o=[],c=r==="date"||r==="propose",l=null,h=0,d=(...g)=>s.add(...g),u=Yd(i?110:170,6),p=(g,y,x=e.rose)=>Mn(u,Fe("#fff",{vertexColors:!0,roughness:.55,side:Tt}),g,y,T=>x[T%x.length]),m=(g,y,x=hn()?"#3fae62":e.dark?"#2f7a4a":"#5aa85c")=>Mn(sl,Fe(x,{side:Tt,roughness:.6}),g,y),_=(g,y,x,T)=>(l=ve(ln,Rt(e.acc,{roughness:.16,emissive:e.acc,emissiveIntensity:e.dark?.22:.1}),g,y,x),l.userData.s=T,l.scale.setScalar(T),s.add(l),a.push(w=>{let S=Math.pow(Math.max(0,Math.sin(w*4.4)),6)*.1+Math.pow(Math.max(0,Math.sin(w*4.4-.9)),6)*.055;l.scale.setScalar(T*(1+S)),l.rotation.y=Math.sin(w*.8)*.35,l.position.y=y+Math.sin(w*1.2)*.035}),l),f=(g,y,x=.5)=>{let T=Array.from({length:g},(w,S)=>[x+(Pt-x*2)*(S+.5)/g+(Be()-.5)*.08,y+(Be()-.5)*.16,.17+Be()*.11]);d(p(g,(w,S)=>{let[D,N,L]=T[S];w.position.set(Math.sin(D)*N,.02+L*.25,Math.cos(D)*N),w.rotation.set(Math.cos(D)*.55,Be()*6,-Math.sin(D)*.55),w.scale.setScalar(L)}),m(g*2,(w,S)=>{let[D,N]=T[S>>1],L=D+(S%2?.13:-.13);w.position.set(Math.sin(L)*N,0,Math.cos(L)*N),w.rotation.set(0,L+(Be()-.5)*1.6,0),w.rotateX(.75),w.scale.setScalar(.36+Be()*.14)}))},v=(g,y)=>d(Mn(al,Fe("#fff",{side:Tt}),g,x=>{let T=Be()*Pt,w=Math.sqrt(Be())*y;x.position.set(Math.sin(T)*w,.035,Math.cos(T)*w),x.rotation.set((Be()-.5)*.5,Be()*6,(Be()-.5)*.5),x.scale.setScalar(.055+Be()*.03)},x=>e.rose[x%e.rose.length]));if(r==="home"){let g=ve(ln,Fe(e.acc,{roughness:.5,sheen:1,sheenColor:it("#ff9fb4")}),0,.74,.74);g.scale.setScalar(.56),g.rotation.x=-.08,o.push(g),d(g),a.push(y=>{g.scale.setScalar(.56*(1+Math.pow(Math.max(0,Math.sin(y*3.4)),8)*.045))}),f(i?16:26,1.68,.62),v(18,1.5),ha(t,ki(e.acc,.95))}if(c&&v(i?16:30,1.55),r==="date"){f(i?14:22,1.72,.75),_(.1,3.02,-.38,.4);let g=ve(fa([[0,0,0],[0,.1,0]],.012,2),Fe("#fff"),0,0,0,0);d(g);let y=pt(),x=[pt(),pt(),pt()],T=new Gn(x);a.push(()=>{n.bones.pawR.getWorldPosition(y),s.worldToLocal(y);let w=pt(0,-n.armL*n.bones.pawR.scale.y*.98,0).applyQuaternion(n.bones.pawR.getWorldQuaternion(new Yt)).applyQuaternion(s.getWorldQuaternion(new Yt).invert()).multiplyScalar(.92);x[0].copy(y).add(w),x[2].set(l.position.x,l.position.y-.36,l.position.z),x[1].lerpVectors(x[0],x[2],.45),x[1].x+=.1,x[1].y-=.05,g.geometry.dispose(),g.geometry=new ir(T,22,.011,6)}),t.outfit({pat:2,top:e.acc,top2:"#ffffff"}),ha(t,ki(e.acc,1)),n.outfit({pat:1,top:"#fff6ec",top2:e.dark?"#d8374f":"#2f4d8f"}),n.wear(ki(e.acc,.62),"body",0,.7,.47).rotation.x=-.25}if(r==="propose"){let g=i?30:52,y=L=>{let O=3.5+Ge*1.42,j=L*O;if(j<1.75)return[-1.42,.12+j];if(j>O-1.75)return[1.42,.12+O-j];let U=Ge-(j-1.75)/1.42;return[Math.cos(U)*1.42,.12+1.75+Math.sin(U)*1.42]},x=Array.from({length:g},(L,V)=>y((V+.5)/g));d(p(g,(L,V)=>{L.position.set(x[V][0]+(Be()-.5)*.1,x[V][1]+(Be()-.5)*.06,-.92+(Be()-.5)*.16),L.rotation.set(Ge/2-.25+(Be()-.5)*.6,0,(Be()-.5)*.9),L.scale.setScalar(.19+Be()*.09)}),m(g*2,(L,V)=>{let O=Be()*Pt,j=x[V>>1];L.position.set(j[0],j[1],-1.02),L.rotation.set(-.2,0,O),L.scale.setScalar(.34+Be()*.12)}));let T=Mn(new yt(.026,10,8),Vi(e.bulb,3.4),g,(L,V)=>{let O=x[V],j=V%2?.17:-.17,U=O[1]>1.87,$=U?Math.atan2(O[1]-1.87,O[0]):O[0]>0?0:Ge;L.position.set(O[0]+Math.cos($)*j,O[1]+Math.sin($)*j,-.74)});T.castShadow=!1,d(T),_(0,2.62,-.62,.34),n.outfit({pat:3,top:e.dark?"#33294d":"#2a2742",top2:"#ffffff"});let w=Fe("#a3123c",{roughness:.9,sheen:1,sheenColor:it("#ff8aa8")}),S=gt(ve(dt(.36,.15,.3,.05),w),ve(new an(.085,.017,14,40),Gi("#ffd27a",.12),0,.155,.02)),D=ve(dt(.36,.3,.09,.04),w,0,.2,-.17);D.rotation.x=-.25;let N=ve(new Ni(.062,0),new Zt({color:"#eafcff",roughness:0,clearcoat:1,emissive:"#c8f4ff",emissiveIntensity:1.5,flatShading:!0}),0,.275,.02);S.add(D,N),a.push(L=>{N.rotation.y=L*1.6,N.material.emissiveIntensity=1.2+Math.sin(L*5)*.7}),S.rotation.set(-.06,-.12,0),S.scale.setScalar(1.12),n.wear(S,"body",.2,.68,1),f(i?8:14,1.76,1.15),n.wear(ki(e.acc,.6),"body",0,.7,.46).rotation.x=-.25,t.outfit({pat:0,top:"#fff3f0"}),ha(t,ki("#ffffff",1))}if(r==="coffee"){let g=Rt("#fff8ef",{roughness:.28}),y=ve(Rn([[0,.1],[.7,.1],[.8,.13],[1.1,.42],[1.215,.62],[1.3,.82],[1.35,1],[1.385,1.18],[1.4,1.24],[1.37,1.27],[1.32,1.24],[1.24,.92],[1,.5],[0,.3]]),g),x=ve(fa([[1.3,1.02,0],[1.66,1.06,0],[1.8,.78,0],[1.62,.48,0],[1.16,.46,0]],.085,48),g),T=gt(y,x);T.rotation.y=-.42,d(T,ve(Rn([[0,.05],[.9,.05],[1.55,.1],[1.8,.19],[1.83,.165],[1.55,.055],[1,0],[0,0]]),Rt(e.acc,{roughness:.3}))),s.children.at(-1).userData.noLine=1;let w=new Gn([[1.1,.42],[1.215,.62],[1.3,.82],[1.35,1]].map(j=>pt(j[0]+.012,j[1]))),S=ve(new tr(w.getPoints(24).map(j=>new me(j.x,j.y)),40,-.3,.6),new Zt({transparent:!0,roughness:.3,clearcoat:1,map:ii(512,400,(j,U,$)=>{j.fillStyle=e.acc,Zd(j,U/2,$/2,120),j.fill()})}),0,0,0,0);d(S);let D=ve(new kn(1.31,60),Fe("#a5683f",{roughness:.35,map:ii(512,512,(j,U)=>{let $=j.createRadialGradient(256,256,40,256,256,256);$.addColorStop(0,"#fff3df"),$.addColorStop(.55,"#f4d6ae"),$.addColorStop(.8,"#d9a671"),$.addColorStop(1,"#a8703f"),j.fillStyle=$,j.fillRect(0,0,U,U)}),color:"#ffffff"}),0,1.1,0,0);D.rotation.x=-Ge/2,d(D),a.push(j=>D.position.y=1.1+Math.sin(j*1.7)*.008);let N=[Fe("#ffffff"),Fe("#ffc4d2")];[[-.02,.96],[-.98,.52],[1.02,.5],[.16,.7],[-.22,.74],[.98,-.52],[-.96,-.5]].forEach(([j,U],$)=>{let Y=ve(dt(.2,.17,.2,.065),N[$%2],j,1.16,U);d(Y),a.push(pe=>{Y.position.y=1.15+Math.sin(pe*1.7+$*1.3)*.018,Y.rotation.set(Math.sin(pe*.8+$)*.14,$,Math.cos(pe*.7+$)*.14)})});let L=ve(ln,Fe("#d99a56",{roughness:.85}),-1.12,.33,1.16);L.scale.set(.27,.27,.1),L.rotation.set(-.55,-.25,.2);let V=ve(ln,Rt("#ffd9e2",{roughness:.4}),0,.05,.28,0);V.scale.set(.8,.8,.95),L.add(V),d(L);let O=j=>gt(ve(Rn([[0,0],[.15,0],[.185,.03],[.185,.07],[.15,.11],[0,.13]]),Fe(j)),ve(new It(.165,.165,.05,30),Fe("#fff6ea"),0,-.02,0),ve(Rn([[0,-.13],[.14,-.12],[.185,-.08],[.185,-.05],[0,-.03]]),Fe(j)));d(rl(O(e.rose[0]),1.02,.27,1.22),rl(O("#fff0c9"),.7,.27,1.44)),ha(t,ki(e.acc,1)),n.wear(gh(e.acc,"#fff",0),"body",0,.74,0),h=1}if(r==="walk"){let g=new Ze,y=1.75;g.position.y=-.95,d(g);let x=[new wn(pt(0,1,0),.02)],T=ve(new yt(y,72,54),Fe(e.ground,{roughness:.95,clippingPlanes:x}));g.add(T),T.userData.noLine=1;let w=ve(new It(y+.006,y+.006,1.42,96,1,!0),Fe(e.dark?"#d9c39a":"#fff0d6",{roughness:.95}));w.scale.set(1,1,1),w.rotation.z=Ge/2;let S=new It(1,1,1.5,96,12,!0),D=S.attributes.position;for(let G=0;G<D.count;G++){let J=D.getY(G),Z=Math.atan2(D.getX(G),D.getZ(G)),se=Math.sqrt((y+.008)**2-J*J);D.setXYZ(G,J,Math.sin(Z)*se,Math.cos(Z)*se)}S.computeVertexNormals(),w.geometry.dispose(),w.geometry=S,w.rotation.z=0,w.material.side=Tt,w.material.clippingPlanes=x,w.userData.noLine=1,g.add(w);let N=[],L=(G,J,Z,se)=>{let oe=new Ze;oe.rotation.x=J,G.position.set(Z,Math.sqrt(y*y-Z*Z)-.03,0),G.rotation.z=-Math.asin($t(Z/y,-1,1))*.55,oe.add(G),g.add(oe),N.push([oe,G,J,se])},V=G=>Fe(G,{roughness:.9}),O=Fe("#8a5a42"),j=G=>gt(ve(new It(.05,.075,.5,14),O,0,.22,0),Qt(.34,V(G),0,.7,0),Qt(.22,V(G),.22,.55,.06),Qt(.23,V(G),-.2,.56,.02)),U=G=>gt(ve(new It(.05,.065,.3,12),O,0,.12,0),...[0,1,2].map(J=>ve(new $n(.36-J*.09,.42,26),V(G),0,.38+J*.23,0))),$=()=>gt(ve(new It(.022,.035,.95,12),Gi("#4a3a44",.4),0,.46,0),Qt(.095,Vi(e.bulb,e.dark?4:2),0,.99,0,0),ve(new $n(.13,.1,20),Gi("#4a3a44",.4),0,1.1,0)),Y=()=>{let G=gt(ve(dt(.52,.44,.44,.04),Fe("#fff3e6"),0,.2,0),ve(dt(.13,.22,.04,.02),Fe(e.acc),0,.1,.22)),J=ve(new $n(.46,.36,4),Fe(e.acc),0,.6,0);J.rotation.y=Ge/4,G.add(J);for(let Z of[-.16,.16])G.add(ve(dt(.09,.09,.03,.012),Vi("#ffd27a",e.dark?2.6:1.3),Z,.28,.22,0));return G},pe=e.tree?["#ffb3cb","#ff94b6","#ffd0de"]:e.dark?["#3f9b7c","#357f86","#58a86d"]:["#6fbe6a","#8fce78","#54a868"];for(let G=0;G<12;G++){let J=G%2?1:-1,Z=G/12*Pt,se=G%6;L(se===1?Y():se===4?$():se%2?U(pe[G%3]):j(pe[G%3]),Z,J*(1.1+(se===1?.06:Be()*.16)),se===4?.95:.95+Be()*.25)}for(let G=0;G<26;G++){let J=(G%2?1:-1)*(.84+Be()*.18),Z=e.rose[G%3],se=gt(...[0,1,2,3,4].map(oe=>Qt(.03,Fe(Z),Math.cos(oe*1.257)*.036,.05,Math.sin(oe*1.257)*.036,0)),Qt(.022,Fe("#ffd45e"),0,.062,0,0));L(se,Be()*Pt,J,1.1+Be()*.5)}let ue=0;a.push((G,J,Z)=>{ue-=J*.34,g.rotation.x=ue;for(let[se,oe,Pe,Ne]of N){let E=Math.cos(Pe+ue);oe.visible=E>.31,oe.scale.setScalar(Math.max(.001,Ne*pa(E,.3,.62)))}});let Ae=Fe("#ffffff",{roughness:1,emissive:"#ffffff",emissiveIntensity:e.dark?.03:.12}),Ie=Array.from({length:30},(G,J)=>{let Z=J/30*Pt;return[Math.sin(Z)*(1.62+J%3*.1),Math.cos(Z)*(1.62+J%3*.1),.22+Be()*.13]});d(Mn(new yt(1,20,14),Ae,30,(G,J)=>{G.position.set(Ie[J][0],.03,Ie[J][1]),G.scale.set(Ie[J][2]*1.15,Ie[J][2]*.85,Ie[J][2])})),t.outfit({pat:0,top:e.dark?"#ffe3a8":"#ffd66b"}),t.wear(gh(e.acc,"#fff"),"body",0,.74,0),n.outfit({pat:1,top:"#ffffff",top2:e.acc}),n.wear(gh("#fff3e4",e.acc),"body",0,.74,0)}if(r==="movie"){let g=Fe(e.dark?"#b3173f":"#d8274f",{roughness:.85,sheen:1,sheenColor:it("#ff9db4")}),y=gt(ve(dt(2.75,.42,1.28,.14),g,0,.29,-.05),ve(dt(1.24,.24,1.12,.11),g,-.64,.52,.04),ve(dt(1.24,.24,1.12,.11),g,.64,.52,.04),ve(dt(2.85,1.22,.36,.17),g,0,.84,-.76),ve(dt(.34,.72,1.24,.15),g,-1.46,.52,-.02),ve(dt(.34,.72,1.24,.15),g,1.46,.52,-.02));for(let G of[-1.35,1.35])for(let J of[-.6,.45])y.add(ve(new It(.05,.035,.14,14),Gi(e.metal),G,.05,J));d(y);let x=.36,T=new Ze;T.add(ve(Rn([[0,0],[.235,0],[.26,.02],[x,.62],[x+.012,.64],[x-.02,.64],[.23,.06],[0,.05]],48),Fe("#fff",{side:Tt,roughness:.5,map:ii(512,64,(G,J,Z)=>{for(let se=0;se<16;se++)G.fillStyle=se%2?"#fff8ee":e.acc,G.fillRect(se*32,0,32,Z)})})));let w=new Jr(1,2),S=w.attributes.position;for(let G=0;G<S.count;G++){let J=pt().fromBufferAttribute(S,G),Z=1+.28*Math.sin(J.x*5+1)*Math.sin(J.y*5)*Math.sin(J.z*5+2);S.setXYZ(G,J.x*Z,J.y*Z,J.z*Z)}w.computeVertexNormals();let D=()=>Fe("#fff",{roughness:.8}),N=G=>["#fff6d8","#ffeab0","#fffdf2"][G%3];T.add(Mn(w,D(),46,G=>{let J=Be()*Pt,Z=Math.sqrt(Be())*.29;G.position.set(Math.cos(J)*Z,.63+(1-(Z/.3)**2)*.15+Be()*.03,Math.sin(J)*Z),G.rotation.set(Be()*6,Be()*6,0),G.scale.setScalar(.072+Be()*.025)},N));let L=new zn(w,D(),7),V=new ut;L.frustumCulled=!1,L.castShadow=!0,T.add(L),a.push(G=>{for(let J=0;J<7;J++){let Z=(G*.55+J*.37)%1.6,se=$t(Z,0,1),oe=J*2.4;V.position.set(Math.cos(oe)*(.12+se*.3),.66+Math.sin(se*Ge)*(.55+J%3*.16),Math.sin(oe)*(.12+se*.26)),V.rotation.set(G*4+J,G*3,0),V.scale.setScalar(Z>1?1e-4:.078*Math.min(1,Math.sin(se*Ge)*4)),V.updateMatrix(),L.setMatrixAt(J,V.matrix)}L.instanceMatrix.needsUpdate=!0}),T.position.set(0,.56,.66),T.rotation.x=.06,d(T);let O=new Ze,j=ii(1024,360,(G,J,Z)=>{G.fillStyle="#2a0b18",G.fillRect(0,0,J,Z),G.font=`800 215px ${da}, Onest, sans-serif`,G.textAlign="center",G.textBaseline="middle",G.fillStyle="#ffe9bd",G.fillText("\u041A\u0406\u041D\u041E",J/2,Z/2+12)}),U=ve(new sn(2.05,.66),new bt({map:j,color:it("#fff").multiplyScalar(1.9)}),0,0,.085,0);O.add(ve(dt(2.3,.88,.14,.07),Rt(e.acc)),U);let $=30,Y=Mn(new yt(.032,12,8),new bt({color:"#fff"}),$,(G,J)=>{let Z=J/$*4|0,se=2*(2.17+.77),oe=J/$*se,Pe,Ne;oe<2.17?(Pe=-1.085+oe,Ne=.385):oe<2.94?(Pe=1.085,Ne=.385-(oe-2.17)):oe<5.11?(Pe=1.085-(oe-2.94),Ne=-.385):(Pe=-1.085,Ne=-.385+(oe-5.11)),G.position.set(Pe,Ne,.085)},()=>"#fff");Y.castShadow=!1,O.add(Y);let pe=it(e.bulb).multiplyScalar(5),ue=it(e.bulb).multiplyScalar(.55);a.push(G=>{let J=Math.floor(G*3);for(let Z=0;Z<$;Z++)Y.setColorAt(Z,(Z+J)%3?ue:pe);Y.instanceColor.needsUpdate=!0}),O.position.set(0,3.37,-.5),O.rotation.x=.1,O.scale.setScalar(.74),d(O);let Ae=new mi("#bfe0ff",5,6,1.5);Ae.position.set(0,1.9,2.4),d(Ae);let Ie=["#bfe0ff","#ffd9b8","#ffc2dc","#d8ffe6"].map(it);a.push(G=>{let J=G*.9,Z=Math.floor(J);Ae.color.lerpColors(Ie[Z%4],Ie[(Z+1)%4],pa(J-Z,.75,1)),Ae.intensity=4.2+Math.sin(G*17)*.35+Math.sin(G*7.3)*.5}),t.outfit({pat:0,top:"#ffd66b"}),n.outfit({pat:1,top:"#fff",top2:"#3a5cc0"});for(let G of[t,n]){let J=Tm();J.userData.only=1,J.scale.setScalar(1.06),G.onHead(J,0,1.31,.035),J.quaternion.identity()}ha(t,ki(e.acc,1)),h=1}if(r==="birthday"){let g=new Ze,y=(S,D,N)=>{let L=Math.round(S*30),V=new Ze;V.add(Mn(new yt(1,14,10),Rt(N,{roughness:.35}),L,(j,U)=>{let $=U/L*Pt;j.position.set(Math.sin($)*S,D-(U%2?.045:0),Math.cos($)*S),j.scale.set(.052,U%2?.1:.062,.05)}));let O=ve(new an(S-.012,.038,12,60),Rt(N,{roughness:.35}),0,D+.02,0);return O.rotation.x=Ge/2,V.add(O),V},x=(S,D,N,L)=>ve(Rn([[0,N],[S-.02,N],[S,N+.02],[S,N+D-.04],[S-.04,N+D],[0,N+D]]),Fe(L,{roughness:.5}));g.add(ve(Rn([[0,0],[.3,0],[.3,.03],[.1,.08],[.1,.2],[.74,.24],[.74,.27],[0,.27]]),Rt("#ffffff")),x(.62,.34,.27,"#fff4ea"),y(.625,.61,e.acc),x(.43,.28,.61,e.dark?"#ffd0dc":"#ffcbd8"),y(.435,.89,"#ffffff")),g.add(Mn(new yt(.026,10,8),Fe("#fff"),40,(S,D)=>{let N=D*2.4;S.position.set(Math.sin(N)*.622,.34+D*.618%1*.17,Math.cos(N)*.622)},S=>["#ff6f91","#ffd45e","#6cc4f5","#9be28a"][S%4]));for(let S=0;S<5;S++){let D=S/5*Pt+.3,N=Math.sin(D)*.23,L=Math.cos(D)*.23,V=Qt(.035,Vi("#ffc05a",2.6),N,1.235,L,0);g.add(ve(new It(.021,.021,.24,12),Fe(["#6cc4f5","#ffd45e","#ff8fb5","#9be28a","#c9a4ff"][S]),N,1.02,L),V),a.push(O=>V.scale.set(1,1.75+Math.sin(O*13+S*2)*.3,1))}let T=Qt(.07,Rt("#d3123f"),0,.96,0);g.add(T);let w=new mi("#ffb552",.7,2.6);w.position.set(0,1.5,.2),g.add(w),g.position.set(0,0,.92),g.scale.setScalar(.86),d(g),[[-1.32,2.55,-.72,e.acc,.3],[-.72,3.1,-.6,"#ffd45e",.32],[0,3.3,-.45,"#ffffff",.31],[.74,3.08,-.62,"#6cc4f5",.32],[1.32,2.52,-.74,e.rose[1],.3]].forEach(([S,D,N,L,V],O)=>{let j=gt(),U=Qt(V,Rt(L,{roughness:.12}),0,0,0);U.scale.y=1.17,j.add(U,ve(new $n(.045,.06,12),Rt(L),0,-V*1.2,0,0),ve(fa([[0,-V*1.2,0],[.05,-.9,0],[-.04,-1.6,0],[0,-2.3,0]],.007),Fe("#fff"),0,0,0,0)),d(j),a.push($=>{j.position.set(S+Math.sin($*.8+O)*.035,D+Math.sin($*1.1+O*2)*.045,N),j.rotation.z=Math.sin($*.7+O)*.05})}),[[-1.44,.5,.62,"#6cc4f5",e.acc],[1.46,.44,.6,"#ffd45e","#ffffff"],[-1.22,.36,1.12,e.rose[1],"#ffd45e"]].forEach(([S,D,N,L,V],O)=>{let j=gt(ve(dt(D,D*.82,D,.045),Fe(L),0,D*.41,0),ve(dt(D*1.02,D*.84,D*.2,.02),ll(V),0,D*.41,0),ve(dt(D*.2,D*.84,D*1.02,.02),ll(V),0,D*.41,0)),U=ki(V,D*1.05);U.position.y=D*.92,j.add(U),d(rl(j,S,0,N,O*.7-.5))}),t.outfit({pat:4,top:"#fff",top2:e.acc}),n.outfit({pat:1,top:"#fff6ec",top2:"#4b8fe0"}),t.wear(jd(e.acc,"#fff"),"head",0,.98,.02).rotation.set(.02,0,.1),n.wear(jd("#4b8fe0","#ffd45e"),"head",0,.98,.02).rotation.set(.02,0,-.1)}return{g:s,center:l,ground:h,hold:o,tick:(g,y)=>a.forEach(x=>x(g,y))}}function Cm(r){let e=new rt;e.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3));let t=new Ii,n=new Ji,i=new et(e);i.frustumCulled=!1,n.add(i);let s="varying vec2 u; void main(){ u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",a=(p,m)=>new Ht({vertexShader:s,fragmentShader:"varying vec2 u; uniform sampler2D a, b; uniform vec2 px; uniform float k, rim;"+p,uniforms:{a:{value:null},b:{value:null},px:{value:new me},k:{value:1},rim:{value:0},...m},depthTest:!1,depthWrite:!1,blending:ei}),o=a("void main(){ vec4 c = texture2D(a, u) * 4.; for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1.); c += texture2D(a, u + o * px); } c /= 8.; if (k > 1.5) { float m = max(c.r, max(c.g, c.b)); c.rgb *= smoothstep(1.7, 3.4, m); c.rgb = min(c.rgb, vec3(6.)); } gl_FragColor = c; }"),c=a("void main(){ vec4 c = vec4(0.); for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) { float w = (2. - abs(float(x))) * (2. - abs(float(y))); c += texture2D(a, u + vec2(x, y) * px) * w; } gl_FragColor = c / 16. + texture2D(b, u); }"),l=a(`vec3 tone(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < .76) return c; float d = .24, n = 1. - d * d / (p + d - .76); c *= n / p; return mix(c, vec3(n), 1. - 1. / (.15 * (p - n) + 1.)); }
    vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)); }
    void main(){ vec4 s = texture2D(a, u); vec3 g = texture2D(b, u).rgb * k; vec3 c = s.a > .001 ? s.rgb / s.a : vec3(0.); vec3 o = srgb(tone(max(c, vec3(0.)))) * s.a; vec3 h = srgb(tone(g)); o = o + h * (1. - o * .7); o = min(o, vec3(1.)); float al = min(1., s.a);
      if (rim > 0.) { float w = al, sh = 0.; for (int i = 0; i < 24; i++) { float q = float(i) * .2618; vec2 d = vec2(cos(q), sin(q)) * px * rim; w = max(w, max(texture2D(a, u + d).a, texture2D(a, u + d * .72).a)); w = max(w, max(texture2D(a, u + d * .46).a, texture2D(a, u + d * .22).a)); sh += texture2D(a, u + d * 1.5 + vec2(0., rim * 1.1) * px).a; } w = min(w, 1.); o += vec3(1.) * (w - al); al = w; al += (1. - al) * (sh / 24.) * .22; }
      gl_FragColor = vec4(o, al); }`),h,d=[],u=(p,m,_,f,v)=>{p.uniforms.a.value=_,p.uniforms.b.value=f,v&&p.uniforms.px.value.set(1/v.width,1/v.height),i.material=p,r.setRenderTarget(m),r.render(n,t)};return{size(p,m){h?.dispose(),d.forEach(_=>_.dispose()),h=new cn(p,m,{type:ni,samples:2}),d=[2,4,8,16,32].map(_=>new cn(Math.max(2,p/_|0),Math.max(2,m/_|0),{type:ni,depthBuffer:!1}))},target(){r.setRenderTarget(h)},render(p,m,_=.22){r.setRenderTarget(h),r.clear(),r.render(p,m),o.uniforms.k.value=2,u(o,d[0],h.texture,null,h),o.uniforms.k.value=1;for(let g=1;g<5;g++)u(o,d[g],d[g-1].texture,null,d[g-1]);let f=this.tmp||=[],v=d[4];for(let g=3;g>=0;g--){let y=f[g];(!y||y.width!==d[g].width||y.height!==d[g].height)&&(y?.dispose(),y=f[g]=new cn(d[g].width,d[g].height,{type:ni,depthBuffer:!1})),u(c,y,v.texture,d[g].texture,v),v=y}l.uniforms.k.value=_,l.uniforms.rim.value=on==="kiss"?5.5*r.getPixelRatio()*Math.min(1.25,h.height/r.getPixelRatio()/700):0,u(l,null,h.texture,v.texture,h)}}}async function Rm(r,{look:e="dome",brand:t="\u041F\u0456\u0434\u0435\u043C\u043E?",lite:n=!1,calm:i=!1,still:s=!1,onPoke:a}={}){on=e,il=t,da={dome:"Unbounded",door:'"Sofia Sans Extra Condensed"',kiss:'"Dela Gothic One"'}[e],Gd(e==="kiss"),await Bd();let o=new Qo({canvas:r,antialias:n,alpha:!0,preserveDrawingBuffer:s,powerPreference:"high-performance"});{let A=o.getContext(),I=A.getExtension("WEBGL_debug_renderer_info");if(!s&&I&&/swiftshader|llvmpipe|software|basic render/i.test(A.getParameter(I.UNMASKED_RENDERER_WEBGL)))throw o.dispose(),new Error("\u043D\u0435\u043C\u0430\u0454 \u0432\u0456\u0434\u0435\u043E\u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F")}o.setClearColor(0,0),o.debug.checkShaderErrors=!!globalThis.SHADER_DEBUG;let c=()=>{for(let A of o.info.programs)A.kept||(A.kept=!0,A.usedTimes++)};o.localClippingEnabled=!0,o.shadowMap.enabled=e!=="kiss",o.shadowMap.type=En,n&&(o.toneMapping=ia);let l=null;!n&&(o.extensions.has("EXT_color_buffer_float")||o.extensions.has("EXT_color_buffer_half_float"))?l=Cm(o):o.toneMapping=ia;let h=new Ji,d=24,u=new Vt(d,1,.5,60),p=new as(o),m=new $r("#fff",2.5);m.position.set(-3.4,7,5.6),m.castShadow=!0,m.shadow.mapSize.setScalar(n?512:1024),Object.assign(m.shadow.camera,{left:-3.2,right:3.2,top:3.6,bottom:-2.4,near:2,far:17}),m.shadow.radius=n?3:5,m.shadow.blurSamples=n?8:14,m.shadow.bias=-5e-4,m.shadow.intensity=.82,m.shadow.autoUpdate=!1;let _=new $r("#fff",2);_.position.set(3.4,4.4,-5);let f=new Qs("#fff","#888",1.2);h.add(m,_,f);let v=new Ze,g=new Ze;h.add(v,g);let y=null,x,T,w,S,D={},N=[],L=[],V,O,j=null,U=null,$="gold",Y=null,pe,ue,Ae,Ie=null,G=null,J=["",""],Z=0,se=0,oe=0,Pe=!0,Ne=!0,E=0,b=16,X=Math.min(devicePixelRatio||1,n?1.25:2,Math.max(.75,Math.sqrt(15e5/Math.max(1,(r.clientWidth||innerWidth)*(r.clientHeight||innerHeight))))),B=!1,M=0,R=0,z=1,F=1,ne=0,q=0,K=0,de={y:1.45,w:5.1,h:5.7,shift:0,fit:1,pitch:.1,tall:1,drop:0},we={...de},fe={x:0,y:0,tx:0,ty:0},_e={a:0,v:0,drag:!1,px:0,moved:0,swirl:0},Ue=A=>{if(fe.tx=$t(A.clientX/innerWidth*2-1,-1,1),fe.ty=$t(1-A.clientY/innerHeight*2,-1,1),_e.drag){let I=A.clientX-_e.px;_e.px=A.clientX,_e.moved+=Math.abs(I),_e.a+=I*.008,_e.v=I*.008*60}},Oe=A=>{_e.drag&&(_e.drag=!1,_e.moved<7&&A.type==="pointerup"&&xe(A))},Je=A=>{A.gamma!=null&&!_e.drag&&(fe.tx=$t(A.gamma/28,-1,1),fe.ty=$t((45-A.beta)/40,-1,1))};r.style.touchAction="pan-y",r.addEventListener("pointerdown",A=>{_e.drag=!0,_e.px=A.clientX,_e.moved=0}),addEventListener("pointermove",Ue,{passive:!0}),addEventListener("pointerup",Oe),addEventListener("pointercancel",Oe),addEventListener("deviceorientation",Je);let Me=new Qr,Te=A=>A?.traverse(I=>{if(I.isMesh){if(I.geometry!==ln&&I.geometry!==sl&&I.geometry!==al&&!I.isSkinnedMesh&&I.geometry.dispose(),!I.isSkinnedMesh)for(let W of[I.material].flat())W.map?.dispose(),W.dispose();I.dispose?.()}});function xe(A){let I=r.getBoundingClientRect();if(Me.setFromCamera({x:(A.clientX-I.left)/I.width*2-1,y:1-(A.clientY-I.top)/I.height*2},u),Y)return Y.t<0&&a?.("wrap");if(j?.home)return j.poke(),x.poke(),a?.("bunny");let W=null;for(let Q of[x,T])if(Q.root.visible){let te=new rn(Q.root.getWorldPosition(pt()).add(pt(0,1.25*Q.root.scale.x,0)),1*Q.root.scale.x);Me.ray.intersectsSphere(te)&&(W=Q)}W&&(W.poke(),hs(W.root.position),a?.("bunny"))}let De=new Map;function We(){if(h.environmentIntensity=S.ei*.62,De.has(S)){Ie=De.get(S),h.environment=Ie.texture;return}let A=new Ji;A.add(new et(new yt(10,24,16),new bt({side:Wt,color:S.env})));let I=(W,Q,te,re,ce,ie,k)=>{let le=new et(new sn(ie,k),new bt({color:it(W).multiplyScalar(Q),side:Tt}));le.position.set(te,re,ce),le.lookAt(0,0,0),A.add(le)};I("#fff",9,-5,6,5,3.4,4.6),I(S.key,6,7,2,2.5,1.2,7),I(S.rim,5,2,4,-7,6,2),I("#fff",2.5,0,8,0,5,5),Ie=p.fromScene(A,.03),De.set(S,Ie),c(),Te(A),h.environment=Ie.texture}function ft(){let A=new Ze,I=hn(),W=nl[$],Q=I?"#ffffff":W.door,te=.62;if(A.add(ve(Rn([[0,-te],[2.26,-te],[2.32,.04-te],[2.32,-.1],[2.27,-.02],[2.16,.03],[0,.03]],110),Fe(Q,{roughness:.5}))),A.add(ve(new It(2.05,2.05,.03,90),Fe(I?$==="morning"?"#ff9ab8":"#ffd23f":W.rug,{roughness:.95}),0,.045,0,0)),A.children.at(-1).userData.noLine=1,!I)for(let re of[-.075,.07-te]){let ce=ve(new an(2.315,.022,12,120),Gi(S.metal),0,re,0);ce.rotation.x=Ge/2,A.add(ce)}if(ue=ve(new It(2.34,2.34,.4,48,1,!0,-.47,.94),I?new bt({color:"#fff"}):new Zt({roughness:.3,clearcoat:.8}),0,-.31,0),A.add(ue),!I){let re=new yn,ce=1.95,ie=2.1;re.moveTo(-ce,-.6),re.lineTo(-ce,ie),re.absarc(0,ie,ce,Ge,0,!0),re.lineTo(ce,-.6),re.closePath();let k=ve(new Qn(re,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:40}),Fe(W.arch,{roughness:.9}),0,0,-2);A.add(k);let le=[];for(let ge=0;ge<9;ge++)le.push([-ce+.14,-.1+ge*.27]);for(let ge=1;ge<20;ge++){let ye=Ge-ge/20*Ge;le.push([Math.cos(ye)*(ce-.14),ie+Math.sin(ye)*(ce-.14)])}for(let ge=8;ge>=0;ge--)le.push([ce-.14,-.1+ge*.27]);pe=Mn(new yt(.038,12,9),new bt({color:"#fff"}),le.length,(ge,ye)=>ge.position.set(le[ye][0],le[ye][1],-1.74),()=>"#fff"),pe.castShadow=pe.receiveShadow=!1,A.add(pe);let he=it(S.bulb),Se=it();N.push(ge=>{for(let ye=0;ye<le.length;ye++)pe.setColorAt(ye,Se.copy(he).multiplyScalar(.3+z*(2.6+Math.sin(ge*2.2+ye*1.7))));pe.instanceColor.needsUpdate=!0});let Ce=new et(new sn(9,9),new bt({transparent:!0,depthWrite:!1,map:ii(256,256,ge=>{let ye=ge.createRadialGradient(128,128,40,128,128,128);ye.addColorStop(0,"rgba(40,8,20,.5)"),ye.addColorStop(.4,"rgba(40,8,20,.26)"),ye.addColorStop(1,"rgba(40,8,20,0)"),ge.fillStyle=ye,ge.fillRect(0,0,256,256)})}));Ce.rotation.x=-Ge/2,Ce.position.y=-te-.02,Ce.renderOrder=-3,s&&Ce.scale.setScalar(.66),A.add(Ce)}return V={uFog:{value:0},uShow:{value:1}},O=gt(gt(),gt(),gt()),Ae=gt(),A}function Le(A){let I=nl[$],W=new Ze,Q=1.25,te=2.75,re=(xt,Mt,kt,Xe=0)=>(xt.moveTo(-Mt,Xe),xt.lineTo(-Mt,kt),xt.absarc(0,kt,Mt,Ge,0,!0),xt.lineTo(Mt,Xe),xt.closePath(),xt),ce=new yn;ce.moveTo(-26,-8),ce.lineTo(26,-8),ce.lineTo(26,18),ce.lineTo(-26,18),ce.closePath(),ce.holes.push(re(new Ui,Q,te));let ie=ii(64,128,(xt,Mt,kt)=>{xt.fillStyle="#fff",xt.fillRect(0,0,Mt,kt),xt.fillStyle="rgba(60,10,20,.20)",xt.fillRect(0,kt-5,Mt,5),xt.fillStyle="rgba(255,255,255,1)",xt.fillRect(0,0,Mt,4)});ie.wrapS=ie.wrapT=zr,ie.repeat.set(1,2.2),s||W.add(ve(new nr(ce,40),Fe(I.wall,{map:ie,roughness:.85}),0,0,0,0));let k=re(new yn,Q+.22,te);k.holes.push(re(new Ui,Q-.01,te)),W.add(ve(new Qn(k,{depth:.16,bevelEnabled:!0,bevelSize:.035,bevelThickness:.035,bevelSegments:4,curveSegments:40}),Fe(I.trim,{roughness:.45}),0,0,0));let le=new Ze,he=new Ze;le.position.set(-Q+.03,0,.05),he.position.x=Q-.03,le.add(he),W.add(le);let Se=(xt,Mt,kt,Xe,Ft=.02)=>ve(new Qn(xt,{depth:Mt,bevelEnabled:!0,bevelSize:Ft,bevelThickness:Ft,bevelSegments:4,curveSegments:36}),kt,0,0,Xe),Ce=Fe(I.door,{roughness:.35,sheen:.2}),ge=Gi(S.metal,.22);he.add(Se(re(new yn,Q-.05,te-.02,.02),.1,Ce,0));let ye=new yn;ye.moveTo(-.86,.26),ye.lineTo(.86,.26),ye.lineTo(.86,1.15),ye.lineTo(-.86,1.15),ye.closePath();let ze=Fe(it(I.door).lerp(it("#fff"),.1).getStyle(),{roughness:.4,sheen:.2});he.add(Se(ye,.02,ze,.12,.04));let Qe=ve(ln,Vi(S.bulb,1.25),0,3.12,.125,0);Qe.scale.set(.46,.46,.05);let Ee=ve(ln,Fe(I.trim),0,3.12,.11,0);Ee.scale.set(.54,.54,.06),he.add(Ee,Qe);let be=new Ze;be.position.set(0,2.42,.19);let lt=ve(new an(.15,.034,14,40),ge,0,-.17,.03),wt=ve(ln,ge,0,0,.02);wt.scale.setScalar(.1),be.add(lt),he.add(be,rl(wt,0,2.44,.21)),he.add(Qt(.075,ge,.96,1.42,.24),ve(new It(.03,.03,.12,14),ge,.96,1.42,.17)),he.children.at(-1).rotation.x=Ge/2,U=ve(new sn(1.62,.5),new Zt({roughness:.25,clearcoat:1}),0,1.8,.2,0),he.add(ve(dt(1.7,.58,.06,.028),Fe(I.trim,{roughness:.4}),0,1.8,.15),U),W.add(ve(dt(3.4,.22,1,.05),Fe(I.trim,{roughness:.8}),0,-.12,.5),s?gt():ve(new Kn(40,12,8),new Fi({color:I.floor,roughness:1,envMapIntensity:.3}),0,-6.25,4));let zt=ve(dt(1.9,.05,.62,.02),Fe(I.door,{roughness:1}),0,.01,.55);W.add(zt);for(let xt of[-1,1]){let Mt=xt*2.02;W.add(ve(dt(.2,.34,.1,.04),ge,Mt,2.95,.08),Qt(.17,Vi(S.bulb,S.dark?2.4:1.5),Mt,2.72,.26,0));let kt=gt(ve(Rn([[0,0],[.27,0],[.36,.52],[.4,.54],[.4,.62],[.34,.62],[.32,.52],[0,.5]],40),Fe(I.pot,{roughness:.6}))),Xe=Mn(Yd(90,5),Fe("#fff",{vertexColors:!0,roughness:.55,side:Tt}),14,(Ft,Gt)=>{let Xt=Gt*2.4,xi=Math.sqrt(Gt/14)*.34;Ft.position.set(Math.cos(Xt)*xi,.74+(1-(xi/.4)**2)*.26,Math.sin(Xt)*xi),Ft.rotation.set(Math.sin(Xt)*.7*xi*3,Gt,-Math.cos(Xt)*.7*xi*3),Ft.scale.setScalar(.17)},Ft=>S.rose[Ft%3]);if(kt.add(Xe,Mn(sl,Fe("#3f8f57",{side:Tt}),16,(Ft,Gt)=>{let Xt=Gt/16*Pt;Ft.position.set(Math.cos(Xt)*.2,.62,Math.sin(Xt)*.2),Ft.rotation.set(0,Ge/2-Xt,0),Ft.rotateX(.9),Ft.scale.setScalar(.42)})),kt.position.set(Mt,-.24,.72),W.add(kt),S.dark){let Ft=new mi(S.bulb,2.2,3.4,1.4);Ft.position.set(Mt,2.7,.8),W.add(Ft)}}let Nt=ve(s?new nr(re(new yn,1.24,te),40):new sn(7,9),new bt({color:it(I.in).multiplyScalar(1.05)}),0,s?0:3,s?-.4:-1.55,0);Nt.visible=A,W.add(Nt);let vt=new mi("#fff0d8",A?5:0,5,1.2);vt.position.set(.2,2.4,-.2),W.add(vt),W.position.z=2.3,h.add(W);let Sn=A?-1.12:0,dn=Sn,Vn=9,Ln=0;le.rotation.y=Sn,j={g:W,home:A,poke(){Ln=1.5},get hiding(){return Ln>0},step(xt,Mt,kt){Vn+=Mt,be.rotation.x=Vn<.28?-Math.sin(Vn/.28*Ge)*.7:0,le.position.z=.05+(Vn<.2?Math.sin(Vn*90)*.012:0),A?(Ln-=Mt,dn=Ln>0?-.1:-1.12+Math.sin(xt*.7)*.05):kt>=0&&(dn=1.9),Sn=mt(Sn,dn,A?5:3.4,Mt),le.rotation.y=Sn,kt>.35&&(W.position.z=2.3+Math.pow((kt-.35)/1,2.2)*13)},hit(){Vn=0}}}let $e=()=>{j&&(h.remove(j.g),Te(j.g),j=null,U=null)};function Ye(){let A=new Ze,I=Rt(S.base,{roughness:.28}),W=Gi(S.metal,.2);A.add(ve(Rn([[0,-_i],[2.3,-_i],[2.38,.03-_i],[2.41,.1-_i],[2.37,.17-_i],[2.25,.2-_i],[2.21,.25-_i],[2.2,-.19],[2.23,-.14],[2.3,-.11],[2.32,-.05],[2.28,.01],[2.16,.03],[0,.02]],110),I));for(let[Ee,be,lt]of[[2.245,.23-_i,.028],[2.245,-.165,.024],[2.115,.035,.045]]){let wt=ve(new an(Ee,lt,14,130),W,0,be,0);wt.rotation.x=Ge/2,A.add(wt)}let Q=Fe(S.ground,{roughness:.95}),te=new yt(9,80,30,0,Pt,0,.232),re=ve(te,Q,0,-8.99,0,0);A.add(re),ue=ve(new It(2.235,2.235,.44,48,1,!0,-.47,.94),new Zt({metalness:.55,roughness:.32,clearcoat:.6}),0,-.425,0),A.add(ue),Ae=gt(ve(new It(.045,.045,.34,16),W)),Ae.children[0].rotation.z=Ge/2;for(let Ee of[-1,1]){let be=ve(new an(.115,.036,12,32),W,.2,Ee*.135,0);be.rotation.y=Ge/2,Ae.add(be)}Ae.add(Qt(.062,W,.2,0,0)),Ae.position.set(2.33,-.42,0),A.add(Ae),V={uTint:{value:it(S.dark?"#ffe9e0":"#ffffff")},uFlat:{value:l?0:1},uPale:{value:S.dark?.34:1},uFogC:{value:S.dark?it("#f3dcd6").lerp(it(S.acc),.1):it("#fff8f4").lerp(it(S.acc),.13)},uFog:{value:0},uShow:{value:1},uDot:{value:it(S.metal).lerp(it(S.acc),S.dark?.12:.45)}};let ce=Rn(Xd(),90);O=new Ze;let ie=new et(ce,Wd(Wt,{...V,uBack:{value:1}})),k=new et(ce,Wd(Oi,{...V,uBack:{value:0}}));ie.renderOrder=-1,k.renderOrder=10;let le=gt(ve(Mm([[.2,-.01],[.19,.03],[.1,.055],[.055,.1],[.075,.14],[.135,.2],[.15,.27],[.1,.35],[0,.38]],48),W));le.position.y=gr+ua-.015,O.add(ie,k,le),O.position.y=.04,A.add(O);let he=[];for(let Ee=0;Ee<30;Ee++){let be=Ee/30*Pt;he.push([Math.sin(be)*1.93,.085+Math.sin(Ee*2.1)*.02,Math.cos(be)*1.93])}for(let[Ee,be,lt,wt]of[[2.35,11,.3,1.78],[3,9,.24,1.45]])for(let zt=0;zt<be;zt++){let Nt=zt/(be-1),vt=Ge*.5+Ge*Nt;he.push([Math.sin(vt)*wt,Ee-Math.sin(Nt*Ge*3)**2*lt,Math.cos(vt)*wt*.92])}pe=Mn(new yt(.034,12,9),new bt({color:"#fff"}),he.length,(Ee,be)=>Ee.position.set(...he[be]),()=>"#fff"),pe.castShadow=pe.receiveShadow=!1,A.add(pe);let Se=Gi(S.metal,.35);for(let[Ee,be]of[[30,11],[41,9]])A.add(ve(fa(he.slice(Ee,Ee+be),.007,90),Se,0,.03,0,0));A.add(ve(fa(he.slice(0,30),.007,140,!0),Se,0,0,0,0));let Ce=it(S.bulb),ge=it(),ye=he.length;N.push(Ee=>{for(let be=0;be<ye;be++){let lt=$t(z*1.6-be/ye*.6,0,1);pe.setColorAt(be,ge.copy(Ce).multiplyScalar(.25+lt*(3.4+Math.sin(Ee*2.2+be*1.7)*1.3)))}pe.instanceColor.needsUpdate=!0});let ze=new mi(S.bulb,0,3.2,1.4);ze.position.set(0,1.5,-1.3),A.add(ze),N.push(()=>ze.intensity=(S.dark?2.6:.8)*z);let Qe=new et(new sn(9,9),new bt({transparent:!0,depthWrite:!1,map:ii(256,256,Ee=>{let be=Ee.createRadialGradient(128,128,50,128,128,128),lt=it(S.base).lerp(it("#2a0312"),S.dark?.9:.55),wt=zt=>`rgba(${[lt.r,lt.g,lt.b].map(Nt=>Math.pow(Nt,1/2.2)*255|0)},${zt})`;be.addColorStop(0,wt(.6)),be.addColorStop(.35,wt(.32)),be.addColorStop(.75,wt(.06)),be.addColorStop(1,wt(0)),Ee.fillStyle=be,Ee.fillRect(0,0,256,256)})}));return s&&Qe.scale.setScalar(.64),Qe.rotation.x=-Ge/2,Qe.position.set(s?.06:.25,-_i-.015,-.1),Qe.renderOrder=-3,A.add(Qe),A}async function ot(){if(!ue&&!U)return;let A=ue,I=U,[W,Q]=J;try{await document.fonts?.load(`600 60px ${da}`,W+Q||il)}catch{}if(ue!==A||U!==I)return;let te=1408,re=I?434:304,ce=on!=="dome",ie=ii(te,re,k=>{let le=it(S.metal),he=wt=>"#"+le.clone().multiplyScalar(wt).getHexString(),Se=k.createLinearGradient(0,0,0,re);Se.addColorStop(0,he(1.05)),Se.addColorStop(.5,he(.86)),Se.addColorStop(1,he(1)),k.fillStyle=Se,k.fillRect(0,0,te,re),ce&&(k.fillStyle=hn()?S.acc:I?"#1f3f9e":nl[$].trim,k.fillRect(0,0,te,re)),k.strokeStyle=ce?I||hn()?"#ffffff":nl[$].door:"rgba(70,30,10,.55)",k.lineWidth=ce?9:5,k.beginPath(),k.roundRect(20,20,te-40,re-40,34),k.stroke();let Ce=W&&Q,ge=60,ye=34,ze=on==="door"?I?250:205:128,Qe=()=>{k.font=`600 ${ze}px ${da}, Onest, sans-serif`};Qe();let Ee=()=>Ce?k.measureText(W).width+k.measureText(Q).width+ge*2+ye*2:k.measureText(W||Q||il).width;for(;Ee()>te-150&&ze>34;)ze-=4,Qe();k.textBaseline="middle",k.textAlign="left";let be=re/2+ze*.04,lt=(wt,zt,Nt)=>{let vt=(te-Ee())/2+wt;k.fillStyle=Nt,Ce?(k.fillText(W,vt,be+zt),vt+=k.measureText(W).width+ge+ye,Zd(k,vt,re/2+zt+4,ye),k.fill(),vt+=ye+ge,k.fillText(Q,vt,be+zt)):k.fillText(W||Q||il,vt,be+zt)};ce?lt(0,0,I||hn()?"#ffffff":"#3a1408"):(lt(0,4,"rgba(255,245,220,.85)"),lt(0,0,"#3a1408"))});for(let k of[A,I])k&&(k.material.map?.dispose(),k.material.map=ie,k.material.needsUpdate=!0);(i||s)&&In(0)}let Pn=()=>on==="dome"?Ye():ft();function H(){Le(!1),Y={g:j.g,t:-1,hit:()=>j.hit(),run(A,I,W){if(j.step(I,W,A),A>1.55)return $e(),!0},idle(A,I){j.step(A,I,-1)},end:$e},F=1}function Et(){let A=new Ze,I=ve(ln,Fe(S.acc)),W=new Ze;A.add(I),Hd(A);let Q=new Qr;I.updateMatrixWorld(!0);let te=(ge,ye,ze,Qe=.008)=>{Q.set(pt(ye,ze,3),pt(0,0,-1));let Ee=Q.intersectObject(I,!1)[0];return ge.position.copy(Ee.point).addScaledVector(Ee.face.normal,Qe),ge.quaternion.setFromUnitVectors(pt(0,0,1),Ee.face.normal),W.add(ge),ge},re=new bt({color:"#2a0818"}),ce=new bt({color:"#fff"});for(let ge of[-1,1])te(new et(new kn(.085,28),re),ge*.3,.1).scale.y=1.3,te(new et(new kn(.032,20),ce),ge*.3-.025,.145,.016),te(new et(new kn(.1,28),new bt({color:"#ff8fb0"})),ge*.5,-.07).scale.y=.7;te(new et(new an(.08,.02,10,24,Ge),re),0,.04,.004).rotateZ(Ge);let k=te(new et(new kn(.13,28),ce),-.56,.46);k.rotateZ(.7),k.scale.set(.55,1.15,1),A.add(W),v.add(A);let le=1.05,he=0,Se=0,Ce=ge=>{x.root.visible=!ge,w.g.visible=!ge,ge&&(T.root.visible=!1)};Ce(!0),A.position.y=1.5,Y={g:A,t:-1,hit(ge){Se=ge,he+=5},run(ge,ye,ze){return this.x||(this.x=1,A.visible=!1,vr(pt(0,1.75,.4),1),Ce(!1),T.root.visible=!!vh[D.type].b,x.poke(),T.poke()),ge>.6},idle(ge,ye){he+=((1.15+Se*.33-le)*150-he*9)*ye,le+=he*ye,A.scale.setScalar(le*(1+Math.pow(Math.max(0,Math.sin(ge*3.6)),8)*.05)),A.position.y=.55+le*.98,A.rotation.z=Math.sin(ge*2.1)*.04*(1+Se)},end(){Ce(!1),v.remove(A),Te(A)}},F=1}function Ut(){if(on==="door")return H();if(on==="kiss")return Et();ri()}let ct=()=>{Y&&(Y.end?Y.end():(v.remove(Y.g),Te(Y.g),O.children[2].visible=!0),Y=null,V.uFog.value=K=0)};function ri(){let A=ll(S.rib),I=new Ze,W=Xd(_h+.03).map(k=>[k[0],k[1]+.05]),Q=[...W].reverse().map(k=>[0,k[1],-k[0]]).reverse().concat([...W].reverse().map(k=>[0,k[1],k[0]])).filter((k,le,he)=>!le||Math.hypot(k[1]-he[le-1][1],k[2]-he[le-1][2])>.02),te=[0,Ge/2].map(k=>{let le=new Gn(Q.map(ze=>pt(...ze))),he=90,Se=[],Ce=[];for(let ze=0;ze<=he;ze++){let Qe=le.getPointAt(ze/he);for(let Ee of[-1,-.5,0,.5,1])Se.push(Ee*.19,Qe.y+(1-Ee*Ee)*.012,Qe.z);if(ze<he)for(let Ee=0;Ee<4;Ee++){let be=ze*5+Ee;Ce.push(be,be+1,be+5,be+5,be+1,be+6)}}let ge=new rt;ge.setAttribute("position",new ke(Se,3)),ge.setIndex(Ce),ge.computeVertexNormals();let ye=ve(ge,A);return ye.rotation.y=k+.5,I.add(ye),ye}),re=gr+ua+.1,ce=new Ze,ie=(k,le,he,Se)=>{let Ce=ve(yh([[0,0,0],[.34,.04,-.15],[.76,.1,-.19],[1.02,.13,0],[.76,.08,.19],[.34,.02,.15],[0,0,.03]],[0,1,0],ye=>.13+Math.pow(Math.sin(ye*Ge),.7)*Se),A),ge=gt(Ce);Ce.scale.setScalar(he),Ce.rotation.z=le,ge.rotation.y=k,ce.add(ge)};ie(-.12,.16,1.1,.4),ie(Ge+.12,.16,1.1,.4),ie(-1,.3,.82,.32),ie(Ge+1,.3,.82,.32),ie(1.2,.3,.8,.3),ie(Ge-1.2,.3,.8,.3),ie(-.3,.74,.74,.32),ie(Ge+.3,.74,.74,.32);for(let[k,le]of[[-1,.35],[1,-.3]])ce.add(ve(yh([[0,0,.05],[k*.26,-.02,.42],[k*.52,-.2,.86],[k*.74,-.52,1.22],[k*.86,-.98,1.5]],[1,0,0],he=>.2+he*.14,le),A));{let k=ve(dt(.3,.26,.3,.11),A,0,.1,.06);ce.add(k)}ce.position.y=re,ce.scale.setScalar(1.08),I.add(ce),Y={g:I,bw:ce,bands:te,t:-1},O.children[2].visible=!1,v.add(I),V.uFog.value=K=1,z=F=.35}function si(){!Y||Y.t>=0||(Y.t=0,K=0,F=1,i&&(ct(),D.wrap=!1,z=1,In(0)))}function Hi(){let A=new Ze,I=n?.5:1,W=new ut,Q=(ie,k,le,he,Se)=>{ie=ie*I|0;let Ce=new zn(k,le,ie),ge=Array.from({length:ie},()=>({a:Be()*Pt,r:Math.sqrt(Be()),y:Be(),s:.6+Be()*.8,v:.5+Be(),q:Be()*Pt}));return Ce.frustumCulled=!1,Se&&ge.forEach((ye,ze)=>Ce.setColorAt(ze,it(Se[ze%Se.length]))),A.add(Ce),N.push((ye,ze)=>{ge.forEach((Qe,Ee)=>{W.rotation.set(0,0,0),he(W,Qe,ye,ze),W.updateMatrix(),Ce.setMatrixAt(Ee,W.matrix)}),Ce.instanceMatrix.needsUpdate=!0}),Ce},te=(ie,k,le,he,Se)=>{k.a+=(he+_e.swirl*.9)*Se;let Ce=le>gr?Math.sqrt(Math.max(0,1-((le-gr)/ua)**2)):1,ge=(.35+k.r*.6)*1.9*Ce;ie.position.set(Math.sin(k.a)*ge,le,Math.cos(k.a)*ge)},re=()=>1+Math.abs(_e.swirl)*1.5;if(hn())return A;S.fx==="petals"&&Q(34,al,Fe("#fff",{side:Tt}),(ie,k,le,he)=>{k.y-=he*.085*k.v*re(),k.y<0&&(k.y+=1),te(ie,k,.1+k.y*3.5,.22*k.v,he),ie.rotation.set(le*k.v+k.q,le*.8,k.q),ie.scale.setScalar(.055*k.s)},[S.fc,S.rose[1],S.rose[0]]),S.fx==="gold"&&Q(70,new Ni(1),new Fi({color:"#ffcf6b",metalness:1,roughness:.15,emissive:"#ffb84d",emissiveIntensity:1.1}),(ie,k,le,he)=>{k.y+=he*.05*k.v*re(),k.y>1&&(k.y-=1),te(ie,k,.1+k.y*3.5,.16*k.v,he),ie.rotation.set(le*1.7*k.v,le*2*k.v,0);let Se=.021*k.s*Math.sin(k.y*Ge);ie.scale.set(Se,Se*1.7,Se)}),S.fx==="fire"&&Q(40,new yt(1,8,6),Vi(S.fc,4),(ie,k,le,he)=>{te(ie,k,.4+k.y*2.9+Math.sin(le*.7*k.v+k.q)*.22,.12*k.v,he),ie.scale.setScalar(.024*k.s*Math.max(0,.5+Math.sin(le*2.1*k.v+k.q)*.6))}),S.fx==="stars"&&Q(60,new Ni(1),Vi("#fff",2.6),(ie,k,le,he)=>{te(ie,k,.3+k.y*3.2,.1*k.v,he),ie.scale.setScalar(.022*k.s*Math.max(0,.5+Math.sin(le*2.4*k.v+k.q)*.6))}),S.fx==="hearts"&&Q(20,ln,Rt("#fff",{roughness:.15}),(ie,k,le,he)=>{k.y+=he*.06*k.v*re(),k.y>1&&(k.y-=1),te(ie,k,.2+k.y*3.3,.14*k.v,he),ie.position.z>.4&&(ie.position.z*=.35),ie.rotation.set(0,le*k.v+k.q,0),ie.scale.setScalar(.1*k.s*Math.sin(k.y*Ge))},[S.fc,"#ffb8cc","#ffffff"]);let ce=ii(128,128,ie=>{let k=ie.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"rgba(255,255,255,.9)"),k.addColorStop(.72,"rgba(255,255,255,.62)"),k.addColorStop(.9,"rgba(255,255,255,.18)"),k.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=k,ie.fillRect(0,0,128,128)});for(let ie=0;ie<(s?0:n?7:16);ie++){let k=new jr({map:ce,color:it(S.dark?ie%3?S.bulb:S.acc:"#ffffff"),transparent:!0,opacity:0,depthWrite:!1,blending:S.dark?ta:ar}),le=new Bs(k),he=(Be()-.5)*11,Se=-1+Be()*7,Ce=-7-Be()*5,ge=.45+Be()*1.15;le.position.set(he,Se,Ce),le.scale.setScalar(ge),le.renderOrder=-4,un.add(le),N.push(ye=>{le.position.set(he+Math.sin(ye*.13+ie)*.5,Se+Math.sin(ye*.17+ie*2)*.4,Ce),k.opacity=(S.dark?.13:.34)*(.55+.45*Math.sin(ye*.6+ie*1.9))})}if(S.planets)for(let[ie,k,le,he,Se,Ce]of[[.42,3.6,2.9,"#ff8ac4",.22,1],[.24,3.1,.9,"#69d2e8",-.31,0],[.15,2.85,3.6,"#ffc86b",.45,0]]){let ge=gt(Qt(ie,Fe(he,{roughness:.5}),0,0,0,0));if(Ce){let ye=ve(new an(ie*1.75,ie*.12,8,70),Fe("#ffd98f"),0,0,0,0);ye.scale.z=.2,ye.rotation.set(1.3,.3,0),ge.add(ye)}un.add(ge),N.push(ye=>{let ze=Ge+Math.sin(ye*Se*.8+k*3)*1.35;ge.position.set(Math.sin(ze)*k,le+Math.sin(ye*.5+k)*.1,Math.cos(ze)*k*.9-.3)})}if(S.fx==="hearts"&&!s)for(let ie=0;ie<9;ie++){let k=ve(ln,Rt(ie%3?S.fc:"#ffd0de",{roughness:.14}),0,0,0,0),le=ie/9*Pt,he=2.9+ie%3*.5;k.scale.setScalar(.13+ie%4*.05),un.add(k),N.push(Se=>{let Ce=le+Se*.12;k.position.set(Math.sin(Ce)*he,.3+(ie*.37+Se*.05)%1*4,Math.cos(Ce)*he*.7-1.2),k.rotation.y=Se*.6+ie})}return A}let un=new Ze;function cs(){let A=n?26:48,I=new zn(new qr(.011,.13,3,6),new bt({color:"#a8dcff",transparent:!0,opacity:.7}),A),W=new ut,Q=Array.from({length:A},()=>[(Be()-.5)*1.9,Be(),(Be()-.5)*1.3,.85+Be()*.5]),te=new Ze,re=Fe(S.dark?"#a3a9c8":"#c3c9dc",{roughness:1});I.frustumCulled=!1;let ce=gt();for(let[le,he,Se]of[[0,0,.42],[.48,-.05,.33],[-.48,-.05,.34],[.22,.22,.34],[-.2,.18,.32],[.82,-.13,.2],[-.82,-.13,.21]])ce.add(Qt(Se,re,le,he,0));let ie=ve(new kn(1,60),new Zt({color:"#7cc8f5",roughness:.04,clearcoat:1,transparent:!0,opacity:.72}),0,.035,.15,0);ie.rotation.x=-Ge/2,te.add(ce,I,ie);let k=0;return te.userData.tick=(le,he)=>{k=Math.min(1,k+he*.35),ce.position.set(Math.sin(le*.5)*.1,3.02,-.05),ie.scale.setScalar(.35+k*.95),Q.forEach((Se,Ce)=>{W.position.set(Se[0]+ce.position.x,2.75-(Se[1]+le*Se[3])%1*2.7,Se[2]),W.updateMatrix(),I.setMatrixAt(Ce,W.matrix)}),I.instanceMatrix.needsUpdate=!0},te}function hs(A){if(i||!S)return;let I=9,W=new zn(ln,Rt(S.acc,{roughness:.15}),I),Q=new ut;W.frustumCulled=!1,v.add(W);let te=0,re=Array.from({length:I},(ce,ie)=>[(Be()-.5)*1.1,Be()*.4,.3+Be()*.5,.06+Be()*.05]);L.push((ce,ie)=>{if(te+=ie,te>1.5)return v.remove(W),W.material.dispose(),W.dispose(),!0;re.forEach((k,le)=>{Q.position.set(A.x+k[0]*(.6+te*.5),1.7+A.y+k[1]+te*1.1,A.z+k[2]),Q.rotation.y=te*3+le,Q.scale.setScalar(k[3]*Math.sin($t(te/1.5,0,1)*Ge)),Q.updateMatrix(),W.setMatrixAt(le,Q.matrix)}),W.instanceMatrix.needsUpdate=!0})}function ma(A,I=2.4){let W=new Ze,Q=ve(ln,Rt(S.acc,{roughness:.14,emissive:S.acc,emissiveIntensity:.16}),0,0,0,0),te=ii(1024,640,he=>{he.textAlign="center",he.textBaseline="middle",he.fillStyle="#fff8ef",he.shadowColor="rgba(90,0,25,.55)",he.shadowBlur=22,he.shadowOffsetY=6;let Se=on==="door"?330:190,Ce=()=>he.font=`${on==="kiss"?400:800} ${Se}px ${da}, Onest, sans-serif`;for(Ce();Math.max(...A.map(ge=>he.measureText(ge).width))>960;)Se-=6,Ce();A.forEach((ge,ye)=>he.fillText(ge,512,320+(ye-(A.length-1)/2)*Se*1.22))}),re=new et(new sn(1.52,.95),new bt({map:te,transparent:!0,depthTest:!1,toneMapped:!1}));re.position.set(0,.13,.6),re.renderOrder=30,Q.renderOrder=29,W.add(Q,re),W.position.set(0,de.y+.1,2.5),W.scale.setScalar(.001),g.add(W);let ce=0,ie,k=new Promise(he=>ie=he),le=()=>{ce<90&&(ce=90)};return L.push((he,Se)=>{if(ce+=Se,ce>=I&&ce<90&&(ce=90),ce>=90)return g.remove(W),Q.material.dispose(),te.dispose(),re.geometry.dispose(),re.material.dispose(),vr(pt(0,W.position.y,2.2),1),ie(),!0;let Ce=1-Math.exp(-6*ce)*Math.cos(ce*9),ge=Math.pow(Math.max(0,Math.sin(ce*5.2)),6)*.055;W.scale.setScalar(Math.max(.001,Ce*(1.42+ge))),W.rotation.set(-fe.y*.1,Math.sin(ce*1.3)*.1+fe.x*.16,0)}),{ready:k,skip:le}}function vr(A=pt(0,2.1,.9),I=0){let W=ve(ln,Rt(S.acc,{roughness:.1,emissive:S.acc,emissiveIntensity:.3}),A.x,A.y,A.z,0),Q=n?60:170,te=new zn(ln,Rt("#fff",{roughness:.18}),Q),re=new ut,ce=[S.acc,"#ff9ab5","#ffd45e","#ffffff"].map(it),ie=Array.from({length:Q},()=>{let le=Be()*Pt,he=Be()*2-.8,Se=2.4+Be()*5.6;return{p:A.clone(),v:pt(Math.cos(le)*Se*.8,he*Se*.7+2.6,Math.sin(le)*Se*.7+1.2),r:Be()*6,s:.05+Be()*.1}});ie.forEach((le,he)=>te.setColorAt(he,ce[he%4])),te.frustumCulled=!1,te.visible=!1,g.add(W,te);let k=I?.66:0;W.visible=!I,L.push((le,he)=>{if(k+=he,k<.66){W.scale.setScalar(.05+.85*pa(k,0,.42)+(k>.42?Math.sin(k*46)*.03:0)),W.rotation.y=Math.sin(k*9)*.3;return}W.visible=!1,te.visible=!0;let Se=k-.66;if(Se>5)return g.remove(te,W),te.material.dispose(),te.dispose(),W.material.dispose(),!0;ie.forEach((Ce,ge)=>{Ce.v.y-=5.2*he,Ce.v.multiplyScalar(1-he*.9),Ce.p.addScaledVector(Ce.v,he),re.position.copy(Ce.p),re.rotation.set(Ce.r+Se*2,Ce.r*2+Se*3.4,0),re.scale.setScalar(Ce.s*$t((5-Se)/1.5,0,1)),re.updateMatrix(),te.setMatrixAt(ge,re.matrix)}),te.instanceMatrix.needsUpdate=!0})}let Bt=document.createElement("canvas");Bt.setAttribute("aria-hidden","true"),Bt.style.cssText="opacity:0;pointer-events:none";function us(A){i||s||ee||!yi||!r.parentNode||(In(0),Bt.parentNode||r.after(Bt),Bt.width=r.width,Bt.height=r.height,Bt.getContext("2d").drawImage(r,0,0),Bt.getAnimations().forEach(I=>I.cancel()),Bt.animate([{opacity:1},{opacity:0}],{duration:A,easing:"ease-in-out"}),r.getAnimations().forEach(I=>I.cancel()),r.animate([{opacity:0},{opacity:1}],{duration:A*.6,easing:"ease-out"}))}function ga(A){let I=vh[A.type]?A.type:"home",W=Vd[A.theme]?A.theme:"gold",Q=A.mood||"ask",te=D.type!==I||D.theme!==W||A.wrap&&!D.wrap||!A.wrap&&Y&&Y.t<0;if(A.names){let le=A.names.map(he=>String(he||"").trim());(te||le.join("|")!==J.join("|"))&&(J=le,te||ot())}if(_r(j&&!A.wrap&&I!=="home"&&D.type===I?"full":on==="door"&&(I==="home"||A.wrap)&&A.view!=="plate"?"door":A.view||"full",A.shift||0,A.fit||1,A.tall||1,A.drop||0),!te&&D.mood===Q)return;if(D.type&&us(te?420:300),!te&&Y&&Q!=="ask"&&ct(),te){if(v.clear(),h.remove(un),Te(y),Te(un),Te(g),g.clear(),x?.dispose(),T?.dispose(),Y&&(Te(Y.g),Y=null),$e(),$=W,N=[],L=[],G=null,un=new Ze,h.add(un),S=Vd[W],z=F=1,ne=q=0,K=0,m.color.set(S.key),m.intensity=S.ki*.8,_.color.set(S.rim),_.intensity=S.ri*.62,f.color.set(S.sky),f.groundColor.set(S.low),f.intensity=S.hi*.55,We(),y=new Ze,v.add(y),y.add(Pn()),x=mh("milk"),T=mh("cocoa"),w=Am(I,S,x,T,n),y.add(w.g,x.root,T.root,Hi()),!S.dark)for(let le of[y,un])le.traverse(he=>{let Se=he.material;Se?.clearcoat&&!he.isSkinnedMesh&&(Se.envMap=Ie.texture,Se.envMapIntensity=.72)});on==="door"&&I==="home"&&Le(!0),hn()&&Hd(y),A.wrap&&(D.type=I,Ut()),ot(),_e.a=A.wrap?-.35:0,_e.v=0}let re=vh[I],ce=I==="home"||Q==="sad",ie=1;T.root.visible=!ce,w.g.visible=Q==="ask",G&&(y.remove(G),Te(G),G=null);let k=Q==="ask"?re.sa||1:Q==="sad"?1.26:1;x.root.scale.setScalar(k),T.root.scale.setScalar(1),x.goggles?.(Q);for(let le of[x,T])le.root.traverse(he=>{he.userData.only&&(he.visible=Q==="ask")});on==="door"&&I==="home"&&(w.g.visible=!1),Y&&hn()&&(x.root.visible=T.root.visible=w.g.visible=!1),Q==="yes"?(x.pose({...qd,at:[-.92,0,.15],turn:.16,snap:ie}),T.pose({...qd,at:[.92,0,.15],turn:-.16,snap:ie}),q=1,F=1,!i&&!s&&vr()):Q==="sad"?(x.pose({...Em,snap:ie}),G=cs(),y.add(G),q=0,F=.3):(x.pose({...j?.home?wm:re.a,snap:ie}),re.b&&T.pose({...re.b,snap:ie}),q=0,F=Y?.35:1),D={type:I,theme:W,mood:Q,wrap:!!A.wrap},yr(),hn()&&(m.intensity=1.25,_.intensity=0,f.color.set("#fff"),f.groundColor.set("#ffe3ee"),f.intensity=2.3),(i||s)&&(ne=q,z=F);for(let le=0;le<26;le++)Z+=1/40,xr(1/40);(i||s)&&In(0)}let ds={full:[1.42,5.1,6.3,.1],wide:[1.62,5.6,6.2,.1],face:[1.55,4,3.6,.07],plate:[.7,4.8,4.1,.06],hero:[1.52,5,6,.09],gift:on==="kiss"?[1.55,5.1,6,.06]:[1.9,5.1,7,.11],door:[1.92,4.6,5.1,.03]};function _r(A,I,W,Q,te){let re=[...ds[A]||ds.full];A==="door"&&s?re.splice(0,3,1.75,6,7.1):A==="door"&&r.clientWidth>r.clientHeight&&(re[0]=1.98,re[2]=5.7),A==="plate"&&on!=="dome"&&(re[0]=1.1,re[2]=5.4),Object.assign(we,{y:re[0],w:re[1],h:re[2],pitch:re[3],shift:I,fit:W,tall:Q,drop:te}),(!D.type||i||s)&&Object.assign(de,we)}let yi=0,ai=0;function yr(){let A=r.clientWidth||390,I=r.clientHeight||420;o.setPixelRatio(X),(A*X!==yi||I*X!==ai)&&(yi=A*X,ai=I*X,ol.uRes.value.set(yi,ai),ol.uW.value=2.1*X*$t(I/640,.75,1.3),o.setSize(A,I,!1),l?.size(Math.round(yi),Math.round(ai))),u.aspect=A/I}function xr(A){let I=Z,W={x:fe.x,y:fe.y};if(fe.x=mt(fe.x,fe.tx,6,A),fe.y=mt(fe.y,fe.ty,6,A),!_e.drag&&(_e.a+=_e.v*A,_e.v*=Math.exp(-2.2*A),Math.abs(_e.v)<.5)){let Q=Math.atan2(Math.sin(_e.a),Math.cos(_e.a));_e.a=Q-Q*(1-Math.exp(-1.1*A))}if(_e.swirl=mt(_e.swirl,$t(_e.v,-4,4),3,A),v.rotation.y=j?0:_e.a+Math.sin(I*.32)*.07,j?.home&&(j.step(I,A,-1),x.root.position.x+=j.hiding?-0:0),z=mt(z,F,2.2,A),ne=mt(ne,q,q?2.4:4,A),Ae.rotation.x+=A*(C?1.6:0),Y?.run)Y.t>=0?(Y.t+=A,Y.run(Y.t,I,A)&&(Y=null,D.wrap=!1)):Y.idle(I,A);else if(Y)if(Y.t>=0){Y.t+=A;let Q=Y.t;Y.bw.position.y=gr+ua+.1+Q*Q*5.5,Y.bw.rotation.y=Q*5,Y.bw.scale.setScalar(1.08*Math.max(.001,1-pa(Q,.25,.8))),Y.bands.forEach(te=>{let re=te.geometry.index.count,ce=$t(1-Q/.7,0,1);te.scale.x=Math.max(.001,ce),te.material.opacity=ce}),Q>.9&&(v.remove(Y.g),Te(Y.g),Y=null,O.children[2].visible=!0,D.wrap=!1)}else Y.bw.rotation.z=Math.sin(I*1.6)*.035;V.uFog.value=mt(V.uFog.value,K,2.6,A),V.uFog.value<.004&&(V.uFog.value=0),V.uShow.value=1-pa(ne,.35,.95),O.position.y=.04+ne*3.1,O.rotation.z=ne*.22,O.visible=ne<.97,x.tick(I,A,W),T.root.visible&&T.tick(I,A,W),w.g.visible&&w.tick(I,A),G?.userData.tick(I,A),N.forEach(Q=>Q(I,A)),L=L.filter(Q=>!Q(I,A));for(let Q in de)de[Q]=mt(de[Q],we[Q],3.2,A)}function In(A){A&&xr(A);let I=Math.tan(d*Ge/360),W=Math.max(de.w/2/(I*u.aspect*de.fit),de.h/2/(I*de.tall))+.9,Q=de.pitch-fe.y*.035,te=fe.x*.05;u.position.set(Math.sin(te)*W,de.y+Math.sin(Q)*W,Math.cos(te)*Math.cos(Q)*W),u.lookAt(0,de.y,0);let re=r.clientWidth||390,ce=r.clientHeight||420;de.shift||de.drop?u.setViewOffset(re,ce,-re*de.shift,-ce*de.drop,re,ce):u.clearViewOffset(),u.updateProjectionMatrix(),c(),m.shadow.needsUpdate=!A||!(++M%2),l?l.render(h,u,hn()?0:S.dark?.24:.1):o.render(h,u),c()}function ps(A){if(oe=0,B){oe=requestAnimationFrame(ps),se=A;return}if(!Pe||!Ne||ee||document.hidden)return;oe=requestAnimationFrame(ps);let I=A-se;if(n&&I<30)return;let W=$t(I/1e3,.001,.05);if(se=A,Z+=W,D.type&&In(W),A<R||I>120){E=0;return}b=b*.93+I*.07,++E>45&&b>21&&X>.7&&(X=Math.max(.7,X*.84),X<1&&(m.shadow.blurSamples=8),E=0,b=16,yr(),In(0))}async function hl(){if(s||!D.type)return;B=!0;let A=new Set,I=[];h.traverse(te=>{let re=te.isMesh&&[te.material].flat()[0],ce=re&&[re.type,re.uuid].join();re&&!A.has(ce)&&(A.add(ce),I.push(te))});let W=()=>new Promise(te=>{let re=setTimeout(te,60);requestAnimationFrame(()=>{clearTimeout(re),setTimeout(te,0)})}),Q=performance.now();try{for(let te of I){l?.target(),o.compile(te,u,h),o.setRenderTarget(null);for(let re of o.info.programs)if(!re.got){re.got=!0;for(let ce=0;ce<100&&!re.isReady();ce++)await W();re.getUniforms()}performance.now()-Q>7&&(await W(),Q=performance.now())}}finally{B=!1}c(),R=performance.now()+900,In(0)}let C=!1,ee=!1,ae=()=>{!oe&&Pe&&Ne&&!ee&&!document.hidden&&!i&&!s&&(se=performance.now(),oe=requestAnimationFrame(ps))};return new IntersectionObserver(A=>{Ne=A.at(-1).isIntersecting,ae()}).observe(r),new ResizeObserver(()=>{D.type&&r.clientWidth&&(yr(),In(0))}).observe(r),document.addEventListener("visibilitychange",ae),{canvas:r,warm:hl,set(A){R=performance.now()+900,ga(A),ae()},open:si,tap:A=>Y?.hit?.(A),love:ma,hide(A){ee=A,A||ae()},get wrapped(){return!!Y&&Y.t<0},music(A){C=A},cur:()=>D,stats:()=>({...o.info.render,programs:o.info.programs.length,ratio:X,ms:b}),shot(A=.6,I=0){I&&(_e.a=I,_e.v=0,_e.drag=!0);let W=Math.round(A*60);for(let Q=0;Q<W;Q++)Z+=1/60,xr(1/60);In(0)}}}return np(Pm);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
