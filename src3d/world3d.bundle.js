(()=>{var Vh=0,jl=1,Wh=2;var Pr=1,fo=2,Os=3,Ti=0,Xt=1,Yt=2,Vi=0,Gs=1,$l=2,ec=3,tc=4,Xh=5;var Wi=100,Yh=101,Jh=102,qh=103,Kh=104,Zh=200,jh=201,$h=202,eu=203,nc=204,ic=205,tu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,Ra=0,Ia=1,Pa=2,ms=3,La=4,Fa=5,Na=6,Ua=7,sc=0,hu=1,uu=2,qn=0,rc=1,ac=2,oc=3,Lr=4,lc=5,cc=6,hc=7;var uc=300,oi=301,Bi=302,Fr=303,Nr=304,zi=1e3,kn=1001,Oa=1002,Bt=1003,Ao=1004;var dc=1005;var on=1006,du=1007;var Xi=1008;var un=1009,fc=1010,Ac=1011,Hs=1012,po=1013,Nn=1014,dn=1015,Un=1016,mo=1017,go=1018,Yi=1020,pc=35902,mc=35899,gc=1021,xc=1022,vn=1023,Qn=1026,Kn=1027,_c=1028,xo=1029,Di=1030,_o=1031;var vo=1033,Ur=33776,Or=33777,Gr=33778,Hr=33779,Mo=35840,yo=35841,Eo=35842,wo=35843,Co=36196,So=37492,bo=37496,To=37488,Bo=37489,zr=37490,Do=37491,Ro=37808,Io=37809,Po=37810,Lo=37811,Fo=37812,No=37813,Uo=37814,Oo=37815,Go=37816,Ho=37817,zo=37818,ko=37819,Qo=37820,Vo=37821,Wo=36492,Xo=36494,Yo=36495,Jo=36283,qo=36284,kr=36285,Ko=36286;var ir=2300,Ga=2301,Ba=2302,zl=2303,kl=2400,Ql=2401,Vl=2402;var fu=3200;var Qr=0,Au=1,li="",Vt="srgb",sr="srgb-linear",rr="linear",xt="srgb";var Da=7680;var pu=519,mu=512,gu=513,xu=514,vc=515,_u=516,vu=517,Mc=518,yc=519,Ec=35044;var wc="300 es",En=2e3,gs=2001;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ed.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mu(){let i=ar("canvas");return i.style.display="block",i}var oh={},xs=null;function or(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function yu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=yu(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=yu(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in oh||(oh[e]=!0,qe(...i))}function Eu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wu={[Ra]:Ra,[Pa]:Na,[La]:La,[ms]:Fa,[Ia]:Ia,[Na]:Pa,[Ua]:Ua,[Fa]:ms},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Ha=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Cd(i,e){return(i%e+e)%e}function Al(i,e,t){return(1-t)*i+t*e}function Zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Su(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==p){let x=c*d+l*f+h*p+u*_;x<0&&(d=-d,f=-f,p=-p,_=-_,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+_*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+_*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new H,lh=new Wn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],x=s[3],g=s[6],y=s[1],M=s[4],E=s[7],R=s[2],S=s[5],m=s[8];return r[0]=a*_+o*y+c*R,r[3]=a*x+o*M+c*S,r[6]=a*g+o*E+c*m,r[1]=l*_+h*y+u*R,r[4]=l*x+h*M+u*S,r[7]=l*g+h*E+u*m,r[2]=d*_+f*y+p*R,r[5]=d*x+f*M+p*S,r[8]=d*g+f*E+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ml=new tt,ch=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:rr,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var ht=Sd();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=ar("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bd=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Td=0,xl=new H,ln=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=on,a=Xi,o=vn,c=un,l=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ri(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=uc;ln.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],x=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+x)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(f+1)/2,R=(g+1)/2,S=(h+d)/4,m=(u+_)/4,w=(p+x)/4;return M>E&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=m/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-p)*(x-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,p,_,x)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,p,_,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,Dd)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),xi.crossVectors(n,An),xi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),xi.crossVectors(n,An)),xi.normalize(),$r.crossVectors(An,xi),s[0]=xi.x,s[4]=$r.x,s[8]=An.x,s[1]=xi.y,s[5]=$r.y,s[9]=An.y,s[2]=xi.z,s[6]=$r.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],x=n[10],g=n[14],y=n[3],M=n[7],E=n[11],R=n[15],S=s[0],m=s[4],w=s[8],U=s[12],P=s[1],V=s[5],X=s[9],W=s[13],Z=s[2],se=s[6],ue=s[10],ee=s[14],fe=s[3],ce=s[7],pe=s[11],Ce=s[15];return r[0]=a*S+o*P+c*Z+l*fe,r[4]=a*m+o*V+c*se+l*ce,r[8]=a*w+o*X+c*ue+l*pe,r[12]=a*U+o*W+c*ee+l*Ce,r[1]=h*S+u*P+d*Z+f*fe,r[5]=h*m+u*V+d*se+f*ce,r[9]=h*w+u*X+d*ue+f*pe,r[13]=h*U+u*W+d*ee+f*Ce,r[2]=p*S+_*P+x*Z+g*fe,r[6]=p*m+_*V+x*se+g*ce,r[10]=p*w+_*X+x*ue+g*pe,r[14]=p*U+_*W+x*ee+g*Ce,r[3]=y*S+M*P+E*Z+R*fe,r[7]=y*m+M*V+E*se+R*ce,r[11]=y*w+M*X+E*ue+R*pe,r[15]=y*U+M*W+E*ee+R*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],x=e[11],g=e[15],y=c*f-l*d,M=o*f-l*u,E=o*d-c*u,R=a*f-l*h,S=a*d-c*h,m=a*u-o*h;return t*(_*y-x*M+g*E)-n*(p*y-x*R+g*S)+s*(p*M-_*R+g*m)-r*(p*E-_*S+x*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],x=e[14],g=e[15],y=t*o-n*a,M=t*c-s*a,E=t*l-r*a,R=n*c-s*o,S=n*l-r*o,m=s*l-r*c,w=h*_-u*p,U=h*x-d*p,P=h*g-f*p,V=u*x-d*_,X=u*g-f*_,W=d*g-f*x,Z=y*W-M*X+E*V+R*P-S*U+m*w;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let se=1/Z;return e[0]=(o*W-c*X+l*V)*se,e[1]=(s*X-n*W-r*V)*se,e[2]=(_*m-x*S+g*R)*se,e[3]=(d*S-u*m-f*R)*se,e[4]=(c*P-a*W-l*U)*se,e[5]=(t*W-s*P+r*U)*se,e[6]=(x*E-p*m-g*M)*se,e[7]=(h*m-d*E+f*M)*se,e[8]=(a*X-o*P+l*w)*se,e[9]=(n*P-t*X-r*w)*se,e[10]=(p*S-_*E+g*y)*se,e[11]=(u*E-h*S-f*y)*se,e[12]=(o*U-a*V-c*w)*se,e[13]=(t*V-n*U+s*w)*se,e[14]=(_*M-p*R-x*y)*se,e[15]=(h*R-u*M+d*y)*se,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,_=a*h,x=a*u,g=o*u,y=c*l,M=c*h,E=c*u,R=n.x,S=n.y,m=n.z;return s[0]=(1-(_+g))*R,s[1]=(f+E)*R,s[2]=(p-M)*R,s[3]=0,s[4]=(f-E)*S,s[5]=(1-(d+g))*S,s[6]=(x+y)*S,s[7]=0,s[8]=(p+M)*m,s[9]=(x-y)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),c=$i.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let l=1/a,h=1/o,u=1/c;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=En,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===En)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===gs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===En)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===gs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new H,Rn=new _t,Bd=new H(0,0,0),Dd=new H(1,1,1),xi=new H,$r=new H,An=new H,uh=new _t,dh=new Wn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,fh=new H,es=new Wn,$n=new _t,ea=new H,Ys=new H,Id=new H,Pd=new Wn,Ah=new H(1,0,0),ph=new H(0,1,0),mh=new H(0,0,1),gh={type:"added"},Ld={type:"removed"},ts={type:"childadded",child:null},_l={type:"childremoved",child:null},vl=!0,Ml=!0,cn=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ri,n=new Wn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new tt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ys,ea,this.up):$n.lookAt(ea,Ys,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),es.setFromRotationMatrix($n),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),ts.child=e,this.dispatchEvent(ts),ts.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ld),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=e}};cn.DEFAULT_UP=new H(0,1,0);var ut=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),g=this._getHandJoint(l,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Cd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return ht.workingToColorSpace(jt.copy(this),e),Math.round(at(jt.r*255,0,255))*65536+Math.round(at(jt.g*255,0,255))*256+Math.round(at(jt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Vt){ht.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Fi),In.s===0&&(In.h=Fi.h),Fi.s===0&&(Fi.h=In.h);let n=Al(In.h,Fi.h,t),s=Al(In.s,Fi.s,t),r=Al(In.l,Fi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new et;et.NAMES=bu;var ys=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new H,ei=new H,El=new H,ti=new H,ns=new H,is=new H,xh=new H,wl=new H,Cl=new H,Sl=new H,bl=new Et,Tl=new Et,Bl=new Et,Es=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ei.subVectors(n,t),El.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(ei),c=Pn.dot(El),l=ei.dot(ei),h=ei.dot(El),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return bl.setScalar(0),Tl.setScalar(0),Bl.setScalar(0),bl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(Tl,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ei.subVectors(e,t),Pn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),wl.subVectors(e,n);let c=ns.dot(wl),l=is.dot(wl);if(c<=0&&l<=0)return t.copy(n);Cl.subVectors(e,s);let h=ns.dot(Cl),u=is.dot(Cl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ns,a);Sl.subVectors(e,r);let f=ns.dot(Sl),p=is.dot(Sl);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(is,o);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return xh.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(xh,o);let g=1/(x+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Js),na.subVectors(this.max,Js),ss.subVectors(e.a,Js),rs.subVectors(e.b,Js),as.subVectors(e.c,Js),!Dl(Nd,ss,rs,as,na)))return!1;_i.subVectors(rs,ss),vi.subVectors(as,rs),Ni.subVectors(ss,as);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return Dl(t,ss,rs,as,na)?(ia.crossVectors(_i,vi),t=[ia.x,ia.y,ia.z],Dl(t,ss,rs,as,na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new H,new H,new H,new H,new H,new H,new H,new H],Ln=new H,ta=new yi,ss=new H,rs=new H,as=new H,_i=new H,vi=new H,Ni=new H,Js=new H,na=new H,ia=new H,Ui=new H,Nd=[1,0,0,0,1,0,0,0,1];function Dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lt=new H,sa=new ve,Ud=0,Ot=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?jo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Su(e,this.array)}};var ws=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=new yi,qs=new H,Rl=new H,Ss=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Od.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Rl)),this.expandByPoint(qs.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gd=0,yn=new _t,Il=new cn,os=new H,pn=new yi,Ks=new yi,Hn=new H,ra=new H,aa=new H,It=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?Cs:ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,pn.min),aa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(ra.addVectors(pn.min,Ks.min),aa.addVectors(pn.max,Ks.max),pn.expandByPoint(ra),pn.expandByPoint(aa)):(pn.expandByPoint(Ks.min),pn.expandByPoint(Ks.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Hn.fromBufferAttribute(o,l),c&&(os.fromBufferAttribute(e,l),Hn.add(os)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new H,c[U]=new H;let h=new H,u=new H,d=new H,f=new ve,p=new ve,_=new ve,x=new H,g=new H;function y(U,P,V){l[U]=l[P]=l[V]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,V),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,V),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let X=1/(p.x*_.y-_.x*p.y);isFinite(X)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(X),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(X),o[U].add(x),o[P].add(x),o[V].add(x),c[U].add(g),c[P].add(g),c[V].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,P=M.length;U<P;++U){let V=M[U],X=V.start,W=V.count;for(let Z=X,se=Math.min(e.count,X+W);Z<se;Z+=3)y(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let E=new H,R=new H,S=new H,m=new H;function w(U){S.fromBufferAttribute(s,U),m.copy(S);let P=o[U];E.copy(P),E.sub(S.multiplyScalar(S.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(m.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(m,E).normalize()),R.crossVectors(m,P);let X=R.dot(c[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,X)}for(let U=0,P=n.count;U<P;++U)l[U]&&w(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,x=c.length;_<x;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new Ot(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_h(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _h(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new H,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Su(e,this.data.array)}},Pl=new H,Hd=new H,zd=new tt,mn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zd.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kd=0,Xn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Gs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fn=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,Zs=new H,cs=new H,hs=new H,us=new ve,js=new ve,Tu=new _t,oa=new H,$s=new H,la=new H,vh=new ve,Ll=new ve,Mh=new ve,Yn=class extends cn{constructor(e=new Fn){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new bs(n,3,0,!1)),ls.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ca(oa.set(-.5,-.5,0),hs,a,cs,s,r),ca($s.set(.5,-.5,0),hs,a,cs,s,r),ca(la.set(.5,.5,0),hs,a,cs,s,r),vh.set(0,0),Ll.set(1,0),Mh.set(1,1);let o=e.ray.intersectTriangle(oa,$s,la,!1,Zs);if(o===null&&(ca($s.set(-.5,.5,0),hs,a,cs,s,r),Ll.set(0,1),o=e.ray.intersectTriangle(oa,la,$s,!1,Zs),o===null))return;let c=e.ray.origin.distanceTo(Zs);c<e.near||c>e.far||t.push({distance:c,point:Zs.clone(),uv:Es.getInterpolation(Zs,oa,$s,la,vh,Ll,Mh,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ca(i,e,t,n,s,r){us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(js.x=r*us.x-s*us.y,js.y=s*us.x+r*us.y):js.copy(us),i.copy(e),i.x+=js.x,i.y+=js.y,i.applyMatrix4(Tu)}var ii=new H,Fl=new H,ha=new H,ua=new H,hr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=ua.dot(this.direction),c=-ua.dot(ha),l=ua.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(ha,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,x=t.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,E=Math.abs(c),R=Math.abs(l),S=Math.abs(h),m,w,U,P,V,X,W,Z,se,ue,ee,fe;if(E>=R&&E>=S?(U=c,X=u,se=p,fe=g,c>=0?(m=l,w=h,P=d,V=f,W=_,Z=x,ue=y,ee=M):(m=h,w=l,P=f,V=d,W=x,Z=_,ue=M,ee=y)):R>=S?(U=l,X=d,se=_,fe=y,l>=0?(m=h,w=c,P=f,V=u,W=x,Z=p,ue=M,ee=g):(m=c,w=h,P=u,V=f,W=p,Z=x,ue=g,ee=M)):(U=h,X=f,se=x,fe=M,h>=0?(m=c,w=l,P=u,V=d,W=p,Z=_,ue=g,ee=y):(m=l,w=c,P=d,V=u,W=_,Z=p,ue=y,ee=g)),U===0)return null;let ce=m/U,pe=w/U,Ce=1/U,Ue=P-ce*X,je=V-pe*X,he=W-ce*se,De=Z-pe*se,Be=ue-ce*fe,Qe=ee-pe*fe,Re=Be*De-Qe*he,We=Ue*Qe-je*Be,vt=he*je-De*Ue;if(s){if(Re<0||We<0||vt<0)return null}else if((Re<0||We<0||vt<0)&&(Re>0||We>0||vt>0))return null;let Ve=Re+We+vt;if(Ve===0)return null;let nt=Ce*(Re*X+We*se+vt*fe);return(Ve>0?nt<0:nt>0)?null:this.at(nt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yh=new _t,Oi=new hr,da=new Ss,Eh=new H,fa=new H,Aa=new H,pa=new H,wh=new H,Ch=new H,Sh=new H,ma=new ve,ga=new ve,xa=new ve,Nl=new Et,_a=new Et,bh=new H,va=new H,mt=class extends cn{constructor(e=new It,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){_a.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Nl.fromBufferAttribute(a[l],t),o?_a.addScaledVector(Nl,u):_a.addScaledVector(Nl.sub(n),u))}n.add(_a)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(da.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(da,Eh)===null||Oi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(yh.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let x=d[p],g=a[x.materialIndex],y=Math.max(x.start,f.start),M=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let E=y,R=M;E<R;E+=3){let S=o.getX(E),m=o.getX(E+1),w=o.getX(E+2);s=Ma(this,g,e,n,l,h,u,S,m,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let x=p,g=_;x<g;x+=3){let y=o.getX(x),M=o.getX(x+1),E=o.getX(x+2);s=Ma(this,a,e,n,l,h,u,y,M,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let x=d[p],g=a[x.materialIndex],y=Math.max(x.start,f.start),M=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let E=y,R=M;E<R;E+=3){let S=E,m=E+1,w=E+2;s=Ma(this,g,e,n,l,h,u,S,m,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let x=p,g=_;x<g;x+=3){let y=x,M=x+1,E=x+2;s=Ma(this,a,e,n,l,h,u,y,M,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Qd(i,e,t,n,s,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ti,o),c===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function Ma(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,fa),i.getVertexAttribute("position",c,Aa),i.getVertexAttribute("position",l,pa);let h=Qd(i,e,t,n,fa,Aa,pa,bh);if(h){let u=new H;Es.getBarycoord(bh,fa,Aa,pa,u),s&&(i.getVertexAttribute("uv",o,ma),i.getVertexAttribute("uv",c,ga),i.getVertexAttribute("uv",l,xa),h.uv=new ve().addScaledVector(ma,u.x).addScaledVector(ga,u.y).addScaledVector(xa,u.z)),r&&(i.getVertexAttribute("uv1",o,ma),i.getVertexAttribute("uv1",c,ga),i.getVertexAttribute("uv1",l,xa),h.uv1=new ve().addScaledVector(ma,u.x).addScaledVector(ga,u.y).addScaledVector(xa,u.z)),a&&(i.getVertexAttribute("normal",o,wh),i.getVertexAttribute("normal",c,Ch),i.getVertexAttribute("normal",l,Sh),h.normal=new H().addScaledVector(wh,u.x).addScaledVector(Ch,u.y).addScaledVector(Sh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new H,materialIndex:0};Es.getNormal(fa,Aa,pa,d.normal),h.face=d,h.barycoord=u}return h}var Ts=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Bt,h=Bt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=new Ss,Vd=new ve(.5,.5),ya=new H,Ei=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],x=r[10],g=r[11],y=r[12],M=r[13],E=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,g-p,R-y).normalize(),s[1].setComponents(l+a,f+h,g+p,R+y).normalize(),s[2].setComponents(l+o,f+u,g+_,R+M).normalize(),s[3].setComponents(l-o,f-u,g-_,R-M).normalize(),n)s[4].setComponents(c,d,x,E).normalize(),s[5].setComponents(l-c,f-d,g-x,R-E).normalize();else if(s[4].setComponents(l-c,f-d,g-x,R-E).normalize(),t===En)s[5].setComponents(l+c,f+d,g+x,R+E).normalize();else if(t===gs)s[5].setComponents(c,d,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Vd.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new _t,Va=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ur=class extends ln{constructor(e=[],t=oi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bs=class extends ln{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends ln{constructor(e,t,n=Nn,s,r,a,o=Bt,c=Bt,l,h=Qn,u=1){if(h!==Qn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends ai{constructor(e,t=Nn,n=oi,s,r,a=Bt,o=Bt,c,l=Qn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function p(_,x,g,y,M,E,R,S,m,w,U){let P=E/m,V=R/w,X=E/2,W=R/2,Z=S/2,se=m+1,ue=w+1,ee=0,fe=0,ce=new H;for(let pe=0;pe<ue;pe++){let Ce=pe*V-W;for(let Ue=0;Ue<se;Ue++){let je=Ue*P-X;ce[_]=je*y,ce[x]=Ce*M,ce[g]=Z,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[x]=0,ce[g]=S>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ue/m),u.push(1-pe/w),ee+=1}}for(let pe=0;pe<w;pe++)for(let Ce=0;Ce<m;Ce++){let Ue=d+Ce+se*pe,je=d+Ce+se*(pe+1),he=d+(Ce+1)+se*(pe+1),De=d+(Ce+1)+se*pe;c.push(Ue,je,De),c.push(je,he,De),fe+=6}o.addGroup(f,fe,U),f+=fe,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},hn=class i extends It{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,x=new H,g=new H;for(let y=0;y<=p;y++){let M=0,E=0,R=0,S=0;if(y<=n){let U=y/n,P=U*Math.PI/2;E=-h-e*Math.cos(P),R=e*Math.sin(P),S=-e*Math.cos(P),M=U*u}else if(y<=n+r){let U=(y-n)/r;E=-h+U*t,R=e,S=0,M=u+U*d}else{let U=(y-n-r)/n,P=U*Math.PI/2;E=h+e*Math.sin(P),R=e*Math.cos(P),S=e*Math.sin(P),M=u+d+U*u}let m=Math.max(0,Math.min(1,M/f)),w=0;y===0?w=-.5/s:y===p&&(w=.5/s);for(let U=0;U<=s;U++){let P=U/s,V=P*Math.PI*2,X=Math.sin(V),W=Math.cos(V);g.x=-R*W,g.y=E,g.z=R*X,o.push(g.x,g.y,g.z),x.set(-R*W,S,R*X),x.normalize(),c.push(x.x,x.y,x.z),l.push(P+w,m)}if(y>0){let U=(y-1)*_;for(let P=0;P<s;P++){let V=U+P,X=U+P+1,W=y*_+P,Z=y*_+P+1;a.push(V,X,W),a.push(X,Z,W)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ar=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new H,h=new ve;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fe=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],x=n/2,g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function y(){let E=new H,R=new H,S=0,m=(t-e)/n;for(let w=0;w<=r;w++){let U=[],P=w/r,V=P*(t-e)+e;for(let X=0;X<=s;X++){let W=X/s,Z=W*c+o,se=Math.sin(Z),ue=Math.cos(Z);R.x=V*se,R.y=-P*n+x,R.z=V*ue,u.push(R.x,R.y,R.z),E.set(se,m,ue).normalize(),d.push(E.x,E.y,E.z),f.push(W,1-P),U.push(p++)}_.push(U)}for(let w=0;w<s;w++)for(let U=0;U<r;U++){let P=_[U][w],V=_[U+1][w],X=_[U+1][w+1],W=_[U][w+1];(e>0||U!==0)&&(h.push(P,V,W),S+=3),(t>0||U!==r-1)&&(h.push(V,X,W),S+=3)}l.addGroup(g,S,0),g+=S}function M(E){let R=p,S=new ve,m=new H,w=0,U=E===!0?e:t,P=E===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,x*P,0),d.push(0,P,0),f.push(.5,.5),p++;let V=p;for(let X=0;X<=s;X++){let Z=X/s*c+o,se=Math.cos(Z),ue=Math.sin(Z);m.x=U*ue,m.y=x*P,m.z=U*se,u.push(m.x,m.y,m.z),d.push(0,P,0),S.x=se*.5+.5,S.y=ue*.5*P+.5,f.push(S.x,S.y),p++}for(let X=0;X<s;X++){let W=R+X,Z=V+X;E===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),w+=3}l.addGroup(g,w,E===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class i extends Fe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pr=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new H,E=new H,R=new H;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],E),f(t[S+2],R),c(M,E,R,y)}function c(y,M,E,R){let S=R+1,m=[];for(let w=0;w<=S;w++){m[w]=[];let U=y.clone().lerp(E,w/S),P=M.clone().lerp(E,w/S),V=S-w;for(let X=0;X<=V;X++)X===0&&w===S?m[w][X]=U:m[w][X]=U.clone().lerp(P,X/V)}for(let w=0;w<S;w++)for(let U=0;U<2*(S-w)-1;U++){let P=Math.floor(U/2);U%2===0?(d(m[w][P+1]),d(m[w+1][P]),d(m[w][P])):(d(m[w][P+1]),d(m[w+1][P+1]),d(m[w+1][P]))}}function l(y){let M=new H;for(let E=0;E<r.length;E+=3)M.x=r[E+0],M.y=r[E+1],M.z=r[E+2],M.normalize().multiplyScalar(y),r[E+0]=M.x,r[E+1]=M.y,r[E+2]=M.z}function h(){let y=new H;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let E=x(y)/2/Math.PI+.5,R=g(y)/Math.PI+.5;a.push(E,1-R)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],E=a[y+2],R=a[y+4],S=Math.max(M,E,R),m=Math.min(M,E,R);S>.9&&m<.1&&(M<.2&&(a[y+0]+=1),E<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let E=y*3;M.x=e[E+0],M.y=e[E+1],M.z=e[E+2]}function p(){let y=new H,M=new H,E=new H,R=new H,S=new ve,m=new ve,w=new ve;for(let U=0,P=0;U<r.length;U+=9,P+=6){y.set(r[U+0],r[U+1],r[U+2]),M.set(r[U+3],r[U+4],r[U+5]),E.set(r[U+6],r[U+7],r[U+8]),S.set(a[P+0],a[P+1]),m.set(a[P+2],a[P+3]),w.set(a[P+4],a[P+5]),R.copy(y).add(M).add(E).divideScalar(3);let V=x(R);_(S,P+0,y,V),_(m,P+2,M,V),_(w,P+4,E,V)}}function _(y,M,E,R){R<0&&y.x===1&&(a[M]=y.x-1),E.x===0&&E.z===0&&(a[M]=R/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ds=class i extends pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ve:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,c=new _t;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rs=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends Rs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Bh=new H,Dh=new H,Ul=new Cc,Ol=new Cc,Gl=new Cc,Is=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Dh.subVectors(s[0],s[1]).add(s[0]),l=Dh);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),x<1e-4&&(x=_),Ul.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,_,x),Ol.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,_,x),Gl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,_,x)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ol.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Gl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ul.calc(c),Ol.calc(c),Gl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Wd(i,e){let t=1-i;return t*t*e}function Xd(i,e){return 2*(1-i)*i*e}function Yd(i,e){return i*i*e}function tr(i,e,t,n){return Wd(i,e)+Xd(i,t)+Yd(i,n)}function Jd(i,e){let t=1-i;return t*t*t*e}function qd(i,e){let t=1-i;return 3*t*t*i*e}function Kd(i,e){return 3*(1-i)*i*i*e}function Zd(i,e){return i*i*i*e}function nr(i,e,t,n,s){return Jd(i,e)+qd(i,t)+Kd(i,n)+Zd(i,s)}var mr=class extends xn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(e,s.x,r.x,a.x,o.x),nr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends xn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(e,s.x,r.x,a.x,o.x),nr(e,s.y,r.y,a.y,o.y),nr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gr=class extends xn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends xn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends xn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(e,s.x,r.x,a.x),tr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends xn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(e,s.x,r.x,a.x),tr(e,s.y,r.y,a.y),tr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Rh(o,c.x,l.x,h.x,u.x),Rh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Is,CubicBezierCurve:mr,CubicBezierCurve3:Xa,EllipseCurve:Rs,LineCurve:gr,LineCurve3:Ya,QuadraticBezierCurve:xr,QuadraticBezierCurve3:_r,SplineCurve:vr}),qa=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ja[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mr=class extends qa{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gr(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xr(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new mr(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Rs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ps=class extends Mr{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mr().fromJSON(s))}return this}};function jd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=sf(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return yr(r,a,t,o,c,l,0),a}function Bu(i,e,t,n,s){let r;if(s===pf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ih(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ih(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(wr(r),r=r.next),r}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||Dt(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ef(i,n,s,r):$d(i)){e.push(c.i,i.i,l.i),wr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=tf(ki(i),e),yr(i,e,t,n,s,r,2)):a===2&&nf(i,e,t,n,s,r):yr(ki(i),e,t,n,s,r,1);break}}}function $d(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&er(s,o,r,c,a,l,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ef(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),_=Math.max(o,c,l),x=Math.max(h,u,d),g=Wl(f,p,e,t,n),y=Wl(_,x,e,t,n),M=i.prevZ,E=i.nextZ;for(;M&&M.z>=g&&E&&E.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=x&&M!==s&&M!==a&&er(o,h,c,u,l,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0||(M=M.prevZ,E.x>=f&&E.x<=_&&E.y>=p&&E.y<=x&&E!==s&&E!==a&&er(o,h,c,u,l,d,E.x,E.y)&&Dt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=x&&M!==s&&M!==a&&er(o,h,c,u,l,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;E&&E.z<=y;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=x&&E!==s&&E!==a&&er(o,h,c,u,l,d,E.x,E.y)&&Dt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function tf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ls(n,s)&&Ru(n,t,t.next,s)&&Er(n,s)&&Er(s,n)&&(e.push(n.i,t.i,s.i),wr(t),wr(t.next),t=i=s),t=t.next}while(t!==i);return ki(t)}function nf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&df(a,o)){let c=Iu(a,o);a=ki(a,a.next),c=ki(c,c.next),yr(a,e,t,n,s,r,0),yr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Bu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(uf(l))}s.sort(rf);for(let r=0;r<s.length;r++)t=af(s[r],t);return t}function rf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function af(i,e){let t=of(i,e);if(!t)return e;let n=Iu(t,i);return ki(n,n.next),ki(t,t.next)}function of(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Du(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Er(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&lf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function lf(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function cf(i,e,t,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hf(s)}function hf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Wl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function uf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Du(i,e,t,n,s,r,a,o)}function df(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ff(i,e)&&(Er(i,e)&&Er(e,i)&&Af(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Ls(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function Ru(i,e,t,n){let s=wa(Dt(i,e,t)),r=wa(Dt(i,e,n)),a=wa(Dt(t,n,i)),o=wa(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ea(i,t,e)||r===0&&Ea(i,n,e)||a===0&&Ea(t,i,n)||o===0&&Ea(t,e,n))}function Ea(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wa(i){return i>0?1:i<0?-1:0}function ff(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Er(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Af(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Iu(i,e){let t=Xl(i.i,i.x,i.y),n=Xl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ih(i,e,t,n){let s=Xl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yl=class{static triangulate(e,t,n=2){return jd(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ph(e),Lh(n,e);let a=e.length;t.forEach(Ph);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Lh(n,t[c]);let o=Yl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ph(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cr=class i extends It{constructor(e=new Ps([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:mf,M,E=!1,R,S,m,w;if(g){M=g.getSpacedPoints(h),E=!0,d=!1;let Ae=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,Ae),S=new H,m=new H,w=new H}d||(x=0,f=0,p=0,_=0);let U=o.extractPoints(l),P=U.shape,V=U.holes;!Hi.isClockWise(P)&&(P=P.reverse());for(let Ae=0,we=V.length;Ae<we;Ae++){let ye=V[Ae];Hi.isClockWise(ye)&&(V[Ae]=ye.reverse())}function W(Ae){let ye=10000000000000001e-36,Se=Ae[0];for(let Ee=1;Ee<=Ae.length;Ee++){let $e=Ee%Ae.length,Oe=Ae[$e],Je=Oe.x-Se.x,it=Oe.y-Se.y,ft=Je*Je+it*it,k=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Se.x),Math.abs(Se.y)),Ct=ye*k*k;if(ft<=Ct){Ae.splice($e,1),Ee--;continue}Se=Oe}}W(P),V.forEach(W);let Z=V.length,se=P;for(let Ae=0;Ae<Z;Ae++){let we=V[Ae];P=P.concat(we)}function ue(Ae,we,ye){return we||Ye("ExtrudeGeometry: vec does not exist"),Ae.clone().addScaledVector(we,ye)}let ee=P.length;function fe(Ae,we,ye){let Se,Ee,$e,Oe=Ae.x-we.x,Je=Ae.y-we.y,it=ye.x-Ae.x,ft=ye.y-Ae.y,k=Oe*Oe+Je*Je,Ct=Oe*ft-Je*it;if(Math.abs(Ct)>Number.EPSILON){let st=Math.sqrt(k),C=Math.sqrt(it*it+ft*ft),B=we.x-Je/st,O=we.y+Oe/st,N=ye.x-ft/C,z=ye.y+it/C,v=((N-B)*ft-(z-O)*it)/(Oe*ft-Je*it);Se=B+Oe*v-Ae.x,Ee=O+Je*v-Ae.y;let A=Se*Se+Ee*Ee;if(A<=2)return new ve(Se,Ee);$e=Math.sqrt(A/2)}else{let st=!1;Oe>Number.EPSILON?it>Number.EPSILON&&(st=!0):Oe<-Number.EPSILON?it<-Number.EPSILON&&(st=!0):Math.sign(Je)===Math.sign(ft)&&(st=!0),st?(Se=-Je,Ee=Oe,$e=Math.sqrt(k)):(Se=Oe,Ee=Je,$e=Math.sqrt(k/2))}return new ve(Se/$e,Ee/$e)}let ce=[];for(let Ae=0,we=se.length,ye=we-1,Se=Ae+1;Ae<we;Ae++,ye++,Se++)ye===we&&(ye=0),Se===we&&(Se=0),ce[Ae]=fe(se[Ae],se[ye],se[Se]);let pe=[],Ce,Ue=ce.concat();for(let Ae=0,we=Z;Ae<we;Ae++){let ye=V[Ae];Ce=[];for(let Se=0,Ee=ye.length,$e=Ee-1,Oe=Se+1;Se<Ee;Se++,$e++,Oe++)$e===Ee&&($e=0),Oe===Ee&&(Oe=0),Ce[Se]=fe(ye[Se],ye[$e],ye[Oe]);pe.push(Ce),Ue=Ue.concat(Ce)}let je;if(x===0)je=Hi.triangulateShape(se,V);else{let Ae=[],we=[];for(let ye=0;ye<x;ye++){let Se=ye/x,Ee=f*Math.cos(Se*Math.PI/2),$e=p*Math.sin(Se*Math.PI/2)+_;for(let Oe=0,Je=se.length;Oe<Je;Oe++){let it=ue(se[Oe],ce[Oe],$e);We(it.x,it.y,-Ee),Se===0&&Ae.push(it)}for(let Oe=0,Je=Z;Oe<Je;Oe++){let it=V[Oe];Ce=pe[Oe];let ft=[];for(let k=0,Ct=it.length;k<Ct;k++){let st=ue(it[k],Ce[k],$e);We(st.x,st.y,-Ee),Se===0&&ft.push(st)}Se===0&&we.push(ft)}}je=Hi.triangulateShape(Ae,we)}let he=je.length,De=p+_;for(let Ae=0;Ae<ee;Ae++){let we=d?ue(P[Ae],Ue[Ae],De):P[Ae];E?(m.copy(R.normals[0]).multiplyScalar(we.x),S.copy(R.binormals[0]).multiplyScalar(we.y),w.copy(M[0]).add(m).add(S),We(w.x,w.y,w.z)):We(we.x,we.y,0)}for(let Ae=1;Ae<=h;Ae++)for(let we=0;we<ee;we++){let ye=d?ue(P[we],Ue[we],De):P[we];E?(m.copy(R.normals[Ae]).multiplyScalar(ye.x),S.copy(R.binormals[Ae]).multiplyScalar(ye.y),w.copy(M[Ae]).add(m).add(S),We(w.x,w.y,w.z)):We(ye.x,ye.y,u/h*Ae)}for(let Ae=x-1;Ae>=0;Ae--){let we=Ae/x,ye=f*Math.cos(we*Math.PI/2),Se=p*Math.sin(we*Math.PI/2)+_;for(let Ee=0,$e=se.length;Ee<$e;Ee++){let Oe=ue(se[Ee],ce[Ee],Se);We(Oe.x,Oe.y,u+ye)}for(let Ee=0,$e=V.length;Ee<$e;Ee++){let Oe=V[Ee];Ce=pe[Ee];for(let Je=0,it=Oe.length;Je<it;Je++){let ft=ue(Oe[Je],Ce[Je],Se);E?We(ft.x,ft.y+M[h-1].y,M[h-1].x+ye):We(ft.x,ft.y,u+ye)}}}Be(),Qe();function Be(){let Ae=s.length/3;if(d){let we=0,ye=ee*we;for(let Se=0;Se<he;Se++){let Ee=je[Se];vt(Ee[2]+ye,Ee[1]+ye,Ee[0]+ye)}we=h+x*2,ye=ee*we;for(let Se=0;Se<he;Se++){let Ee=je[Se];vt(Ee[0]+ye,Ee[1]+ye,Ee[2]+ye)}}else{for(let we=0;we<he;we++){let ye=je[we];vt(ye[2],ye[1],ye[0])}for(let we=0;we<he;we++){let ye=je[we];vt(ye[0]+ee*h,ye[1]+ee*h,ye[2]+ee*h)}}n.addGroup(Ae,s.length/3-Ae,0)}function Qe(){let Ae=s.length/3,we=0;Re(se,we),we+=se.length;for(let ye=0,Se=V.length;ye<Se;ye++){let Ee=V[ye];Re(Ee,we),we+=Ee.length}n.addGroup(Ae,s.length/3-Ae,1)}function Re(Ae,we){let ye=Ae.length;for(;--ye>=0;){let Se=ye,Ee=ye-1;Ee<0&&(Ee=Ae.length-1);for(let $e=0,Oe=h+x*2;$e<Oe;$e++){let Je=ee*$e,it=ee*($e+1),ft=we+Se+Je,k=we+Ee+Je,Ct=we+Ee+it,st=we+Se+it;Ve(ft,k,Ct,st)}}}function We(Ae,we,ye){c.push(Ae),c.push(we),c.push(ye)}function vt(Ae,we,ye){nt(Ae),nt(we),nt(ye);let Se=s.length/3,Ee=y.generateTopUV(n,s,Se-3,Se-2,Se-1);dt(Ee[0]),dt(Ee[1]),dt(Ee[2])}function Ve(Ae,we,ye,Se){nt(Ae),nt(we),nt(Se),nt(we),nt(ye),nt(Se);let Ee=s.length/3,$e=y.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);dt($e[0]),dt($e[1]),dt($e[3]),dt($e[1]),dt($e[2]),dt($e[3])}function nt(Ae){s.push(c[Ae*3+0]),s.push(c[Ae*3+1]),s.push(c[Ae*3+2])}function dt(Ae){r.push(Ae.x),r.push(Ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ja[s.type]().fromJSON(s)),new i(n,e.options)}},mf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ve(r,a),new ve(o,c),new ve(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ve(a,1-c),new ve(l,1-u),new ve(d,1-p),new ve(_,1-g)]:[new ve(o,1-c),new ve(h,1-u),new ve(f,1-p),new ve(x,1-g)]}};function gf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fs=class i extends pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var tn=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],_=[],x=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<l;M++){let E=M*u-r;p.push(E,-y,0),_.push(0,0,1),x.push(M/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let M=y+l*g,E=y+l*(g+1),R=y+1+l*(g+1),S=y+1+l*g;f.push(M,E,S),f.push(E,R,S)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sr=class i extends It{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new H,p=new ve;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let g=r+x/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let x=_*(n+1);for(let g=0;g<n;g++){let y=g+x,M=y,E=y+n+1,R=y+n+2,S=y+1;o.push(M,E,S),o.push(E,R,S)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var At=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new H,d=new H,f=[],p=[],_=[],x=[];for(let g=0;g<=n;g++){let y=[],M=g/n,E=a+M*o,R=e*Math.cos(E),S=Math.sqrt(e*e-R*R),m=0;g===0&&a===0?m=.5/t:g===n&&c===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let U=w/t,P=s+U*r;u.x=-S*Math.cos(P),u.y=R,u.z=S*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(U+m,1-M),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=h[g][y+1],E=h[g][y],R=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(M,E,S),(g!==n-1||c<Math.PI)&&f.push(E,R,S)}this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ft=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new H,f=new H,p=new H;for(let _=0;_<=n;_++){let x=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(x))*Math.cos(y),f.y=(e+t*Math.cos(x))*Math.sin(y),f.z=t*Math.sin(x),l.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let g=(s+1)*_+x-1,y=(s+1)*(_-1)+x-1,M=(s+1)*(_-1)+x,E=(s+1)*_+x;c.push(g,y,E),c.push(y,M,E)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var br=class i extends It{constructor(e=new _r(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,c=new H,l=new ve,h=new H,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function _(){for(let M=0;M<t;M++)x(M);x(r===!1?t:0),y(),g()}function x(M){h=e.getPointAt(M/t,h);let E=a.normals[M],R=a.binormals[M];for(let S=0;S<=s;S++){let m=S/s*Math.PI*2,w=Math.sin(m),U=-Math.cos(m);c.x=U*E.x+w*R.x,c.y=U*E.y+w*R.y,c.z=U*E.z+w*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let E=1;E<=s;E++){let R=(s+1)*(M-1)+(E-1),S=(s+1)*M+(E-1),m=(s+1)*M+E,w=(s+1)*(M-1)+E;p.push(R,S,w),p.push(S,m,w)}}function y(){for(let M=0;M<=t;M++)for(let E=0;E<=s;E++)l.x=M/t,l.y=E/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fh(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Pu={clone:Ji,merge:nn},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Za=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wi=class extends Za{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wt=class extends Xn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new et(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ja=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,o=2*t-n;break;case Vl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:a=e,c=2*n-t;break;case Vl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,x=_*p,g=-d*x+2*d*_-d*p,y=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*x+(1.5+f)*_+.5*p,E=f*x-f*_;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+y*a[l+R]+M*a[c+R]+E*a[u+R];return r}},to=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},no=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},io=class extends Ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let x=0;x!==o;++x)r[x]=a[l+x]*_+a[c+x]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[l+p],x=a[c+p],g=f*d+p*2,y=u[g],M=u[g+1],E=e*d+p*2,R=h[E],S=h[E+1],m=yf(n,t,y,R,s);r[p]=Lu(m,_,M,S,x)}return r}};function Lu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Lu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Mf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var _n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ca(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ca(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ca(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ye("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&wd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ga;var Si=class extends _n{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ir;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="number";var ao=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Tr=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends _n{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ir;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new lo,co=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ns=class extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hl=new _t,Oh=new H,Gh=new H,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new H,ba=new Wn,zn=new H,Dr=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,ba,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sa,ba,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new H,Hh=new ve,zh=new ve,$t=class extends Dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,zh),t.subVectors(zh,Hh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rr=class extends Dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jl=class extends ho{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Jl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fs=-90,As=1,Us=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(fs,As,e,t);s.layers=this.layers,this.add(s);let r=new $t(fs,As,e,t);r.layers=this.layers,this.add(r);let a=new $t(fs,As,e,t);a.layers=this.layers,this.add(a);let o=new $t(fs,As,e,t);o.layers=this.layers,this.add(o);let c=new $t(fs,As,e,t);c.layers=this.layers,this.add(c);let l=new $t(fs,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uo=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",Ef=new RegExp("["+bc+"]","g"),Tc="[^"+bc+"]",wf="[^"+bc.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Sf=/(WCOD+)?/.source.replace("WCOD",wf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Bf=new RegExp("^"+Cf+Sf+bf+Tf+"$"),Df=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],ql=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(e){let t=Bf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Df.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(t.objectIndex)||Ta.includes(s)||Ta.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ql;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U0=new Float32Array(1);var kh=new _t,Ir=class{constructor(e,t,n=0,s=1/0){this.ray=new hr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(e,t=!0,n=[]){return Kl(e,this,n,t),n.sort(Qh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kl(e[s],this,n,t);return n.sort(Qh),n}};function Qh(i,e){return i.distance-e.distance}function Kl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kl(r[a],e,t,!0)}}var Zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bc(i,e,t,n){let s=Rf(n);switch(t){case gc:return i*e;case _c:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case Di:return i*e*2/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case xc:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:case wo:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case Co:case So:case To:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case zr:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case Xo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rf(i){switch(i){case un:case fc:return{byteLength:1,components:1};case Hs:case Ac:case Un:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Nn:case po:case dn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function id(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Of(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let x=d[p];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,eA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lA=`#define PI 3.141592653589793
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
} // validated`,cA=`vec3 transformedNormal = objectNormal;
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
#endif`,hA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AA="gl_FragColor = linearToOutputTexel( gl_FragColor );",pA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mA=`#ifdef USE_ENVMAP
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
#endif`,gA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xA=`#ifdef USE_ENVMAP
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
#endif`,_A=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vA=`#ifdef USE_ENVMAP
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
#endif`,MA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,SA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,DA=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,RA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FA=`PhysicalMaterial material;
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
#endif`,NA=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,UA=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,OA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,GA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,zA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JA=`#if defined( USE_POINTS_UV )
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
#endif`,qA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jA=`#if defined( USE_MORPHCOLORS )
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
#endif`,$A=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,tm=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Gf,alphahash_pars_fragment:Hf,alphamap_fragment:zf,alphamap_pars_fragment:kf,alphatest_fragment:Qf,alphatest_pars_fragment:Vf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:Yf,batching_vertex:Jf,begin_vertex:qf,beginnormal_vertex:Kf,bsdfs:Zf,iridescence_fragment:jf,bumpmap_pars_fragment:$f,clipping_planes_fragment:eA,clipping_planes_pars_fragment:tA,clipping_planes_pars_vertex:nA,clipping_planes_vertex:iA,color_fragment:sA,color_pars_fragment:rA,color_pars_vertex:aA,color_vertex:oA,common:lA,defaultnormal_vertex:cA,displacementmap_pars_vertex:hA,displacementmap_vertex:uA,emissivemap_fragment:dA,emissivemap_pars_fragment:fA,colorspace_fragment:AA,colorspace_pars_fragment:pA,envmap_fragment:mA,envmap_common_pars_fragment:gA,envmap_pars_fragment:xA,envmap_pars_vertex:_A,envmap_physical_pars_fragment:DA,envmap_vertex:vA,fog_vertex:MA,fog_pars_vertex:yA,fog_fragment:EA,fog_pars_fragment:wA,gradientmap_pars_fragment:CA,lightmap_pars_fragment:SA,lights_lambert_fragment:bA,lights_lambert_pars_fragment:TA,lights_pars_begin:BA,lights_toon_fragment:RA,lights_toon_pars_fragment:IA,lights_phong_fragment:PA,lights_phong_pars_fragment:LA,lights_physical_fragment:FA,lights_physical_pars_fragment:NA,lights_fragment_begin:UA,lights_fragment_maps:OA,lights_fragment_end:GA,lightprobes_pars_fragment:HA,logdepthbuf_fragment:zA,logdepthbuf_pars_fragment:kA,logdepthbuf_pars_vertex:QA,logdepthbuf_vertex:VA,map_fragment:WA,map_pars_fragment:XA,map_particle_fragment:YA,map_particle_pars_fragment:JA,metalnessmap_fragment:qA,metalnessmap_pars_fragment:KA,morphinstance_vertex:ZA,morphcolor_vertex:jA,morphnormal_vertex:$A,morphtarget_pars_vertex:ep,morphtarget_vertex:tp,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:Ap,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:Mp,shadowmap_vertex:yp,shadowmask_pars_fragment:Ep,skinbase_vertex:wp,skinning_pars_vertex:Cp,skinning_vertex:Sp,skinnormal_vertex:bp,specularmap_fragment:Tp,specularmap_pars_fragment:Bp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Rp,transmission_fragment:Ip,transmission_pars_fragment:Pp,uv_pars_fragment:Lp,uv_pars_vertex:Fp,uv_vertex:Np,worldpos_vertex:Up,background_vert:Op,background_frag:Gp,backgroundCube_vert:Hp,backgroundCube_frag:zp,cube_vert:kp,cube_frag:Qp,depth_vert:Vp,depth_frag:Wp,distance_vert:Xp,distance_frag:Yp,equirect_vert:Jp,equirect_frag:qp,linedashed_vert:Kp,linedashed_frag:Zp,meshbasic_vert:jp,meshbasic_frag:$p,meshlambert_vert:em,meshlambert_frag:tm,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:Am,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},Xr=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Vi});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=on),new Us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Us(1,10,null),this._boxMesh=new mt(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===oi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nl(i,e,t){return new Xr(i,{minFilter:Xi,generateMipmaps:e,type:Un,colorSpace:sr,depthBuffer:t})}function ks(i,e,t){return new Jn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Xt,blending:Vi,depthTest:!1,depthWrite:!1})}function Nu(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xm=256,Ou=256,_m=512,Ic=class{constructor(e){this._cubeMapGenerator=new tl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zo(6/r),16),xm),o=Math.min(2*a,Ou),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nl(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===oi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zo(s),Ou),_m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vm(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Le={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},jn={basic:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:nn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:nn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new et(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:nn([Le.points,Le.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:nn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:nn([Le.common,Le.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:nn([Le.sprite,Le.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:nn([Le.common,Le.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:nn([Le.lights,Le.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};jn.physical={uniforms:nn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var $o={r:0,b:0,g:0},Mm=new _t,sd=new tt;sd.set(-1,0,0,0,1,0,0,0,1);function ym(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function _(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let m=S.mapping;(m===oi||m===Bi||m===Fr||m===Nr)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(R):S=e.get(S)}return S}function x(R){let S=R.background,m=f.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(R,m));let w=R.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==w){let U=S.image;if(!(U&&(S.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Ic(i)),m.renderTarget=p.fromTexture(S,w,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function g(R){let S=!1,m=_(R);m===null?M(a,o):m&&m.isColor&&(M(m,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,S){let m=_(S);m&&m.isCubeTexture?(l===void 0&&(l=new mt(new en(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Ji(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sd),l.material.toneMapped=ht.getTransfer(m.colorSpace)!==xt,(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new mt(new tn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Ji(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ht.getTransfer(m.colorSpace)!==xt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function M(R,S){R.getRGB($o,Sc(i)),t.buffers.color.setClear($o.r,$o.g,$o.b,S,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,M(a,o)},render:g,addToRenderList:y,dispose:E}}function Em(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(V,X,W,Z,se){let ue=!1,ee=u(V,Z,W,X);r!==ee&&(r=ee,l(r.object)),ue=f(V,Z,W,se),ue&&p(V,Z,W,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,E(V,X,W,Z),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function c(){return i.createVertexArray()}function l(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function u(V,X,W,Z){let se=Z.wireframe===!0,ue=n[X.id];ue===void 0&&(ue={},n[X.id]=ue);let ee=V.isInstancedMesh===!0?V.id:0,fe=ue[ee];fe===void 0&&(fe={},ue[ee]=fe);let ce=fe[W.id];ce===void 0&&(ce={},fe[W.id]=ce);let pe=ce[se];return pe===void 0&&(pe=d(c()),ce[se]=pe),pe}function d(V){let X=[],W=[],Z=[];for(let se=0;se<t;se++)X[se]=0,W[se]=0,Z[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:W,attributeDivisors:Z,object:V,attributes:{},index:null}}function f(V,X,W,Z){let se=r.attributes,ue=X.attributes,ee=0,fe=W.getAttributes();for(let ce in fe)if(fe[ce].location>=0){let Ce=se[ce],Ue=ue[ce];if(Ue===void 0&&(ce==="instanceMatrix"&&V.instanceMatrix&&(Ue=V.instanceMatrix),ce==="instanceColor"&&V.instanceColor&&(Ue=V.instanceColor)),Ce===void 0||Ce.attribute!==Ue||Ue&&Ce.data!==Ue.data)return!0;ee++}return r.attributesNum!==ee||r.index!==Z}function p(V,X,W,Z){let se={},ue=X.attributes,ee=0,fe=W.getAttributes();for(let ce in fe)if(fe[ce].location>=0){let Ce=ue[ce];Ce===void 0&&(ce==="instanceMatrix"&&V.instanceMatrix&&(Ce=V.instanceMatrix),ce==="instanceColor"&&V.instanceColor&&(Ce=V.instanceColor));let Ue={};Ue.attribute=Ce,Ce&&Ce.data&&(Ue.data=Ce.data),se[ce]=Ue,ee++}r.attributes=se,r.attributesNum=ee,r.index=Z}function _(){let V=r.newAttributes;for(let X=0,W=V.length;X<W;X++)V[X]=0}function x(V){g(V,0)}function g(V,X){let W=r.newAttributes,Z=r.enabledAttributes,se=r.attributeDivisors;W[V]=1,Z[V]===0&&(i.enableVertexAttribArray(V),Z[V]=1),se[V]!==X&&(i.vertexAttribDivisor(V,X),se[V]=X)}function y(){let V=r.newAttributes,X=r.enabledAttributes;for(let W=0,Z=X.length;W<Z;W++)X[W]!==V[W]&&(i.disableVertexAttribArray(W),X[W]=0)}function M(V,X,W,Z,se,ue,ee){ee===!0?i.vertexAttribIPointer(V,X,W,se,ue):i.vertexAttribPointer(V,X,W,Z,se,ue)}function E(V,X,W,Z){_();let se=Z.attributes,ue=W.getAttributes(),ee=X.defaultAttributeValues;for(let fe in ue){let ce=ue[fe];if(ce.location>=0){let pe=se[fe];if(pe===void 0&&(fe==="instanceMatrix"&&V.instanceMatrix&&(pe=V.instanceMatrix),fe==="instanceColor"&&V.instanceColor&&(pe=V.instanceColor)),pe!==void 0){let Ce=pe.normalized,Ue=pe.itemSize,je=e.get(pe);if(je===void 0)continue;let he=je.buffer,De=je.type,Be=je.bytesPerElement,Qe=De===i.INT||De===i.UNSIGNED_INT||pe.gpuType===po;if(pe.isInterleavedBufferAttribute){let Re=pe.data,We=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,vt=pe.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ve=0;Ve<ce.locationSize;Ve++)g(ce.location+Ve,Re.meshPerAttribute);V.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ve=0;Ve<ce.locationSize;Ve++)x(ce.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Ve=0;Ve<ce.locationSize;Ve++)M(ce.location+Ve,Ue/ce.locationSize,De,Ce,We*Be,(vt+Ue/ce.locationSize*Ve)*Be,Qe)}else{if(pe.isInstancedBufferAttribute){for(let Re=0;Re<ce.locationSize;Re++)g(ce.location+Re,pe.meshPerAttribute);V.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Re=0;Re<ce.locationSize;Re++)x(ce.location+Re);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Re=0;Re<ce.locationSize;Re++)M(ce.location+Re,Ue/ce.locationSize,De,Ce,Ue*Be,Ue/ce.locationSize*Re*Be,Qe)}}else if(ee!==void 0){let Ce=ee[fe];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(ce.location,Ce);break;case 3:i.vertexAttrib3fv(ce.location,Ce);break;case 4:i.vertexAttrib4fv(ce.location,Ce);break;default:i.vertexAttrib1fv(ce.location,Ce)}}}}y()}function R(){U();for(let V in n){let X=n[V];for(let W in X){let Z=X[W];for(let se in Z){let ue=Z[se];for(let ee in ue)h(ue[ee].object),delete ue[ee];delete Z[se]}}delete n[V]}}function S(V){if(n[V.id]===void 0)return;let X=n[V.id];for(let W in X){let Z=X[W];for(let se in Z){let ue=Z[se];for(let ee in ue)h(ue[ee].object),delete ue[ee];delete Z[se]}}delete n[V.id]}function m(V){for(let X in n){let W=n[X];for(let Z in W){let se=W[Z];if(se[V.id]===void 0)continue;let ue=se[V.id];for(let ee in ue)h(ue[ee].object),delete ue[ee];delete se[V.id]}}}function w(V){for(let X in n){let W=n[X],Z=V.isInstancedMesh===!0?V.id:0,se=W[Z];if(se!==void 0){for(let ue in se){let ee=se[ue];for(let fe in ee)h(ee[fe].object),delete ee[fe];delete se[ue]}delete W[Z],Object.keys(W).length===0&&delete n[X]}}}function U(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function wm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==vn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==un&&m!==dn&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:E,maxSamples:R,samples:S}}function Sm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let y=r?0:n,M=y*4,E=g.clippingState||null;c.value=E,E=h(p,d,M,f);for(let R=0;R!==M;++R)E[R]=t[R];g.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,p!==!0||x===null){let g=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,E=f;M!==_;++M,E+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(x,E),x[E+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Gu=256,bm=3,Tm=20,rd=256,ad=16,Bm=3,Dm=new H,Rm=new et,il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Rm));let x=new Us(n,s,h);return x.position.copy(o),x.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,Zo(e))}_fromTexture(e,t){e.mapping===oi||e.mapping===Bi?this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nl(e,!1,!1),n=Math.log2(e)-bm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Im(),this._integrationMaterial=Pm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(rd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Im(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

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
	`)}function Pm(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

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
	`)}function Lm(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tm}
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
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Fr||f===Nr)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Xr(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Fr||f===Nr,_=f===oi||f===Bi;if(p||_){let x=t.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new il(i)),x=p?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new il(i)),x=p?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,f){return f===Fr?d.mapping=oi:f===Nr&&(d.mapping=Bi),d}function c(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Nm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Um(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function u(p){let _=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,M=x.count>=65535?Cs:ws,E=new M(Math.ceil(y/3)*6,1),R=E.array;if(_!==null){let m=_.array;g=_.version;for(let w=0,U=0;w<y;w+=3){let P=m[w+0],V=m[w+1],X=m[w+2];R[U++]=P,R[U++]=V,R[U++]=V,R[U++]=X,R[U++]=X,R[U++]=P}}else{g=x.version;for(let m=0,w=0;m<y;m+=3){let U=m+0,P=m+1,V=m+2;R[w++]=U,R[w++]=P,R[w++]=P,R[w++]=V,R[w++]=V,R[w++]=U}}E.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,E)}function d(p){let _=r.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Om(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Gm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let E=o.attributes.position.count*M,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let S=new Float32Array(E*R*4*u),m=new lr(S,E,R,u);m.type=dn,m.needsUpdate=!0;let w=M*4;for(let P=0;P<u;P++){let V=x[P],X=g[P],W=y[P],Z=E*R*4*P;for(let se=0;se<V.count;se++){let ue=se*w;f===!0&&(s.fromBufferAttribute(V,se),S[Z+ue+0]=s.x,S[Z+ue+1]=s.y,S[Z+ue+2]=s.z,S[Z+ue+3]=0),p===!0&&(s.fromBufferAttribute(X,se),S[Z+ue+4]=s.x,S[Z+ue+5]=s.y,S[Z+ue+6]=s.z,S[Z+ue+7]=0),_===!0&&(s.fromBufferAttribute(W,se),S[Z+ue+8]=s.x,S[Z+ue+9]=s.y,S[Z+ue+10]=s.z,S[Z+ue+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new ve(E,R)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function zm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var km={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function Qm(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new It;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(h,u),f=new Rr(-1,1,1,-1,0,1),p=null,_=null,x=!1,g,y=null,M=[],E=!1,R=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),c!==null&&c.setSize(S,m);for(let w=0;w<M.length;w++){let U=M[w];U.setSize&&U.setSize(S,m)}},this.setEffects=function(S){M=S,E=M.length>0&&M[0].isRenderPass===!0;let m=a.width,w=a.height;M.length>0&&o===null&&(o=new gn(m,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new gn(m,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&M.some(P=>P.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&l===null&&(l=new ai(m,w),r===!0&&(l.format=Kn,l.type=Yi)),a.dispose(),a.depthTexture=U?l:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let P=0;P<M.length;P++){let V=M[P];V.setSize&&V.setSize(m,w),U&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(l)}},this.begin=function(S,m){if(x||S.toneMapping===qn&&M.length===0)return!1;if(y=m,m!==null){let w=m.width,U=m.height;(a.width!==w||a.height!==U)&&this.setSize(w,U)}return E===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=qn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=g,x=!0;let m=performance.now(),w=(m-R)/1e3;R=m;let U=a,P=o;for(let V=0;V<M.length;V++){let X=M[V];X.enabled!==!1&&(X.render(S,P,U,w),X.needsSwap!==!1&&(U=P,P=P===o?c:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},ht.getTransfer(p)===xt&&(u.defines.SRGB_TRANSFER="");let V=km[_];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,S.setRenderTarget(y),S.render(d,f),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var od=new ln,ld=new ai(1,1),cd=new dr(1),hd=new lr,ud=new Qa,dd=new ur,Hu=[],zu=[],ku=new Float32Array(16),Qu=new Float32Array(9),Vu=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ht(t,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),zt(t,n)}}function qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ht(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),zt(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ht(t,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),zt(t,n)}}function Zm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=yc,i.needsUpdate=!0),i}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(ld):r=od,t.setTexture2D(e||r,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(cd):r=dd,t.setTextureCube(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function cg(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return Xm;case 35666:return Ym;case 35674:return Jm;case 35675:return qm;case 35676:return Km;case 5124:case 35670:return Zm;case 35667:case 35671:return jm;case 35668:case 35672:return $m;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,e){i.uniform1fv(this.addr,e)}function ug(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function dg(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function fg(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ag(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pg(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mg(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gg(i,e){i.uniform1iv(this.addr,e)}function xg(i,e){i.uniform2iv(this.addr,e)}function _g(i,e){i.uniform3iv(this.addr,e)}function vg(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function yg(i,e){i.uniform2uiv(this.addr,e)}function Eg(i,e){i.uniform3uiv(this.addr,e)}function wg(i,e){i.uniform4uiv(this.addr,e)}function Cg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(ld):a=od;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ud,r[a])}function bg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(cd):a=dd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Tg(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hd,r[a])}function Bg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return Ag;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return yg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Tg}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cg(t.type)}},Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bg(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function Dg(i,e,t){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wu(t,l===void 0?new Pc(o,i,e):new Lc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Fc(o),Wu(t,u)),t=u}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Dg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rg=37297,Ig=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yu=new tt;function Lg(i){ht._getMatrix(Yu,ht.workingColorSpace,i);let e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case rr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),o)}else return r}function Fg(i,e){let t=Lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ng={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Lr]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function Ug(i,e){let t=Ng[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new H;function Og(){ht.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wr(i){return i!==""}function qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(kg,Qg)}function Qg(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nc(t)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(Vg,Wg)}function Wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Xg={[Pr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return Xg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jg={[Bi]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[sc]:"ENVMAP_BLENDING_MULTIPLY",[hu]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Yg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qg(t),u=Zg(t),d=Gg(t),f=Hg(r),p=s.createProgram(),_,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wr).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wr).join(`
`),x.length>0&&(x+=`
`)):(_=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),x=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?rt.tonemapping_pars_fragment:"",t.toneMapping!==qn?Ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),Og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Nc(a),a=qu(a,t),a=Ku(a,t),o=Nc(o),o=qu(o,t),o=Ku(o,t),a=Zu(a),o=Zu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+_+a,M=g+x+o,E=Xu(s,s.VERTEX_SHADER,y),R=Xu(s,s.FRAGMENT_SHADER,M);s.attachShader(p,E),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(R)||"",Z=V.trim(),se=X.trim(),ue=W.trim(),ee=!0,fe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,R);else{let ce=Ju(s,E,"vertex"),pe=Ju(s,R,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+ce+`
`+pe)}else Z!==""?qe("WebGLProgram: Program Info Log:",Z):(se===""||ue==="")&&(fe=!1);fe&&(P.diagnostics={runnable:ee,programLog:Z,vertexShader:{log:se,prefix:_},fragmentShader:{log:ue,prefix:x}})}s.deleteShader(E),s.deleteShader(R),m=new zs(s,p),w=zg(s,p)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Rg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ig++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=R,this}var $g=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function e0(i){return i===Di||i===zr||i===kr}function t0(i,e,t,n,s,r){let a=new vs,o=new Uc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,w,U,P,V,X){let W=P.fog,Z=V.geometry,se=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,ue=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,ee=e.get(m.envMap||se,ue),fe=d[m.type],ce=n.precision;m.precision!==null&&(ce=n.getMaxPrecision(m.precision),ce!==m.precision&&qe("WebGLProgram.getParameters:",m.precision,"not supported, using",ce,"instead."));let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ce=pe!==void 0?pe.length:0,Ue=0;Z.morphAttributes.position!==void 0&&(Ue=1),Z.morphAttributes.normal!==void 0&&(Ue=2),Z.morphAttributes.color!==void 0&&(Ue=3);let je,he,De,Be;if(fe){let _e=jn[fe];je=_e.vertexShader,he=_e.fragmentShader}else{je=m.vertexShader,he=m.fragmentShader;let _e=o.getVertexShaderStage(m),Ie=o.getFragmentShaderStage(m);o.update(m,_e,Ie),De=_e.id,Be=Ie.id}let Qe=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),We=V.isInstancedMesh===!0,vt=V.isBatchedMesh===!0,Ve=!!m.map,nt=!!m.matcap,dt=!!ee,Ae=dt&&ee.isPMREMTexture===!0,we=!!m.aoMap,ye=!!m.lightMap,Se=!!m.bumpMap&&m.wireframe===!1,Ee=!!m.normalMap,$e=!!m.displacementMap,Oe=!!m.emissiveMap,Je=!!m.metalnessMap,it=!!m.roughnessMap,ft=m.anisotropy>0,k=m.clearcoat>0,Ct=m.diffuseRoughness>0,st=m.dispersion>0,C=m.retroreflectivity>0,B=m.iridescence>0,O=m.sheen>0,N=m.transmission>0,z=ft&&!!m.anisotropyMap,v=k&&!!m.clearcoatMap,A=k&&!!m.clearcoatNormalMap,I=k&&!!m.clearcoatRoughnessMap,L=Ct&&!!m.diffuseRoughnessMap,G=B&&!!m.iridescenceMap,ne=B&&!!m.iridescenceThicknessMap,J=O&&!!m.sheenColorMap,q=O&&!!m.sheenRoughnessMap,j=!!m.specularMap,me=!!m.specularColorMap,ie=!!m.specularIntensityMap,D=N&&!!m.transmissionMap,Y=N&&!!m.thicknessMap,oe=!!m.gradientMap,de=!!m.alphaMap,xe=m.alphaTest>0,re=!!m.alphaHash,ge=!!m.extensions,le=qn;m.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(le=i.toneMapping);let Pe=Ae?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,Me={shaderID:fe,shaderType:m.type,shaderName:m.name,vertexShader:je,fragmentShader:he,defines:m.defines,customVertexShaderID:De,customFragmentShaderID:Be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ce,batching:vt,batchingColor:vt&&V._colorsTexture!==null,instancing:We,instancingColor:We&&V.instanceColor!==null,instancingMorph:We&&V.morphTexture!==null,outputColorSpace:Qe===null?i.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ve,matcap:nt,envMap:dt,envMapMode:dt&&ee.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Pe.length-1:null,envMapSize:Ae?Pe[0].width:null,aoMap:we,lightMap:ye,bumpMap:Se,normalMap:Ee,displacementMap:$e,emissiveMap:Oe,normalMapObjectSpace:Ee&&m.normalMapType===Au,normalMapTangentSpace:Ee&&m.normalMapType===Qr,packedNormalMap:Ee&&m.normalMapType===Qr&&e0(m.normalMap.format),metalnessMap:Je,roughnessMap:it,anisotropy:ft,anisotropyMap:z,clearcoat:k,clearcoatMap:v,clearcoatNormalMap:A,clearcoatRoughnessMap:I,diffuseRoughness:Ct,diffuseRoughnessMap:L,dispersion:st,retroreflection:C,iridescence:B,iridescenceMap:G,iridescenceThicknessMap:ne,sheen:O,sheenColorMap:J,sheenRoughnessMap:q,specularMap:j,specularColorMap:me,specularIntensityMap:ie,transmission:N,transmissionMap:D,thicknessMap:Y,gradientMap:oe,opaque:m.transparent===!1&&m.blending===Gs&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:re,combine:m.combine,mapUv:Ve&&f(m.map.channel),aoMapUv:we&&f(m.aoMap.channel),lightMapUv:ye&&f(m.lightMap.channel),bumpMapUv:Se&&f(m.bumpMap.channel),normalMapUv:Ee&&f(m.normalMap.channel),displacementMapUv:$e&&f(m.displacementMap.channel),emissiveMapUv:Oe&&f(m.emissiveMap.channel),metalnessMapUv:Je&&f(m.metalnessMap.channel),roughnessMapUv:it&&f(m.roughnessMap.channel),anisotropyMapUv:z&&f(m.anisotropyMap.channel),clearcoatMapUv:v&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:G&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:J&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(m.sheenRoughnessMap.channel),specularMapUv:j&&f(m.specularMap.channel),specularColorMapUv:me&&f(m.specularColorMap.channel),specularIntensityMapUv:ie&&f(m.specularIntensityMap.channel),transmissionMapUv:D&&f(m.transmissionMap.channel),thicknessMapUv:Y&&f(m.thicknessMap.channel),alphaMapUv:de&&f(m.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ee||ft),vertexNormals:!!Z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(Ve||de),fog:!!W,useFog:m.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||Z.attributes.normal===void 0&&Ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ve&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===xt,decodeVideoTextureEmissive:Oe&&m.emissiveMap.isVideoTexture===!0&&ht.getTransfer(m.emissiveMap.colorSpace)===xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yt,flipSided:m.side===Xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ge&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&m.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function _(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)w.push(U),w.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(x(w,m),g(w,m)),w.push(m.customProgramCacheKey),w.join()}function x(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function g(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let w=d[m.type],U;if(w){let P=jn[w];U=Pu.clone(P.uniforms)}else U=m.uniforms;return U}function M(m,w){let U=h.get(w);return U!==void 0?++U.usedTimes:(U=new jg(i,w,m,s),l.push(U),h.set(w,U)),U}function E(m){if(--m.usedTimes===0){let w=l.indexOf(m);l[w]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:E,releaseShaderCache:R,programs:l,dispose:S}}function n0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,x,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=x,y.group=g),e++,y}function c(d,f,p,_,x,g,y){y.reversedDepth===!0&&(x=-x);let M=o(d,f,p,_,x,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(d,f,p,_,x,g){let y=o(d,f,p,_,x,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||i0),n.length>1&&n.sort(f||$u),s.length>1&&s.sort(f||$u)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function s0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ed,i.set(n,[a])):s>=r.length?(a=new ed,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new et};break;case"SpotLight":t={position:new H,direction:new H,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function a0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o0=0;function l0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c0(i){let e=new r0,t=a0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new _t,a=new _t;function o(l){let h=0,u=0,d=0,f=0,p=0,_=0,x=0,g=0,y=0,M=0,E=0,R=0,S=0,m=0,w=0,U=0;l.sort(l0);for(let V=0,X=l.length;V<X;V++){let W=l[V],Z=W.color,se=W.intensity,ue=W.distance,ee=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Di?ee=W.shadow.map.texture:ee=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=Z.r*se,u+=Z.g*se,d+=Z.b*se;else if(W.isSunLight){let fe=e.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let ce=W.shadow,pe=t.get(W);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),n.sunShadow[p]=pe,n.sunShadowMap[p]=ee;let Ce=ce.getViewportCount();for(let Ue=0;Ue<Ce;Ue++)n.sunShadowMatrix[_+Ue]=ce.getMatrix(Ue),n.sunShadowCascade[_+Ue]=ce._cascadeData[Ue];_+=Ce,p++}n.sun[f]=fe,f++}else if(W.isDirectionalLight){let fe=e.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let ce=W.shadow,pe=t.get(W);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize=ce.mapSize,n.directionalShadow[x]=pe,n.directionalShadowMap[x]=ee,n.directionalShadowMatrix[x]=W.shadow.matrix,R++}n.directional[x]=fe,x++}else if(W.isSpotLight){let fe=e.get(W);fe.position.setFromMatrixPosition(W.matrixWorld),fe.color.copy(Z).multiplyScalar(se),fe.distance=ue,fe.coneCos=Math.cos(W.angle),fe.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),fe.decay=W.decay,n.spot[y]=fe;let ce=W.shadow;if(W.map&&(n.spotLightMap[w]=W.map,w++,ce.updateMatrices(W),W.castShadow&&U++),n.spotLightMatrix[y]=ce.matrix,W.castShadow){let pe=t.get(W);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize=ce.mapSize,n.spotShadow[y]=pe,n.spotShadowMap[y]=ee,m++}y++}else if(W.isRectAreaLight){let fe=e.get(W);fe.color.copy(Z).multiplyScalar(se),fe.halfWidth.set(W.width*.5,0,0),fe.halfHeight.set(0,W.height*.5,0),n.rectArea[M]=fe,M++}else if(W.isPointLight){let fe=e.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity),fe.distance=W.distance,fe.decay=W.decay,W.castShadow){let ce=W.shadow,pe=t.get(W);pe.shadowIntensity=ce.intensity,pe.shadowBias=ce.bias,pe.shadowNormalBias=ce.normalBias,pe.shadowRadius=ce.radius,pe.shadowMapSize=ce.mapSize,pe.shadowCameraNear=ce.camera.near,pe.shadowCameraFar=ce.camera.far,n.pointShadow[g]=pe,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=W.shadow.matrix,S++}n.point[g]=fe,g++}else if(W.isHemisphereLight){let fe=e.get(W);fe.skyColor.copy(W.color).multiplyScalar(se),fe.groundColor.copy(W.groundColor).multiplyScalar(se),n.hemi[E]=fe,E++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==x||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==E||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==S||P.numSpotShadows!==m||P.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=x,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,P.sunLength=f,P.directionalLength=x,P.pointLength=g,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=E,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=S,P.numSpotShadows=m,P.numSpotMaps=w,n.version=o0++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,x=0,g=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let E=l[y];if(E.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),u++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(E.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function td(i){let e=new c0(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function h0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new td(i),e.set(s,[o])):r>=a.length?(o=new td(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],A0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],nd=new _t,Vr=new H,Rc=new H;function p0(i,e,t){let n=new Ei,s=new ve,r=new ve,a=new Et,o=new ja,c=new $a,l={},h=t.maxTextureSize,u={[Ti]:Xt,[Xt]:Ti,[Yt]:Yt},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let g=this.type;this.render=function(S,m,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===fo&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Vi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let W=g!==this.type;W&&m.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(se=>se.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,se=S.length;Z<se;Z++){let ue=S[Z],ee=ue.shadow;if(ee===void 0){qe("WebGLShadowMap:",ue,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let fe=ee.getFrameExtents();s.multiply(fe),r.copy(ee.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,ee.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,ee.mapSize.y=r.y));let ce=i.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=ce,ee.map===null||W===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===Os){if(ue.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new gn(s.x,s.y,{format:Di,type:Un,minFilter:on,magFilter:on,generateMipmaps:!1}),ee.map.texture.name=ue.name+".shadowMap",ee.map.depthTexture=new ai(s.x,s.y,dn),ee.map.depthTexture.name=ue.name+".shadowMapDepth",ee.map.depthTexture.format=Qn,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Bt,ee.map.depthTexture.magFilter=Bt}else ue.isPointLight?(ee.map=new Xr(s.x),ee.map.depthTexture=new dr(s.x,Nn)):(ee.map=new gn(s.x,s.y),ee.map.depthTexture=new ai(s.x,s.y,Nn)),ee.map.depthTexture.name=ue.name+".shadowMap",ee.map.depthTexture.format=Qn,this.type===Pr?(ee.map.depthTexture.compareFunction=ce?Mc:vc,ee.map.depthTexture.minFilter=on,ee.map.depthTexture.magFilter=on):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Bt,ee.map.depthTexture.magFilter=Bt);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);let pe=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();ue.isPointLight!==!0&&ee.updateMatrices(ue,w);let Ce=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:w.layers;for(let Ue=0;Ue<pe;Ue++){let je=ee.getCamera(Ue);if(ue.isPointLight){let he=ee.camera,De=ee.matrix,Be=ue.distance||he.far;Be!==he.far&&(he.far=Be,he.updateProjectionMatrix()),Vr.setFromMatrixPosition(ue.matrixWorld),he.position.copy(Vr),Rc.copy(he.position),Rc.add(f0[Ue]),he.up.copy(A0[Ue]),he.lookAt(Rc),he.updateMatrixWorld(),De.makeTranslation(-Vr.x,-Vr.y,-Vr.z),nd.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(nd,he.coordinateSystem,he.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)i.setRenderTarget(ee.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget(ee.map),i.clear());let he=ee.getViewport(Ue);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),X.viewport(a)}n=ee.getFrustum(Ue),E(m,w,je,ue,Ce,this.type)}ee.isPointLightShadow!==!0&&this.type===Os&&y(ee,w),ee.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(U,P,V)};function y(S,m){let w=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(s.x,s.y,{format:Di,type:Un}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,w,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,w,f,_,null)}function M(S,m,w,U){let P=null,V=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)P=V;else if(P=w.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let X=P.uuid,W=m.uuid,Z=l[X];Z===void 0&&(Z={},l[X]=Z);let se=Z[W];se===void 0&&(se=P.clone(),Z[W]=se,m.addEventListener("dispose",R)),P=se}if(P.visible=m.visible,P.wireframe=m.wireframe,U===Os?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:u[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=w}return P}function E(S,m,w,U,P,V){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&V===Os)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let Z=e.update(S),se=S.material;if(Array.isArray(se)){let ue=Z.groups;for(let ee=0,fe=ue.length;ee<fe;ee++){let ce=ue[ee],pe=se[ce.materialIndex];if(pe&&pe.visible){let Ce=M(S,pe,U,V);S.onBeforeShadow(i,S,m,w,Z,Ce,ce),i.renderBufferDirect(w,null,Z,Ce,S,ce),S.onAfterShadow(i,S,m,w,Z,Ce,ce)}}}else if(se.visible){let ue=M(S,se,U,V);S.onBeforeShadow(i,S,m,w,Z,ue,null),i.renderBufferDirect(w,null,Z,ue,S,null),S.onAfterShadow(i,S,m,w,Z,ue,null)}}let W=S.children;for(let Z=0,se=W.length;Z<se;Z++)E(W[Z],m,w,U,P,V)}function R(S){S.target.removeEventListener("dispose",R);for(let w in l){let U=l[w],P=S.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function m0(i,e){function t(){let D=!1,Y=new Et,oe=null,de=new Et(0,0,0,0);return{setMask:function(xe){oe!==xe&&!D&&(i.colorMask(xe,xe,xe,xe),oe=xe)},setLocked:function(xe){D=xe},setClear:function(xe,re,ge,le,Pe){Pe===!0&&(xe*=le,re*=le,ge*=le),Y.set(xe,re,ge,le),de.equals(Y)===!1&&(i.clearColor(xe,re,ge,le),de.copy(Y))},reset:function(){D=!1,oe=null,de.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,oe=null,de=null,xe=null;return{setReversed:function(re){if(Y!==re){let ge=e.get("EXT_clip_control");re?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),Y=re;let le=xe;xe=null,this.setClear(le)}},getReversed:function(){return Y},setTest:function(re){re?Re(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(re){oe!==re&&!D&&(i.depthMask(re),oe=re)},setFunc:function(re){if(Y&&(re=wu[re]),de!==re){switch(re){case Ra:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=re}},setLocked:function(re){D=re},setClear:function(re){xe!==re&&(xe=re,Y&&(re=1-re),i.clearDepth(re))},reset:function(){D=!1,oe=null,de=null,xe=null,Y=!1}}}function s(){let D=!1,Y=null,oe=null,de=null,xe=null,re=null,ge=null,le=null,Pe=null;return{setTest:function(Me){D||(Me?Re(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(Me){Y!==Me&&!D&&(i.stencilMask(Me),Y=Me)},setFunc:function(Me,_e,Ie){(oe!==Me||de!==_e||xe!==Ie)&&(i.stencilFunc(Me,_e,Ie),oe=Me,de=_e,xe=Ie)},setOp:function(Me,_e,Ie){(re!==Me||ge!==_e||le!==Ie)&&(i.stencilOp(Me,_e,Ie),re=Me,ge=_e,le=Ie)},setLocked:function(Me){D=Me},setClear:function(Me){Pe!==Me&&(i.clearStencil(Me),Pe=Me)},reset:function(){D=!1,Y=null,oe=null,de=null,xe=null,re=null,ge=null,le=null,Pe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,x=!1,g=null,y=null,M=null,E=null,R=null,S=null,m=null,w=new et(0,0,0),U=0,P=!1,V=null,X=null,W=null,Z=null,se=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,fe=0,ce=i.getParameter(i.VERSION);ce.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ce)[1]),ee=fe>=1):ce.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),ee=fe>=2);let pe=null,Ce={},Ue=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),he=new Et().fromArray(Ue),De=new Et().fromArray(je);function Be(D,Y,oe,de){let xe=new Uint8Array(4),re=i.createTexture();i.bindTexture(D,re),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<oe;ge++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Y+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return re}let Qe={};Qe[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),Qe[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qe[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(ms),Ee(!1),$e(jl),Re(i.CULL_FACE),ye(Vi);function Re(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function We(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function vt(D,Y){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[D]===Y?!1:(i.bindFramebuffer(D,Y),d[D]=Y,!0)}function Ve(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function nt(D,Y){let oe=p,de=!1;if(D){oe=f.get(Y),oe===void 0&&(oe=[],f.set(Y,oe));let xe=D.textures;if(oe.length!==xe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ge=xe.length;re<ge;re++)oe[re]=i.COLOR_ATTACHMENT0+re;oe.length=xe.length,de=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,de=!0);de&&i.drawBuffers(oe)}function dt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Ae={[Wi]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};Ae[qh]=i.MIN,Ae[Kh]=i.MAX;let we={[Zh]:i.ZERO,[jh]:i.ONE,[$h]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[tu]:i.DST_ALPHA,[eu]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[nu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(D,Y,oe,de,xe,re,ge,le,Pe,Me){if(D===Vi){x===!0&&(We(i.BLEND),x=!1);return}if(x===!1&&(Re(i.BLEND),x=!0),D!==Xh){if(D!==g||Me!==P){if((y!==Wi||R!==Wi)&&(i.blendEquation(i.FUNC_ADD),y=Wi,R=Wi),Me)switch(D){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",D);break}else switch(D){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",D);break}M=null,E=null,S=null,m=null,w.set(0,0,0),U=0,g=D,P=Me}return}xe=xe||Y,re=re||oe,ge=ge||de,(Y!==y||xe!==R)&&(i.blendEquationSeparate(Ae[Y],Ae[xe]),y=Y,R=xe),(oe!==M||de!==E||re!==S||ge!==m)&&(i.blendFuncSeparate(we[oe],we[de],we[re],we[ge]),M=oe,E=de,S=re,m=ge),(le.equals(w)===!1||Pe!==U)&&(i.blendColor(le.r,le.g,le.b,Pe),w.copy(le),U=Pe),g=D,P=!1}function Se(D,Y){D.side===Yt?We(i.CULL_FACE):Re(i.CULL_FACE);let oe=D.side===Xt;Y&&(oe=!oe),Ee(oe),D.blending===Gs&&D.transparent===!1?ye(Vi):ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let de=D.stencilWrite;o.setTest(de),de&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){V!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),V=D)}function $e(D){D!==Vh?(Re(i.CULL_FACE),D!==X&&(D===jl?i.cullFace(i.BACK):D===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),X=D}function Oe(D){D!==W&&(ee&&i.lineWidth(D),W=D)}function Je(D,Y,oe){D?(Re(i.POLYGON_OFFSET_FILL),(Z!==Y||se!==oe)&&(Z=Y,se=oe,a.getReversed()&&(Y=-Y,oe=-oe),i.polygonOffset(Y,oe))):We(i.POLYGON_OFFSET_FILL)}function it(D){D?Re(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function ft(D){D===void 0&&(D=i.TEXTURE0+ue-1),pe!==D&&(i.activeTexture(D),pe=D)}function k(D,Y,oe){oe===void 0&&(pe===null?oe=i.TEXTURE0+ue-1:oe=pe);let de=Ce[oe];de===void 0&&(de={type:void 0,texture:void 0},Ce[oe]=de),(de.type!==D||de.texture!==Y)&&(pe!==oe&&(i.activeTexture(oe),pe=oe),i.bindTexture(D,Y||Qe[D]),de.type=D,de.texture=Y)}function Ct(){let D=Ce[pe];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function B(){try{i.texSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function O(){try{i.texSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function z(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function v(){try{i.texStorage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function I(){try{i.texImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function L(){try{i.texImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function G(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ne(D,Y){u[D]!==Y&&(i.pixelStorei(D,Y),u[D]=Y)}function J(D){he.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),he.copy(D))}function q(D){De.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),De.copy(D))}function j(D,Y){let oe=l.get(Y);oe===void 0&&(oe=new WeakMap,l.set(Y,oe));let de=oe.get(D);de===void 0&&(de=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,de,de),oe.set(D,de))}function me(D,Y,oe){let xe=l.get(Y).get(D);c[xe]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,oe),c[xe]=oe)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},pe=null,Ce={},d={},c={},f=new WeakMap,p=[],_=null,x=!1,g=null,y=null,M=null,E=null,R=null,S=null,m=null,w=new et(0,0,0),U=0,P=!1,V=null,X=null,W=null,Z=null,se=null,he.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:We,bindFramebuffer:vt,getBoundFramebuffer:Ve,drawBuffers:nt,useProgram:dt,setBlending:ye,setMaterial:Se,setFlipSided:Ee,setCullFace:$e,setLineWidth:Oe,setPolygonOffset:Je,setScissorTest:it,activeTexture:ft,bindTexture:k,unbindTexture:Ct,compressedTexImage2D:st,compressedTexImage3D:C,texImage2D:I,texImage3D:L,pixelStorei:ne,getParameter:G,updateUBOMapping:j,uniformBlockBinding:me,texStorage2D:v,texStorage3D:A,texSubImage2D:B,texSubImage3D:O,compressedTexSubImage2D:N,compressedTexSubImage3D:z,scissor:J,viewport:q,reset:ie}}function g0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(v=>p.delete(v)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,A){return x?new OffscreenCanvas(v,A):ar("canvas")}function y(v,A,I){let L=1,G=z(v);if((G.width>I||G.height>I)&&(L=I/Math.max(G.width,G.height)),L<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let ne=Math.floor(L*G.width),J=Math.floor(L*G.height);d===void 0&&(d=g(ne,J));let q=A?g(ne,J):d;return q.width=ne,q.height=J,q.getContext("2d").drawImage(v,0,0,ne,J),qe("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+ne+"x"+J+")."),q}else return"data"in v&&qe("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),v;return v}function M(v){return v.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function E(v){i.generateMipmap(v)}function R(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(v,A,I,L,G,ne=!1){if(v!==null){if(i[v]!==void 0)return i[v];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let J;L&&(J=e.get("EXT_texture_norm16"),J||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=A;if(A===i.RED&&(I===i.FLOAT&&(q=i.R32F),I===i.HALF_FLOAT&&(q=i.R16F),I===i.UNSIGNED_BYTE&&(q=i.R8),I===i.UNSIGNED_SHORT&&J&&(q=J.R16_EXT),I===i.SHORT&&J&&(q=J.R16_SNORM_EXT)),A===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.R8UI),I===i.UNSIGNED_SHORT&&(q=i.R16UI),I===i.UNSIGNED_INT&&(q=i.R32UI),I===i.BYTE&&(q=i.R8I),I===i.SHORT&&(q=i.R16I),I===i.INT&&(q=i.R32I)),A===i.RG&&(I===i.FLOAT&&(q=i.RG32F),I===i.HALF_FLOAT&&(q=i.RG16F),I===i.UNSIGNED_BYTE&&(q=i.RG8),I===i.UNSIGNED_SHORT&&J&&(q=J.RG16_EXT),I===i.SHORT&&J&&(q=J.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RG8UI),I===i.UNSIGNED_SHORT&&(q=i.RG16UI),I===i.UNSIGNED_INT&&(q=i.RG32UI),I===i.BYTE&&(q=i.RG8I),I===i.SHORT&&(q=i.RG16I),I===i.INT&&(q=i.RG32I)),A===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RGB8UI),I===i.UNSIGNED_SHORT&&(q=i.RGB16UI),I===i.UNSIGNED_INT&&(q=i.RGB32UI),I===i.BYTE&&(q=i.RGB8I),I===i.SHORT&&(q=i.RGB16I),I===i.INT&&(q=i.RGB32I)),A===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),I===i.UNSIGNED_INT&&(q=i.RGBA32UI),I===i.BYTE&&(q=i.RGBA8I),I===i.SHORT&&(q=i.RGBA16I),I===i.INT&&(q=i.RGBA32I)),A===i.RGB&&(I===i.UNSIGNED_SHORT&&J&&(q=J.RGB16_EXT),I===i.SHORT&&J&&(q=J.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),A===i.RGBA){let j=ne?rr:ht.getTransfer(G);I===i.FLOAT&&(q=i.RGBA32F),I===i.HALF_FLOAT&&(q=i.RGBA16F),I===i.UNSIGNED_BYTE&&(q=j===xt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&J&&(q=J.RGBA16_EXT),I===i.SHORT&&J&&(q=J.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function m(v,A){let I;return v?A===null||A===Nn||A===Yi?I=i.DEPTH24_STENCIL8:A===dn?I=i.DEPTH32F_STENCIL8:A===Hs&&(I=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Nn||A===Yi?I=i.DEPTH_COMPONENT24:A===dn?I=i.DEPTH_COMPONENT32F:A===Hs&&(I=i.DEPTH_COMPONENT16),I}function w(v,A){return M(v)===!0||v.isFramebufferTexture&&v.minFilter!==Bt&&v.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?A.mipmaps.length:1}function U(v){let A=new WeakRef(v);n.get(v).__ref=A,p.add(A),_.register(v,A,A)}function P(v){let A=n.get(v).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function V(v){W(v.target)}function X(v){Z(v.target)}function W(v){v.removeEventListener("dispose",V),P(v),ue(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&u.delete(v)}function Z(v){v.removeEventListener("dispose",X),P(v),fe(v)}function se(){for(let v of p){let A=v.deref();A!==void 0&&(A.isRenderTarget===!0?Z(A):W(A))}p.clear(),u.clear()}function ue(v){let A=n.get(v);if(A.__webglInit===void 0)return;let I=v.source,L=f.get(I);if(L){let G=L[A.__cacheKey];G.usedTimes--,G.usedTimes===0&&ee(v),Object.keys(L).length===0&&f.delete(I)}n.remove(v)}function ee(v){let A=n.get(v);i.deleteTexture(A.__webglTexture);let I=v.source,L=f.get(I);delete L[A.__cacheKey],a.memory.textures--}function fe(v){let A=n.get(v);A.__depthDisposeCallback&&A.__depthDisposeCallback();let I=v.depthTexture;if(I&&I.renderTarget===v&&W(I),v.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(A.__webglFramebuffer[G]))for(let ne=0;ne<A.__webglFramebuffer[G].length;ne++)i.deleteFramebuffer(A.__webglFramebuffer[G][ne]);else i.deleteFramebuffer(A.__webglFramebuffer[G]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[G])}else{if(Array.isArray(A.__webglFramebuffer))for(let G=0;G<A.__webglFramebuffer.length;G++)i.deleteFramebuffer(A.__webglFramebuffer[G]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let G=0;G<A.__webglColorRenderbuffer.length;G++)A.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[G]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let L=v.textures;for(let G=0,ne=L.length;G<ne;G++){let J=n.get(L[G]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(L[G])}n.remove(v)}let ce=0;function pe(){ce=0}function Ce(){return ce}function Ue(v){ce=v}function je(){let v=ce;return v>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),ce+=1,v}function he(v){let A=[];return A.push(v.wrapS),A.push(v.wrapT),A.push(v.wrapR||0),A.push(v.magFilter),A.push(v.minFilter),A.push(v.anisotropy),A.push(v.internalFormat),A.push(v.format),A.push(v.type),A.push(v.generateMipmaps),A.push(v.mipmapsAutoUpdate),A.push(v.premultiplyAlpha),A.push(v.flipY),A.push(v.unpackAlignment),A.push(v.colorSpace),A.join()}function De(v,A){let I=n.get(v);if(v.isVideoTexture&&O(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&I.__version!==v.version){let L=v.image;if(L===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(I,v,A);return}}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+A)}function Be(v,A){let I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){ye(I,v,A);return}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+A)}function Qe(v,A){let I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){ye(I,v,A);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+A)}function Re(v,A){let I=n.get(v);if(v.version>0&&I.__version!==v.version){Se(I,v,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+A)}let We={[zi]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},vt={[Bt]:i.NEAREST,[Ao]:i.NEAREST_MIPMAP_NEAREST,[dc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[du]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ve={[mu]:i.NEVER,[yc]:i.ALWAYS,[gu]:i.LESS,[vc]:i.LEQUAL,[xu]:i.EQUAL,[Mc]:i.GEQUAL,[_u]:i.GREATER,[vu]:i.NOTEQUAL};function nt(v,A){let I=A.magFilter,L=A.minFilter;if(A.type===dn&&A.format!==Qn&&A.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((I!==Bt||L!==Bt&&L!==Ao)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Bt,L=L!==Bt&&L!==on&&A.mipmaps.length>0?Ao:Bt),i.texParameteri(v,i.TEXTURE_WRAP_S,We[A.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,We[A.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,We[A.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,vt[I]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,vt[L]),A.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bt||A.minFilter!==dc&&A.minFilter!==Xi||A.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function dt(v,A){let I=!1;v.__webglInit===void 0&&(v.__webglInit=!0,A.addEventListener("dispose",V),U(A));let L=A.source,G=f.get(L);G===void 0&&(G={},f.set(L,G));let ne=he(A);if(ne!==v.__cacheKey){G[ne]===void 0&&(G[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),G[ne].usedTimes++;let J=G[v.__cacheKey];J!==void 0&&(G[v.__cacheKey].usedTimes--,J.usedTimes===0&&ee(A)),v.__cacheKey=ne,v.__webglTexture=G[ne].texture}return I}function Ae(v,A,I){return Math.floor(Math.floor(v/I)/A)}function we(v,A,I,L){let ne=v.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,I,L,A.data);else{ne.sort((ie,D)=>ie.start-D.start);let J=0;for(let ie=1;ie<ne.length;ie++){let D=ne[J],Y=ne[ie],oe=D.start+D.count,de=Ae(Y.start,A.width,4),xe=Ae(D.start,A.width,4);Y.start<=oe+1&&de===xe&&Ae(Y.start+Y.count-1,A.width,4)===de?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++J,ne[J]=Y)}ne.length=J+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ie=0,D=ne.length;ie<D;ie++){let Y=ne[ie],oe=Math.floor(Y.start/4),de=Math.ceil(Y.count/4),xe=oe%A.width,re=Math.floor(oe/A.width),ge=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,re),t.texSubImage2D(i.TEXTURE_2D,0,xe,re,ge,le,I,L,A.data)}v.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ye(v,A,I){let L=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(L=i.TEXTURE_3D);let G=dt(v,A),ne=A.source;t.bindTexture(L,v.__webglTexture,i.TEXTURE0+I);let J=n.get(ne);if(ne.version!==J.__version||G===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let le=ht.getPrimaries(ht.workingColorSpace),Pe=A.colorSpace===li?null:ht.getPrimaries(A.colorSpace),Me=A.colorSpace===li||le===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let j=y(A.image,!1,s.maxTextureSize);j=N(A,j);let me=r.convert(A.format,A.colorSpace),ie=r.convert(A.type),D=S(A.internalFormat,me,ie,A.normalized,A.colorSpace,A.isVideoTexture);nt(L,A);let Y,oe=A.mipmaps,de=A.isVideoTexture!==!0,xe=J.__version===void 0||G===!0,re=ne.dataReady,ge=w(A,j);if(A.isDepthTexture)D=m(A.format===Kn,A.type),xe&&(de?t.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,me,ie,null));else if(A.isDataTexture)if(oe.length>0){de&&xe&&t.texStorage2D(i.TEXTURE_2D,ge,D,oe[0].width,oe[0].height);for(let le=0,Pe=oe.length;le<Pe;le++)Y=oe[le],de?re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,me,ie,Y.data):t.texImage2D(i.TEXTURE_2D,le,D,Y.width,Y.height,0,me,ie,Y.data);A.generateMipmaps=!1}else de?(xe&&t.texStorage2D(i.TEXTURE_2D,ge,D,j.width,j.height),re&&we(A,j,me,ie)):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,me,ie,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){de&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,D,oe[0].width,oe[0].height,j.depth);for(let le=0,Pe=oe.length;le<Pe;le++)if(Y=oe[le],A.format!==vn)if(me!==null)if(de){if(re)if(A.layerUpdates.size>0){let Me=Bc(Y.width,Y.height,A.format,A.type);for(let _e of A.layerUpdates){let Ie=Y.data.subarray(_e*Me/Y.data.BYTES_PER_ELEMENT,(_e+1)*Me/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,_e,Y.width,Y.height,1,me,Ie)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,j.depth,me,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,D,Y.width,Y.height,j.depth,0,Y.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,j.depth,me,ie,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,D,Y.width,Y.height,j.depth,0,me,ie,Y.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{de&&xe&&t.texStorage2D(i.TEXTURE_2D,ge,D,oe[0].width,oe[0].height);for(let le=0,Pe=oe.length;le<Pe;le++)Y=oe[le],A.format!==vn?me!==null?de?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,me,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,le,D,Y.width,Y.height,0,Y.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,me,ie,Y.data):t.texImage2D(i.TEXTURE_2D,le,D,Y.width,Y.height,0,me,ie,Y.data)}else if(A.isDataArrayTexture)if(de){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,D,j.width,j.height,j.depth),re)if(A.layerUpdates.size>0){let le=Bc(j.width,j.height,A.format,A.type);for(let Pe of A.layerUpdates){let Me=j.data.subarray(Pe*le/j.data.BYTES_PER_ELEMENT,(Pe+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,j.width,j.height,1,me,ie,Me)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,me,ie,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,me,ie,j.data);else if(A.isData3DTexture)de?(xe&&t.texStorage3D(i.TEXTURE_3D,ge,D,j.width,j.height,j.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,me,ie,j.data)):t.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,me,ie,j.data);else if(A.isFramebufferTexture){if(xe)if(de)t.texStorage2D(i.TEXTURE_2D,ge,D,j.width,j.height);else{let le=j.width,Pe=j.height;for(let Me=0;Me<ge;Me++)t.texImage2D(i.TEXTURE_2D,Me,D,le,Pe,0,me,ie,null),le>>=1,Pe>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==le){le.appendChild(j),u.add(A),le.onpaint=Ie=>{let ke=Ie.changedElements;for(let Mt of u)ke.includes(Mt.image)&&(Mt.needsUpdate=!0)},le.requestPaint();return}let Pe;try{Pe=le.getElementImageDefaultSize(j)}catch(Ie){if(Ie.name!=="InvalidStateError")throw Ie;le.requestPaint();return}let Me=Math.ceil(Pe.width),_e=Math.ceil(Pe.height);if(Me===0||_e===0)return;(xe||v.__width!==Me||v.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Me,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=Me,v.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Me,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&xe){let le=z(oe[0]);t.texStorage2D(i.TEXTURE_2D,ge,D,le.width,le.height)}for(let le=0,Pe=oe.length;le<Pe;le++)Y=oe[le],de?re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,me,ie,Y):t.texImage2D(i.TEXTURE_2D,le,D,me,ie,Y);A.generateMipmaps=!1}else if(de){if(xe){let le=z(j);t.texStorage2D(i.TEXTURE_2D,ge,D,le.width,le.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ie,j)}else t.texImage2D(i.TEXTURE_2D,0,D,me,ie,j);M(A)&&A.mipmapsAutoUpdate===!0&&E(L),J.__version=ne.version,A.onUpdate&&A.onUpdate(A)}v.__version=A.version}function Se(v,A,I){if(A.image.length!==6)return;let L=dt(v,A),G=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+I);let ne=n.get(G);if(G.version!==ne.__version||L===!0){t.activeTexture(i.TEXTURE0+I);let J=ht.getPrimaries(ht.workingColorSpace),q=A.colorSpace===li?null:ht.getPrimaries(A.colorSpace),j=A.colorSpace===li||J===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,ie=A.image[0]&&A.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!me&&!ie?D[_e]=y(A.image[_e],!0,s.maxCubemapSize):D[_e]=ie?A.image[_e].image:A.image[_e],D[_e]=N(A,D[_e]);let Y=D[0],oe=r.convert(A.format,A.colorSpace),de=r.convert(A.type),xe=S(A.internalFormat,oe,de,A.normalized,A.colorSpace),re=A.isVideoTexture!==!0,ge=ne.__version===void 0||L===!0,le=G.dataReady,Pe=w(A,Y);nt(i.TEXTURE_CUBE_MAP,A);let Me;if(A.isDepthTexture){if(xe=m(A.format===Kn,A.type),ge)if(re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Y.width,Y.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,Y.width,Y.height,0,oe,de,null)}else if(me){re&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,xe,Y.width,Y.height);for(let _e=0;_e<6;_e++){Me=D[_e].mipmaps;for(let Ie=0;Ie<Me.length;Ie++){let ke=Me[Ie];A.format!==vn?oe!==null?re?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,0,0,ke.width,ke.height,oe,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,xe,ke.width,ke.height,0,ke.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,0,0,ke.width,ke.height,oe,de,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie,xe,ke.width,ke.height,0,oe,de,ke.data)}}}else{if(Me=A.mipmaps,re&&ge){Me.length>0&&Pe++;let _e=z(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ie){re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,oe,de,D[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,D[_e].width,D[_e].height,0,oe,de,D[_e].data);for(let Ie=0;Ie<Me.length;Ie++){let Mt=Me[Ie].image[_e].image;re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,0,0,Mt.width,Mt.height,oe,de,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,xe,Mt.width,Mt.height,0,oe,de,Mt.data)}}else{re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,oe,de,D[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,oe,de,D[_e]);for(let Ie=0;Ie<Me.length;Ie++){let ke=Me[Ie];re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,0,0,oe,de,ke.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie+1,xe,oe,de,ke.image[_e])}}}M(A)&&A.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ne.__version=G.version,A.onUpdate&&A.onUpdate(A)}v.__version=A.version}function Ee(v,A,I,L,G,ne){let J=r.convert(I.format,I.colorSpace),q=r.convert(I.type),j=S(I.internalFormat,J,q,I.normalized,I.colorSpace),me=n.get(A),ie=n.get(I);if(ie.__renderTarget=A,!me.__hasExternalTextures){let D=Math.max(1,A.width>>ne),Y=Math.max(1,A.height>>ne);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,ne,j,D,Y,A.depth,0,J,q,null):t.texImage2D(G,ne,j,D,Y,0,J,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),B(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,G,ie.__webglTexture,0,C(A)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,G,ie.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(v,A,I){if(i.bindRenderbuffer(i.RENDERBUFFER,v),A.depthBuffer){let L=A.depthTexture,G=L&&L.isDepthTexture?L.type:null,ne=m(A.stencilBuffer,G),J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,C(A),ne,A.width,A.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,C(A),ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,v)}else{let L=A.textures;for(let G=0;G<L.length;G++){let ne=L[G],J=r.convert(ne.format,ne.colorSpace),q=r.convert(ne.type),j=S(ne.internalFormat,J,q,ne.normalized,ne.colorSpace);B(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,C(A),j,A.width,A.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,C(A),j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(v,A,I){let L=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(A.depthTexture);G.__renderTarget=A;let ne=L?A.depthTexture.image[0]:A.depthTexture.image;(!G.__webglTexture||ne.width!==A.width||ne.height!==A.height)&&(ne.width=A.width,ne.height=A.height,A.depthTexture.needsUpdate=!0),L?Re(A.depthTexture,0):De(A.depthTexture,0);let J=G.__webglTexture,q=C(A),j=L?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,me=A.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Qn)B(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,j,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,me,j,J,0);else if(A.depthTexture.format===Kn)B(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,j,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,me,j,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(v){let A=n.get(v),I=v.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==v.depthTexture){let L=v.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),L){let G=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,L.removeEventListener("dispose",G)};L.addEventListener("dispose",G),A.__depthDisposeCallback=G}A.__boundDepthTexture=L}if(v.depthTexture&&!A.__autoAllocateDepthBuffer)if(I)for(let L=0;L<6;L++)Oe(A.__webglFramebuffer[L],v,L);else v.texture.mipmaps.length>0?Oe(A.__webglFramebuffer[0],v,0):Oe(A.__webglFramebuffer,v,0);else if(I){A.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[L]),A.__webglDepthbuffer[L]===void 0)A.__webglDepthbuffer[L]=i.createRenderbuffer(),$e(A.__webglDepthbuffer[L],v,!1);else{let G=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ne)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),$e(A.__webglDepthbuffer,v,!1);else{let G=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(v,A,I){let L=n.get(v);A!==void 0&&Ee(L.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Je(v)}function ft(v){let A=v.texture,I=n.get(v),L=n.get(A);v.addEventListener("dispose",X),U(v);let G=v.textures,ne=v.isWebGLCubeRenderTarget===!0,J=G.length>1;if(J||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=A.version,a.memory.textures++),ne){I.__webglFramebuffer=[];for(let q=0;q<6;q++)if(A.mipmaps.length>0){I.__webglFramebuffer[q]=[];for(let j=0;j<A.mipmaps.length;j++)I.__webglFramebuffer[q][j]=i.createFramebuffer()}else I.__webglFramebuffer[q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){I.__webglFramebuffer=[];for(let q=0;q<A.mipmaps.length;q++)I.__webglFramebuffer[q]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(J)for(let q=0,j=G.length;q<j;q++){let me=n.get(G[q]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&B(v)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let q=0;q<G.length;q++){let j=G[q];I.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[q]);let me=r.convert(j.format,j.colorSpace),ie=r.convert(j.type),D=S(j.internalFormat,me,ie,j.normalized,j.colorSpace,v.isXRRenderTarget===!0),Y=C(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,I.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(I.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),nt(i.TEXTURE_CUBE_MAP,A);for(let q=0;q<6;q++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Ee(I.__webglFramebuffer[q][j],v,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else Ee(I.__webglFramebuffer[q],v,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(A)?E(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(J){for(let q=0,j=G.length;q<j;q++){let me=G[q],ie=n.get(me),D=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(D=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ie.__webglTexture),nt(D,me),Ee(I.__webglFramebuffer,v,me,i.COLOR_ATTACHMENT0+q,D,0),M(me)&&E(D)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(q=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,L.__webglTexture),nt(q,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Ee(I.__webglFramebuffer[j],v,A,i.COLOR_ATTACHMENT0,q,j);else Ee(I.__webglFramebuffer,v,A,i.COLOR_ATTACHMENT0,q,0);M(A)?E(q):A.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&Je(v)}function k(v){let A=v.textures;for(let I=0,L=A.length;I<L;I++){let G=A[I];if(M(G)&&G.mipmapsAutoUpdate===!0){let ne=R(v),J=n.get(G).__webglTexture;t.bindTexture(ne,J),E(ne),t.unbindTexture()}}}let Ct=[];function st(v){if(v.samples>0){if(B(v)===!1){let A=v.textures,I=v.width,L=v.height,G=i.COLOR_BUFFER_BIT,ne=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(v),q=A.length>1;if(q)for(let me=0;me<A.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let me=0;me<A.length;me++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[me]);let ie=n.get(A[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,I,L,0,0,I,L,G,i.NEAREST),c===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+me),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Ct.push(ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let me=0;me<A.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,J.__webglColorRenderbuffer[me]);let ie=n.get(A[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&c){let A=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function C(v){return Math.min(s.maxSamples,v.samples)}function B(v){let A=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function O(v){let A=a.render.frame;h.get(v)!==A&&(h.set(v,A),v.update())}function N(v,A){let I=v.colorSpace,L=v.format,G=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||I!==sr&&I!==li&&(ht.getTransfer(I)===xt?(L!==vn||G!==un)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",I)),A}function z(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=je,this.resetTextureUnits=pe,this.getTextureUnits=Ce,this.setTextureUnits=Ue,this.setTexture2D=De,this.setTexture2DArray=Be,this.setTexture3D=Qe,this.setTextureCube=Re,this.rebindTextures=it,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=B,this.dispose=se}function x0(i,e){function t(n,s=li){let r,a=ht.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===xc)return i.RGB;if(n===vn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Ur||n===Or||n===Gr||n===Hr)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===yo||n===Eo||n===wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===So||n===bo||n===To||n===Bo||n===zr||n===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===So)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Io||n===Po||n===Lo||n===Fo||n===No||n===Uo||n===Oo||n===Go||n===Ho||n===zo||n===ko||n===Qo||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===Yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===qo||n===kr||n===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v0=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jn({vertexShader:_0,fragmentShader:v0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",x=new Gc,g={},y=t.getContextAttributes(),M=null,E=null,R=[],S=[],m=new ve,w=null,U=null,P=new $t;P.viewport=new Et;let V=new $t;V.viewport=new Et;let X=[P,V],W=new uo,Z=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let De=R[he];return De===void 0&&(De=new Ms,R[he]=De),De.getTargetRaySpace()},this.getControllerGrip=function(he){let De=R[he];return De===void 0&&(De=new Ms,R[he]=De),De.getGripSpace()},this.getHand=function(he){let De=R[he];return De===void 0&&(De=new Ms,R[he]=De),De.getHandSpace()};function ue(he){let De=S.indexOf(he.inputSource);if(De===-1)return;let Be=R[De];Be!==void 0&&(Be.update(he.inputSource,he.frame,l||a),Be.dispatchEvent({type:he.type,data:he.inputSource}))}function ee(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",fe);for(let he=0;he<R.length;he++){let De=S[he];De!==null&&(S[he]=null,R[he].disconnect(De))}Z=null,se=null,x.reset();for(let he in g)delete g[he];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,E=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),U!==null){let he=U.camera;he.fov=U.fov,he.zoom=U.zoom,he.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(he){l=he},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",fe),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Qe=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=y.stencil?Kn:Qn,Qe=y.stencil?Yi:Nn);let We={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new gn(d.textureWidth,d.textureHeight,{format:vn,type:un,depthTexture:new ai(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new gn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function fe(he){for(let De=0;De<he.removed.length;De++){let Be=he.removed[De],Qe=S.indexOf(Be);Qe>=0&&(S[Qe]=null,R[Qe].disconnect(Be))}for(let De=0;De<he.added.length;De++){let Be=he.added[De],Qe=S.indexOf(Be);if(Qe===-1){for(let We=0;We<R.length;We++)if(We>=S.length){S.push(Be),Qe=We;break}else if(S[We]===null){S[We]=Be,Qe=We;break}if(Qe===-1)break}let Re=R[Qe];Re&&Re.connect(Be)}}function ce(he,De){De===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(De.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let De=he.near,Be=he.far;x.texture!==null&&(x.depthNear>0&&(De=x.depthNear),x.depthFar>0&&(Be=x.depthFar)),W.near=V.near=P.near=De,W.far=V.far=P.far=Be,(Z!==W.near||se!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),Z=W.near,se=W.far),W.layers.mask=he.layers.mask|6,P.layers.mask=W.layers.mask&-5,V.layers.mask=W.layers.mask&-3;let Qe=he.parent,Re=W.cameras;ce(W,Qe);for(let We=0;We<Re.length;We++)ce(Re[We],Qe);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&he.isPerspectiveCamera&&(U={camera:he,fov:he.fov,zoom:he.zoom}),pe(he,W,Qe)};function pe(he,De,Be){Be===null?he.matrix.copy(De.matrixWorld):(he.matrix.copy(Be.matrixWorld),he.matrix.invert(),he.matrix.multiply(De.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(De.projectionMatrix),he.projectionMatrixInverse.copy(De.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Ha*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(he){c=he,d!==null&&(d.fixedFoveation=he),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=he)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(W)},this.getCameraTexture=function(he){return g[he]};let Ce=null;function Ue(he,De){if(h=De.getViewerPose(l||a),p=De,h!==null){let Be=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Qe=!1;Be.length!==W.cameras.length&&(W.cameras.length=0,Qe=!0);for(let Ve=0;Ve<Be.length;Ve++){let nt=Be[Ve],dt=null;if(f!==null)dt=f.getViewport(nt);else{let we=u.getViewSubImage(d,nt);dt=we.viewport,Ve===0&&(e.setRenderTargetTextures(E,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(E))}let Ae=X[Ve];Ae===void 0&&(Ae=new $t,Ae.layers.enable(Ve),Ae.viewport=new Et,X[Ve]=Ae),Ae.matrix.fromArray(nt.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(nt.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(dt.x,dt.y,dt.width,dt.height),Ve===0&&(W.matrix.copy(Ae.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Qe===!0&&W.cameras.push(Ae)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ve=u.getDepthInformation(Be[0]);Ve&&Ve.isValid&&Ve.texture&&x.init(Ve,s.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Be.length;Ve++){let nt=Be[Ve].camera;if(nt){let dt=g[nt];dt||(dt=new fr,g[nt]=dt);let Ae=u.getCameraImage(nt);dt.sourceTexture=Ae}}}}for(let Be=0;Be<R.length;Be++){let Qe=S[Be],Re=R[Be];Qe!==null&&Re!==void 0&&Re.update(Qe,De,l||a)}Ce&&Ce(he,De),De.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:De}),p=null}let je=new id;je.setAnimationLoop(Ue),this.setAnimationLoop=function(he){Ce=he},this.dispose=function(){}}},M0=new _t,fd=new tt;fd.set(-1,0,0,0,1,0,0,0,1);function y0(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,Sc(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,M,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,E)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),_(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,y,M):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Xt&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Xt&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,E=y.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(E)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(fd),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,y,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=M*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function _(x,g){let y=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E0(i,e,t,n){let s={},r={};function a(y,M){let E=M.program;n.uniformBlockBinding(y,E,s[y.id])}function o(y,M){let E=s[y.id];E===void 0&&(p(y),E=c(y),s[y.id]=E,y.addEventListener("dispose",x));let R=M.program;n.updateUBOMapping(y,R);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let M=i.createBuffer(),E=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],E=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,m=E.length;S<m;S++){let w=E[S];if(Array.isArray(w))for(let U=0,P=w.length;U<P;U++)h(w[U],S,U,R);else h(w,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,E,R){if(d(y,M,E,R)===!0){let S=y.__offset,m=y.value;if(Array.isArray(m)){let w=0;for(let U=0;U<m.length;U++){let P=m[U],V=_(P,!0);u(P,y.__data,w),w+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,E){typeof y=="number"||typeof y=="boolean"?M[E]=y:y.isMatrix3?(M[E]=y.elements[0],M[E+1]=y.elements[1],M[E+2]=y.elements[2],M[E+3]=0,M[E+4]=y.elements[3],M[E+5]=y.elements[4],M[E+6]=y.elements[5],M[E+7]=0,M[E+8]=y.elements[6],M[E+9]=y.elements[7],M[E+10]=y.elements[8],M[E+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-E),E):y.toArray(M,E)}function d(y,M,E,R){let S=y.value,m=M+"_"+E;if(Array.isArray(S)){R[m]===void 0&&(R[m]=[]);let w=R[m],U=!1;for(let P=0;P<S.length;P++)f(S[P],w,P)===!0&&(U=!0);return U}return f(S,R,m)}function f(y,M,E){if(M[E]===void 0)return typeof y=="number"||typeof y=="boolean"?M[E]=y:ArrayBuffer.isView(y)?M[E]=y.slice():M[E]=y.clone(),!0;{let R=M[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return M[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let M=y.uniforms,E=0,R=16;for(let m=0,w=M.length;m<w;m++){let U=Array.isArray(M[m])?M[m]:[M[m]];for(let P=0,V=U.length;P<V;P++){let X=U[P],W=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(M[m])||Array.isArray(X.value),se=E;for(let ee=0,fe=W.length;ee<fe;ee++){let ce=W[ee],pe=_(ce,Z),Ce=E%R,Ue=Ce%pe.boundary,je=Ce+Ue;E+=Ue,je!==0&&R-je<pe.storage&&(E+=R-je),ee===0&&(se=E),E+=pe.storage}let ue=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ue((E-se)/Float32Array.BYTES_PER_ELEMENT),X.__offset=se}}let S=E%R;return S>0&&(E+=R-S),y.__size=E,y.__cache={},this}function _(y,M){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(y){let M=y.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var w0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function C0(){return Zn===null&&(Zn=new Ts(w0,16,16,Di,Un),Zn.name="DFG_LUT",Zn.minFilter=on,Zn.magFilter=on,Zn.wrapS=kn,Zn.wrapT=kn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Yr=class{constructor(e={}){let{canvas:t=Mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,x=new Set([vo,_o,xo]),g=new Set([un,Nn,Hs,Yi,mo,go]),y=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,m=[],w=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,X=null,W=null,Z=null,se=null;this._outputColorSpace=Vt;let ue=0,ee=0,fe=null,ce=-1,pe=null,Ce=new Et,Ue=new Et,je=null,he=new et(0),De=0,Be=t.width,Qe=t.height,Re=1,We=null,vt=null,Ve=new Et(0,0,Be,Qe),nt=new Et(0,0,Be,Qe),dt=!1,Ae=new Ei,we=new Va,ye=!1,Se=!1,Ee=new _t,$e=new H,Oe=new Et,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ft(){return fe===null?Re:1}let k=n;function Ct(b,Q){return t.getContext(b,Q)}let st,C,B,O,N,z,v,A,I,L,G,ne,J,q,j,me,ie,D,Y,oe,de,xe,re;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let Q="webgl2";if(k=Ct(Q,b),k===null)throw Ct(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(b){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ye("WebGLRenderer: "+b.message),b}function ge(){st=new Nm(k),st.init(),de=new x0(k,st),C=new Cm(k,st,e,de),B=new m0(k,st),C.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),W=k.createFramebuffer(),Z=k.createFramebuffer(),se=k.createFramebuffer(),O=new Gm(k),N=new n0,z=new g0(k,st,B,N,C,de,O),v=new Fm(P),A=new Of(k),xe=new Em(k,A),I=new Um(k,A,O,xe),L=new zm(k,I,A,xe,O),D=new Hm(k,C,z),j=new Sm(N),G=new t0(P,v,st,C,xe,j),ne=new y0(P,N),J=new s0,q=new h0(st),ie=new ym(P,v,B,L,p,c),me=new p0(P,L,C),re=new E0(k,O,C,B),Y=new wm(k,st,O),oe=new Om(k,st,O),O.programs=G.programs,P.capabilities=C,P.extensions=st,P.properties=N,P.renderLists=J,P.shadowMap=me,P.state=B,P.info=O}_!==un&&(U=new Qm(_,t.width,t.height,o,s,r));let le=new Hc(P,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=st.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=st.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(b){b===void 0||b===Re||(Re=b,this.setSize(Be,Qe,!1))},this.getSize=function(b){return b.set(Be,Qe)},this.setSize=function(b,Q,ae=!0){if(le.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=b,Qe=Q,t.width=Math.floor(b*Re),t.height=Math.floor(Q*Re),ae===!0&&(t.style.width=b+"px",t.style.height=Q+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,Q)},this.getDrawingBufferSize=function(b){return b.set(Be*Re,Qe*Re).floor()},this.setDrawingBufferSize=function(b,Q,ae){Be=b,Qe=Q,Re=ae,t.width=Math.floor(b*ae),t.height=Math.floor(Q*ae),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,Q)},this.setEffects=function(b){if(_===un){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let Q=0;Q<b.length;Q++)if(b[Q].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ce)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,Q,ae,$){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,Q,ae,$),B.viewport(Ce.copy(Ve).multiplyScalar(ft()).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,Q,ae,$){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,Q,ae,$),B.scissor(Ue.copy(nt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(b){B.setScissorTest(dt=b)},this.setOpaqueSort=function(b){We=b},this.setTransparentSort=function(b){vt=b},this.getClearColor=function(b){return b.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(b=!0,Q=!0,ae=!0){let $=0;if(b){let te=!1;if(fe!==null){let be=fe.texture.format;te=x.has(be)}if(te){let be=fe.texture.type,Ge=g.has(be),Te=ie.getClearColor(),Ne=ie.getClearAlpha(),Xe=Te.r,Ke=Te.g,ct=Te.b;Ge?(y[0]=Xe,y[1]=Ke,y[2]=ct,y[3]=Ne,k.clearBufferuiv(k.COLOR,0,y)):(M[0]=Xe,M[1]=Ke,M[2]=ct,M[3]=Ne,k.clearBufferiv(k.COLOR,0,M))}else $|=k.COLOR_BUFFER_BIT}Q&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),X=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),U!==null&&U.dispose(),ie.dispose(),J.dispose(),q.dispose(),z.dispose(),N.dispose(),v.dispose(),L.dispose(),I.dispose(),xe.dispose(),re.dispose(),G.dispose(),le.dispose(),le.removeEventListener("sessionstart",pi),le.removeEventListener("sessionend",mi),Ii.stop()};function Pe(b){b.preventDefault(),or("WebGLRenderer: Context Lost."),V=!0}function Me(){or("WebGLRenderer: Context Restored."),V=!1;let b=O.autoReset,Q=me.enabled,ae=me.autoUpdate,$=me.needsUpdate,te=me.type;ge(),O.autoReset=b,me.enabled=Q,me.autoUpdate=ae,me.needsUpdate=$,me.type=te}function _e(b){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ie(b){let Q=b.target;Q.removeEventListener("dispose",Ie),ke(Q)}function ke(b){Mt(b),N.remove(b)}function Mt(b){let Q=N.get(b).programs;Q!==void 0&&(Q.forEach(function(ae){G.releaseProgram(ae)}),(b.isShaderMaterial||b.isNodeMaterial)&&G.releaseShaderCache(b))}this.renderBufferDirect=function(b,Q,ae,$,te,be){Q===null&&(Q=Je);let Ge=te.isMesh&&te.matrixWorld.determinantAffine()<0,Te=_d(b,Q,ae,$,te);B.setMaterial($,Ge);let Ne=ae.index,Xe=1;if($.wireframe===!0){if(Ne=I.getWireframeAttribute(ae),Ne===void 0)return;Xe=2}let Ke=ae.drawRange,ct=ae.attributes.position,ze=Ke.start*Xe,lt=(Ke.start+Ke.count)*Xe;be!==null&&(ze=Math.max(ze,be.start*Xe),lt=Math.min(lt,(be.start+be.count)*Xe)),Ne!==null?(ze=Math.max(ze,0),lt=Math.min(lt,Ne.count)):ct!=null&&(ze=Math.max(ze,0),lt=Math.min(lt,ct.count));let Rt=lt-ze;if(Rt<0||Rt===1/0)return;xe.setup(te,$,Te,ae,Ne);let St,yt=Y;if(Ne!==null&&(St=A.get(Ne),yt=oe,yt.setIndex(St)),te.isMesh)$.wireframe===!0?(B.setLineWidth($.wireframeLinewidth*ft()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(te.isLine){let qt=$.linewidth;qt===void 0&&(qt=1),B.setLineWidth(qt*ft()),te.isLineSegments?yt.setMode(k.LINES):te.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else te.isPoints?yt.setMode(k.POINTS):te.isSprite&&yt.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(st.get("WEBGL_multi_draw"))yt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let qt=te._multiDrawStarts,He=te._multiDrawCounts,rn=te._multiDrawCount,gt=Ne?A.get(Ne).bytesPerElement:1,Pi=N.get($).currentProgram.getUniforms();for(let Kt=0;Kt<rn;Kt++)Pi.setValue(k,"_gl_DrawID",Kt),yt.render(qt[Kt]/gt,He[Kt])}else if(te.isInstancedMesh)yt.renderInstances(ze,Rt,te.count);else if(ae.isInstancedBufferGeometry){let qt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,He=Math.min(ae.instanceCount,qt);yt.renderInstances(ze,Rt,He)}else yt.render(ze,Rt)};function Pt(b,Q,ae,$){X!==null&&b.isNodeMaterial&&X.setObject($,b),ye===!0&&j.setState(b,ae,!1),b.transparent===!0&&b.side===Yt&&b.forceSinglePass===!1?(b.side=Xt,b.needsUpdate=!0,Xs(b,Q,$),b.side=Ti,b.needsUpdate=!0,Xs(b,Q,$),b.side=Yt):Xs(b,Q,$)}this.compile=function(b,Q,ae=null){ae===null&&(ae=b),X!==null&&X.renderStart(b,Q,ae),S=q.get(ae),S.init(Q),w.push(S),ae.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),b!==ae&&b.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),X!==null&&X.updateLights(S.state.lightsArray),Se=this.localClippingEnabled,ye=j.init(this.clippingPlanes,Se),ye===!0&&j.setGlobalState(this.clippingPlanes,Q),X!==null&&me.render(S.state.shadowsArray,ae,Q);let $=new Set;return b.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let be=te.material;if(be)if(Array.isArray(be))for(let Ge=0;Ge<be.length;Ge++){let Te=be[Ge];Pt(Te,ae,Q,te),$.add(Te)}else Pt(be,ae,Q,te),$.add(be)}),S=w.pop(),X!==null&&X.renderEnd(),$},this.compileAsync=function(b,Q,ae=null){let $=this.compile(b,Q,ae);return new Promise(te=>{function be(){if($.forEach(function(Ge){let Ne=N.get(Ge).currentProgram;(Ne===void 0||Ne.isReady())&&$.delete(Ge)}),$.size===0){te(b);return}setTimeout(be,10)}st.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Mn=null;function Ai(b){Mn&&Mn(b)}function pi(){Ii.stop()}function mi(){Ii.start()}let Ii=new id;Ii.setAnimationLoop(Ai),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(b){Mn=b,le.setAnimationLoop(b),b===null?Ii.stop():Ii.start()},le.addEventListener("sessionstart",pi),le.addEventListener("sessionend",mi),this.render=function(b,Q){if(Q!==void 0&&Q.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;X!==null&&X.renderStart(b,Q);let ae=le.enabled===!0&&le.isPresenting===!0,$=U!==null&&(fe===null||ae)&&U.begin(P,fe);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(Q),Q=le.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,Q,fe),S=q.get(b,w.length),S.init(Q),S.state.textureUnits=z.getTextureUnits(),w.push(S),Ee.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?we.setFromArrayCamera(Q):Ae.setFromProjectionMatrix(Ee,En,Q.reversedDepth),Se=this.localClippingEnabled,ye=j.init(this.clippingPlanes,Se),R=J.get(b,m.length),R.init(),m.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ge=P.xr.getDepthSensingMesh();Ge!==null&&dl(Ge,Q,-1/0,P.sortObjects)}dl(b,Q,0,P.sortObjects),R.finish(),X!==null&&X.updateLights(S.state.lightsArray),P.sortObjects===!0&&R.sort(We,vt),it=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,it&&ie.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ye===!0&&j.beginShadows();let te=S.state.shadowsArray;if(me.render(te,b,Q),ye===!0&&j.endShadows(),($&&U.hasRenderPass())===!1){let Ge=R.opaque,Te=R.transmissive;if(S.setupLights(),Q.isArrayCamera){let Ne=Q.cameras;if(Te.length>0)for(let Xe=0,Ke=Ne.length;Xe<Ke;Xe++){let ct=Ne[Xe];eh(Ge,Te,b,ct)}it&&ie.render(b);for(let Xe=0,Ke=Ne.length;Xe<Ke;Xe++){let ct=Ne[Xe];$c(R,b,ct,ct.viewport)}}else Te.length>0&&eh(Ge,Te,b,Q),it&&ie.render(b),$c(R,b,Q)}fe!==null&&ee===0&&(z.updateMultisampleRenderTarget(fe),z.updateRenderTargetMipmap(fe)),$&&U.end(P),b.isScene===!0&&b.onAfterRender(P,b,Q),xe.resetDefaultState(),ce=-1,pe=null,w.pop(),w.length>0?(S=w[w.length-1],z.setTextureUnits(S.state.textureUnits),ye===!0&&j.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,X!==null&&X.renderEnd()};function dl(b,Q,ae,$){if(b.visible===!1)return;if(b.layers.test(Q.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Q);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Ge=Q.isArrayCamera?we:Ae;if(!b.frustumCulled||b.intersectsFrustum(Ge)){$&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let Te=L.update(b),Ne=b.material;Ne.visible&&R.push(b,Te,Ne,ae,Oe.z,null,Q)}}else if(b.isMesh||b.isLine||b.isPoints){let Ge=Q.isArrayCamera?we:Ae;if(!b.frustumCulled||b.intersectsFrustum(Ge)){let Te=L.update(b),Ne=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Oe.copy(Te.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ne)){let Xe=Te.groups;for(let Ke=0,ct=Xe.length;Ke<ct;Ke++){let ze=Xe[Ke],lt=Ne[ze.materialIndex];lt&&lt.visible&&R.push(b,Te,lt,ae,Oe.z,ze,Q)}}else Ne.visible&&R.push(b,Te,Ne,ae,Oe.z,null,Q)}}}let be=b.children;for(let Ge=0,Te=be.length;Ge<Te;Ge++)dl(be[Ge],Q,ae,$)}function $c(b,Q,ae,$){let{opaque:te,transmissive:be,transparent:Ge}=b;S.setupLightsView(ae),ye===!0&&j.setGlobalState(P.clippingPlanes,ae),$&&B.viewport(Ce.copy($)),te.length>0&&Zr(te,Q,ae),be.length>0&&Zr(be,Q,ae),Ge.length>0&&Zr(Ge,Q,ae),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function eh(b,Q,ae,$){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let ze=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new gn(1,1,{generateMipmaps:!0,type:ze?Un:un,minFilter:Xi,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let be=S.state.transmissionRenderTarget[$.id],Ge=$.viewport||Ce;be.setSize(Ge.z*P.transmissionResolutionScale,Ge.w*P.transmissionResolutionScale);let Te=P.getRenderTarget(),Ne=P.getActiveCubeFace(),Xe=P.getActiveMipmapLevel();P.setRenderTarget(be),P.getClearColor(he),De=P.getClearAlpha(),De<1&&P.setClearColor(16777215,.5),P.clear(),it&&ie.render(ae);let Ke=P.toneMapping;P.toneMapping=qn;let ct=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),ye===!0&&j.setGlobalState(P.clippingPlanes,$),Zr(b,ae,$),z.updateMultisampleRenderTarget(be),z.updateRenderTargetMipmap(be),st.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let lt=0,Rt=Q.length;lt<Rt;lt++){let St=Q[lt],{object:yt,geometry:qt,material:He,group:rn}=St;if(He.side===Yt&&yt.layers.test($.layers)){let gt=He.side;He.side=Xt,He.needsUpdate=!0,th(yt,ae,$,qt,He,rn),He.side=gt,He.needsUpdate=!0,ze=!0}}ze===!0&&(z.updateMultisampleRenderTarget(be),z.updateRenderTargetMipmap(be))}P.setRenderTarget(Te,Ne,Xe),P.setClearColor(he,De),ct!==void 0&&($.viewport=ct),P.toneMapping=Ke}function Zr(b,Q,ae){let $=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,be=b.length;te<be;te++){let Ge=b[te],{object:Te,geometry:Ne,group:Xe}=Ge,Ke=Ge.material;Ke.allowOverride===!0&&$!==null&&(Ke=$),Te.layers.test(ae.layers)&&th(Te,Q,ae,Ne,Ke,Xe)}}function th(b,Q,ae,$,te,be){X!==null&&te.isNodeMaterial&&X.setObject(b,te),b.onBeforeRender(P,Q,ae,$,te,be),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),te.onBeforeRender(P,Q,ae,$,b,be),te.transparent===!0&&te.side===Yt&&te.forceSinglePass===!1?(te.side=Xt,te.needsUpdate=!0,P.renderBufferDirect(ae,Q,$,te,b,be),te.side=Ti,te.needsUpdate=!0,P.renderBufferDirect(ae,Q,$,te,b,be),te.side=Yt):P.renderBufferDirect(ae,Q,$,te,b,be),b.onAfterRender(P,Q,ae,$,te,be)}function nh(b){let Q=0;for(let ae of b)ae.texture!==null&&Q++;return Q}function Xs(b,Q,ae){Q.isScene!==!0&&(Q=Je);let $=N.get(b),te=S.state.lights,be=S.state.shadowsArray,Ge=te.state.version,Te=G.getParameters(b,te.state,be,Q,ae,S.state.lightProbeGridArray),Ne=G.getProgramCacheKey(Te),Xe=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Q.environment:null,$.fog=Q.fog;let Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=v.get(b.envMap||$.environment,Ke),$.envMapRotation=$.environment!==null&&b.envMap===null?Q.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",Ie),Xe=new Map,$.programs=Xe,$.programVariants=new Map);let ct=Xe.get(Ne);if(ct!==void 0){if($.currentProgram===ct&&$.lightsStateVersion===Ge)return sh(b,Te),ct}else Te.uniforms=G.getUniforms(b),X!==null&&b.isNodeMaterial&&X.build(b,ae,Te),b.onBeforeCompile(Te,P),ct=G.acquireProgram(Te,Ne),Xe.set(Ne,ct),$.uniforms=Te.uniforms;let ze=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=j.uniform),sh(b,Te),$.needsLights=Md(b),$.lightsStateVersion=Ge,$.needsLights&&(ze.ambientLightColor.value=te.state.ambient,ze.sunLights.value=te.state.sun,ze.sunLightShadows.value=te.state.sunShadow,ze.directionalLights.value=te.state.directional,ze.directionalLightShadows.value=te.state.directionalShadow,ze.spotLights.value=te.state.spot,ze.spotLightShadows.value=te.state.spotShadow,ze.rectAreaLights.value=te.state.rectArea,ze.ltc_1.value=te.state.rectAreaLTC1,ze.ltc_2.value=te.state.rectAreaLTC2,ze.pointLights.value=te.state.point,ze.pointLightShadows.value=te.state.pointShadow,ze.hemisphereLights.value=te.state.hemi,ze.sunShadowMatrix.value=te.state.sunShadowMatrix,ze.sunShadowCascade.value=te.state.sunShadowCascade,ze.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ze.spotLightMatrix.value=te.state.spotLightMatrix,ze.spotLightMap.value=te.state.spotLightMap,ze.pointShadowMatrix.value=te.state.pointShadowMatrix),$.numLightProbeGrids=nh(S.state.lightProbeGridArray),$.currentProgram=ct,$.uniformsList=null,ct}function xd(b,Q,ae,$,te){let be=N.get(b),Ge=be.currentProgram.id+","+$+","+te,Te=be.programVariants.get(Ge);return Te===void 0?(Te=Xs(b,Q,ae),be.programVariants.set(Ge,Te)):(be.currentProgram=Te,be.uniformsList=null,be.outputColorSpace=$,be.toneMapping=te),Te}function ih(b){if(b.uniformsList===null){let Q=b.currentProgram.getUniforms();b.uniformsList=zs.seqWithValue(Q.seq,b.uniforms)}return b.uniformsList}function sh(b,Q){let ae=N.get(b);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function _d(b,Q,ae,$,te){Q.isScene!==!0&&(Q=Je),z.resetTextureUnits();let be=Q.fog,Ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?Q.environment:null,Te=fe===null?P.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ht.workingColorSpace,Ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xe=v.get($.envMap||Ge,Ne),Ke=$.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ct=!!ae.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!ae.morphAttributes.position,lt=!!ae.morphAttributes.normal,Rt=!!ae.morphAttributes.color,St=qn;$.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(St=P.toneMapping);let yt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,qt=yt!==void 0?yt.length:0,He=N.get($),rn=S.state.lights;if(ye===!0&&(Se===!0||b!==pe)){let bt=b===pe&&$.id===ce;j.setState($,b,bt)}let gt=!1,Pi=!1;$.version===He.__version?He.needsLights&&He.lightsStateVersion!==rn.state.version||te.isBatchedMesh&&He.batching===!1||!te.isBatchedMesh&&He.batching===!0||te.isBatchedMesh&&He.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&He.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&He.instancing===!1||!te.isInstancedMesh&&He.instancing===!0||te.isSkinnedMesh&&He.skinning===!1||!te.isSkinnedMesh&&He.skinning===!0||te.isInstancedMesh&&He.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&He.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&He.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&He.instancingMorph===!1&&te.morphTexture!==null||He.envMap!==Xe||$.fog===!0&&He.fog!==be||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==j.numPlanes||He.numIntersection!==j.numIntersection)||He.vertexAlphas!==Ke||He.vertexTangents!==ct||He.morphTargets!==ze||He.morphNormals!==lt||He.morphColors!==Rt||He.morphTargetsCount!==qt||He.numLightProbeGrids!==nh(S.state.lightProbeGridArray)?gt=!0:(He.outputColorSpace!==Te||He.toneMapping!==St)&&(Pi=!0):(gt=!0,He.__version=$.version);let Kt=He.currentProgram;(gt===!0||Pi===!0)&&(Kt=Pi===!0?xd($,Q,te,Te,St):Xs($,Q,te),X&&$.isNodeMaterial&&X.onUpdateProgram($,Kt,He));let jr=!1,gi=!1,Li=!1,pt=Kt.getUniforms(),kt=He.uniforms;if(B.useProgram(Kt.program)&&(jr=!0,gi=!0,Li=!0),$.id!==ce&&(ce=$.id,gi=!0),jr||pe!==b){B.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue(k,"projectionMatrix",b.projectionMatrix),pt.setValue(k,"viewMatrix",b.matrixWorldInverse);let Ut=pt.map.cameraPosition;Ut!==void 0&&Ut.setValue(k,$e.setFromMatrixPosition(b.matrixWorld)),C.logarithmicDepthBuffer&&pt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&pt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),pe!==b&&(pe=b,gi=!0,Li=!0)}if(He.needsLights&&(rn.state.sunShadowMap.length>0&&pt.setValue(k,"sunShadowMap",rn.state.sunShadowMap,z),rn.state.directionalShadowMap.length>0&&pt.setValue(k,"directionalShadowMap",rn.state.directionalShadowMap,z),rn.state.spotShadowMap.length>0&&pt.setValue(k,"spotShadowMap",rn.state.spotShadowMap,z),rn.state.pointShadowMap.length>0&&pt.setValue(k,"pointShadowMap",rn.state.pointShadowMap,z)),te.isSkinnedMesh){pt.setOptional(k,te,"bindMatrix"),pt.setOptional(k,te,"bindMatrixInverse");let bt=te.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),pt.setValue(k,"boneTexture",bt.boneTexture,z))}te.isBatchedMesh&&(pt.setOptional(k,te,"batchingTexture"),pt.setValue(k,"batchingTexture",te._matricesTexture,z),pt.setOptional(k,te,"batchingIdTexture"),pt.setValue(k,"batchingIdTexture",te._indirectTexture,z),pt.setOptional(k,te,"batchingColorTexture"),te._colorsTexture!==null&&pt.setValue(k,"batchingColorTexture",te._colorsTexture,z));let Dn=ae.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&D.update(te,ae,Kt),(gi||He.receiveShadow!==te.receiveShadow)&&(He.receiveShadow=te.receiveShadow,pt.setValue(k,"receiveShadow",te.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&Q.environment!==null&&(kt.envMapIntensity.value=Q.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=C0()),gi){if(pt.setValue(k,"toneMappingExposure",P.toneMappingExposure),He.needsLights&&vd(kt,Li),be&&$.fog===!0&&ne.refreshFogUniforms(kt,be),ne.refreshMaterialUniforms(kt,$,Re,Qe,S.state.transmissionRenderTarget[b.id]),He.needsLights&&He.numLightProbeGrids>0){let bt=E,Ut=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(bt.textures[Ut]=Gn.texture,bt.min[Ut]=Gn.boundingBox.min,bt.max[Ut]=Gn.boundingBox.max,bt.resolution[Ut]=Gn.resolution,bt.intensity[Ut]=Gn.intensity,Ut++);for(let Gn in bt)bt[Gn].length=Ut;kt.probesSH.value=bt.textures,kt.probesMin.value=bt.min,kt.probesMax.value=bt.max,kt.probesResolution.value=bt.resolution,kt.probesIntensity.value=bt.intensity}zs.upload(k,ih(He),kt,z)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zs.upload(k,ih(He),kt,z),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&pt.setValue(k,"center",te.center),pt.setValue(k,"modelViewMatrix",te.modelViewMatrix),pt.setValue(k,"normalMatrix",te.normalMatrix),pt.setValue(k,"modelMatrix",te.matrixWorld),$.uniformsGroups!==void 0){let bt=$.uniformsGroups;for(let Ut=0,Gn=bt.length;Ut<Gn;Ut++){let ah=bt[Ut];re.update(ah,Kt),re.bind(ah,Kt)}}return Kt}function vd(b,Q){b.ambientLightColor.needsUpdate=Q,b.sunLights.needsUpdate=Q,b.sunLightShadows.needsUpdate=Q,b.directionalLights.needsUpdate=Q,b.directionalLightShadows.needsUpdate=Q,b.pointLights.needsUpdate=Q,b.pointLightShadows.needsUpdate=Q,b.spotLights.needsUpdate=Q,b.spotLightShadows.needsUpdate=Q,b.rectAreaLights.needsUpdate=Q,b.hemisphereLights.needsUpdate=Q}function Md(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(b,Q,ae){let $=N.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),N.get(b.texture).__webglTexture=Q,N.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ae,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,Q){let ae=N.get(b);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(b,Q=0,ae=0){fe=b,ue=Q,ee=ae;let $=null,te=!1,be=!1;if(b){let Te=N.get(b);if(Te.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(k.FRAMEBUFFER,Te.__webglFramebuffer),Ce.copy(b.viewport),Ue.copy(b.scissor),je=b.scissorTest,B.viewport(Ce),B.scissor(Ue),B.setScissorTest(je),ce=-1;return}else if(Te.__webglFramebuffer===void 0)z.setupRenderTarget(b);else if(Te.__hasExternalTextures)z.rebindTextures(b,N.get(b.texture).__webglTexture,N.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ke=b.depthTexture;if(Te.__boundDepthTexture!==Ke){if(Ke!==null&&N.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(b)}}let Ne=b.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(be=!0);let Xe=N.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[Q])?$=Xe[Q][ae]:$=Xe[Q],te=!0):b.samples>0&&z.useMultisampledRTT(b)===!1?$=N.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[ae]:$=Xe,Ce.copy(b.viewport),Ue.copy(b.scissor),je=b.scissorTest}else Ce.copy(Ve).multiplyScalar(Re).round(),Ue.copy(nt).multiplyScalar(Re).round(),je=dt;if(ae!==0&&($=W),B.bindFramebuffer(k.FRAMEBUFFER,$)&&B.drawBuffers(b,$),B.viewport(Ce),B.scissor(Ue),B.setScissorTest(je),te){let Te=N.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te.__webglTexture,ae)}else if(be){let Te=Q;for(let Ne=0;Ne<b.textures.length;Ne++){let Xe=N.get(b.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,Xe.__webglTexture,ae,Te)}}else if(b!==null&&ae!==0){let Te=N.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,ae)}ce=-1};function rh(b){let Q=N.get(b);return(Q.__readFormat!==b.format||Q.__readType!==b.type)&&(Q.__readFormat=b.format,Q.__readType=b.type,Q.__formatReadable=C.textureFormatReadable(b.format),Q.__typeReadable=C.textureTypeReadable(b.type)),Q}this.readRenderTargetPixels=function(b,Q,ae,$,te,be,Ge,Te=0){if(!(b&&b.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=N.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Xe=B.getBoundFramebuffer(k.READ_FRAMEBUFFER);B.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);try{let Ke=b.textures[Te],ct=Ke.format,ze=Ke.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te);let lt=rh(Ke);if(lt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=b.width-$&&ae>=0&&ae<=b.height-te&&k.readPixels(Q,ae,$,te,de.convert(ct),de.convert(ze),be)}finally{B.bindFramebuffer(k.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,Q,ae,$,te,be,Ge,Te=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=N.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(Q>=0&&Q<=b.width-$&&ae>=0&&ae<=b.height-te){let Xe=B.getBoundFramebuffer(k.READ_FRAMEBUFFER);B.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);let Ke=b.textures[Te],ct=Ke.format,ze=Ke.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te);let lt=rh(Ke);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),k.readPixels(Q,ae,$,te,de.convert(ct),de.convert(ze),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(k.READ_FRAMEBUFFER,Xe);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Eu(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Rt),k.deleteSync(St),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,Q=null,ae=0){let $=Math.pow(2,-ae),te=Math.floor(b.image.width*$),be=Math.floor(b.image.height*$),Ge=Q!==null?Q.x:0,Te=Q!==null?Q.y:0;z.setTexture2D(b,0),B.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ae,0,0,Ge,Te,te,be),B.unbindTexture()},this.copyTextureToTexture=function(b,Q,ae=null,$=null,te=0,be=0){let Ge,Te,Ne,Xe,Ke,ct,ze,lt,Rt,St=b.isCompressedTexture?b.mipmaps[be]:b.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Te=ae.max.y-ae.min.y,Ne=ae.isBox3?ae.max.z-ae.min.z:1,Xe=ae.min.x,Ke=ae.min.y,ct=ae.isBox3?ae.min.z:0;else{let pt=Math.pow(2,-te);Ge=Math.floor(b.width*pt),Te=Math.floor(b.height*pt),b.isDataArrayTexture?Ne=St.depth:b.isData3DTexture?Ne=Math.floor(St.depth*pt):Ne=1,Xe=0,Ke=0,ct=0}$!==null?(ze=$.x,lt=$.y,Rt=$.z):(ze=0,lt=0,Rt=0);let yt=de.convert(Q.format),qt=de.convert(Q.type),He;Q.isData3DTexture?(z.setTexture3D(Q,0),He=k.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(z.setTexture2DArray(Q,0),He=k.TEXTURE_2D_ARRAY):(z.setTexture2D(Q,0),He=k.TEXTURE_2D),B.activeTexture(k.TEXTURE0),B.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),B.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),B.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);let rn=B.getParameter(k.UNPACK_ROW_LENGTH),gt=B.getParameter(k.UNPACK_IMAGE_HEIGHT),Pi=B.getParameter(k.UNPACK_SKIP_PIXELS),Kt=B.getParameter(k.UNPACK_SKIP_ROWS),jr=B.getParameter(k.UNPACK_SKIP_IMAGES);B.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),B.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),B.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),B.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),B.pixelStorei(k.UNPACK_SKIP_IMAGES,ct);let gi=b.isDataArrayTexture||b.isData3DTexture,Li=Q.isDataArrayTexture||Q.isData3DTexture;if(b.isDepthTexture){let pt=N.get(b),kt=N.get(Q),Dn=N.get(pt.__renderTarget),bt=N.get(kt.__renderTarget);B.bindFramebuffer(k.READ_FRAMEBUFFER,Dn.__webglFramebuffer),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ut=0;Ut<Ne;Ut++)gi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,N.get(b).__webglTexture,te,ct+Ut),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,N.get(Q).__webglTexture,be,Rt+Ut)),k.blitFramebuffer(Xe,Ke,Xe+Ge,Ke+Te,ze,lt,ze+Ge,lt+Te,k.DEPTH_BUFFER_BIT,k.NEAREST);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||b.isRenderTargetTexture||N.has(b)){let pt=N.get(b),kt=N.get(Q);B.bindFramebuffer(k.READ_FRAMEBUFFER,Z),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,se);for(let Dn=0;Dn<Ne;Dn++)gi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pt.__webglTexture,te,ct+Dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,te),Li?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.__webglTexture,be,Rt+Dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,be),te!==0?k.blitFramebuffer(Xe,Ke,Xe+Ge,Ke+Te,ze,lt,ze+Ge,lt+Te,k.COLOR_BUFFER_BIT,k.NEAREST):Li?k.copyTexSubImage3D(He,be,ze,lt,Rt+Dn,Xe,Ke,Ge,Te):k.copyTexSubImage2D(He,be,ze,lt,Xe,Ke,Ge,Te);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Li?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(He,be,ze,lt,Rt,Ge,Te,Ne,yt,qt,St.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(He,be,ze,lt,Rt,St.width,St.height,Ne,yt,St.data):k.texSubImage3D(He,be,ze,lt,Rt,Ge,Te,Ne,yt,qt,St):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,be,ze,lt,Ge,Te,yt,qt,St.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,be,ze,lt,St.width,St.height,yt,St.data):k.texSubImage2D(k.TEXTURE_2D,be,ze,lt,Ge,Te,yt,qt,St);B.pixelStorei(k.UNPACK_ROW_LENGTH,rn),B.pixelStorei(k.UNPACK_IMAGE_HEIGHT,gt),B.pixelStorei(k.UNPACK_SKIP_PIXELS,Pi),B.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),B.pixelStorei(k.UNPACK_SKIP_IMAGES,jr),be===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&k.generateMipmap(He),B.unbindTexture()},this.initRenderTarget=function(b){N.get(b).__webglFramebuffer===void 0&&z.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?z.setTextureCube(b,0):b.isData3DTexture?z.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?z.setTexture2DArray(b,0):z.setTexture2D(b,0),B.unbindTexture()},this.resetState=function(){ue=0,ee=0,fe=null,B.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function zc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new It;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ad(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=Ad(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Ad(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?dn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ot(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var b0=new Float64Array(1),Uv=new Int32Array(b0.buffer);var Jr=new H;function Cn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Jr.copy(e),Jr[n]=0,Jr.normalize();let l=.5*a/(a+o),h=1-Jr.angleTo(i)/c;return Math.sign(Jr[t])===1?h*l:o/(a+o)+l+l*(1-h)}var al=class i extends en{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new H,l=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new H,x=.5/a;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[y+0]=Cn(_,l,"z","y",r,n),f[y+1]=1-Cn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-Cn(_,l,"z","y",r,n),f[y+1]=1-Cn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-Cn(_,l,"x","z",r,e),f[y+1]=Cn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[y+0]=1-Cn(_,l,"x","z",r,e),f[y+1]=1-Cn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[y+0]=1-Cn(_,l,"x","y",r,e),f[y+1]=1-Cn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=Cn(_,l,"x","y",r,e),f[y+1]=1-Cn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var pd={quercia:[{c:"#6fd257",p:"qf/hDgEBNQB5DhIBuf9jDogA2//ADqUBFP+dDsYAKP/WDnYBCgAvDpIB9f/2DeIAQ/8MDrMA6f5TDkYBZf9pDtABdf/rDVcBJgJsFFEAIwO5FIUAXAKjFFMBngL9FI//WwHbFN0AhAESFcX/HgONFRoA9QJWFTEB3AFrFWcBVwGvFXIAHgLEFaT/VAL7FaYAMQI1ErD9pQGtESD9jQJdEXL9qgGwEg/9IwMvEpT9lgIAE1f9swEjEm38QAJSEav8LAOiEfP8MQOlEuL8SQL1EpD8pQIcElL85QLHEK8BUgMOEAQBrQLAD+kB2wMIEUgBzwKLELoCigNVEVcCOwQpEEIBgANfD6YBLwOsD7UCuAOmEPgCXQT0EBMCJQTtD00CSgA8EMsCEAGTDwYDAQA/D/gCEwGkEFcDXP8cEEADBgD4EHoDRwHoD9oDnQAMD6ADkP9gD8MDk/9xEBQEogDFECIEWQDID08Ezv9tEMr9U//8D+39+P/KD7X9L/+gEKb9OgBOEEv9vv/SEEL9+P4bEHr9dP+XD4P9AwDKDx/93/9tENj8Ov+fEBD9ZP/8D/v83P+gErL97v4gEm/99f/FEQj9/f5FE5v9pgCyEvT8DQCfE0/9jf7QEuP8Jv/jEYj8NgA+Ejz8RQBiE2n8Pv+9E9D8V//iEib8bf1MES8APf3wELAAK/25EAkAM/2gEbEAFf1IEaP/Gv3XEQsAzPxCEdsAx/yzEHMArvzqEM3/pPyaEc7/t/zREXUAdPw+EU8AkAOTEUz/YgMREbL+zQPQEGf/lAPlEY7+QQR7EbT/HgQnEi7/1ANUETT++AOpELr+gQTqEFr/swS+ETb/SAQAEoH+hQQ8EZz+ZwGoE5ICagKsE9sClwF2E5cDAgJZFA4CrAACFD4D7gCPFEsCkgKVFMICUAIJFLQDPAE+FPED0wDsFCUDpwEhFWkC1wHvFG4Daf58E8n/wf1dEy4A1P0qE2H/QP4CFFQAX/6wEwn/of41FJ//kv0EFEMAT/1+E63/sf2xE/n+L/5XFB//HP6KFOv/h/04FIT/KwEpFEb+nAAvFNr9TAEMFJn9qwCeFHX+yAFmFAv+ZAHAFJP+fgDJFOT94gBvFFz9mwGSFHv9qgEBFRX++gAjFVb+GwEGFan9ZP+xEuoCrv9jErsD0/4bElcD4P9KE2kDfv7XEskCJP+SE9QCnP8UEyUE9/5YEhoEO/6gEoUDbf6HEzMDR//PE5YDt/45EwQEFAIDD7b/FgJuDg7/sQE+DuP/ygIHDzP/JwK7DooA1QI3Dx4A2AJFDg7/KgLJDXv/NAL4DWUA6QKSDooATgPBDrX/6wL8DeL/WQO/EpIBDgRvEu0ADAQiEvUBnQNpE9wAmQPsEocCVQO2E9oBegQ1E88AvgRrEn0BdgS4EnoCBQSyE2oCBwT/E2IBugRiE8UBeQSACMr/7QQHCGb/IATpB3T/LAVoCBQA3wM3CCoAhQSFCI0AQQXCB+z/nARzB4n/9QORBwEAMwTyB68AAQUQCKEAqAR5B0sAnwaYCRQA0wYLCYT/UgbZCDIAXAeuCcH/jAZdCdsAMQfgCZUAhQf8CKz/4AZ4CPL/tQarCMYAPwdOCQMBwAeACVUAcwfBCHMAugUlDhEBxgYmDkoB/AXuDRUCUAbZDoQACQV/Ds0BPQURD9UA7gYSDzEBugaBDikCpwW5DnoCMgVsD7QB/AWjD+kAPQZtD+0BPwMnDgwBYgMODvkBggLUDYkB0QPLDnEBZgJsDrsANQMFD6wAbgPcDi0CnwJEDjsCBAJ+DncBcgI6D+8AUgN1D18BlgIhD9wBjAOxCFv9igMuCCD+PwQXCHD9tgJ2CK392QNSCJH85gKMCLb85AK3B/X91wN9B8/9CASTB9j8MwPcB2X8fgLyBxX9MQNYByr9pwHDDdH+EgG5DSD/JQGSDXH+jgE1Dkz/rAH3DTD+7QFbDrf++wBLDjj/ugDmDbD+GgEMDhv+lgGJDkf+gwGvDvf+AAF+Dpb+/ASrDuj8fwS0DoL8IAWXDkz8iAQTDxH9jAXjDrr8LgUwDzT9ZAQ/D4/8wgTyDhX8aQUPDzj8cQVvD8f80ASMD/389AR4D2H82QF9ChwA0AHdCfIAfQGGCfD/ogH1CgQBGwFpCmL/MgFMCw0AIwFJCmYBDAFnCbwAnAC9CcX/bgDVCtf/wQAsC9kAZQA2CqwApAJGC5P84wGZCs382wJICl78rAGfC3L8PAMcC777gQLwC8r7SQHYCin8BAIEChz82gJVCnT7ogJbCxn7qwGsC4j74gGuClP7UgbFC038zwUbC8H7iwbQCnf8FQYQDGD7RgeWC4b8/QZcDNr7KQZJC/j6cwaDCqT7WgfPCh78oQfEC7375AYPDAf7HgcaCzH7Vwd4CzUB0AcMC/4ARwfWCmoB8we7CyMBFwdjC9IBgQfxC6YBRAhDC00B2ge1CnkBZwfrCvwBiweaCyECEwjQC7UBAwgvC+oBTAPoC/0B6gNTC4AC9AIACzMC4ANfDKYCUwLZCygC5AKxDHAC5APAC0MDUgPnCvwCVgI6C8YCTAJGDOwCQgOYDDkD6gKxC24DGQcMDkn+UQfnDbj9oge7DUf+/QZ4Dtb9fwcvDr7+GQekDnj+dAdpDo792gf0DdT99wchDnb+ogexDpT+UgfeDgX+2weMDgP+8wW0CNv9cQULCE/9Lga/BwP+tQUACfD85waGCBP+nAZMCWn9ywU7CIb8FQZ0BzH9/AbAB6r9QAe1CEv9hAYBCZf8vwYNCL/8eQN/DeP72gIqDcP7gQPvDHP75gLqDd779AOKDVz7kwMmDp77kwKdDWz78wIBDSr7oQM8Der6rQP9DQX7BgM4DlX7DgOoDeb6p/uJCMoBT/zoB1UBPfvBB0kBivxmCEUCzvonCDICnPuNCM4Cq/yJBxAC3fskB3UB7/pKB/4BKvvIB+4CPfzvB/kC0vsoB3kCi/14CTkCz/3hCKUBQf2pCFsCV/6XCecBc/08CQ4DHv7PCccCjP7bCNYB4P1ICB4CqP2ACP0CMP42CUADvv5uCYoCdP6fCKsCHf2VDfMCI/6bDTkDUf1mDfkDtv1HDmsCY/zxDaIDofx8DqsCSf6GDh0DC/77DRME9vwwDlMEifzbDoUDW/0QD8UCj/3hDssDRfoZDiICc/oCDjkDaPnADbsC9vrZDpICR/ltDsYBPfobD60Bhvr1Dm8DkflHDokD1/iJDqQCWvlgD/0BZfqiD3oCiPlJDxMDL/tNCGr/i/rlB4L/LPvWBwYA1voVCMX+2/v9B5v/pvskCNT+nfp7B/r+0fpUB8D/oftjB9D/7fuTBxP/TPuiB4/+SfsrByr/F/+iCyUCc//1CoEB4f6uClsC+f/aC70BDP9oCx0Duf8hDLsCTgAKC7IBof9RChQCYf+YChMD5/99C04DeQDEC3QCQgDRCqoCOPswCssDBvyBCRME6vooCfwDB/ygCmMEO/oRCj8E6/r5Cn4EOfzdCfIEifv0CLMEbfpNCc4EbfptCh4FivvGCjQFPPu+CWYF3vjSCSQC4PhTCckCm/gQCQICt/gsCtsCRvjACZkBV/hvCh8CW/ijCSkDSfj0CKMC6fc3CecBwPcQCvkBBvhTCsACwveRCZ4CL/kYCmz/oPiWCb//M/lSCSP/dvhwCp7/ZPkDCqH+8Pi0Cu3+CPjhCXT/fPgwCSj/9fh0CXf+zPhOClb+OfiSCvL+PfjMCan+KPtZDTH+jPpjDbz9TPs/DXT9nfrXDWf+0/udDfL9Z/v8DYj+bPoLDsv92PqsDTT9ofvQDVX9s/tFDgD+8/ppDkn+F/tODov9f/1nDvkAwv1EDlgAHP4UDvgAXP3gDnsA7f2SDn0Bd/0QDzAB4/3XDiwAWv5ZDnkAdP6JDi8BDv4lD1EBtf1VD7IAUf4BD7EAlfh6DCsAEvhODIUAJPgfDN3/ZPjpDJsAgfibDIv/qfgYDQAA1ffRDJIArfdVDB0A8veEDIL/RPgfDZj/MfhODUAAwffzDPL/6PpRC9/9ZPrkCuf9DfuvCrn9UPqSC7L9YPs7C2j97PrHC2T9F/oXC2/9jPqLCnT9J/vACib9E/tuC/H8a/qjCx/9kPoBC/j8n/0tCwn/WP1/CkT+6f0qCjH/oP2UCwz+jP4KC4v/Xv7pC9f+6/3PCpj9GP7wCUz+1/5FChf/H/9aC9/+jf6vC/P92P6sChr+vQBECR8CKQHOCKEBUgC3CLoBewEZCVsCIAD0CIUC2AAwCekChgFxCBsCzgA1CLgBKgBMCEUCfQCXCAADUwGuCOYC6AAhCIECPwGbEJL7owCTEKz6xQFXEKj6cABUEYf7RgL0EID7cwGQEQr8dgCDEZb6SQHmEAz6TAIiEY/6GgLkEWr79wAgEm77fQHcEYT6mfvqDQwDmfuGDckDGPtADRoDtPtoDrcD4/r3DZwCRPuuDv0CQ/sMDi8E4/pVDc4Dc/qaDRQDjfp9DgIDDvvCDrEDjfoYDr8DNgN8CiwCagP6CakB8gLLCUgC5QOSCuMBJANGCuMCugPBCqQCDgTvCdEBdwN1CQ8CTAOjCdECyAM7CgoDPwRqCmwC+wO6CYcC/gJUEVr/OQNIEWP+7QMQESX/igL+EcX+rQOjEQAA0gI2EsT/MQMjEjX+DQSQEXD+VQTJEW//pQN+EtL/8QK2Eg//4ANzEtv+bP5LCsv87v29CSP9uv6KCdv8oP1jCqT86/4QCjH8Pf6WCg/8cf2xCZz8H/4rCb78vP5fCSn8bv4ECqr7ov04CvL78P13CQL8R/+5CE7/Iv9UCNf/vv9ACHT/nv6VCGb/mv91CMX+6P6pCLz+rf4FCJv/X//RB6P/qf/lB/r+Jf8mCIj+if46COz+AP/ABxL/b/5ACYcB8P6jCAEClv5xCBoBUP5DCXMCv/3zCPwAk/10CdEBZf52CJYCkP70B8EB0/0mCCABM/3GCJIBjf33CHkCtf0oCAsCLQFmEuL9aQGEEi397AFpEsr9vwDcEnf9kgGwEnT+2AD3EkH+OgEnEx399AHgElD9DQL7Ehr+YgFSE2X+4ABtE8j9nwFwE7D9pP2uEr8BWP2bEloCAv1wErsB0P0kEzcCRP3fEjYBxP1OE4MBSf0vE34CyfzAEjECvfzqEn0BNP10E1oBi/2eE/kB6PxgE/UB3wNgD+T91wMFDy/9XgTEDsr9tgPaD0j9kgRwD0L+KgQbEPL9HASKD838hATeDh39+AQfD8f92AT0D+D9UAQ1EEX9zwSaDyv9WwLzCbX99wGICXn9dwJdCd/9JQISCiT98wLNCcn9wAI9ClX9HwKPCfT8UgIfCWj97gJKCZn9GwPUCUP9nAL/Cd38uAJpCQf9vf/RC2UEZAA4C5kEe//yCmoEXgAcDPwE5P6qC7AEcP9iDAoFfwBqC14F8/+zCgMFBv/5ChIF//7cC3UF6P8iDKQFpv9DC6kFqwQPDbgA/wR+DPT/DQUqDPoAEgWRDfP/KAUIDZoBKwXmDfcAtAX8DLr/sQUdDFwAygVyDGEB3QWFDWABzwXaDVoAMQb0DJsA5fvbC1EC8vtJC/YCzvsHCxcClfsfDBIDW/u0C6kBN/thDEQCTPt2C1ADb/vJCrUCEvsLC+cBtfrhCwMC2PojDOICwfpQC6gC9fzGCVf/q/wwCfP/a/0CCWP/E/zDCXn/Sf15CZD+dfzwCZ7+/fv9CJr/0vyGCI3/M/2zCLL+m/xGCTj+2/t0Ccj+UfywCNT+g/2jDBT8y/wPDEj8mP3BC8D7qPwLDRv89f2NDED7Yf1ZDXj7NvxpDMv7y/ydC5P7g/3rC/D6Yf3nDMP6k/w1DUv7qPxTDPf69wKADTX8kwINDdP7MAPUDDX8rQLFDZ/7qwNpDT38WgP+DeD7uAJEDUL7CQOvDJ/7tgPoDOD70AOgDaz7MwPZDUr7bAMtDUr7+gOiDKkCoAQkDFoCEwTbCwsDrwQSDWUCygObDIMDKgRcDR0DOAWQDJwC1wTPCwMDUwQZDLsDYQQHDcYD7wRQDRUDCAWJDHYD3v6YEnb+G/7LEgH+9v6xEo/9Rf4eE+j+qP/0EjD+O/83EwX//v2KE0j+bP5HE3P9Yv9gE4/9jP+zE3b+sf7NE+j+yf7mEwL+IftIDzkApvrpDtYAn/qiDvX/2frPD9gAz/pcD2z/8voWEPn/K/p9D/cACPrDDmsAIfoKD4z/VPrwD47/W/o3EG8A2fmRDysAxf3SDcUEYP49DSMFfv3zDNUETv4qDm4F4fyzDfAEYf10Dk4FW/6CDeUF2/3CDIYF7vwLDWcF3Pz5DbIFvv1CDgAGd/1kDQ8G8vptDaz+rvrsDET/xvqoDG/+ffrHDUL/o/pZDen9dvoLDmz+CPo6DWL/NfqIDN/+L/rMDAn+/fmnDQf+5fnrDdz+ufkmDZ/+tP6GEcj7If6cEXT7v/6DER77RP7vERH8Q//GEYb79/4JEh38Cv4tEpX7Vv7qEf/6Cv8DEgr7Lf9WEqj7j/5wEv77mv5sElT7sAB7EHYEPgF1EPwEdwBLECsFQAH+EF4E/f+6EKoEeQApESwEYAEeEQUF5ACvEIQFHgDaEFEFHwBjEbME5gCOEYQErgBdEToFwAAJDjsFSgG3DVEFswCCDZIFRgFjDkkFUgANDrIFrQCZDoQFjAETDqgFMAGIDdYFlwC9DREGlABpDggGKwGfDsgFHQEXDh8GoQC3Ep0AfQHTEmwALgGwEk4BzwBEE/H/TwALE14BFABnE4YAdwGUEzgAsgE4ExAB9wBbE6YBSQDMEyoBmADvE0gAJQHoE/oASQJSEbsCKANNEfYCdQIdEZcD0ALrEU8CrgGcEVQD5gEcEokCTgMUEukCFgOVEbMDLALFEe0D1AFjEkcDhwKUEqYCswJfEoIDH/+kDxj7Wf4nD4b6cf/NDoD6WP5IELj6HQC3D6/6bv+iENH6L/7XD+T53f7tDsL59P9GD9v58v9oEA362v7CEBP6Lf/rD3v5Iv2LEJIDVv11EEAEofxIEAMEmf0IEdEDdPy/EG4DDv01EU4DY/0SEWkEyvybEIkEPvzIEAYEgfxbEZYDNv2JEdQDtvxFEUUELwAADTv7kP9mDPT6bwAhDEf7p/9GDYz6DwHWDBT7lACLDaD6lP+TDCz6DwDeC6D6/AAjDLP6EwECDUz6NQBIDfj5dQBpDAT6+PvWEA7+YfvDEGv+bPuXELL93ftPEY/+8PsJEWP9Nfx6Eev9QPtbEYL++/rqEPn9U/sVEVb9z/uiEXr9w/vNETP+OPuOEdf9OQSED2UC3QQdDyYCZATaDs4C0QT2Dx0CDQSKDywDUAQ5EL8CWwWUD1kCFwXkDsYClwQnD2gDigQAEF8DAwVDELcCLwWaDyAD",n:"GXXXeR7oIg+GOlFQrDeyu2AuVMlORaDSxq+wh+IY3vF654sp8oXmZ7YBDKxfKtWQl8Ypqt+paTrXViFX1itwmUr/9FShDnsa2Al4lsIhDJpLmUYYWARcEG49qPyk8JLDZ7roaj7f9Ga1KPeIn0LQ2+eJkcTwGVenoR9O9HohX+GyDIbf56lZJRl3bzwQYb4w+ySGV9Kw2quqWVDWjhHL3Hfmcu81JIkap7AqqS5QJlVWBdx6NDhm1d9zTLtKu1U/fBr9Inr3hOYD3oYJRavBKyGNtEW2zMiaKOx3urZLLo0dwDhfffcVOWA9gwnrx6DDQMihRkq10nPj2BSJfgfwS8JSPZnVQ0VTLQOJMW7X0/13z5IpvbuttT6uw2crgvkQnSNHjtHjzapPq1DNEhF9/Xct7u+DA4nTVbAzci8dM1axY9253Zu8WKjl95A7KPiIjNATqhCkdDDtVvBc2Ah4qFgbCXDFI2VEX7Ed66dY94fZOg5wTduidy4AsyVeidIAxvKQFVmoCXknoU/jB5lKpKn2HpHJrvZhc88YLg12jTHo0vOKUgqfXFcK4m83+We2PdCcXawV6ofhdybrvumWFUycQhdq67RkidoVo1TrFnkfwzBksGLwuwSWg+oKHliqxC5mJHIqPNKa3I7W4qhWRfxqfRb2UJ4Qjsvv8qui8YYhvCObuudnmUgURhmZZ7jsRN1lDlVeD3rfcjUR7HHJOBeQtgSZYFT+jTUM9mdKc8v0Cpm2oKwCyOlwSvxnFI83q1ba1PiJiNvwJlmuqilUDHcrVtes9InV2qdSLAh3eCUQVaom2Jy9Vajf+o86IPmFjdEapBKqcy/mXO5W4Ad7q1ghBnHGKGRDO6m4Rqc604kAfgf0xdeXLyWQOylp0dtwgvkMulnGLXcAxVdIIHoRGyd2eRsarUw6RDmmxli5vMdaOqhHU7TG5dmKh+Xm4IbvUqQd3KdT6YvTNgJzTNSkex0HtCxcheP5yv6NJFmtF3UtrlzjBJZGpKrwH5PGq/Jdcs4bKgl4jjLl1veIVQ6jXFYQ4W06/Gq6dRbTYso7PKLETUtDDwqCGXPR8fZ+540vs7W9njbFxF48i+otPTBl3Np0T7RAw1RJfRf1Jnn7g+kL2ocFPay3JCaMsUzAw9CbvThdht8O4btmqFXfOxptGHoaxeaT6IbmWKsheiHyH0WaQ8ijrCSoDdKKq6vZJlClhxEk1HcEee/cLIn82rBb8y52VVUnVNxYIBKHacjV8p+vZErnowmq6nLNXfdWFo4znLYZlzgrDmFR4O55mr0k0qiwEYYfkRjI9uB7pztFCiCFWcW7b+g4LlhQ73rhZkPcvTddht4O4rplp1XgOxptF3obxeaT6YblWasgeiLyHkabQ8mjMe10wLZRMY4bxzhjfvcLPWA4ggn1w6DIOcidQEqvz3LlzxOM8nHIRBiXwQWSX1MJjTUA7mZKc8sAEpq2oa33vOhpP/tuDo84qFHV2fSIitXtJFmtpSZQBXgpW9qw+4jX3KdTJwx4disTWK8r3Zq9WKnl+ZE9J/eHjNAVqQ+ldDDrV/Fb2Ql5qFcbB2/DI2ZDOKe5Rac70YoEfgXywtaZLSGOPipn099ygvsOu1nFL3b8yFlH9Xwbjysn9CJ6v0qwYzo3QVO6ncbJv61GQbZQcdXZDN6GC4TlnkTV1umKj8f0F1inpCBS+HoiXOCuCIbe6ahZKhd2cTkMYrwr/yKGWtG03aqqWk/XkBDH3XfjcPA5I4kdprEppi9MI1ZWAd56chrPZsw3PKTBTU1BCgyCFHTS9vR+7Iwus7O/mjTJxFw/juYxYB5NAc51V6cZ6U5hdA7NMHb6jPIz0IoGF7Kf/zKLqVnnoOKzB5dHpKn0HZPHr/Nhc84WLwp2jTLq0faKUQ2fXFcM4205+Wm5nbgi16iuFoYdkRTG9d56ozVECyKGXcu8b+w6KVhS6nrjY0jebMMd/aldCobfOh1tUOOibUH6sB1ek78GxuOTA1ej9nohlD3jKydxx9RpQK1IuFFDfRMNKXgKg+3z14j2SK+9OSyXwFO41dmPoChJi9Tnza5SrFHOFxN8Angq6e2E/ojWVK8ydSwZM1KuYNi37nfYMiKQsBSgY08BkTgaAF1Wb8jmAKOqnbH/zt5wUOxgEoko7aBRqqjhK43flP1CZNM/Bxh9nC3B+eiDbAO+Vlgf1XMhE2Cvae66XLYwEo7Lazkl8/eCK2G6DQl+1Z9GlcfbpErQ7nI1lxJGqlXY1veJiNnvJVmtqChTCXcqWNit94nW26dTKgl3eCcRVqsotqIq26etM4wLhgDdFNR1qRtZ7CyLV+WnegAjJVlTzXT1Sl7WMVVR4fd7WtlRs1kwdyjsEHfYidgU8IkoTafQHwmFpievz6uvIncdBCF6chM0pk8qWTi5212yp8hHJaNOWrHW/N+Gju3M3onjQWLSfQUWTuueKlhR3i6PyHL+ItJxOI4C1qivg/vqshViv54uzo0W+66fT5wEjubPFcpxnvdQ6zaPYgmwchoxBVJhsWT8MnPqWqvmGqdX3Inmbgg+C9iIZia+9Sh4mtpCkvjC5lmpJHcaplUanehMpLTV9owzkDXkFvV9111M6guDKaO0cMscXEwrCnTNYxi0z0lch+0i68tyq1jfTCJgJHoGtN6g3Ib6VagheRPeFTWOMbekCDOMYNy15LecXFTqlBjB3nrxbOg/IoYPpKwWoCRLHElk+M10ggkJucOqwJonwkaqzQR0zm4mM/yMMpLaPrpWRz1WQGbZfvf3bzXfad0/VbjCNFVPFBmFAHrc7Od7AIYkzKuxlyPBq0g+kcshPGUwDQh+dPAxu1g9YjC/73DGntBBEZA6RajD8/iCjBDPxJvQSxxi5c1xTaUs001afA3qMXUHhPMWz4v5LbOmGzOPs1vUteSeyiZsjdMd961fnlH5SxJlFHgmte6b7IjaYq8Hcy3jCVOhNtqUmwqzA8ORtZryC0aXjQU1wm/8c/vLPpEE9bpp/T1vS2YOZfZNCIgqn7HnFKSrtt1hcsf/OOtwjjkByBWQSiOfYU8Z7FxV+HjWfOQFKbNcJYvfRTNdP/OTU1vhwQ1traUfu82j102k23UhhBz7HCeKatTK862gYVHxoBOv5HjhYO1RHIgfn68Pliw2DVNg5Nl2fBwFRc1dU6XhKE1cPw2TJXXfwfNt24sh2LOkuzOjrVsfhOT7DI85oa31E5q3uulnc8sDPPtwjTX9xAWQRheZX1ML7WZJ9HHHAaCtWqgL3Y0pW/6okNPY3hmIcC0oIud4pQJYplj1I3PX/2BT0PmLP7uqzJLbPD6jgv3zx2fQfgMNOZkwxMJdwUVWNG4lMAd10JDeTazIIplC7uqEqMtLiP3WWDW1eAMqEhZ8s1Q43me+MHAi2p+4Vqjg9o42JvyHi9ISqRamdS7uV+pa2gR5qlggCnLKJmFI/Op9pLUtIY0qozdDbvY/IF9OkgrB4KGyXcm9XEvT33PWBBaDMayuTqct1YkEewnit9igHiiLSShg4th1hfceslnTK3f8z1RS5zZwlt49DLppolUGYRpNIHoQn+az4IbwXqv6aiLD9EaXGcqQWqoa56dX74nXPAhwSdeheSb/tylfh9oBxPiQGVmpEXcpplbmm/ezC7qXwpL8Az2Rjfw1tWbzcwTLS5oN/cNv9UZpPm4EZQlN",i:"AAABAAIAAQAAAAMAAAACAAQAAAAEAAUAAAAFAAMAAQADAAYAAgABAAcABAACAAgABQAEAAkAAwAFAAoAAQAGAAcAAgAHAAgABAAIAAkABQAJAAoAAwAKAAYABwAGAAsACAAHAAsACQAIAAsACgAJAAsABgAKAAsADAANAA4ADQAMAA8ADAAOABAADAAQABEADAARAA8ADQAPABIADgANABMAEAAOABQAEQAQABUADwARABYADQASABMADgATABQAEAAUABUAEQAVABYADwAWABIAEwASABcAFAATABcAFQAUABcAFgAVABcAEgAWABcAGAAZABoAGQAYABsAGAAaABwAGAAcAB0AGAAdABsAGQAbAB4AGgAZAB8AHAAaACAAHQAcACEAGwAdACIAGQAeAB8AGgAfACAAHAAgACEAHQAhACIAGwAiAB4AHwAeACMAIAAfACMAIQAgACMAIgAhACMAHgAiACMAJAAlACYAJQAkACcAJAAmACgAJAAoACkAJAApACcAJQAnACoAJgAlACsAKAAmACwAKQAoAC0AJwApAC4AJQAqACsAJgArACwAKAAsAC0AKQAtAC4AJwAuACoAKwAqAC8ALAArAC8ALQAsAC8ALgAtAC8AKgAuAC8AMAAxADIAMQAwADMAMAAyADQAMAA0ADUAMAA1ADMAMQAzADYAMgAxADcANAAyADgANQA0ADkAMwA1ADoAMQA2ADcAMgA3ADgANAA4ADkANQA5ADoAMwA6ADYANwA2ADsAOAA3ADsAOQA4ADsAOgA5ADsANgA6ADsAPAA9AD4APQA8AD8APAA+AEAAPABAAEEAPABBAD8APQA/AEIAPgA9AEMAQAA+AEQAQQBAAEUAPwBBAEYAPQBCAEMAPgBDAEQAQABEAEUAQQBFAEYAPwBGAEIAQwBCAEcARABDAEcARQBEAEcARgBFAEcAQgBGAEcASABJAEoASQBIAEsASABKAEwASABMAE0ASABNAEsASQBLAE4ASgBJAE8ATABKAFAATQBMAFEASwBNAFIASQBOAE8ASgBPAFAATABQAFEATQBRAFIASwBSAE4ATwBOAFMAUABPAFMAUQBQAFMAUgBRAFMATgBSAFMAVABVAFYAVQBUAFcAVABWAFgAVABYAFkAVABZAFcAVQBXAFoAVgBVAFsAWABWAFwAWQBYAF0AVwBZAF4AVQBaAFsAVgBbAFwAWABcAF0AWQBdAF4AVwBeAFoAWwBaAF8AXABbAF8AXQBcAF8AXgBdAF8AWgBeAF8AYABhAGIAYQBgAGMAYABiAGQAYABkAGUAYABlAGMAYQBjAGYAYgBhAGcAZABiAGgAZQBkAGkAYwBlAGoAYQBmAGcAYgBnAGgAZABoAGkAZQBpAGoAYwBqAGYAZwBmAGsAaABnAGsAaQBoAGsAagBpAGsAZgBqAGsAbABtAG4AbQBsAG8AbABuAHAAbABwAHEAbABxAG8AbQBvAHIAbgBtAHMAcABuAHQAcQBwAHUAbwBxAHYAbQByAHMAbgBzAHQAcAB0AHUAcQB1AHYAbwB2AHIAcwByAHcAdABzAHcAdQB0AHcAdgB1AHcAcgB2AHcAeAB5AHoAeQB4AHsAeAB6AHwAeAB8AH0AeAB9AHsAeQB7AH4AegB5AH8AfAB6AIAAfQB8AIEAewB9AIIAeQB+AH8AegB/AIAAfACAAIEAfQCBAIIAewCCAH4AfwB+AIMAgAB/AIMAgQCAAIMAggCBAIMAfgCCAIMAhACFAIYAhQCEAIcAhACGAIgAhACIAIkAhACJAIcAhQCHAIoAhgCFAIsAiACGAIwAiQCIAI0AhwCJAI4AhQCKAIsAhgCLAIwAiACMAI0AiQCNAI4AhwCOAIoAiwCKAI8AjACLAI8AjQCMAI8AjgCNAI8AigCOAI8AkACRAJIAkQCQAJMAkACSAJQAkACUAJUAkACVAJMAkQCTAJYAkgCRAJcAlACSAJgAlQCUAJkAkwCVAJoAkQCWAJcAkgCXAJgAlACYAJkAlQCZAJoAkwCaAJYAlwCWAJsAmACXAJsAmQCYAJsAmgCZAJsAlgCaAJsAnACdAJ4AnQCcAJ8AnACeAKAAnACgAKEAnAChAJ8AnQCfAKIAngCdAKMAoACeAKQAoQCgAKUAnwChAKYAnQCiAKMAngCjAKQAoACkAKUAoQClAKYAnwCmAKIAowCiAKcApACjAKcApQCkAKcApgClAKcAogCmAKcAqACpAKoAqQCoAKsAqACqAKwAqACsAK0AqACtAKsAqQCrAK4AqgCpAK8ArACqALAArQCsALEAqwCtALIAqQCuAK8AqgCvALAArACwALEArQCxALIAqwCyAK4ArwCuALMAsACvALMAsQCwALMAsgCxALMArgCyALMAtAC1ALYAtQC0ALcAtAC2ALgAtAC4ALkAtAC5ALcAtQC3ALoAtgC1ALsAuAC2ALwAuQC4AL0AtwC5AL4AtQC6ALsAtgC7ALwAuAC8AL0AuQC9AL4AtwC+ALoAuwC6AL8AvAC7AL8AvQC8AL8AvgC9AL8AugC+AL8AwADBAMIAwQDAAMMAwADCAMQAwADEAMUAwADFAMMAwQDDAMYAwgDBAMcAxADCAMgAxQDEAMkAwwDFAMoAwQDGAMcAwgDHAMgAxADIAMkAxQDJAMoAwwDKAMYAxwDGAMsAyADHAMsAyQDIAMsAygDJAMsAxgDKAMsAzADNAM4AzQDMAM8AzADOANAAzADQANEAzADRAM8AzQDPANIAzgDNANMA0ADOANQA0QDQANUAzwDRANYAzQDSANMAzgDTANQA0ADUANUA0QDVANYAzwDWANIA0wDSANcA1ADTANcA1QDUANcA1gDVANcA0gDWANcA2ADZANoA2QDYANsA2ADaANwA2ADcAN0A2ADdANsA2QDbAN4A2gDZAN8A3ADaAOAA3QDcAOEA2wDdAOIA2QDeAN8A2gDfAOAA3ADgAOEA3QDhAOIA2wDiAN4A3wDeAOMA4ADfAOMA4QDgAOMA4gDhAOMA3gDiAOMA5ADlAOYA5QDkAOcA5ADmAOgA5ADoAOkA5ADpAOcA5QDnAOoA5gDlAOsA6ADmAOwA6QDoAO0A5wDpAO4A5QDqAOsA5gDrAOwA6ADsAO0A6QDtAO4A5wDuAOoA6wDqAO8A7ADrAO8A7QDsAO8A7gDtAO8A6gDuAO8A8ADxAPIA8QDwAPMA8ADyAPQA8AD0APUA8AD1APMA8QDzAPYA8gDxAPcA9ADyAPgA9QD0APkA8wD1APoA8QD2APcA8gD3APgA9AD4APkA9QD5APoA8wD6APYA9wD2APsA+AD3APsA+QD4APsA+gD5APsA9gD6APsA/AD9AP4A/QD8AP8A/AD+AAAB/AAAAQEB/AABAf8A/QD/AAIB/gD9AAMBAAH+AAQBAQEAAQUB/wABAQYB/QACAQMB/gADAQQBAAEEAQUBAQEFAQYB/wAGAQIBAwECAQcBBAEDAQcBBQEEAQcBBgEFAQcBAgEGAQcBCAEJAQoBCQEIAQsBCAEKAQwBCAEMAQ0BCAENAQsBCQELAQ4BCgEJAQ8BDAEKARABDQEMAREBCwENARIBCQEOAQ8BCgEPARABDAEQAREBDQERARIBCwESAQ4BDwEOARMBEAEPARMBEQEQARMBEgERARMBDgESARMBFAEVARYBFQEUARcBFAEWARgBFAEYARkBFAEZARcBFQEXARoBFgEVARsBGAEWARwBGQEYAR0BFwEZAR4BFQEaARsBFgEbARwBGAEcAR0BGQEdAR4BFwEeARoBGwEaAR8BHAEbAR8BHQEcAR8BHgEdAR8BGgEeAR8BIAEhASIBIQEgASMBIAEiASQBIAEkASUBIAElASMBIQEjASYBIgEhAScBJAEiASgBJQEkASkBIwElASoBIQEmAScBIgEnASgBJAEoASkBJQEpASoBIwEqASYBJwEmASsBKAEnASsBKQEoASsBKgEpASsBJgEqASsBLAEtAS4BLQEsAS8BLAEuATABLAEwATEBLAExAS8BLQEvATIBLgEtATMBMAEuATQBMQEwATUBLwExATYBLQEyATMBLgEzATQBMAE0ATUBMQE1ATYBLwE2ATIBMwEyATcBNAEzATcBNQE0ATcBNgE1ATcBMgE2ATcBOAE5AToBOQE4ATsBOAE6ATwBOAE8AT0BOAE9ATsBOQE7AT4BOgE5AT8BPAE6AUABPQE8AUEBOwE9AUIBOQE+AT8BOgE/AUABPAFAAUEBPQFBAUIBOwFCAT4BPwE+AUMBQAE/AUMBQQFAAUMBQgFBAUMBPgFCAUMBRAFFAUYBRQFEAUcBRAFGAUgBRAFIAUkBRAFJAUcBRQFHAUoBRgFFAUsBSAFGAUwBSQFIAU0BRwFJAU4BRQFKAUsBRgFLAUwBSAFMAU0BSQFNAU4BRwFOAUoBSwFKAU8BTAFLAU8BTQFMAU8BTgFNAU8BSgFOAU8BUAFRAVIBUQFQAVMBUAFSAVQBUAFUAVUBUAFVAVMBUQFTAVYBUgFRAVcBVAFSAVgBVQFUAVkBUwFVAVoBUQFWAVcBUgFXAVgBVAFYAVkBVQFZAVoBUwFaAVYBVwFWAVsBWAFXAVsBWQFYAVsBWgFZAVsBVgFaAVsBXAFdAV4BXQFcAV8BXAFeAWABXAFgAWEBXAFhAV8BXQFfAWIBXgFdAWMBYAFeAWQBYQFgAWUBXwFhAWYBXQFiAWMBXgFjAWQBYAFkAWUBYQFlAWYBXwFmAWIBYwFiAWcBZAFjAWcBZQFkAWcBZgFlAWcBYgFmAWcBaAFpAWoBaQFoAWsBaAFqAWwBaAFsAW0BaAFtAWsBaQFrAW4BagFpAW8BbAFqAXABbQFsAXEBawFtAXIBaQFuAW8BagFvAXABbAFwAXEBbQFxAXIBawFyAW4BbwFuAXMBcAFvAXMBcQFwAXMBcgFxAXMBbgFyAXMBdAF1AXYBdQF0AXcBdAF2AXgBdAF4AXkBdAF5AXcBdQF3AXoBdgF1AXsBeAF2AXwBeQF4AX0BdwF5AX4BdQF6AXsBdgF7AXwBeAF8AX0BeQF9AX4BdwF+AXoBewF6AX8BfAF7AX8BfQF8AX8BfgF9AX8BegF+AX8BgAGBAYIBgQGAAYMBgAGCAYQBgAGEAYUBgAGFAYMBgQGDAYYBggGBAYcBhAGCAYgBhQGEAYkBgwGFAYoBgQGGAYcBggGHAYgBhAGIAYkBhQGJAYoBgwGKAYYBhwGGAYsBiAGHAYsBiQGIAYsBigGJAYsBhgGKAYsBjAGNAY4BjQGMAY8BjAGOAZABjAGQAZEBjAGRAY8BjQGPAZIBjgGNAZMBkAGOAZQBkQGQAZUBjwGRAZYBjQGSAZMBjgGTAZQBkAGUAZUBkQGVAZYBjwGWAZIBkwGSAZcBlAGTAZcBlQGUAZcBlgGVAZcBkgGWAZcBmAGZAZoBmQGYAZsBmAGaAZwBmAGcAZ0BmAGdAZsBmQGbAZ4BmgGZAZ8BnAGaAaABnQGcAaEBmwGdAaIBmQGeAZ8BmgGfAaABnAGgAaEBnQGhAaIBmwGiAZ4BnwGeAaMBoAGfAaMBoQGgAaMBogGhAaMBngGiAaMBpAGlAaYBpQGkAacBpAGmAagBpAGoAakBpAGpAacBpQGnAaoBpgGlAasBqAGmAawBqQGoAa0BpwGpAa4BpQGqAasBpgGrAawBqAGsAa0BqQGtAa4BpwGuAaoBqwGqAa8BrAGrAa8BrQGsAa8BrgGtAa8BqgGuAa8BsAGxAbIBsQGwAbMBsAGyAbQBsAG0AbUBsAG1AbMBsQGzAbYBsgGxAbcBtAGyAbgBtQG0AbkBswG1AboBsQG2AbcBsgG3AbgBtAG4AbkBtQG5AboBswG6AbYBtwG2AbsBuAG3AbsBuQG4AbsBugG5AbsBtgG6AbsBvAG9Ab4BvQG8Ab8BvAG+AcABvAHAAcEBvAHBAb8BvQG/AcIBvgG9AcMBwAG+AcQBwQHAAcUBvwHBAcYBvQHCAcMBvgHDAcQBwAHEAcUBwQHFAcYBvwHGAcIBwwHCAccBxAHDAccBxQHEAccBxgHFAccBwgHGAccByAHJAcoByQHIAcsByAHKAcwByAHMAc0ByAHNAcsByQHLAc4BygHJAc8BzAHKAdABzQHMAdEBywHNAdIByQHOAc8BygHPAdABzAHQAdEBzQHRAdIBywHSAc4BzwHOAdMB0AHPAdMB0QHQAdMB0gHRAdMBzgHSAdMB1AHVAdYB1QHUAdcB1AHWAdgB1AHYAdkB1AHZAdcB1QHXAdoB1gHVAdsB2AHWAdwB2QHYAd0B1wHZAd4B1QHaAdsB1gHbAdwB2AHcAd0B2QHdAd4B1wHeAdoB2wHaAd8B3AHbAd8B3QHcAd8B3gHdAd8B2gHeAd8B4AHhAeIB4QHgAeMB4AHiAeQB4AHkAeUB4AHlAeMB4QHjAeYB4gHhAecB5AHiAegB5QHkAekB4wHlAeoB4QHmAecB4gHnAegB5AHoAekB5QHpAeoB4wHqAeYB5wHmAesB6AHnAesB6QHoAesB6gHpAesB5gHqAesB7AHtAe4B7QHsAe8B7AHuAfAB7AHwAfEB7AHxAe8B7QHvAfIB7gHtAfMB8AHuAfQB8QHwAfUB7wHxAfYB7QHyAfMB7gHzAfQB8AH0AfUB8QH1AfYB7wH2AfIB8wHyAfcB9AHzAfcB9QH0AfcB9gH1AfcB8gH2AfcB+AH5AfoB+QH4AfsB+AH6AfwB+AH8Af0B+AH9AfsB+QH7Af4B+gH5Af8B/AH6AQAC/QH8AQEC+wH9AQIC+QH+Af8B+gH/AQAC/AEAAgEC/QEBAgIC+wECAv4B/wH+AQMCAAL/AQMCAQIAAgMCAgIBAgMC/gECAgMCBAIFAgYCBQIEAgcCBAIGAggCBAIIAgkCBAIJAgcCBQIHAgoCBgIFAgsCCAIGAgwCCQIIAg0CBwIJAg4CBQIKAgsCBgILAgwCCAIMAg0CCQINAg4CBwIOAgoCCwIKAg8CDAILAg8CDQIMAg8CDgINAg8CCgIOAg8CEAIRAhICEQIQAhMCEAISAhQCEAIUAhUCEAIVAhMCEQITAhYCEgIRAhcCFAISAhgCFQIUAhkCEwIVAhoCEQIWAhcCEgIXAhgCFAIYAhkCFQIZAhoCEwIaAhYCFwIWAhsCGAIXAhsCGQIYAhsCGgIZAhsCFgIaAhsCHAIdAh4CHQIcAh8CHAIeAiACHAIgAiECHAIhAh8CHQIfAiICHgIdAiMCIAIeAiQCIQIgAiUCHwIhAiYCHQIiAiMCHgIjAiQCIAIkAiUCIQIlAiYCHwImAiICIwIiAicCJAIjAicCJQIkAicCJgIlAicCIgImAicCKAIpAioCKQIoAisCKAIqAiwCKAIsAi0CKAItAisCKQIrAi4CKgIpAi8CLAIqAjACLQIsAjECKwItAjICKQIuAi8CKgIvAjACLAIwAjECLQIxAjICKwIyAi4CLwIuAjMCMAIvAjMCMQIwAjMCMgIxAjMCLgIyAjMCNAI1AjYCNQI0AjcCNAI2AjgCNAI4AjkCNAI5AjcCNQI3AjoCNgI1AjsCOAI2AjwCOQI4Aj0CNwI5Aj4CNQI6AjsCNgI7AjwCOAI8Aj0COQI9Aj4CNwI+AjoCOwI6Aj8CPAI7Aj8CPQI8Aj8CPgI9Aj8COgI+Aj8CQAJBAkICQQJAAkMCQAJCAkQCQAJEAkUCQAJFAkMCQQJDAkYCQgJBAkcCRAJCAkgCRQJEAkkCQwJFAkoCQQJGAkcCQgJHAkgCRAJIAkkCRQJJAkoCQwJKAkYCRwJGAksCSAJHAksCSQJIAksCSgJJAksCRgJKAksCTAJNAk4CTQJMAk8CTAJOAlACTAJQAlECTAJRAk8CTQJPAlICTgJNAlMCUAJOAlQCUQJQAlUCTwJRAlYCTQJSAlMCTgJTAlQCUAJUAlUCUQJVAlYCTwJWAlICUwJSAlcCVAJTAlcCVQJUAlcCVgJVAlcCUgJWAlcCWAJZAloCWQJYAlsCWAJaAlwCWAJcAl0CWAJdAlsCWQJbAl4CWgJZAl8CXAJaAmACXQJcAmECWwJdAmICWQJeAl8CWgJfAmACXAJgAmECXQJhAmICWwJiAl4CXwJeAmMCYAJfAmMCYQJgAmMCYgJhAmMCXgJiAmMCZAJlAmYCZQJkAmcCZAJmAmgCZAJoAmkCZAJpAmcCZQJnAmoCZgJlAmsCaAJmAmwCaQJoAm0CZwJpAm4CZQJqAmsCZgJrAmwCaAJsAm0CaQJtAm4CZwJuAmoCawJqAm8CbAJrAm8CbQJsAm8CbgJtAm8CagJuAm8CcAJxAnICcQJwAnMCcAJyAnQCcAJ0AnUCcAJ1AnMCcQJzAnYCcgJxAncCdAJyAngCdQJ0AnkCcwJ1AnoCcQJ2AncCcgJ3AngCdAJ4AnkCdQJ5AnoCcwJ6AnYCdwJ2AnsCeAJ3AnsCeQJ4AnsCegJ5AnsCdgJ6AnsCfAJ9An4CfQJ8An8CfAJ+AoACfAKAAoECfAKBAn8CfQJ/AoICfgJ9AoMCgAJ+AoQCgQKAAoUCfwKBAoYCfQKCAoMCfgKDAoQCgAKEAoUCgQKFAoYCfwKGAoICgwKCAocChAKDAocChQKEAocChgKFAocCggKGAocCiAKJAooCiQKIAosCiAKKAowCiAKMAo0CiAKNAosCiQKLAo4CigKJAo8CjAKKApACjQKMApECiwKNApICiQKOAo8CigKPApACjAKQApECjQKRApICiwKSAo4CjwKOApMCkAKPApMCkQKQApMCkgKRApMCjgKSApMClAKVApYClQKUApcClAKWApgClAKYApkClAKZApcClQKXApoClgKVApsCmAKWApwCmQKYAp0ClwKZAp4ClQKaApsClgKbApwCmAKcAp0CmQKdAp4ClwKeApoCmwKaAp8CnAKbAp8CnQKcAp8CngKdAp8CmgKeAp8CoAKhAqICoQKgAqMCoAKiAqQCoAKkAqUCoAKlAqMCoQKjAqYCogKhAqcCpAKiAqgCpQKkAqkCowKlAqoCoQKmAqcCogKnAqgCpAKoAqkCpQKpAqoCowKqAqYCpwKmAqsCqAKnAqsCqQKoAqsCqgKpAqsCpgKqAqsCrAKtAq4CrQKsAq8CrAKuArACrAKwArECrAKxAq8CrQKvArICrgKtArMCsAKuArQCsQKwArUCrwKxArYCrQKyArMCrgKzArQCsAK0ArUCsQK1ArYCrwK2ArICswKyArcCtAKzArcCtQK0ArcCtgK1ArcCsgK2ArcCuAK5AroCuQK4ArsCuAK6ArwCuAK8Ar0CuAK9ArsCuQK7Ar4CugK5Ar8CvAK6AsACvQK8AsECuwK9AsICuQK+Ar8CugK/AsACvALAAsECvQLBAsICuwLCAr4CvwK+AsMCwAK/AsMCwQLAAsMCwgLBAsMCvgLCAsMCxALFAsYCxQLEAscCxALGAsgCxALIAskCxALJAscCxQLHAsoCxgLFAssCyALGAswCyQLIAs0CxwLJAs4CxQLKAssCxgLLAswCyALMAs0CyQLNAs4CxwLOAsoCywLKAs8CzALLAs8CzQLMAs8CzgLNAs8CygLOAs8C0ALRAtIC0QLQAtMC0ALSAtQC0ALUAtUC0ALVAtMC0QLTAtYC0gLRAtcC1ALSAtgC1QLUAtkC0wLVAtoC0QLWAtcC0gLXAtgC1ALYAtkC1QLZAtoC0wLaAtYC1wLWAtsC2ALXAtsC2QLYAtsC2gLZAtsC1gLaAtsC3ALdAt4C3QLcAt8C3ALeAuAC3ALgAuEC3ALhAt8C3QLfAuIC3gLdAuMC4ALeAuQC4QLgAuUC3wLhAuYC3QLiAuMC3gLjAuQC4ALkAuUC4QLlAuYC3wLmAuIC4wLiAucC5ALjAucC5QLkAucC5gLlAucC4gLmAucC6ALpAuoC6QLoAusC6ALqAuwC6ALsAu0C6ALtAusC6QLrAu4C6gLpAu8C7ALqAvAC7QLsAvEC6wLtAvIC6QLuAu8C6gLvAvAC7ALwAvEC7QLxAvIC6wLyAu4C7wLuAvMC8ALvAvMC8QLwAvMC8gLxAvMC7gLyAvMC9AL1AvYC9QL0AvcC9AL2AvgC9AL4AvkC9AL5AvcC9QL3AvoC9gL1AvsC+AL2AvwC+QL4Av0C9wL5Av4C9QL6AvsC9gL7AvwC+AL8Av0C+QL9Av4C9wL+AvoC+wL6Av8C/AL7Av8C/QL8Av8C/gL9Av8C+gL+Av8CAAMBAwIDAQMAAwMDAAMCAwQDAAMEAwUDAAMFAwMDAQMDAwYDAgMBAwcDBAMCAwgDBQMEAwkDAwMFAwoDAQMGAwcDAgMHAwgDBAMIAwkDBQMJAwoDAwMKAwYDBwMGAwsDCAMHAwsDCQMIAwsDCgMJAwsDBgMKAwsDDAMNAw4DDQMMAw8DDAMOAxADDAMQAxEDDAMRAw8DDQMPAxIDDgMNAxMDEAMOAxQDEQMQAxUDDwMRAxYDDQMSAxMDDgMTAxQDEAMUAxUDEQMVAxYDDwMWAxIDEwMSAxcDFAMTAxcDFQMUAxcDFgMVAxcDEgMWAxcDGAMZAxoDGQMYAxsDGAMaAxwDGAMcAx0DGAMdAxsDGQMbAx4DGgMZAx8DHAMaAyADHQMcAyEDGwMdAyIDGQMeAx8DGgMfAyADHAMgAyEDHQMhAyIDGwMiAx4DHwMeAyMDIAMfAyMDIQMgAyMDIgMhAyMDHgMiAyMDJAMlAyYDJQMkAycDJAMmAygDJAMoAykDJAMpAycDJQMnAyoDJgMlAysDKAMmAywDKQMoAy0DJwMpAy4DJQMqAysDJgMrAywDKAMsAy0DKQMtAy4DJwMuAyoDKwMqAy8DLAMrAy8DLQMsAy8DLgMtAy8DKgMuAy8DMAMxAzIDMQMwAzMDMAMyAzQDMAM0AzUDMAM1AzMDMQMzAzYDMgMxAzcDNAMyAzgDNQM0AzkDMwM1AzoDMQM2AzcDMgM3AzgDNAM4AzkDNQM5AzoDMwM6AzYDNwM2AzsDOAM3AzsDOQM4AzsDOgM5AzsDNgM6AzsDPAM9Az4DPQM8Az8DPAM+A0ADPANAA0EDPANBAz8DPQM/A0IDPgM9A0MDQAM+A0QDQQNAA0UDPwNBA0YDPQNCA0MDPgNDA0QDQANEA0UDQQNFA0YDPwNGA0IDQwNCA0cDRANDA0cDRQNEA0cDRgNFA0cDQgNGA0cDSANJA0oDSQNIA0sDSANKA0wDSANMA00DSANNA0sDSQNLA04DSgNJA08DTANKA1ADTQNMA1EDSwNNA1IDSQNOA08DSgNPA1ADTANQA1EDTQNRA1IDSwNSA04DTwNOA1MDUANPA1MDUQNQA1MDUgNRA1MDTgNSA1MDVANVA1YDVQNUA1cDVANWA1gDVANYA1kDVANZA1cDVQNXA1oDVgNVA1sDWANWA1wDWQNYA10DVwNZA14DVQNaA1sDVgNbA1wDWANcA10DWQNdA14DVwNeA1oDWwNaA18DXANbA18DXQNcA18DXgNdA18DWgNeA18DYANhA2IDYQNgA2MDYANiA2QDYANkA2UDYANlA2MDYQNjA2YDYgNhA2cDZANiA2gDZQNkA2kDYwNlA2oDYQNmA2cDYgNnA2gDZANoA2kDZQNpA2oDYwNqA2YDZwNmA2sDaANnA2sDaQNoA2sDagNpA2sDZgNqA2sDbANtA24DbQNsA28DbANuA3ADbANwA3EDbANxA28DbQNvA3IDbgNtA3MDcANuA3QDcQNwA3UDbwNxA3YDbQNyA3MDbgNzA3QDcAN0A3UDcQN1A3YDbwN2A3IDcwNyA3cDdANzA3cDdQN0A3cDdgN1A3cDcgN2A3cDeAN5A3oDeQN4A3sDeAN6A3wDeAN8A30DeAN9A3sDeQN7A34DegN5A38DfAN6A4ADfQN8A4EDewN9A4IDeQN+A38DegN/A4ADfAOAA4EDfQOBA4IDewOCA34DfwN+A4MDgAN/A4MDgQOAA4MDggOBA4MDfgOCA4MDhAOFA4YDhQOEA4cDhAOGA4gDhAOIA4kDhAOJA4cDhQOHA4oDhgOFA4sDiAOGA4wDiQOIA40DhwOJA44DhQOKA4sDhgOLA4wDiAOMA40DiQONA44DhwOOA4oDiwOKA48DjAOLA48DjQOMA48DjgONA48DigOOA48DkAORA5IDkQOQA5MDkAOSA5QDkAOUA5UDkAOVA5MDkQOTA5YDkgORA5cDlAOSA5gDlQOUA5kDkwOVA5oDkQOWA5cDkgOXA5gDlAOYA5kDlQOZA5oDkwOaA5YDlwOWA5sDmAOXA5sDmQOYA5sDmgOZA5sDlgOaA5sD"},{c:"#5cc24a",p:"lgDnDWQAMwKMDpAB/v+sDjcCOQMlEE4C4wO7D2QAef5bDmQA6v9ADlL+WAJDDh3/oQTGEbQBi/8VEJsDkwHLD3ADlgDGERAECP3/D2QA8P3AD1ECFP3GEYgBnP8yEGP98v3CD3n+Rf7GETT9PQMiEHf+hgHmD4L96QLGETH90gLGEXgDSP7GEZADxfzGESf/lgDGEW38VATGES3/vAGiE+0DfQP+E4ACMQHyFEECyf2BE20Cmv++E2wDBP/qFIgB8/1nE3r+kf2kE2QAAf/wFD7/ygG5E6/8h//kEyP9MwH7FIH+BgR+E2QAKwO/E4T+rwIrFWQAlgBqFWQAfgR5Bwb/PwZpCEwA0QNgCBoBgQcOCjYBGgivCQb/IQIYCAb/vgP/B7n8dAb/B5r9CQnqC4AAWwMUCoQCnAWvCXUCfgTqCxgDqQD/CQb/jQGqCSkBwwDqCzwAZgMlCqj7nwG4CfD8CQLqC6T7VQcpCvb8hgXZCdj79QbqC6H7/QbqC3UCAwLqC3ACVQDqC6z9fgTqC5v6qAjqC6z9wAXyDeQCmQdJDkgBKAVmDxIBbgHODT8BYgMiDnECuAJ2D1AAigG+DeD8FwEEDgb/2QI1D9T9zAUGDgT7VgM6Dnf7JQVTDwX9Jwi/DQb/QQcGDgX92Qa5Dwb/fgTgDwb/",n:"AIIPNJcx75ZEVMFHaroBvpQH65u2O5jVePgp4sRsIb1m/vt/jcsEq75EhwYn48iSrMC5tvyZWMi3IMGWT/OdRPFrtwBohwrc/O2Ddv/SGTZwVUc+B3E5oj073EVkym4jokDIlkb/xmzgKD2Y00ehEXLMbzzyW0THPHD6+X8BA4ION5gv75dGVL5Eabn9uZcE6Z20QJvVef4n38luH71n/Pp/i88DqMNEiAUo38qSqsO5tPuaWMq1JcSWUPSeQ/drtf9mhgXc/e+CdQHOHDhvVUc9CnE5nzY920Nly28fpUHElkb/y27dKz+a1EqjDnLKbj7yWkTFPm/49n76",i:"AAABAAIAAwABAAQAAAACAAUAAAAFAAYAAAAGAAcAAwAEAAgACQAKAAsADAANAA4ADwAQABEAEgATABQAAwAIABUACQALABYADAAOABcADwARABgAEgAUABkAGgAbABwAHQAeAB8AIAAhACIAIwAkACUAJgAnACgAKAAlACkAKAAnACUAJwAjACUAJQAiACkAJQAkACIAJAAgACIAIgAfACkAIgAhAB8AIQAdAB8AHwAcACkAHwAeABwAHgAaABwAHAAoACkAHAAbACgAGwAmACgAGQAnACYAGQAUACcAFAAjACcAGAAkACMAGAARACQAEQAgACQAFwAhACAAFwAOACEADgAdACEAFgAeAB0AFgALAB4ACwAaAB4AFQAbABoAFQAIABsACAAmABsAFAAYACMAFAATABgAEwAPABgAEQAXACAAEQAQABcAEAAMABcADgAWAB0ADgANABYADQAJABYACwAVABoACwAKABUACgADABUACAAZACYACAAEABkABAASABkABwATABIABwAGABMABgAPABMABgAQAA8ABgAFABAABQAMABAABQANAAwABQACAA0AAgAJAA0ABAAHABIABAABAAcAAQAAAAcAAgAKAAkAAgABAAoAAQADAAoAKgArACwALQArAC4AKgAsAC8AKgAvADAAKgAwADEALQAuADIAMwA0ADUANgA3ADgAOQA6ADsAPAA9AD4ALQAyAD8AMwA1AEAANgA4AEEAOQA7AEIAPAA+AEMARABFAEYARwBIAEkASgBLAEwATQBOAE8AUABRAFIAUgBPAFMAUgBRAE8AUQBNAE8ATwBMAFMATwBOAEwATgBKAEwATABJAFMATABLAEkASwBHAEkASQBGAFMASQBIAEYASABEAEYARgBSAFMARgBFAFIARQBQAFIAQwBRAFAAQwA+AFEAPgBNAFEAQgBOAE0AQgA7AE4AOwBKAE4AQQBLAEoAQQA4AEsAOABHAEsAQABIAEcAQAA1AEgANQBEAEgAPwBFAEQAPwAyAEUAMgBQAEUAPgBCAE0APgA9AEIAPQA5AEIAOwBBAEoAOwA6AEEAOgA2AEEAOABAAEcAOAA3AEAANwAzAEAANQA/AEQANQA0AD8ANAAtAD8AMgBDAFAAMgAuAEMALgA8AEMAMQA9ADwAMQAwAD0AMAA5AD0AMAA6ADkAMAAvADoALwA2ADoALwA3ADYALwAsADcALAAzADcALgAxADwALgArADEAKwAqADEALAA0ADMALAArADQAKwAtADQA"},{c:"#44a038",p:"gvtYBywBMf0nCGUC4fo6CBwDUf7KCTYD8/5mCSwBSPnrBywByvrEB/f+Xv3OB9L/0P+GC5ICavrACYsEkfxoCW0EgvuGCwcFzfesCSwBuvhmCTED4/eGC1kCefrYCfv9w/htCS3/IvmGC+j9P/7VCS7/fvyPCSX+7f2GC9j93P2GC2kEJPmGC28EiveGC+L/gvuGCwD9fP+GC+H/tvx4Dd8Ehv7UDV0DI/zRDhsDl/hUDUsDdvqeDWUE2fnXDmACuPhADSX/UPh/DSwB5fnBDgAAxPyPDU79aPq5Dcn9I/zSDjz/Df9MDSwBMP6SDTr/uv0dDywBgvtMDywB",n:"AYIQNpgw7pdFVL9Gabn/u5YG6Zy1P5rVePso38dtIb1n/ft/jMwDqsFEiAYo4MqSqsK5tfyaWMi3IsOWT/OdQ/RrtgBnhwjb++6CdgDQGjdvVUg+CHI4oDo820Rly28ho0DGlkb/yW3fKD6Z00miD3PLbj3yWkXHPHD5+H//",i:"AAABAAIAAwABAAQAAAACAAUAAAAFAAYAAAAGAAcAAwAEAAgACQAKAAsADAANAA4ADwAQABEAEgATABQAAwAIABUACQALABYADAAOABcADwARABgAEgAUABkAGgAbABwAHQAeAB8AIAAhACIAIwAkACUAJgAnACgAKAAlACkAKAAnACUAJwAjACUAJQAiACkAJQAkACIAJAAgACIAIgAfACkAIgAhAB8AIQAdAB8AHwAcACkAHwAeABwAHgAaABwAHAAoACkAHAAbACgAGwAmACgAGQAnACYAGQAUACcAFAAjACcAGAAkACMAGAARACQAEQAgACQAFwAhACAAFwAOACEADgAdACEAFgAeAB0AFgALAB4ACwAaAB4AFQAbABoAFQAIABsACAAmABsAFAAYACMAFAATABgAEwAPABgAEQAXACAAEQAQABcAEAAMABcADgAWAB0ADgANABYADQAJABYACwAVABoACwAKABUACgADABUACAAZACYACAAEABkABAASABkABwATABIABwAGABMABgAPABMABgAQAA8ABgAFABAABQAMABAABQANAAwABQACAA0AAgAJAA0ABAAHABIABAABAAcAAQAAAAcAAgAKAAkAAgABAAoAAQADAAoA"},{c:"#4fae3f",p:"AADMBwAAiQLLCNgBAv+tCA0DUQQzCyMDNwWlCgAAzvyzCAAACP/LCAT9kQK8CCP+kwXeDdABbf5SC9gEkAG+Cs4EAADeDREGvvo9CwAA4/u5Cv0CEvreDe0BWf4yC+r62PuxCvv8r/zeDXD7LQRJC/f8aAEOC6z7OAPeDZL7ZgPeDa4EPfzeDS0FOvreDSD+AADeDf35UAXeDUb+sgGcEDYFSgQlER4D6wCtEtQCd/urEEsDc/74EMUEYP0eE+gBdPutELP83PoMEQAAYf0bExn+xgG8EIz6Ov5rEYr6+QD1EgL9iAWiEAAAzQPGED399gKpEgAAAADwEwAA",n:"AYH/NpUp65dEW8tGb8L9u5X/8Ze6NpfQef0m4cNrIb9oBPx/kMUAq7o/hvwi48iSqMC+tfeaV9CxJ8KYUfieTPxmuvtqifzVBu6CdQLPITtrVUY/Fm09pj1C5khl0G0rnjHAlEP/y2/fNzKZ3D+YIm7LcTj0XD7CQW38C34E",i:"AAABAAIAAwABAAQAAAACAAUAAAAFAAYAAAAGAAcAAwAEAAgACQAKAAsADAANAA4ADwAQABEAEgATABQAAwAIABUACQALABYADAAOABcADwARABgAEgAUABkAGgAbABwAHQAeAB8AIAAhACIAIwAkACUAJgAnACgAKAAlACkAKAAnACUAJwAjACUAJQAiACkAJQAkACIAJAAgACIAIgAfACkAIgAhAB8AIQAdAB8AHwAcACkAHwAeABwAHgAaABwAHAAoACkAHAAbACgAGwAmACgAGQAnACYAGQAUACcAFAAjACcAGAAkACMAGAARACQAEQAgACQAFwAhACAAFwAOACEADgAdACEAFgAeAB0AFgALAB4ACwAaAB4AFQAbABoAFQAIABsACAAmABsAFAAYACMAFAATABgAEwAPABgAEQAXACAAEQAQABcAEAAMABcADgAWAB0ADgANABYADQAJABYACwAVABoACwAKABUACgADABUACAAZACYACAAEABkABAASABkABwATABIABwAGABMABgAPABMABgAQAA8ABgAFABAABQAMABAABQANAAwABQACAA0AAgAJAA0ABAAHABIABAABAAcAAQAAAAcAAgAKAAkAAgABAAoAAQADAAoA"},{c:"#8a5a2b",p:"hvvgC6f/oPv3C2r/hvvgCy3/UPuzCy3/NfudC2r/UPuzC6f/0/6ICGr/ov5eCPn+Pv4KCPn+Df7gB2r/Pv4KCNv/ov5eCNv/hATHDD0AoQSzDAAAhATHDMP/SwTuDMP/LgQCDQAASwTuDD0ALQKzCAAA+AHXCI//jAEhCY//VwFFCQAAjAEhCXEA+AHXCHEAjQA8D40AyAA8DwAAjQA8D3P/AAA8Dzj/c/88D3P/OP88DwAAc/88D40AAAA8D8gAaAEUBQAA/wAUBQH/AAAUBZj+Af8UBQH/mP4UBQAAAf8UBf8AAAAUBWgB/wAUBf8A",n:"8l1WGH0A8l2qpx2qgf0Apx1WfwkAWOinCaan4oUACaZZWOhZViZWfwoAViaqBF6q3HoABF5WKogAAKWnq9+ngfwAq99ZAKVZRFNEYFMARFO8AFOgvFO8oFMAvFNEAFNgZbMAR7O5ALObubO5m7MAubNHALNlR7NH",i:"AAABAAIAAgADAAQABAAFAAAAAgAEAAAAAQAGAAcAAQAHAAIAAgAHAAgAAgAIAAMAAwAIAAkAAwAJAAQABAAJAAoABAAKAAUABQAKAAsABQALAAAAAAALAAYAAAAGAAEABgALAAoACgAJAAgACAAHAAYACgAIAAYADAANAA4ADgAPABAAEAARAAwADgAQAAwADQASABMADQATAA4ADgATABQADgAUAA8ADwAUABUADwAVABAAEAAVABYAEAAWABEAEQAWABcAEQAXAAwADAAXABIADAASAA0AEgAXABYAFgAVABQAFAATABIAFgAUABIAGAAZABoAGgAbABwAHAAdAB4AHgAfABgAGAAaABwAHAAeABgAGQAgACEAGQAhABoAGgAhACIAGgAiABsAGwAiACMAGwAjABwAHAAjACQAHAAkAB0AHQAkACUAHQAlAB4AHgAlACYAHgAmAB8AHwAmACcAHwAnABgAGAAnACAAGAAgABkAIAAnACYAJgAlACQAJAAjACIAIgAhACAAIAAmACQAJAAiACAA"}],pino:[{c:"#3aa556",p:"Y/9wGHP/SADsFxn/zv8GF+EA4ABwGNn//P/0GDQACP+mFff+r/8WFSP+NQAYFBgAqQCmFYf+AgA3Flr/0wGTFJQAtwEqFFcBqwBwE0sA9ACTFHMBEAH9FLAASv97FhwBc/7nFXEAcQDlFOn/2P57FnL/sP8OFxwANP+LFE4B9v8qFPYB9v8pFj4CtwCLFE4B9v/sFKcAugDOFBv/ZQF5FJL/GQCCE+v/DQHOFE4AYQAjFdf/8ACAEUL99AEWEVj9wwDgD4j+CgKAEVv+BgHqEUb+1v9EEyb+kgDvEs39OQD5ERj/CAFEE3j+TQCYE9D+Wv6REcr98f4kEfD8Y//pD5j+4f+REWH9Sv/9ETv+1f5GFGf/5f78E7D+uv8jE4b/m/9GFKH+jP+RFFf/MgFbEYX//QH1EDUA/QEOE4AAyAJbEYX//QHBEdX+d/3nEVYA//x1EVj/v/4oEND/5v3nEbj+Xf5aErb/7/5NEQgBmf/4EJsBmf+6EtoBRABNEQgBmf+jEXQAPP5QESkD7f74EMMD7f7MEgUEn/9QESkD7f6pEY8CB/9GE4MBQ/72EnMBKf8MEowAM/5GE64A9/6XE78AWgCdFCABhf89FIUB6f8lEwwA/v6dFMMA0//9FF8AewBrElQClP8DEsECAQDTECkBAv9rEu8B6v/TEoIB7gHtEf0BagGPEboCBwF9EEoBmQDtEVgCHQFLEpsBdvxREScBKf33EMEBKf3PEgMC3P1REScBKf2qEYwAhAGCE6oAbgEXE7EBOgDeEX0AaACCE8YBfgDuE8AANAL3D97+CAOsD2X/sAFVDsH/lAL3D0QAwQFDEL3/1gH6Dkv9nwK9DlT91QGqDR7+qAL6Dh3+3wE3DxT+DwInDiH/2wLBDdL/2wLcDx0AqAMnDiH/2wKNDnD+zf8fD9z8zADIDlf8YwBADeH9ZwEfD0n9aAB1D879Pf2GDXj83f0tDX37Sf6YCxT95P6GDQb8RP7gDQD93/6dEFb+ev9GEGT94/++Du3+eQCdEOj93v/zENr++gIuDjIC1gPADfEC1gMFEEIDsgQuDjIC1gOcDnQB7fuxDXP/e/toDZn+zPwYDPP+SvyxDRT+vPz7De7+bf6WEIoBe/1AEO8ABP+4DoYA//2WEPH/8f7sEIsAPf0aD8oBl/zeDmABpf3RDRgB8vwaD7EAmP1VDxsBUv4TDpgA7P7GDR4B7P5cD1YBhv8TDpgA7P5gDhMApP4dDnUCV//DDRADV/+dD1IDCgAdDnUCV/93DtkBfwBcDtMDk/8MDk4E9P+gDOECA/9cDm0D8P+sDvICcgBtEs8Apf8oEjkB+v/tEP7/Kf9tEncA9v+yEg0A1wFPELUBPQH5D6YC1AByDh4BPwBPECIC2QClEDEBsAEcDiQBYQLEDb0BYQKWD/8BEgMcDiQBYQJ0DosAowJXDoICmQISDmYDtQHbDIICtQFXDnADvwGbDo0CfPwNDkMACf3HDb0ACf07D/EAlv0NDkMACf1UDsn/KwFnDpP+LQInDjD/ygBkDI//nAFnDjkAmgCoDpz/iQTeCub9OAWyClD+RwSACZH+1gTeCgT/JwQKC5n+QAOTCgAEOwNdCvoEYwLoCCIEQAKTCv8ERgLICgUEbwK0DaQAaAJ3DcIBcgHMC8sASwG0DcgBUQHxDasAnAIKDF/9vwPMC2b9xAIaCmH+xgMKDIn+owJJDIL+IwO0CiX8RgR1Ciz8SwPDCCf9TQS0Ck/9KgPyCkj9Tv8mDQH9OADtDIH85P9fC7v9wwAmDWX92f9fDeX9av9/Cm36MgBOCv/56v/6CAz7qAB/CsL64P+vCi/7D/v5Cnb/6vuMCjQA6vvNDIQAxfz5Cnb/6vtnC7n+TAPMDGP/0AOSDFUAjAL2Cv7/5QLMDOQAYQIHDfL/Nv6MCwX8nf5iC1372/49CkT8Sf+MC7v74/62C2P8qfxMDEr+rvwcDGr9b/3OCiv+jv1MDGX9if18DEX+xPvJCjv9yfuXClD8lPw4CRr9tPzJCkv8r/z7CjX93P3vDe3/ef3DDTn/a/6QDHr/Kf7vDc/+i/4aDoP/xP73Cg0Bmv+MCsYBmv+/DBQCbwD3Cg0Bmv9iC1QAb/3qDAYCsfy7DJIBuP1tC0sBHP3qDM4A2/0aDUIBXvtmCvMCbfoqCmECufuGCAgC9PpmCmoB5fuiCvwBYwLgCuUBAQORCm4CAQMyDKgCnwPgCuUBAQMvC1wBgv7oCo39M/+QCif+M/9jDGj+5P/oCo39M/9BC/T8hQTkCukAKwWRCnkBKwVGDLYB0QXkCukAKwU2C1oAlwDHDFkDuf+RDNMDCQAXC6gCNv/HDPoCFAD9DIECUPzoCvcCAv2QCpEDAv1jDNIDs/3oCvcCAv1BC14CQwFAC18E0QARCxoFjADKCRgEEQBAC7EEgwBvC/YDUQKiDKoCwAFmDJkDaAHFClACywCiDBMDXAHeDCQCnwM8CZP9ewQXCRX+dwOCB1v+/gM8CfT+IgNgCXL+OwVyBx78QAZGB7j8CwVlBQv9rAVyB8D9pgSdByb9TAGAC/f+QwJXC4n/HgGQCdf/tgGAC4MAvwCpC/H/dAGOCTD8igJmCTP8uwGtBwP9jQKOCUn9dwG2CUb9DAK2B+P9wgJbB4H+wgI8CcT+eAO2B+P9wgIRCEX9DwZyB8oApAZGB9MBbgVkBYABngVyB24CCQWeB2QBTQC1B+f9/wBcB4L+/wAyCcP+sQG1B+f9/wAOCE39h/mvByICK/pdB7ACK/oPCe0Cz/qvByICK/oBCJMBkf+MCej7TQBtCX77EgAWCFv8vACMCTn8//+rCaP8kgCqBw/6dAGFB5D5LQHqBZj6+AGqB2/6FgHPB+76bf1/CJL78/1ZCK/6O/63Brz72f5/CDH7U/6kCBT83/10BzX6XP5RB2L5n/7MBVz6Mv90B9r5tf6YB676YPy6B3v/IP1aByIAIP1WCWkA4f26B3v/IP0bCNT+3vwDCn7+4fziCZL9kf1sCEL+zP0DCo/9yv0lCnv+hwOnB1n7GARfB9f7GATeCAz8qgSnB1n7GATwB9v6Z/vPB4n8avunB3f7N/z0BUT8fPzPB3T7evz2B4b8vP4SDOP/vv7wC/z+av+CCqn/pf8SDPr+ov8zDOH/I/r7B1wAr/nZB4//n/plBs//efr7Bxj/7fodCOT/IPqIB+7+iflcB+P9wvp2BTf+kfqIB0f9KPu0B1L+LgWrB83/yQVeB1MAyQX2CIwAZAarB83/yQX4B0f/7gDAB8EDvAFZB3MEvAF5Cb8EigLAB8EDvAEnCA4DbvyDCSABbvtYCYgAnfyABzcAAPyDCYT/AP2uCRwAVv62ByH9C/9bB739C/84CQD+v/+2ByH9C/8QCIX8u/xQB5kFsPsqB5YFd/yDBc8ErftQB4sEuPx3B44EAf3YCI0DJ/y5CIsDyvxfB+gCJfzYCLEC//z3CLMC7gCuB+8AkAFdB3sBkAEJCbcBMgKuB+8AkAH/B2IAvf9TCt4Cv/4pCm0DD/9bCEQCK/5TCnICKf99CuMBVACSCDAFj/9xCJ4Fzf8LB7gEHP+SCNwE4f+yCG0ExPuoB9j9V/xeB1f+V/zhCI3+6vyoB9j9V/zxB1r9EQHpC8wAewC+C8oBKgDqCZ0Aev/pCzkBEAATDDsAPALuCcYCoAHCCc0DTQHfB5YClwDuCTcDMgEaCjECEAKFB6IFdgFaB6YGIwF6BXIFbgCFBxIGCAGxBw0F6AIECc4DdgLjCI8EOQKCB6sDtAEECSEEJQIkCWEDNQQeCHgDMgT9B10EiAOTBrIDTgMeCF8EUAM/CHsDXPzCBzj7Lv1ZB+77Lv2ECTz8Af7CBzj7Lv0rCIL6vQOlB04BSARfB8YBSATOCPkB0wSlB04BSATqB9UA5AOyCV3/ZQSNCUEAWgPtB/r/gwOyCccAAgPYCeL/",n:"mym/IN2K6qJSeCn69HUviCn64N2KFqJSZSm/DHUvaynJVt1WxKLEySlr3nXe+il4it0gUqLqvymbL3X0jtDkAJdHAG4/ctDkAAmB/y+KevLfv5USOi9nv2wRxC+aWfKn0JUwZi880GwwmS/GIfKG7pVBdi8B72xBii8B3/KGEpVBZy/GEWxBmi88p/KnMJUwPC+aMGwwjtDkAJdHAG4/ctDkAAmBxi9nhvLfQZUSAS+KQWwRjtDkAJdHAG5ActDkAAmBjtDkAJdHAG5ActDkAAmBPC9mp/JZMJXQmi/EMGzQZy863/J6EpW/ii//EWy/Zy863/J6EpW/ii//EWy/di//IfJ67pW/mS8672y/jtDkAJdHAG5ActDkAAmBZi/EWfJZ0JXQxC9m0GzQ+DKMewTfzowNMzJpsWEVvzKfWgSm24wlYTJBxmE6jtDkAJdHAG4/ctDkAAmBlzLNIQSF84wydDII62FPjDII3wSFDYwyaTLNFWFPjDII3wSFDYwyaTLNFWFPjtDkAJdHAG5ActDkAAmBzTJphQTfMowNCDKMT2EVCDJ0hQQhMozzzTKXT2HrCDJ0hQQhMozzzTKXT2HrjtDkAJdHAG5ActDkAAmBjtDkAJdHAG5ActDkAAmBaTIz3wR7DYzOjDL4FWGxaTIz3wR7DYzOjDL4FWGxdDL4IQR784zOlzIz62GxjtDkAJdHAG4/ctDkAAmBYTK/WgRa24zbvzJhxmHGjtDkAJdHAG4/ctDkAAmB8jWNeRPf3IcKLTVqplcY8jWNeRPf3IcKLTVqplcYXDW7WRNZ5YfluzVcvle+XDW7WRNZ5YfluzVcvle+uzWkWROn5YcbXDVFvldCuzWkWROn5YcbXDVFvldCljXTIROH9ockczUO6FdaljXTIROH9ockczUO6FdajtDkAJdHAG4/ctDkAAmBLTWWeRMh3If28jVzplfojTUO3xOHCockajXTGFdapDVFpxOnG4cbRTWkQldCpDVFpxOnG4cbRTWkQldC0zVqhxPfJIcKDjWNWlcYjtDkAJdHAG4/ctDkAAmBDjVzhxMhJIf20zWWWlfoDjVzhxMhJIf20zWWWlfojtDkAJdHAG5ActDkAAmBjtDkAJdHAG4/ctDkAAmBjtDkAJdHAG4/ctDkAAmBajUt3xN5CofcjTXyGFemjtDkAJdHAG4/ctDkAAmBczXyIRN59ofcljUt6FemczXyIRN59ofcljUt6Fem7TaPdx/g54QHKDZsn00a7TaPdx/g54QHKDZsn00a7TaPdx/g54QHKDZsn00atzanVx+p7oQSWTZJuU1HjtDkAJdHAG5ActDkAAmBKDaUdx8g54T57TZxn03mjtDkAJdHAG4/ctDkAAmBjtDkAJdHAG5ActDkAAmBlDbYIB+J+YQZcTYT5k1hlDbYIB+J+YQZcTYT5k1hjzYT4B+JB4QZbDbYGk1hjzYT4B+JB4QZbDbYGk1hjtDkAJdHAG4/ctDkAAmBpzZJqR+pEoQSSTanR01HjtDkAJdHAG5ActDkAAmBpzZJqR+pEoQSSTanR01HpzZJqR+pEoQSSTanR01H2DZsiR/gGYQHEzaPYU0a2DZsiR/gGYQHEzaPYU0ajtDkAJdHAG5ActDkAAmBjtDkAJdHAG5ActDkAAmBEzZxiR8gGYT52DaUYU3mjtDkAJdHAG4/ctDkAAmBSTZZqR9XEoTupza3R025STZZqR9XEoTupza3R025jtDkAJdHAG4/ctDkAAmBbDYo4B93B4TnjzbtGk2fbDYo4B93B4TnjzbtGk2fjtDkAJdHAG4/ctDkAAmBcTbtIB93+YTnlDYo5k2fcTbtIB93+YTnlDYo5k2fcTbtIB93+YTnlDYo5k2fcTbtIB93+YTnlDYo5k2fWTa3Vx9X7oTutzZZuU25jtDkAJdHAG5ActDkAAmBjtDkAJdHAG4/ctDkAAmBKDaUdx8g54T57TZxn03m",i:"AAABAAIAAQADAAIAAwAEAAIABAAAAAIABAADAAEABAABAAAABQAGAAcABgAIAAcACAAJAAcACQAFAAcACQAIAAYACQAGAAUACgALAAwACwANAAwADQAOAAwADgAKAAwADgANAAsADgALAAoADwAQABEAEAASABEAEgATABEAEwAPABEAEwASABAAEwAQAA8AFAAVABYAFQAXABYAFwAYABYAGAAUABYAGAAXABUAGAAVABQAGQAaABsAGgAcABsAHAAdABsAHQAZABsAHQAcABoAHQAaABkAHgAfACAAHwAhACAAIQAiACAAIgAeACAAIgAhAB8AIgAfAB4AIwAkACUAJAAmACUAJgAnACUAJwAjACUAJwAmACQAJwAkACMAKAApACoAKQArACoAKwAsACoALAAoACoALAArACkALAApACgALQAuAC8ALgAwAC8AMAAxAC8AMQAtAC8AMQAwAC4AMQAuAC0AMgAzADQAMwA1ADQANQA2ADQANgAyADQANgA1ADMANgAzADIANwA4ADkAOAA6ADkAOgA7ADkAOwA3ADkAOwA6ADgAOwA4ADcAPAA9AD4APQA/AD4APwBAAD4AQAA8AD4AQAA/AD0AQAA9ADwAQQBCAEMAQgBEAEMARABFAEMARQBBAEMARQBEAEIARQBCAEEARgBHAEgARwBJAEgASQBKAEgASgBGAEgASgBJAEcASgBHAEYASwBMAE0ATABOAE0ATgBPAE0ATwBLAE0ATwBOAEwATwBMAEsAUABRAFIAUQBTAFIAUwBUAFIAVABQAFIAVABTAFEAVABRAFAAVQBWAFcAVgBYAFcAWABZAFcAWQBVAFcAWQBYAFYAWQBWAFUAWgBbAFwAWwBdAFwAXQBeAFwAXgBaAFwAXgBdAFsAXgBbAFoAXwBgAGEAYABiAGEAYgBjAGEAYwBfAGEAYwBiAGAAYwBgAF8AZABlAGYAZQBnAGYAZwBoAGYAaABkAGYAaABnAGUAaABlAGQAaQBqAGsAagBsAGsAbABtAGsAbQBpAGsAbQBsAGoAbQBqAGkAbgBvAHAAbwBxAHAAcQByAHAAcgBuAHAAcgBxAG8AcgBvAG4AcwB0AHUAdAB2AHUAdgB3AHUAdwBzAHUAdwB2AHQAdwB0AHMAeAB5AHoAeQB7AHoAewB8AHoAfAB4AHoAfAB7AHkAfAB5AHgAfQB+AH8AfgCAAH8AgACBAH8AgQB9AH8AgQCAAH4AgQB+AH0AggCDAIQAgwCFAIQAhQCGAIQAhgCCAIQAhgCFAIMAhgCDAIIAhwCIAIkAiACKAIkAigCLAIkAiwCHAIkAiwCKAIgAiwCIAIcAjACNAI4AjQCPAI4AjwCQAI4AkACMAI4AkACPAI0AkACNAIwAkQCSAJMAkgCUAJMAlACVAJMAlQCRAJMAlQCUAJIAlQCSAJEAlgCXAJgAlwCZAJgAmQCaAJgAmgCWAJgAmgCZAJcAmgCXAJYAmwCcAJ0AnACeAJ0AngCfAJ0AnwCbAJ0AnwCeAJwAnwCcAJsAoAChAKIAoQCjAKIAowCkAKIApACgAKIApACjAKEApAChAKAApQCmAKcApgCoAKcAqACpAKcAqQClAKcAqQCoAKYAqQCmAKUAqgCrAKwAqwCtAKwArQCuAKwArgCqAKwArgCtAKsArgCrAKoArwCwALEAsACyALEAsgCzALEAswCvALEAswCyALAAswCwAK8AtAC1ALYAtQC3ALYAtwC4ALYAuAC0ALYAuAC3ALUAuAC1ALQAuQC6ALsAugC8ALsAvAC9ALsAvQC5ALsAvQC8ALoAvQC6ALkAvgC/AMAAvwDBAMAAwQDCAMAAwgC+AMAAwgDBAL8AwgC/AL4AwwDEAMUAxADGAMUAxgDHAMUAxwDDAMUAxwDGAMQAxwDEAMMAyADJAMoAyQDLAMoAywDMAMoAzADIAMoAzADLAMkAzADJAMgAzQDOAM8AzgDQAM8A0ADRAM8A0QDNAM8A0QDQAM4A0QDOAM0A0gDTANQA0wDVANQA1QDWANQA1gDSANQA1gDVANMA1gDTANIA1wDYANkA2ADaANkA2gDbANkA2wDXANkA2wDaANgA2wDYANcA3ADdAN4A3QDfAN4A3wDgAN4A4ADcAN4A4ADfAN0A4ADdANwA4QDiAOMA4gDkAOMA5ADlAOMA5QDhAOMA5QDkAOIA5QDiAOEA5gDnAOgA5wDpAOgA6QDqAOgA6gDmAOgA6gDpAOcA6gDnAOYA6wDsAO0A7ADuAO0A7gDvAO0A7wDrAO0A7wDuAOwA7wDsAOsA8ADxAPIA8QDzAPIA8wD0APIA9ADwAPIA9ADzAPEA9ADxAPAA9QD2APcA9gD4APcA+AD5APcA+QD1APcA+QD4APYA+QD2APUA+gD7APwA+wD9APwA/QD+APwA/gD6APwA/gD9APsA/gD7APoA/wAAAQEBAAECAQEBAgEDAQEBAwH/AAEBAwECAQABAwEAAf8ABAEFAQYBBQEHAQYBBwEIAQYBCAEEAQYBCAEHAQUBCAEFAQQBCQEKAQsBCgEMAQsBDAENAQsBDQEJAQsBDQEMAQoBDQEKAQkBDgEPARABDwERARABEQESARABEgEOARABEgERAQ8BEgEPAQ4BEwEUARUBFAEWARUBFgEXARUBFwETARUBFwEWARQBFwEUARMBGAEZARoBGQEbARoBGwEcARoBHAEYARoBHAEbARkBHAEZARgBHQEeAR8BHgEgAR8BIAEhAR8BIQEdAR8BIQEgAR4BIQEeAR0BIgEjASQBIwElASQBJQEmASQBJgEiASQBJgElASMBJgEjASIBJwEoASkBKAEqASkBKgErASkBKwEnASkBKwEqASgBKwEoAScBLAEtAS4BLQEvAS4BLwEwAS4BMAEsAS4BMAEvAS0BMAEtASwBMQEyATMBMgE0ATMBNAE1ATMBNQExATMBNQE0ATIBNQEyATEBNgE3ATgBNwE5ATgBOQE6ATgBOgE2ATgBOgE5ATcBOgE3ATYBOwE8AT0BPAE+AT0BPgE/AT0BPwE7AT0BPwE+ATwBPwE8ATsBQAFBAUIBQQFDAUIBQwFEAUIBRAFAAUIBRAFDAUEBRAFBAUABRQFGAUcBRgFIAUcBSAFJAUcBSQFFAUcBSQFIAUYBSQFGAUUBSgFLAUwBSwFNAUwBTQFOAUwBTgFKAUwBTgFNAUsBTgFLAUoBTwFQAVEBUAFSAVEBUgFTAVEBUwFPAVEBUwFSAVABUwFQAU8BVAFVAVYBVQFXAVYBVwFYAVYBWAFUAVYBWAFXAVUBWAFVAVQBWQFaAVsBWgFcAVsBXAFdAVsBXQFZAVsBXQFcAVoBXQFaAVkBXgFfAWABXwFhAWABYQFiAWABYgFeAWABYgFhAV8BYgFfAV4BYwFkAWUBZAFmAWUBZgFnAWUBZwFjAWUBZwFmAWQBZwFkAWMBaAFpAWoBaQFrAWoBawFsAWoBbAFoAWoBbAFrAWkBbAFpAWgBbQFuAW8BbgFwAW8BcAFxAW8BcQFtAW8BcQFwAW4BcQFuAW0BcgFzAXQBcwF1AXQBdQF2AXQBdgFyAXQBdgF1AXMBdgFzAXIBdwF4AXkBeAF6AXkBegF7AXkBewF3AXkBewF6AXgBewF4AXcBfAF9AX4BfQF/AX4BfwGAAX4BgAF8AX4BgAF/AX0BgAF9AXwBgQGCAYMBggGEAYMBhAGFAYMBhQGBAYMBhQGEAYIBhQGCAYEBhgGHAYgBhwGJAYgBiQGKAYgBigGGAYgBigGJAYcBigGHAYYBiwGMAY0BjAGOAY0BjgGPAY0BjwGLAY0BjwGOAYwBjwGMAYsBkAGRAZIBkQGTAZIBkwGUAZIBlAGQAZIBlAGTAZEBlAGRAZABlQGWAZcBlgGYAZcBmAGZAZcBmQGVAZcBmQGYAZYBmQGWAZUBmgGbAZwBmwGdAZwBnQGeAZwBngGaAZwBngGdAZsBngGbAZoBnwGgAaEBoAGiAaEBogGjAaEBowGfAaEBowGiAaABowGgAZ8BpAGlAaYBpQGnAaYBpwGoAaYBqAGkAaYBqAGnAaUBqAGlAaQBqQGqAasBqgGsAasBrAGtAasBrQGpAasBrQGsAaoBrQGqAakBrgGvAbABrwGxAbABsQGyAbABsgGuAbABsgGxAa8BsgGvAa4BswG0AbUBtAG2AbUBtgG3AbUBtwGzAbUBtwG2AbQBtwG0AbMBuAG5AboBuQG7AboBuwG8AboBvAG4AboBvAG7AbkBvAG5AbgBvQG+Ab8BvgHAAb8BwAHBAb8BwQG9Ab8BwQHAAb4BwQG+Ab0BwgHDAcQBwwHFAcQBxQHGAcQBxgHCAcQBxgHFAcMBxgHDAcIBxwHIAckByAHKAckBygHLAckBywHHAckBywHKAcgBywHIAccBzAHNAc4BzQHPAc4BzwHQAc4B0AHMAc4B0AHPAc0B0AHNAcwB0QHSAdMB0gHUAdMB1AHVAdMB1QHRAdMB1QHUAdIB1QHSAdEB1gHXAdgB1wHZAdgB2QHaAdgB2gHWAdgB2gHZAdcB2gHXAdYB2wHcAd0B3AHeAd0B3gHfAd0B3wHbAd0B3wHeAdwB3wHcAdsB4AHhAeIB4QHjAeIB4wHkAeIB5AHgAeIB5AHjAeEB5AHhAeAB5QHmAecB5gHoAecB6AHpAecB6QHlAecB6QHoAeYB6QHmAeUB6gHrAewB6wHtAewB7QHuAewB7gHqAewB7gHtAesB7gHrAeoB"},{c:"#2a8043",p:"NADmGR4APADmGQAANADmGeL/HgDmGcz/AADmGcT/4v/mGcz/zP/mGeL/xP/mGQAAzP/mGR4A4v/mGTQAAADmGTwAHgDmGTQAJgI8FAAA3AE8FO3+EwE8FCT+AAA8FNr97f48FCT+JP48FO3+2v08FAAAJP48FBMB7f48FNwBAAA8FCYCEwE8FNwB3AE8FBMBNAB+Ex4APAB+EwAANAB+E+L/HgB+E8z/AAB+E8T/4v9+E8z/zP9+E+L/xP9+EwAAzP9+Ex4A4v9+EzQAAAB+EzwAHgB+EzQAfgTUDQAA5APUDcH9PwLUDRz8AADUDYL7wf3UDRz8HPzUDcH9gvvUDQAAHPzUDT8Cwf3UDeQDAADUDX4EPwLUDeQD5APUDT8CNAAWDR4APAAWDQAANAAWDeL/HgAWDcz/AAAWDcT/4v8WDcz/zP8WDeL/xP8WDQAAzP8WDR4A4v8WDTQAAAAWDTwAHgAWDTQA1gZsBwAA7AVsB5X8awNsBxT6AABsByr5lfxsBxT6FPpsB5X8KvlsBwAAFPpsB2sDlfxsB+wFAABsB9YGawNsB+wF7AVsB2sD",n:"RmIpUWIARmLXKWK6AGKv12K6umLXr2IAumIp12JGAGJRKWJGbL0AXb3KNr2jAL2Uyr2jo73KlL0Ao702yr1dAL1sNr1dXb02N24gQG4AN27gIG7JAG7A4G7JyW7gwG4AyW4g4G43AG5AIG43dc4AZc7GOs6bAM6Lxs6bm87Gi84Am846xs5lAM51Os5lZc46LHUZMnUALHXnGXXUAHXO53XU1HXnznUA1HUZ53UsAHUyGXUsedkAadnEPNmXANmHxNmXl9nEh9kAl9k8xNlpANl5PNlpadk8",i:"AAABAAIAAgADAAQABAAFAAYABgAHAAgACAAJAAoACgALAAAAAAACAAQABAAGAAgACAAKAAAABAAIAAAAAQAMAA0AAQANAAIAAgANAA4AAgAOAAMAAwAOAA8AAwAPAAQABAAPABAABAAQAAUABQAQABEABQARAAYABgARABIABgASAAcABwASABMABwATAAgACAATABQACAAUAAkACQAUABUACQAVAAoACgAVABYACgAWAAsACwAWABcACwAXAAAAAAAXAAwAAAAMAAEADAAXABYAFgAVABQAFAATABIAEgARABAAEAAPAA4ADgANAAwADAAWABQAFAASABAAEAAOAAwAFAAQAAwAGAAZABoAGgAbABwAHAAdAB4AHgAfACAAIAAhACIAIgAjABgAGAAaABwAHAAeACAAIAAiABgAHAAgABgAGQAkACUAGQAlABoAGgAlACYAGgAmABsAGwAmACcAGwAnABwAHAAnACgAHAAoAB0AHQAoACkAHQApAB4AHgApACoAHgAqAB8AHwAqACsAHwArACAAIAArACwAIAAsACEAIQAsAC0AIQAtACIAIgAtAC4AIgAuACMAIwAuAC8AIwAvABgAGAAvACQAGAAkABkAJAAvAC4ALgAtACwALAArACoAKgApACgAKAAnACYAJgAlACQAJAAuACwALAAqACgAKAAmACQALAAoACQAMAAxADIAMgAzADQANAA1ADYANgA3ADgAOAA5ADoAOgA7ADAAMAAyADQANAA2ADgAOAA6ADAANAA4ADAAMQA8AD0AMQA9ADIAMgA9AD4AMgA+ADMAMwA+AD8AMwA/ADQANAA/AEAANABAADUANQBAAEEANQBBADYANgBBAEIANgBCADcANwBCAEMANwBDADgAOABDAEQAOABEADkAOQBEAEUAOQBFADoAOgBFAEYAOgBGADsAOwBGAEcAOwBHADAAMABHADwAMAA8ADEAPABHAEYARgBFAEQARABDAEIAQgBBAEAAQAA/AD4APgA9ADwAPABGAEQARABCAEAAQAA+ADwARABAADwA"},{c:"#2f8f4a",p:"NACyFh4APACyFgAANACyFuL/HgCyFsz/AACyFsT/4v+yFsz/zP+yFuL/xP+yFgAAzP+yFh4A4v+yFjQAAACyFjwAHgCyFjQAUgMIEQAA4AIIEVf+qQEIESD9AAAIEa78V/4IESD9IP0IEVf+rvwIEQAAIP0IEakBV/4IEeACAAAIEVIDqQEIEeAC4AIIEakBNABKEB4APABKEAAANABKEOL/HgBKEMz/AABKEMT/4v9KEMz/zP9KEOL/xP9KEAAAzP9KEB4A4v9KEDQAAABKEDwAHgBKEDQAqgWgCgAA6ASgCiv91QKgChj7AACgClb6K/2gChj7GPugCiv9VvqgCgAAGPugCtUCK/2gCugEAACgCqoF1QKgCugE6ASgCtUC",n:"PmkkSGkAPmncJGnCAGm43GnCwmncuGkAwmkk3Gk+AGlIJGk+ccYAYsbIOMaeAMaPyMaensbIj8YAnsY4yMZiAMZxOMZiYsY4MXIcOHIAMXLkHHLPAHLI5HLPz3LkyHIAz3Ic5HIxAHI4HHIxd9QAZ9TEPNSZANSJxNSZmdTEidQAmdQ8xNRnANR3PNRnZ9Q8",i:"AAABAAIAAgADAAQABAAFAAYABgAHAAgACAAJAAoACgALAAAAAAACAAQABAAGAAgACAAKAAAABAAIAAAAAQAMAA0AAQANAAIAAgANAA4AAgAOAAMAAwAOAA8AAwAPAAQABAAPABAABAAQAAUABQAQABEABQARAAYABgARABIABgASAAcABwASABMABwATAAgACAATABQACAAUAAkACQAUABUACQAVAAoACgAVABYACgAWAAsACwAWABcACwAXAAAAAAAXAAwAAAAMAAEADAAXABYAFgAVABQAFAATABIAEgARABAAEAAPAA4ADgANAAwADAAWABQAFAASABAAEAAOAAwAFAAQAAwAGAAZABoAGgAbABwAHAAdAB4AHgAfACAAIAAhACIAIgAjABgAGAAaABwAHAAeACAAIAAiABgAHAAgABgAGQAkACUAGQAlABoAGgAlACYAGgAmABsAGwAmACcAGwAnABwAHAAnACgAHAAoAB0AHQAoACkAHQApAB4AHgApACoAHgAqAB8AHwAqACsAHwArACAAIAArACwAIAAsACEAIQAsAC0AIQAtACIAIgAtAC4AIgAuACMAIwAuAC8AIwAvABgAGAAvACQAGAAkABkAJAAvAC4ALgAtACwALAArACoAKgApACgAKAAnACYAJgAlACQAJAAuACwALAAqACgAKAAmACQALAAoACQA"},{c:"#8a5a2b",p:"fwCMCn8AtACMCgAAfwCMCoH/AACMCkz/gf+MCoH/TP+MCgAAgf+MCn8AAACMCrQALAGEAwAA1ACEAyz/AACEA9T+LP+EAyz/1P6EAwAALP+EA9QAAACEAywB1ACEA9QA",n:"RFNEYFMARFO8AFOgvFO8oFMAvFNEAFNgZbMAR7O5ALObubO5m7MAubNHALNlR7NH",i:"AAABAAIAAgADAAQABAAFAAYABgAHAAAAAAACAAQABAAGAAAAAQAIAAkAAQAJAAIAAgAJAAoAAgAKAAMAAwAKAAsAAwALAAQABAALAAwABAAMAAUABQAMAA0ABQANAAYABgANAA4ABgAOAAcABwAOAA8ABwAPAAAAAAAPAAgAAAAIAAEACAAPAA4ADgANAAwADAALAAoACgAJAAgACAAOAAwADAAKAAgA"}],cespuglio:[{c:"#ffd23f",p:"BAKqAvr/HgKjAsj/OQKVAvn/AALTAtL/KwK7AiEABwLiAgkAMwLXArf/VgKwAs//XgK/AgcAPwLvAhEAJAL9AuD/WgLoAt7/ZACQAlkCjgCUAnwCXACJAo8CiQC4AlICNwCmAnECVADDAksCmQDKAoUCfACtAqoCRgC4AqQCQQDcAnoCdADnAmYCbADgAp0CvP1VAZr+hf0yAb7+mf0bAXv+if18AcD+qf1XAVL+oP2TAX3+R/1bAbj+Uf0fAY3+aP02AUr+bP2AAUv+WP2XAY/+Nf1dAXD+Ef4qAWQBJv7yAJcBCP7eAFIBAf4yAbAB0P0SAUABy/1GAXoB7f3sAM0B8f24AJIBvP3MAFwBl/0MAXUBtf0gAbsBrP3VAKgBmf94Aaz9Yf9EAab9qv8vAZ/9Wf+JAYX9z/9mAXr9nf+eAWr9Q/9KAWH9df8TAXD9uf8oAVX9sf9sATT9aP+BATv9ef84AS79ZgKsAUcBkgKKAToBawJ4AWABmwLCAUIBWwKmAX8BeQLTAW0BwQKcAVcBogJuAWoBgAJ/AZUBiQK4AZ0BsQLJAXcBtgKVAY8BBwDMAB8CQwCXACoC9v+AADICSgDiAEcCzv+9AFUCAQD5AGECYQCjAHQCLgBnAGcC5f9+AIEC7P/JAJ4COQDgAJYCKACUAKkCcQGbAQH+YQFqAdD9gQFXAQ3+fAGpAbz9sAGJAR7+rQG8Aez9kgFsAZ39lQE5Ac/9xgFNAf/94gGMAer9wQGfAa790QFaAbr9Nv/O/0v/Bf+Z/3D/Vv+R/3X/8/6z/yX/dv+m/y3/Of+7//z+6v5k/zj/J/9P/2n/bf9X/0D/W/9y//X+Cv96//D+Kv88/xr/",n:"nLkh2qmsGIcdkxfD9+B7pTpDCSCFW8a9bek9JldU6HnjZEff9p+uXakD4o8xUQCei9XpzxuOdSsXMeVyrwBio1f9HnHPCmFSefkmF7poO5HuHj9qWP2lR2nxqANbuZcP4sGW6UaYxW8ShwfaVknGeuodRsimOldI5yGI4HnrGd94IIcVxqm4hhbjujhaqrc6Gzluut5kOrlYrFUrexkWI3r6hefq3YYGVKvVRiKcxkeo5ceSpButCsuNr6LlH02giwwv0HYEdfTRMIr84bNg9jVzUV4bXOVT5S+NSNegybGuU1PQhRXm23n8e+saJYcEra0wuClgN09SG9Fzpz1Dh+DoxLxZulbBHBt5Fnob5OWH6oblRqo/eSAYPESnWcO9CngouiBlPhNtnEvqczb3D1mmjcoJ8adaZLUWRuCbwu2T9ojY",i:"AAABAAIAAQAAAAMAAAACAAQAAAAEAAUAAAAFAAMAAQADAAYAAgABAAcABAACAAgABQAEAAkAAwAFAAoAAQAGAAcAAgAHAAgABAAIAAkABQAJAAoAAwAKAAYABwAGAAsACAAHAAsACQAIAAsACgAJAAsABgAKAAsADAANAA4ADQAMAA8ADAAOABAADAAQABEADAARAA8ADQAPABIADgANABMAEAAOABQAEQAQABUADwARABYADQASABMADgATABQAEAAUABUAEQAVABYADwAWABIAEwASABcAFAATABcAFQAUABcAFgAVABcAEgAWABcAGAAZABoAGQAYABsAGAAaABwAGAAcAB0AGAAdABsAGQAbAB4AGgAZAB8AHAAaACAAHQAcACEAGwAdACIAGQAeAB8AGgAfACAAHAAgACEAHQAhACIAGwAiAB4AHwAeACMAIAAfACMAIQAgACMAIgAhACMAHgAiACMAJAAlACYAJQAkACcAJAAmACgAJAAoACkAJAApACcAJQAnACoAJgAlACsAKAAmACwAKQAoAC0AJwApAC4AJQAqACsAJgArACwAKAAsAC0AKQAtAC4AJwAuACoAKwAqAC8ALAArAC8ALQAsAC8ALgAtAC8AKgAuAC8AMAAxADIAMQAwADMAMAAyADQAMAA0ADUAMAA1ADMAMQAzADYAMgAxADcANAAyADgANQA0ADkAMwA1ADoAMQA2ADcAMgA3ADgANAA4ADkANQA5ADoAMwA6ADYANwA2ADsAOAA3ADsAOQA4ADsAOgA5ADsANgA6ADsAPAA9AD4APQA8AD8APAA+AEAAPABAAEEAPABBAD8APQA/AEIAPgA9AEMAQAA+AEQAQQBAAEUAPwBBAEYAPQBCAEMAPgBDAEQAQABEAEUAQQBFAEYAPwBGAEIAQwBCAEcARABDAEcARQBEAEcARgBFAEcAQgBGAEcASABJAEoASQBIAEsASABKAEwASABMAE0ASABNAEsASQBLAE4ASgBJAE8ATABKAFAATQBMAFEASwBNAFIASQBOAE8ASgBPAFAATABQAFEATQBRAFIASwBSAE4ATwBOAFMAUABPAFMAUQBQAFMAUgBRAFMATgBSAFMAVABVAFYAVQBUAFcAVABWAFgAVABYAFkAVABZAFcAVQBXAFoAVgBVAFsAWABWAFwAWQBYAF0AVwBZAF4AVQBaAFsAVgBbAFwAWABcAF0AWQBdAF4AVwBeAFoAWwBaAF8AXABbAF8AXQBcAF8AXgBdAF8AWgBeAF8AYABhAGIAYQBgAGMAYABiAGQAYABkAGUAYABlAGMAYQBjAGYAYgBhAGcAZABiAGgAZQBkAGkAYwBlAGoAYQBmAGcAYgBnAGgAZABoAGkAZQBpAGoAYwBqAGYAZwBmAGsAaABnAGsAaQBoAGsAagBpAGsAZgBqAGsA"},{c:"#55b84a",p:"WP5fAhP/4v1pAh7/HP5VAq3+NP6nAmr/kf6IArT+of66Aij/4v3KAjr/0/2YAsX+P/6rAoT+kf7qAtD+WP79AkH/G/70Atv+FACzAt79uP/CArL9FgC1Anf90//uAhX+awDYArb9QgD7Ahf+rv8VA8/91//yAm79RQD/AnD9YAArA9P9AwA4Aw3+BAA7A6b9TP6dAgkBOP6RAmcB9P15AhsBdv7eAkUBCP63AskAWP72AuMAN/7hAnsB5/2jAmEByf27AgABB/4IA90AS/4gAyoB8/37AjsBu//jAhwB2f/+Ap4BT//vAm4BKwAuAy4BTP8WA+EA1P88A7kABABoA4sBfP9BA7MBJf9QAz4Bd/+AA84AAQCPA/4Alf+bA1ABowFlAOX+mAEwAKv+iQEeAP3+1QFsAKj+vAFOAC3/6wF/APn+2gEqAJr+qgH5/8/+wQEMAB///gFIABz/DQJbAMr+8wEUAOL+1/92Ai4CAgBzApkCi/9aAoACLQDBAkICa/+aAhoCz//ZAvMBFQDTAqACsf+UAscCVP+sAngCfv/6AiEC9v8TAzkCqv/3AowC+f9KAFYBPwAVADgB4f8KABcBOwA7AJUBo/8oAGAB2v9HAK4BTADx/34BFQDS/zABtP/e/0kBsP8EAKUBDgAPAMYB9v/P/4gBSgHZAjsBuwHeAksBbAHKAqcBgQEfA/UAAQH/AooBDgE0AxsBxAE9AzUBtwEJA6MBRAEdA8oBCgFeA3MBWQFyAxcBewFkA4MBQwKSAZL+CwJaAXX+SQJFAbT+LQKcAUH+kQJ7Aaf+gAKxAWD+JQJWATL+NwIgAXn+iQI1AZj+qwJ4AWT+bQKMASX+cwJAAUf+rgLnAaMA8wLJAXYA4QKuAc8A0AIgAmoAswL0AfoAqAI7ArsAGAMKAnIAIgPEAbAA+gLfAQIB1wI2AvYA6QJRAp0AHAMYAskArP/vAY39S/+nAX79xf9/AWX9Rv8pAmz9DADoAUT9vv9RAkj9If/dAS/9cP90ASv95/+cAQf94/8eAvX8aP9GAg79gv/WAeb80wDOAaL9kgCHAW798QBlAav9pQD1AUj9PwG+Aar9DwEXAm39pwClARj91gBMAVX9QQFuAXr9UwHcAVT99AD9ARf9EwGVAR/9s/5kAFEB0v4tAIgBy/4bADABkv5pAJ0Bh/5LAA8BY/57AFIBlf4jAKsBuf7z/2gBiv4FAB0BSf5AADIBUP5TAIoBaP4KAGkBGf9CANH+x/72/+7+OP/T/8X+rf5mAL3+Y/8uAHv+Df+JAHb+iP4NAKX+3v6y/6n+P//V/2L+Jf9FADH+tP5oAFr+0/74/07+8QA0AI8AHgH4/zkAqADv/1oAXwEYAJ0AoAAIANIAEAEhAPsAWQHB/3AA6ACo/0YAmgCy/6QA2wDR/wgBUQHb/+gACAGW/7IAsP1IAVEAov0SAagAe/3wAEUAp/2BAaYAaP1KAQYAg/2kAUIAbf1NAc8AUf3zAJQALv0VATAAM/2FAS4AWv2nAZAAJf1PAYUA8ADwAEz+jwCZAET+CwF6AH7+owD9AOP9bQHLAEH+LQEcAeH9jwCQANX9zwA/ADX+WQFeADL+bQHCANH98ADhAJf9DAFsAMr9zf1UAbD+f/0JAdL+6f3nAJ/+Yv14Aaf+Df5BAVT+uv2bAVn+O/0iAZH+jv3IAIz+5v3qAD7+yv1aARL+YP18AUb+e/0PATX+TgBsAS0CrgAZAVsCJQDsAEECqwCnAX0CzP9gAVQCHwDTAXgCuwBLAcMCaADYAJ4C3P8EAZoC2f+TAbwCYgC/AdUCOQA/AeoClwG8AcwB8gFzAbUBiQFNAfMBAQLxAcsBVwGyATECogEYAhgCNQKiAfEB6wE8AQoCiwFjAVcCmwHhAW0CBAIHAi4C9gGYAVYC",n:"LZEqrqsv6Zi8Aut9YcvCcf86nzU+jwHG/hWDUlXRF2hE02/WDYswn6/1Dp+vv+Jpcsj5QvJsjjgHvg6UQR6XYVEL8mFR83XQUqrSLKdP14nveggk8deJVSWpDyl3q9tXhvjc1FmxKXcRrlYuGYjeMLFXtaQtedzzsseuK+qLTjlS1RZ1hyQN0E+pS1zT53gip1oEo/2pjOAnAFmm2itxI3YhJtWP3YrfAKdaXQNXdCDZWab8I524S6g0zY4ZePrXrNGtFhOEVC9T6u18iAYptVjMM3Ln3WNIAnbQXh+x4xCFWVEqkTjk2mBKb8gcJqC2p6/WouFPHfB7/oow25TIWKrhBJVEGu+Fks0knwWubjPcYftS5hF7qFYf/Gu8JWw4zVZOhPkZ3dt1tFnORiliLHf7utee1IkFTKcyfAfnIyWLM6qyks7aAayh6Icc0CWQp+hYmUoBWRioZ7b/MNtw/1RfGHnkbjImHhJ6uchZNJ9AtUpHewkfLHIjhffh1I7dS7a5RzinzGHA4u6GzC5qjNkh9rNkoFP2TBZjF3kftOqd6YfhYK0KdCffCk2cNNKWT2DmcQI6Z+i6E1lZAy6Jz3Ps/dJ3MY0U7aenj/7GmRhGsaAaNjhk2OB0TrxJvFZBfBv7Inr2hOUF3oYKRKq/KCCMskS3ysic7nvlISqNox+wZkv3mjowElVcZsbQ7qukmrUJ39ZzXeFQEoUbd/rTVbtBKJPMWz8+Ef2CMWfJ7wN+z5k3pcHCq0W/2G00iQYt7VpYlfxFCd96qFnqZCtBKHbonNW/2IoYWKcWawS79yGGE6aoQDZg4953VLlAxFVJexrwInr1heYQ3oYLPKu3HSKJrEfAwMqgDR6FYs7A56epX07elw664XXbafJGH4slobIinjJAGVlX8+J7uRuaIc2RtaXRME2ngw0Pz3X2ffPxMYsK0LNZ3zNvS1svR+Vm",i:"AAABAAIAAQAAAAMAAAACAAQAAAAEAAUAAAAFAAMAAQADAAYAAgABAAcABAACAAgABQAEAAkAAwAFAAoAAQAGAAcAAgAHAAgABAAIAAkABQAJAAoAAwAKAAYABwAGAAsACAAHAAsACQAIAAsACgAJAAsABgAKAAsADAANAA4ADQAMAA8ADAAOABAADAAQABEADAARAA8ADQAPABIADgANABMAEAAOABQAEQAQABUADwARABYADQASABMADgATABQAEAAUABUAEQAVABYADwAWABIAEwASABcAFAATABcAFQAUABcAFgAVABcAEgAWABcAGAAZABoAGQAYABsAGAAaABwAGAAcAB0AGAAdABsAGQAbAB4AGgAZAB8AHAAaACAAHQAcACEAGwAdACIAGQAeAB8AGgAfACAAHAAgACEAHQAhACIAGwAiAB4AHwAeACMAIAAfACMAIQAgACMAIgAhACMAHgAiACMAJAAlACYAJQAkACcAJAAmACgAJAAoACkAJAApACcAJQAnACoAJgAlACsAKAAmACwAKQAoAC0AJwApAC4AJQAqACsAJgArACwAKAAsAC0AKQAtAC4AJwAuACoAKwAqAC8ALAArAC8ALQAsAC8ALgAtAC8AKgAuAC8AMAAxADIAMQAwADMAMAAyADQAMAA0ADUAMAA1ADMAMQAzADYAMgAxADcANAAyADgANQA0ADkAMwA1ADoAMQA2ADcAMgA3ADgANAA4ADkANQA5ADoAMwA6ADYANwA2ADsAOAA3ADsAOQA4ADsAOgA5ADsANgA6ADsAPAA9AD4APQA8AD8APAA+AEAAPABAAEEAPABBAD8APQA/AEIAPgA9AEMAQAA+AEQAQQBAAEUAPwBBAEYAPQBCAEMAPgBDAEQAQABEAEUAQQBFAEYAPwBGAEIAQwBCAEcARABDAEcARQBEAEcARgBFAEcAQgBGAEcASABJAEoASQBIAEsASABKAEwASABMAE0ASABNAEsASQBLAE4ASgBJAE8ATABKAFAATQBMAFEASwBNAFIASQBOAE8ASgBPAFAATABQAFEATQBRAFIASwBSAE4ATwBOAFMAUABPAFMAUQBQAFMAUgBRAFMATgBSAFMAVABVAFYAVQBUAFcAVABWAFgAVABYAFkAVABZAFcAVQBXAFoAVgBVAFsAWABWAFwAWQBYAF0AVwBZAF4AVQBaAFsAVgBbAFwAWABcAF0AWQBdAF4AVwBeAFoAWwBaAF8AXABbAF8AXQBcAF8AXgBdAF8AWgBeAF8AYABhAGIAYQBgAGMAYABiAGQAYABkAGUAYABlAGMAYQBjAGYAYgBhAGcAZABiAGgAZQBkAGkAYwBlAGoAYQBmAGcAYgBnAGgAZABoAGkAZQBpAGoAYwBqAGYAZwBmAGsAaABnAGsAaQBoAGsAagBpAGsAZgBqAGsAbABtAG4AbQBsAG8AbABuAHAAbABwAHEAbABxAG8AbQBvAHIAbgBtAHMAcABuAHQAcQBwAHUAbwBxAHYAbQByAHMAbgBzAHQAcAB0AHUAcQB1AHYAbwB2AHIAcwByAHcAdABzAHcAdQB0AHcAdgB1AHcAcgB2AHcAeAB5AHoAeQB4AHsAeAB6AHwAeAB8AH0AeAB9AHsAeQB7AH4AegB5AH8AfAB6AIAAfQB8AIEAewB9AIIAeQB+AH8AegB/AIAAfACAAIEAfQCBAIIAewCCAH4AfwB+AIMAgAB/AIMAgQCAAIMAggCBAIMAfgCCAIMAhACFAIYAhQCEAIcAhACGAIgAhACIAIkAhACJAIcAhQCHAIoAhgCFAIsAiACGAIwAiQCIAI0AhwCJAI4AhQCKAIsAhgCLAIwAiACMAI0AiQCNAI4AhwCOAIoAiwCKAI8AjACLAI8AjQCMAI8AjgCNAI8AigCOAI8AkACRAJIAkQCQAJMAkACSAJQAkACUAJUAkACVAJMAkQCTAJYAkgCRAJcAlACSAJgAlQCUAJkAkwCVAJoAkQCWAJcAkgCXAJgAlACYAJkAlQCZAJoAkwCaAJYAlwCWAJsAmACXAJsAmQCYAJsAmgCZAJsAlgCaAJsAnACdAJ4AnQCcAJ8AnACeAKAAnACgAKEAnAChAJ8AnQCfAKIAngCdAKMAoACeAKQAoQCgAKUAnwChAKYAnQCiAKMAngCjAKQAoACkAKUAoQClAKYAnwCmAKIAowCiAKcApACjAKcApQCkAKcApgClAKcAogCmAKcAqACpAKoAqQCoAKsAqACqAKwAqACsAK0AqACtAKsAqQCrAK4AqgCpAK8ArACqALAArQCsALEAqwCtALIAqQCuAK8AqgCvALAArACwALEArQCxALIAqwCyAK4ArwCuALMAsACvALMAsQCwALMAsgCxALMArgCyALMAtAC1ALYAtQC0ALcAtAC2ALgAtAC4ALkAtAC5ALcAtQC3ALoAtgC1ALsAuAC2ALwAuQC4AL0AtwC5AL4AtQC6ALsAtgC7ALwAuAC8AL0AuQC9AL4AtwC+ALoAuwC6AL8AvAC7AL8AvQC8AL8AvgC9AL8AugC+AL8AwADBAMIAwQDAAMMAwADCAMQAwADEAMUAwADFAMMAwQDDAMYAwgDBAMcAxADCAMgAxQDEAMkAwwDFAMoAwQDGAMcAwgDHAMgAxADIAMkAxQDJAMoAwwDKAMYAxwDGAMsAyADHAMsAyQDIAMsAygDJAMsAxgDKAMsAzADNAM4AzQDMAM8AzADOANAAzADQANEAzADRAM8AzQDPANIAzgDNANMA0ADOANQA0QDQANUAzwDRANYAzQDSANMAzgDTANQA0ADUANUA0QDVANYAzwDWANIA0wDSANcA1ADTANcA1QDUANcA1gDVANcA0gDWANcA2ADZANoA2QDYANsA2ADaANwA2ADcAN0A2ADdANsA2QDbAN4A2gDZAN8A3ADaAOAA3QDcAOEA2wDdAOIA2QDeAN8A2gDfAOAA3ADgAOEA3QDhAOIA2wDiAN4A3wDeAOMA4ADfAOMA4QDgAOMA4gDhAOMA3gDiAOMA5ADlAOYA5QDkAOcA5ADmAOgA5ADoAOkA5ADpAOcA5QDnAOoA5gDlAOsA6ADmAOwA6QDoAO0A5wDpAO4A5QDqAOsA5gDrAOwA6ADsAO0A6QDtAO4A5wDuAOoA6wDqAO8A7ADrAO8A7QDsAO8A7gDtAO8A6gDuAO8A"},{c:"#3f9d3a",p:"AACJ/wAAhwDG/2IAy/+8/6IA4wHHAF8BrAFPADcBOwKfANAAPP94/wAAw/90/0T/kgCi/5b/hAIZAUsBQ//CAEcC6/+cAGYCmP8nAYECe/21AAAAsP2cAKoAZv0jAWcAT//QAN79o/6YAPv90/4kAav91QHOAKv+bgGlACz+vAEsAUj+wQEqAb0Bu/4aAYQCIP0WAY7/mP8oAYL9ZgIgAcT+0wCgAooCcwHAAiQCrAALAxECBv6LAnABaf7AAgoCV/73AjUBIP5/AqP+3/2dAjn/jv7KAvP+3gCuAlT9FwDKAlP9sQAVA+D9ZQKGAgAAJAKZAmP/EgL6AgAAtAClAwAAMwB4A2T/AACCAwAAgwFzAwAA+ABpA0z/vwEbA0j/bABIA7L+MAEPA5v+zgGpArH+XQGwAvv9ev98A5//pP9fA+T+2/8YAyH+6/49Azf/Ff/+AoP+QP/AArH9mP6fAjP+e/96A2EAxv50AwAAQ/4HA5T/4v5KA9AACv40A3kA3v2eAgAAyf2nAs4AMABgA5MAqP9KAw8BDv8JA4gBbABHA00B2/8aA+EBS/+wAi0CFgC5AoQCAwF+A7wAPQEgA3UB6AE9A8kAEgLPAoEBVQKvAqwA3QIyAo//tQKkAR//bAI3As7+cgKkATn+9gE9Av79pQGkAb39VwE2Alj9dwAyAiL9AACkASj9lv8/Aiz9Jf+kAV/9vP44Apj9ZP6kAcn9Iv4lAib+ov0nAsj+TP2kAR//a/0zAo//R/2kAQAAkP0rAmsAk/2kAcoA3f0bAhoBJP4lAtgBZf6kATUCxf40AlYCNP+kAXMCov8vAokCAACkAZcCdwAyAt4CRwEvAokClwGkATACAgJAAg8CUQKkAa8BlgJBAkcB+AKkAfcA5QIzAnMA3ACkAVv9OAEVAa79WAAgAZz9qACsAPv97P+0ANH9lP2kAT3+MP4XAST+ZP0GAbb+Jf6YAKf+d/2CAEX/zP2kAZoBlv0RATEBGv4QAfMBHv6UAF4Btv6nAOkB3wCkAa8CXQAaAYACKQEcATQCtwCVADQCXgGwAMABAgOkAQAAwAIMAXkAzAIKAYb/VQKTAAAANQKiADP/xgE6ALb+RwHB/xP/FQEKAD3+cgCG/6L+JwAbAAb+gv+8/3z+Z/9mACr+zv42AJj+2/6O/yv/E/4GADT/e/7S/wAA2v1BAAAAUf47ALEA9/7A/8AAuf4dAIABlP8BAE0BYf9ZAOgBywE2AJH/3wEmAHQAQAHL/wAAIwH2/9QAJAA2ANcBXADp/xwB5wBQAHYB",n:"FYUZFIYcCYkqRLlROqRCU6gm7YQVAoH1GoQNUr1H5rFg+7lp9ul8mLwbo7AiiOsj9bSb0rKn1s+TV9CxSM+kTL6yQcRb1t5zg+oC9LqXVrvAHktiM1VPD3A6lC8uwktSxmctvWDPsl/gw2bSKkmh81WjG3PSVV3xVljgX1PtAX///33n934INHP0GnbZS17XC3reM2zWTFzVRl3O833w7Xja7HXTzmzTzGzV0F66vV/N/H0V3nr2t2DY6ncnrmEKmUr3kDIg93wc93oh6nMw/3sh7XI15FNc6VBgC3ohHHIwRWgWTFc0X1QHaj7hdf3PX0jUY+6yVDu1SNmfQxOWDweCANWI3hyJ1OaMuyufu/iWtEGxoUfSiB7lk0D7hhkZjS4cihsnjB4rnRlLuBBn1Rp16Ql92xZ37Ot8/w9+Pg9uRtZiUhdeU+ddZjQ3dvctbEIIH9ONL8GcDbiYFMeQ/MCSow2ru8ukndK+wa+1o67lkxc9juEvq9JStKo20KtRJNlzD9l4PshgLLFZPbRRfvf2aLgQbMXjVqL9VqzYXLvLOpDyL7akEYrT/cGS3aOx47iczaqy0ZDbup/Wv5UWr6EXuZwi3Y0p0Z1A/Y016p1NUZ/4SJkRLIoNHo0sC5I+EosuJJg/",i:"AAABAAIAAwAEAAUAAAACAAYAAAAGAAcAAAAHAAgAAwAFAAkACgALAAwADQAOAA8AEAARABIAEwAUABUAAwAJABYACgAMABcADQAPABgAEAASABkAEwAVABoAGwAcAB0AHgAfACAAIQAiACMAJAAlACYAJwAoACkAKgArACwALQAuACoAKQAvAC0AKgAuACsALgAwACsALQAvAC4ALwAxAC4ALgAxADAAMQAmADAAKQAoAC8AKAAyAC8ALwAyADEAMgAzADEAMQAzACYAMwAkACYAKwA0ACwAMAA1ACsAJgA2ADAAKwA1ADQANQA3ADQAMAA2ADUANgA4ADUANQA4ADcAOAAjADcAJgAlADYAJQA5ADYANgA5ADgAOQA6ADgAOAA6ACMAOgAhACMANAA7ACwANwA8ADQAIwA9ADcANAA8ADsAPAA+ADsANwA9ADwAPQA/ADwAPAA/AD4APwAgAD4AIwAiAD0AIgBAAD0APQBAAD8AQABBAD8APwBBACAAQQAeACAAOwBCACwAPgBDADsAIABEAD4AOwBDAEIAQwBFAEIAPgBEAEMARABGAEMAQwBGAEUARgAdAEUAIAAfAEQAHwBHAEQARABHAEYARwBIAEYARgBIAB0ASAAbAB0AQgAqACwARQBJAEIAHQBKAEUAQgBJACoASQAtACoARQBKAEkASgBLAEkASQBLAC0ASwApAC0AHQAcAEoAHABMAEoASgBMAEsATABNAEsASwBNACkATQAnACkATgAoACcATwBQAE4AGgBRAE8ATgBQACgAUAAyACgATwBRAFAAUQBSAFAAUABSADIAUgAzADIAGgAVAFEAFQBTAFEAUQBTAFIAUwBUAFIAUgBUADMAVAAkADMAVQAlACQAVgBXAFUAGQBYAFYAVQBXACUAVwA5ACUAVgBYAFcAWABZAFcAVwBZADkAWQA6ADkAGQASAFgAEgBaAFgAWABaAFkAWgBbAFkAWQBbADoAWwAhADoAXAAiACEAXQBeAFwAGABfAF0AXABeACIAXgBAACIAXQBfAF4AXwBgAF4AXgBgAEAAYABBAEAAGAAPAF8ADwBhAF8AXwBhAGAAYQBiAGAAYABiAEEAYgAeAEEAYwAfAB4AZABlAGMAFwBmAGQAYwBlAB8AZQBHAB8AZABmAGUAZgBnAGUAZQBnAEcAZwBIAEcAFwAMAGYADABoAGYAZgBoAGcAaABpAGcAZwBpAEgAaQAbAEgAagAcABsAawBsAGoAFgBtAGsAagBsABwAbABMABwAawBtAGwAbQBuAGwAbABuAEwAbgBNAEwAFgAJAG0ACQBvAG0AbQBvAG4AbwBwAG4AbgBwAE0AcAAnAE0AVABVACQAUwBxAFQAFQByAFMAVABxAFUAcQBWAFUAUwByAHEAcgBzAHEAcQBzAFYAcwAZAFYAFQAUAHIAFAB0AHIAcgB0AHMAdAB1AHMAcwB1ABkAdQAQABkAWwBcACEAWgB2AFsAEgB3AFoAWwB2AFwAdgBdAFwAWgB3AHYAdwB4AHYAdgB4AF0AeAAYAF0AEgARAHcAEQB5AHcAdwB5AHgAeQB6AHgAeAB6ABgAegANABgAYgBjAB4AYQB7AGIADwB8AGEAYgB7AGMAewBkAGMAYQB8AHsAfAB9AHsAewB9AGQAfQAXAGQADwAOAHwADgB+AHwAfAB+AH0AfgB/AH0AfQB/ABcAfwAKABcAaQBqABsAaACAAGkADACBAGgAaQCAAGoAgABrAGoAaACBAIAAgQCCAIAAgACCAGsAggAWAGsADAALAIEACwCDAIEAgQCDAIIAgwCEAIIAggCEABYAhAADABYAcABOACcAbwCFAHAACQCGAG8AcACFAE4AhQBPAE4AbwCGAIUAhgCHAIUAhQCHAE8AhwAaAE8ACQAFAIYABQCIAIYAhgCIAIcAiACJAIcAhwCJABoAiQATABoAigAUABMAiwCMAIoACACNAIsAigCMABQAjAB0ABQAiwCNAIwAjQCOAIwAjACOAHQAjgB1AHQACAAHAI0ABwCPAI0AjQCPAI4AjwCQAI4AjgCQAHUAkAAQAHUAkAARABAAjwCRAJAABwCSAI8AkACRABEAkQB5ABEAjwCSAJEAkgCTAJEAkQCTAHkAkwB6AHkABwAGAJIABgCUAJIAkgCUAJMAlACVAJMAkwCVAHoAlQANAHoAlQAOAA0AlACWAJUABgCXAJQAlQCWAA4AlgB+AA4AlACXAJYAlwCYAJYAlgCYAH4AmAB/AH4ABgACAJcAAgCZAJcAlwCZAJgAmQCaAJgAmACaAH8AmgAKAH8AiQCKABMAiACbAIkABQCcAIgAiQCbAIoAmwCLAIoAiACcAJsAnACdAJsAmwCdAIsAnQAIAIsABQAEAJwABACeAJwAnACeAJ0AngABAJ0AnQABAAgAAQAAAAgAmgALAAoAmQCfAJoAAgCgAJkAmgCfAAsAnwCDAAsAmQCgAJ8AoAChAJ8AnwChAIMAoQCEAIMAAgABAKAAAQCeAKAAoACeAKEAngAEAKEAoQAEAIQABAADAIQA"}]};var Ze={ok:!1,room:null},Zc=[],Jt,On,fi,Sn,hi,Bn,di,Tn,ui=[],cl=new Map,qr=null,Ws=[],T0=[],Nt={x:0,z:0,zoom:1},ol=new H,sn=new Ts(new Uint8Array([90,90,90,255,170,170,170,255,225,225,225,255,255,255,255,255]),4,1,vn);sn.minFilter=sn.magFilter=Bt;sn.needsUpdate=!0;var Ki=i=>(typeof i=="string"&&i[0]=="#"&&i.length==5&&(i=i.slice(0,4)),new et(i||"#cccccc")),kc=new Map,F=(i,e={})=>{let t=i+JSON.stringify(e);if(!kc.has(t)){let n=new Wt({color:Ki(i),gradientMap:sn,...e});n.userData.keep=1,kc.set(t,n)}return kc.get(t)},ul=new Gt({color:3810326,side:Xt});ul.userData.keep=1;ul.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+normal*0.03;")};var wt=!1,Qc=new Map,Vc=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer;function B0(i){return Qc.has(i)||Qc.set(i,pd[i].map(e=>{let t=new It;return t.setAttribute("position",new Ot(Float32Array.from(new Int16Array(Vc(e.p)),n=>n/1e3),3)),t.setAttribute("normal",new Ot(Float32Array.from(new Int8Array(Vc(e.n)),n=>n/127),3)),t.setAttribute("uv",new Ot(new Float32Array(t.attributes.position.count*2),2)),t.setIndex(new Ot(new Uint16Array(Vc(e.i)),1)),t.userData.keep=1,{g:t,c:e.c}})),Qc.get(i)}var Wc=new Map,K=(i,e,t,n=.08)=>{let s=[i,e,t,n].join();if(!Wc.has(s)){let r=new al(i,e,t,2,Math.min(n,i/2-.001,e/2-.001,t/2-.001));r.userData.keep=1,Wc.set(s,r)}return Wc.get(s)};function T(i,e,t,n,s,r=!0,a=!0,o=wt){let c=new mt(i,e);return c.position.set(t,n,s),c.castShadow=r,c.receiveShadow=a,o&&!e.transparent&&c.add(new mt(i,ul)),c}function Zi(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Bs(s);return r.colorSpace=Vt,r.anisotropy=4,n&&(r.wrapS=r.wrapT=zi,r.repeat.set(...n)),r}var md=new Map;function D0(i,e,t){let n="rgba(80,60,30,.22)";if(i.lineWidth=2,e==2)for(let s=0;s<8;s++){i.fillStyle=s%2?t.a:t.b,i.fillRect(0,s*16,128,16),i.strokeStyle=n,i.strokeRect(0,s*16,128,16);let r=s%2*48;[r,r+64].forEach(a=>{i.beginPath(),i.moveTo(a%128,s*16),i.lineTo(a%128,s*16+16),i.stroke()})}else if(e==3)i.fillStyle=t.a,i.fillRect(0,0,128,128),i.fillStyle=t.b,i.beginPath(),i.moveTo(64,0),i.lineTo(128,64),i.lineTo(64,128),i.lineTo(0,64),i.closePath(),i.fill(),i.strokeStyle=n,i.stroke(),i.fillStyle=t.a,i.fillRect(56,56,16,16);else if(e==4)for(let s=0;s<4;s++)for(let r=0;r<4;r++)i.fillStyle=(s+r)%2?t.a:t.b,i.fillRect(s*32,r*32,32,32),i.strokeStyle=n,i.strokeRect(s*32+1,r*32+1,30,30);else i.fillStyle=t.a,i.fillRect(0,0,128,128),i.strokeStyle=n,i.lineWidth=3,i.strokeRect(0,0,128,128),i.strokeRect(0,0,64,128),i.fillStyle=t.b,[[32,32],[96,96],[32,96],[96,32]].forEach(([s,r])=>{i.beginPath(),i.arc(s,r,9,0,7),i.fill()})}function bn(i,{bg:e="rgba(30,25,20,.82)",fg:t="#fff",size:n=26,sc:s=95,dot:r,dn:a}={}){let o=i+e+n+(r||"")+(a||""),c=md.get(o);if(!c){let h=document.createElement("canvas"),u=h.getContext("2d");u.font=`bold ${n}px system-ui,sans-serif`;let d=r?n+8:0,f=Math.ceil(u.measureText(i).width)+30+d;h.width=f,h.height=n+20,u.font=`bold ${n}px system-ui,sans-serif`,u.fillStyle=e,u.beginPath(),u.roundRect(0,0,h.width,h.height,15),u.fill(),u.fillStyle=t,u.textBaseline="middle",u.fillText(i,15+d,h.height/2+1),r&&(u.fillStyle=r,u.beginPath(),u.arc(15+n/2,h.height/2,n*.5,0,7),u.fill(),u.strokeStyle="#fff",u.lineWidth=2.5,u.stroke(),u.fillStyle=r=="#eab308"?"#3a2a00":"#fff",u.font=`bold ${n*.7|0}px system-ui,sans-serif`,u.textAlign="center",u.fillText(a,15+n/2,h.height/2+1),u.textAlign="left");let p=new Bs(h);p.colorSpace=Vt,p.userData.keep=1,c={tx:p,w:h.width,h:h.height},md.set(o,c)}let l=new Yn(new Fn({map:c.tx,depthTest:!1,transparent:!0}));return l.scale.set(c.w/s,c.h/s,1),l.renderOrder=10,l}var Xc=new Map;function Kr(i){if(!Xc.has(i)){let e=Zi(128,128,(t,n,s)=>{t.font="96px serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,n/2,s/2+6)});e.userData.keep=1,Xc.set(i,e)}return Xc.get(i)}function ci(i,e){let t=new Yn(new Fn({map:Kr(i),transparent:!0}));return t.scale.set(e,e,1),t}Ze.attach=function(i){if(hi=i,Jt)return hi.insertBefore(Bn,hi.firstChild),Ze.ok=!0,Ze.resize(),Ze.room=null,!0;try{Jt=new Yr({antialias:!0,alpha:!1}),Ze.mobile=matchMedia("(pointer:coarse)").matches||innerWidth<760,Ze.q=Ze.mobile?1:2,Jt.setPixelRatio(Math.min(devicePixelRatio||1,Ze.mobile?1.5:2)),Jt.shadowMap.enabled=!0,Jt.shadowMap.type=fo,Jt.toneMapping=Lr,Jt.toneMappingExposure=1.05,Bn=Jt.domElement,Bn.id="gl3d",Bn.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;display:block",hi.insertBefore(Bn,hi.firstChild);let e=hi.clientWidth||900,t=hi.clientHeight||520;Jt.setSize(e,t,!1),On=new ys,On.background=new et(8833114),fi=new $t(28,e/t,1,400),On.add(new Ns(16777215,14137738,1.6)),Sn=new Qi(16773328,2.6),Sn.castShadow=!0,Sn.shadow.mapSize.set(Ze.mobile?1024:2048,Ze.mobile?1024:2048);let n=Sn.shadow.camera;n.left=-26,n.right=26,n.top=26,n.bottom=-26,n.near=1,n.far=100,Sn.shadow.radius=4,Sn.shadow.bias=-4e-4,Sn.shadow.normalBias=.03,On.add(Sn,Sn.target),Tn=new mt(new Sr(.9,1.25,32),new Gt({color:16769658,transparent:!0,opacity:.85,side:Yt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Tn.rotation.x=-Math.PI/2,Tn.renderOrder=5,Tn.visible=!1,On.add(Tn),Ze.ok=!0,Ze.glc=Bn}catch(e){console.warn("3D non disponibile",e),Ze.ok=!1}return Ze.ok};Ze.resize=function(){if(!Ze.ok)return;let i=hi.clientWidth,e=hi.clientHeight;!i||!e||(Jt.setSize(i,e,!1),fi.aspect=i/e,fi.updateProjectionMatrix())};Ze.detach=function(){Bn&&Bn.parentNode&&Bn.parentNode.removeChild(Bn),Ze.room=null,Jt&&Jt.dispose(),Ze.ok=!1};function qc(i,e,t){let n={skin:i.skin,hair:i.hair,cloth:i.c1,sec:i.c2},s=new ut,r=new ut;s.add(r);let a=F(n.skin),o=F(n.cloth),c=F(n.hair),l=i.outfit,h,u=o;if(l=="dress"){h=T(new Qt(.6,1.3,18),o,0,.8,0,!0,!0,!0),r.add(h);let S=T(new Ft(.56,.06,6,18),F(n.sec&&n.sec.length>5?n.sec:"#f5b800"),0,.2,0);S.rotation.x=Math.PI/2,r.add(S),u=a}else if(l=="toga"){h=T(new Qt(.66,1.45,18),o,0,.78,0,!0,!0,!0),r.add(h);let S=T(new Ft(.4,.07,6,16,Math.PI*1.2),F(n.sec),0,1.25,0);S.rotation.set(Math.PI/2.6,0,.6),r.add(S),u=o}else if(l=="lorica"){h=T(new hn(.36,.5,6,14),F(n.sec||"#b8c0cc"),0,1,0,!0,!0,!0),r.add(h);let S=T(new Fe(.4,.52,.34,14,1,!0),F(n.cloth),0,.62,0);r.add(S),u=a}else if(l=="kilt")h=T(new hn(.34,.45,6,14),a,0,1.05,0,!0,!0,!0),r.add(h),r.add(T(new Fe(.38,.5,.4,14),o,0,.66,0)),r.add(T(new Ft(.38,.07,6,14),F(n.sec&&n.sec.length>5?n.sec:"#f5b800"),0,1.38,0).rotateX(Math.PI/2)),u=a;else if(l=="coat"){h=T(new hn(.36,.5,6,14),o,0,1,0,!0,!0,!0),r.add(h);let S=T(new Fe(.43,.55,1.15,16,1,!0,Math.PI*.62,Math.PI*1.76),F("#f7f7f2",{side:Yt}),0,.95,0,!0,!0,!1);r.add(S),r.add(T(new Ft(.36,.07,6,14),F("#f7f7f2"),0,1.42,0).rotateX(Math.PI/2)),u=F("#f7f7f2")}else if(l=="pelt"){h=T(new hn(.36,.5,6,14),F("#8a5a2b"),0,1,0,!0,!0,!0),r.add(h);for(let m=0;m<9;m++){let w=m/9*Math.PI*2;r.add(T(new Qt(.12,.26,5),F("#6e4320"),Math.cos(w)*.38,.58,Math.sin(w)*.38).rotateX(Math.PI))}[[.15,1.15,.33],[-.2,.85,.34],[.25,.75,.3],[-.1,1.3,.3]].forEach(([m,w,U])=>r.add(T(new At(.07,6,5),F("#d9b98a"),m,w,U,!1,!1,!1)));let S=T(new Ft(.42,.06,6,14,Math.PI),F("#5a3a1a"),0,1.12,0);S.rotation.set(0,Math.PI/2,.5),r.add(S),u=a}else l=="uniform"?(h=T(new hn(.36,.5,6,14),F("#1f3a6b"),0,1,0,!0,!0,!0),r.add(h),[1.2,1,.8].forEach(S=>r.add(T(new At(.045,6,5),F("#f5b800"),0,S,.36,!1,!1,!1))),r.add(T(new Qt(.2,.3,8),F("#d62839"),0,1.38,.25).rotateX(Math.PI)),u=F("#1f3a6b")):(h=T(new hn(.36,.5,6,14),o,0,1,0,!0,!0,!0),r.add(h),r.add(T(K(.74,.12,.5,.04),F(7031332),0,.82,0)),u=o);i.staff&&(r.add(T(K(.24,.3,.05,.03),F("#ffffff"),-.17,1.12,.36,!1,!1,!1)),r.add(T(K(.24,.08,.06,.02),F(i.staff=="guide"?"#d62839":"#2a6fd6"),-.17,1.24,.37,!1,!1,!1)),r.add(T(new Fe(.008,.008,.5,4),F("#2a6fd6"),-.1,1.42,.3,!1,!1,!1).rotateZ(.35)));let d=l=="pelt"?a:l=="coat"||l=="uniform"?F(3026490):l=="tunic"||l=="kilt"||l=="lorica"||l=="dress"||l=="toga"?a:F(3814736),f=[-1,1].map(S=>{let m=new ut;return m.position.set(S*.17,.6,0),m.add(T(new Fe(.1,.11,.5,8),d,0,-.27,0)),m.add(T(K(.24,.14,.38,.06),F(5913899),0,-.52,.07)),s.add(m),m}),p=[-1,1].map(S=>{let m=new ut;return m.position.set(S*.46,1.3,0),m.add(T(new hn(.1,.38,4,8),u,0,-.28,0)),m.add(T(new At(.12,10,8),a,0,-.58,0)),r.add(m),m}),_=new ut;_.position.y=1.92,r.add(_),_.add(T(new At(.56,24,18),a,0,0,0,!0,!0,!0));let x=i.style,g=i.head;if(g!="helmet"&&g!="nemes"){let S=T(new At(.6,24,14,0,Math.PI*2,0,Math.PI*(x=="bald"?.2:.52)),c,0,.06,-.03);S.rotation.x=-.3,_.add(S),x=="long"&&_.add(T(K(1.05,1,.3,.14),c,0,-.3,-.38)),x=="bob"&&_.add(T(K(1.1,.6,.4,.16),c,0,-.1,-.3))}[-1,1].forEach(S=>_.add(T(new At(.06,10,8),F(1907997),S*.19,.04,.54,!1,!1,!1)));{let S=T(new Ft(.06,.015,6,12,Math.PI),F(9059118),0,-.17,.55,!1,!1,!1);S.rotation.z=Math.PI,_.add(S)}g=="crown"&&_.add(T(new Fe(.3,.36,.22,6),F("#f5b800"),0,.66,0)),g=="band"&&_.add(T(new Ft(.5,.05,6,18),F("#f5b800"),0,.28,0).rotateX(Math.PI/2)),g=="laurel"&&_.add(T(new Ft(.5,.07,6,18,Math.PI*1.5),F("#3f9d3a"),0,.3,0).rotateX(Math.PI/2)),g=="helmet"&&(_.add(T(new At(.62,22,14,0,Math.PI*2,0,Math.PI*.55),F(n.sec&&n.sec.length>5?n.sec:"#b8c0cc"),0,.04,0)),_.add(T(K(.1,.4,.8,.04),F(n.cloth),0,.7,0))),g=="nemes"&&(_.add(T(new At(.62,22,14,0,Math.PI*2,0,Math.PI*.6),F("#2a6fd6"),0,.04,0)),[-1,1].forEach(S=>_.add(T(K(.2,.9,.3,.06),F("#2a6fd6"),S*.5,-.35,-.05))),_.add(T(new Ft(.56,.04,6,18),F("#f5b800"),0,.3,0).rotateX(Math.PI/2)));let y=T(new Ar(.6,16),new Gt({color:0,transparent:!0,opacity:.22}),0,.02,0,!1,!1,!1);y.rotation.x=-Math.PI/2,s.add(y);let M=bn(e,t?{size:24,dot:["#22c55e","#eab308","#ef4444"][t[1]||0],dn:t[0]}:{size:24});M.position.set(0,3.5,0),s.add(M);let E=new Yn(new Fn({transparent:!0,depthTest:!1}));return E.scale.set(1.1,1.1,1),E.position.set(0,4.35,0),E.renderOrder=11,E.visible=!1,s.add(E),[s,r,_,...f,...p].forEach(R0),{g:s,up:r,legs:f,arms:p,head:_,mk:E,mkE:"",ph:Math.random()*6,hy:0}}function R0(i){let e=new Map,t=[],n=new _t;i.children.forEach(s=>{if(!s.isMesh||s.userData.pick)return;s.updateMatrix();let r=(a,o)=>{let c=a.material.uuid+(a.castShadow?"c":"")+(a.receiveShadow?"r":""),l=e.get(c);l||(l={m:a.material,c:a.castShadow,r:a.receiveShadow,gs:[]},e.set(c,l));let h=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();Object.keys(h.attributes).forEach(u=>{u!="position"&&u!="normal"&&u!="uv"&&h.deleteAttribute(u)}),h.attributes.uv||h.setAttribute("uv",new Ot(new Float32Array(h.attributes.position.count*2),2)),h.applyMatrix4(o),l.gs.push(h)};r(s,s.matrix),s.children.forEach(a=>{a.isMesh&&(a.updateMatrix(),r(a,n.multiplyMatrices(s.matrix,a.matrix).clone()))}),t.push(s)}),!(t.length<2)&&(t.forEach(s=>i.remove(s)),e.forEach(s=>{let r=zc(s.gs,!1);if(s.gs.forEach(o=>o.dispose()),!r)return;let a=new mt(r,s.m);a.castShadow=s.c,a.receiveShadow=s.r,i.add(a)}))}function I0(){di.updateMatrixWorld(!0);let i=new Map,e=[],t=new H;di.traverse(n=>{if(!n.isMesh||n.userData.pick||n.userData.dyn||n.parent&&n.parent.userData.nomerge||!n.material||n.material.visible===!1||n.geometry.attributes.position.count>4e4)return;t.setFromMatrixPosition(n.matrixWorld);let s=n.geometry.parameters&&(n.geometry.parameters.width>60||n.geometry.parameters.height>60),r=n.material.uuid+(n.castShadow?"c":"")+(n.receiveShadow?"r":"")+(s?"B":Math.floor(t.z/18)+"_"+Math.floor(t.x/30)),a=i.get(r);a||(a={m:n.material,c:n.castShadow,r:n.receiveShadow,gs:[]},i.set(r,a));let o=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();Object.keys(o.attributes).forEach(c=>{c!="position"&&c!="normal"&&c!="uv"&&o.deleteAttribute(c)}),o.applyMatrix4(n.matrixWorld),a.gs.push(o),e.push(n)}),e.forEach(n=>{n.parent.remove(n),n.geometry.userData.keep||n.geometry.dispose()}),i.forEach(n=>{n.gs.length==1;let s=zc(n.gs,!1);if(n.gs.forEach(a=>a.dispose()),!s)return;let r=new mt(s,n.m);r.castShadow=n.c,r.receiveShadow=n.r,di.add(r)})}function P0(){if(di){On.remove(di);let i=new Set,e=new Set;di.traverse(t=>{t.geometry&&!t.geometry.userData.keep&&e.add(t.geometry);let n=t.material;n&&(Array.isArray(n)?n:[n]).forEach(s=>{s.userData.keep||i.add(s)})}),e.forEach(t=>t.dispose()),i.forEach(t=>{t.map&&!t.map.userData.keep&&t.map.dispose(),t.dispose()})}di=new ut,On.add(di),ui=[],Zc=[],jc.length=0,cl.clear(),qr=null,T0=[],Ws=[]}Ze.build=function(i){if(!Ze.ok)return;P0(),Ze.room=i.room,Ze.spec=i;let{NX:e,NY:t,fam:n,regs:s,part:r,doors:a,objs:o,decor:c,themes:l,ext:h}=i,u=3.4,d=C=>(di.add(C),C),f=n=="egitto"||n=="sumeri",p=h||!f?"#86c85a":"#e8d49b";On.background=new et(f?15127194:n=="preistoria"?7315794:8833114),wt=!1;let _=Zi(512,512,(C,B,O)=>{C.fillStyle=f?"#e8d49b":n=="preistoria"?"#6fa152":"#86c85a",C.fillRect(0,0,B,O);for(let N=0;N<2400;N++)C.fillStyle=f?`rgba(210,${180+Math.random()*30|0},120,.3)`:`rgba(${60+Math.random()*50|0},${150+Math.random()*50|0},${50+Math.random()*30|0},.35)`,C.fillRect(Math.random()*B,Math.random()*O,3+Math.random()*5,3+Math.random()*5)},[70,70]),x=T(new tn(500,500),new Wt({map:_,gradientMap:sn}),e/2,-.03,t/2,!1,!0);x.rotation.x=-Math.PI/2,d(x);let g=Zi(256,256,(C,B,O)=>{C.fillStyle="#d9d1bf",C.fillRect(0,0,B,O),C.strokeStyle="#bdb49f",C.lineWidth=3;for(let N=0;N<=4;N++)C.beginPath(),C.moveTo(0,N*64),C.lineTo(B,N*64),C.stroke(),C.beginPath(),C.moveTo(N*64,0),C.lineTo(N*64,O),C.stroke()},[(e+10)/4,(t+10)/4]),y=[],M=[],E=[],R=.5;if(!h)if(i.lay){let C=i.lay;C.rooms.forEach(B=>{y.push({...B,room:1});let O=[],N=[],z=[],v=[];C.cors.forEach(I=>{I.ax=="z"&&Math.abs(I.z1-B.z0)<.01&&I.x0>=B.x0&&I.x1<=B.x1&&O.push([I.x0,I.x1]),I.ax=="x"&&Math.abs(I.x1-B.x0)<.01&&I.z0>=B.z0&&I.z1<=B.z1&&N.push([I.z0,I.z1]),I.ax=="z"&&Math.abs(I.z0-B.z1)<.01&&I.x0>=B.x0&&I.x1<=B.x1&&z.push([I.x0,I.x1]),I.ax=="x"&&Math.abs(I.x0-B.x1)<.01&&I.z0>=B.z0&&I.z1<=B.z1&&v.push([I.z0,I.z1])});let A=B.c||0;M.push({axis:"z",wall:"R",line:B.z0,a:B.x0+A,b:B.x1-A,key:B.key,open:O},{axis:"x",wall:"L",line:B.x0,a:B.z0+A,b:B.z1-A,key:B.key,open:N}),E.push({axis:"z",line:B.z1,a:B.x0+A,b:B.x1-A+(A?0:R),open:z,key:B.key},{axis:"x",line:B.x1,a:B.z0+A,b:B.z1-A,open:v,key:B.key})}),C.cors.forEach(B=>{y.push({...B,cor:1}),B.ax=="z"?(M.push({axis:"x",wall:"L",line:B.x0,a:B.z0,b:B.z1,key:B.key,open:[],cor:1}),E.push({axis:"x",line:B.x1,a:B.z0,b:B.z1,open:[],key:B.key})):(M.push({axis:"z",wall:"R",line:B.z0,a:B.x0,b:B.x1,key:B.key,open:[],cor:1}),E.push({axis:"z",line:B.z1,a:B.x0,b:B.x1,open:[],key:B.key}))})}else if(i.cross){let C=i.cross,B=C.N,O=C.c0,N=C.c1,z=C.a0,v=C.a1;y.push({x0:O,z0:O,x1:N,z1:N,key:"hall",room:1,hall:1},{x0:z,z0:0,x1:v,z1:O,key:"hall_n",room:1,hall:1},{x0:0,z0:z,x1:O,z1:v,key:"hall_w",room:1,hall:1},{x0:N,z0:z,x1:B,z1:v,key:"hall_e",room:1,hall:1},{x0:z,z0:N,x1:v,z1:B,key:"hall_s",room:1,hall:1});let A=(L,G,ne,J,q,j,me=[])=>M.push({axis:L,wall:G,line:ne,a:J,b:q,key:j,open:me}),I=(L,G,ne,J,q,j=[])=>{let me=L=="z"?"F":"E",ie=a.filter(D=>D.wall==me&&Math.abs((D.line||0)-G)<.01&&D.p>ne&&D.p<J);E.push({axis:L,line:G,a:ne,b:J+(L=="z"?R:0),key:q,open:[...j,...ie.map(D=>[D.p-1.15,D.p+1.15])],fd:ie})};A("z","R",O,O,N,"hall_n",[[z,v]]),A("x","L",O,O,N,"hall_w",[[z,v]]),I("z",N,O,N,"hall",[[z,v]]),I("x",N,O,N,"hall",[[z,v]]),A("x","L",z,0,O,"hall_n"),A("z","R",0,z,v,"hall_n"),I("x",v,0,O,"hall_n"),A("z","R",z,0,O,"hall_w"),A("x","L",0,z,v,"hall_w"),I("z",v,0,O,"hall_w"),A("z","R",z,N,B,"hall_e"),I("z",v,N,B,"hall_e"),I("x",B,z,v,"hall_e"),A("x","L",z,N,B,"hall_s"),I("x",v,N,B,"hall_s"),I("z",B,z,v,"hall_s")}else{let C=s[0],B=i.ring?i.ring.w:0;B?[[0,0,e,B],[0,t-B,e,t],[0,B,B,t-B],[e-B,B,e,t-B]].forEach(([z,v,A,I])=>y.push({x0:z,z0:v,x1:A,z1:I,key:C.key,room:1,hall:1})):y.push({x0:0,z0:0,x1:e,z1:t,key:C.key,carpet:C.carpet,rug:C.rug,room:1,hall:1}),M.push({axis:"z",wall:"R",line:0,a:0,b:e,key:C.key,open:[]},{axis:"x",wall:"L",line:0,a:0,b:t,key:C.key,open:[]});let O=a.filter(z=>z.wall=="F"),N=a.filter(z=>z.wall=="E");E.push({axis:"z",line:t,a:0,b:e+R,open:O.map(z=>[z.p-1.15,z.p+1.15]),fd:O,key:C.key},{axis:"x",line:e,a:0,b:t,open:N.map(z=>[z.p-1.15,z.p+1.15]),fd:N,key:C.key})}let S=(C,B,O)=>y.some(N=>C>N.x0-O&&C<N.x1+O&&B>N.z0-O&&B<N.z1+O),m=11,w=()=>(m=m*16807%2147483647)/2147483647;wt=!0;let U=(C,B,O)=>B0(B).forEach(N=>{let z=T(N.g,F(N.c),0,0,0);z.scale.setScalar(O),C.add(z)}),P=(C,B,O)=>{let N=new ut;N.position.set(C,0,B),N.rotation.y=(C*5.7+B*2.3)%6.28,U(N,"cespuglio",O),d(N)},V=(C,B,O=1,N=0)=>{let z=new ut;if(z.position.set(C,0,B),(f?"palm":N)=="palm"){z.add(T(new Fe(.2*O,.3*O,3.6*O,8),F(10119738),0,1.8*O,0));for(let A=0;A<6;A++){let I=T(K(.5*O,.08,2.2*O,.04),F(4169018),Math.sin(A)*.9*O,3.6*O,Math.cos(A)*.9*O);I.rotation.y=A,I.rotation.x=.4,z.add(I)}}else U(z,N==1?"pino":"quercia",O),z.rotation.y=(C*7.3+B*3.1)%6.28;d(z)},X=(C,B)=>{let O=[16740261,16765503,16777215,13073919][w()*4|0],N=new ut;N.position.set(C,0,B),N.add(T(new Fe(.03,.03,.4,6),F(3836474),0,.2,0,!1,!1,!1)),N.add(T(new At(.14,10,8),F(O),0,.45,0,!1,!1,!1)),d(N)},W=(e+t)*2;if(!h&&!i.lay&&!f){let C=F(3119685);for(let B=-4;B<e+4;B++)for(let[O,N]of[[B,-4.5],[B,t+4.5]])d(T(K(1.05,1.1,1.05,.35),C,O+.5,.55,N+.5));for(let B=-4;B<t+4;B++)for(let[O,N]of[[-4.5,B],[e+4.5,B]])d(T(K(1.05,1.1,1.05,.35),C,O+.5,.55,N+.5))}if(i.lay){let C=Math.min(140,(e+30)*(t+30)/90|0);for(let B=0;B<C;B++){let O=-16+w()*(e+32),N=-16+w()*(t+32);S(O,N,4.5)||V(O,N,.9+w()*.7,w()<.3?1:0)}for(let B=0;B<220;B++){let O=-10+w()*(e+20),N=-10+w()*(t+20);S(O,N,2.2)||f||X(O,N)}if(!f)for(let B=0;B<60;B++){let O=-10+w()*(e+20),N=-10+w()*(t+20);S(O,N,2.6)||P(O,N,.8+w()*.6)}}else{let C=Math.min(90,22+W/4|0);for(let B=0;B<C;B++){let O=w()*Math.PI*2,N=Math.max(e,t)*.5+12+w()*30,z=e/2+Math.cos(O)*(N+e*.3*Math.abs(Math.cos(O))),v=t/2+Math.sin(O)*(N*.8+t*.45*Math.abs(Math.sin(O)));z>-7&&z<e+7&&v>-7&&v<t+7||h&&v<2||V(z,v,.9+w()*.7,w()<.3?1:0)}for(let B=0;B<Math.min(160,40+W);B++){let O=-14+w()*(e+28),N=-14+w()*(t+28);O>-5.5&&O<e+5.5&&N>-5.5&&N<t+5.5&&!h||h&&(N<8||O>-1&&O<e+1&&N<14)||f||X(O,N)}}wt=!1;let Z=new Map,se=C=>{if(!Z.has(C)){let O=l[C]||l[Object.keys(l)[0]],N=(String(C).match(/(\d)$/)||[0,"1"])[1]|0;Z.set(C,Zi(128,128,(z,v,A)=>{if(N>1&&!/hall|ext/.test(C)){D0(z,N,O);return}[[0,0],[1,1]].forEach(([I,L])=>{z.fillStyle=O.a,z.fillRect(I*64,L*64,64,64)}),[[1,0],[0,1]].forEach(([I,L])=>{z.fillStyle=O.b,z.fillRect(I*64,L*64,64,64)}),z.strokeStyle="rgba(80,60,30,.18)",z.lineWidth=2,z.strokeRect(0,0,128,128),z.strokeRect(64,0,64,64),z.strokeRect(0,64,64,64)}))}let B=Z.get(C).clone();return B.needsUpdate=!0,B};if(y.forEach(C=>{let B=C.x1-C.x0,O=C.z1-C.z0,N=se(C.key);N.wrapS=N.wrapT=zi,N.repeat.set(B/2,O/2),N.offset.set(C.x0%2/2,C.z0%2/2);let z=T(new tn(B,O),new Wt({map:N,gradientMap:sn}),C.x0+B/2,0,C.z0+O/2,!1,!0);z.rotation.x=-Math.PI/2,d(z);let v=C.carpet||(C.cor?{col:n=="roma"?"#b3222f":n=="preistoria"?"#9a4a2a":"#2a6fd6"}:null);if(v){let A=C.cor?C.ax:v.ax||"z",I=C.cor?4.4:v.w,L=A=="z"?O+(C.cor?2:0):B+2,G=C.cor||A=="x"?C.x0+B/2:v.x,ne=!C.cor&&A=="x"&&v.z!=null?v.z:C.z0+O/2,J=(q,j,me,ie,D)=>d(T(A=="z"?K(q,j,me,.03):K(me,j,q,.03),ie,A=="z"?G+D:G,.03,A=="z"?ne:ne+D,!1,!0));J(I,.06,L,new Wt({color:Ki(v.col),gradientMap:sn}),0),J(.18,.07,L,F("#e2b53c"),-I/2+.2),J(.18,.07,L,F("#e2b53c"),I/2-.2)}if(C.room&&!C.hall&&!h&&d(T(K(2.4,.05,2.4,.05),F(n=="roma"?"#7b2d8e":n=="egitto"?"#2a9d8f":n=="sumeri"?"#1e40af":n=="assiri"?"#0f766e":n=="cina"?"#b91c1c":n=="han"?"#1f3a5f":n=="indo"?"#b45309":n=="vedica"?"#c2410c":n=="maurya"?"#1e3a8a":n=="hindukush"?"#1d4e89":n=="babilonesi"?"#1d4ed8":n=="micenei"?"#be123c":n=="fenici"?"#7e22ce":n=="etruschi"?"#a0522d":n=="persia"?"#8a5a12":n=="sciti"?"#a16207":n=="celti"?"#166534":n=="nok"?"#9a3412":"#c2410c"),(C.x0+C.x1)/2,.03,(C.z0+C.z1)/2,!1,!0)),!h){let A=T(K(B+2.4,.3,O+2.4,.1),new Wt({map:g,gradientMap:sn}),C.x0+B/2,-.17,C.z0+O/2,!1,!0);d(A)}}),i.ring&&!h){let C=i.ring.w,B=C/2,O=e-C/2,N=new Wt({color:Ki(i.ring.col),gradientMap:sn}),z=F("#e2b53c");[[B,O,B,"x"],[B,O,O,"x"],[B,O,B,"z"],[B,O,O,"z"]].forEach(([G,ne,J,q])=>{let j=ne-G+4,me=(G+ne)/2,ie=(oe,de,xe)=>q=="x"?K(xe,de,oe,.03):K(oe,de,xe,.03),D=q=="x"?me:J,Y=q=="x"?J:me;d(T(ie(4,.06,j),N,D,.03,Y,!1,!0)),[-1,1].forEach(oe=>d(T(ie(.18,.07,j),z,q=="x"?D:D+oe*1.8,.03,q=="x"?Y+oe*1.8:Y,!1,!0)))});let v=C,A=e-C,I=F(3119685);for(let G=v;G<A;G++)[[G+.5,v+.5],[G+.5,A-.5],[v+.5,G+.5],[A-.5,G+.5]].forEach(([ne,J])=>d(T(K(1.05,1,1.05,.35),I,ne,.5,J)));let L=(v+A)/2;{let G=F(13483935);d(T(new Fe(4.2,4.4,.6,28),G,L,.3,L,!1,!0)),d(T(new Fe(3.6,3.6,.62,28),F(5814504),L,.31,L,!1,!1)),d(T(new Fe(.4,.5,1.4,12),G,L,.9,L,!1,!0))}wt=!0;for(let G=0;G<260;G++){let ne=v+1.5+w()*(A-v-3),J=v+1.5+w()*(A-v-3);Math.hypot(ne-L,J-L)<5.6||X(ne,J)}wt=!1}if(i.lay&&!h&&i.lay.rooms.forEach(C=>{let B=l[C.key]||l[Object.keys(l)[0]],O=(C.x0+C.x1)/2,N=(C.z0+C.z1)/2;if(C.c){let z=C.c,v=(I,L,G)=>{let ne=new Ps;I.forEach(([me,ie],D)=>D?ne.lineTo(me,-ie):ne.moveTo(me,-ie));let J=new Cr(ne,{depth:L,bevelEnabled:!1});J.rotateX(-Math.PI/2);let q=new mt(J,F(G));q.castShadow=!0,q.receiveShadow=!0,d(q);let j=new mt(J.clone().scale(1,.06/L,1),F("#9a7a4a"));j.position.y=L,d(j)},A=.5;v([[C.x0-A,C.z0-A],[C.x0+z,C.z0-A],[C.x0-A,C.z0+z]],u,B.wl),v([[C.x1-z,C.z0-A],[C.x1+A,C.z0-A],[C.x1+A,C.z0+z]],u,B.wr),v([[C.x0-A,C.z1-z],[C.x0+z,C.z1+A],[C.x0-A,C.z1+A]],u,B.wl),v([[C.x1+A,C.z1-z],[C.x1+A,C.z1+A],[C.x1-z,C.z1+A]],.9,B.wr),d(T(new Fe(6.2,6.2,.05,8),F("#e2b53c"),O,.03,N,!1,!0)).rotation.y=Math.PI/8,d(T(new Fe(5.8,5.8,.06,8),F(B.b),O,.035,N,!1,!0)).rotation.y=Math.PI/8}if(C.t=="grand"&&[[.33,.33],[.78,.33],[.33,.78],[.78,.78]].forEach(([z,v])=>{let A=C.x0+z*(C.x1-C.x0),I=C.z0+v*(C.z1-C.z0),L=F("#efe6d2");d(T(K(1.3,.35,1.3,.06),F("#cdbf9f"),A,.18,I)),d(T(new Fe(.42,.5,u-.5,16),L,A,.35+(u-.5)/2,I)),d(T(K(1.2,.3,1.2,.06),F("#cdbf9f"),A,u-0,I))}),C.t=="small"&&(d(T(new Fe(4.6,4.6,.05,32),F("#8b2c2c"),O,.03,N,!1,!0)),d(T(new Fe(4.2,4.2,.06,32),F("#c9a25a"),O,.035,N,!1,!0))),C.t=="gallery"){let z=C.x1-C.x0>C.z1-C.z0,v=(z?C.x1-C.x0:C.z1-C.z0)-6;d(T(z?K(v,.05,2.2,.02):K(2.2,.05,v,.02),F("#2f5d8a"),O,.03,N,!1,!0))}}),i.cross&&!h){let C=i.cross,B=C.N,O=(C.a0+C.a1)/2,N=new Wt({color:Ki(C.col),gradientMap:sn}),z=F("#e2b53c");[[1,C.c0+8,"z"],[C.c1-8,B-1,"z"],[1,C.c0+8,"x"],[C.c1-8,B-1,"x"]].forEach(([L,G,ne])=>{let J=G-L,q=(L+G)/2,j=(D,Y,oe)=>ne=="x"?K(oe,Y,D,.03):K(D,Y,oe,.03),me=ne=="x"?q:O,ie=ne=="x"?O:q;d(T(j(4,.06,J),N,me,.03,ie,!1,!0)),[-1,1].forEach(D=>d(T(j(.18,.07,J),z,ne=="x"?me:me+D*1.8,.03,ne=="x"?ie+D*1.8:ie,!1,!0)))}),d(T(new Fe(11,11,.05,48),F("#b3222f"),O,.03,O,!1,!0)),d(T(new Fe(10.4,10.4,.06,48),F("#e2b53c"),O,.035,O,!1,!0)),d(T(new Fe(10.1,10.1,.07,48),F("#c43a3f"),O,.04,O,!1,!0));{let L=F(13483935);d(T(new Fe(4.2,4.4,.6,28),L,O,.3,O,!1,!0)),d(T(new Fe(3.6,3.6,.62,28),F(5814504),O,.31,O,!1,!1)),d(T(new Fe(.4,.5,1.4,12),L,O,.9,O,!1,!0)),d(T(new Fe(1.3,1.1,.25,20),L,O,1.6,O,!1,!0))}wt=!0;let v=(L,G,ne)=>L>C.c0-ne&&L<C.c1+ne&&G>C.c0-ne&&G<C.c1+ne||L>C.a0-ne&&L<C.a1+ne||G>C.a0-ne&&G<C.a1+ne;for(let L=0;L<70;L++){let G=-3+w()*(B+6),ne=-3+w()*(B+6);v(G,ne,5)||V(G,ne,.9+w()*.6,w()<.35?1:0)}for(let L=0;L<260;L++){let G=w()*B,ne=w()*B;v(G,ne,2.2)||X(G,ne)}for(let L=0;L<90;L++){let G=w()*B,ne=w()*B;v(G,ne,2.6)||P(G,ne,.8+w()*.6)}wt=!1;let A=(L,G,ne)=>{let J=bn(L,{size:26,sc:60,bg:"rgba(90,55,25,.9)"});J.position.set(G,3.9,ne),d(J)},I=L=>C.arms.find(G=>G.id==L)||{name:""};A(I("e").emoji+" "+I("e").name.toUpperCase(),C.c1+.6,O),A(I("s").emoji+" "+I("s").name.toUpperCase(),O,C.c1+.6)}let ue=F("#cdbf9f"),ee=(C,B,O)=>{let N=[...O].sort((A,I)=>A[0]-I[0]),z=[],v=C;return N.forEach(([A,I])=>{A>v&&z.push([v,A]),v=Math.max(v,I)}),B>v&&z.push([v,B]),z},fe={},ce=C=>{let B={han:["\u{1F3EF}","\u{1F40E}","\u{1F4DC}","\u{1FA99}","\u{1F3F9}","\u2694\uFE0F","\u{1F9F5}","\u{1F42B}","\u{1F3EE}","\u{1F58C}\uFE0F","\u{1F52D}","\u{1F30F}","\u{1F409}","\u{1F3FA}","\u{1F38B}","\u{1F375}","\u2B50","\u{1F319}","\u{1F9ED}","\u{1F6E1}\uFE0F","\u{1F33E}","\u{1F4DA}","\u{1FAB7}","\u2638\uFE0F"],indo:["\u{1FAB7}","\u{1F418}","\u2638\uFE0F","\u{1F9F1}","\u{1F981}","\u{1F402}","\u{1F3FA}","\u{1F333}","\u{1F64F}","\u{1F4FF}","\u{1FA99}","\u{1F525}","\u{1F404}","\u{1F40E}","\u{1F33E}","\u{1F99A}","\u2B50","\u{1F319}","\u{1F3EF}","\u{1F4DC}","\u{1F30A}","\u{1F33F}","\u{1F4A7}","\u2696\uFE0F"],vedica:["\u{1FAB7}","\u{1F418}","\u2638\uFE0F","\u{1F9F1}","\u{1F981}","\u{1F402}","\u{1F3FA}","\u{1F333}","\u{1F64F}","\u{1F4FF}","\u{1FA99}","\u{1F525}","\u{1F404}","\u{1F40E}","\u{1F33E}","\u{1F99A}","\u2B50","\u{1F319}","\u{1F3EF}","\u{1F4DC}","\u{1F30A}","\u{1F33F}","\u{1F4A7}","\u2696\uFE0F"],maurya:["\u{1FAB7}","\u{1F418}","\u2638\uFE0F","\u{1F9F1}","\u{1F981}","\u{1F402}","\u{1F3FA}","\u{1F333}","\u{1F64F}","\u{1F4FF}","\u{1FA99}","\u{1F525}","\u{1F404}","\u{1F40E}","\u{1F33E}","\u{1F99A}","\u2B50","\u{1F319}","\u{1F3EF}","\u{1F4DC}","\u{1F30A}","\u{1F33F}","\u{1F4A7}","\u2696\uFE0F"],persia:["\u{1F451}","\u{1F3F9}","\u{1F6E3}\uFE0F","\u{1F525}","\u{1F40E}","\u{1FA99}","\u{1F4DC}","\u{1F3DB}\uFE0F","\u{1F981}","\u{1F402}","\u{1F339}","\u2694\uFE0F","\u{1F6E1}\uFE0F","\u26F5","\u2600\uFE0F","\u{1F35E}","\u{1F377}","\u{1F42B}","\u{1F5FA}\uFE0F","\u2696\uFE0F","\u{1F985}","\u{1F33E}","\u{1F3FA}","\u2B50"],nok:["\u{1F3FA}","\u{1F33E}","\u{1F525}","\u2692\uFE0F","\u{1F412}","\u{1F418}","\u{1F40D}","\u{1F941}","\u{1F4FF}","\u{1F333}","\u{1F3F9}","\u{1F451}","\u{1F53A}","\u{1F4DC}","\u{1FA99}","\u{1F981}","\u2B50","\u{1F319}","\u{1F33F}","\u{1FAA8}","\u{1FAD8}","\u{1F406}","\u{1F3DE}\uFE0F","\u2600\uFE0F"],celti:["\u{1F9C2}","\u26CF\uFE0F","\u{1F451}","\u{1F3FA}","\u{1F525}","\u{1F6D6}","\u{1F402}","\u{1F332}","\u26F0\uFE0F","\u{1F6E1}\uFE0F","\u2694\uFE0F","\u{1F33F}","\u{1F333}","\u{1F4A7}","\u{1F98C}","\u{1F319}","\u2B50","\u{1F417}","\u{1F300}","\u{1F528}"],sciti:["\u{1F40E}","\u{1F3F9}","\u{1F947}","\u{1F98C}","\u{1F406}","\u{1F33E}","\u{1F6D6}","\u{1F95B}","\u{1F9CA}","\u{1F3D4}\uFE0F","\u2693","\u{1F3FA}","\u{1F985}","\u{1F6E1}\uFE0F","\u{1F319}","\u2B50"],etruschi:["\u{1F3FA}","\u26B1\uFE0F","\u{1F3A8}","\u{1F406}","\u{1F3B6}","\u{1F347}","\u26A1","\u{1F411}","\u{1F6D6}","\u{1F528}","\u{1FA96}","\u{1F3DB}\uFE0F","\u{1F43A}","\u2694\uFE0F","\u{1F6E1}\uFE0F","\u{1F377}","\u{1FAD2}","\u{1F33E}","\u{1FA99}","\u{1F4DC}","\u{1F525}","\u{1F42C}","\u{1F33F}","\u{1F40E}"],fenici:["\u26F5","\u2693","\u{1F332}","\u{1F41A}","\u{1F524}","\u{1F4DC}","\u{1F3FA}","\u{1F451}","\u{1F30A}","\u2B50","\u{1F9ED}","\u{1F41F}","\u{1F319}","\u{1F418}","\u2694\uFE0F","\u{1F6E1}\uFE0F","\u{1FAD2}","\u{1F33E}","\u{1FA99}","\u{1F3DB}\uFE0F","\u{1F525}","\u{1FAB5}","\u{1F42C}","\u{1F9F5}"],micenei:["\u{1F402}","\u{1F3FA}","\u{1FA93}","\u{1F42C}","\u{1F451}","\u{1F33F}","\u{1F40D}","\u{1F4DC}","\u{1F338}","\u26F5","\u{1F30B}","\u{1F41F}","\u{1F412}","\u{1F981}","\u{1F5E1}\uFE0F","\u{1F6E1}\uFE0F","\u{1F434}","\u{1F985}","\u{1FAD2}","\u{1F377}","\u{1F525}","\u2693","\u2B50","\u{1F319}"],babilonesi:["\u2696\uFE0F","\u{1F409}","\u{1F981}","\u{1F319}","\u2B50","\u{1F9F1}","\u{1F4DC}","\u{1F451}","\u{1F40E}","\u{1FAA8}","\u{1F3FA}","\u{1F33E}","\u{1F52D}","\u{1F33F}","\u{1F402}","\u{1F4A7}","\u{1F50F}","\u{1F31F}","\u{1F525}","\u2695\uFE0F","\u{1F42B}","\u{1F3F9}","\u{1F6E1}\uFE0F","\u{1F334}"],hindukush:["\u{1F3D4}\uFE0F","\u{1FA99}","\u{1F5FF}","\u{1F451}","\u2638\uFE0F","\u{1F40E}","\u{1F42A}","\u{1F3DB}\uFE0F","\u{1F3FA}","\u{1F347}","\u{1F989}","\u{1F3F9}","\u2694\uFE0F","\u{1F4DC}","\u{1FAB7}","\u{1F319}","\u2B50","\u{1F525}","\u{1F33E}","\u{1F6E1}\uFE0F","\u{1F3AD}","\u{1F33F}","\u{1F418}","\u{1F4A7}"],cina:["\u{1F409}","\u{1F3FA}","\u{1F33E}","\u{1F422}","\u{1F9B4}","\u{1F514}","\u{1F4DC}","\u{1F38B}","\u{1F338}","\u{1FAB7}","\u{1F3EF}","\u262F\uFE0F","\u{1F40E}","\u{1F6DE}","\u{1F319}","\u2600\uFE0F","\u2B50","\u{1F41F}","\u{1F375}","\u{1F3B6}","\u2694\uFE0F","\u{1F3F9}","\u{1F9F1}","\u{1FA99}"],assiri:["\u{1F981}","\u{1F402}","\u{1F3F9}","\u{1F40E}","\u{1F3F0}","\u{1F333}","\u{1F451}","\u{1F6E1}\uFE0F","\u{1F4DC}","\u{1F319}","\u2B50","\u{1F985}","\u{1F42A}","\u{1F347}","\u{1FA99}","\u{1F3FA}","\u{1F4A7}","\u{1F525}","\u{1F33E}","\u{1F4DA}","\u{1F30A}","\u{1FAA8}","\u2694\uFE0F","\u{1F411}"],sumeri:["\u{1F9F1}","\u{1F33E}","\u{1F402}","\u{1F319}","\u2B50","\u{1F3FA}","\u{1F411}","\u{1F41F}","\u{1F334}","\u{1F6F6}","\u{1F981}","\u{1FA99}","\u{1F3B5}","\u{1F37A}","\u{1F410}","\u{1F985}","\u{1F525}","\u{1F30A}","\u{1FAA8}","\u{1F404}","\u{1F3F9}","\u{1F48D}","\u{1F6E1}\uFE0F","\u{1F4CF}"],preistoria:["\u{1F9B4}","\u{1F30B}","\u{1F33F}","\u{1F995}","\u{1FAA8}","\u{1F525}","\u{1F41A}","\u{1F9A3}","\u{1F43E}","\u{1F3D4}\uFE0F","\u{1F98C}","\u{1F41F}","\u{1F33E}","\u{1F3F9}","\u{1F3A8}","\u{1FAB6}","\u{1F418}","\u{1F9AC}","\u{1F43A}","\u{1F332}","\u{1F344}","\u{1F417}","\u{1FAB5}","\u{1F319}"],roma:["\u{1F3DB}\uFE0F","\u{1F3FA}","\u{1F5FF}","\u2694\uFE0F","\u{1F33F}","\u{1F985}","\u{1F3DF}\uFE0F","\u{1F4DC}","\u2696\uFE0F","\u{1F531}","\u{1F6E1}\uFE0F","\u{1FA99}","\u{1F347}","\u{1FAD2}","\u{1F43A}","\u26F5","\u{1F3F9}","\u{1F30B}","\u{1F40E}","\u{1F377}"],egitto:["\u{1F441}\uFE0F","\u{1F40D}","\u{1F985}","\u{1FAB2}","\u{1F53A}","\u{1F30A}","\u{1F40A}","\u{1F408}","\u2600\uFE0F","\u{1F4DC}","\u{1F3FA}","\u{1F33E}","\u{1F42A}","\u26B1\uFE0F","\u{1FAB6}","\u{1F319}","\u{1F981}","\u{1F404}"],hall:["\u{1F5BC}\uFE0F","\u{1F304}","\u{1F3F0}","\u{1F3A8}","\u{1F4DC}","\u{1F333}","\u{1F5FA}\uFE0F","\u26F5","\u{1F30D}","\u{1F3FA}"]}[n]||["\u{1F5BC}\uFE0F"],O=fe[C]||(fe[C]=new Set(((i.usedEm||{})[C]||[]).concat(o.filter(z=>z.k=="wall").map(z=>z.emoji)))),N=B.find(z=>!O.has(z));return N&&O.add(N),N||null},pe=["#8aa7c7","#c79a6a","#7fae8a","#b46d6d","#a79ac7","#d9c27a"],Ce={roma:["\u{1F3DB}\uFE0F","\u{1F3FA}","\u{1F5FF}","\u2694\uFE0F","\u{1F33F}","\u{1F985}"],egitto:["\u{1F441}\uFE0F","\u{1F40D}","\u{1F985}","\u{1FAB2}","\u{1F53A}","\u{1F30A}"],assiri:["\u{1F981}","\u{1F402}","\u{1F3F9}","\u{1F3F0}","\u{1F333}","\u{1F4DA}"],cina:["\u{1F409}","\u{1F3FA}","\u{1F4DC}","\u{1F514}","\u{1F38B}","\u{1F3EF}"],han:["\u{1F3EF}","\u{1F40E}","\u{1F4DC}","\u{1F9ED}","\u{1F42B}","\u{1F3EE}"],indo:["\u{1F9F1}","\u{1F402}","\u{1F3FA}","\u{1F33E}","\u{1F418}","\u{1F4A7}"],vedica:["\u2638\uFE0F","\u{1FAB7}","\u{1F525}","\u{1F333}","\u{1F4FF}","\u{1F99A}"],maurya:["\u{1F981}","\u{1F418}","\u2638\uFE0F","\u{1F4DC}","\u{1F3EF}","\u{1F41A}"],hindukush:["\u{1F3D4}\uFE0F","\u{1FA99}","\u{1F5FF}","\u{1F451}","\u2638\uFE0F","\u{1F42A}"],babilonesi:["\u{1F981}","\u{1F409}","\u2696\uFE0F","\u{1F319}","\u2B50","\u{1F9F1}"],micenei:["\u{1F402}","\u{1F42C}","\u{1F981}","\u{1F3FA}","\u{1F434}","\u{1F338}"],fenici:["\u26F5","\u{1F41A}","\u{1F332}","\u{1F3FA}","\u{1F418}","\u{1F319}"],etruschi:["\u{1F3FA}","\u{1F406}","\u{1F347}","\u26A1","\u{1F3B6}","\u{1F43A}"],persia:["\u{1F451}","\u{1F3F9}","\u{1F525}","\u{1F981}","\u{1F339}","\u{1F40E}"],celti:["\u{1F9C2}","\u{1F6E1}\uFE0F","\u{1F451}","\u{1F33F}","\u26CF\uFE0F","\u{1F3FA}"],nok:["\u{1F3FA}","\u{1F33E}","\u2692\uFE0F","\u{1F451}","\u{1F53A}","\u{1F3F9}"],sciti:["\u{1F40E}","\u{1F3F9}","\u{1F947}","\u{1F98C}","\u{1F33E}","\u{1F6E1}\uFE0F"],sumeri:["\u{1F9F1}","\u{1F33E}","\u{1F402}","\u{1F319}","\u2B50","\u{1F3FA}"],preistoria:["\u{1F9B4}","\u{1F30B}","\u{1F33F}","\u{1F995}","\u{1FAA8}","\u{1F525}"],hall:["\u{1F5BC}\uFE0F","\u{1F304}","\u{1F3F0}","\u{1F3A8}","\u{1F4DC}","\u{1F333}"]};E.forEach(C=>{let B=l[C.key]||l[Object.keys(l)[0]],O=C.axis=="z",N=[],z=(re,ge={})=>{let le=new Wt({color:Ki(re),gradientMap:sn,transparent:!0,...ge});return N.push(le),le},v=z(O?B.wr:B.wl),A=z("#9a7a4a"),I=z("#e2d6b8"),L=z("#8a5a2b"),G=z("#e8d3a8"),ne=z("#6b4a24"),J=new wi({color:13626111,transparent:!0,opacity:.22,roughness:.05,clearcoat:1});J.userData.base=.22,N.push(J);let q=new ut;q.userData.nomerge=1;let j=(re,ge)=>O?[re,C.line+ge]:[C.line+ge,re],me=(re,ge,le)=>O?K(re,ge,le,.04):K(le,ge,re,.04),ie=(re,ge,le,Pe,Me,_e=.5,Ie=.25,ke=!0)=>{if(ge-re<.01)return;let[Mt,Pt]=j((re+ge)/2,Ie),Mn=new mt(me(ge-re,Pe-le,_e),Me);Mn.position.set(Mt,(le+Pe)/2,Pt),Mn.castShadow=ke,Mn.receiveShadow=!0,q.add(Mn)},D=re=>C.open.some(([ge,le])=>re>ge-1.4&&re<le+1.4)||(C.fd||[]).some(ge=>ge.per&&Math.abs(re-ge.p)<3.4),Y=[];if(C.b-C.a>5)for(let re=C.a+3.6;re<C.b-1;re+=3.2)D(re)||Y.push([re-.85,re+.85]);let oe=[...C.open,...Y];ee(C.a,C.b,oe).forEach(([re,ge])=>ie(re,ge,0,u,v)),ee(C.a,C.b,C.open).forEach(([re,ge])=>{ie(re,ge,u,u+.22,A,.75),ie(re,ge,0,.28,ne,.62,.25,!1)}),Y.forEach(([re,ge])=>{let le=(re+ge)/2,Pe=ge-re;ie(re,ge,0,1,v),ie(re,ge,2.45,u,v),[[Pe,.1,0,1],[Pe,.1,0,2.45],[.1,1.45,0,1.72],[.1,1.45,-Pe/2+.05,1.72],[.1,1.45,Pe/2-.05,1.72]].forEach(([Me,_e,Ie,ke])=>ie(le+Ie-Me/2,le+Ie+Me/2,ke-_e/2,ke+_e/2,L,.14,.25,!1)),ie(re,ge,1.3,2.2,J,.04,.25,!1),q.children[q.children.length-1].scale.set(1,1.6,1),ie(re-.2,ge+.2,.97,1.07,G,.35,.62,!1)}),C.open.forEach(([re,ge])=>{ie(re,ge,2.9,u,v),ie(re,re+.45,0,3.05,I,.85),ie(ge-.45,ge,0,3.05,I,.85),ie(re-.15,ge+.15,2.8,3.1,I,.9)});let de=0,xe=Ce[n]||Ce.hall;for(let re=C.a+2;re<C.b-1;re+=3.2,de++){if(C.open.some(([Ie,ke])=>re>Ie-1&&re<ke+1)||(C.fd||[]).some(Ie=>Math.abs(re-Ie.p)<3.2))continue;let ge=(de+1)%3,[le,Pe]=j(re,-.06),Me=new ut;Me.position.set(le,0,Pe),Me.rotation.y=O?Math.PI:-Math.PI/2;let _e=ge==1?null:ce(C.key);if(!(ge!=1&&!_e)){if(ge!=1){Me.position.y=2,Me.add(new mt(K(1.7,1.8,.12,.04),z("#b8801f")));let Ie=new mt(new tn(1.5,1.6),z(n=="egitto"?"#e9d9a6":n=="preistoria"?"#d8c7a3":n=="sumeri"?"#dcc6a0":pe[de%6]));Ie.position.z=.07,Me.add(Ie);let ke=new Yn(new Fn({map:Kr(_e),transparent:!0}));ke.scale.set(1.2,1.2,1),ke.position.z=.2,N.push(ke.material),Me.add(ke)}else if(ge==1){Me.position.y=2.1;let Ie=new mt(new tn(1,2.4),z(["#7b2d8e","#b3222f","#2a6fd6"][de%3],{side:Yt}));Me.add(Ie);let ke=new mt(K(1.1,.12,.1,.03),z("#d4a017"));ke.position.y=1.2,Me.add(ke)}else{Me.position.y=2.3;let Ie=new mt(new Fe(.55,.55,.12,20),z("#d4a017"));Ie.rotation.x=Math.PI/2,Me.add(Ie);let ke=new Yn(new Fn({map:Kr(n=="assiri"?"\u{1F981}":n=="cina"?"\u{1F409}":n=="han"?"\u{1F3EF}":n=="indo"?"\u{1F9F1}":n=="vedica"?"\u2638\uFE0F":n=="maurya"?"\u{1F981}":n=="hindukush"?"\u{1F3D4}\uFE0F":n=="babilonesi"?"\u{1F409}":n=="micenei"?"\u{1F402}":n=="fenici"?"\u26F5":n=="etruschi"?"\u{1F3FA}":n=="persia"?"\u{1F451}":n=="sciti"?"\u{1F40E}":n=="celti"?"\u{1F6E1}\uFE0F":n=="nok"?"\u{1F3FA}":n=="sumeri"?"\u{1F319}":n=="egitto"?"\u2600\uFE0F":n=="preistoria"?"\u{1F9B4}":"\u{1F6E1}\uFE0F"),transparent:!0}));ke.scale.set(.7,.7,1),ke.position.z=.2,N.push(ke.material),Me.add(ke)}q.add(Me)}}(C.fd||[]).forEach(re=>{let ge=re.p;ie(ge-1,ge+1,0,2.7,z(re.locked?"#7a7a80":"#4a2c14"),.14,.32,!1);let le=(Ie,ke,Mt,Pt,Mn)=>{let Ai=new Yn(new Fn({map:Kr(Ie),transparent:!0}));Ai.scale.set(ke,ke,1);let[pi,mi]=j(Mt,Mn);Ai.position.set(pi,Pt,mi),N.push(Ai.material),q.add(Ai)};if(re.per){let Ie=re.per;ie(ge-1.35,ge+1.35,2.95,3.35,z(Ie.c),.12,-.1,!1),[-1,1].forEach((ke,Mt)=>{let Pt=ge+ke*1.72;ie(Pt-.46,Pt+.46,.78,2.73,z(Ie.c),.1,-.06,!1),ie(Pt-.38,Pt+.38,.86,2.65,z(re.locked?"#e7e2da":"#fbf3df"),.04,-.13,!1),le(Ie.em[Mt],1,Pt,2.2,-.45),le(Ie.em[Mt+2]||Ie.em[Mt],.62,Pt,1.2,-.45)});{let ke=bn(re.label,{size:30,sc:58,bg:Ie.bg}),[Mt,Pt]=j(ge,-.6);ke.position.set(Mt,4.25,Pt),d(ke)}{let ke=bn(Ie.era,{size:20,sc:66,bg:"rgba(30,25,20,.78)"}),[Mt,Pt]=j(ge,-.6);ke.position.set(Mt,3.72,Pt),d(ke)}}else{let Ie=bn(re.label,{size:24,sc:62}),[ke,Mt]=j(ge,-.6);Ie.position.set(ke,4,Mt),d(Ie)}{let[Ie,ke]=j(ge,-.55);d(T(K(2.6,.12,1.1,.05),F("#e6dcc6"),Ie,.06,ke))}let Pe=new mt(K(2.4,3,1.6,.01),new Gt({visible:!1})),[Me,_e]=j(ge,-.8);Pe.position.set(Me,1.5,_e),Pe.userData.pick={kind:"door",id:re.id},d(Pe),ui.push(Pe),re.gx3=Me,re.gy3=_e}),N.forEach(re=>{re.userData.base==null&&(re.userData.base=re.opacity)}),d(q),Zc.push({grp:q,mats:N,axis:C.axis,line:C.line,a:C.a,b:C.b,op:1})});let Ue=new wi({color:13626111,transparent:!0,opacity:.22,roughness:.05,clearcoat:1,depthWrite:!1}),je=F("#8a5a2b"),he=F("#e8d3a8"),De=[],Be=.5,Qe=C=>{let{axis:B,line:O,a:N,b:z}=C,v=B=="z",A=l[C.key]||l[Object.keys(l)[0]],I=v?A.wr:A.wl,L=(ie,D)=>v?[ie,O+D]:[O+D,ie],G=(ie,D,Y,oe)=>v?K(ie,D,Y,oe):K(Y,D,ie,oe),ne=a.filter(ie=>ie.wall==C.wall&&Math.abs((ie.line||0)-O)<.01&&ie.p>N&&ie.p<z),J=[];ne.forEach(ie=>J.push({a:ie.p-1.15,b:ie.p+1.15,door:ie})),C.open.forEach(([ie,D])=>J.push({a:ie,b:D,open:1}));let q=ie=>J.some(D=>{let Y=D.door&&D.door.per?2.4:1.4;return ie>D.a-Y&&ie<D.b+Y});if(!C.cor)for(let ie=N+3.6;ie<z-1;ie+=3.2)q(ie)||J.push({a:ie-.85,b:ie+.85,win:1});J.sort((ie,D)=>ie.a-D.a),C.cuts=J;let j=(ie,D,Y,oe)=>{if(D-ie<.01)return;let de=(ie+D)/2,[xe,re]=L(de,-Be/2);d(T(G(D-ie,oe-Y,Be,.06),F(I),xe,(Y+oe)/2,re))},me=N-(C.wall=="R"&&!C.cor?Be:0);J.forEach(ie=>{j(me,ie.a,0,u),me=ie.b;let D=(ie.a+ie.b)/2,Y=ie.b-ie.a;if(ie.win){j(ie.a,ie.b,0,1),j(ie.a,ie.b,2.45,u);let oe=(de,xe,re,ge)=>{let[le,Pe]=L(D+re,-Be/2);d(T(G(de,xe,.14,.03),je,le,ge,Pe))};{let[de,xe]=L(D,-Be/2);d(T(v?new en(Y,1.45,.04):new en(.04,1.45,Y),Ue,de,1.72,xe,!1,!1,!1))}oe(Y,.1,0,1),oe(Y,.1,0,2.45),oe(.1,1.45,0,1.72),oe(.1,1.45,-Y/2+.05,1.72),oe(.1,1.45,Y/2-.05,1.72);{let[de,xe]=L(D,0);d(T(G(Y+.4,.1,.35,.04),he,de,1.02,xe))}De.push([B,D])}if(ie.open){j(ie.a,ie.b,2.9,u),wt=!0;let oe=de=>{let[xe,re]=L(D+de,-Be/2+.05);d(T(G(.45,3.05,Be+.35,.06),F("#e2d6b8"),xe,1.52,re))};oe(-Y/2+.15),oe(Y/2-.15);{let[de,xe]=L(D,-Be/2+.05);d(T(G(Y+.3,.35,Be+.4,.06),F("#e2d6b8"),de,2.95,xe))}if(wt=!1,A.title){let de=bn(A.title.replace(/^[^·]*·\s*/,""),{size:22,sc:66,bg:"rgba(90,55,25,.88)"}),[xe,re]=L(D,.3);de.position.set(xe,3.7,re),d(de)}}if(ie.door){let oe=ie.door;j(ie.a,ie.b,2.75,u),wt=!0;{let[le,Pe]=L(D,-Be/2+.1);d(T(G(2,2.7,.14,.05),F(oe.locked?"#7a7a80":"#4a2c14"),le,1.35,Pe))}let de=(le,Pe,Me,_e)=>{let[Ie,ke]=L(D+Me,-Be/2+.02);d(T(G(le,Pe,.28,.04),F("#e2d6b8"),Ie,_e,ke))};if(de(.2,2.9,-1.2,1.45),de(.2,2.9,1.2,1.45),de(2.6,.25,0,2.85),wt=!1,oe.per){let le=oe.per;{let Pe=bn(oe.label,{size:30,sc:58,bg:le.bg}),[Me,_e]=L(D,.4);Pe.position.set(Me,4.25,_e),d(Pe)}{let Pe=bn(le.era,{size:20,sc:66,bg:"rgba(30,25,20,.78)"}),[Me,_e]=L(D,.4);Pe.position.set(Me,3.72,_e),d(Pe)}{let[Pe,Me]=L(D,.02);d(T(G(2.7,.42,.12,.04),F(le.c),Pe,3.12,Me))}[-1,1].forEach((Pe,Me)=>{let _e=D+Pe*1.72;{let[pi,mi]=L(_e,.03);d(T(G(.92,1.95,.1,.04),F(le.c),pi,1.75,mi))}{let[pi,mi]=L(_e,.09);d(T(G(.76,1.79,.04,.02),F(oe.locked?"#e7e2da":"#fbf3df"),pi,1.75,mi))}let Ie=ci(le.em[Me],1),[ke,Mt]=L(_e,.4);Ie.position.set(ke,2.2,Mt),d(Ie);let Pt=ci(le.em[Me+2]||le.em[Me],.62),[Mn,Ai]=L(_e,.4);Pt.position.set(Mn,1.2,Ai),d(Pt)})}else{let le=bn(oe.label,{size:24,sc:62}),[Pe,Me]=L(D,.4);le.position.set(Pe,4,Me),d(le)}{let[le,Pe]=L(D,.55);d(T(G(2.6,.12,1.1,.05),F("#e6dcc6"),le,.06,Pe))}let xe=new mt(G(2.4,3,1.6,.01),new Gt({visible:!1})),[re,ge]=L(D,.8);xe.position.set(re,1.5,ge),xe.userData.pick={kind:"door",id:oe.id},d(xe),ui.push(xe),oe.gx3=re,oe.gy3=ge}}),j(me,z,0,u),ee(N-(C.wall=="R"&&!C.cor?Be:0),z,C.open).forEach(([ie,D])=>{let Y=D-ie;{let[oe,de]=L(ie+Y/2,.1);d(T(G(Y,.28,.2,.04),F("#6b4a24"),oe,.14,de))}{let[oe,de]=L(ie+Y/2,-Be/2);d(T(G(Y,.22,Be+.25,.06),F("#9a7a4a"),oe,u+.05,de))}})};h?F0(i,d,V,a,ui):M.forEach(Qe),wt=!0,(r||[]).forEach(C=>{let[B,O,N,z]=C,v=l[(s.find(A=>N<A.y)||s[0]).key];d(T(K(O-B,1.7,z-N,.1),F(v.wr),(B+O)/2,.85,(N+z)/2)),d(T(K(O-B+.12,.16,z-N+.12,.06),F(v.a),(B+O)/2,1.75,(N+z)/2))}),wt=!0;let Re=["#8aa7c7","#c79a6a","#7fae8a","#b46d6d","#a79ac7","#d9c27a"],We={roma:["\u{1F3DB}\uFE0F","\u{1F3FA}","\u{1F5FF}","\u2694\uFE0F","\u{1F33F}","\u{1F985}"],egitto:["\u{1F441}\uFE0F","\u{1F40D}","\u{1F985}","\u{1FAB2}","\u{1F53A}","\u{1F30A}"],assiri:["\u{1F981}","\u{1F402}","\u{1F3F9}","\u{1F3F0}","\u{1F333}","\u{1F4DA}"],cina:["\u{1F409}","\u{1F3FA}","\u{1F4DC}","\u{1F514}","\u{1F38B}","\u{1F3EF}"],han:["\u{1F3EF}","\u{1F40E}","\u{1F4DC}","\u{1F9ED}","\u{1F42B}","\u{1F3EE}"],indo:["\u{1F9F1}","\u{1F402}","\u{1F3FA}","\u{1F33E}","\u{1F418}","\u{1F4A7}"],vedica:["\u2638\uFE0F","\u{1FAB7}","\u{1F525}","\u{1F333}","\u{1F4FF}","\u{1F99A}"],maurya:["\u{1F981}","\u{1F418}","\u2638\uFE0F","\u{1F4DC}","\u{1F3EF}","\u{1F41A}"],hindukush:["\u{1F3D4}\uFE0F","\u{1FA99}","\u{1F5FF}","\u{1F451}","\u2638\uFE0F","\u{1F42A}"],babilonesi:["\u{1F981}","\u{1F409}","\u2696\uFE0F","\u{1F319}","\u2B50","\u{1F9F1}"],micenei:["\u{1F402}","\u{1F42C}","\u{1F981}","\u{1F3FA}","\u{1F434}","\u{1F338}"],fenici:["\u26F5","\u{1F41A}","\u{1F332}","\u{1F3FA}","\u{1F418}","\u{1F319}"],etruschi:["\u{1F3FA}","\u{1F406}","\u{1F347}","\u26A1","\u{1F3B6}","\u{1F43A}"],persia:["\u{1F451}","\u{1F3F9}","\u{1F525}","\u{1F981}","\u{1F339}","\u{1F40E}"],celti:["\u{1F9C2}","\u{1F6E1}\uFE0F","\u{1F451}","\u{1F33F}","\u26CF\uFE0F","\u{1F3FA}"],nok:["\u{1F3FA}","\u{1F33E}","\u2692\uFE0F","\u{1F451}","\u{1F53A}","\u{1F3F9}"],sciti:["\u{1F40E}","\u{1F3F9}","\u{1F947}","\u{1F98C}","\u{1F33E}","\u{1F6E1}\uFE0F"],sumeri:["\u{1F9F1}","\u{1F33E}","\u{1F402}","\u{1F319}","\u2B50","\u{1F3FA}"],preistoria:["\u{1F9B4}","\u{1F30B}","\u{1F33F}","\u{1F995}","\u{1FAA8}","\u{1F525}"],hall:["\u{1F5BC}\uFE0F","\u{1F304}","\u{1F3F0}","\u{1F3A8}","\u{1F4DC}","\u{1F333}"]},vt=(C,B,O,N,z=0)=>{C.position.set(B=="z"?O:z+.06,N,B=="z"?z+.06:O),B=="x"&&(C.rotation.y=Math.PI/2),B=="p"&&(C.rotation.y=0),d(C)};function Ve(C,B,O,N,z,v,A){let I=new ut,L=v?.9:1.5,G=v?.8:1.6;wt=!1,I.add(T(K(L+.2,G+.2,.12,.04),F("#b8801f"),0,0,0,!0,!0,!1)),I.add(T(new tn(L,G),F(N),0,0,.07,!1,!0,!1));let ne=ci(O,Math.min(L,G)*.8);if(ne.position.set(0,0,.2),I.add(ne),wt=!0,C=="p")I.position.set(B,1.2,A+.06);else{let J=A||0;I.position.set(C=="z"?B:J+.06,2,C=="z"?J+.06:B),C=="x"&&(I.rotation.y=Math.PI/2)}if(d(I),z){let J=new mt(new en(2,2.2,1.4),new Gt({visible:!1}));J.position.copy(I.position),J.userData.pick={kind:"obj",id:z.id},d(J),ui.push(J),Ws.push({id:z.id,wall:!0,x:I.position.x,y:I.position.y,z:I.position.z,axis:C})}}let nt=C=>o.filter(B=>B.k=="wall"&&B.wall==C.wall&&Math.abs((B.wl||0)-C.line)<.01&&B.p>C.a&&B.p<C.b);h||M.forEach(C=>nt(C).forEach(B=>Ve(C.axis,B.p,B.emoji,n=="egitto"?"#e9d9a6":n=="preistoria"?"#d8c7a3":n=="sumeri"?"#dcc6a0":"#d9c27a",B,!1,C.line))),h||M.forEach(C=>{let{axis:B,line:O,a:N,b:z}=C,v=B=="z",A=0;for(let I=N+2;I<z-1;I+=3.2,A++){if(C.cuts.some(J=>!J.win&&I>J.a-(J.door&&J.door.per?2.3:1)&&I<J.b+(J.door&&J.door.per?2.3:1))||nt(C).some(J=>Math.abs(J.p-I)<1.7))continue;let L=null,G=(A+(v?0:2)+(C.cor?1:0))%3,ne=n=="egitto"||n=="preistoria"||n=="sumeri";if(G==1){let J=new ut;J.add(T(new tn(1,2.4),new Wt({color:Ki(["#7b2d8e","#b3222f","#2a6fd6"][A%3]),gradientMap:sn,side:Yt}),0,0,0,!1,!0,!1)),J.add(T(K(1.1,.12,.1,.03),F("#d4a017"),0,1.2,0,!1,!1,!1)),vt(J,B,I,2.1,O)}else{let J=ce(C.key);J&&Ve(B,I,J,n=="egitto"?"#e9d9a6":n=="preistoria"?"#d8c7a3":n=="sumeri"?"#dcc6a0":Re[A%6],null,!1,O)}}}),o.filter(C=>C.k=="wall"&&C.wall=="P").forEach(C=>Ve("p",C.p,C.emoji,"#d9c27a",C,!0,C.po));let dt=[],Ae=(C,B,O=1,N)=>{let z=new ut;return z.position.set(C,0,B),N?z.scale.setScalar(.5*O):(z.add(T(new Fe(.42*O,.3*O,.7*O,14),F("#c4572f"),0,.35*O,0)),[[0,1.1,0,.55],[-.35,.9,.15,.4],[.38,.95,-.1,.42],[0,1.6,0,.38]].forEach(([v,A,I,L])=>z.add(T(new Fs(L*O,1),F("#3f9d3a"),v*O,A*O,I*O)))),d(z),z},we=(C,B)=>{let O=new ut;O.position.set(C,0,B),O.add(T(K(2.2,.2,.8,.06),F("#c28a4a"),0,.55,0)),O.add(T(K(2.2,.7,.14,.05),F("#a9733a"),0,.95,-.36)),[-.9,.9].forEach(N=>O.add(T(K(.14,.55,.7,.03),F("#4a3a2a"),N,.28,0))),d(O)},ye=new wi({color:13626111,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),Se={roma:"#7a4a22",egitto:"#b08a4a",sumeri:"#8a6a3a",assiri:"#5b4636",cina:"#7f1d1d",han:"#3b2a1a",indo:"#7c3a12",vedica:"#7c3a12",maurya:"#3b2a1a",hindukush:"#4a3a2a",babilonesi:"#5b4636",micenei:"#6b3a2a",fenici:"#5b3a2a",etruschi:"#6b3a22",persia:"#5a3d1a",sciti:"#6b4a1f",celti:"#4a3a22",nok:"#6b3a1a",preistoria:"#6b4a2a"}[n]||"#7a4a22",Ee={roma:"#d4a017",egitto:"#2a9d8f",sumeri:"#1e40af",assiri:"#0f766e",cina:"#d4a017",han:"#c9a15a",indo:"#d4a017",vedica:"#d4a017",maurya:"#c9a15a",hindukush:"#1d4e89",babilonesi:"#facc15",micenei:"#be123c",fenici:"#7e22ce",etruschi:"#c2622d",persia:"#c9a15a",sciti:"#d4a017",celti:"#166534",nok:"#c2622d",preistoria:"#c9a15a"}[n]||"#d4a017",$e=n=="cina"||n=="han"||n=="indo"||n=="vedica"||n=="maurya"||n=="hindukush"?["#c9a86a","#b7925a","#d9bf88","#a8844e"]:n=="egitto"||n=="sumeri"?["#d8c08a","#c9a86a","#e2cfa0","#b89a62"]:["#b3222f","#2a6fd6","#3f9d3a","#d4a017","#7b2d8e","#c2410c"],Oe=C=>{let B=7;for(let O of String(C||""))B=B*31+O.charCodeAt(0)>>>0;return B},Je=(C,B,O,N)=>{let z=ci(B,O);return z.position.set(0,N,0),C.add(z),z},it={},ft=(C,B,O)=>{if(!B||O=="\u{1F7E0}")return 0;it[C]=(it[C]||0)+1;let N=Oe(n)+it[C]*(C=="case"?2:1)+Oe(B)%2;return C=="case"?N%5:C=="plinth"?n=="preistoria"?[0,1,2,3][N%4]:N%3:N%4},k=(C,B,O,N,z,v)=>{let A=new ut;A.position.set(C,0,B);let I=ft(O,v,N);if(O=="case"&&I==1)A.add(T(K(1.66,2.6,.08,.02),F(Se),0,1.3,0)),[-1,1].forEach(L=>A.add(T(K(.08,2.7,.9,.03),F(Se),L*.85,1.35,0))),A.add(T(K(1.8,.12,.95,.04),F(Se),0,2.7,0)),[.45,1.15,1.85].forEach((L,G)=>{[1].forEach(ne=>{let J=-.72,q=0;for(;J<.66;){let j=.09+(Oe(v)>>q%8&3)*.03,me=.42+(Oe(v)>>(q+3)%9&3)*.06;A.add(T(K(j,me,.34,.02),F($e[(q+G+(ne>0?2:0))%$e.length]),J+j/2,L+me/2+.04,ne*.24,!1)),J+=j+.02,q++}})}),[.4,1.1,1.8,2.55].forEach(L=>A.add(T(K(1.6,.06,.86,.02),F(Ee),0,L,0,!1))),Je(A,N,1.1,3.25);else if(O=="case"&&I==2)A.add(T(K(1.8,.18,1.3,.05),F(Se),0,.85,0)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([L,G])=>A.add(T(K(.12,.8,.12,.03),F(Se),L*.78,.4,G*.52,!1))),A.add(T(K(1.7,.06,1.2,.02),F("#f1d9a8"),0,.97,0,!1)),A.add(T(K(1.7,.35,1.2,.04),ye,0,1.15,0,!1,!1,!1)),A.add(T(K(1.8,.05,1.3,.02),F(Ee),0,1.34,0,!1)),Je(A,N,1.1,1.85);else if(O=="case"&&I==3)A.add(T(new Fe(.8,.9,1,20),F(Se),0,.5,0)),A.add(T(new Fe(.86,.86,.1,20),F(Ee),0,1.03,0)),A.add(T(new Fe(.74,.74,1.3,20,1,!0),ye,0,1.75,0,!1,!1,!1)),A.add(T(new Fe(.8,.8,.1,20),F(Se),0,2.43,0,!1)),Je(A,N,1.1,1.7);else if(O=="case"&&I==4)A.add(T(K(1.6,1.1,1.1,.06),F(Se),0,.55,0)),[.25,.6,.95].forEach(L=>{A.add(T(K(1.42,.28,.04,.02),F(Se),0,L,.56,!1)),A.add(T(new At(.05,8,6),F(Ee),0,L,.6,!1)),A.add(T(K(1.42,.28,.04,.02),F(Se),0,L,-.56,!1)),A.add(T(new At(.05,8,6),F(Ee),0,L,-.6,!1))}),A.add(T(K(1.2,.9,.9,.06),ye,0,1.55,0,!1,!1,!1)),A.add(T(K(1.3,.08,1,.03),F(Ee),0,2.03,0,!1)),Je(A,N,1,1.55);else if(O=="plinth"&&I==1){A.add(T(K(1.2,.2,1.2,.04),F("#cfc6b3"),0,.1,0)),A.add(T(new Fe(.42,.48,1.1,16),F("#e2dac8"),0,.75,0));for(let L=0;L<8;L++){let G=L/8*Math.PI*2;A.add(T(new Fe(.04,.04,1.05,5),F("#cfc6b3"),Math.cos(G)*.45,.75,Math.sin(G)*.45,!1))}A.add(T(K(1.1,.2,1.1,.04),F("#cfc6b3"),0,1.4,0)),Je(A,N,1.7,2.35)}else if(O=="plinth"&&I==2)[[1.6,0],[1.25,.3],[.9,.6]].forEach(([L,G])=>A.add(T(K(L,.3,L,.05),F(G==.3?Se:"#d8cfbb"),0,G+.15,0))),A.add(T(K(1,.08,1,.03),F(Ee),0,.94,0,!1)),Je(A,N,1.7,1.95);else if(O=="plinth"&&I==3){let L=T(new Ds(.85,0),F("#8a8174"),0,.6,0);L.scale.set(1,.8,1),A.add(L),Je(A,N,1.7,2)}else if(O!="case"&&O!="plinth"&&I==1){[[-.4,.25],[.4,.25],[0,-.45]].forEach(([G,ne])=>{let J=T(new Fe(.05,.05,2.2,6),F(Se),G*.7,1.05,ne*.7,!1);J.rotation.z=-G*.18,J.rotation.x=ne*.22,A.add(J)});let L=T(K(1.3,1,.08,.03),F("#f6ecd2"),0,1.55,.12,!1);L.rotation.x=-.12,A.add(L),A.add(T(K(1.4,.08,.2,.02),F(Se),0,1.02,.2,!1)),Je(A,N,1.2,1.6)}else if(O!="case"&&O!="plinth"&&I==2)A.add(T(K(.9,.2,.9,.06),F("#5a4a38"),0,.1,0)),A.add(T(new Fe(.06,.06,2.6,8),F(Se),0,1.4,0)),A.add(T(new Fe(.04,.04,1.3,6),F(Ee),0,2.6,0,!1).rotateZ(Math.PI/2)),A.add(T(new tn(1.2,1.5),new Wt({color:Ki(Ee),gradientMap:sn,side:Yt}),0,1.85,.08,!1,!0,!1)),Je(A,N,1.1,1.9).position.z=.2;else if(O!="case"&&O!="plinth"&&I==3){A.add(T(K(1.4,.25,.8,.06),F("#8a8174"),0,.12,0)),A.add(T(K(1.1,2,.35,.12),F("#bdb3a2"),0,1.25,0));for(let L=0;L<5;L++)A.add(T(K(.8-L%2*.2,.05,.37,.01),F("#8a8174"),0,.55+L*.16,0,!1));Je(A,N,1.2,1.85).position.z=.3}else if(O=="case")if(A.add(T(K(1.5,1,1.5,.1),F("#7a4a22"),0,.5,0)),A.add(T(K(1.65,.14,1.65,.05),F("#f1d9a8"),0,1.02,0)),A.add(T(K(1.5,1.3,1.5,.1),ye,0,1.8,0,!1,!1,!1)),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([L,G])=>A.add(T(new Fe(.04,.04,1.3,6),F("#e2d6b8"),L*.74,1.8,G*.74,!1))),N=="\u{1F7E0}"){A.add(T(K(.5,.12,.5,.04),F("#2b2b2b"),0,1.15,0));let L=T(new Fs(.42,2),new wi({color:15899154,transparent:!0,opacity:.78,roughness:.15,clearcoat:1,emissive:5908992}),0,1.55,0,!1,!1,!1);L.scale.set(1.2,.85,1),A.add(L);let G=new ut;G.position.set(0,1.55,0),[[0,0,.13],[0,0,-.08]].forEach(([ne,J,q])=>G.add(T(new At(.09,8,6),F("#2a1a0a"),ne,J,q,!1,!1,!1))),[-1,1].forEach(ne=>{let J=T(new At(.1,8,6),F("#d8e8f0"),ne*.1,.04,0,!1,!1,!1);J.scale.set(1.2,.2,.7),G.add(J)}),A.add(G)}else{let L=ci(N,1.1);L.position.set(0,1.7,0),A.add(L)}else if(O=="plinth"){A.add(T(K(1.3,1.3,1.3,.1),F("#cfc6b3"),0,.65,0)),A.add(T(K(1.5,.14,1.5,.05),F("#e2dac8"),0,1.35,0));let L=ci(N,1.7);L.position.set(0,2.35,0),A.add(L)}else{A.add(T(K(.9,.2,.9,.06),F("#5a4a38"),0,.1,0)),A.add(T(new Fe(.07,.07,1.6,8),F("#6b5a45"),0,.9,0));let L=ci(N,1.7);L.position.set(0,2.1,0),A.add(L)}if(v&&(O=="case"&&(I==1||I==2||I==4)||O!="case"&&O!="plinth"&&I>0)){let L=y.find(G=>!G.hall&&C>=G.x0&&C<=G.x1&&B>=G.z0&&B<=G.z1);if(L){let G=(L.x0+L.x1)/2,ne=(L.z0+L.z1)/2,J=Math.min(C-L.x0,L.x1-C),q=Math.min(B-L.z0,L.z1-B),j=(L.x1-L.x0)*.46,me=(L.z1-L.z0)*.46,ie=Math.sign(G-C)||1,D=Math.sign(ne-B)||1,Y;J<j&&q<me?Y=Math.atan2(ie,D):J<=q?Y=Math.atan2(ie,0):Y=Math.atan2(0,D),A.rotation.y=Y}}return d(A),A};c.forEach(C=>{if(["trex","mammoth","eggs","camp","hut","trilithon","colli","ship","statue","colosseo","colossus","giza","anubis","chariot","abusimbel","faro","ziggurat","lamassu"].includes(C.k)){wt=!0,L0(C.k,C.gx,C.gy,d),wt=!1;return}if(C.k=="plant")C.emoji=="\u{1F333}"?(wt=!0,V(C.gx,C.gy,.8,0),wt=!1):Ae(C.gx,C.gy,1);else if(C.k=="bench")we(C.gx,C.gy);else if(C.k=="desk"){let B=new ut;if(B.position.set(C.gx,0,C.gy),B.add(T(K(1.4,1.15,1.5,.12),F("#a8672a"),0,.58,0)),B.add(T(K(1.5,.16,1.7,.07),F("#f1d9a8"),0,1.2,.03)),C.emoji){let O=ci(C.emoji,1.1);O.position.set(0,1.9,0),B.add(O);let N=bn("RECEPTION",{bg:"#2a6fd6",size:22});N.position.set(0,.65,1),B.add(N)}d(B)}else k(C.gx,C.gy,C.k,C.emoji,null,(C.emoji||"")+C.k+C.gx+","+C.gy)});let Ct=new Map;{let C=o.filter(N=>N.k!="wall"&&(N.k=="case"||N.k=="plinth")&&N.emoji!="\u{1F7E0}"),B=N=>y.find(z=>!z.hall&&z.room&&N.gx>=z.x0&&N.gx<=z.x1&&N.gy>=z.z0&&N.gy<=z.z1),O=N=>{let z=B(N);if(!z)return null;let v=Math.min(N.gx-z.x0,z.x1-N.gx),A=Math.min(N.gy-z.z0,z.z1-N.gy),I=z.x1-z.x0,L=z.z1-z.z0;return{r:z,ex:v,ez:A,corner:v<I*.46&&A<L*.46,tight:v<I*.3&&A<L*.3,wallX:v<I*.3,wallZ:A<L*.3}};C.forEach((N,z)=>{if(Ct.has(N.id))return;let v=O(N);if(!(!v||v.tight))for(let A of C.slice(z+1)){if(Ct.has(A.id))continue;let I=O(A);if(!I||I.tight||I.r!==v.r)continue;let L=Math.hypot(N.gx-A.gx,N.gy-A.gy);if(L<3.5||L>7.5)continue;let G=Math.abs(N.gx-A.gx)<.6&&v.wallX,ne=Math.abs(N.gy-A.gy)<.6&&v.wallZ;if(!(!G&&!ne)){{let J=v.r,q=(N.gx+A.gx)/2,j=(N.gy+A.gy)/2;if(ne?Math.abs(q-(J.x0+J.x1)/2)>(J.x1-J.x0)*.2:Math.abs(j-(J.z0+J.z1)/2)>(J.z1-J.z0)*.2)continue}if(!(Oe(N.id+A.id)%2)){Ct.set(N.id,{lead:1,a:N,b:A,alongX:ne}),Ct.set(A.id,{lead:0});break}}}})}let st=C=>{let{a:B,b:O,alongX:N}=C,z=(B.gx+O.gx)/2,v=(B.gy+O.gy)/2,A=Math.hypot(B.gx-O.gx,B.gy-O.gy)+1.8,I=new ut;I.position.set(z,0,v),N||(I.rotation.y=Math.PI/2),I.add(T(K(A,1,1.5,.08),F(Se),0,.5,0)),I.add(T(K(A+.15,.14,1.65,.05),F("#f1d9a8"),0,1.02,0)),I.add(T(K(A,1.3,1.5,.08),ye,0,1.8,0,!1,!1,!1)),I.add(T(K(A+.1,.1,1.6,.03),F(Ee),0,2.48,0,!1)),[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]].forEach(([L,G])=>I.add(T(new Fe(.04,.04,1.3,6),F("#e2d6b8"),L*(A/2-.03),1.8,G*.74,!1))),d(I)};o.filter(C=>C.k!="wall").forEach(C=>{let B=Ct.get(C.id),O;if(B){B.lead&&st(B),O=new ut,O.position.set(C.gx,0,C.gy);let z=ci(C.emoji,1.1);z.position.set(0,1.7,0),O.add(z),d(O)}else O=k(C.gx,C.gy,C.k,C.emoji,C.name,C.id);let N=new mt(new Fe(1.1,1.1,3,10),new Gt({visible:!1}));N.position.set(C.gx,1.5,C.gy),N.userData.pick={kind:"obj",id:C.id},d(N),ui.push(N),Ws.push({id:C.id,x:C.gx,y:0,z:C.gy})}),(i.signs||[]).forEach(C=>{let B=new ut;B.position.set(C.gx,0,C.gy),wt=!0,B.add(T(new Fe(.08,.1,1.1,8),F("#5a3d24"),0,.55,0)),B.add(T(K(.6,.08,.4,.03),F("#5a3d24"),0,.04,0));let O=T(K(1.1,.75,.08,.03),F("#6b4a24"),0,1.25,0);O.rotation.x=-.6,B.add(O),wt=!1;let N=new mt(new tn(.95,.6),new Gt({map:Zi(256,160,(v,A,I)=>{v.fillStyle="#f6ecd2",v.fillRect(0,0,A,I),v.fillStyle="#5a3d24",v.font="bold 30px Georgia,serif",v.textAlign="center",v.fillText(C.name,A/2,52,A-16),v.fillStyle="#8a6a4a";for(let L=0;L<4;L++)v.fillRect(30,78+L*18,A-60-(L==3?70:0),6)})}));N.position.set(0,1.25+.03,.05),N.rotation.x=-.6,N.translateZ(.05),B.add(N);let z=new mt(new Fe(.8,.8,2,8),new Gt({visible:!1}));z.position.y=1,z.userData.pick={kind:"sign",id:C.id},B.add(z),ui.push(z),d(B),Ws.push({id:C.id,x:C.gx,y:0,z:C.gy})}),wt=!1,I0(),i.npcs.forEach(C=>{let B=qc(C.look,C.name,C.lv?[C.lv,C.tier]:null);d(B.g),B.id=C.id,B.hy=C.hy||0,cl.set(C.id,B);let O=new mt(new Fe(.9,.9,3.2,8),new Gt({visible:!1}));O.position.y=1.6,O.userData.pick={kind:"npc",id:C.id},B.g.add(O),ui.push(O)}),qr=qc(i.hero.look,i.hero.name),d(qr.g),qr.id="hero",Ze.cam=Nt,hl=!0};var hl=!0;function L0(i,e,t,n){let s=new ut;s.position.set(e,0,t);let r=F(16183e3),a=()=>{s.add(T(K(3.6,.4,8.4,.12),F(9071162),0,.2,0)),s.add(T(K(3,.1,7.8,.05),F(11109709),0,.45,0))},o=(l,h,u,d,f=1,p=1,_=1)=>{let x=T(new At(l,12,9),r,h,u,d);return x.scale.set(f,p,_),s.add(x),x},c=(l,h)=>{let u=bn(l,{bg:"rgba(180,70,20,.9)",size:26});u.position.set(0,h,0),s.add(u)};if(i=="trex"){a();let l=new ut;l.rotation.y=-Math.PI/2,s.add(l);let h=(u,d,f,p)=>{let _=T(new At(u,12,9),r,d,f,p);l.add(_)};for(let u=0;u<14;u++)h(.2-u*.004,-3.2+u*.42,2.7+Math.sin(u*.35)*.25-(u>9?(u-9)*.12:0),0);for(let u=0;u<8;u++){let d=Math.sin(u/7*Math.PI)*.95+.4,f=T(new Ft(d,.07,6,14,Math.PI),r,-1.4+u*.42,2.7,0);f.rotation.z=Math.PI,f.rotation.y=Math.PI/2,f.scale.set(1,1,.7),l.add(f)}for(let u=0;u<10;u++)h(.2-u*.014,-3.5-u*.36,2.6-u*.18,0);for(let u=0;u<8;u++)h(.22-u*.012,1.5+u*.28,2.7+u*.22,0);l.add(T(K(1.3,.62,.7,.18),r,4.1,5.1,0)),l.add(T(K(1.1,.2,.6,.06),r,4.2,4.72,0));for(let u=0;u<6;u++)l.add(T(new Qt(.06,.16,6),F(16777215),3.75+u*.18,4.78,.22).rotateX(Math.PI));[.7,-.7].forEach(u=>{l.add(T(new hn(.22,1.3,6,10),r,0,1.3,u).rotateZ(.25)),l.add(T(new hn(.16,.9,6,10),r,-.5,.9,u).rotateZ(-.4)),l.add(T(K(.9,.14,.4,.05),r,.1,.55,u))}),[.35,-.35].forEach(u=>l.add(T(new hn(.06,.35,4,6),r,2.3,3.2,u).rotateZ(-.9))),c("\u{1F996} Tirannosauro",6.6)}else if(i=="mammoth"){a();let l=new ut;l.rotation.y=-Math.PI/2,s.add(l);let h=(u,d,f,p,_=1,x=1,g=1)=>{let y=T(new At(u,12,9),r,d,f,p);y.scale.set(_,x,g),l.add(y)};for(let u=0;u<12;u++)h(.22,-2.4+u*.42,3.6+Math.sin(u/11*Math.PI)*.5,0);for(let u=0;u<8;u++){let d=1+Math.sin(u/7*Math.PI)*.3,f=T(new Ft(d,.08,6,14,Math.PI),r,-1.5+u*.42,3.7,0);f.rotation.z=Math.PI,f.rotation.y=Math.PI/2,f.scale.set(1,1,.8),l.add(f)}[[-2,.8],[-2,-.8],[2,.8],[2,-.8]].forEach(([u,d])=>{l.add(T(new hn(.24,2.4,6,10),r,u,1.75,d))}),l.add(T(new At(.8,14,10),r,3.1,4,0)),h(.4,3.6,3.2,0,1,1.5,1),[.45,-.45].forEach(u=>{let d=T(new Ft(1.1,.12,8,16,Math.PI*1.1),F(16775400),4.2,2.6,u);d.rotation.z=-1.1,l.add(d)}),c("\u{1F9A3} Mammut lanoso",6.6)}else if(i=="eggs"){s.add(T(new Fe(1.7,1.9,.5,18),F(10123850),0,.25,0)),s.add(T(new Ft(1.5,.32,8,20),F(13214042),0,.55,0).rotateX(Math.PI/2)),[[0,0,1.1],[.75,.35,.95],[-.7,.4,.95],[.15,-.8,.95]].forEach(([l,h,u])=>{let d=T(new At(.55*u,16,12),F(15721416),l,.5+.75*u,h);d.scale.set(1,1.35,1),s.add(d)});for(let l=0;l<6;l++){let h=T(new At(.07,6,5),F(9071178),Math.sin(l)*.4,1.6+Math.cos(l*2)*.4,.5);s.add(h)}c("\u{1F95A} Uova di dinosauro",3.6)}else if(i=="camp"){s.add(T(new Fe(2.6,2.6,.08,24),F(10191974),0,.04,0));for(let u=0;u<10;u++){let d=u/10*Math.PI*2;s.add(T(new Ds(.28),F(8221800),Math.cos(d)*1.1,.2,Math.sin(d)*1.1))}[0,1.2,2.4].forEach(u=>{let d=T(new Fe(.12,.12,1.4,8),F(7029795),0,.3,0);d.rotation.z=Math.PI/2,d.rotation.y=u,s.add(d)});let l=T(new Qt(.5,1.2,10),new Gt({color:16747039}),0,.9,0,!1,!1,!1),h=T(new Qt(.3,.8,10),new Gt({color:16769126}),0,.8,0,!1,!1,!1);l.userData.dyn=h.userData.dyn=1,s.add(l,h),jc.push(l,h),[[-1.9,1.4],[1.9,-1.2]].forEach(([u,d])=>s.add(T(K(1.2,.35,.6,.12),F(9071162),u,.18,d))),c("\u{1F525} Il fuoco dei primi uomini",3.6)}else if(i=="hut"){s.add(T(new Fe(2.4,2.5,1.8,20),F(11569754),0,.9,0)),s.add(T(new Qt(3,2.2,20),F(14201946),0,2.9,0)),s.add(T(K(1,1.5,.3,.1),F(3810324),0,.75,2.35));for(let l=0;l<12;l++){let h=l/12*Math.PI*2;s.add(T(new Fe(.08,.1,1.9,6),F(7029795),Math.cos(h)*2.45,.95,Math.sin(h)*2.45))}for(let l=0;l<8;l++)s.add(T(new Fe(.03,.03,.9,4),F(14266954),2.9+Math.sin(l)*.4,.45,-1.5+l*.4));c("\u{1F6D6} Capanna del villaggio",5.2)}else if(i=="trilithon"){let l=F(10130828);[-1.8,1.8].forEach(h=>s.add(T(K(1.2,3.6,1.2,.15),l,h,1.8,0))),s.add(T(K(5,.9,1.3,.15),l,0,4.05,0)),s.add(T(K(.9,2.6,.9,.2),l,3.3,1.3,-.6)),s.add(T(K(6.6,.15,2.4,.05),F(9154672),0,.07,0,!1,!0)),c("\u{1F5FF} Menhir e megaliti",5.4)}else if(i=="colli"){s.add(T(new Fe(3.3,3.5,.7,32),F(9071162),0,.35,0)),s.add(T(new Fe(3.15,3.15,.12,32),F(10469236),0,.76,0));{let l=new Is([[-2,-2.4],[-2.75,-1.2],[-2.45,0],[-2.8,1.1],[-2.1,2.3]].map(([u,d])=>new H(u,0,d))),h=new mt(new br(l,24,.28,6),F(5218265));h.position.y=.82,h.scale.y=.25,s.add(h),s.add((u=>(u.scale.set(1.6,.4,.8),u))(T(new At(.22,8,6),F(10469236),-2.5,.85,.2)))}[[-1.4,-1.2,.8],[-.2,-1.9,.7],[1.2,-1.6,.75],[1.8,-.2,.7],[1.2,1.4,.8],[-.3,1.5,.7],[-1.6,.4,.85]].forEach(([l,h,u],d)=>{let f=T(new At(u,14,10),F(d%2?8364890:9220198),l,.8,h);f.scale.set(1,.55,1),s.add(f)});for(let l=0;l<28;l++){let h=l/28*Math.PI*2;s.add(T(K(.5,.32,.18,.03),F(14273456),Math.cos(h)*2.85,1,Math.sin(h)*2.85).rotateY(-h+Math.PI/2))}{let l=new ut;l.position.set(-1.6,1.25,.4),l.add(T(K(.7,.12,.5,.03),F(15853260),0,0,0));for(let h=0;h<4;h++)l.add(T(new Fe(.04,.04,.35,6),F(15853260),-.27+h*.18,.22,.2));l.add(T(new Qt(.5,.22,4),F(11882542),0,.5,0).rotateY(Math.PI/4)),s.add(l)}c("\u{1F3DB}\uFE0F Plastico dei sette colli",3.4)}else if(i=="ship"){let l=F(8014370),h=F(5911573);s.add(T(K(2.4,.4,6.6,.1),F(7035460),0,.2,0));let u=T(K(1.6,1,5.6,.4),l,0,1,0);s.add(u),s.add(T(new Qt(.55,1.3,4),F(12100170),0,.75,3.35).rotateX(Math.PI/2)),s.add(T(K(1.3,.12,5,.04),F(12884572),0,1.55,0));for(let d=0;d<9;d++)[-1,1].forEach(f=>s.add(T(new Fe(.03,.03,1.4,4),h,f*1.15,1.05,-2+d*.5).rotateZ(f*.9)));s.add(T(new Fe(.07,.07,3,6),h,0,3,-.4)),s.add(T(K(2.2,1.5,.05,.02),F(15326400),0,3.4,-.35));{let d=T(K(.4,.06,1.6,.02),h,0,2.2,2.2);d.rotation.x=-.6,s.add(d)}c("\u26F5 Quinquereme con il corvo",4.8)}else if(i=="statue"){s.add(T(K(1.6,1.4,1.6,.08),F(15261644),0,.7,0)),s.add(T(K(1.8,.16,1.8,.05),F(14011058),0,1.45,0));let l=F(15986662);s.add(T(new Fe(.35,.55,1.7,12),l,0,2.4,0)),s.add(T(new At(.42,12,10),l,0,3.35,0)),s.add(T(new At(.24,10,8),l,0,3.95,0));{let h=T(new Fe(.09,.09,.8,6),l,.42,3.35,.25);h.rotation.x=-1.1,h.rotation.z=-.3,s.add(h)}{let h=T(new Ft(.42,.08,6,14,Math.PI),l,0,3.1,0);h.rotation.z=.6,s.add(h)}c("\u{1F5E3}\uFE0F Statua di un oratore",5)}else if(i=="colosseo"){s.add(T(new Fe(3,3.2,.6,32),F(9071162),0,.3,0));let l=F(15127464),h=F(10126434);for(let u=0;u<3;u++){let d=T(new Fe(2.5,2.5,.55,40,1,!0),l,0,.9+u*.55,0);d.scale.set(1,1,.82),d.material.side=Yt,s.add(d);for(let f=0;f<20;f++){let p=f/20*Math.PI*2,_=T(K(.22,.32,.05,.05),h,Math.cos(p)*2.52,.88+u*.55,Math.sin(p)*2.52*.82);_.rotation.y=-p+Math.PI/2,s.add(_)}}s.add((u=>(u.scale.set(1,1,.7),u))(T(new Fe(1.4,1.4,.05,28),F(14270602),0,.65,0))),c("\u{1F3DF}\uFE0F Plastico del Colosseo",3.6)}else if(i=="colossus"){let l=F(15789023);s.add(T(K(2.4,.9,2.4,.1),F(14011058),-1.2,.45,0)),s.add(T(K(1.8,.7,1.8,.1),F(14011058),1.7,.35,.4));let h=T(new At(1.05,16,12),l,-1.2,2,0);h.scale.set(.85,1.15,.9),s.add(h),s.add(T(new At(1,16,10,0,Math.PI*2,0,Math.PI*.45),F(14735558),-1.2,2.35,-.05)),[-.35,.35].forEach(u=>s.add(T(new At(.14,8,6),F(3815994),-1.2+u,2.2,.85))),s.add(T(K(.18,.4,.2,.05),l,-1.2,1.9,.95));{let u=new ut;u.position.set(1.7,.7,.4),u.add(T(K(.9,.5,1,.15),l,0,.25,0));for(let d=0;d<4;d++)u.add(T(new Fe(.11,.11,d==1?1.4:.9,8),l,-.33+d*.22,d==1?1.1:.7,.3));s.add(u)}c("\u{1F5FF} Il colosso di Costantino",4.2)}else if(i=="lamassu"){s.add(T(K(5.6,.4,3.2,.15),F(9071162),0,.2,0)),s.add(T(K(5.2,.1,2.8,.05),F(13616816),0,.45,0));let l=F(14273970),h=F(12167816),u=F(5917236);s.add(T(K(3.4,1.5,1.2,.25),l,-.1,2,0)),[[-1.3,.5],[-1.3,-.5],[1.2,.5],[1.2,-.5],[1.75,.2]].forEach(([d,f])=>s.add(T(K(.42,1.3,.42,.08),l,d,1,f))),s.add(T(K(1,1.3,1,.2),l,1.8,3,0)),s.add(T(K(.75,.9,.9,.12),u,2.2,2.55,0)),s.add(T(new Fe(.55,.6,.65,14),h,1.8,3.95,0)),s.add(T(new Fe(.6,.6,.1,14),F(13934615),1.8,4.3,0)),[-.45,.45].forEach(d=>{let f=T(K(2.6,1.4,.12,.05),h,-.6,3.25,d*1.25);f.rotation.z=.32,s.add(f);for(let p=0;p<4;p++){let _=T(K(2.3-p*.35,.12,.14,.02),F(10259564),-.6-p*.06,2.75+p*.32,d*1.3);_.rotation.z=.32,s.add(_)}}),s.add(T(K(.6,.25,.25,.05),u,-1.95,1.85,0)),c("\u{1F402} Il toro alato (lamassu)",5)}else if(i=="ziggurat"){s.add(T(K(6.2,.4,6.2,.15),F(9071162),0,.2,0)),s.add(T(K(5.8,.1,5.8,.05),F(14205578),0,.45,0));let l=F(13214314),h=F(11831893),u=F(3104680);s.add(T(K(4.6,.9,3.8,.08),l,0,.95,.2)),s.add(T(K(3.2,.7,2.6,.08),h,0,1.75,0)),s.add(T(K(2,.6,1.6,.08),l,0,2.4,-.15)),s.add(T(K(1,.55,.8,.06),u,0,2.95,-.2)),s.add(T(K(.6,.12,1.8,.03),F(10122816),0,1.4,2.05).rotateX(-.55)),[-1.6,1.6].forEach(d=>s.add(T(K(.45,.12,1.4,.03),F(10122816),d,1.25,2).rotateX(-.6)));for(let d=0;d<7;d++)s.add(T(K(.08,.85,.06,.02),F(9071162),-2+d*.66,.95,2.12));c("\u{1F9F1} La ziggurat di Ur",3.6)}else if(i=="giza"){s.add(T(K(6.2,.4,6.2,.15),F(9071162),0,.2,0)),s.add(T(K(5.8,.1,5.8,.05),F(15190410),0,.45,0));let l=F(14729082),h=F(13214556);[[-1.2,-1.1,1.55,2.5,l],[1,.2,1.4,2.3,h],[2,1.9,.75,1.2,l]].forEach(([u,d,f,p,_])=>{let x=T(new Qt(f,p,4),_,u,.5+p/2,d);x.rotation.y=Math.PI/4,s.add(x)});{let u=new ut;u.position.set(-1.6,.5,1.9),u.add(T(K(.5,.35,1.3,.12),l,0,.2,0)),u.add(T(K(.42,.5,.42,.1),l,0,.55,-.55)),u.add(T(K(.6,.32,.12,.04),F(4026288),0,.68,-.5)),s.add(u)}c("\u{1F53A} Le piramidi di Giza",3.6)}else if(i=="anubis"){let l=F(13934615),h=F(1842204);s.add(T(K(2,1.2,3,.06),l,0,.6,0)),s.add(T(K(2.1,.12,3.1,.04),F(3811856),0,1.25,0));for(let f=0;f<5;f++)s.add(T(K(2.02,.08,.12,.02),F(2783884),0,.6,-1.2+f*.6));let u=T(new At(.55,14,10),h,0,1.75,.25);u.scale.set(.75,.75,1.5),s.add(u),s.add(T(new Fe(.18,.22,.7,8),h,0,2.15,-.45));let d=T(new At(.26,12,9),h,0,2.55,-.55);s.add(d);{let f=T(new Qt(.12,.45,8),h,0,2.5,-.85);f.rotation.x=-Math.PI/2,s.add(f)}[-.12,.12].forEach(f=>s.add(T(new Qt(.08,.35,6),h,f,2.88,-.5))),[-.25,.25].forEach(f=>s.add(T(K(.14,.12,.7,.04),h,f,1.42,-.5))),s.add(T(new Ft(.2,.04,6,12),l,0,2.2,-.5).rotateX(Math.PI/2)),c("\u{1F415} Anubi, guardiano delle tombe",3.6)}else if(i=="chariot"){s.add(T(K(4.4,.3,3,.1),F(9071162),0,.15,0));let l=F(9132587),h=F(13934615);[-.75,.75].forEach(u=>{let d=T(new Ft(.6,.07,8,18),l,.4,.9,u);s.add(d);for(let f=0;f<6;f++){let p=T(new Fe(.03,.03,1.2,4),l,.4,.9,u);p.rotation.z=f*Math.PI/6,s.add(p)}}),s.add(T(new Fe(.05,.05,1.7,6),l,.4,.9,0).rotateX(Math.PI/2)),s.add(T(K(.9,.12,1.2,.03),l,.4,1,0)),s.add(T(K(.1,.7,1.2,.03),h,0,1.4,0)),[-.58,.58].forEach(u=>s.add(T(K(.8,.6,.06,.02),h,.4,1.35,u)));{let u=T(new Fe(.05,.05,2.4,6),l,-1.1,1,0);u.rotation.z=Math.PI/2-.12,s.add(u)}s.add(T(K(.1,.1,1.6,.03),l,-2.2,1.15,0)),s.add(T(new Fe(.03,.03,1.4,4),l,.75,1.9,.4).rotateZ(.3)),c("\u{1F3F9} Carro da guerra egizio",3)}else if(i=="abusimbel"){let l=F(14267002),h=F(12160853);s.add(T(K(3,.5,2.6,.1),h,0,.25,0)),s.add(T(K(2.2,2,1.4,.08),l,0,1.5,.5)),s.add(T(K(1.5,.9,1.2,.08),l,0,1,-.55)),[-.35,.35].forEach(u=>s.add(T(K(.4,1,.4,.06),l,u,.95,-1.05))),s.add(T(new Fe(.55,.7,1.5,12),l,0,2.9,.25)),s.add(T(new At(.42,14,10),l,0,3.95,.2));{let u=T(new Qt(.62,.9,4),F(4026288),0,4.05,.3);u.rotation.y=Math.PI/4,u.scale.set(1,1,.7),s.add(u)}s.add(T(K(.5,.42,.1,.03),F(14729082),0,3.9,-.2)),s.add(T(K(.18,.55,.12,.03),h,0,3.45,-.15)),[-.62,.62].forEach(u=>s.add(T(K(.3,.25,1,.05),l,u,2.25,-.2))),c("\u{1F451} Ramses II ad Abu Simbel",5.2)}else if(i=="faro"){let l=F(15787728),h=F(13218954);s.add(T(K(3.2,.4,3.2,.1),F(3112895),0,.2,0)),s.add(T(K(2.4,.3,2.4,.08),h,0,.55,0)),s.add(T(K(1.6,2.2,1.6,.06),l,0,1.8,0));for(let u=0;u<3;u++)[-.81,.81].forEach(d=>s.add(T(K(.18,.26,.04,.02),F(4864554),0,1.2+u*.6,d)));s.add(T(new Fe(.62,.72,1.5,8),l,0,3.65,0)),s.add(T(new Fe(.4,.45,.8,16),l,0,4.8,0)),s.add(T(new At(.28,12,9),new Gt({color:16753978}),0,5.4,0)),s.add(T(K(1.7,.12,1.7,.03),h,0,2.95,0)),c("\u{1F525} Il Faro di Alessandria",6.2)}n(s)}var jc=[];function F0(i,e,t,n,s){let{NX:r,NY:a}=i;wt=!1;let o=F("#4a4d55"),c=F("#cfc9ba");e(T(new tn(r+60,a),new Wt({color:14209214,gradientMap:sn}),r/2,.01,a/2,!1,!0).rotateX(-Math.PI/2));let l=Zi(256,256,(M,E,R)=>{M.fillStyle="#ddd6c4",M.fillRect(0,0,E,R),M.fillStyle="#d1c9b5",M.fillRect(0,0,128,128),M.fillRect(128,128,128,128),M.strokeStyle="rgba(90,70,40,.2)",M.lineWidth=2,M.strokeRect(0,0,128,128),M.strokeRect(128,0,128,128),M.strokeRect(0,128,128,128),M.strokeRect(128,128,128,128)},[r/2,11/2]);e(T(new tn(r,11),new Wt({map:l,gradientMap:sn}),r/2,.02,5.5,!1,!0).rotateX(-Math.PI/2)),e(T(K(r+80,.08,5,.02),o,r/2,.04,13.5,!1,!0)),e(T(K(r+80,.1,1,.02),c,r/2,.05,11.5,!1,!0));for(let M=-30;M<r+30;M+=2.4)e(T(K(1.2,.09,.14,.02),F("#f2d64b"),M,.09,13.5,!1,!1));wt=!0;let h=7.4,u=14,d=-4,f=r+4,p=F("#e3d9c3");e(T(K(f-d,h,u,.1),p,(d+f)/2,h/2,-u/2)),e(T(K(f-d+.6,.5,u+.6,.08),F("#b8a98a"),(d+f)/2,h+.1,-u/2)),[-1,1].forEach(M=>{let E=T(K(f-d+.8,.4,u/2+1.2,.06),F("#b9553d"),(d+f)/2,h+1.7,-u/2+M*(u/4)*0+M*3.4);E.rotation.x=M*.42,e(E)});for(let M=d+2;M<f-1;M+=3.4)Math.abs(M-6)<2.2||(e(T(K(1.7,2.3,.16,.05),F("#8a5a2b"),M,3.6,.04)),e(T(new en(1.4,2,.08),F("#9bc3e0"),M,3.6,.1,!1,!1,!1)));[-1.5,-4.5,-7.5].forEach(M=>e(T(K(.16,2.3,1.7,.05),F("#8a5a2b"),f+.04,3.6,M)));let _=n.find(M=>M.wall=="R");if(_){e(T(K(2.2,3.4,.3,.05),F("#4a2c14"),_.p,1.7,.1)),e(T(K(2.8,.3,.5,.05),F("#e2d6b8"),_.p,3.5,.15)),[-1.3,1.3].forEach(R=>e(T(K(.3,3.5,.5,.05),F("#e2d6b8"),_.p+R,1.75,.15))),[[2.2,.5],[1.7,.9],[1.2,1.3]].forEach(([R,S],m)=>e(T(K(3.4,.3+.3*(2-m),R,.04),F("#e6dece"),_.p,.15+.15*(2-m),R/2)));let M=bn(_.label,{size:22});M.position.set(_.p,4.6,1.2),e(M);let E=new mt(new en(3,3.4,2.4),new Gt({visible:!1}));E.position.set(_.p,1.7,1.2),E.userData.pick={kind:"door",id:_.id},e(E),s.push(E),_.gx3=_.p,_.gy3=.8}let x=Zi(512,96,(M,E,R)=>{M.fillStyle="#5a3f1f",M.fillRect(0,0,E,R),M.fillStyle="#1f5b3a",M.fillRect(8,8,E-16,R-16),M.strokeStyle="#f1c40f",M.lineWidth=4,M.strokeRect(14,14,E-28,R-28),M.fillStyle="#f6d860",M.font="bold 46px Georgia,serif",M.textAlign="center",M.textBaseline="middle",M.fillText("MUSEO DELLA STORIA",E/2,R/2+3)});e(T(new en(8,1.5,.25),new Wt({map:x,gradientMap:sn}),6,h+1.6,.5)),[-3.4,3.4].forEach(M=>e(T(K(.18,1.2,.18,.03),F("#4a3a2a"),6+M,h+.6,.4)));let g=F("#cfc7b6");for(let M=0;M<11;M+=.7)e(T(K(.3,.7,.8,.05),g,.1,.35,M+.4)),e(T(K(.3,.7,.8,.05),g,r-.1,.35,M+.4));for(let M=0;M<r;M+=.7)(M<5.2||M>8.8)&&e(T(K(.8,.7,.3,.05),g,M+.4,.35,11.1));[0,3.5,7,10.5].forEach(M=>{e(T(K(.6,1.3,.6,.06),F("#d8d0c0"),.1,.65,M+.2)),e(T(K(.6,1.3,.6,.06),F("#d8d0c0"),r-.1,.65,M+.2))}),[0,2.8,5.4,8.6,11.2,13.9].forEach(M=>e(T(K(.6,1.3,.6,.06),F("#d8d0c0"),M,.65,11.1)));let y=(M,E,R,S,m,w)=>{let U=new ut;U.position.set(M,0,E),U.add(T(K(R,S,2.2,.3),F(m),0,S/2+.6,0)),U.add(T(new en(R*.8,S*.35,2.24),F("#bfe3f7"),0,S*.62+.6,0,!1,!1,!1)),[-R*.32,R*.32].forEach(P=>[-1.1,1.1].forEach(V=>{let X=T(new Fe(.55,.55,.35,14),F("#222"),P,.55,V);X.rotation.x=Math.PI/2,U.add(X)})),w&&U.add(T(K(.8,.3,.5,.05),F("#fff8c0"),0,S+.9,0)),e(U)};y(5,12.4,7.5,2.6,"#f5c542"),y(11,14.8,4.2,1.5,"#f1d12e",1),wt=!0,[[1.5,4],[r-1.5,4],[1.5,9.5],[r-1.5,9.5]].forEach(([M,E])=>t(M,E,.6)),wt=!1}var Wv=new H(-1,0,-1).normalize();Ze.project=function(i,e,t){ol.set(i,t||0,e).project(fi);let n=Bn.getBoundingClientRect();return[(ol.x*.5+.5)*n.width,(-ol.y*.5+.5)*n.height,ol.z]};var Yc=new Ir,gd=new ve,N0=new mn(new H(0,1,0),0);Ze.pick=function(i,e){let t=Bn.getBoundingClientRect();gd.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height*2-1)),Yc.setFromCamera(gd,fi);let n=Yc.intersectObjects(ui,!1),s=null;n.length&&(s=n[0].object.userData.pick);let r=new H,a=Yc.ray.intersectPlane(N0,r)?[r.x,r.z]:null;return{ent:s,ground:a}};var fn={acc:0,n:0,low:0};function Kc(i){Ze.q=i;let e=Math.min(devicePixelRatio||1,i>=2?2:i==1?1.5:1);Jt.setPixelRatio(e),Ze.resize(),Jt.shadowMap.enabled=i>=1,Sn.castShadow=i>=1,On.traverse(t=>{t.material&&t.material.needsUpdate!==void 0&&(t.material.needsUpdate=!0)}),ul.visible=i>=1}Ze.setQ=Kc;Ze.frame=function(i,e){if(!Ze.ok||!Ze.room)return;let t=i.t;if(fn.acc+=e,fn.n++,fn.n>=90&&Ze.auto!==!1){let o=fn.acc/fn.n;fn.acc=0,fn.n=0,o>.026&&Ze.q>0?(fn.low++,fn.low>=1&&(Kc(Ze.q-1),fn.low=0)):o<.0175&&Ze.q<(Ze.mobile?1:2)&&Ze.up!==!1&&(fn.ok=(fn.ok||0)+1,fn.ok>=4&&(Kc(Ze.q+1),fn.ok=0,Ze.up=!1))}let n=(o,c,l)=>{o.g.position.set(c.gx,0,c.gy);let u=(c.face!=null?c.face:o.g.rotation.y)-o.g.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),o.g.rotation.y+=u*Math.min(1,e*10);let d=c.mv?Math.sin(t*10+o.ph)*.7:0,f=!!c.wave;o.legs[0].rotation.x=d,o.legs[1].rotation.x=-d,o.arms[0].rotation.x=-d*1.1,o.arms[0].rotation.z=.12+Math.sin(t*1.5+o.ph)*.03,o.arms[1].rotation.x=d*1.1,o.arms[1].rotation.z=-.12-Math.sin(t*1.5+o.ph)*.03,f&&!c.mv&&(o.arms[1].rotation.x=0,o.arms[1].rotation.z=-2.5+Math.sin(t*9)*.35),o.up.position.y=c.mv?Math.abs(Math.sin(t*10+o.ph))*.1:Math.sin(t*2+o.ph)*.02,o.up.rotation.z=c.mv?Math.sin(t*10+o.ph)*.05:0,o.head.rotation.y=f?Math.sin(t*2)*.15:Math.sin(t*.7+o.ph)*.12,l||(c.marker!==o.mkE&&(o.mkE=c.marker,c.marker?(o.mk.material.map=Kr(c.marker),o.mk.material.needsUpdate=!0,o.mk.visible=!0):o.mk.visible=!1),o.mk.visible&&(o.mk.position.y=4.3+Math.sin(t*3+o.ph)*.12))};if(i.npcs.forEach(o=>{let c=cl.get(o.id);c&&n(c,o,!1)}),n(qr,i.hero,!0),Tn.visible=!1,i.hl){let o=Ws.find(l=>l.id==i.hl),c=cl.get(i.hl);o&&!o.wall?(Tn.position.set(o.x,.05,o.z),Tn.visible=!0,Tn.scale.setScalar(1+Math.sin(t*5)*.08)):c&&(Tn.position.set(c.g.position.x,.05,c.g.position.z),Tn.visible=!0,Tn.scale.setScalar(.8+Math.sin(t*5)*.06))}jc.forEach((o,c)=>{o.scale.set(1,1+Math.sin(t*9+c)*.18,1),o.rotation.y=t*2});{let o=i.hero.gx,c=i.hero.gy;Zc.forEach(l=>{let h=l.axis=="z"?o:c,u=l.axis=="z"?c:o,f=h>l.a-2&&h<l.b+2&&u<l.line+.4&&u>l.line-6.5?.16:1;Math.abs(l.op-f)>.005&&(l.op+=(f-l.op)*Math.min(1,e*8),l.mats.forEach(p=>{p.opacity=l.op*p.userData.base,p.depthWrite=l.op>.95&&p.userData.base>.9}),l.grp.traverse(p=>{p.isMesh&&p.userData.cs==null&&(p.userData.cs=p.castShadow),p.isMesh&&(p.castShadow=p.userData.cs&&l.op>.5)}))})}let s=i.hero;if(hl)Nt.x=s.gx,Nt.z=s.gy,hl=!1;else{let o=Math.min(1,e*4);Nt.x+=(s.gx-Nt.x)*o,Nt.z+=(s.gy-Nt.z)*o}let r=fi.aspect,a=Nt.zoom*(r<1?1.25/Math.max(.62,r)*.78+.2:1);fi.position.set(Nt.x+20*a,22*a,Nt.z+20*a),fi.lookAt(Nt.x,1.2,Nt.z),Sn.position.set(Nt.x-14,26,Nt.z-8),Sn.target.position.set(Nt.x,0,Nt.z),Jt.render(On,fi)};Ze.snap=()=>{hl=!0};Ze.where=i=>{let e=Ws.find(t=>t.id==i);return e?[e.x,e.y,e.z]:null};Ze.gl=()=>Jt&&Jt.info;Ze.zoom=i=>(Nt.zoom=Math.max(.45,Math.min(1.6,Nt.zoom*i)),Nt.zoom);Ze.setZoom=i=>{Nt.zoom=Math.max(.45,Math.min(1.6,+i||1))};var Vs=null,qi=null,ll=null,Jc=new Map;Ze.portrait=(i,e)=>{let t=JSON.stringify(i)+(e||"");if(Jc.has(t))return Jc.get(t);try{if(!Vs){let r=document.createElement("canvas");r.width=360,r.height=420,Vs=new Yr({canvas:r,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Vs.setClearColor(0,0),Vs.outputColorSpace=Vt,qi=new ys,qi.add(new Ns(16777215,12166538,1.7));let a=new Qi(16777215,1.9);a.position.set(3,5,6),qi.add(a);let o=new Qi(16773336,.8);o.position.set(-4,3,-2),qi.add(o),ll=new $t(30,360/420,.1,50)}let n=qc(i,"",null).g;n.traverse(r=>{r.isSprite&&(r.visible=!1),r.isMesh&&r.material&&r.material.transparent&&r.geometry.type=="CircleGeometry"&&(r.visible=!1)}),n.rotation.y=e=="r"?.45:-.45,qi.add(n),ll.position.set(0,1.7,6.6),ll.lookAt(0,1.28,0),Vs.render(qi,ll);let s=Vs.domElement.toDataURL("image/png");return qi.remove(n),Jc.set(t,s),s}catch(n){return console.warn("portrait",n),null}};Ze.scene=()=>On;window.W3D=Ze;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
