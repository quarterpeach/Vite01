(function(){const H=document.createElement("link").relList;if(H&&H.supports&&H.supports("modulepreload"))return;for(const z of document.querySelectorAll('link[rel="modulepreload"]'))s(z);new MutationObserver(z=>{for(const x of z)if(x.type==="childList")for(const K of x.addedNodes)K.tagName==="LINK"&&K.rel==="modulepreload"&&s(K)}).observe(document,{childList:!0,subtree:!0});function A(z){const x={};return z.integrity&&(x.integrity=z.integrity),z.referrerPolicy&&(x.referrerPolicy=z.referrerPolicy),z.crossOrigin==="use-credentials"?x.credentials="include":z.crossOrigin==="anonymous"?x.credentials="omit":x.credentials="same-origin",x}function s(z){if(z.ep)return;z.ep=!0;const x=A(z);fetch(z.href,x)}})();var Jc={exports:{}},Ma={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fh;function xX(){if(Fh)return Ma;Fh=1;var $=Symbol.for("react.transitional.element"),H=Symbol.for("react.fragment");function A(s,z,x){var K=null;if(x!==void 0&&(K=""+x),z.key!==void 0&&(K=""+z.key),"key"in z){x={};for(var dn in z)dn!=="key"&&(x[dn]=z[dn])}else x=z;return z=x.ref,{$$typeof:$,type:s,key:K,ref:z!==void 0?z:null,props:x}}return Ma.Fragment=H,Ma.jsx=A,Ma.jsxs=A,Ma}var Ph;function BX(){return Ph||(Ph=1,Jc.exports=xX()),Jc.exports}var yn=BX(),Ic={exports:{}},L={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n$;function LX(){if(n$)return L;n$=1;var $=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),x=Symbol.for("react.consumer"),K=Symbol.for("react.context"),dn=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),E=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),cn=Symbol.iterator;function _n(f){return f===null||typeof f!="object"?null:(f=cn&&f[cn]||f["@@iterator"],typeof f=="function"?f:null)}var Rn={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},wn=Object.assign,$t={};function Yn(f,m,b){this.props=f,this.context=m,this.refs=$t,this.updater=b||Rn}Yn.prototype.isReactComponent={},Yn.prototype.setState=function(f,m){if(typeof f!="object"&&typeof f!="function"&&f!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,f,m,"setState")},Yn.prototype.forceUpdate=function(f){this.updater.enqueueForceUpdate(this,f,"forceUpdate")};function $l(){}$l.prototype=Yn.prototype;function Ut(f,m,b){this.props=f,this.context=m,this.refs=$t,this.updater=b||Rn}var Hn=Ut.prototype=new $l;Hn.constructor=Ut,wn(Hn,Yn.prototype),Hn.isPureReactComponent=!0;var st=Array.isArray,J={H:null,A:null,T:null,S:null,V:null},jn=Object.prototype.hasOwnProperty;function Vn(f,m,b,U,N,I){return b=I.ref,{$$typeof:$,type:f,key:m,ref:b!==void 0?b:null,props:I}}function Kn(f,m){return Vn(f.type,m,void 0,void 0,void 0,f.props)}function Ot(f){return typeof f=="object"&&f!==null&&f.$$typeof===$}function zl(f){var m={"=":"=0",":":"=2"};return"$"+f.replace(/[=:]/g,function(b){return m[b]})}var St=/\/+/g;function Dn(f,m){return typeof f=="object"&&f!==null&&f.key!=null?zl(""+f.key):m.toString(36)}function sl(){}function Xl(f){switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:switch(typeof f.status=="string"?f.then(sl,sl):(f.status="pending",f.then(function(m){f.status==="pending"&&(f.status="fulfilled",f.value=m)},function(m){f.status==="pending"&&(f.status="rejected",f.reason=m)})),f.status){case"fulfilled":return f.value;case"rejected":throw f.reason}}throw f}function Tn(f,m,b,U,N){var I=typeof f;(I==="undefined"||I==="boolean")&&(f=null);var B=!1;if(f===null)B=!0;else switch(I){case"bigint":case"string":case"number":B=!0;break;case"object":switch(f.$$typeof){case $:case H:B=!0;break;case p:return B=f._init,Tn(B(f._payload),m,b,U,N)}}if(B)return N=N(f),B=U===""?"."+Dn(f,0):U,st(N)?(b="",B!=null&&(b=B.replace(St,"$&/")+"/"),Tn(N,m,b,"",function(Lt){return Lt})):N!=null&&(Ot(N)&&(N=Kn(N,b+(N.key==null||f&&f.key===N.key?"":(""+N.key).replace(St,"$&/")+"/")+B)),m.push(N)),1;B=0;var Qn=U===""?".":U+":";if(st(f))for(var fn=0;fn<f.length;fn++)U=f[fn],I=Qn+Dn(U,fn),B+=Tn(U,m,b,I,N);else if(fn=_n(f),typeof fn=="function")for(f=fn.call(f),fn=0;!(U=f.next()).done;)U=U.value,I=Qn+Dn(U,fn++),B+=Tn(U,m,b,I,N);else if(I==="object"){if(typeof f.then=="function")return Tn(Xl(f),m,b,U,N);throw m=String(f),Error("Objects are not valid as a React child (found: "+(m==="[object Object]"?"object with keys {"+Object.keys(f).join(", ")+"}":m)+"). If you meant to render a collection of children, use an array instead.")}return B}function v(f,m,b){if(f==null)return f;var U=[],N=0;return Tn(f,U,"","",function(I){return m.call(b,I,N++)}),U}function S(f){if(f._status===-1){var m=f._result;m=m(),m.then(function(b){(f._status===0||f._status===-1)&&(f._status=1,f._result=b)},function(b){(f._status===0||f._status===-1)&&(f._status=2,f._result=b)}),f._status===-1&&(f._status=0,f._result=m)}if(f._status===1)return f._result.default;throw f._result}var Z=typeof reportError=="function"?reportError:function(f){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var m=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof f=="object"&&f!==null&&typeof f.message=="string"?String(f.message):String(f),error:f});if(!window.dispatchEvent(m))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",f);return}console.error(f)};function un(){}return L.Children={map:v,forEach:function(f,m,b){v(f,function(){m.apply(this,arguments)},b)},count:function(f){var m=0;return v(f,function(){m++}),m},toArray:function(f){return v(f,function(m){return m})||[]},only:function(f){if(!Ot(f))throw Error("React.Children.only expected to receive a single React element child.");return f}},L.Component=Yn,L.Fragment=A,L.Profiler=z,L.PureComponent=Ut,L.StrictMode=s,L.Suspense=D,L.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=J,L.__COMPILER_RUNTIME={__proto__:null,c:function(f){return J.H.useMemoCache(f)}},L.cache=function(f){return function(){return f.apply(null,arguments)}},L.cloneElement=function(f,m,b){if(f==null)throw Error("The argument must be a React element, but you passed "+f+".");var U=wn({},f.props),N=f.key,I=void 0;if(m!=null)for(B in m.ref!==void 0&&(I=void 0),m.key!==void 0&&(N=""+m.key),m)!jn.call(m,B)||B==="key"||B==="__self"||B==="__source"||B==="ref"&&m.ref===void 0||(U[B]=m[B]);var B=arguments.length-2;if(B===1)U.children=b;else if(1<B){for(var Qn=Array(B),fn=0;fn<B;fn++)Qn[fn]=arguments[fn+2];U.children=Qn}return Vn(f.type,N,void 0,void 0,I,U)},L.createContext=function(f){return f={$$typeof:K,_currentValue:f,_currentValue2:f,_threadCount:0,Provider:null,Consumer:null},f.Provider=f,f.Consumer={$$typeof:x,_context:f},f},L.createElement=function(f,m,b){var U,N={},I=null;if(m!=null)for(U in m.key!==void 0&&(I=""+m.key),m)jn.call(m,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(N[U]=m[U]);var B=arguments.length-2;if(B===1)N.children=b;else if(1<B){for(var Qn=Array(B),fn=0;fn<B;fn++)Qn[fn]=arguments[fn+2];N.children=Qn}if(f&&f.defaultProps)for(U in B=f.defaultProps,B)N[U]===void 0&&(N[U]=B[U]);return Vn(f,I,void 0,void 0,null,N)},L.createRef=function(){return{current:null}},L.forwardRef=function(f){return{$$typeof:dn,render:f}},L.isValidElement=Ot,L.lazy=function(f){return{$$typeof:p,_payload:{_status:-1,_result:f},_init:S}},L.memo=function(f,m){return{$$typeof:E,type:f,compare:m===void 0?null:m}},L.startTransition=function(f){var m=J.T,b={};J.T=b;try{var U=f(),N=J.S;N!==null&&N(b,U),typeof U=="object"&&U!==null&&typeof U.then=="function"&&U.then(un,Z)}catch(I){Z(I)}finally{J.T=m}},L.unstable_useCacheRefresh=function(){return J.H.useCacheRefresh()},L.use=function(f){return J.H.use(f)},L.useActionState=function(f,m,b){return J.H.useActionState(f,m,b)},L.useCallback=function(f,m){return J.H.useCallback(f,m)},L.useContext=function(f){return J.H.useContext(f)},L.useDebugValue=function(){},L.useDeferredValue=function(f,m){return J.H.useDeferredValue(f,m)},L.useEffect=function(f,m,b){var U=J.H;if(typeof b=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return U.useEffect(f,m)},L.useId=function(){return J.H.useId()},L.useImperativeHandle=function(f,m,b){return J.H.useImperativeHandle(f,m,b)},L.useInsertionEffect=function(f,m){return J.H.useInsertionEffect(f,m)},L.useLayoutEffect=function(f,m){return J.H.useLayoutEffect(f,m)},L.useMemo=function(f,m){return J.H.useMemo(f,m)},L.useOptimistic=function(f,m){return J.H.useOptimistic(f,m)},L.useReducer=function(f,m,b){return J.H.useReducer(f,m,b)},L.useRef=function(f){return J.H.useRef(f)},L.useState=function(f){return J.H.useState(f)},L.useSyncExternalStore=function(f,m,b){return J.H.useSyncExternalStore(f,m,b)},L.useTransition=function(){return J.H.useTransition()},L.version="19.1.1",L}var t$;function ui(){return t$||(t$=1,Ic.exports=LX()),Ic.exports}var ti=ui(),Wc={exports:{}},Oa={},kc={exports:{}},Fc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l$;function qX(){return l$||(l$=1,(function($){function H(v,S){var Z=v.length;v.push(S);n:for(;0<Z;){var un=Z-1>>>1,f=v[un];if(0<z(f,S))v[un]=S,v[Z]=f,Z=un;else break n}}function A(v){return v.length===0?null:v[0]}function s(v){if(v.length===0)return null;var S=v[0],Z=v.pop();if(Z!==S){v[0]=Z;n:for(var un=0,f=v.length,m=f>>>1;un<m;){var b=2*(un+1)-1,U=v[b],N=b+1,I=v[N];if(0>z(U,Z))N<f&&0>z(I,U)?(v[un]=I,v[N]=Z,un=N):(v[un]=U,v[b]=Z,un=b);else if(N<f&&0>z(I,Z))v[un]=I,v[N]=Z,un=N;else break n}}return S}function z(v,S){var Z=v.sortIndex-S.sortIndex;return Z!==0?Z:v.id-S.id}if($.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var x=performance;$.unstable_now=function(){return x.now()}}else{var K=Date,dn=K.now();$.unstable_now=function(){return K.now()-dn}}var D=[],E=[],p=1,cn=null,_n=3,Rn=!1,wn=!1,$t=!1,Yn=!1,$l=typeof setTimeout=="function"?setTimeout:null,Ut=typeof clearTimeout=="function"?clearTimeout:null,Hn=typeof setImmediate<"u"?setImmediate:null;function st(v){for(var S=A(E);S!==null;){if(S.callback===null)s(E);else if(S.startTime<=v)s(E),S.sortIndex=S.expirationTime,H(D,S);else break;S=A(E)}}function J(v){if($t=!1,st(v),!wn)if(A(D)!==null)wn=!0,jn||(jn=!0,Dn());else{var S=A(E);S!==null&&Tn(J,S.startTime-v)}}var jn=!1,Vn=-1,Kn=5,Ot=-1;function zl(){return Yn?!0:!($.unstable_now()-Ot<Kn)}function St(){if(Yn=!1,jn){var v=$.unstable_now();Ot=v;var S=!0;try{n:{wn=!1,$t&&($t=!1,Ut(Vn),Vn=-1),Rn=!0;var Z=_n;try{t:{for(st(v),cn=A(D);cn!==null&&!(cn.expirationTime>v&&zl());){var un=cn.callback;if(typeof un=="function"){cn.callback=null,_n=cn.priorityLevel;var f=un(cn.expirationTime<=v);if(v=$.unstable_now(),typeof f=="function"){cn.callback=f,st(v),S=!0;break t}cn===A(D)&&s(D),st(v)}else s(D);cn=A(D)}if(cn!==null)S=!0;else{var m=A(E);m!==null&&Tn(J,m.startTime-v),S=!1}}break n}finally{cn=null,_n=Z,Rn=!1}S=void 0}}finally{S?Dn():jn=!1}}}var Dn;if(typeof Hn=="function")Dn=function(){Hn(St)};else if(typeof MessageChannel<"u"){var sl=new MessageChannel,Xl=sl.port2;sl.port1.onmessage=St,Dn=function(){Xl.postMessage(null)}}else Dn=function(){$l(St,0)};function Tn(v,S){Vn=$l(function(){v($.unstable_now())},S)}$.unstable_IdlePriority=5,$.unstable_ImmediatePriority=1,$.unstable_LowPriority=4,$.unstable_NormalPriority=3,$.unstable_Profiling=null,$.unstable_UserBlockingPriority=2,$.unstable_cancelCallback=function(v){v.callback=null},$.unstable_forceFrameRate=function(v){0>v||125<v?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kn=0<v?Math.floor(1e3/v):5},$.unstable_getCurrentPriorityLevel=function(){return _n},$.unstable_next=function(v){switch(_n){case 1:case 2:case 3:var S=3;break;default:S=_n}var Z=_n;_n=S;try{return v()}finally{_n=Z}},$.unstable_requestPaint=function(){Yn=!0},$.unstable_runWithPriority=function(v,S){switch(v){case 1:case 2:case 3:case 4:case 5:break;default:v=3}var Z=_n;_n=v;try{return S()}finally{_n=Z}},$.unstable_scheduleCallback=function(v,S,Z){var un=$.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?un+Z:un):Z=un,v){case 1:var f=-1;break;case 2:f=250;break;case 5:f=1073741823;break;case 4:f=1e4;break;default:f=5e3}return f=Z+f,v={id:p++,callback:S,priorityLevel:v,startTime:Z,expirationTime:f,sortIndex:-1},Z>un?(v.sortIndex=Z,H(E,v),A(D)===null&&v===A(E)&&($t?(Ut(Vn),Vn=-1):$t=!0,Tn(J,Z-un))):(v.sortIndex=f,H(D,v),wn||Rn||(wn=!0,jn||(jn=!0,Dn()))),v},$.unstable_shouldYield=zl,$.unstable_wrapCallback=function(v){var S=_n;return function(){var Z=_n;_n=S;try{return v.apply(this,arguments)}finally{_n=Z}}}})(Fc)),Fc}var u$;function GX(){return u$||(u$=1,kc.exports=qX()),kc.exports}var Pc={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a$;function jX(){if(a$)return Nn;a$=1;var $=ui();function H(D){var E="https://react.dev/errors/"+D;if(1<arguments.length){E+="?args[]="+encodeURIComponent(arguments[1]);for(var p=2;p<arguments.length;p++)E+="&args[]="+encodeURIComponent(arguments[p])}return"Minified React error #"+D+"; visit "+E+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function A(){}var s={d:{f:A,r:function(){throw Error(H(522))},D:A,C:A,L:A,m:A,X:A,S:A,M:A},p:0,findDOMNode:null},z=Symbol.for("react.portal");function x(D,E,p){var cn=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:cn==null?null:""+cn,children:D,containerInfo:E,implementation:p}}var K=$.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function dn(D,E){if(D==="font")return"";if(typeof E=="string")return E==="use-credentials"?E:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Nn.createPortal=function(D,E){var p=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!E||E.nodeType!==1&&E.nodeType!==9&&E.nodeType!==11)throw Error(H(299));return x(D,E,null,p)},Nn.flushSync=function(D){var E=K.T,p=s.p;try{if(K.T=null,s.p=2,D)return D()}finally{K.T=E,s.p=p,s.d.f()}},Nn.preconnect=function(D,E){typeof D=="string"&&(E?(E=E.crossOrigin,E=typeof E=="string"?E==="use-credentials"?E:"":void 0):E=null,s.d.C(D,E))},Nn.prefetchDNS=function(D){typeof D=="string"&&s.d.D(D)},Nn.preinit=function(D,E){if(typeof D=="string"&&E&&typeof E.as=="string"){var p=E.as,cn=dn(p,E.crossOrigin),_n=typeof E.integrity=="string"?E.integrity:void 0,Rn=typeof E.fetchPriority=="string"?E.fetchPriority:void 0;p==="style"?s.d.S(D,typeof E.precedence=="string"?E.precedence:void 0,{crossOrigin:cn,integrity:_n,fetchPriority:Rn}):p==="script"&&s.d.X(D,{crossOrigin:cn,integrity:_n,fetchPriority:Rn,nonce:typeof E.nonce=="string"?E.nonce:void 0})}},Nn.preinitModule=function(D,E){if(typeof D=="string")if(typeof E=="object"&&E!==null){if(E.as==null||E.as==="script"){var p=dn(E.as,E.crossOrigin);s.d.M(D,{crossOrigin:p,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0})}}else E==null&&s.d.M(D)},Nn.preload=function(D,E){if(typeof D=="string"&&typeof E=="object"&&E!==null&&typeof E.as=="string"){var p=E.as,cn=dn(p,E.crossOrigin);s.d.L(D,p,{crossOrigin:cn,integrity:typeof E.integrity=="string"?E.integrity:void 0,nonce:typeof E.nonce=="string"?E.nonce:void 0,type:typeof E.type=="string"?E.type:void 0,fetchPriority:typeof E.fetchPriority=="string"?E.fetchPriority:void 0,referrerPolicy:typeof E.referrerPolicy=="string"?E.referrerPolicy:void 0,imageSrcSet:typeof E.imageSrcSet=="string"?E.imageSrcSet:void 0,imageSizes:typeof E.imageSizes=="string"?E.imageSizes:void 0,media:typeof E.media=="string"?E.media:void 0})}},Nn.preloadModule=function(D,E){if(typeof D=="string")if(E){var p=dn(E.as,E.crossOrigin);s.d.m(D,{as:typeof E.as=="string"&&E.as!=="script"?E.as:void 0,crossOrigin:p,integrity:typeof E.integrity=="string"?E.integrity:void 0})}else s.d.m(D)},Nn.requestFormReset=function(D){s.d.r(D)},Nn.unstable_batchedUpdates=function(D,E){return D(E)},Nn.useFormState=function(D,E,p){return K.H.useFormState(D,E,p)},Nn.useFormStatus=function(){return K.H.useHostTransitionStatus()},Nn.version="19.1.1",Nn}var _$;function VX(){if(_$)return Pc.exports;_$=1;function $(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($)}catch(H){console.error(H)}}return $(),Pc.exports=jX(),Pc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e$;function KX(){if(e$)return Oa;e$=1;var $=GX(),H=ui(),A=VX();function s(n){var t="https://react.dev/errors/"+n;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+n+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function z(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function x(n){var t=n,l=n;if(n.alternate)for(;t.return;)t=t.return;else{n=t;do t=n,(t.flags&4098)!==0&&(l=t.return),n=t.return;while(n)}return t.tag===3?l:null}function K(n){if(n.tag===13){var t=n.memoizedState;if(t===null&&(n=n.alternate,n!==null&&(t=n.memoizedState)),t!==null)return t.dehydrated}return null}function dn(n){if(x(n)!==n)throw Error(s(188))}function D(n){var t=n.alternate;if(!t){if(t=x(n),t===null)throw Error(s(188));return t!==n?null:n}for(var l=n,u=t;;){var a=l.return;if(a===null)break;var _=a.alternate;if(_===null){if(u=a.return,u!==null){l=u;continue}break}if(a.child===_.child){for(_=a.child;_;){if(_===l)return dn(a),n;if(_===u)return dn(a),t;_=_.sibling}throw Error(s(188))}if(l.return!==u.return)l=a,u=_;else{for(var e=!1,c=a.child;c;){if(c===l){e=!0,l=a,u=_;break}if(c===u){e=!0,u=a,l=_;break}c=c.sibling}if(!e){for(c=_.child;c;){if(c===l){e=!0,l=_,u=a;break}if(c===u){e=!0,u=_,l=a;break}c=c.sibling}if(!e)throw Error(s(189))}}if(l.alternate!==u)throw Error(s(190))}if(l.tag!==3)throw Error(s(188));return l.stateNode.current===l?n:t}function E(n){var t=n.tag;if(t===5||t===26||t===27||t===6)return n;for(n=n.child;n!==null;){if(t=E(n),t!==null)return t;n=n.sibling}return null}var p=Object.assign,cn=Symbol.for("react.element"),_n=Symbol.for("react.transitional.element"),Rn=Symbol.for("react.portal"),wn=Symbol.for("react.fragment"),$t=Symbol.for("react.strict_mode"),Yn=Symbol.for("react.profiler"),$l=Symbol.for("react.provider"),Ut=Symbol.for("react.consumer"),Hn=Symbol.for("react.context"),st=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),jn=Symbol.for("react.suspense_list"),Vn=Symbol.for("react.memo"),Kn=Symbol.for("react.lazy"),Ot=Symbol.for("react.activity"),zl=Symbol.for("react.memo_cache_sentinel"),St=Symbol.iterator;function Dn(n){return n===null||typeof n!="object"?null:(n=St&&n[St]||n["@@iterator"],typeof n=="function"?n:null)}var sl=Symbol.for("react.client.reference");function Xl(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===sl?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case wn:return"Fragment";case Yn:return"Profiler";case $t:return"StrictMode";case J:return"Suspense";case jn:return"SuspenseList";case Ot:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case Rn:return"Portal";case Hn:return(n.displayName||"Context")+".Provider";case Ut:return(n._context.displayName||"Context")+".Consumer";case st:var t=n.render;return n=n.displayName,n||(n=t.displayName||t.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Vn:return t=n.displayName||null,t!==null?t:Xl(n.type)||"Memo";case Kn:t=n._payload,n=n._init;try{return Xl(n(t))}catch{}}return null}var Tn=Array.isArray,v=H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,S=A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},un=[],f=-1;function m(n){return{current:n}}function b(n){0>f||(n.current=un[f],un[f]=null,f--)}function U(n,t){f++,un[f]=n.current,n.current=t}var N=m(null),I=m(null),B=m(null),Qn=m(null);function fn(n,t){switch(U(B,t),U(I,n),U(N,null),t.nodeType){case 9:case 11:n=(n=t.documentElement)&&(n=n.namespaceURI)?bh(n):0;break;default:if(n=t.tagName,t=t.namespaceURI)t=bh(t),n=Ch(t,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}b(N),U(N,n)}function Lt(){b(N),b(I),b(B)}function z_(n){n.memoizedState!==null&&U(Qn,n);var t=N.current,l=Ch(t,n.type);t!==l&&(U(I,n),U(N,l))}function ga(n){I.current===n&&(b(N),b(I)),Qn.current===n&&(b(Qn),ha._currentValue=Z)}var N_=Object.prototype.hasOwnProperty,R_=$.unstable_scheduleCallback,w_=$.unstable_cancelCallback,O$=$.unstable_shouldYield,g$=$.unstable_requestPaint,gt=$.unstable_now,v$=$.unstable_getCurrentPriorityLevel,ai=$.unstable_ImmediatePriority,_i=$.unstable_UserBlockingPriority,va=$.unstable_NormalPriority,y$=$.unstable_LowPriority,ei=$.unstable_IdlePriority,d$=$.log,m$=$.unstable_setDisableYieldValue,vu=null,Jn=null;function qt(n){if(typeof d$=="function"&&m$(n),Jn&&typeof Jn.setStrictMode=="function")try{Jn.setStrictMode(vu,n)}catch{}}var In=Math.clz32?Math.clz32:S$,E$=Math.log,U$=Math.LN2;function S$(n){return n>>>=0,n===0?32:31-(E$(n)/U$|0)|0}var ya=256,da=4194304;function rl(n){var t=n&42;if(t!==0)return t;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function ma(n,t,l){var u=n.pendingLanes;if(u===0)return 0;var a=0,_=n.suspendedLanes,e=n.pingedLanes;n=n.warmLanes;var c=u&134217727;return c!==0?(u=c&~_,u!==0?a=rl(u):(e&=c,e!==0?a=rl(e):l||(l=c&~n,l!==0&&(a=rl(l))))):(c=u&~_,c!==0?a=rl(c):e!==0?a=rl(e):l||(l=u&~n,l!==0&&(a=rl(l)))),a===0?0:t!==0&&t!==a&&(t&_)===0&&(_=a&-a,l=t&-t,_>=l||_===32&&(l&4194048)!==0)?t:a}function yu(n,t){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&t)===0}function b$(n,t){switch(n){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ci(){var n=ya;return ya<<=1,(ya&4194048)===0&&(ya=256),n}function ii(){var n=da;return da<<=1,(da&62914560)===0&&(da=4194304),n}function Z_(n){for(var t=[],l=0;31>l;l++)t.push(n);return t}function du(n,t){n.pendingLanes|=t,t!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function C$(n,t,l,u,a,_){var e=n.pendingLanes;n.pendingLanes=l,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=l,n.entangledLanes&=l,n.errorRecoveryDisabledLanes&=l,n.shellSuspendCounter=0;var c=n.entanglements,i=n.expirationTimes,r=n.hiddenUpdates;for(l=e&~l;0<l;){var g=31-In(l),d=1<<g;c[g]=0,i[g]=-1;var M=r[g];if(M!==null)for(r[g]=null,g=0;g<M.length;g++){var O=M[g];O!==null&&(O.lane&=-536870913)}l&=~d}u!==0&&fi(n,u,0),_!==0&&a===0&&n.tag!==0&&(n.suspendedLanes|=_&~(e&~t))}function fi(n,t,l){n.pendingLanes|=t,n.suspendedLanes&=~t;var u=31-In(t);n.entangledLanes|=t,n.entanglements[u]=n.entanglements[u]|1073741824|l&4194090}function oi(n,t){var l=n.entangledLanes|=t;for(n=n.entanglements;l;){var u=31-In(l),a=1<<u;a&t|n[u]&t&&(n[u]|=t),l&=~a}}function Y_(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function x_(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function hi(){var n=S.p;return n!==0?n:(n=window.event,n===void 0?32:Kh(n.type))}function A$(n,t){var l=S.p;try{return S.p=n,t()}finally{S.p=l}}var Gt=Math.random().toString(36).slice(2),pn="__reactFiber$"+Gt,xn="__reactProps$"+Gt,Nl="__reactContainer$"+Gt,B_="__reactEvents$"+Gt,H$="__reactListeners$"+Gt,D$="__reactHandles$"+Gt,$i="__reactResources$"+Gt,mu="__reactMarker$"+Gt;function L_(n){delete n[pn],delete n[xn],delete n[B_],delete n[H$],delete n[D$]}function Rl(n){var t=n[pn];if(t)return t;for(var l=n.parentNode;l;){if(t=l[Nl]||l[pn]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(n=Th(n);n!==null;){if(l=n[pn])return l;n=Th(n)}return t}n=l,l=n.parentNode}return null}function wl(n){if(n=n[pn]||n[Nl]){var t=n.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return n}return null}function Eu(n){var t=n.tag;if(t===5||t===26||t===27||t===6)return n.stateNode;throw Error(s(33))}function Zl(n){var t=n[$i];return t||(t=n[$i]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function mn(n){n[mu]=!0}var si=new Set,Xi={};function Ml(n,t){Yl(n,t),Yl(n+"Capture",t)}function Yl(n,t){for(Xi[n]=t,n=0;n<t.length;n++)si.add(t[n])}var T$=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ri={},Mi={};function p$(n){return N_.call(Mi,n)?!0:N_.call(ri,n)?!1:T$.test(n)?Mi[n]=!0:(ri[n]=!0,!1)}function Ea(n,t,l){if(p$(t))if(l===null)n.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":n.removeAttribute(t);return;case"boolean":var u=t.toLowerCase().slice(0,5);if(u!=="data-"&&u!=="aria-"){n.removeAttribute(t);return}}n.setAttribute(t,""+l)}}function Ua(n,t,l){if(l===null)n.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttribute(t,""+l)}}function bt(n,t,l,u){if(u===null)n.removeAttribute(l);else{switch(typeof u){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(l);return}n.setAttributeNS(t,l,""+u)}}var q_,Oi;function xl(n){if(q_===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);q_=t&&t[1]||"",Oi=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+q_+n+Oi}var G_=!1;function j_(n,t){if(!n||G_)return"";G_=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var u={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(O){var M=O}Reflect.construct(n,[],d)}else{try{d.call()}catch(O){M=O}n.call(d.prototype)}}else{try{throw Error()}catch(O){M=O}(d=n())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(O){if(O&&M&&typeof O.stack=="string")return[O.stack,M.stack]}return[null,null]}};u.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(u.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var _=u.DetermineComponentFrameRoot(),e=_[0],c=_[1];if(e&&c){var i=e.split(`
`),r=c.split(`
`);for(a=u=0;u<i.length&&!i[u].includes("DetermineComponentFrameRoot");)u++;for(;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;if(u===i.length||a===r.length)for(u=i.length-1,a=r.length-1;1<=u&&0<=a&&i[u]!==r[a];)a--;for(;1<=u&&0<=a;u--,a--)if(i[u]!==r[a]){if(u!==1||a!==1)do if(u--,a--,0>a||i[u]!==r[a]){var g=`
`+i[u].replace(" at new "," at ");return n.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",n.displayName)),g}while(1<=u&&0<=a);break}}}finally{G_=!1,Error.prepareStackTrace=l}return(l=n?n.displayName||n.name:"")?xl(l):""}function z$(n){switch(n.tag){case 26:case 27:case 5:return xl(n.type);case 16:return xl("Lazy");case 13:return xl("Suspense");case 19:return xl("SuspenseList");case 0:case 15:return j_(n.type,!1);case 11:return j_(n.type.render,!1);case 1:return j_(n.type,!0);case 31:return xl("Activity");default:return""}}function gi(n){try{var t="";do t+=z$(n),n=n.return;while(n);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function ut(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function vi(n){var t=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function N$(n){var t=vi(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,t),u=""+n[t];if(!n.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,_=l.set;return Object.defineProperty(n,t,{configurable:!0,get:function(){return a.call(this)},set:function(e){u=""+e,_.call(this,e)}}),Object.defineProperty(n,t,{enumerable:l.enumerable}),{getValue:function(){return u},setValue:function(e){u=""+e},stopTracking:function(){n._valueTracker=null,delete n[t]}}}}function Sa(n){n._valueTracker||(n._valueTracker=N$(n))}function yi(n){if(!n)return!1;var t=n._valueTracker;if(!t)return!0;var l=t.getValue(),u="";return n&&(u=vi(n)?n.checked?"true":"false":n.value),n=u,n!==l?(t.setValue(n),!0):!1}function ba(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var R$=/[\n"\\]/g;function at(n){return n.replace(R$,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function V_(n,t,l,u,a,_,e,c){n.name="",e!=null&&typeof e!="function"&&typeof e!="symbol"&&typeof e!="boolean"?n.type=e:n.removeAttribute("type"),t!=null?e==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+ut(t)):n.value!==""+ut(t)&&(n.value=""+ut(t)):e!=="submit"&&e!=="reset"||n.removeAttribute("value"),t!=null?K_(n,e,ut(t)):l!=null?K_(n,e,ut(l)):u!=null&&n.removeAttribute("value"),a==null&&_!=null&&(n.defaultChecked=!!_),a!=null&&(n.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?n.name=""+ut(c):n.removeAttribute("name")}function di(n,t,l,u,a,_,e,c){if(_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(n.type=_),t!=null||l!=null){if(!(_!=="submit"&&_!=="reset"||t!=null))return;l=l!=null?""+ut(l):"",t=t!=null?""+ut(t):l,c||t===n.value||(n.value=t),n.defaultValue=t}u=u??a,u=typeof u!="function"&&typeof u!="symbol"&&!!u,n.checked=c?n.checked:!!u,n.defaultChecked=!!u,e!=null&&typeof e!="function"&&typeof e!="symbol"&&typeof e!="boolean"&&(n.name=e)}function K_(n,t,l){t==="number"&&ba(n.ownerDocument)===n||n.defaultValue===""+l||(n.defaultValue=""+l)}function Bl(n,t,l,u){if(n=n.options,t){t={};for(var a=0;a<l.length;a++)t["$"+l[a]]=!0;for(l=0;l<n.length;l++)a=t.hasOwnProperty("$"+n[l].value),n[l].selected!==a&&(n[l].selected=a),a&&u&&(n[l].defaultSelected=!0)}else{for(l=""+ut(l),t=null,a=0;a<n.length;a++){if(n[a].value===l){n[a].selected=!0,u&&(n[a].defaultSelected=!0);return}t!==null||n[a].disabled||(t=n[a])}t!==null&&(t.selected=!0)}}function mi(n,t,l){if(t!=null&&(t=""+ut(t),t!==n.value&&(n.value=t),l==null)){n.defaultValue!==t&&(n.defaultValue=t);return}n.defaultValue=l!=null?""+ut(l):""}function Ei(n,t,l,u){if(t==null){if(u!=null){if(l!=null)throw Error(s(92));if(Tn(u)){if(1<u.length)throw Error(s(93));u=u[0]}l=u}l==null&&(l=""),t=l}l=ut(t),n.defaultValue=l,u=n.textContent,u===l&&u!==""&&u!==null&&(n.value=u)}function Ll(n,t){if(t){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=t;return}}n.textContent=t}var w$=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ui(n,t,l){var u=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?u?n.setProperty(t,""):t==="float"?n.cssFloat="":n[t]="":u?n.setProperty(t,l):typeof l!="number"||l===0||w$.has(t)?t==="float"?n.cssFloat=l:n[t]=(""+l).trim():n[t]=l+"px"}function Si(n,t,l){if(t!=null&&typeof t!="object")throw Error(s(62));if(n=n.style,l!=null){for(var u in l)!l.hasOwnProperty(u)||t!=null&&t.hasOwnProperty(u)||(u.indexOf("--")===0?n.setProperty(u,""):u==="float"?n.cssFloat="":n[u]="");for(var a in t)u=t[a],t.hasOwnProperty(a)&&l[a]!==u&&Ui(n,a,u)}else for(var _ in t)t.hasOwnProperty(_)&&Ui(n,_,t[_])}function Q_(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Z$=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Y$=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ca(n){return Y$.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}var J_=null;function I_(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ql=null,Gl=null;function bi(n){var t=wl(n);if(t&&(n=t.stateNode)){var l=n[xn]||null;n:switch(n=t.stateNode,t.type){case"input":if(V_(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+at(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var u=l[t];if(u!==n&&u.form===n.form){var a=u[xn]||null;if(!a)throw Error(s(90));V_(u,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<l.length;t++)u=l[t],u.form===n.form&&yi(u)}break n;case"textarea":mi(n,l.value,l.defaultValue);break n;case"select":t=l.value,t!=null&&Bl(n,!!l.multiple,t,!1)}}}var W_=!1;function Ci(n,t,l){if(W_)return n(t,l);W_=!0;try{var u=n(t);return u}finally{if(W_=!1,(ql!==null||Gl!==null)&&($_(),ql&&(t=ql,n=Gl,Gl=ql=null,bi(t),n)))for(t=0;t<n.length;t++)bi(n[t])}}function Uu(n,t){var l=n.stateNode;if(l===null)return null;var u=l[xn]||null;if(u===null)return null;l=u[t];n:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break n;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(s(231,t,typeof l));return l}var Ct=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),k_=!1;if(Ct)try{var Su={};Object.defineProperty(Su,"passive",{get:function(){k_=!0}}),window.addEventListener("test",Su,Su),window.removeEventListener("test",Su,Su)}catch{k_=!1}var jt=null,F_=null,Aa=null;function Ai(){if(Aa)return Aa;var n,t=F_,l=t.length,u,a="value"in jt?jt.value:jt.textContent,_=a.length;for(n=0;n<l&&t[n]===a[n];n++);var e=l-n;for(u=1;u<=e&&t[l-u]===a[_-u];u++);return Aa=a.slice(n,1<u?1-u:void 0)}function Ha(n){var t=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&t===13&&(n=13)):n=t,n===10&&(n=13),32<=n||n===13?n:0}function Da(){return!0}function Hi(){return!1}function Bn(n){function t(l,u,a,_,e){this._reactName=l,this._targetInst=a,this.type=u,this.nativeEvent=_,this.target=e,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(l=n[c],this[c]=l?l(_):_[c]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Da:Hi,this.isPropagationStopped=Hi,this}return p(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Da)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Da)},persist:function(){},isPersistent:Da}),t}var Ol={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ta=Bn(Ol),bu=p({},Ol,{view:0,detail:0}),x$=Bn(bu),P_,ne,Cu,pa=p({},bu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:le,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Cu&&(Cu&&n.type==="mousemove"?(P_=n.screenX-Cu.screenX,ne=n.screenY-Cu.screenY):ne=P_=0,Cu=n),P_)},movementY:function(n){return"movementY"in n?n.movementY:ne}}),Di=Bn(pa),B$=p({},pa,{dataTransfer:0}),L$=Bn(B$),q$=p({},bu,{relatedTarget:0}),te=Bn(q$),G$=p({},Ol,{animationName:0,elapsedTime:0,pseudoElement:0}),j$=Bn(G$),V$=p({},Ol,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),K$=Bn(V$),Q$=p({},Ol,{data:0}),Ti=Bn(Q$),J$={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},I$={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},W$={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function k$(n){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(n):(n=W$[n])?!!t[n]:!1}function le(){return k$}var F$=p({},bu,{key:function(n){if(n.key){var t=J$[n.key]||n.key;if(t!=="Unidentified")return t}return n.type==="keypress"?(n=Ha(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?I$[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:le,charCode:function(n){return n.type==="keypress"?Ha(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ha(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),P$=Bn(F$),ns=p({},pa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pi=Bn(ns),ts=p({},bu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:le}),ls=Bn(ts),us=p({},Ol,{propertyName:0,elapsedTime:0,pseudoElement:0}),as=Bn(us),_s=p({},pa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),es=Bn(_s),cs=p({},Ol,{newState:0,oldState:0}),is=Bn(cs),fs=[9,13,27,32],ue=Ct&&"CompositionEvent"in window,Au=null;Ct&&"documentMode"in document&&(Au=document.documentMode);var os=Ct&&"TextEvent"in window&&!Au,zi=Ct&&(!ue||Au&&8<Au&&11>=Au),Ni=" ",Ri=!1;function wi(n,t){switch(n){case"keyup":return fs.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zi(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var jl=!1;function hs(n,t){switch(n){case"compositionend":return Zi(t);case"keypress":return t.which!==32?null:(Ri=!0,Ni);case"textInput":return n=t.data,n===Ni&&Ri?null:n;default:return null}}function $s(n,t){if(jl)return n==="compositionend"||!ue&&wi(n,t)?(n=Ai(),Aa=F_=jt=null,jl=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zi&&t.locale!=="ko"?null:t.data;default:return null}}var ss={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yi(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t==="input"?!!ss[n.type]:t==="textarea"}function xi(n,t,l,u){ql?Gl?Gl.push(u):Gl=[u]:ql=u,t=g_(t,"onChange"),0<t.length&&(l=new Ta("onChange","change",null,l,u),n.push({event:l,listeners:t}))}var Hu=null,Du=null;function Xs(n){dh(n,0)}function za(n){var t=Eu(n);if(yi(t))return n}function Bi(n,t){if(n==="change")return t}var Li=!1;if(Ct){var ae;if(Ct){var _e="oninput"in document;if(!_e){var qi=document.createElement("div");qi.setAttribute("oninput","return;"),_e=typeof qi.oninput=="function"}ae=_e}else ae=!1;Li=ae&&(!document.documentMode||9<document.documentMode)}function Gi(){Hu&&(Hu.detachEvent("onpropertychange",ji),Du=Hu=null)}function ji(n){if(n.propertyName==="value"&&za(Du)){var t=[];xi(t,Du,n,I_(n)),Ci(Xs,t)}}function rs(n,t,l){n==="focusin"?(Gi(),Hu=t,Du=l,Hu.attachEvent("onpropertychange",ji)):n==="focusout"&&Gi()}function Ms(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return za(Du)}function Os(n,t){if(n==="click")return za(t)}function gs(n,t){if(n==="input"||n==="change")return za(t)}function vs(n,t){return n===t&&(n!==0||1/n===1/t)||n!==n&&t!==t}var Wn=typeof Object.is=="function"?Object.is:vs;function Tu(n,t){if(Wn(n,t))return!0;if(typeof n!="object"||n===null||typeof t!="object"||t===null)return!1;var l=Object.keys(n),u=Object.keys(t);if(l.length!==u.length)return!1;for(u=0;u<l.length;u++){var a=l[u];if(!N_.call(t,a)||!Wn(n[a],t[a]))return!1}return!0}function Vi(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ki(n,t){var l=Vi(n);n=0;for(var u;l;){if(l.nodeType===3){if(u=n+l.textContent.length,n<=t&&u>=t)return{node:l,offset:t-n};n=u}n:{for(;l;){if(l.nextSibling){l=l.nextSibling;break n}l=l.parentNode}l=void 0}l=Vi(l)}}function Qi(n,t){return n&&t?n===t?!0:n&&n.nodeType===3?!1:t&&t.nodeType===3?Qi(n,t.parentNode):"contains"in n?n.contains(t):n.compareDocumentPosition?!!(n.compareDocumentPosition(t)&16):!1:!1}function Ji(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var t=ba(n.document);t instanceof n.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)n=t.contentWindow;else break;t=ba(n.document)}return t}function ee(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t&&(t==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||t==="textarea"||n.contentEditable==="true")}var ys=Ct&&"documentMode"in document&&11>=document.documentMode,Vl=null,ce=null,pu=null,ie=!1;function Ii(n,t,l){var u=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;ie||Vl==null||Vl!==ba(u)||(u=Vl,"selectionStart"in u&&ee(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),pu&&Tu(pu,u)||(pu=u,u=g_(ce,"onSelect"),0<u.length&&(t=new Ta("onSelect","select",null,t,l),n.push({event:t,listeners:u}),t.target=Vl)))}function gl(n,t){var l={};return l[n.toLowerCase()]=t.toLowerCase(),l["Webkit"+n]="webkit"+t,l["Moz"+n]="moz"+t,l}var Kl={animationend:gl("Animation","AnimationEnd"),animationiteration:gl("Animation","AnimationIteration"),animationstart:gl("Animation","AnimationStart"),transitionrun:gl("Transition","TransitionRun"),transitionstart:gl("Transition","TransitionStart"),transitioncancel:gl("Transition","TransitionCancel"),transitionend:gl("Transition","TransitionEnd")},fe={},Wi={};Ct&&(Wi=document.createElement("div").style,"AnimationEvent"in window||(delete Kl.animationend.animation,delete Kl.animationiteration.animation,delete Kl.animationstart.animation),"TransitionEvent"in window||delete Kl.transitionend.transition);function vl(n){if(fe[n])return fe[n];if(!Kl[n])return n;var t=Kl[n],l;for(l in t)if(t.hasOwnProperty(l)&&l in Wi)return fe[n]=t[l];return n}var ki=vl("animationend"),Fi=vl("animationiteration"),Pi=vl("animationstart"),ds=vl("transitionrun"),ms=vl("transitionstart"),Es=vl("transitioncancel"),nf=vl("transitionend"),tf=new Map,oe="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");oe.push("scrollEnd");function Xt(n,t){tf.set(n,t),Ml(t,[n])}var lf=new WeakMap;function _t(n,t){if(typeof n=="object"&&n!==null){var l=lf.get(n);return l!==void 0?l:(t={value:n,source:t,stack:gi(t)},lf.set(n,t),t)}return{value:n,source:t,stack:gi(t)}}var et=[],Ql=0,he=0;function Na(){for(var n=Ql,t=he=Ql=0;t<n;){var l=et[t];et[t++]=null;var u=et[t];et[t++]=null;var a=et[t];et[t++]=null;var _=et[t];if(et[t++]=null,u!==null&&a!==null){var e=u.pending;e===null?a.next=a:(a.next=e.next,e.next=a),u.pending=a}_!==0&&uf(l,a,_)}}function Ra(n,t,l,u){et[Ql++]=n,et[Ql++]=t,et[Ql++]=l,et[Ql++]=u,he|=u,n.lanes|=u,n=n.alternate,n!==null&&(n.lanes|=u)}function $e(n,t,l,u){return Ra(n,t,l,u),wa(n)}function Jl(n,t){return Ra(n,null,null,t),wa(n)}function uf(n,t,l){n.lanes|=l;var u=n.alternate;u!==null&&(u.lanes|=l);for(var a=!1,_=n.return;_!==null;)_.childLanes|=l,u=_.alternate,u!==null&&(u.childLanes|=l),_.tag===22&&(n=_.stateNode,n===null||n._visibility&1||(a=!0)),n=_,_=_.return;return n.tag===3?(_=n.stateNode,a&&t!==null&&(a=31-In(l),n=_.hiddenUpdates,u=n[a],u===null?n[a]=[t]:u.push(t),t.lane=l|536870912),_):null}function wa(n){if(50<ua)throw ua=0,gc=null,Error(s(185));for(var t=n.return;t!==null;)n=t,t=n.return;return n.tag===3?n.stateNode:null}var Il={};function Us(n,t,l,u){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(n,t,l,u){return new Us(n,t,l,u)}function se(n){return n=n.prototype,!(!n||!n.isReactComponent)}function At(n,t){var l=n.alternate;return l===null?(l=kn(n.tag,t,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=t,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&65011712,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,t=n.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l.refCleanup=n.refCleanup,l}function af(n,t){n.flags&=65011714;var l=n.alternate;return l===null?(n.childLanes=0,n.lanes=t,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=l.childLanes,n.lanes=l.lanes,n.child=l.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=l.memoizedProps,n.memoizedState=l.memoizedState,n.updateQueue=l.updateQueue,n.type=l.type,t=l.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n}function Za(n,t,l,u,a,_){var e=0;if(u=n,typeof n=="function")se(n)&&(e=1);else if(typeof n=="string")e=bX(n,l,N.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(n){case Ot:return n=kn(31,l,t,a),n.elementType=Ot,n.lanes=_,n;case wn:return yl(l.children,a,_,t);case $t:e=8,a|=24;break;case Yn:return n=kn(12,l,t,a|2),n.elementType=Yn,n.lanes=_,n;case J:return n=kn(13,l,t,a),n.elementType=J,n.lanes=_,n;case jn:return n=kn(19,l,t,a),n.elementType=jn,n.lanes=_,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case $l:case Hn:e=10;break n;case Ut:e=9;break n;case st:e=11;break n;case Vn:e=14;break n;case Kn:e=16,u=null;break n}e=29,l=Error(s(130,n===null?"null":typeof n,"")),u=null}return t=kn(e,l,t,a),t.elementType=n,t.type=u,t.lanes=_,t}function yl(n,t,l,u){return n=kn(7,n,u,t),n.lanes=l,n}function Xe(n,t,l){return n=kn(6,n,null,t),n.lanes=l,n}function re(n,t,l){return t=kn(4,n.children!==null?n.children:[],n.key,t),t.lanes=l,t.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},t}var Wl=[],kl=0,Ya=null,xa=0,ct=[],it=0,dl=null,Ht=1,Dt="";function ml(n,t){Wl[kl++]=xa,Wl[kl++]=Ya,Ya=n,xa=t}function _f(n,t,l){ct[it++]=Ht,ct[it++]=Dt,ct[it++]=dl,dl=n;var u=Ht;n=Dt;var a=32-In(u)-1;u&=~(1<<a),l+=1;var _=32-In(t)+a;if(30<_){var e=a-a%5;_=(u&(1<<e)-1).toString(32),u>>=e,a-=e,Ht=1<<32-In(t)+a|l<<a|u,Dt=_+n}else Ht=1<<_|l<<a|u,Dt=n}function Me(n){n.return!==null&&(ml(n,1),_f(n,1,0))}function Oe(n){for(;n===Ya;)Ya=Wl[--kl],Wl[kl]=null,xa=Wl[--kl],Wl[kl]=null;for(;n===dl;)dl=ct[--it],ct[it]=null,Dt=ct[--it],ct[it]=null,Ht=ct[--it],ct[it]=null}var Zn=null,$n=null,k=!1,El=null,vt=!1,ge=Error(s(519));function Ul(n){var t=Error(s(418,""));throw Ru(_t(t,n)),ge}function ef(n){var t=n.stateNode,l=n.type,u=n.memoizedProps;switch(t[pn]=n,t[xn]=u,l){case"dialog":V("cancel",t),V("close",t);break;case"iframe":case"object":case"embed":V("load",t);break;case"video":case"audio":for(l=0;l<_a.length;l++)V(_a[l],t);break;case"source":V("error",t);break;case"img":case"image":case"link":V("error",t),V("load",t);break;case"details":V("toggle",t);break;case"input":V("invalid",t),di(t,u.value,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name,!0),Sa(t);break;case"select":V("invalid",t);break;case"textarea":V("invalid",t),Ei(t,u.value,u.defaultValue,u.children),Sa(t)}l=u.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||u.suppressHydrationWarning===!0||Sh(t.textContent,l)?(u.popover!=null&&(V("beforetoggle",t),V("toggle",t)),u.onScroll!=null&&V("scroll",t),u.onScrollEnd!=null&&V("scrollend",t),u.onClick!=null&&(t.onclick=v_),t=!0):t=!1,t||Ul(n)}function cf(n){for(Zn=n.return;Zn;)switch(Zn.tag){case 5:case 13:vt=!1;return;case 27:case 3:vt=!0;return;default:Zn=Zn.return}}function zu(n){if(n!==Zn)return!1;if(!k)return cf(n),k=!0,!1;var t=n.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=n.type,l=!(l!=="form"&&l!=="button")||Nc(n.type,n.memoizedProps)),l=!l),l&&$n&&Ul(n),cf(n),t===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(s(317));n:{for(n=n.nextSibling,t=0;n;){if(n.nodeType===8)if(l=n.data,l==="/$"){if(t===0){$n=Mt(n.nextSibling);break n}t--}else l!=="$"&&l!=="$!"&&l!=="$?"||t++;n=n.nextSibling}$n=null}}else t===27?(t=$n,el(n.type)?(n=Yc,Yc=null,$n=n):$n=t):$n=Zn?Mt(n.stateNode.nextSibling):null;return!0}function Nu(){$n=Zn=null,k=!1}function ff(){var n=El;return n!==null&&(Gn===null?Gn=n:Gn.push.apply(Gn,n),El=null),n}function Ru(n){El===null?El=[n]:El.push(n)}var ve=m(null),Sl=null,Tt=null;function Vt(n,t,l){U(ve,t._currentValue),t._currentValue=l}function pt(n){n._currentValue=ve.current,b(ve)}function ye(n,t,l){for(;n!==null;){var u=n.alternate;if((n.childLanes&t)!==t?(n.childLanes|=t,u!==null&&(u.childLanes|=t)):u!==null&&(u.childLanes&t)!==t&&(u.childLanes|=t),n===l)break;n=n.return}}function de(n,t,l,u){var a=n.child;for(a!==null&&(a.return=n);a!==null;){var _=a.dependencies;if(_!==null){var e=a.child;_=_.firstContext;n:for(;_!==null;){var c=_;_=a;for(var i=0;i<t.length;i++)if(c.context===t[i]){_.lanes|=l,c=_.alternate,c!==null&&(c.lanes|=l),ye(_.return,l,n),u||(e=null);break n}_=c.next}}else if(a.tag===18){if(e=a.return,e===null)throw Error(s(341));e.lanes|=l,_=e.alternate,_!==null&&(_.lanes|=l),ye(e,l,n),e=null}else e=a.child;if(e!==null)e.return=a;else for(e=a;e!==null;){if(e===n){e=null;break}if(a=e.sibling,a!==null){a.return=e.return,e=a;break}e=e.return}a=e}}function wu(n,t,l,u){n=null;for(var a=t,_=!1;a!==null;){if(!_){if((a.flags&524288)!==0)_=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var e=a.alternate;if(e===null)throw Error(s(387));if(e=e.memoizedProps,e!==null){var c=a.type;Wn(a.pendingProps.value,e.value)||(n!==null?n.push(c):n=[c])}}else if(a===Qn.current){if(e=a.alternate,e===null)throw Error(s(387));e.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(n!==null?n.push(ha):n=[ha])}a=a.return}n!==null&&de(t,n,l,u),t.flags|=262144}function Ba(n){for(n=n.firstContext;n!==null;){if(!Wn(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function bl(n){Sl=n,Tt=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function zn(n){return of(Sl,n)}function La(n,t){return Sl===null&&bl(n),of(n,t)}function of(n,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},Tt===null){if(n===null)throw Error(s(308));Tt=t,n.dependencies={lanes:0,firstContext:t},n.flags|=524288}else Tt=Tt.next=t;return l}var Ss=typeof AbortController<"u"?AbortController:function(){var n=[],t=this.signal={aborted:!1,addEventListener:function(l,u){n.push(u)}};this.abort=function(){t.aborted=!0,n.forEach(function(l){return l()})}},bs=$.unstable_scheduleCallback,Cs=$.unstable_NormalPriority,gn={$$typeof:Hn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function me(){return{controller:new Ss,data:new Map,refCount:0}}function Zu(n){n.refCount--,n.refCount===0&&bs(Cs,function(){n.controller.abort()})}var Yu=null,Ee=0,Fl=0,Pl=null;function As(n,t){if(Yu===null){var l=Yu=[];Ee=0,Fl=Sc(),Pl={status:"pending",value:void 0,then:function(u){l.push(u)}}}return Ee++,t.then(hf,hf),t}function hf(){if(--Ee===0&&Yu!==null){Pl!==null&&(Pl.status="fulfilled");var n=Yu;Yu=null,Fl=0,Pl=null;for(var t=0;t<n.length;t++)(0,n[t])()}}function Hs(n,t){var l=[],u={status:"pending",value:null,reason:null,then:function(a){l.push(a)}};return n.then(function(){u.status="fulfilled",u.value=t;for(var a=0;a<l.length;a++)(0,l[a])(t)},function(a){for(u.status="rejected",u.reason=a,a=0;a<l.length;a++)(0,l[a])(void 0)}),u}var $f=v.S;v.S=function(n,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&As(n,t),$f!==null&&$f(n,t)};var Cl=m(null);function Ue(){var n=Cl.current;return n!==null?n:en.pooledCache}function qa(n,t){t===null?U(Cl,Cl.current):U(Cl,t.pool)}function sf(){var n=Ue();return n===null?null:{parent:gn._currentValue,pool:n}}var xu=Error(s(460)),Xf=Error(s(474)),Ga=Error(s(542)),Se={then:function(){}};function rf(n){return n=n.status,n==="fulfilled"||n==="rejected"}function ja(){}function Mf(n,t,l){switch(l=n[l],l===void 0?n.push(t):l!==t&&(t.then(ja,ja),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw n=t.reason,gf(n),n;default:if(typeof t.status=="string")t.then(ja,ja);else{if(n=en,n!==null&&100<n.shellSuspendCounter)throw Error(s(482));n=t,n.status="pending",n.then(function(u){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=u}},function(u){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=u}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw n=t.reason,gf(n),n}throw Bu=t,xu}}var Bu=null;function Of(){if(Bu===null)throw Error(s(459));var n=Bu;return Bu=null,n}function gf(n){if(n===xu||n===Ga)throw Error(s(483))}var Kt=!1;function be(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ce(n,t){n=n.updateQueue,t.updateQueue===n&&(t.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Qt(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Jt(n,t,l){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(F&2)!==0){var a=u.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),u.pending=t,t=wa(n),uf(n,null,l),t}return Ra(n,u,t,l),wa(n)}function Lu(n,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var u=t.lanes;u&=n.pendingLanes,l|=u,t.lanes=l,oi(n,l)}}function Ae(n,t){var l=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,l===u)){var a=null,_=null;if(l=l.firstBaseUpdate,l!==null){do{var e={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};_===null?a=_=e:_=_.next=e,l=l.next}while(l!==null);_===null?a=_=t:_=_.next=t}else a=_=t;l={baseState:u.baseState,firstBaseUpdate:a,lastBaseUpdate:_,shared:u.shared,callbacks:u.callbacks},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=t:n.next=t,l.lastBaseUpdate=t}var He=!1;function qu(){if(He){var n=Pl;if(n!==null)throw n}}function Gu(n,t,l,u){He=!1;var a=n.updateQueue;Kt=!1;var _=a.firstBaseUpdate,e=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var i=c,r=i.next;i.next=null,e===null?_=r:e.next=r,e=i;var g=n.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==e&&(c===null?g.firstBaseUpdate=r:c.next=r,g.lastBaseUpdate=i))}if(_!==null){var d=a.baseState;e=0,g=r=i=null,c=_;do{var M=c.lane&-536870913,O=M!==c.lane;if(O?(Q&M)===M:(u&M)===M){M!==0&&M===Fl&&(He=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});n:{var Y=n,R=c;M=t;var ln=l;switch(R.tag){case 1:if(Y=R.payload,typeof Y=="function"){d=Y.call(ln,d,M);break n}d=Y;break n;case 3:Y.flags=Y.flags&-65537|128;case 0:if(Y=R.payload,M=typeof Y=="function"?Y.call(ln,d,M):Y,M==null)break n;d=p({},d,M);break n;case 2:Kt=!0}}M=c.callback,M!==null&&(n.flags|=64,O&&(n.flags|=8192),O=a.callbacks,O===null?a.callbacks=[M]:O.push(M))}else O={lane:M,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(r=g=O,i=d):g=g.next=O,e|=M;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;O=c,c=O.next,O.next=null,a.lastBaseUpdate=O,a.shared.pending=null}}while(!0);g===null&&(i=d),a.baseState=i,a.firstBaseUpdate=r,a.lastBaseUpdate=g,_===null&&(a.shared.lanes=0),ll|=e,n.lanes=e,n.memoizedState=d}}function vf(n,t){if(typeof n!="function")throw Error(s(191,n));n.call(t)}function yf(n,t){var l=n.callbacks;if(l!==null)for(n.callbacks=null,n=0;n<l.length;n++)vf(l[n],t)}var nu=m(null),Va=m(0);function df(n,t){n=xt,U(Va,n),U(nu,t),xt=n|t.baseLanes}function De(){U(Va,xt),U(nu,nu.current)}function Te(){xt=Va.current,b(nu),b(Va)}var It=0,q=null,nn=null,Mn=null,Ka=!1,tu=!1,Al=!1,Qa=0,ju=0,lu=null,Ds=0;function Xn(){throw Error(s(321))}function pe(n,t){if(t===null)return!1;for(var l=0;l<t.length&&l<n.length;l++)if(!Wn(n[l],t[l]))return!1;return!0}function ze(n,t,l,u,a,_){return It=_,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,v.H=n===null||n.memoizedState===null?ao:_o,Al=!1,_=l(u,a),Al=!1,tu&&(_=Ef(t,l,u,a)),mf(n),_}function mf(n){v.H=Pa;var t=nn!==null&&nn.next!==null;if(It=0,Mn=nn=q=null,Ka=!1,ju=0,lu=null,t)throw Error(s(300));n===null||En||(n=n.dependencies,n!==null&&Ba(n)&&(En=!0))}function Ef(n,t,l,u){q=n;var a=0;do{if(tu&&(lu=null),ju=0,tu=!1,25<=a)throw Error(s(301));if(a+=1,Mn=nn=null,n.updateQueue!=null){var _=n.updateQueue;_.lastEffect=null,_.events=null,_.stores=null,_.memoCache!=null&&(_.memoCache.index=0)}v.H=Zs,_=t(l,u)}while(tu);return _}function Ts(){var n=v.H,t=n.useState()[0];return t=typeof t.then=="function"?Vu(t):t,n=n.useState()[0],(nn!==null?nn.memoizedState:null)!==n&&(q.flags|=1024),t}function Ne(){var n=Qa!==0;return Qa=0,n}function Re(n,t,l){t.updateQueue=n.updateQueue,t.flags&=-2053,n.lanes&=~l}function we(n){if(Ka){for(n=n.memoizedState;n!==null;){var t=n.queue;t!==null&&(t.pending=null),n=n.next}Ka=!1}It=0,Mn=nn=q=null,tu=!1,ju=Qa=0,lu=null}function Ln(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mn===null?q.memoizedState=Mn=n:Mn=Mn.next=n,Mn}function On(){if(nn===null){var n=q.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var t=Mn===null?q.memoizedState:Mn.next;if(t!==null)Mn=t,nn=n;else{if(n===null)throw q.alternate===null?Error(s(467)):Error(s(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},Mn===null?q.memoizedState=Mn=n:Mn=Mn.next=n}return Mn}function Ze(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vu(n){var t=ju;return ju+=1,lu===null&&(lu=[]),n=Mf(lu,n,t),t=q,(Mn===null?t.memoizedState:Mn.next)===null&&(t=t.alternate,v.H=t===null||t.memoizedState===null?ao:_o),n}function Ja(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Vu(n);if(n.$$typeof===Hn)return zn(n)}throw Error(s(438,String(n)))}function Ye(n){var t=null,l=q.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var u=q.alternate;u!==null&&(u=u.updateQueue,u!==null&&(u=u.memoCache,u!=null&&(t={data:u.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=Ze(),q.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(n),u=0;u<n;u++)l[u]=zl;return t.index++,l}function zt(n,t){return typeof t=="function"?t(n):t}function Ia(n){var t=On();return xe(t,nn,n)}function xe(n,t,l){var u=n.queue;if(u===null)throw Error(s(311));u.lastRenderedReducer=l;var a=n.baseQueue,_=u.pending;if(_!==null){if(a!==null){var e=a.next;a.next=_.next,_.next=e}t.baseQueue=a=_,u.pending=null}if(_=n.baseState,a===null)n.memoizedState=_;else{t=a.next;var c=e=null,i=null,r=t,g=!1;do{var d=r.lane&-536870913;if(d!==r.lane?(Q&d)===d:(It&d)===d){var M=r.revertLane;if(M===0)i!==null&&(i=i.next={lane:0,revertLane:0,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),d===Fl&&(g=!0);else if((It&M)===M){r=r.next,M===Fl&&(g=!0);continue}else d={lane:0,revertLane:r.revertLane,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},i===null?(c=i=d,e=_):i=i.next=d,q.lanes|=M,ll|=M;d=r.action,Al&&l(_,d),_=r.hasEagerState?r.eagerState:l(_,d)}else M={lane:d,revertLane:r.revertLane,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},i===null?(c=i=M,e=_):i=i.next=M,q.lanes|=d,ll|=d;r=r.next}while(r!==null&&r!==t);if(i===null?e=_:i.next=c,!Wn(_,n.memoizedState)&&(En=!0,g&&(l=Pl,l!==null)))throw l;n.memoizedState=_,n.baseState=e,n.baseQueue=i,u.lastRenderedState=_}return a===null&&(u.lanes=0),[n.memoizedState,u.dispatch]}function Be(n){var t=On(),l=t.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=n;var u=l.dispatch,a=l.pending,_=t.memoizedState;if(a!==null){l.pending=null;var e=a=a.next;do _=n(_,e.action),e=e.next;while(e!==a);Wn(_,t.memoizedState)||(En=!0),t.memoizedState=_,t.baseQueue===null&&(t.baseState=_),l.lastRenderedState=_}return[_,u]}function Uf(n,t,l){var u=q,a=On(),_=k;if(_){if(l===void 0)throw Error(s(407));l=l()}else l=t();var e=!Wn((nn||a).memoizedState,l);e&&(a.memoizedState=l,En=!0),a=a.queue;var c=Cf.bind(null,u,a,n);if(Ku(2048,8,c,[n]),a.getSnapshot!==t||e||Mn!==null&&Mn.memoizedState.tag&1){if(u.flags|=2048,uu(9,Wa(),bf.bind(null,u,a,l,t),null),en===null)throw Error(s(349));_||(It&124)!==0||Sf(u,t,l)}return l}function Sf(n,t,l){n.flags|=16384,n={getSnapshot:t,value:l},t=q.updateQueue,t===null?(t=Ze(),q.updateQueue=t,t.stores=[n]):(l=t.stores,l===null?t.stores=[n]:l.push(n))}function bf(n,t,l,u){t.value=l,t.getSnapshot=u,Af(t)&&Hf(n)}function Cf(n,t,l){return l(function(){Af(t)&&Hf(n)})}function Af(n){var t=n.getSnapshot;n=n.value;try{var l=t();return!Wn(n,l)}catch{return!0}}function Hf(n){var t=Jl(n,2);t!==null&&lt(t,n,2)}function Le(n){var t=Ln();if(typeof n=="function"){var l=n;if(n=l(),Al){qt(!0);try{l()}finally{qt(!1)}}}return t.memoizedState=t.baseState=n,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zt,lastRenderedState:n},t}function Df(n,t,l,u){return n.baseState=l,xe(n,nn,typeof u=="function"?u:zt)}function ps(n,t,l,u,a){if(Fa(n))throw Error(s(485));if(n=t.action,n!==null){var _={payload:a,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(e){_.listeners.push(e)}};v.T!==null?l(!0):_.isTransition=!1,u(_),l=t.pending,l===null?(_.next=t.pending=_,Tf(t,_)):(_.next=l.next,t.pending=l.next=_)}}function Tf(n,t){var l=t.action,u=t.payload,a=n.state;if(t.isTransition){var _=v.T,e={};v.T=e;try{var c=l(a,u),i=v.S;i!==null&&i(e,c),pf(n,t,c)}catch(r){qe(n,t,r)}finally{v.T=_}}else try{_=l(a,u),pf(n,t,_)}catch(r){qe(n,t,r)}}function pf(n,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(u){zf(n,t,u)},function(u){return qe(n,t,u)}):zf(n,t,l)}function zf(n,t,l){t.status="fulfilled",t.value=l,Nf(t),n.state=l,t=n.pending,t!==null&&(l=t.next,l===t?n.pending=null:(l=l.next,t.next=l,Tf(n,l)))}function qe(n,t,l){var u=n.pending;if(n.pending=null,u!==null){u=u.next;do t.status="rejected",t.reason=l,Nf(t),t=t.next;while(t!==u)}n.action=null}function Nf(n){n=n.listeners;for(var t=0;t<n.length;t++)(0,n[t])()}function Rf(n,t){return t}function wf(n,t){if(k){var l=en.formState;if(l!==null){n:{var u=q;if(k){if($n){t:{for(var a=$n,_=vt;a.nodeType!==8;){if(!_){a=null;break t}if(a=Mt(a.nextSibling),a===null){a=null;break t}}_=a.data,a=_==="F!"||_==="F"?a:null}if(a){$n=Mt(a.nextSibling),u=a.data==="F!";break n}}Ul(u)}u=!1}u&&(t=l[0])}}return l=Ln(),l.memoizedState=l.baseState=t,u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rf,lastRenderedState:t},l.queue=u,l=to.bind(null,q,u),u.dispatch=l,u=Le(!1),_=Qe.bind(null,q,!1,u.queue),u=Ln(),a={state:t,dispatch:null,action:n,pending:null},u.queue=a,l=ps.bind(null,q,a,_,l),a.dispatch=l,u.memoizedState=n,[t,l,!1]}function Zf(n){var t=On();return Yf(t,nn,n)}function Yf(n,t,l){if(t=xe(n,t,Rf)[0],n=Ia(zt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var u=Vu(t)}catch(e){throw e===xu?Ga:e}else u=t;t=On();var a=t.queue,_=a.dispatch;return l!==t.memoizedState&&(q.flags|=2048,uu(9,Wa(),zs.bind(null,a,l),null)),[u,_,n]}function zs(n,t){n.action=t}function xf(n){var t=On(),l=nn;if(l!==null)return Yf(t,l,n);On(),t=t.memoizedState,l=On();var u=l.queue.dispatch;return l.memoizedState=n,[t,u,!1]}function uu(n,t,l,u){return n={tag:n,create:l,deps:u,inst:t,next:null},t=q.updateQueue,t===null&&(t=Ze(),q.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=n.next=n:(u=l.next,l.next=n,n.next=u,t.lastEffect=n),n}function Wa(){return{destroy:void 0,resource:void 0}}function Bf(){return On().memoizedState}function ka(n,t,l,u){var a=Ln();u=u===void 0?null:u,q.flags|=n,a.memoizedState=uu(1|t,Wa(),l,u)}function Ku(n,t,l,u){var a=On();u=u===void 0?null:u;var _=a.memoizedState.inst;nn!==null&&u!==null&&pe(u,nn.memoizedState.deps)?a.memoizedState=uu(t,_,l,u):(q.flags|=n,a.memoizedState=uu(1|t,_,l,u))}function Lf(n,t){ka(8390656,8,n,t)}function qf(n,t){Ku(2048,8,n,t)}function Gf(n,t){return Ku(4,2,n,t)}function jf(n,t){return Ku(4,4,n,t)}function Vf(n,t){if(typeof t=="function"){n=n();var l=t(n);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return n=n(),t.current=n,function(){t.current=null}}function Kf(n,t,l){l=l!=null?l.concat([n]):null,Ku(4,4,Vf.bind(null,t,n),l)}function Ge(){}function Qf(n,t){var l=On();t=t===void 0?null:t;var u=l.memoizedState;return t!==null&&pe(t,u[1])?u[0]:(l.memoizedState=[n,t],n)}function Jf(n,t){var l=On();t=t===void 0?null:t;var u=l.memoizedState;if(t!==null&&pe(t,u[1]))return u[0];if(u=n(),Al){qt(!0);try{n()}finally{qt(!1)}}return l.memoizedState=[u,t],u}function je(n,t,l){return l===void 0||(It&1073741824)!==0?n.memoizedState=t:(n.memoizedState=l,n=Fo(),q.lanes|=n,ll|=n,l)}function If(n,t,l,u){return Wn(l,t)?l:nu.current!==null?(n=je(n,l,u),Wn(n,t)||(En=!0),n):(It&42)===0?(En=!0,n.memoizedState=l):(n=Fo(),q.lanes|=n,ll|=n,t)}function Wf(n,t,l,u,a){var _=S.p;S.p=_!==0&&8>_?_:8;var e=v.T,c={};v.T=c,Qe(n,!1,t,l);try{var i=a(),r=v.S;if(r!==null&&r(c,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var g=Hs(i,u);Qu(n,t,g,tt(n))}else Qu(n,t,u,tt(n))}catch(d){Qu(n,t,{then:function(){},status:"rejected",reason:d},tt())}finally{S.p=_,v.T=e}}function Ns(){}function Ve(n,t,l,u){if(n.tag!==5)throw Error(s(476));var a=kf(n).queue;Wf(n,a,t,Z,l===null?Ns:function(){return Ff(n),l(u)})}function kf(n){var t=n.memoizedState;if(t!==null)return t;t={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zt,lastRenderedState:Z},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zt,lastRenderedState:l},next:null},n.memoizedState=t,n=n.alternate,n!==null&&(n.memoizedState=t),t}function Ff(n){var t=kf(n).next.queue;Qu(n,t,{},tt())}function Ke(){return zn(ha)}function Pf(){return On().memoizedState}function no(){return On().memoizedState}function Rs(n){for(var t=n.return;t!==null;){switch(t.tag){case 24:case 3:var l=tt();n=Qt(l);var u=Jt(t,n,l);u!==null&&(lt(u,t,l),Lu(u,t,l)),t={cache:me()},n.payload=t;return}t=t.return}}function ws(n,t,l){var u=tt();l={lane:u,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},Fa(n)?lo(t,l):(l=$e(n,t,l,u),l!==null&&(lt(l,n,u),uo(l,t,u)))}function to(n,t,l){var u=tt();Qu(n,t,l,u)}function Qu(n,t,l,u){var a={lane:u,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(Fa(n))lo(t,a);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=t.lastRenderedReducer,_!==null))try{var e=t.lastRenderedState,c=_(e,l);if(a.hasEagerState=!0,a.eagerState=c,Wn(c,e))return Ra(n,t,a,0),en===null&&Na(),!1}catch{}finally{}if(l=$e(n,t,a,u),l!==null)return lt(l,n,u),uo(l,t,u),!0}return!1}function Qe(n,t,l,u){if(u={lane:2,revertLane:Sc(),action:u,hasEagerState:!1,eagerState:null,next:null},Fa(n)){if(t)throw Error(s(479))}else t=$e(n,l,u,2),t!==null&&lt(t,n,2)}function Fa(n){var t=n.alternate;return n===q||t!==null&&t===q}function lo(n,t){tu=Ka=!0;var l=n.pending;l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t}function uo(n,t,l){if((l&4194048)!==0){var u=t.lanes;u&=n.pendingLanes,l|=u,t.lanes=l,oi(n,l)}}var Pa={readContext:zn,use:Ja,useCallback:Xn,useContext:Xn,useEffect:Xn,useImperativeHandle:Xn,useLayoutEffect:Xn,useInsertionEffect:Xn,useMemo:Xn,useReducer:Xn,useRef:Xn,useState:Xn,useDebugValue:Xn,useDeferredValue:Xn,useTransition:Xn,useSyncExternalStore:Xn,useId:Xn,useHostTransitionStatus:Xn,useFormState:Xn,useActionState:Xn,useOptimistic:Xn,useMemoCache:Xn,useCacheRefresh:Xn},ao={readContext:zn,use:Ja,useCallback:function(n,t){return Ln().memoizedState=[n,t===void 0?null:t],n},useContext:zn,useEffect:Lf,useImperativeHandle:function(n,t,l){l=l!=null?l.concat([n]):null,ka(4194308,4,Vf.bind(null,t,n),l)},useLayoutEffect:function(n,t){return ka(4194308,4,n,t)},useInsertionEffect:function(n,t){ka(4,2,n,t)},useMemo:function(n,t){var l=Ln();t=t===void 0?null:t;var u=n();if(Al){qt(!0);try{n()}finally{qt(!1)}}return l.memoizedState=[u,t],u},useReducer:function(n,t,l){var u=Ln();if(l!==void 0){var a=l(t);if(Al){qt(!0);try{l(t)}finally{qt(!1)}}}else a=t;return u.memoizedState=u.baseState=a,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:a},u.queue=n,n=n.dispatch=ws.bind(null,q,n),[u.memoizedState,n]},useRef:function(n){var t=Ln();return n={current:n},t.memoizedState=n},useState:function(n){n=Le(n);var t=n.queue,l=to.bind(null,q,t);return t.dispatch=l,[n.memoizedState,l]},useDebugValue:Ge,useDeferredValue:function(n,t){var l=Ln();return je(l,n,t)},useTransition:function(){var n=Le(!1);return n=Wf.bind(null,q,n.queue,!0,!1),Ln().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,t,l){var u=q,a=Ln();if(k){if(l===void 0)throw Error(s(407));l=l()}else{if(l=t(),en===null)throw Error(s(349));(Q&124)!==0||Sf(u,t,l)}a.memoizedState=l;var _={value:l,getSnapshot:t};return a.queue=_,Lf(Cf.bind(null,u,_,n),[n]),u.flags|=2048,uu(9,Wa(),bf.bind(null,u,_,l,t),null),l},useId:function(){var n=Ln(),t=en.identifierPrefix;if(k){var l=Dt,u=Ht;l=(u&~(1<<32-In(u)-1)).toString(32)+l,t="«"+t+"R"+l,l=Qa++,0<l&&(t+="H"+l.toString(32)),t+="»"}else l=Ds++,t="«"+t+"r"+l.toString(32)+"»";return n.memoizedState=t},useHostTransitionStatus:Ke,useFormState:wf,useActionState:wf,useOptimistic:function(n){var t=Ln();t.memoizedState=t.baseState=n;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=Qe.bind(null,q,!0,l),l.dispatch=t,[n,t]},useMemoCache:Ye,useCacheRefresh:function(){return Ln().memoizedState=Rs.bind(null,q)}},_o={readContext:zn,use:Ja,useCallback:Qf,useContext:zn,useEffect:qf,useImperativeHandle:Kf,useInsertionEffect:Gf,useLayoutEffect:jf,useMemo:Jf,useReducer:Ia,useRef:Bf,useState:function(){return Ia(zt)},useDebugValue:Ge,useDeferredValue:function(n,t){var l=On();return If(l,nn.memoizedState,n,t)},useTransition:function(){var n=Ia(zt)[0],t=On().memoizedState;return[typeof n=="boolean"?n:Vu(n),t]},useSyncExternalStore:Uf,useId:Pf,useHostTransitionStatus:Ke,useFormState:Zf,useActionState:Zf,useOptimistic:function(n,t){var l=On();return Df(l,nn,n,t)},useMemoCache:Ye,useCacheRefresh:no},Zs={readContext:zn,use:Ja,useCallback:Qf,useContext:zn,useEffect:qf,useImperativeHandle:Kf,useInsertionEffect:Gf,useLayoutEffect:jf,useMemo:Jf,useReducer:Be,useRef:Bf,useState:function(){return Be(zt)},useDebugValue:Ge,useDeferredValue:function(n,t){var l=On();return nn===null?je(l,n,t):If(l,nn.memoizedState,n,t)},useTransition:function(){var n=Be(zt)[0],t=On().memoizedState;return[typeof n=="boolean"?n:Vu(n),t]},useSyncExternalStore:Uf,useId:Pf,useHostTransitionStatus:Ke,useFormState:xf,useActionState:xf,useOptimistic:function(n,t){var l=On();return nn!==null?Df(l,nn,n,t):(l.baseState=n,[n,l.queue.dispatch])},useMemoCache:Ye,useCacheRefresh:no},au=null,Ju=0;function n_(n){var t=Ju;return Ju+=1,au===null&&(au=[]),Mf(au,n,t)}function Iu(n,t){t=t.props.ref,n.ref=t!==void 0?t:null}function t_(n,t){throw t.$$typeof===cn?Error(s(525)):(n=Object.prototype.toString.call(t),Error(s(31,n==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":n)))}function eo(n){var t=n._init;return t(n._payload)}function co(n){function t(h,o){if(n){var X=h.deletions;X===null?(h.deletions=[o],h.flags|=16):X.push(o)}}function l(h,o){if(!n)return null;for(;o!==null;)t(h,o),o=o.sibling;return null}function u(h){for(var o=new Map;h!==null;)h.key!==null?o.set(h.key,h):o.set(h.index,h),h=h.sibling;return o}function a(h,o){return h=At(h,o),h.index=0,h.sibling=null,h}function _(h,o,X){return h.index=X,n?(X=h.alternate,X!==null?(X=X.index,X<o?(h.flags|=67108866,o):X):(h.flags|=67108866,o)):(h.flags|=1048576,o)}function e(h){return n&&h.alternate===null&&(h.flags|=67108866),h}function c(h,o,X,y){return o===null||o.tag!==6?(o=Xe(X,h.mode,y),o.return=h,o):(o=a(o,X),o.return=h,o)}function i(h,o,X,y){var C=X.type;return C===wn?g(h,o,X.props.children,y,X.key):o!==null&&(o.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Kn&&eo(C)===o.type)?(o=a(o,X.props),Iu(o,X),o.return=h,o):(o=Za(X.type,X.key,X.props,null,h.mode,y),Iu(o,X),o.return=h,o)}function r(h,o,X,y){return o===null||o.tag!==4||o.stateNode.containerInfo!==X.containerInfo||o.stateNode.implementation!==X.implementation?(o=re(X,h.mode,y),o.return=h,o):(o=a(o,X.children||[]),o.return=h,o)}function g(h,o,X,y,C){return o===null||o.tag!==7?(o=yl(X,h.mode,y,C),o.return=h,o):(o=a(o,X),o.return=h,o)}function d(h,o,X){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=Xe(""+o,h.mode,X),o.return=h,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case _n:return X=Za(o.type,o.key,o.props,null,h.mode,X),Iu(X,o),X.return=h,X;case Rn:return o=re(o,h.mode,X),o.return=h,o;case Kn:var y=o._init;return o=y(o._payload),d(h,o,X)}if(Tn(o)||Dn(o))return o=yl(o,h.mode,X,null),o.return=h,o;if(typeof o.then=="function")return d(h,n_(o),X);if(o.$$typeof===Hn)return d(h,La(h,o),X);t_(h,o)}return null}function M(h,o,X,y){var C=o!==null?o.key:null;if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return C!==null?null:c(h,o,""+X,y);if(typeof X=="object"&&X!==null){switch(X.$$typeof){case _n:return X.key===C?i(h,o,X,y):null;case Rn:return X.key===C?r(h,o,X,y):null;case Kn:return C=X._init,X=C(X._payload),M(h,o,X,y)}if(Tn(X)||Dn(X))return C!==null?null:g(h,o,X,y,null);if(typeof X.then=="function")return M(h,o,n_(X),y);if(X.$$typeof===Hn)return M(h,o,La(h,X),y);t_(h,X)}return null}function O(h,o,X,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(X)||null,c(o,h,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _n:return h=h.get(y.key===null?X:y.key)||null,i(o,h,y,C);case Rn:return h=h.get(y.key===null?X:y.key)||null,r(o,h,y,C);case Kn:var G=y._init;return y=G(y._payload),O(h,o,X,y,C)}if(Tn(y)||Dn(y))return h=h.get(X)||null,g(o,h,y,C,null);if(typeof y.then=="function")return O(h,o,X,n_(y),C);if(y.$$typeof===Hn)return O(h,o,X,La(o,y),C);t_(o,y)}return null}function Y(h,o,X,y){for(var C=null,G=null,T=o,w=o=0,Sn=null;T!==null&&w<X.length;w++){T.index>w?(Sn=T,T=null):Sn=T.sibling;var W=M(h,T,X[w],y);if(W===null){T===null&&(T=Sn);break}n&&T&&W.alternate===null&&t(h,T),o=_(W,o,w),G===null?C=W:G.sibling=W,G=W,T=Sn}if(w===X.length)return l(h,T),k&&ml(h,w),C;if(T===null){for(;w<X.length;w++)T=d(h,X[w],y),T!==null&&(o=_(T,o,w),G===null?C=T:G.sibling=T,G=T);return k&&ml(h,w),C}for(T=u(T);w<X.length;w++)Sn=O(T,h,w,X[w],y),Sn!==null&&(n&&Sn.alternate!==null&&T.delete(Sn.key===null?w:Sn.key),o=_(Sn,o,w),G===null?C=Sn:G.sibling=Sn,G=Sn);return n&&T.forEach(function(hl){return t(h,hl)}),k&&ml(h,w),C}function R(h,o,X,y){if(X==null)throw Error(s(151));for(var C=null,G=null,T=o,w=o=0,Sn=null,W=X.next();T!==null&&!W.done;w++,W=X.next()){T.index>w?(Sn=T,T=null):Sn=T.sibling;var hl=M(h,T,W.value,y);if(hl===null){T===null&&(T=Sn);break}n&&T&&hl.alternate===null&&t(h,T),o=_(hl,o,w),G===null?C=hl:G.sibling=hl,G=hl,T=Sn}if(W.done)return l(h,T),k&&ml(h,w),C;if(T===null){for(;!W.done;w++,W=X.next())W=d(h,W.value,y),W!==null&&(o=_(W,o,w),G===null?C=W:G.sibling=W,G=W);return k&&ml(h,w),C}for(T=u(T);!W.done;w++,W=X.next())W=O(T,h,w,W.value,y),W!==null&&(n&&W.alternate!==null&&T.delete(W.key===null?w:W.key),o=_(W,o,w),G===null?C=W:G.sibling=W,G=W);return n&&T.forEach(function(YX){return t(h,YX)}),k&&ml(h,w),C}function ln(h,o,X,y){if(typeof X=="object"&&X!==null&&X.type===wn&&X.key===null&&(X=X.props.children),typeof X=="object"&&X!==null){switch(X.$$typeof){case _n:n:{for(var C=X.key;o!==null;){if(o.key===C){if(C=X.type,C===wn){if(o.tag===7){l(h,o.sibling),y=a(o,X.props.children),y.return=h,h=y;break n}}else if(o.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Kn&&eo(C)===o.type){l(h,o.sibling),y=a(o,X.props),Iu(y,X),y.return=h,h=y;break n}l(h,o);break}else t(h,o);o=o.sibling}X.type===wn?(y=yl(X.props.children,h.mode,y,X.key),y.return=h,h=y):(y=Za(X.type,X.key,X.props,null,h.mode,y),Iu(y,X),y.return=h,h=y)}return e(h);case Rn:n:{for(C=X.key;o!==null;){if(o.key===C)if(o.tag===4&&o.stateNode.containerInfo===X.containerInfo&&o.stateNode.implementation===X.implementation){l(h,o.sibling),y=a(o,X.children||[]),y.return=h,h=y;break n}else{l(h,o);break}else t(h,o);o=o.sibling}y=re(X,h.mode,y),y.return=h,h=y}return e(h);case Kn:return C=X._init,X=C(X._payload),ln(h,o,X,y)}if(Tn(X))return Y(h,o,X,y);if(Dn(X)){if(C=Dn(X),typeof C!="function")throw Error(s(150));return X=C.call(X),R(h,o,X,y)}if(typeof X.then=="function")return ln(h,o,n_(X),y);if(X.$$typeof===Hn)return ln(h,o,La(h,X),y);t_(h,X)}return typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint"?(X=""+X,o!==null&&o.tag===6?(l(h,o.sibling),y=a(o,X),y.return=h,h=y):(l(h,o),y=Xe(X,h.mode,y),y.return=h,h=y),e(h)):l(h,o)}return function(h,o,X,y){try{Ju=0;var C=ln(h,o,X,y);return au=null,C}catch(T){if(T===xu||T===Ga)throw T;var G=kn(29,T,null,h.mode);return G.lanes=y,G.return=h,G}finally{}}}var _u=co(!0),io=co(!1),ft=m(null),yt=null;function Wt(n){var t=n.alternate;U(vn,vn.current&1),U(ft,n),yt===null&&(t===null||nu.current!==null||t.memoizedState!==null)&&(yt=n)}function fo(n){if(n.tag===22){if(U(vn,vn.current),U(ft,n),yt===null){var t=n.alternate;t!==null&&t.memoizedState!==null&&(yt=n)}}else kt()}function kt(){U(vn,vn.current),U(ft,ft.current)}function Nt(n){b(ft),yt===n&&(yt=null),b(vn)}var vn=m(0);function l_(n){for(var t=n;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||Zc(l)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Je(n,t,l,u){t=n.memoizedState,l=l(u,t),l=l==null?t:p({},t,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Ie={enqueueSetState:function(n,t,l){n=n._reactInternals;var u=tt(),a=Qt(u);a.payload=t,l!=null&&(a.callback=l),t=Jt(n,a,u),t!==null&&(lt(t,n,u),Lu(t,n,u))},enqueueReplaceState:function(n,t,l){n=n._reactInternals;var u=tt(),a=Qt(u);a.tag=1,a.payload=t,l!=null&&(a.callback=l),t=Jt(n,a,u),t!==null&&(lt(t,n,u),Lu(t,n,u))},enqueueForceUpdate:function(n,t){n=n._reactInternals;var l=tt(),u=Qt(l);u.tag=2,t!=null&&(u.callback=t),t=Jt(n,u,l),t!==null&&(lt(t,n,l),Lu(t,n,l))}};function oo(n,t,l,u,a,_,e){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,_,e):t.prototype&&t.prototype.isPureReactComponent?!Tu(l,u)||!Tu(a,_):!0}function ho(n,t,l,u){n=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,u),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,u),t.state!==n&&Ie.enqueueReplaceState(t,t.state,null)}function Hl(n,t){var l=t;if("ref"in t){l={};for(var u in t)u!=="ref"&&(l[u]=t[u])}if(n=n.defaultProps){l===t&&(l=p({},l));for(var a in n)l[a]===void 0&&(l[a]=n[a])}return l}var u_=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function $o(n){u_(n)}function so(n){console.error(n)}function Xo(n){u_(n)}function a_(n,t){try{var l=n.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(u){setTimeout(function(){throw u})}}function ro(n,t,l){try{var u=n.onCaughtError;u(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function We(n,t,l){return l=Qt(l),l.tag=3,l.payload={element:null},l.callback=function(){a_(n,t)},l}function Mo(n){return n=Qt(n),n.tag=3,n}function Oo(n,t,l,u){var a=l.type.getDerivedStateFromError;if(typeof a=="function"){var _=u.value;n.payload=function(){return a(_)},n.callback=function(){ro(t,l,u)}}var e=l.stateNode;e!==null&&typeof e.componentDidCatch=="function"&&(n.callback=function(){ro(t,l,u),typeof a!="function"&&(ul===null?ul=new Set([this]):ul.add(this));var c=u.stack;this.componentDidCatch(u.value,{componentStack:c!==null?c:""})})}function Ys(n,t,l,u,a){if(l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){if(t=l.alternate,t!==null&&wu(t,l,a,!0),l=ft.current,l!==null){switch(l.tag){case 13:return yt===null?yc():l.alternate===null&&sn===0&&(sn=3),l.flags&=-257,l.flags|=65536,l.lanes=a,u===Se?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([u]):t.add(u),mc(n,u,a)),!1;case 22:return l.flags|=65536,u===Se?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([u])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([u]):l.add(u)),mc(n,u,a)),!1}throw Error(s(435,l.tag))}return mc(n,u,a),yc(),!1}if(k)return t=ft.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,u!==ge&&(n=Error(s(422),{cause:u}),Ru(_t(n,l)))):(u!==ge&&(t=Error(s(423),{cause:u}),Ru(_t(t,l))),n=n.current.alternate,n.flags|=65536,a&=-a,n.lanes|=a,u=_t(u,l),a=We(n.stateNode,u,a),Ae(n,a),sn!==4&&(sn=2)),!1;var _=Error(s(520),{cause:u});if(_=_t(_,l),la===null?la=[_]:la.push(_),sn!==4&&(sn=2),t===null)return!0;u=_t(u,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,n=a&-a,l.lanes|=n,n=We(l.stateNode,u,n),Ae(l,n),!1;case 1:if(t=l.type,_=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ul===null||!ul.has(_))))return l.flags|=65536,a&=-a,l.lanes|=a,a=Mo(a),Oo(a,n,l,u),Ae(l,a),!1}l=l.return}while(l!==null);return!1}var go=Error(s(461)),En=!1;function bn(n,t,l,u){t.child=n===null?io(t,null,l,u):_u(t,n.child,l,u)}function vo(n,t,l,u,a){l=l.render;var _=t.ref;if("ref"in u){var e={};for(var c in u)c!=="ref"&&(e[c]=u[c])}else e=u;return bl(t),u=ze(n,t,l,e,_,a),c=Ne(),n!==null&&!En?(Re(n,t,a),Rt(n,t,a)):(k&&c&&Me(t),t.flags|=1,bn(n,t,u,a),t.child)}function yo(n,t,l,u,a){if(n===null){var _=l.type;return typeof _=="function"&&!se(_)&&_.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=_,mo(n,t,_,u,a)):(n=Za(l.type,null,u,t,t.mode,a),n.ref=t.ref,n.return=t,t.child=n)}if(_=n.child,!ac(n,a)){var e=_.memoizedProps;if(l=l.compare,l=l!==null?l:Tu,l(e,u)&&n.ref===t.ref)return Rt(n,t,a)}return t.flags|=1,n=At(_,u),n.ref=t.ref,n.return=t,t.child=n}function mo(n,t,l,u,a){if(n!==null){var _=n.memoizedProps;if(Tu(_,u)&&n.ref===t.ref)if(En=!1,t.pendingProps=u=_,ac(n,a))(n.flags&131072)!==0&&(En=!0);else return t.lanes=n.lanes,Rt(n,t,a)}return ke(n,t,l,u,a)}function Eo(n,t,l){var u=t.pendingProps,a=u.children,_=n!==null?n.memoizedState:null;if(u.mode==="hidden"){if((t.flags&128)!==0){if(u=_!==null?_.baseLanes|l:l,n!==null){for(a=t.child=n.child,_=0;a!==null;)_=_|a.lanes|a.childLanes,a=a.sibling;t.childLanes=_&~u}else t.childLanes=0,t.child=null;return Uo(n,t,u,l)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},n!==null&&qa(t,_!==null?_.cachePool:null),_!==null?df(t,_):De(),fo(t);else return t.lanes=t.childLanes=536870912,Uo(n,t,_!==null?_.baseLanes|l:l,l)}else _!==null?(qa(t,_.cachePool),df(t,_),kt(),t.memoizedState=null):(n!==null&&qa(t,null),De(),kt());return bn(n,t,a,l),t.child}function Uo(n,t,l,u){var a=Ue();return a=a===null?null:{parent:gn._currentValue,pool:a},t.memoizedState={baseLanes:l,cachePool:a},n!==null&&qa(t,null),De(),fo(t),n!==null&&wu(n,t,u,!0),null}function __(n,t){var l=t.ref;if(l===null)n!==null&&n.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(s(284));(n===null||n.ref!==l)&&(t.flags|=4194816)}}function ke(n,t,l,u,a){return bl(t),l=ze(n,t,l,u,void 0,a),u=Ne(),n!==null&&!En?(Re(n,t,a),Rt(n,t,a)):(k&&u&&Me(t),t.flags|=1,bn(n,t,l,a),t.child)}function So(n,t,l,u,a,_){return bl(t),t.updateQueue=null,l=Ef(t,u,l,a),mf(n),u=Ne(),n!==null&&!En?(Re(n,t,_),Rt(n,t,_)):(k&&u&&Me(t),t.flags|=1,bn(n,t,l,_),t.child)}function bo(n,t,l,u,a){if(bl(t),t.stateNode===null){var _=Il,e=l.contextType;typeof e=="object"&&e!==null&&(_=zn(e)),_=new l(u,_),t.memoizedState=_.state!==null&&_.state!==void 0?_.state:null,_.updater=Ie,t.stateNode=_,_._reactInternals=t,_=t.stateNode,_.props=u,_.state=t.memoizedState,_.refs={},be(t),e=l.contextType,_.context=typeof e=="object"&&e!==null?zn(e):Il,_.state=t.memoizedState,e=l.getDerivedStateFromProps,typeof e=="function"&&(Je(t,l,e,u),_.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof _.getSnapshotBeforeUpdate=="function"||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(e=_.state,typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount(),e!==_.state&&Ie.enqueueReplaceState(_,_.state,null),Gu(t,u,_,a),qu(),_.state=t.memoizedState),typeof _.componentDidMount=="function"&&(t.flags|=4194308),u=!0}else if(n===null){_=t.stateNode;var c=t.memoizedProps,i=Hl(l,c);_.props=i;var r=_.context,g=l.contextType;e=Il,typeof g=="object"&&g!==null&&(e=zn(g));var d=l.getDerivedStateFromProps;g=typeof d=="function"||typeof _.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,g||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(c||r!==e)&&ho(t,_,u,e),Kt=!1;var M=t.memoizedState;_.state=M,Gu(t,u,_,a),qu(),r=t.memoizedState,c||M!==r||Kt?(typeof d=="function"&&(Je(t,l,d,u),r=t.memoizedState),(i=Kt||oo(t,l,i,u,M,r,e))?(g||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(t.flags|=4194308)):(typeof _.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=u,t.memoizedState=r),_.props=u,_.state=r,_.context=e,u=i):(typeof _.componentDidMount=="function"&&(t.flags|=4194308),u=!1)}else{_=t.stateNode,Ce(n,t),e=t.memoizedProps,g=Hl(l,e),_.props=g,d=t.pendingProps,M=_.context,r=l.contextType,i=Il,typeof r=="object"&&r!==null&&(i=zn(r)),c=l.getDerivedStateFromProps,(r=typeof c=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(e!==d||M!==i)&&ho(t,_,u,i),Kt=!1,M=t.memoizedState,_.state=M,Gu(t,u,_,a),qu();var O=t.memoizedState;e!==d||M!==O||Kt||n!==null&&n.dependencies!==null&&Ba(n.dependencies)?(typeof c=="function"&&(Je(t,l,c,u),O=t.memoizedState),(g=Kt||oo(t,l,g,u,M,O,i)||n!==null&&n.dependencies!==null&&Ba(n.dependencies))?(r||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(u,O,i),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(u,O,i)),typeof _.componentDidUpdate=="function"&&(t.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof _.componentDidUpdate!="function"||e===n.memoizedProps&&M===n.memoizedState||(t.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||e===n.memoizedProps&&M===n.memoizedState||(t.flags|=1024),t.memoizedProps=u,t.memoizedState=O),_.props=u,_.state=O,_.context=i,u=g):(typeof _.componentDidUpdate!="function"||e===n.memoizedProps&&M===n.memoizedState||(t.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||e===n.memoizedProps&&M===n.memoizedState||(t.flags|=1024),u=!1)}return _=u,__(n,t),u=(t.flags&128)!==0,_||u?(_=t.stateNode,l=u&&typeof l.getDerivedStateFromError!="function"?null:_.render(),t.flags|=1,n!==null&&u?(t.child=_u(t,n.child,null,a),t.child=_u(t,null,l,a)):bn(n,t,l,a),t.memoizedState=_.state,n=t.child):n=Rt(n,t,a),n}function Co(n,t,l,u){return Nu(),t.flags|=256,bn(n,t,l,u),t.child}var Fe={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Pe(n){return{baseLanes:n,cachePool:sf()}}function nc(n,t,l){return n=n!==null?n.childLanes&~l:0,t&&(n|=ot),n}function Ao(n,t,l){var u=t.pendingProps,a=!1,_=(t.flags&128)!==0,e;if((e=_)||(e=n!==null&&n.memoizedState===null?!1:(vn.current&2)!==0),e&&(a=!0,t.flags&=-129),e=(t.flags&32)!==0,t.flags&=-33,n===null){if(k){if(a?Wt(t):kt(),k){var c=$n,i;if(i=c){n:{for(i=c,c=vt;i.nodeType!==8;){if(!c){c=null;break n}if(i=Mt(i.nextSibling),i===null){c=null;break n}}c=i}c!==null?(t.memoizedState={dehydrated:c,treeContext:dl!==null?{id:Ht,overflow:Dt}:null,retryLane:536870912,hydrationErrors:null},i=kn(18,null,null,0),i.stateNode=c,i.return=t,t.child=i,Zn=t,$n=null,i=!0):i=!1}i||Ul(t)}if(c=t.memoizedState,c!==null&&(c=c.dehydrated,c!==null))return Zc(c)?t.lanes=32:t.lanes=536870912,null;Nt(t)}return c=u.children,u=u.fallback,a?(kt(),a=t.mode,c=e_({mode:"hidden",children:c},a),u=yl(u,a,l,null),c.return=t,u.return=t,c.sibling=u,t.child=c,a=t.child,a.memoizedState=Pe(l),a.childLanes=nc(n,e,l),t.memoizedState=Fe,u):(Wt(t),tc(t,c))}if(i=n.memoizedState,i!==null&&(c=i.dehydrated,c!==null)){if(_)t.flags&256?(Wt(t),t.flags&=-257,t=lc(n,t,l)):t.memoizedState!==null?(kt(),t.child=n.child,t.flags|=128,t=null):(kt(),a=u.fallback,c=t.mode,u=e_({mode:"visible",children:u.children},c),a=yl(a,c,l,null),a.flags|=2,u.return=t,a.return=t,u.sibling=a,t.child=u,_u(t,n.child,null,l),u=t.child,u.memoizedState=Pe(l),u.childLanes=nc(n,e,l),t.memoizedState=Fe,t=a);else if(Wt(t),Zc(c)){if(e=c.nextSibling&&c.nextSibling.dataset,e)var r=e.dgst;e=r,u=Error(s(419)),u.stack="",u.digest=e,Ru({value:u,source:null,stack:null}),t=lc(n,t,l)}else if(En||wu(n,t,l,!1),e=(l&n.childLanes)!==0,En||e){if(e=en,e!==null&&(u=l&-l,u=(u&42)!==0?1:Y_(u),u=(u&(e.suspendedLanes|l))!==0?0:u,u!==0&&u!==i.retryLane))throw i.retryLane=u,Jl(n,u),lt(e,n,u),go;c.data==="$?"||yc(),t=lc(n,t,l)}else c.data==="$?"?(t.flags|=192,t.child=n.child,t=null):(n=i.treeContext,$n=Mt(c.nextSibling),Zn=t,k=!0,El=null,vt=!1,n!==null&&(ct[it++]=Ht,ct[it++]=Dt,ct[it++]=dl,Ht=n.id,Dt=n.overflow,dl=t),t=tc(t,u.children),t.flags|=4096);return t}return a?(kt(),a=u.fallback,c=t.mode,i=n.child,r=i.sibling,u=At(i,{mode:"hidden",children:u.children}),u.subtreeFlags=i.subtreeFlags&65011712,r!==null?a=At(r,a):(a=yl(a,c,l,null),a.flags|=2),a.return=t,u.return=t,u.sibling=a,t.child=u,u=a,a=t.child,c=n.child.memoizedState,c===null?c=Pe(l):(i=c.cachePool,i!==null?(r=gn._currentValue,i=i.parent!==r?{parent:r,pool:r}:i):i=sf(),c={baseLanes:c.baseLanes|l,cachePool:i}),a.memoizedState=c,a.childLanes=nc(n,e,l),t.memoizedState=Fe,u):(Wt(t),l=n.child,n=l.sibling,l=At(l,{mode:"visible",children:u.children}),l.return=t,l.sibling=null,n!==null&&(e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)),t.child=l,t.memoizedState=null,l)}function tc(n,t){return t=e_({mode:"visible",children:t},n.mode),t.return=n,n.child=t}function e_(n,t){return n=kn(22,n,null,t),n.lanes=0,n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},n}function lc(n,t,l){return _u(t,n.child,null,l),n=tc(t,t.pendingProps.children),n.flags|=2,t.memoizedState=null,n}function Ho(n,t,l){n.lanes|=t;var u=n.alternate;u!==null&&(u.lanes|=t),ye(n.return,t,l)}function uc(n,t,l,u,a){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:u,tail:l,tailMode:a}:(_.isBackwards=t,_.rendering=null,_.renderingStartTime=0,_.last=u,_.tail=l,_.tailMode=a)}function Do(n,t,l){var u=t.pendingProps,a=u.revealOrder,_=u.tail;if(bn(n,t,u.children,l),u=vn.current,(u&2)!==0)u=u&1|2,t.flags|=128;else{if(n!==null&&(n.flags&128)!==0)n:for(n=t.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ho(n,l,t);else if(n.tag===19)Ho(n,l,t);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break n;for(;n.sibling===null;){if(n.return===null||n.return===t)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}switch(U(vn,u),a){case"forwards":for(l=t.child,a=null;l!==null;)n=l.alternate,n!==null&&l_(n)===null&&(a=l),l=l.sibling;l=a,l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null),uc(t,!1,a,l,_);break;case"backwards":for(l=null,a=t.child,t.child=null;a!==null;){if(n=a.alternate,n!==null&&l_(n)===null){t.child=a;break}n=a.sibling,a.sibling=l,l=a,a=n}uc(t,!0,l,null,_);break;case"together":uc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Rt(n,t,l){if(n!==null&&(t.dependencies=n.dependencies),ll|=t.lanes,(l&t.childLanes)===0)if(n!==null){if(wu(n,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(n!==null&&t.child!==n.child)throw Error(s(153));if(t.child!==null){for(n=t.child,l=At(n,n.pendingProps),t.child=l,l.return=t;n.sibling!==null;)n=n.sibling,l=l.sibling=At(n,n.pendingProps),l.return=t;l.sibling=null}return t.child}function ac(n,t){return(n.lanes&t)!==0?!0:(n=n.dependencies,!!(n!==null&&Ba(n)))}function xs(n,t,l){switch(t.tag){case 3:fn(t,t.stateNode.containerInfo),Vt(t,gn,n.memoizedState.cache),Nu();break;case 27:case 5:z_(t);break;case 4:fn(t,t.stateNode.containerInfo);break;case 10:Vt(t,t.type,t.memoizedProps.value);break;case 13:var u=t.memoizedState;if(u!==null)return u.dehydrated!==null?(Wt(t),t.flags|=128,null):(l&t.child.childLanes)!==0?Ao(n,t,l):(Wt(t),n=Rt(n,t,l),n!==null?n.sibling:null);Wt(t);break;case 19:var a=(n.flags&128)!==0;if(u=(l&t.childLanes)!==0,u||(wu(n,t,l,!1),u=(l&t.childLanes)!==0),a){if(u)return Do(n,t,l);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),U(vn,vn.current),u)break;return null;case 22:case 23:return t.lanes=0,Eo(n,t,l);case 24:Vt(t,gn,n.memoizedState.cache)}return Rt(n,t,l)}function To(n,t,l){if(n!==null)if(n.memoizedProps!==t.pendingProps)En=!0;else{if(!ac(n,l)&&(t.flags&128)===0)return En=!1,xs(n,t,l);En=(n.flags&131072)!==0}else En=!1,k&&(t.flags&1048576)!==0&&_f(t,xa,t.index);switch(t.lanes=0,t.tag){case 16:n:{n=t.pendingProps;var u=t.elementType,a=u._init;if(u=a(u._payload),t.type=u,typeof u=="function")se(u)?(n=Hl(u,n),t.tag=1,t=bo(null,t,u,n,l)):(t.tag=0,t=ke(null,t,u,n,l));else{if(u!=null){if(a=u.$$typeof,a===st){t.tag=11,t=vo(null,t,u,n,l);break n}else if(a===Vn){t.tag=14,t=yo(null,t,u,n,l);break n}}throw t=Xl(u)||u,Error(s(306,t,""))}}return t;case 0:return ke(n,t,t.type,t.pendingProps,l);case 1:return u=t.type,a=Hl(u,t.pendingProps),bo(n,t,u,a,l);case 3:n:{if(fn(t,t.stateNode.containerInfo),n===null)throw Error(s(387));u=t.pendingProps;var _=t.memoizedState;a=_.element,Ce(n,t),Gu(t,u,null,l);var e=t.memoizedState;if(u=e.cache,Vt(t,gn,u),u!==_.cache&&de(t,[gn],l,!0),qu(),u=e.element,_.isDehydrated)if(_={element:u,isDehydrated:!1,cache:e.cache},t.updateQueue.baseState=_,t.memoizedState=_,t.flags&256){t=Co(n,t,u,l);break n}else if(u!==a){a=_t(Error(s(424)),t),Ru(a),t=Co(n,t,u,l);break n}else{switch(n=t.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for($n=Mt(n.firstChild),Zn=t,k=!0,El=null,vt=!0,l=io(t,null,u,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(Nu(),u===a){t=Rt(n,t,l);break n}bn(n,t,u,l)}t=t.child}return t;case 26:return __(n,t),n===null?(l=Rh(t.type,null,t.pendingProps,null))?t.memoizedState=l:k||(l=t.type,n=t.pendingProps,u=y_(B.current).createElement(l),u[pn]=t,u[xn]=n,An(u,l,n),mn(u),t.stateNode=u):t.memoizedState=Rh(t.type,n.memoizedProps,t.pendingProps,n.memoizedState),null;case 27:return z_(t),n===null&&k&&(u=t.stateNode=ph(t.type,t.pendingProps,B.current),Zn=t,vt=!0,a=$n,el(t.type)?(Yc=a,$n=Mt(u.firstChild)):$n=a),bn(n,t,t.pendingProps.children,l),__(n,t),n===null&&(t.flags|=4194304),t.child;case 5:return n===null&&k&&((a=u=$n)&&(u=sX(u,t.type,t.pendingProps,vt),u!==null?(t.stateNode=u,Zn=t,$n=Mt(u.firstChild),vt=!1,a=!0):a=!1),a||Ul(t)),z_(t),a=t.type,_=t.pendingProps,e=n!==null?n.memoizedProps:null,u=_.children,Nc(a,_)?u=null:e!==null&&Nc(a,e)&&(t.flags|=32),t.memoizedState!==null&&(a=ze(n,t,Ts,null,null,l),ha._currentValue=a),__(n,t),bn(n,t,u,l),t.child;case 6:return n===null&&k&&((n=l=$n)&&(l=XX(l,t.pendingProps,vt),l!==null?(t.stateNode=l,Zn=t,$n=null,n=!0):n=!1),n||Ul(t)),null;case 13:return Ao(n,t,l);case 4:return fn(t,t.stateNode.containerInfo),u=t.pendingProps,n===null?t.child=_u(t,null,u,l):bn(n,t,u,l),t.child;case 11:return vo(n,t,t.type,t.pendingProps,l);case 7:return bn(n,t,t.pendingProps,l),t.child;case 8:return bn(n,t,t.pendingProps.children,l),t.child;case 12:return bn(n,t,t.pendingProps.children,l),t.child;case 10:return u=t.pendingProps,Vt(t,t.type,u.value),bn(n,t,u.children,l),t.child;case 9:return a=t.type._context,u=t.pendingProps.children,bl(t),a=zn(a),u=u(a),t.flags|=1,bn(n,t,u,l),t.child;case 14:return yo(n,t,t.type,t.pendingProps,l);case 15:return mo(n,t,t.type,t.pendingProps,l);case 19:return Do(n,t,l);case 31:return u=t.pendingProps,l=t.mode,u={mode:u.mode,children:u.children},n===null?(l=e_(u,l),l.ref=t.ref,t.child=l,l.return=t,t=l):(l=At(n.child,u),l.ref=t.ref,t.child=l,l.return=t,t=l),t;case 22:return Eo(n,t,l);case 24:return bl(t),u=zn(gn),n===null?(a=Ue(),a===null&&(a=en,_=me(),a.pooledCache=_,_.refCount++,_!==null&&(a.pooledCacheLanes|=l),a=_),t.memoizedState={parent:u,cache:a},be(t),Vt(t,gn,a)):((n.lanes&l)!==0&&(Ce(n,t),Gu(t,null,null,l),qu()),a=n.memoizedState,_=t.memoizedState,a.parent!==u?(a={parent:u,cache:u},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Vt(t,gn,u)):(u=_.cache,Vt(t,gn,u),u!==a.cache&&de(t,[gn],l,!0))),bn(n,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function wt(n){n.flags|=4}function po(n,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!Bh(t)){if(t=ft.current,t!==null&&((Q&4194048)===Q?yt!==null:(Q&62914560)!==Q&&(Q&536870912)===0||t!==yt))throw Bu=Se,Xf;n.flags|=8192}}function c_(n,t){t!==null&&(n.flags|=4),n.flags&16384&&(t=n.tag!==22?ii():536870912,n.lanes|=t,fu|=t)}function Wu(n,t){if(!k)switch(n.tailMode){case"hidden":t=n.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var u=null;l!==null;)l.alternate!==null&&(u=l),l=l.sibling;u===null?t||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function hn(n){var t=n.alternate!==null&&n.alternate.child===n.child,l=0,u=0;if(t)for(var a=n.child;a!==null;)l|=a.lanes|a.childLanes,u|=a.subtreeFlags&65011712,u|=a.flags&65011712,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)l|=a.lanes|a.childLanes,u|=a.subtreeFlags,u|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=u,n.childLanes=l,t}function Bs(n,t,l){var u=t.pendingProps;switch(Oe(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(t),null;case 1:return hn(t),null;case 3:return l=t.stateNode,u=null,n!==null&&(u=n.memoizedState.cache),t.memoizedState.cache!==u&&(t.flags|=2048),pt(gn),Lt(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(zu(t)?wt(t):n===null||n.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ff())),hn(t),null;case 26:return l=t.memoizedState,n===null?(wt(t),l!==null?(hn(t),po(t,l)):(hn(t),t.flags&=-16777217)):l?l!==n.memoizedState?(wt(t),hn(t),po(t,l)):(hn(t),t.flags&=-16777217):(n.memoizedProps!==u&&wt(t),hn(t),t.flags&=-16777217),null;case 27:ga(t),l=B.current;var a=t.type;if(n!==null&&t.stateNode!=null)n.memoizedProps!==u&&wt(t);else{if(!u){if(t.stateNode===null)throw Error(s(166));return hn(t),null}n=N.current,zu(t)?ef(t):(n=ph(a,u,l),t.stateNode=n,wt(t))}return hn(t),null;case 5:if(ga(t),l=t.type,n!==null&&t.stateNode!=null)n.memoizedProps!==u&&wt(t);else{if(!u){if(t.stateNode===null)throw Error(s(166));return hn(t),null}if(n=N.current,zu(t))ef(t);else{switch(a=y_(B.current),n){case 1:n=a.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:n=a.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":n=a.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":n=a.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof u.is=="string"?a.createElement("select",{is:u.is}):a.createElement("select"),u.multiple?n.multiple=!0:u.size&&(n.size=u.size);break;default:n=typeof u.is=="string"?a.createElement(l,{is:u.is}):a.createElement(l)}}n[pn]=t,n[xn]=u;n:for(a=t.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break n;for(;a.sibling===null;){if(a.return===null||a.return===t)break n;a=a.return}a.sibling.return=a.return,a=a.sibling}t.stateNode=n;n:switch(An(n,l,u),l){case"button":case"input":case"select":case"textarea":n=!!u.autoFocus;break n;case"img":n=!0;break n;default:n=!1}n&&wt(t)}}return hn(t),t.flags&=-16777217,null;case 6:if(n&&t.stateNode!=null)n.memoizedProps!==u&&wt(t);else{if(typeof u!="string"&&t.stateNode===null)throw Error(s(166));if(n=B.current,zu(t)){if(n=t.stateNode,l=t.memoizedProps,u=null,a=Zn,a!==null)switch(a.tag){case 27:case 5:u=a.memoizedProps}n[pn]=t,n=!!(n.nodeValue===l||u!==null&&u.suppressHydrationWarning===!0||Sh(n.nodeValue,l)),n||Ul(t)}else n=y_(n).createTextNode(u),n[pn]=t,t.stateNode=n}return hn(t),null;case 13:if(u=t.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(a=zu(t),u!==null&&u.dehydrated!==null){if(n===null){if(!a)throw Error(s(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));a[pn]=t}else Nu(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;hn(t),a=!1}else a=ff(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Nt(t),t):(Nt(t),null)}if(Nt(t),(t.flags&128)!==0)return t.lanes=l,t;if(l=u!==null,n=n!==null&&n.memoizedState!==null,l){u=t.child,a=null,u.alternate!==null&&u.alternate.memoizedState!==null&&u.alternate.memoizedState.cachePool!==null&&(a=u.alternate.memoizedState.cachePool.pool);var _=null;u.memoizedState!==null&&u.memoizedState.cachePool!==null&&(_=u.memoizedState.cachePool.pool),_!==a&&(u.flags|=2048)}return l!==n&&l&&(t.child.flags|=8192),c_(t,t.updateQueue),hn(t),null;case 4:return Lt(),n===null&&Hc(t.stateNode.containerInfo),hn(t),null;case 10:return pt(t.type),hn(t),null;case 19:if(b(vn),a=t.memoizedState,a===null)return hn(t),null;if(u=(t.flags&128)!==0,_=a.rendering,_===null)if(u)Wu(a,!1);else{if(sn!==0||n!==null&&(n.flags&128)!==0)for(n=t.child;n!==null;){if(_=l_(n),_!==null){for(t.flags|=128,Wu(a,!1),n=_.updateQueue,t.updateQueue=n,c_(t,n),t.subtreeFlags=0,n=l,l=t.child;l!==null;)af(l,n),l=l.sibling;return U(vn,vn.current&1|2),t.child}n=n.sibling}a.tail!==null&&gt()>o_&&(t.flags|=128,u=!0,Wu(a,!1),t.lanes=4194304)}else{if(!u)if(n=l_(_),n!==null){if(t.flags|=128,u=!0,n=n.updateQueue,t.updateQueue=n,c_(t,n),Wu(a,!0),a.tail===null&&a.tailMode==="hidden"&&!_.alternate&&!k)return hn(t),null}else 2*gt()-a.renderingStartTime>o_&&l!==536870912&&(t.flags|=128,u=!0,Wu(a,!1),t.lanes=4194304);a.isBackwards?(_.sibling=t.child,t.child=_):(n=a.last,n!==null?n.sibling=_:t.child=_,a.last=_)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=gt(),t.sibling=null,n=vn.current,U(vn,u?n&1|2:n&1),t):(hn(t),null);case 22:case 23:return Nt(t),Te(),u=t.memoizedState!==null,n!==null?n.memoizedState!==null!==u&&(t.flags|=8192):u&&(t.flags|=8192),u?(l&536870912)!==0&&(t.flags&128)===0&&(hn(t),t.subtreeFlags&6&&(t.flags|=8192)):hn(t),l=t.updateQueue,l!==null&&c_(t,l.retryQueue),l=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),u=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(u=t.memoizedState.cachePool.pool),u!==l&&(t.flags|=2048),n!==null&&b(Cl),null;case 24:return l=null,n!==null&&(l=n.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),pt(gn),hn(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function Ls(n,t){switch(Oe(t),t.tag){case 1:return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 3:return pt(gn),Lt(),n=t.flags,(n&65536)!==0&&(n&128)===0?(t.flags=n&-65537|128,t):null;case 26:case 27:case 5:return ga(t),null;case 13:if(Nt(t),n=t.memoizedState,n!==null&&n.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Nu()}return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 19:return b(vn),null;case 4:return Lt(),null;case 10:return pt(t.type),null;case 22:case 23:return Nt(t),Te(),n!==null&&b(Cl),n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 24:return pt(gn),null;case 25:return null;default:return null}}function zo(n,t){switch(Oe(t),t.tag){case 3:pt(gn),Lt();break;case 26:case 27:case 5:ga(t);break;case 4:Lt();break;case 13:Nt(t);break;case 19:b(vn);break;case 10:pt(t.type);break;case 22:case 23:Nt(t),Te(),n!==null&&b(Cl);break;case 24:pt(gn)}}function ku(n,t){try{var l=t.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var a=u.next;l=a;do{if((l.tag&n)===n){u=void 0;var _=l.create,e=l.inst;u=_(),e.destroy=u}l=l.next}while(l!==a)}}catch(c){an(t,t.return,c)}}function Ft(n,t,l){try{var u=t.updateQueue,a=u!==null?u.lastEffect:null;if(a!==null){var _=a.next;u=_;do{if((u.tag&n)===n){var e=u.inst,c=e.destroy;if(c!==void 0){e.destroy=void 0,a=t;var i=l,r=c;try{r()}catch(g){an(a,i,g)}}}u=u.next}while(u!==_)}}catch(g){an(t,t.return,g)}}function No(n){var t=n.updateQueue;if(t!==null){var l=n.stateNode;try{yf(t,l)}catch(u){an(n,n.return,u)}}}function Ro(n,t,l){l.props=Hl(n.type,n.memoizedProps),l.state=n.memoizedState;try{l.componentWillUnmount()}catch(u){an(n,t,u)}}function Fu(n,t){try{var l=n.ref;if(l!==null){switch(n.tag){case 26:case 27:case 5:var u=n.stateNode;break;case 30:u=n.stateNode;break;default:u=n.stateNode}typeof l=="function"?n.refCleanup=l(u):l.current=u}}catch(a){an(n,t,a)}}function dt(n,t){var l=n.ref,u=n.refCleanup;if(l!==null)if(typeof u=="function")try{u()}catch(a){an(n,t,a)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(a){an(n,t,a)}else l.current=null}function wo(n){var t=n.type,l=n.memoizedProps,u=n.stateNode;try{n:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&u.focus();break n;case"img":l.src?u.src=l.src:l.srcSet&&(u.srcset=l.srcSet)}}catch(a){an(n,n.return,a)}}function _c(n,t,l){try{var u=n.stateNode;iX(u,n.type,l,t),u[xn]=t}catch(a){an(n,n.return,a)}}function Zo(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&el(n.type)||n.tag===4}function ec(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Zo(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&el(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function cc(n,t,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(n,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(n),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=v_));else if(u!==4&&(u===27&&el(n.type)&&(l=n.stateNode,t=null),n=n.child,n!==null))for(cc(n,t,l),n=n.sibling;n!==null;)cc(n,t,l),n=n.sibling}function i_(n,t,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,t?l.insertBefore(n,t):l.appendChild(n);else if(u!==4&&(u===27&&el(n.type)&&(l=n.stateNode),n=n.child,n!==null))for(i_(n,t,l),n=n.sibling;n!==null;)i_(n,t,l),n=n.sibling}function Yo(n){var t=n.stateNode,l=n.memoizedProps;try{for(var u=n.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);An(t,u,l),t[pn]=n,t[xn]=l}catch(_){an(n,n.return,_)}}var Zt=!1,rn=!1,ic=!1,xo=typeof WeakSet=="function"?WeakSet:Set,Un=null;function qs(n,t){if(n=n.containerInfo,pc=b_,n=Ji(n),ee(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else n:{l=(l=n.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var a=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{l.nodeType,_.nodeType}catch{l=null;break n}var e=0,c=-1,i=-1,r=0,g=0,d=n,M=null;t:for(;;){for(var O;d!==l||a!==0&&d.nodeType!==3||(c=e+a),d!==_||u!==0&&d.nodeType!==3||(i=e+u),d.nodeType===3&&(e+=d.nodeValue.length),(O=d.firstChild)!==null;)M=d,d=O;for(;;){if(d===n)break t;if(M===l&&++r===a&&(c=e),M===_&&++g===u&&(i=e),(O=d.nextSibling)!==null)break;d=M,M=d.parentNode}d=O}l=c===-1||i===-1?null:{start:c,end:i}}else l=null}l=l||{start:0,end:0}}else l=null;for(zc={focusedElem:n,selectionRange:l},b_=!1,Un=t;Un!==null;)if(t=Un,n=t.child,(t.subtreeFlags&1024)!==0&&n!==null)n.return=t,Un=n;else for(;Un!==null;){switch(t=Un,_=t.alternate,n=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((n&1024)!==0&&_!==null){n=void 0,l=t,a=_.memoizedProps,_=_.memoizedState,u=l.stateNode;try{var Y=Hl(l.type,a,l.elementType===l.type);n=u.getSnapshotBeforeUpdate(Y,_),u.__reactInternalSnapshotBeforeUpdate=n}catch(R){an(l,l.return,R)}}break;case 3:if((n&1024)!==0){if(n=t.stateNode.containerInfo,l=n.nodeType,l===9)wc(n);else if(l===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":wc(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((n&1024)!==0)throw Error(s(163))}if(n=t.sibling,n!==null){n.return=t.return,Un=n;break}Un=t.return}}function Bo(n,t,l){var u=l.flags;switch(l.tag){case 0:case 11:case 15:Pt(n,l),u&4&&ku(5,l);break;case 1:if(Pt(n,l),u&4)if(n=l.stateNode,t===null)try{n.componentDidMount()}catch(e){an(l,l.return,e)}else{var a=Hl(l.type,t.memoizedProps);t=t.memoizedState;try{n.componentDidUpdate(a,t,n.__reactInternalSnapshotBeforeUpdate)}catch(e){an(l,l.return,e)}}u&64&&No(l),u&512&&Fu(l,l.return);break;case 3:if(Pt(n,l),u&64&&(n=l.updateQueue,n!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{yf(n,t)}catch(e){an(l,l.return,e)}}break;case 27:t===null&&u&4&&Yo(l);case 26:case 5:Pt(n,l),t===null&&u&4&&wo(l),u&512&&Fu(l,l.return);break;case 12:Pt(n,l);break;case 13:Pt(n,l),u&4&&Go(n,l),u&64&&(n=l.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(l=ks.bind(null,l),rX(n,l))));break;case 22:if(u=l.memoizedState!==null||Zt,!u){t=t!==null&&t.memoizedState!==null||rn,a=Zt;var _=rn;Zt=u,(rn=t)&&!_?nl(n,l,(l.subtreeFlags&8772)!==0):Pt(n,l),Zt=a,rn=_}break;case 30:break;default:Pt(n,l)}}function Lo(n){var t=n.alternate;t!==null&&(n.alternate=null,Lo(t)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(t=n.stateNode,t!==null&&L_(t)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var on=null,qn=!1;function Yt(n,t,l){for(l=l.child;l!==null;)qo(n,t,l),l=l.sibling}function qo(n,t,l){if(Jn&&typeof Jn.onCommitFiberUnmount=="function")try{Jn.onCommitFiberUnmount(vu,l)}catch{}switch(l.tag){case 26:rn||dt(l,t),Yt(n,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:rn||dt(l,t);var u=on,a=qn;el(l.type)&&(on=l.stateNode,qn=!1),Yt(n,t,l),ca(l.stateNode),on=u,qn=a;break;case 5:rn||dt(l,t);case 6:if(u=on,a=qn,on=null,Yt(n,t,l),on=u,qn=a,on!==null)if(qn)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(l.stateNode)}catch(_){an(l,t,_)}else try{on.removeChild(l.stateNode)}catch(_){an(l,t,_)}break;case 18:on!==null&&(qn?(n=on,Dh(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,l.stateNode),ra(n)):Dh(on,l.stateNode));break;case 4:u=on,a=qn,on=l.stateNode.containerInfo,qn=!0,Yt(n,t,l),on=u,qn=a;break;case 0:case 11:case 14:case 15:rn||Ft(2,l,t),rn||Ft(4,l,t),Yt(n,t,l);break;case 1:rn||(dt(l,t),u=l.stateNode,typeof u.componentWillUnmount=="function"&&Ro(l,t,u)),Yt(n,t,l);break;case 21:Yt(n,t,l);break;case 22:rn=(u=rn)||l.memoizedState!==null,Yt(n,t,l),rn=u;break;default:Yt(n,t,l)}}function Go(n,t){if(t.memoizedState===null&&(n=t.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{ra(n)}catch(l){an(t,t.return,l)}}function Gs(n){switch(n.tag){case 13:case 19:var t=n.stateNode;return t===null&&(t=n.stateNode=new xo),t;case 22:return n=n.stateNode,t=n._retryCache,t===null&&(t=n._retryCache=new xo),t;default:throw Error(s(435,n.tag))}}function fc(n,t){var l=Gs(n);t.forEach(function(u){var a=Fs.bind(null,n,u);l.has(u)||(l.add(u),u.then(a,a))})}function Fn(n,t){var l=t.deletions;if(l!==null)for(var u=0;u<l.length;u++){var a=l[u],_=n,e=t,c=e;n:for(;c!==null;){switch(c.tag){case 27:if(el(c.type)){on=c.stateNode,qn=!1;break n}break;case 5:on=c.stateNode,qn=!1;break n;case 3:case 4:on=c.stateNode.containerInfo,qn=!0;break n}c=c.return}if(on===null)throw Error(s(160));qo(_,e,a),on=null,qn=!1,_=a.alternate,_!==null&&(_.return=null),a.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)jo(t,n),t=t.sibling}var rt=null;function jo(n,t){var l=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:Fn(t,n),Pn(n),u&4&&(Ft(3,n,n.return),ku(3,n),Ft(5,n,n.return));break;case 1:Fn(t,n),Pn(n),u&512&&(rn||l===null||dt(l,l.return)),u&64&&Zt&&(n=n.updateQueue,n!==null&&(u=n.callbacks,u!==null&&(l=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=l===null?u:l.concat(u))));break;case 26:var a=rt;if(Fn(t,n),Pn(n),u&512&&(rn||l===null||dt(l,l.return)),u&4){var _=l!==null?l.memoizedState:null;if(u=n.memoizedState,l===null)if(u===null)if(n.stateNode===null){n:{u=n.type,l=n.memoizedProps,a=a.ownerDocument||a;t:switch(u){case"title":_=a.getElementsByTagName("title")[0],(!_||_[mu]||_[pn]||_.namespaceURI==="http://www.w3.org/2000/svg"||_.hasAttribute("itemprop"))&&(_=a.createElement(u),a.head.insertBefore(_,a.querySelector("head > title"))),An(_,u,l),_[pn]=n,mn(_),u=_;break n;case"link":var e=Yh("link","href",a).get(u+(l.href||""));if(e){for(var c=0;c<e.length;c++)if(_=e[c],_.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&_.getAttribute("rel")===(l.rel==null?null:l.rel)&&_.getAttribute("title")===(l.title==null?null:l.title)&&_.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){e.splice(c,1);break t}}_=a.createElement(u),An(_,u,l),a.head.appendChild(_);break;case"meta":if(e=Yh("meta","content",a).get(u+(l.content||""))){for(c=0;c<e.length;c++)if(_=e[c],_.getAttribute("content")===(l.content==null?null:""+l.content)&&_.getAttribute("name")===(l.name==null?null:l.name)&&_.getAttribute("property")===(l.property==null?null:l.property)&&_.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&_.getAttribute("charset")===(l.charSet==null?null:l.charSet)){e.splice(c,1);break t}}_=a.createElement(u),An(_,u,l),a.head.appendChild(_);break;default:throw Error(s(468,u))}_[pn]=n,mn(_),u=_}n.stateNode=u}else xh(a,n.type,n.stateNode);else n.stateNode=Zh(a,u,n.memoizedProps);else _!==u?(_===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):_.count--,u===null?xh(a,n.type,n.stateNode):Zh(a,u,n.memoizedProps)):u===null&&n.stateNode!==null&&_c(n,n.memoizedProps,l.memoizedProps)}break;case 27:Fn(t,n),Pn(n),u&512&&(rn||l===null||dt(l,l.return)),l!==null&&u&4&&_c(n,n.memoizedProps,l.memoizedProps);break;case 5:if(Fn(t,n),Pn(n),u&512&&(rn||l===null||dt(l,l.return)),n.flags&32){a=n.stateNode;try{Ll(a,"")}catch(O){an(n,n.return,O)}}u&4&&n.stateNode!=null&&(a=n.memoizedProps,_c(n,a,l!==null?l.memoizedProps:a)),u&1024&&(ic=!0);break;case 6:if(Fn(t,n),Pn(n),u&4){if(n.stateNode===null)throw Error(s(162));u=n.memoizedProps,l=n.stateNode;try{l.nodeValue=u}catch(O){an(n,n.return,O)}}break;case 3:if(E_=null,a=rt,rt=d_(t.containerInfo),Fn(t,n),rt=a,Pn(n),u&4&&l!==null&&l.memoizedState.isDehydrated)try{ra(t.containerInfo)}catch(O){an(n,n.return,O)}ic&&(ic=!1,Vo(n));break;case 4:u=rt,rt=d_(n.stateNode.containerInfo),Fn(t,n),Pn(n),rt=u;break;case 12:Fn(t,n),Pn(n);break;case 13:Fn(t,n),Pn(n),n.child.flags&8192&&n.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(rc=gt()),u&4&&(u=n.updateQueue,u!==null&&(n.updateQueue=null,fc(n,u)));break;case 22:a=n.memoizedState!==null;var i=l!==null&&l.memoizedState!==null,r=Zt,g=rn;if(Zt=r||a,rn=g||i,Fn(t,n),rn=g,Zt=r,Pn(n),u&8192)n:for(t=n.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(l===null||i||Zt||rn||Dl(n)),l=null,t=n;;){if(t.tag===5||t.tag===26){if(l===null){i=l=t;try{if(_=i.stateNode,a)e=_.style,typeof e.setProperty=="function"?e.setProperty("display","none","important"):e.display="none";else{c=i.stateNode;var d=i.memoizedProps.style,M=d!=null&&d.hasOwnProperty("display")?d.display:null;c.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(O){an(i,i.return,O)}}}else if(t.tag===6){if(l===null){i=t;try{i.stateNode.nodeValue=a?"":i.memoizedProps}catch(O){an(i,i.return,O)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===n)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break n;for(;t.sibling===null;){if(t.return===null||t.return===n)break n;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}u&4&&(u=n.updateQueue,u!==null&&(l=u.retryQueue,l!==null&&(u.retryQueue=null,fc(n,l))));break;case 19:Fn(t,n),Pn(n),u&4&&(u=n.updateQueue,u!==null&&(n.updateQueue=null,fc(n,u)));break;case 30:break;case 21:break;default:Fn(t,n),Pn(n)}}function Pn(n){var t=n.flags;if(t&2){try{for(var l,u=n.return;u!==null;){if(Zo(u)){l=u;break}u=u.return}if(l==null)throw Error(s(160));switch(l.tag){case 27:var a=l.stateNode,_=ec(n);i_(n,_,a);break;case 5:var e=l.stateNode;l.flags&32&&(Ll(e,""),l.flags&=-33);var c=ec(n);i_(n,c,e);break;case 3:case 4:var i=l.stateNode.containerInfo,r=ec(n);cc(n,r,i);break;default:throw Error(s(161))}}catch(g){an(n,n.return,g)}n.flags&=-3}t&4096&&(n.flags&=-4097)}function Vo(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var t=n;Vo(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),n=n.sibling}}function Pt(n,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Bo(n,t.alternate,t),t=t.sibling}function Dl(n){for(n=n.child;n!==null;){var t=n;switch(t.tag){case 0:case 11:case 14:case 15:Ft(4,t,t.return),Dl(t);break;case 1:dt(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&Ro(t,t.return,l),Dl(t);break;case 27:ca(t.stateNode);case 26:case 5:dt(t,t.return),Dl(t);break;case 22:t.memoizedState===null&&Dl(t);break;case 30:Dl(t);break;default:Dl(t)}n=n.sibling}}function nl(n,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var u=t.alternate,a=n,_=t,e=_.flags;switch(_.tag){case 0:case 11:case 15:nl(a,_,l),ku(4,_);break;case 1:if(nl(a,_,l),u=_,a=u.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(r){an(u,u.return,r)}if(u=_,a=u.updateQueue,a!==null){var c=u.stateNode;try{var i=a.shared.hiddenCallbacks;if(i!==null)for(a.shared.hiddenCallbacks=null,a=0;a<i.length;a++)vf(i[a],c)}catch(r){an(u,u.return,r)}}l&&e&64&&No(_),Fu(_,_.return);break;case 27:Yo(_);case 26:case 5:nl(a,_,l),l&&u===null&&e&4&&wo(_),Fu(_,_.return);break;case 12:nl(a,_,l);break;case 13:nl(a,_,l),l&&e&4&&Go(a,_);break;case 22:_.memoizedState===null&&nl(a,_,l),Fu(_,_.return);break;case 30:break;default:nl(a,_,l)}t=t.sibling}}function oc(n,t){var l=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==l&&(n!=null&&n.refCount++,l!=null&&Zu(l))}function hc(n,t){n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==n&&(t.refCount++,n!=null&&Zu(n))}function mt(n,t,l,u){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ko(n,t,l,u),t=t.sibling}function Ko(n,t,l,u){var a=t.flags;switch(t.tag){case 0:case 11:case 15:mt(n,t,l,u),a&2048&&ku(9,t);break;case 1:mt(n,t,l,u);break;case 3:mt(n,t,l,u),a&2048&&(n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==n&&(t.refCount++,n!=null&&Zu(n)));break;case 12:if(a&2048){mt(n,t,l,u),n=t.stateNode;try{var _=t.memoizedProps,e=_.id,c=_.onPostCommit;typeof c=="function"&&c(e,t.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(i){an(t,t.return,i)}}else mt(n,t,l,u);break;case 13:mt(n,t,l,u);break;case 23:break;case 22:_=t.stateNode,e=t.alternate,t.memoizedState!==null?_._visibility&2?mt(n,t,l,u):Pu(n,t):_._visibility&2?mt(n,t,l,u):(_._visibility|=2,eu(n,t,l,u,(t.subtreeFlags&10256)!==0)),a&2048&&oc(e,t);break;case 24:mt(n,t,l,u),a&2048&&hc(t.alternate,t);break;default:mt(n,t,l,u)}}function eu(n,t,l,u,a){for(a=a&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var _=n,e=t,c=l,i=u,r=e.flags;switch(e.tag){case 0:case 11:case 15:eu(_,e,c,i,a),ku(8,e);break;case 23:break;case 22:var g=e.stateNode;e.memoizedState!==null?g._visibility&2?eu(_,e,c,i,a):Pu(_,e):(g._visibility|=2,eu(_,e,c,i,a)),a&&r&2048&&oc(e.alternate,e);break;case 24:eu(_,e,c,i,a),a&&r&2048&&hc(e.alternate,e);break;default:eu(_,e,c,i,a)}t=t.sibling}}function Pu(n,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=n,u=t,a=u.flags;switch(u.tag){case 22:Pu(l,u),a&2048&&oc(u.alternate,u);break;case 24:Pu(l,u),a&2048&&hc(u.alternate,u);break;default:Pu(l,u)}t=t.sibling}}var na=8192;function cu(n){if(n.subtreeFlags&na)for(n=n.child;n!==null;)Qo(n),n=n.sibling}function Qo(n){switch(n.tag){case 26:cu(n),n.flags&na&&n.memoizedState!==null&&AX(rt,n.memoizedState,n.memoizedProps);break;case 5:cu(n);break;case 3:case 4:var t=rt;rt=d_(n.stateNode.containerInfo),cu(n),rt=t;break;case 22:n.memoizedState===null&&(t=n.alternate,t!==null&&t.memoizedState!==null?(t=na,na=16777216,cu(n),na=t):cu(n));break;default:cu(n)}}function Jo(n){var t=n.alternate;if(t!==null&&(n=t.child,n!==null)){t.child=null;do t=n.sibling,n.sibling=null,n=t;while(n!==null)}}function ta(n){var t=n.deletions;if((n.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];Un=u,Wo(u,n)}Jo(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Io(n),n=n.sibling}function Io(n){switch(n.tag){case 0:case 11:case 15:ta(n),n.flags&2048&&Ft(9,n,n.return);break;case 3:ta(n);break;case 12:ta(n);break;case 22:var t=n.stateNode;n.memoizedState!==null&&t._visibility&2&&(n.return===null||n.return.tag!==13)?(t._visibility&=-3,f_(n)):ta(n);break;default:ta(n)}}function f_(n){var t=n.deletions;if((n.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];Un=u,Wo(u,n)}Jo(n)}for(n=n.child;n!==null;){switch(t=n,t.tag){case 0:case 11:case 15:Ft(8,t,t.return),f_(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,f_(t));break;default:f_(t)}n=n.sibling}}function Wo(n,t){for(;Un!==null;){var l=Un;switch(l.tag){case 0:case 11:case 15:Ft(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var u=l.memoizedState.cachePool.pool;u!=null&&u.refCount++}break;case 24:Zu(l.memoizedState.cache)}if(u=l.child,u!==null)u.return=l,Un=u;else n:for(l=n;Un!==null;){u=Un;var a=u.sibling,_=u.return;if(Lo(u),u===l){Un=null;break n}if(a!==null){a.return=_,Un=a;break n}Un=_}}}var js={getCacheForType:function(n){var t=zn(gn),l=t.data.get(n);return l===void 0&&(l=n(),t.data.set(n,l)),l}},Vs=typeof WeakMap=="function"?WeakMap:Map,F=0,en=null,j=null,Q=0,P=0,nt=null,tl=!1,iu=!1,$c=!1,xt=0,sn=0,ll=0,Tl=0,sc=0,ot=0,fu=0,la=null,Gn=null,Xc=!1,rc=0,o_=1/0,h_=null,ul=null,Cn=0,al=null,ou=null,hu=0,Mc=0,Oc=null,ko=null,ua=0,gc=null;function tt(){if((F&2)!==0&&Q!==0)return Q&-Q;if(v.T!==null){var n=Fl;return n!==0?n:Sc()}return hi()}function Fo(){ot===0&&(ot=(Q&536870912)===0||k?ci():536870912);var n=ft.current;return n!==null&&(n.flags|=32),ot}function lt(n,t,l){(n===en&&(P===2||P===9)||n.cancelPendingCommit!==null)&&($u(n,0),_l(n,Q,ot,!1)),du(n,l),((F&2)===0||n!==en)&&(n===en&&((F&2)===0&&(Tl|=l),sn===4&&_l(n,Q,ot,!1)),Et(n))}function Po(n,t,l){if((F&6)!==0)throw Error(s(327));var u=!l&&(t&124)===0&&(t&n.expiredLanes)===0||yu(n,t),a=u?Js(n,t):dc(n,t,!0),_=u;do{if(a===0){iu&&!u&&_l(n,t,0,!1);break}else{if(l=n.current.alternate,_&&!Ks(l)){a=dc(n,t,!1),_=!1;continue}if(a===2){if(_=t,n.errorRecoveryDisabledLanes&_)var e=0;else e=n.pendingLanes&-536870913,e=e!==0?e:e&536870912?536870912:0;if(e!==0){t=e;n:{var c=n;a=la;var i=c.current.memoizedState.isDehydrated;if(i&&($u(c,e).flags|=256),e=dc(c,e,!1),e!==2){if($c&&!i){c.errorRecoveryDisabledLanes|=_,Tl|=_,a=4;break n}_=Gn,Gn=a,_!==null&&(Gn===null?Gn=_:Gn.push.apply(Gn,_))}a=e}if(_=!1,a!==2)continue}}if(a===1){$u(n,0),_l(n,t,0,!0);break}n:{switch(u=n,_=a,_){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:_l(u,t,ot,!tl);break n;case 2:Gn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(a=rc+300-gt(),10<a)){if(_l(u,t,ot,!tl),ma(u,0,!0)!==0)break n;u.timeoutHandle=Ah(nh.bind(null,u,l,Gn,h_,Xc,t,ot,Tl,fu,tl,_,2,-0,0),a);break n}nh(u,l,Gn,h_,Xc,t,ot,Tl,fu,tl,_,0,-0,0)}}break}while(!0);Et(n)}function nh(n,t,l,u,a,_,e,c,i,r,g,d,M,O){if(n.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(oa={stylesheets:null,count:0,unsuspend:CX},Qo(t),d=HX(),d!==null)){n.cancelPendingCommit=d(ch.bind(null,n,t,_,l,u,a,e,c,i,g,1,M,O)),_l(n,_,e,!r);return}ch(n,t,_,l,u,a,e,c,i)}function Ks(n){for(var t=n;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var u=0;u<l.length;u++){var a=l[u],_=a.getSnapshot;a=a.value;try{if(!Wn(_(),a))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _l(n,t,l,u){t&=~sc,t&=~Tl,n.suspendedLanes|=t,n.pingedLanes&=~t,u&&(n.warmLanes|=t),u=n.expirationTimes;for(var a=t;0<a;){var _=31-In(a),e=1<<_;u[_]=-1,a&=~e}l!==0&&fi(n,l,t)}function $_(){return(F&6)===0?(aa(0),!1):!0}function vc(){if(j!==null){if(P===0)var n=j.return;else n=j,Tt=Sl=null,we(n),au=null,Ju=0,n=j;for(;n!==null;)zo(n.alternate,n),n=n.return;j=null}}function $u(n,t){var l=n.timeoutHandle;l!==-1&&(n.timeoutHandle=-1,oX(l)),l=n.cancelPendingCommit,l!==null&&(n.cancelPendingCommit=null,l()),vc(),en=n,j=l=At(n.current,null),Q=t,P=0,nt=null,tl=!1,iu=yu(n,t),$c=!1,fu=ot=sc=Tl=ll=sn=0,Gn=la=null,Xc=!1,(t&8)!==0&&(t|=t&32);var u=n.entangledLanes;if(u!==0)for(n=n.entanglements,u&=t;0<u;){var a=31-In(u),_=1<<a;t|=n[a],u&=~_}return xt=t,Na(),l}function th(n,t){q=null,v.H=Pa,t===xu||t===Ga?(t=Of(),P=3):t===Xf?(t=Of(),P=4):P=t===go?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,nt=t,j===null&&(sn=1,a_(n,_t(t,n.current)))}function lh(){var n=v.H;return v.H=Pa,n===null?Pa:n}function uh(){var n=v.A;return v.A=js,n}function yc(){sn=4,tl||(Q&4194048)!==Q&&ft.current!==null||(iu=!0),(ll&134217727)===0&&(Tl&134217727)===0||en===null||_l(en,Q,ot,!1)}function dc(n,t,l){var u=F;F|=2;var a=lh(),_=uh();(en!==n||Q!==t)&&(h_=null,$u(n,t)),t=!1;var e=sn;n:do try{if(P!==0&&j!==null){var c=j,i=nt;switch(P){case 8:vc(),e=6;break n;case 3:case 2:case 9:case 6:ft.current===null&&(t=!0);var r=P;if(P=0,nt=null,su(n,c,i,r),l&&iu){e=0;break n}break;default:r=P,P=0,nt=null,su(n,c,i,r)}}Qs(),e=sn;break}catch(g){th(n,g)}while(!0);return t&&n.shellSuspendCounter++,Tt=Sl=null,F=u,v.H=a,v.A=_,j===null&&(en=null,Q=0,Na()),e}function Qs(){for(;j!==null;)ah(j)}function Js(n,t){var l=F;F|=2;var u=lh(),a=uh();en!==n||Q!==t?(h_=null,o_=gt()+500,$u(n,t)):iu=yu(n,t);n:do try{if(P!==0&&j!==null){t=j;var _=nt;t:switch(P){case 1:P=0,nt=null,su(n,t,_,1);break;case 2:case 9:if(rf(_)){P=0,nt=null,_h(t);break}t=function(){P!==2&&P!==9||en!==n||(P=7),Et(n)},_.then(t,t);break n;case 3:P=7;break n;case 4:P=5;break n;case 7:rf(_)?(P=0,nt=null,_h(t)):(P=0,nt=null,su(n,t,_,7));break;case 5:var e=null;switch(j.tag){case 26:e=j.memoizedState;case 5:case 27:var c=j;if(!e||Bh(e)){P=0,nt=null;var i=c.sibling;if(i!==null)j=i;else{var r=c.return;r!==null?(j=r,s_(r)):j=null}break t}}P=0,nt=null,su(n,t,_,5);break;case 6:P=0,nt=null,su(n,t,_,6);break;case 8:vc(),sn=6;break n;default:throw Error(s(462))}}Is();break}catch(g){th(n,g)}while(!0);return Tt=Sl=null,v.H=u,v.A=a,F=l,j!==null?0:(en=null,Q=0,Na(),sn)}function Is(){for(;j!==null&&!O$();)ah(j)}function ah(n){var t=To(n.alternate,n,xt);n.memoizedProps=n.pendingProps,t===null?s_(n):j=t}function _h(n){var t=n,l=t.alternate;switch(t.tag){case 15:case 0:t=So(l,t,t.pendingProps,t.type,void 0,Q);break;case 11:t=So(l,t,t.pendingProps,t.type.render,t.ref,Q);break;case 5:we(t);default:zo(l,t),t=j=af(t,xt),t=To(l,t,xt)}n.memoizedProps=n.pendingProps,t===null?s_(n):j=t}function su(n,t,l,u){Tt=Sl=null,we(t),au=null,Ju=0;var a=t.return;try{if(Ys(n,a,t,l,Q)){sn=1,a_(n,_t(l,n.current)),j=null;return}}catch(_){if(a!==null)throw j=a,_;sn=1,a_(n,_t(l,n.current)),j=null;return}t.flags&32768?(k||u===1?n=!0:iu||(Q&536870912)!==0?n=!1:(tl=n=!0,(u===2||u===9||u===3||u===6)&&(u=ft.current,u!==null&&u.tag===13&&(u.flags|=16384))),eh(t,n)):s_(t)}function s_(n){var t=n;do{if((t.flags&32768)!==0){eh(t,tl);return}n=t.return;var l=Bs(t.alternate,t,xt);if(l!==null){j=l;return}if(t=t.sibling,t!==null){j=t;return}j=t=n}while(t!==null);sn===0&&(sn=5)}function eh(n,t){do{var l=Ls(n.alternate,n);if(l!==null){l.flags&=32767,j=l;return}if(l=n.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(n=n.sibling,n!==null)){j=n;return}j=n=l}while(n!==null);sn=6,j=null}function ch(n,t,l,u,a,_,e,c,i){n.cancelPendingCommit=null;do X_();while(Cn!==0);if((F&6)!==0)throw Error(s(327));if(t!==null){if(t===n.current)throw Error(s(177));if(_=t.lanes|t.childLanes,_|=he,C$(n,l,_,e,c,i),n===en&&(j=en=null,Q=0),ou=t,al=n,hu=l,Mc=_,Oc=a,ko=u,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(n.callbackNode=null,n.callbackPriority=0,Ps(va,function(){return $h(),null})):(n.callbackNode=null,n.callbackPriority=0),u=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||u){u=v.T,v.T=null,a=S.p,S.p=2,e=F,F|=4;try{qs(n,t,l)}finally{F=e,S.p=a,v.T=u}}Cn=1,ih(),fh(),oh()}}function ih(){if(Cn===1){Cn=0;var n=al,t=ou,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=v.T,v.T=null;var u=S.p;S.p=2;var a=F;F|=4;try{jo(t,n);var _=zc,e=Ji(n.containerInfo),c=_.focusedElem,i=_.selectionRange;if(e!==c&&c&&c.ownerDocument&&Qi(c.ownerDocument.documentElement,c)){if(i!==null&&ee(c)){var r=i.start,g=i.end;if(g===void 0&&(g=r),"selectionStart"in c)c.selectionStart=r,c.selectionEnd=Math.min(g,c.value.length);else{var d=c.ownerDocument||document,M=d&&d.defaultView||window;if(M.getSelection){var O=M.getSelection(),Y=c.textContent.length,R=Math.min(i.start,Y),ln=i.end===void 0?R:Math.min(i.end,Y);!O.extend&&R>ln&&(e=ln,ln=R,R=e);var h=Ki(c,R),o=Ki(c,ln);if(h&&o&&(O.rangeCount!==1||O.anchorNode!==h.node||O.anchorOffset!==h.offset||O.focusNode!==o.node||O.focusOffset!==o.offset)){var X=d.createRange();X.setStart(h.node,h.offset),O.removeAllRanges(),R>ln?(O.addRange(X),O.extend(o.node,o.offset)):(X.setEnd(o.node,o.offset),O.addRange(X))}}}}for(d=[],O=c;O=O.parentNode;)O.nodeType===1&&d.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<d.length;c++){var y=d[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}b_=!!pc,zc=pc=null}finally{F=a,S.p=u,v.T=l}}n.current=t,Cn=2}}function fh(){if(Cn===2){Cn=0;var n=al,t=ou,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=v.T,v.T=null;var u=S.p;S.p=2;var a=F;F|=4;try{Bo(n,t.alternate,t)}finally{F=a,S.p=u,v.T=l}}Cn=3}}function oh(){if(Cn===4||Cn===3){Cn=0,g$();var n=al,t=ou,l=hu,u=ko;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Cn=5:(Cn=0,ou=al=null,hh(n,n.pendingLanes));var a=n.pendingLanes;if(a===0&&(ul=null),x_(l),t=t.stateNode,Jn&&typeof Jn.onCommitFiberRoot=="function")try{Jn.onCommitFiberRoot(vu,t,void 0,(t.current.flags&128)===128)}catch{}if(u!==null){t=v.T,a=S.p,S.p=2,v.T=null;try{for(var _=n.onRecoverableError,e=0;e<u.length;e++){var c=u[e];_(c.value,{componentStack:c.stack})}}finally{v.T=t,S.p=a}}(hu&3)!==0&&X_(),Et(n),a=n.pendingLanes,(l&4194090)!==0&&(a&42)!==0?n===gc?ua++:(ua=0,gc=n):ua=0,aa(0)}}function hh(n,t){(n.pooledCacheLanes&=t)===0&&(t=n.pooledCache,t!=null&&(n.pooledCache=null,Zu(t)))}function X_(n){return ih(),fh(),oh(),$h()}function $h(){if(Cn!==5)return!1;var n=al,t=Mc;Mc=0;var l=x_(hu),u=v.T,a=S.p;try{S.p=32>l?32:l,v.T=null,l=Oc,Oc=null;var _=al,e=hu;if(Cn=0,ou=al=null,hu=0,(F&6)!==0)throw Error(s(331));var c=F;if(F|=4,Io(_.current),Ko(_,_.current,e,l),F=c,aa(0,!1),Jn&&typeof Jn.onPostCommitFiberRoot=="function")try{Jn.onPostCommitFiberRoot(vu,_)}catch{}return!0}finally{S.p=a,v.T=u,hh(n,t)}}function sh(n,t,l){t=_t(l,t),t=We(n.stateNode,t,2),n=Jt(n,t,2),n!==null&&(du(n,2),Et(n))}function an(n,t,l){if(n.tag===3)sh(n,n,l);else for(;t!==null;){if(t.tag===3){sh(t,n,l);break}else if(t.tag===1){var u=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(ul===null||!ul.has(u))){n=_t(l,n),l=Mo(2),u=Jt(t,l,2),u!==null&&(Oo(l,u,t,n),du(u,2),Et(u));break}}t=t.return}}function mc(n,t,l){var u=n.pingCache;if(u===null){u=n.pingCache=new Vs;var a=new Set;u.set(t,a)}else a=u.get(t),a===void 0&&(a=new Set,u.set(t,a));a.has(l)||($c=!0,a.add(l),n=Ws.bind(null,n,t,l),t.then(n,n))}function Ws(n,t,l){var u=n.pingCache;u!==null&&u.delete(t),n.pingedLanes|=n.suspendedLanes&l,n.warmLanes&=~l,en===n&&(Q&l)===l&&(sn===4||sn===3&&(Q&62914560)===Q&&300>gt()-rc?(F&2)===0&&$u(n,0):sc|=l,fu===Q&&(fu=0)),Et(n)}function Xh(n,t){t===0&&(t=ii()),n=Jl(n,t),n!==null&&(du(n,t),Et(n))}function ks(n){var t=n.memoizedState,l=0;t!==null&&(l=t.retryLane),Xh(n,l)}function Fs(n,t){var l=0;switch(n.tag){case 13:var u=n.stateNode,a=n.memoizedState;a!==null&&(l=a.retryLane);break;case 19:u=n.stateNode;break;case 22:u=n.stateNode._retryCache;break;default:throw Error(s(314))}u!==null&&u.delete(t),Xh(n,l)}function Ps(n,t){return R_(n,t)}var r_=null,Xu=null,Ec=!1,M_=!1,Uc=!1,pl=0;function Et(n){n!==Xu&&n.next===null&&(Xu===null?r_=Xu=n:Xu=Xu.next=n),M_=!0,Ec||(Ec=!0,tX())}function aa(n,t){if(!Uc&&M_){Uc=!0;do for(var l=!1,u=r_;u!==null;){if(n!==0){var a=u.pendingLanes;if(a===0)var _=0;else{var e=u.suspendedLanes,c=u.pingedLanes;_=(1<<31-In(42|n)+1)-1,_&=a&~(e&~c),_=_&201326741?_&201326741|1:_?_|2:0}_!==0&&(l=!0,gh(u,_))}else _=Q,_=ma(u,u===en?_:0,u.cancelPendingCommit!==null||u.timeoutHandle!==-1),(_&3)===0||yu(u,_)||(l=!0,gh(u,_));u=u.next}while(l);Uc=!1}}function nX(){rh()}function rh(){M_=Ec=!1;var n=0;pl!==0&&(fX()&&(n=pl),pl=0);for(var t=gt(),l=null,u=r_;u!==null;){var a=u.next,_=Mh(u,t);_===0?(u.next=null,l===null?r_=a:l.next=a,a===null&&(Xu=l)):(l=u,(n!==0||(_&3)!==0)&&(M_=!0)),u=a}aa(n)}function Mh(n,t){for(var l=n.suspendedLanes,u=n.pingedLanes,a=n.expirationTimes,_=n.pendingLanes&-62914561;0<_;){var e=31-In(_),c=1<<e,i=a[e];i===-1?((c&l)===0||(c&u)!==0)&&(a[e]=b$(c,t)):i<=t&&(n.expiredLanes|=c),_&=~c}if(t=en,l=Q,l=ma(n,n===t?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),u=n.callbackNode,l===0||n===t&&(P===2||P===9)||n.cancelPendingCommit!==null)return u!==null&&u!==null&&w_(u),n.callbackNode=null,n.callbackPriority=0;if((l&3)===0||yu(n,l)){if(t=l&-l,t===n.callbackPriority)return t;switch(u!==null&&w_(u),x_(l)){case 2:case 8:l=_i;break;case 32:l=va;break;case 268435456:l=ei;break;default:l=va}return u=Oh.bind(null,n),l=R_(l,u),n.callbackPriority=t,n.callbackNode=l,t}return u!==null&&u!==null&&w_(u),n.callbackPriority=2,n.callbackNode=null,2}function Oh(n,t){if(Cn!==0&&Cn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var l=n.callbackNode;if(X_()&&n.callbackNode!==l)return null;var u=Q;return u=ma(n,n===en?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),u===0?null:(Po(n,u,t),Mh(n,gt()),n.callbackNode!=null&&n.callbackNode===l?Oh.bind(null,n):null)}function gh(n,t){if(X_())return null;Po(n,t,!0)}function tX(){hX(function(){(F&6)!==0?R_(ai,nX):rh()})}function Sc(){return pl===0&&(pl=ci()),pl}function vh(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Ca(""+n)}function yh(n,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,n.id&&l.setAttribute("form",n.id),t.parentNode.insertBefore(l,t),n=new FormData(n),l.parentNode.removeChild(l),n}function lX(n,t,l,u,a){if(t==="submit"&&l&&l.stateNode===a){var _=vh((a[xn]||null).action),e=u.submitter;e&&(t=(t=e[xn]||null)?vh(t.formAction):e.getAttribute("formAction"),t!==null&&(_=t,e=null));var c=new Ta("action","action",null,u,a);n.push({event:c,listeners:[{instance:null,listener:function(){if(u.defaultPrevented){if(pl!==0){var i=e?yh(a,e):new FormData(a);Ve(l,{pending:!0,data:i,method:a.method,action:_},null,i)}}else typeof _=="function"&&(c.preventDefault(),i=e?yh(a,e):new FormData(a),Ve(l,{pending:!0,data:i,method:a.method,action:_},_,i))},currentTarget:a}]})}}for(var bc=0;bc<oe.length;bc++){var Cc=oe[bc],uX=Cc.toLowerCase(),aX=Cc[0].toUpperCase()+Cc.slice(1);Xt(uX,"on"+aX)}Xt(ki,"onAnimationEnd"),Xt(Fi,"onAnimationIteration"),Xt(Pi,"onAnimationStart"),Xt("dblclick","onDoubleClick"),Xt("focusin","onFocus"),Xt("focusout","onBlur"),Xt(ds,"onTransitionRun"),Xt(ms,"onTransitionStart"),Xt(Es,"onTransitionCancel"),Xt(nf,"onTransitionEnd"),Yl("onMouseEnter",["mouseout","mouseover"]),Yl("onMouseLeave",["mouseout","mouseover"]),Yl("onPointerEnter",["pointerout","pointerover"]),Yl("onPointerLeave",["pointerout","pointerover"]),Ml("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ml("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ml("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ml("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ml("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ml("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_X=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_a));function dh(n,t){t=(t&4)!==0;for(var l=0;l<n.length;l++){var u=n[l],a=u.event;u=u.listeners;n:{var _=void 0;if(t)for(var e=u.length-1;0<=e;e--){var c=u[e],i=c.instance,r=c.currentTarget;if(c=c.listener,i!==_&&a.isPropagationStopped())break n;_=c,a.currentTarget=r;try{_(a)}catch(g){u_(g)}a.currentTarget=null,_=i}else for(e=0;e<u.length;e++){if(c=u[e],i=c.instance,r=c.currentTarget,c=c.listener,i!==_&&a.isPropagationStopped())break n;_=c,a.currentTarget=r;try{_(a)}catch(g){u_(g)}a.currentTarget=null,_=i}}}}function V(n,t){var l=t[B_];l===void 0&&(l=t[B_]=new Set);var u=n+"__bubble";l.has(u)||(mh(t,n,2,!1),l.add(u))}function Ac(n,t,l){var u=0;t&&(u|=4),mh(l,n,u,t)}var O_="_reactListening"+Math.random().toString(36).slice(2);function Hc(n){if(!n[O_]){n[O_]=!0,si.forEach(function(l){l!=="selectionchange"&&(_X.has(l)||Ac(l,!1,n),Ac(l,!0,n))});var t=n.nodeType===9?n:n.ownerDocument;t===null||t[O_]||(t[O_]=!0,Ac("selectionchange",!1,t))}}function mh(n,t,l,u){switch(Kh(t)){case 2:var a=pX;break;case 8:a=zX;break;default:a=Gc}l=a.bind(null,t,l,n),a=void 0,!k_||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),u?a!==void 0?n.addEventListener(t,l,{capture:!0,passive:a}):n.addEventListener(t,l,!0):a!==void 0?n.addEventListener(t,l,{passive:a}):n.addEventListener(t,l,!1)}function Dc(n,t,l,u,a){var _=u;if((t&1)===0&&(t&2)===0&&u!==null)n:for(;;){if(u===null)return;var e=u.tag;if(e===3||e===4){var c=u.stateNode.containerInfo;if(c===a)break;if(e===4)for(e=u.return;e!==null;){var i=e.tag;if((i===3||i===4)&&e.stateNode.containerInfo===a)return;e=e.return}for(;c!==null;){if(e=Rl(c),e===null)return;if(i=e.tag,i===5||i===6||i===26||i===27){u=_=e;continue n}c=c.parentNode}}u=u.return}Ci(function(){var r=_,g=I_(l),d=[];n:{var M=tf.get(n);if(M!==void 0){var O=Ta,Y=n;switch(n){case"keypress":if(Ha(l)===0)break n;case"keydown":case"keyup":O=P$;break;case"focusin":Y="focus",O=te;break;case"focusout":Y="blur",O=te;break;case"beforeblur":case"afterblur":O=te;break;case"click":if(l.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=Di;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=L$;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=ls;break;case ki:case Fi:case Pi:O=j$;break;case nf:O=as;break;case"scroll":case"scrollend":O=x$;break;case"wheel":O=es;break;case"copy":case"cut":case"paste":O=K$;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=pi;break;case"toggle":case"beforetoggle":O=is}var R=(t&4)!==0,ln=!R&&(n==="scroll"||n==="scrollend"),h=R?M!==null?M+"Capture":null:M;R=[];for(var o=r,X;o!==null;){var y=o;if(X=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||X===null||h===null||(y=Uu(o,h),y!=null&&R.push(ea(o,y,X))),ln)break;o=o.return}0<R.length&&(M=new O(M,Y,null,l,g),d.push({event:M,listeners:R}))}}if((t&7)===0){n:{if(M=n==="mouseover"||n==="pointerover",O=n==="mouseout"||n==="pointerout",M&&l!==J_&&(Y=l.relatedTarget||l.fromElement)&&(Rl(Y)||Y[Nl]))break n;if((O||M)&&(M=g.window===g?g:(M=g.ownerDocument)?M.defaultView||M.parentWindow:window,O?(Y=l.relatedTarget||l.toElement,O=r,Y=Y?Rl(Y):null,Y!==null&&(ln=x(Y),R=Y.tag,Y!==ln||R!==5&&R!==27&&R!==6)&&(Y=null)):(O=null,Y=r),O!==Y)){if(R=Di,y="onMouseLeave",h="onMouseEnter",o="mouse",(n==="pointerout"||n==="pointerover")&&(R=pi,y="onPointerLeave",h="onPointerEnter",o="pointer"),ln=O==null?M:Eu(O),X=Y==null?M:Eu(Y),M=new R(y,o+"leave",O,l,g),M.target=ln,M.relatedTarget=X,y=null,Rl(g)===r&&(R=new R(h,o+"enter",Y,l,g),R.target=X,R.relatedTarget=ln,y=R),ln=y,O&&Y)t:{for(R=O,h=Y,o=0,X=R;X;X=ru(X))o++;for(X=0,y=h;y;y=ru(y))X++;for(;0<o-X;)R=ru(R),o--;for(;0<X-o;)h=ru(h),X--;for(;o--;){if(R===h||h!==null&&R===h.alternate)break t;R=ru(R),h=ru(h)}R=null}else R=null;O!==null&&Eh(d,M,O,R,!1),Y!==null&&ln!==null&&Eh(d,ln,Y,R,!0)}}n:{if(M=r?Eu(r):window,O=M.nodeName&&M.nodeName.toLowerCase(),O==="select"||O==="input"&&M.type==="file")var C=Bi;else if(Yi(M))if(Li)C=gs;else{C=Ms;var G=rs}else O=M.nodeName,!O||O.toLowerCase()!=="input"||M.type!=="checkbox"&&M.type!=="radio"?r&&Q_(r.elementType)&&(C=Bi):C=Os;if(C&&(C=C(n,r))){xi(d,C,l,g);break n}G&&G(n,M,r),n==="focusout"&&r&&M.type==="number"&&r.memoizedProps.value!=null&&K_(M,"number",M.value)}switch(G=r?Eu(r):window,n){case"focusin":(Yi(G)||G.contentEditable==="true")&&(Vl=G,ce=r,pu=null);break;case"focusout":pu=ce=Vl=null;break;case"mousedown":ie=!0;break;case"contextmenu":case"mouseup":case"dragend":ie=!1,Ii(d,l,g);break;case"selectionchange":if(ys)break;case"keydown":case"keyup":Ii(d,l,g)}var T;if(ue)n:{switch(n){case"compositionstart":var w="onCompositionStart";break n;case"compositionend":w="onCompositionEnd";break n;case"compositionupdate":w="onCompositionUpdate";break n}w=void 0}else jl?wi(n,l)&&(w="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(w="onCompositionStart");w&&(zi&&l.locale!=="ko"&&(jl||w!=="onCompositionStart"?w==="onCompositionEnd"&&jl&&(T=Ai()):(jt=g,F_="value"in jt?jt.value:jt.textContent,jl=!0)),G=g_(r,w),0<G.length&&(w=new Ti(w,n,null,l,g),d.push({event:w,listeners:G}),T?w.data=T:(T=Zi(l),T!==null&&(w.data=T)))),(T=os?hs(n,l):$s(n,l))&&(w=g_(r,"onBeforeInput"),0<w.length&&(G=new Ti("onBeforeInput","beforeinput",null,l,g),d.push({event:G,listeners:w}),G.data=T)),lX(d,n,r,l,g)}dh(d,t)})}function ea(n,t,l){return{instance:n,listener:t,currentTarget:l}}function g_(n,t){for(var l=t+"Capture",u=[];n!==null;){var a=n,_=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||_===null||(a=Uu(n,l),a!=null&&u.unshift(ea(n,a,_)),a=Uu(n,t),a!=null&&u.push(ea(n,a,_))),n.tag===3)return u;n=n.return}return[]}function ru(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function Eh(n,t,l,u,a){for(var _=t._reactName,e=[];l!==null&&l!==u;){var c=l,i=c.alternate,r=c.stateNode;if(c=c.tag,i!==null&&i===u)break;c!==5&&c!==26&&c!==27||r===null||(i=r,a?(r=Uu(l,_),r!=null&&e.unshift(ea(l,r,i))):a||(r=Uu(l,_),r!=null&&e.push(ea(l,r,i)))),l=l.return}e.length!==0&&n.push({event:t,listeners:e})}var eX=/\r\n?/g,cX=/\u0000|\uFFFD/g;function Uh(n){return(typeof n=="string"?n:""+n).replace(eX,`
`).replace(cX,"")}function Sh(n,t){return t=Uh(t),Uh(n)===t}function v_(){}function tn(n,t,l,u,a,_){switch(l){case"children":typeof u=="string"?t==="body"||t==="textarea"&&u===""||Ll(n,u):(typeof u=="number"||typeof u=="bigint")&&t!=="body"&&Ll(n,""+u);break;case"className":Ua(n,"class",u);break;case"tabIndex":Ua(n,"tabindex",u);break;case"dir":case"role":case"viewBox":case"width":case"height":Ua(n,l,u);break;case"style":Si(n,u,_);break;case"data":if(t!=="object"){Ua(n,"data",u);break}case"src":case"href":if(u===""&&(t!=="a"||l!=="href")){n.removeAttribute(l);break}if(u==null||typeof u=="function"||typeof u=="symbol"||typeof u=="boolean"){n.removeAttribute(l);break}u=Ca(""+u),n.setAttribute(l,u);break;case"action":case"formAction":if(typeof u=="function"){n.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof _=="function"&&(l==="formAction"?(t!=="input"&&tn(n,t,"name",a.name,a,null),tn(n,t,"formEncType",a.formEncType,a,null),tn(n,t,"formMethod",a.formMethod,a,null),tn(n,t,"formTarget",a.formTarget,a,null)):(tn(n,t,"encType",a.encType,a,null),tn(n,t,"method",a.method,a,null),tn(n,t,"target",a.target,a,null)));if(u==null||typeof u=="symbol"||typeof u=="boolean"){n.removeAttribute(l);break}u=Ca(""+u),n.setAttribute(l,u);break;case"onClick":u!=null&&(n.onclick=v_);break;case"onScroll":u!=null&&V("scroll",n);break;case"onScrollEnd":u!=null&&V("scrollend",n);break;case"dangerouslySetInnerHTML":if(u!=null){if(typeof u!="object"||!("__html"in u))throw Error(s(61));if(l=u.__html,l!=null){if(a.children!=null)throw Error(s(60));n.innerHTML=l}}break;case"multiple":n.multiple=u&&typeof u!="function"&&typeof u!="symbol";break;case"muted":n.muted=u&&typeof u!="function"&&typeof u!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(u==null||typeof u=="function"||typeof u=="boolean"||typeof u=="symbol"){n.removeAttribute("xlink:href");break}l=Ca(""+u),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":u!=null&&typeof u!="function"&&typeof u!="symbol"?n.setAttribute(l,""+u):n.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":u&&typeof u!="function"&&typeof u!="symbol"?n.setAttribute(l,""):n.removeAttribute(l);break;case"capture":case"download":u===!0?n.setAttribute(l,""):u!==!1&&u!=null&&typeof u!="function"&&typeof u!="symbol"?n.setAttribute(l,u):n.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":u!=null&&typeof u!="function"&&typeof u!="symbol"&&!isNaN(u)&&1<=u?n.setAttribute(l,u):n.removeAttribute(l);break;case"rowSpan":case"start":u==null||typeof u=="function"||typeof u=="symbol"||isNaN(u)?n.removeAttribute(l):n.setAttribute(l,u);break;case"popover":V("beforetoggle",n),V("toggle",n),Ea(n,"popover",u);break;case"xlinkActuate":bt(n,"http://www.w3.org/1999/xlink","xlink:actuate",u);break;case"xlinkArcrole":bt(n,"http://www.w3.org/1999/xlink","xlink:arcrole",u);break;case"xlinkRole":bt(n,"http://www.w3.org/1999/xlink","xlink:role",u);break;case"xlinkShow":bt(n,"http://www.w3.org/1999/xlink","xlink:show",u);break;case"xlinkTitle":bt(n,"http://www.w3.org/1999/xlink","xlink:title",u);break;case"xlinkType":bt(n,"http://www.w3.org/1999/xlink","xlink:type",u);break;case"xmlBase":bt(n,"http://www.w3.org/XML/1998/namespace","xml:base",u);break;case"xmlLang":bt(n,"http://www.w3.org/XML/1998/namespace","xml:lang",u);break;case"xmlSpace":bt(n,"http://www.w3.org/XML/1998/namespace","xml:space",u);break;case"is":Ea(n,"is",u);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=Z$.get(l)||l,Ea(n,l,u))}}function Tc(n,t,l,u,a,_){switch(l){case"style":Si(n,u,_);break;case"dangerouslySetInnerHTML":if(u!=null){if(typeof u!="object"||!("__html"in u))throw Error(s(61));if(l=u.__html,l!=null){if(a.children!=null)throw Error(s(60));n.innerHTML=l}}break;case"children":typeof u=="string"?Ll(n,u):(typeof u=="number"||typeof u=="bigint")&&Ll(n,""+u);break;case"onScroll":u!=null&&V("scroll",n);break;case"onScrollEnd":u!=null&&V("scrollend",n);break;case"onClick":u!=null&&(n.onclick=v_);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Xi.hasOwnProperty(l))n:{if(l[0]==="o"&&l[1]==="n"&&(a=l.endsWith("Capture"),t=l.slice(2,a?l.length-7:void 0),_=n[xn]||null,_=_!=null?_[l]:null,typeof _=="function"&&n.removeEventListener(t,_,a),typeof u=="function")){typeof _!="function"&&_!==null&&(l in n?n[l]=null:n.hasAttribute(l)&&n.removeAttribute(l)),n.addEventListener(t,u,a);break n}l in n?n[l]=u:u===!0?n.setAttribute(l,""):Ea(n,l,u)}}}function An(n,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":V("error",n),V("load",n);var u=!1,a=!1,_;for(_ in l)if(l.hasOwnProperty(_)){var e=l[_];if(e!=null)switch(_){case"src":u=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:tn(n,t,_,e,l,null)}}a&&tn(n,t,"srcSet",l.srcSet,l,null),u&&tn(n,t,"src",l.src,l,null);return;case"input":V("invalid",n);var c=_=e=a=null,i=null,r=null;for(u in l)if(l.hasOwnProperty(u)){var g=l[u];if(g!=null)switch(u){case"name":a=g;break;case"type":e=g;break;case"checked":i=g;break;case"defaultChecked":r=g;break;case"value":_=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(s(137,t));break;default:tn(n,t,u,g,l,null)}}di(n,_,c,i,r,e,a,!1),Sa(n);return;case"select":V("invalid",n),u=e=_=null;for(a in l)if(l.hasOwnProperty(a)&&(c=l[a],c!=null))switch(a){case"value":_=c;break;case"defaultValue":e=c;break;case"multiple":u=c;default:tn(n,t,a,c,l,null)}t=_,l=e,n.multiple=!!u,t!=null?Bl(n,!!u,t,!1):l!=null&&Bl(n,!!u,l,!0);return;case"textarea":V("invalid",n),_=a=u=null;for(e in l)if(l.hasOwnProperty(e)&&(c=l[e],c!=null))switch(e){case"value":u=c;break;case"defaultValue":a=c;break;case"children":_=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:tn(n,t,e,c,l,null)}Ei(n,u,a,_),Sa(n);return;case"option":for(i in l)if(l.hasOwnProperty(i)&&(u=l[i],u!=null))switch(i){case"selected":n.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:tn(n,t,i,u,l,null)}return;case"dialog":V("beforetoggle",n),V("toggle",n),V("cancel",n),V("close",n);break;case"iframe":case"object":V("load",n);break;case"video":case"audio":for(u=0;u<_a.length;u++)V(_a[u],n);break;case"image":V("error",n),V("load",n);break;case"details":V("toggle",n);break;case"embed":case"source":case"link":V("error",n),V("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in l)if(l.hasOwnProperty(r)&&(u=l[r],u!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:tn(n,t,r,u,l,null)}return;default:if(Q_(t)){for(g in l)l.hasOwnProperty(g)&&(u=l[g],u!==void 0&&Tc(n,t,g,u,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(u=l[c],u!=null&&tn(n,t,c,u,l,null))}function iX(n,t,l,u){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,_=null,e=null,c=null,i=null,r=null,g=null;for(O in l){var d=l[O];if(l.hasOwnProperty(O)&&d!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":i=d;default:u.hasOwnProperty(O)||tn(n,t,O,null,u,d)}}for(var M in u){var O=u[M];if(d=l[M],u.hasOwnProperty(M)&&(O!=null||d!=null))switch(M){case"type":_=O;break;case"name":a=O;break;case"checked":r=O;break;case"defaultChecked":g=O;break;case"value":e=O;break;case"defaultValue":c=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(s(137,t));break;default:O!==d&&tn(n,t,M,O,u,d)}}V_(n,e,c,i,r,g,_,a);return;case"select":O=e=c=M=null;for(_ in l)if(i=l[_],l.hasOwnProperty(_)&&i!=null)switch(_){case"value":break;case"multiple":O=i;default:u.hasOwnProperty(_)||tn(n,t,_,null,u,i)}for(a in u)if(_=u[a],i=l[a],u.hasOwnProperty(a)&&(_!=null||i!=null))switch(a){case"value":M=_;break;case"defaultValue":c=_;break;case"multiple":e=_;default:_!==i&&tn(n,t,a,_,u,i)}t=c,l=e,u=O,M!=null?Bl(n,!!l,M,!1):!!u!=!!l&&(t!=null?Bl(n,!!l,t,!0):Bl(n,!!l,l?[]:"",!1));return;case"textarea":O=M=null;for(c in l)if(a=l[c],l.hasOwnProperty(c)&&a!=null&&!u.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:tn(n,t,c,null,u,a)}for(e in u)if(a=u[e],_=l[e],u.hasOwnProperty(e)&&(a!=null||_!=null))switch(e){case"value":M=a;break;case"defaultValue":O=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(s(91));break;default:a!==_&&tn(n,t,e,a,u,_)}mi(n,M,O);return;case"option":for(var Y in l)if(M=l[Y],l.hasOwnProperty(Y)&&M!=null&&!u.hasOwnProperty(Y))switch(Y){case"selected":n.selected=!1;break;default:tn(n,t,Y,null,u,M)}for(i in u)if(M=u[i],O=l[i],u.hasOwnProperty(i)&&M!==O&&(M!=null||O!=null))switch(i){case"selected":n.selected=M&&typeof M!="function"&&typeof M!="symbol";break;default:tn(n,t,i,M,u,O)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var R in l)M=l[R],l.hasOwnProperty(R)&&M!=null&&!u.hasOwnProperty(R)&&tn(n,t,R,null,u,M);for(r in u)if(M=u[r],O=l[r],u.hasOwnProperty(r)&&M!==O&&(M!=null||O!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(s(137,t));break;default:tn(n,t,r,M,u,O)}return;default:if(Q_(t)){for(var ln in l)M=l[ln],l.hasOwnProperty(ln)&&M!==void 0&&!u.hasOwnProperty(ln)&&Tc(n,t,ln,void 0,u,M);for(g in u)M=u[g],O=l[g],!u.hasOwnProperty(g)||M===O||M===void 0&&O===void 0||Tc(n,t,g,M,u,O);return}}for(var h in l)M=l[h],l.hasOwnProperty(h)&&M!=null&&!u.hasOwnProperty(h)&&tn(n,t,h,null,u,M);for(d in u)M=u[d],O=l[d],!u.hasOwnProperty(d)||M===O||M==null&&O==null||tn(n,t,d,M,u,O)}var pc=null,zc=null;function y_(n){return n.nodeType===9?n:n.ownerDocument}function bh(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ch(n,t){if(n===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&t==="foreignObject"?0:n}function Nc(n,t){return n==="textarea"||n==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Rc=null;function fX(){var n=window.event;return n&&n.type==="popstate"?n===Rc?!1:(Rc=n,!0):(Rc=null,!1)}var Ah=typeof setTimeout=="function"?setTimeout:void 0,oX=typeof clearTimeout=="function"?clearTimeout:void 0,Hh=typeof Promise=="function"?Promise:void 0,hX=typeof queueMicrotask=="function"?queueMicrotask:typeof Hh<"u"?function(n){return Hh.resolve(null).then(n).catch($X)}:Ah;function $X(n){setTimeout(function(){throw n})}function el(n){return n==="head"}function Dh(n,t){var l=t,u=0,a=0;do{var _=l.nextSibling;if(n.removeChild(l),_&&_.nodeType===8)if(l=_.data,l==="/$"){if(0<u&&8>u){l=u;var e=n.ownerDocument;if(l&1&&ca(e.documentElement),l&2&&ca(e.body),l&4)for(l=e.head,ca(l),e=l.firstChild;e;){var c=e.nextSibling,i=e.nodeName;e[mu]||i==="SCRIPT"||i==="STYLE"||i==="LINK"&&e.rel.toLowerCase()==="stylesheet"||l.removeChild(e),e=c}}if(a===0){n.removeChild(_),ra(t);return}a--}else l==="$"||l==="$?"||l==="$!"?a++:u=l.charCodeAt(0)-48;else u=0;l=_}while(l);ra(t)}function wc(n){var t=n.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":wc(l),L_(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}n.removeChild(l)}}function sX(n,t,l,u){for(;n.nodeType===1;){var a=l;if(n.nodeName.toLowerCase()!==t.toLowerCase()){if(!u&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(u){if(!n[mu])switch(t){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(_=n.getAttribute("rel"),_==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(_!==a.rel||n.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||n.getAttribute("title")!==(a.title==null?null:a.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(_=n.getAttribute("src"),(_!==(a.src==null?null:a.src)||n.getAttribute("type")!==(a.type==null?null:a.type)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&_&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(t==="input"&&n.type==="hidden"){var _=a.name==null?null:""+a.name;if(a.type==="hidden"&&n.getAttribute("name")===_)return n}else return n;if(n=Mt(n.nextSibling),n===null)break}return null}function XX(n,t,l){if(t==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!l||(n=Mt(n.nextSibling),n===null))return null;return n}function Zc(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState==="complete"}function rX(n,t){var l=n.ownerDocument;if(n.data!=="$?"||l.readyState==="complete")t();else{var u=function(){t(),l.removeEventListener("DOMContentLoaded",u)};l.addEventListener("DOMContentLoaded",u),n._reactRetry=u}}function Mt(n){for(;n!=null;n=n.nextSibling){var t=n.nodeType;if(t===1||t===3)break;if(t===8){if(t=n.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return n}var Yc=null;function Th(n){n=n.previousSibling;for(var t=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(t===0)return n;t--}else l==="/$"&&t++}n=n.previousSibling}return null}function ph(n,t,l){switch(t=y_(l),n){case"html":if(n=t.documentElement,!n)throw Error(s(452));return n;case"head":if(n=t.head,!n)throw Error(s(453));return n;case"body":if(n=t.body,!n)throw Error(s(454));return n;default:throw Error(s(451))}}function ca(n){for(var t=n.attributes;t.length;)n.removeAttributeNode(t[0]);L_(n)}var ht=new Map,zh=new Set;function d_(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var Bt=S.d;S.d={f:MX,r:OX,D:gX,C:vX,L:yX,m:dX,X:EX,S:mX,M:UX};function MX(){var n=Bt.f(),t=$_();return n||t}function OX(n){var t=wl(n);t!==null&&t.tag===5&&t.type==="form"?Ff(t):Bt.r(n)}var Mu=typeof document>"u"?null:document;function Nh(n,t,l){var u=Mu;if(u&&typeof t=="string"&&t){var a=at(t);a='link[rel="'+n+'"][href="'+a+'"]',typeof l=="string"&&(a+='[crossorigin="'+l+'"]'),zh.has(a)||(zh.add(a),n={rel:n,crossOrigin:l,href:t},u.querySelector(a)===null&&(t=u.createElement("link"),An(t,"link",n),mn(t),u.head.appendChild(t)))}}function gX(n){Bt.D(n),Nh("dns-prefetch",n,null)}function vX(n,t){Bt.C(n,t),Nh("preconnect",n,t)}function yX(n,t,l){Bt.L(n,t,l);var u=Mu;if(u&&n&&t){var a='link[rel="preload"][as="'+at(t)+'"]';t==="image"&&l&&l.imageSrcSet?(a+='[imagesrcset="'+at(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(a+='[imagesizes="'+at(l.imageSizes)+'"]')):a+='[href="'+at(n)+'"]';var _=a;switch(t){case"style":_=Ou(n);break;case"script":_=gu(n)}ht.has(_)||(n=p({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:n,as:t},l),ht.set(_,n),u.querySelector(a)!==null||t==="style"&&u.querySelector(ia(_))||t==="script"&&u.querySelector(fa(_))||(t=u.createElement("link"),An(t,"link",n),mn(t),u.head.appendChild(t)))}}function dX(n,t){Bt.m(n,t);var l=Mu;if(l&&n){var u=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+at(u)+'"][href="'+at(n)+'"]',_=a;switch(u){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":_=gu(n)}if(!ht.has(_)&&(n=p({rel:"modulepreload",href:n},t),ht.set(_,n),l.querySelector(a)===null)){switch(u){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(fa(_)))return}u=l.createElement("link"),An(u,"link",n),mn(u),l.head.appendChild(u)}}}function mX(n,t,l){Bt.S(n,t,l);var u=Mu;if(u&&n){var a=Zl(u).hoistableStyles,_=Ou(n);t=t||"default";var e=a.get(_);if(!e){var c={loading:0,preload:null};if(e=u.querySelector(ia(_)))c.loading=5;else{n=p({rel:"stylesheet",href:n,"data-precedence":t},l),(l=ht.get(_))&&xc(n,l);var i=e=u.createElement("link");mn(i),An(i,"link",n),i._p=new Promise(function(r,g){i.onload=r,i.onerror=g}),i.addEventListener("load",function(){c.loading|=1}),i.addEventListener("error",function(){c.loading|=2}),c.loading|=4,m_(e,t,u)}e={type:"stylesheet",instance:e,count:1,state:c},a.set(_,e)}}}function EX(n,t){Bt.X(n,t);var l=Mu;if(l&&n){var u=Zl(l).hoistableScripts,a=gu(n),_=u.get(a);_||(_=l.querySelector(fa(a)),_||(n=p({src:n,async:!0},t),(t=ht.get(a))&&Bc(n,t),_=l.createElement("script"),mn(_),An(_,"link",n),l.head.appendChild(_)),_={type:"script",instance:_,count:1,state:null},u.set(a,_))}}function UX(n,t){Bt.M(n,t);var l=Mu;if(l&&n){var u=Zl(l).hoistableScripts,a=gu(n),_=u.get(a);_||(_=l.querySelector(fa(a)),_||(n=p({src:n,async:!0,type:"module"},t),(t=ht.get(a))&&Bc(n,t),_=l.createElement("script"),mn(_),An(_,"link",n),l.head.appendChild(_)),_={type:"script",instance:_,count:1,state:null},u.set(a,_))}}function Rh(n,t,l,u){var a=(a=B.current)?d_(a):null;if(!a)throw Error(s(446));switch(n){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=Ou(l.href),l=Zl(a).hoistableStyles,u=l.get(t),u||(u={type:"style",instance:null,count:0,state:null},l.set(t,u)),u):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){n=Ou(l.href);var _=Zl(a).hoistableStyles,e=_.get(n);if(e||(a=a.ownerDocument||a,e={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},_.set(n,e),(_=a.querySelector(ia(n)))&&!_._p&&(e.instance=_,e.state.loading=5),ht.has(n)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},ht.set(n,l),_||SX(a,n,l,e.state))),t&&u===null)throw Error(s(528,""));return e}if(t&&u!==null)throw Error(s(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=gu(l),l=Zl(a).hoistableScripts,u=l.get(t),u||(u={type:"script",instance:null,count:0,state:null},l.set(t,u)),u):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,n))}}function Ou(n){return'href="'+at(n)+'"'}function ia(n){return'link[rel="stylesheet"]['+n+"]"}function wh(n){return p({},n,{"data-precedence":n.precedence,precedence:null})}function SX(n,t,l,u){n.querySelector('link[rel="preload"][as="style"]['+t+"]")?u.loading=1:(t=n.createElement("link"),u.preload=t,t.addEventListener("load",function(){return u.loading|=1}),t.addEventListener("error",function(){return u.loading|=2}),An(t,"link",l),mn(t),n.head.appendChild(t))}function gu(n){return'[src="'+at(n)+'"]'}function fa(n){return"script[async]"+n}function Zh(n,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var u=n.querySelector('style[data-href~="'+at(l.href)+'"]');if(u)return t.instance=u,mn(u),u;var a=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return u=(n.ownerDocument||n).createElement("style"),mn(u),An(u,"style",a),m_(u,l.precedence,n),t.instance=u;case"stylesheet":a=Ou(l.href);var _=n.querySelector(ia(a));if(_)return t.state.loading|=4,t.instance=_,mn(_),_;u=wh(l),(a=ht.get(a))&&xc(u,a),_=(n.ownerDocument||n).createElement("link"),mn(_);var e=_;return e._p=new Promise(function(c,i){e.onload=c,e.onerror=i}),An(_,"link",u),t.state.loading|=4,m_(_,l.precedence,n),t.instance=_;case"script":return _=gu(l.src),(a=n.querySelector(fa(_)))?(t.instance=a,mn(a),a):(u=l,(a=ht.get(_))&&(u=p({},l),Bc(u,a)),n=n.ownerDocument||n,a=n.createElement("script"),mn(a),An(a,"link",u),n.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(u=t.instance,t.state.loading|=4,m_(u,l.precedence,n));return t.instance}function m_(n,t,l){for(var u=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=u.length?u[u.length-1]:null,_=a,e=0;e<u.length;e++){var c=u[e];if(c.dataset.precedence===t)_=c;else if(_!==a)break}_?_.parentNode.insertBefore(n,_.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(n,t.firstChild))}function xc(n,t){n.crossOrigin==null&&(n.crossOrigin=t.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=t.referrerPolicy),n.title==null&&(n.title=t.title)}function Bc(n,t){n.crossOrigin==null&&(n.crossOrigin=t.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=t.referrerPolicy),n.integrity==null&&(n.integrity=t.integrity)}var E_=null;function Yh(n,t,l){if(E_===null){var u=new Map,a=E_=new Map;a.set(l,u)}else a=E_,u=a.get(l),u||(u=new Map,a.set(l,u));if(u.has(n))return u;for(u.set(n,null),l=l.getElementsByTagName(n),a=0;a<l.length;a++){var _=l[a];if(!(_[mu]||_[pn]||n==="link"&&_.getAttribute("rel")==="stylesheet")&&_.namespaceURI!=="http://www.w3.org/2000/svg"){var e=_.getAttribute(t)||"";e=n+e;var c=u.get(e);c?c.push(_):u.set(e,[_])}}return u}function xh(n,t,l){n=n.ownerDocument||n,n.head.insertBefore(l,t==="title"?n.querySelector("head > title"):null)}function bX(n,t,l){if(l===1||t.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return n=t.disabled,typeof t.precedence=="string"&&n==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Bh(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}var oa=null;function CX(){}function AX(n,t,l){if(oa===null)throw Error(s(475));var u=oa;if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var a=Ou(l.href),_=n.querySelector(ia(a));if(_){n=_._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(u.count++,u=U_.bind(u),n.then(u,u)),t.state.loading|=4,t.instance=_,mn(_);return}_=n.ownerDocument||n,l=wh(l),(a=ht.get(a))&&xc(l,a),_=_.createElement("link"),mn(_);var e=_;e._p=new Promise(function(c,i){e.onload=c,e.onerror=i}),An(_,"link",l),t.instance=_}u.stylesheets===null&&(u.stylesheets=new Map),u.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(u.count++,t=U_.bind(u),n.addEventListener("load",t),n.addEventListener("error",t))}}function HX(){if(oa===null)throw Error(s(475));var n=oa;return n.stylesheets&&n.count===0&&Lc(n,n.stylesheets),0<n.count?function(t){var l=setTimeout(function(){if(n.stylesheets&&Lc(n,n.stylesheets),n.unsuspend){var u=n.unsuspend;n.unsuspend=null,u()}},6e4);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(l)}}:null}function U_(){if(this.count--,this.count===0){if(this.stylesheets)Lc(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var S_=null;function Lc(n,t){n.stylesheets=null,n.unsuspend!==null&&(n.count++,S_=new Map,t.forEach(DX,n),S_=null,U_.call(n))}function DX(n,t){if(!(t.state.loading&4)){var l=S_.get(n);if(l)var u=l.get(null);else{l=new Map,S_.set(n,l);for(var a=n.querySelectorAll("link[data-precedence],style[data-precedence]"),_=0;_<a.length;_++){var e=a[_];(e.nodeName==="LINK"||e.getAttribute("media")!=="not all")&&(l.set(e.dataset.precedence,e),u=e)}u&&l.set(null,u)}a=t.instance,e=a.getAttribute("data-precedence"),_=l.get(e)||u,_===u&&l.set(null,a),l.set(e,a),this.count++,u=U_.bind(this),a.addEventListener("load",u),a.addEventListener("error",u),_?_.parentNode.insertBefore(a,_.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(a,n.firstChild)),t.state.loading|=4}}var ha={$$typeof:Hn,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function TX(n,t,l,u,a,_,e,c){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Z_(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Z_(0),this.hiddenUpdates=Z_(null),this.identifierPrefix=u,this.onUncaughtError=a,this.onCaughtError=_,this.onRecoverableError=e,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Lh(n,t,l,u,a,_,e,c,i,r,g,d){return n=new TX(n,t,l,e,c,i,r,d),t=1,_===!0&&(t|=24),_=kn(3,null,null,t),n.current=_,_.stateNode=n,t=me(),t.refCount++,n.pooledCache=t,t.refCount++,_.memoizedState={element:u,isDehydrated:l,cache:t},be(_),n}function qh(n){return n?(n=Il,n):Il}function Gh(n,t,l,u,a,_){a=qh(a),u.context===null?u.context=a:u.pendingContext=a,u=Qt(t),u.payload={element:l},_=_===void 0?null:_,_!==null&&(u.callback=_),l=Jt(n,u,t),l!==null&&(lt(l,n,t),Lu(l,n,t))}function jh(n,t){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<t?l:t}}function qc(n,t){jh(n,t),(n=n.alternate)&&jh(n,t)}function Vh(n){if(n.tag===13){var t=Jl(n,67108864);t!==null&&lt(t,n,67108864),qc(n,67108864)}}var b_=!0;function pX(n,t,l,u){var a=v.T;v.T=null;var _=S.p;try{S.p=2,Gc(n,t,l,u)}finally{S.p=_,v.T=a}}function zX(n,t,l,u){var a=v.T;v.T=null;var _=S.p;try{S.p=8,Gc(n,t,l,u)}finally{S.p=_,v.T=a}}function Gc(n,t,l,u){if(b_){var a=jc(u);if(a===null)Dc(n,t,u,C_,l),Qh(n,u);else if(RX(a,n,t,l,u))u.stopPropagation();else if(Qh(n,u),t&4&&-1<NX.indexOf(n)){for(;a!==null;){var _=wl(a);if(_!==null)switch(_.tag){case 3:if(_=_.stateNode,_.current.memoizedState.isDehydrated){var e=rl(_.pendingLanes);if(e!==0){var c=_;for(c.pendingLanes|=2,c.entangledLanes|=2;e;){var i=1<<31-In(e);c.entanglements[1]|=i,e&=~i}Et(_),(F&6)===0&&(o_=gt()+500,aa(0))}}break;case 13:c=Jl(_,2),c!==null&&lt(c,_,2),$_(),qc(_,2)}if(_=jc(u),_===null&&Dc(n,t,u,C_,l),_===a)break;a=_}a!==null&&u.stopPropagation()}else Dc(n,t,u,null,l)}}function jc(n){return n=I_(n),Vc(n)}var C_=null;function Vc(n){if(C_=null,n=Rl(n),n!==null){var t=x(n);if(t===null)n=null;else{var l=t.tag;if(l===13){if(n=K(t),n!==null)return n;n=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;n=null}else t!==n&&(n=null)}}return C_=n,null}function Kh(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(v$()){case ai:return 2;case _i:return 8;case va:case y$:return 32;case ei:return 268435456;default:return 32}default:return 32}}var Kc=!1,cl=null,il=null,fl=null,$a=new Map,sa=new Map,ol=[],NX="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qh(n,t){switch(n){case"focusin":case"focusout":cl=null;break;case"dragenter":case"dragleave":il=null;break;case"mouseover":case"mouseout":fl=null;break;case"pointerover":case"pointerout":$a.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":sa.delete(t.pointerId)}}function Xa(n,t,l,u,a,_){return n===null||n.nativeEvent!==_?(n={blockedOn:t,domEventName:l,eventSystemFlags:u,nativeEvent:_,targetContainers:[a]},t!==null&&(t=wl(t),t!==null&&Vh(t)),n):(n.eventSystemFlags|=u,t=n.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),n)}function RX(n,t,l,u,a){switch(t){case"focusin":return cl=Xa(cl,n,t,l,u,a),!0;case"dragenter":return il=Xa(il,n,t,l,u,a),!0;case"mouseover":return fl=Xa(fl,n,t,l,u,a),!0;case"pointerover":var _=a.pointerId;return $a.set(_,Xa($a.get(_)||null,n,t,l,u,a)),!0;case"gotpointercapture":return _=a.pointerId,sa.set(_,Xa(sa.get(_)||null,n,t,l,u,a)),!0}return!1}function Jh(n){var t=Rl(n.target);if(t!==null){var l=x(t);if(l!==null){if(t=l.tag,t===13){if(t=K(l),t!==null){n.blockedOn=t,A$(n.priority,function(){if(l.tag===13){var u=tt();u=Y_(u);var a=Jl(l,u);a!==null&&lt(a,l,u),qc(l,u)}});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function A_(n){if(n.blockedOn!==null)return!1;for(var t=n.targetContainers;0<t.length;){var l=jc(n.nativeEvent);if(l===null){l=n.nativeEvent;var u=new l.constructor(l.type,l);J_=u,l.target.dispatchEvent(u),J_=null}else return t=wl(l),t!==null&&Vh(t),n.blockedOn=l,!1;t.shift()}return!0}function Ih(n,t,l){A_(n)&&l.delete(t)}function wX(){Kc=!1,cl!==null&&A_(cl)&&(cl=null),il!==null&&A_(il)&&(il=null),fl!==null&&A_(fl)&&(fl=null),$a.forEach(Ih),sa.forEach(Ih)}function H_(n,t){n.blockedOn===t&&(n.blockedOn=null,Kc||(Kc=!0,$.unstable_scheduleCallback($.unstable_NormalPriority,wX)))}var D_=null;function Wh(n){D_!==n&&(D_=n,$.unstable_scheduleCallback($.unstable_NormalPriority,function(){D_===n&&(D_=null);for(var t=0;t<n.length;t+=3){var l=n[t],u=n[t+1],a=n[t+2];if(typeof u!="function"){if(Vc(u||l)===null)continue;break}var _=wl(l);_!==null&&(n.splice(t,3),t-=3,Ve(_,{pending:!0,data:a,method:l.method,action:u},u,a))}}))}function ra(n){function t(i){return H_(i,n)}cl!==null&&H_(cl,n),il!==null&&H_(il,n),fl!==null&&H_(fl,n),$a.forEach(t),sa.forEach(t);for(var l=0;l<ol.length;l++){var u=ol[l];u.blockedOn===n&&(u.blockedOn=null)}for(;0<ol.length&&(l=ol[0],l.blockedOn===null);)Jh(l),l.blockedOn===null&&ol.shift();if(l=(n.ownerDocument||n).$$reactFormReplay,l!=null)for(u=0;u<l.length;u+=3){var a=l[u],_=l[u+1],e=a[xn]||null;if(typeof _=="function")e||Wh(l);else if(e){var c=null;if(_&&_.hasAttribute("formAction")){if(a=_,e=_[xn]||null)c=e.formAction;else if(Vc(a)!==null)continue}else c=e.action;typeof c=="function"?l[u+1]=c:(l.splice(u,3),u-=3),Wh(l)}}}function Qc(n){this._internalRoot=n}T_.prototype.render=Qc.prototype.render=function(n){var t=this._internalRoot;if(t===null)throw Error(s(409));var l=t.current,u=tt();Gh(l,u,n,t,null,null)},T_.prototype.unmount=Qc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var t=n.containerInfo;Gh(n.current,2,null,n,null,null),$_(),t[Nl]=null}};function T_(n){this._internalRoot=n}T_.prototype.unstable_scheduleHydration=function(n){if(n){var t=hi();n={blockedOn:null,target:n,priority:t};for(var l=0;l<ol.length&&t!==0&&t<ol[l].priority;l++);ol.splice(l,0,n),l===0&&Jh(n)}};var kh=H.version;if(kh!=="19.1.1")throw Error(s(527,kh,"19.1.1"));S.findDOMNode=function(n){var t=n._reactInternals;if(t===void 0)throw typeof n.render=="function"?Error(s(188)):(n=Object.keys(n).join(","),Error(s(268,n)));return n=D(t),n=n!==null?E(n):null,n=n===null?null:n.stateNode,n};var ZX={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:v,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var p_=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!p_.isDisabled&&p_.supportsFiber)try{vu=p_.inject(ZX),Jn=p_}catch{}}return Oa.createRoot=function(n,t){if(!z(n))throw Error(s(299));var l=!1,u="",a=$o,_=so,e=Xo,c=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(_=t.onCaughtError),t.onRecoverableError!==void 0&&(e=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(c=t.unstable_transitionCallbacks)),t=Lh(n,1,!1,null,null,l,u,a,_,e,c,null),n[Nl]=t.current,Hc(n),new Qc(t)},Oa.hydrateRoot=function(n,t,l){if(!z(n))throw Error(s(299));var u=!1,a="",_=$o,e=so,c=Xo,i=null,r=null;return l!=null&&(l.unstable_strictMode===!0&&(u=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(_=l.onUncaughtError),l.onCaughtError!==void 0&&(e=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(i=l.unstable_transitionCallbacks),l.formState!==void 0&&(r=l.formState)),t=Lh(n,1,!0,t,l??null,u,a,_,e,c,i,r),t.context=qh(null),l=t.current,u=tt(),u=Y_(u),a=Qt(u),a.callback=null,Jt(l,a,u),l=u,t.current.lanes=l,du(t,l),Et(t),n[Nl]=t.current,Hc(n),new T_(t)},Oa.version="19.1.1",Oa}var c$;function QX(){if(c$)return Wc.exports;c$=1;function $(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($)}catch(H){console.error(H)}}return $(),Wc.exports=KX(),Wc.exports}var JX=QX(),IX=()=>{const $=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[a-zA-Z\\d]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PRZcf-ntqry=><~]))"].join("|");return new RegExp($,"g")},WX=$=>typeof $=="string"?$.replace(IX(),""):$,kX=$=>Number.isNaN($)?!1:$>=4352&&($<=4447||$===9001||$===9002||11904<=$&&$<=12871&&$!==12351||12880<=$&&$<=19903||19968<=$&&$<=42182||43360<=$&&$<=43388||44032<=$&&$<=55203||63744<=$&&$<=64255||65040<=$&&$<=65049||65072<=$&&$<=65131||65281<=$&&$<=65376||65504<=$&&$<=65510||110592<=$&&$<=110593||127488<=$&&$<=127569||131072<=$&&$<=262141),li=$=>{if(typeof $!="string"||$.length===0)return 0;$=WX($);let H=0;for(let A=0;A<$.length;A++){const s=$.codePointAt(A);s<=31||s>=127&&s<=159||s>=768&&s<=879||(s>65535&&A++,H+=kX(s)?2:1)}return H},FX=function($,H){var A={first:["/","\\"],middle:["|","|"],last:["\\","/"],only:["<",">"]};return $$($,H,A)},PX=function($,H){var A={first:["(",")"],middle:["(",")"],last:["(",")"],only:["(",")"]};return $$($,H,A)};function $$($,H,A){var s=nr($,H),z=tr(s),x;if(s.length===1)x=[" "+i$(z),A.only[0]+" "+s[0]+" "+A.only[1]," "+f$(z)];else{x=[" "+i$(z)];for(var K=0,dn=s.length;K<dn;K+=1){var D;K===0?D=A.first:K===dn-1?D=A.last:D=A.middle,x.push(D[0]+" "+lr(s[K],z)+" "+D[1])}x.push(" "+f$(z))}return x.join(`
`)}function nr($,H){$=$.replace(/\r\n?|[\n\u2028\u2029]/g,`
`).replace(/^\uFEFF/,"").replace(/\t/g,"        ");var A=[];if(!H)A=$.split(`
`);else for(var s=0;s<$.length;){var z=$.indexOf(`
`,s),x=Math.min(s+H,z===-1?$.length:z);A.push($.substring(s,x)),s=x,$.charAt(s)===`
`&&(s+=1)}return A}function tr($){for(var H=0,A=0,s=$.length;A<s;A+=1)li($[A])>H&&(H=li($[A]));return H}function lr($,H){return $+new Array(H-li($)+1).join(" ")}function i$($){return new Array($+3).join("_")}function f$($){return new Array($+3).join("-")}var ur={say:FX,think:PX},ar=function($,H){var A=o$(H.eyes),s=A.charAt(0),z=A.charAt(1),x=o$(H.tongue);return $.indexOf("$the_cow")!==-1&&($=_r($)),$.replace(/\$thoughts/g,H.thoughts).replace(/\$eyes/g,A).replace(/\$tongue/g,x).replace(/\$\{eyes\}/g,A).replace(/\$eye/,s).replace(/\$eye/,z).replace(/\$\{tongue\}/g,x)};function o$($){return $&&$.replace?$.replace(/\$/g,"$$$$"):$}function _r($){$=$.replace(/\r\n?|[\n\u2028\u2029]/g,`
`).replace(/^\uFEFF/,"");var H=/\$the_cow\s*=\s*<<"*EOC"*;*\n([\s\S]+)\nEOC\n/.exec($);return H?H[1].replace(/\\{2}/g,"\\").replace(/\\@/g,"@").replace(/\\\$/g,"$"):(console.error(`Cannot parse cow file
`,$),$)}var h$={b:{eyes:"==",tongue:"  "},d:{eyes:"xx",tongue:"U "},g:{eyes:"$$",tongue:"  "},p:{eyes:"@@",tongue:"  "},s:{eyes:"**",tongue:"U "},t:{eyes:"--",tongue:"  "},w:{eyes:"OO",tongue:"  "},y:{eyes:"..",tongue:"  "}},er=function($){for(var H in h$)if($[H]===!0)return h$[H];return{eyes:$.e||"oo",tongue:$.T||"  "}},s$=`$the_cow = <<"EOC";
        $thoughts   ^__^
         $thoughts  ($eyes)\\\\_______
            (__)\\\\       )\\\\/\\\\
             $tongue ||----w |
                ||     ||
EOC
`,cr=`# Admiral Ackbar
#
# based on 'ack --bar' from http://beyondgrep.com/
$the_cow = <<EOC;
         $thoughts
          $thoughts
                      ?IIIIIII7II?????+
                   ~III777II777I?+==++==+:
                  ???I7I???I7II++=====++===
                 ??+??????????+===~~=+++??==+
                ??+??II??????+==~=~~=+++++==++
               I+?????????+?+====~=~==+==++?==?
              ?????II?????+++++=======?===~~~~==
            ,?????II????????++++====~===::~~~~:~
            I?I??II?+++??+?+++==~~~~:~:~:,:,,:::~
           I??????+==+???++++=~~:~:~:,:::,:,,,,,::
          +I?++++=+=+????+++=~~:~~:::,,,,::,,,:,:
          I??+?+====+???+++===~~::::,::,:,,,,,,::
         I????=~===++?+=+=~==~:~~:,,,,,,,.,,,,,:~
        =??+?=~~~~??+?+===~~==,==~~~~,,,,..,,,.:=
        II++==~~=++++++=~~=~,~+=?+?=I?++=..,.,,:
     IIII?+?=====+~+++~=~~~:::=~+~===:,,,,,.,.::
    I?=?I+??+=~=~?I?=+=~~~::,~~=~::~=::,,,,,,::
    ?+I??++=++~,::+++~~~:::,,=~~=,~,..,::.:
    ++=+?++~=:~::I+,~=:~,:,,,,:~~......::~,,,
     ~=~=:.++~:,.,~=::::.,,:,.:~,:=...==~,::
     =~?++??+=~~,.:?~.:,:,,,.,::,,~:=~=::,~
     ++~~:~===~:~,.~::,~=~.:,..,:,,:==:.,:7
     ~~,::...:=:,::+:~:.,~,...,.,,,,::~,,::~=
      =~===+=~~,.::,,,:::,..,,,,,,,,,,,:,..,=+?
      ~=~=~::~~~::,.,,,~:.+,..,,,,..,,,,...,+I?
      ~==~:~~:~~,~=~~:,:~,:,,,,,,....,,,..+?I?I
      ~=~=+,:~:=,:~~~~~~::::,.,,.,,.,,,..~+????I
      ~=~==~=:~~:,~~~~~:::,::,.,,,..,,,I77I?+??II
      +I7:::~~=~:,::~~~~.=.,~,,,,...,~7III?+??II7
     777?+~:=~=~~:,::~~:::.,,,,,,,,,777II??I777777
     777I==:=~::~~~~::~:::,:,:~:::,777I???777777777
    7777+,~===~:~:~~~~:::,.~:=,,:777II???77777777777=?
    777I~,~~~=~::~:,:,,,:=~~,,:7777I???I7777777777+=++
  I7777I,,:,.==::::,:,,,,::::7777I+??I77777777777??I7I7,
 ,77777I::,..~~:,,,,,,.,:~I7777I+??I777777777777?I7777777,
 77777777,...~~:,,,,,.,77777I7???II777777777777+?7777777777
77777777777:,~~~,,=7777777I???II777777777777777+77777777777
77777777777777777777777I+7?7II77777777777777777+777777777777
EOC

`,ir=`# Aperture Science logo, without the text inside
# via http://pastebin.com/1AZwKrKp 
$the_cow = <<EOC;
    $thoughts
     $thoughts
              .,-:;//;:=,
          . :H\\@\\@\\@MM\\@M#H/.,+%;,
       ,/X+ +M\\@\\@M\\@MM%=,-%HMMM\\@X/,
     -+\\@MM; \\$M\\@\\@MH+-,;XMMMM\\@MMMM\\@+-
    ;\\@M\\@\\@M- XM\\@X;. -+XXXXXHHH\\@M\\@M#\\@/.
  ,%MM\\@\\@MH ,\\@%=            .---=-=:=,.
  =\\@#\\@\\@\\@MX .,              -%HX\\$\\$%%%+;
 =-./\\@M\\@M\\$                  .;\\@MMMM\\@MM:
 X\\@/ -\\$MM/                    .+MM\\@\\@\\@M\\$
,\\@M\\@H: :\\@:                    . =X#\\@\\@\\@\\@-
,\\@\\@\\@MMX, .                    /H- ;\\@M\\@M=
.H\\@\\@\\@\\@M\\@+,                    %MM+..%#\\$.
 /MMMM\\@MMH/.                  XM\\@MH; =;
  /%+%\\$XHH\\@\\$=              , .H\\@\\@\\@\\@MX,
   .=--------.           -%H.,\\@\\@\\@\\@\\@MX,
   .%MM\\@\\@\\@HHHXX\\$\\$\\$%+- .:\\$MMX =M\\@\\@MM%.
     =XMMM\\@MM\\@MM#H;,-+HMM\\@M+ /MMMX=
       =%\\@M\\@M#\\@\\$-.=\\$\\@MM\\@\\@\\@M; %M%=
         ,:+\\$+-,/H#MMMMMMM\\@= =,
               =++%%%%+/:-.
EOC
`,fr=`# Aperture Science logo
# via http://pastebin.com/1AZwKrKp 
$the_cow = <<EOC;
    $thoughts
     $thoughts
              .,-:;//;:=,
          . :H\\@\\@\\@MM\\@M#H/.,+%;,
       ,/X+ +M\\@\\@M\\@MM%=,-%HMMM\\@X/,
     -+\\@MM; \\$M\\@\\@MH+-,;XMMMM\\@MMMM\\@+-
    ;\\@M\\@\\@M- XM\\@X;. -+XXXXXHHH\\@M\\@M#\\@/.
  ,%MM\\@\\@MH ,\\@%=            .---=-=:=,.
  =\\@#\\@\\@\\@MX .,      WE      -%HX\\$\\$%%%+;
 =-./\\@M\\@M\\$         DO       .;\\@MMMM\\@MM:
 X\\@/ -\\$MM/        WHAT        .+MM\\@\\@\\@M\\$
,\\@M\\@H: :\\@:         WE         . =X#\\@\\@\\@\\@-
,\\@\\@\\@MMX, .        MUST        /H- ;\\@M\\@M=
.H\\@\\@\\@\\@M\\@+,      BECAUSE       %MM+..%#\\$.
 /MMMM\\@MMH/.       WE         XM\\@MH; =;
  /%+%\\$XHH\\@\\$=     CAN      , .H\\@\\@\\@\\@MX,
   .=--------.           -%H.,\\@\\@\\@\\@\\@MX,
   .%MM\\@\\@\\@HHHXX\\$\\$\\$%+- .:\\$MMX =M\\@\\@MM%.
     =XMMM\\@MM\\@MM#H;,-+HMM\\@M+ /MMMX=
       =%\\@M\\@M#\\@\\$-.=\\$\\@MM\\@\\@\\@M; %M%=
         ,:+\\$+-,/H#MMMMMMM\\@= =,
               =++%%%%+/:-.
EOC
`,or=`# armadillo
#
# based on http://ascii.co.uk/art/armadillo
$the_cow = <<EOC;
         $thoughts
          $thoughts
               ,.-----__
            ,:::://///,:::-.
           /:''/////// \`\`:::\`;/|/
          /'   ||||||     :://'\`\\\\
        .' ,   ||||||     \`/(  e \\\\
  -===~__-'\\\\__X_\`\`\`\`\`\\\\_____/~\`-._ \`.
              ~~        ~~       \`~-'
EOC

`,hr=`# ATAT
# from http://www.asciiworld.com/-Robots,24-.html (accessed 4/30/2014)
$the_cow = <<EOC;
  $thoughts                         ________
   $thoughts                    _.-Y  |  |  Y-.,_
    $thoughts                .-"   |  |  |  ||   "~-.      
          _____     |""[]"|" !""! "|"=="" "I      
       .-"{-. "I----]_   :|------..| []  __L      
      P-=}=(r\\_I]_[L__] _l|______l |..  |___I     
      ^-=\\[_c=-'  ~j______[________]_L______L]    
                    [_L--.\\_==I|I==/.--.j_I_/     
                      j)==(["-----\`])==((_]       
                       I--I"~~"""~~"I--I          
                       |[]|         |[]|          
                       j__l         j__l          
                       |!!|         |!!|          
                       |..|         |..|         
                       )[](         )[](          
                       ]--[         ]--[          
                       [L_]         [L_]          
                      /|..|\\       /|..|\\         
                     '={--}=\`     '={--}=\`        
                    .-^-r--^-.   .-^-r--^-.       
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
Modified ATAT from Row  (the Ascii-Wizard of Oz)
EOC
`,$r=`# atom
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
       $thoughts
        $thoughts
                  =/;;/-
                 +:    //
                /;      /;
               -X        H.
 .//;;;:;;-,   X=        :+   .-;:=;:;%;.
 M-       ,=;;;#:,      ,:#;;:=,       ,\\@
 :%           :%.=/++++/=.\\$=           %=
  ,%;         %/:+/;,,/++:+/         ;+.
    ,+/.    ,;\\@+,        ,%H;,    ,/+,
       ;+;;/= \\@.  .H##X   -X :///+;
       ;+=;;;.\\@,  .XM\\@\\$.  =X.//;=%/.
    ,;:      :\\@%=        =\\$H:     .+%-
  ,%=         %;-///==///-//         =%,
 ;+           :%-;;;:;;;;-X-           +:
 \\@-      .-;;;;M-        =M/;;;-.      -X
  :;;::;;-.    %-        :+    ,-;;-;:==
               ,X        H.
                ;/      %=
                 //    +;
                  ,////,

EOC
`,sr=`# awesome face
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
    $thoughts
     $thoughts
                  \\#[/[#:xxxxxx:#[/[\\\\x
             [/\\\\ &3N            W3& \\\\/[x
          [[x\\@W                      W\\@x[[\\\\
        /#&N                             N_#
      /#\\@                                  \\@#/x
    [/ NH_  ^\\@W               Nd_  ^\\@p      N /#
   [[d\\@#_ zz\\@[/x3           3x:d9zz \\\\/#_N     d[[
  /[3^[JMMMJ/////&         ^#NMMMMM ////#W     H[[
 [/\\@p/NMMMML\\@#[:^/3       d/JMMMMMMEx[# x\\\\      &/#
 /x &/LMMMMMMMMMM[_       x:MMMMMMMMMMMM /p      :/
[/d d/ELLLLLLLLLD/&        \\#LLLLLLLLLLLL3/N      d/[
//N   xxxxxxxxxxxxN       Wxxxxxxxxxxxxxx_       W//
/[                                                //
//N   p333333333333333333333333333333333p        W//
[/d   _^/#\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\/H       \\@/[
 /:     \\\\#                              [x       :/
 [/\\@    d/x                             \\#:      &/#
  [[H    ^[x                            [      H[[
   [[d    _[x            &Hppp3d_      \\#\\\\N    \\@[[
    [/ N   d#\\\\        &NzDDDDDDDDJp^ x[xN   N /#
      /#&   N [:     pDDDDDDDDDDDDJ&#:H    &#/
       :/#_W  W^##x 3DDDDDDDDDJN&:\\\\^p   W_#/
          [[x&W  p& xx ^^^^ x:x \\@W   W&x/[
             [/# &HW   WWWWN    WH& \\#/[
                 [/[#\\\\xxxxxx\\\\#[/[\\\\x^\\@
EOC
`,Xr=`# Banana 
#  http://www.ascii-art.de/ascii/ab/banana.txt
$the_cow = <<EOC;
       $thoughts
        $thoughts

     ".           ,#  
     \\\\ \`-._____,-'=/
  ____\`._ ----- _,'_____PhS
         \`-----'
EOC
`,rr=`##
## acsii picture from http://www.ascii-art.de/ascii/ab/bear.txt
##
$the_cow = <<EOC;
 $thoughts
  $thoughts
     .--.              .--.
    : (\\\\ ". _......_ ." /) :
     '.    \`        \`    .'
      /'   _        _   \`\\\\
     /     $eye}      {$eye     \\\\
    |       /      \\\\       |
    |     /'        \`\\\\     |
     \\\\   | .  .==.  . |   /
      '._ \\\\.' \\\\__/ './ _.'
      /  \`\`'._-''-_.'\`\`  \\\\
EOC
`,Mr=`##
## Beavis, with Zen philosophy removed.
##
$the_cow = <<EOC;
   $thoughts         __------~~-,
    $thoughts      ,'            ,
          /               \\\\
         /                :
        |                  '
        |                  |
        |                  |
         |   _--           |
         _| =-.     .-.   ||
         $eye|/$eye/       _.   |
         /  ~          \\\\ |
       (____\\@)  ___~    |
          |_===~~~.\`    |
       _______.--~     |
       \\\\________       |
                \\\\      |
              __/-___-- -__
             /            _ \\\\
EOC
`,Or="# Bees/beehive\n#  http://www.asciiworld.com/-Bees-.html\n$the_cow = <<EOC;\n          $thoughts\n           $thoughts\n\n\n      ^^      .-=-=-=-.  ^^\n  ^^        (`-=-=-=-=-`)         ^^\n          (`-=-=-=-=-=-=-`)  ^^         ^^\n    ^^   (`-=-=-=-=-=-=-=-`)   ^^                            ^^\n        ( `-=-=-=-(@)-=-=-` )      ^^\n        (`-=-=-=-=-=-=-=-=-`)  ^^\n        (`-=-=-=-=-=-=-=-=-`)              ^^\n        (`-=-=-=-=-=-=-=-=-`)                      ^^\n        (`-=-=-=-=-=-=-=-=-`)  ^^\n         (`-=-=-=-=-=-=-=-`)          ^^\n          (`-=-=-=-=-=-=-`)  ^^                 ^^\n      jgs   (`-=-=-=-=-`)\n             `-=-=-=-=-`\nEOC\n",gr=`# Bill the Cat
#
# Based on 'ack --th[pt]+t+'
#  from http://beyondgrep.com/ack-2.14-single-file
$the_cow = <<EOC;
 $thoughts
  $thoughts
 _   /|
 \\\\'o.O'
 =(___)=
    U
EOC
`,vr=`# biohazard symbol
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
     $thoughts
      $thoughts
              =+\\$HM####\\@H%;,
           /H###############M\\$,
           ,\\@################+
            .H##############+
              X############/
               \\$##########/
                %########/
                 /X/;;+X/
 
                  -XHHX-
                 ,######,
 \\#############X  .M####M.  X#############
 \\##############-   -//-   -##############
 X##############%,      ,+##############X
 -##############X        X##############-
  %############%          %############%
   %##########;            ;##########%
    ;#######M=              =M#######;
     .+M###\\@,                ,\\@###M+.
        :XH.                  .HX:

EOC
`,yr=`# Bishop (Chess piece)
#
# from http://www.chessvariants.org/d.pieces/ascii.html
#   by David Moeser
#
$the_cow = <<EOC;
 $thoughts
  $thoughts
    <>_
  (\\\\)  )
   \\\\__/
  (____)
   |  |
   |__|
  /____\\\\
 (______)
EOC
`,dr=`# Black Mesa logo
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
    $thoughts
     $thoughts
           .-;+\\$XHHHHHHX\\$+;-.
        ,;X\\@\\@X%/;=----=:/%X\\@\\@X/,
      =\\$\\@\\@%=.              .=+H\\@X:
    -XMX:                      =XMX=
   /\\@\\@:                          =H\\@+
  %\\@X,                            .\\$\\@\\$
 +\\@X.                               \\$\\@%
-\\@\\@,                                .\\@\\@=
%\\@%                                  +\\@\\$
H\\@:                                  :\\@H
H\\@:         :HHHHHHHHHHHHHHHHHHX,    =\\@H
%\\@%         ;\\@M\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@H-   +\\@\\$
=\\@\\@,        :\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@= .\\@\\@:
 +\\@X        :\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@M\\@\\@\\@\\@\\@\\@:%\\@%
  \\$\\@\\$,      ;\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@M\\@\\@\\@\\@\\@\\@\\$.
   +\\@\\@HHHHHHH\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@+
    =X\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@X=
      :\\$\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@M\\@\\@\\@\\@\\$:
        ,;\\$\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@X/-
           .-;+\\$XXHHHHHX\\$+;-.
EOC
`,mr=`##
## A cow with a bong, from lars@csua.berkeley.edu
##
$the_cow = <<EOC;
         $thoughts
          $thoughts
            ^__^ 
    _______/($eyes)
/\\\\/(       /(__)
   | W----|| |~|
   ||     || |~|  ~~
             |~|  ~
             |_| o
             |#|/
            _+#+_
EOC
`,Er=`# Box
$the_cow = <<EOC;
     $thoughts
      $thoughts
         __________________
        /\\\\  ______________ \\\\
       /::\\\\ \\\\ZZZZZZZZZZZZ/\\\\ \\\\
      /:/\\\\.\\\\ \\\\        /:/\\\\:\\\\ \\\\
     /:/Z/\\\\:\\\\ \\\\      /:/Z/\\\\:\\\\ \\\\
    /:/Z/__\\\\:\\\\ \\\\____/:/Z/  \\\\:\\\\ \\\\
   /:/Z/____\\\\:\\\\ \\\\___\\\\/Z/    \\\\:\\\\ \\\\
   \\\\:\\\\ \\\\ZZZZZ\\\\:\\\\ \\\\ZZ/\\\\ \\\\     \\\\:\\\\ \\\\
    \\\\:\\\\ \\\\     \\\\:\\\\ \\\\ \\\\:\\\\ \\\\     \\\\:\\\\ \\\\
     \\\\:\\\\ \\\\     \\\\:\\\\ \\\\_\\\\;\\\\_\\\\_____\\\\;\\\\ \\\\
      \\\\:\\\\ \\\\     \\\\:\\\\_________________\\\\
       \\\\:\\\\ \\\\    /:/ZZZZZZZZZZZZZZZZZ/
        \\\\:\\\\ \\\\  /:/Z/    \\\\:\\\\ \\\\  /:/Z/
         \\\\:\\\\ \\\\/:/Z/      \\\\:\\\\ \\\\/:/Z/
          \\\\:\\\\/:/Z/________\\\\;\\\\/:/Z/
           \\\\::/Z/_______itz__\\\\/Z/
            \\\\/ZZZZZZZZZZZZZZZZZ/
EOC
`,Ur=`# broken heart
# via http://pastebin.com/1AZwKrKp
# TODO: replace "thoughts" with "feelings"
$the_cow = <<EOC;
     $thoughts
      $thoughts
                          .,---.
                        ,/XM#MMMX;,
                      -%##########M%,
                     -\\@######%  \\$###\\@=
      .,--,         -H#######\\$   \\$###M:
   ,;\\$M###MMX;     .;##########\\$;HM###X=
 ,/\\@##########H=      ;################+
-+#############M/,      %##############+
%M###############=      /##############:
H################      .M#############;.
\\@###############M      ,\\@###########M:.
X################,      -\\$=X#######\\@:
/\\@##################%-     +######\\$-
.;##################X     .X#####+,
 .;H################/     -X####+.
   ,;X##############,       .MM/
      ,:+\\$H\\@M#######M#\\$-    .\\$\\$=
           .,-=;+\\$\\@###X:    ;/=.
                  .,/X\\$;   .::,
                      .,    ..
EOC
`,Sr=`##
## The Budweiser frogs
##
$the_cow = <<EOC;
     $thoughts
      $thoughts
          oO)-.                       .-(Oo
         /__  _\\\\                     /_  __\\\\
         \\\\  \\\\(  |     ()~()         |  )/  /
          \\\\__|\\\\ |    (-___-)        | /|__/
          '  '--'    ==\`-'==        '--'  '
EOC
`,br=`##
## A cute little wabbit
##
$the_cow = <<EOC;
  $thoughts
   $thoughts   \\\\
        \\\\ /\\\\
        ( )
      .( o ).
EOC
`,Cr=`# C3PO
#
# adapted from 'telnet -e x towel.blinkenlights.nl'
$the_cow = <<EOC;
   $thoughts
    $thoughts
       /~\\\\
      |oo )
      _\\\\=/_
     /     \\\\
    //|/.\\\\|\\\\\\\\
   ||  \\\\_/  ||
   || |\\\\ /| ||
    \\# \\\\_ _/  \\#
      | | |
      | | |
      []|[]
      | | |
     /_]_[_\\\\
EOC
`,Ar=`# Cake, from Portal 
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
    $thoughts
     $thoughts
            ,:/+/-
            /M/              .,-=;//;-
       .:/= ;MH/,    ,=/+%\\$XH@MM#@:
      -\\$##@+\\$###@H@MMM#######H:.    -/H#
 .,H@H@ X######@ -H#####@+-     -+H###@X
  .,@##H;      +XM##M/,     =%@###@X;-
X%-  :M##########$.    .:%M###@%:
M##H,   +H@@@$/-.  ,;\\$M###@%,          -
M####M=,,---,.-%%H####M\\$:          ,+@##
@##################@/.         :%H##@\\$-
M###############H,         ;HM##M\\$=
\\#################.    .=\\$M##M\\$=
\\#################H..;XM##M\\$=          .:+
M###################@%=           =+@MH%
@################M/.          =+H#X%=
=+M##############M,       -/X#X+;.
  .;XM##########H=    ,/X#H+:,
     .=+HM######M+/+HM@+=.
         ,:/%XM####H/.
              ,.:=-.
EOC
`,Hr=`# cake with candles
# via http://chris.com/ascii/index.php?art=events/birthday
$the_cow = <<EOC;
     $thoughts
      $thoughts
       $thoughts
                                    (
                       (
               )                    )             (
                       )           (o)    )
               (      (o)    )     ,|,            )
              (o)     ,|,          |~\\\\    (      (o)
              ,|,     |~\\\\    (     \\\\ |   (o)     ,|,
              \\\\~|     \\\\ |   (o)    |\`\\\\   ,|,     |~\\\\
              |\`\\\\     |\`\\\\\\@\\@\\@,|,\\@\\@\\@\\@\\\\ |\\@\\@\\@\\\\~|     \\\\ |
              \\\\ | o\\@\\@\\@\\\\ |\\@\\@\\@\\\\~|\\@\\@\\@\\@|\`\\\\\\@\\@\\@|\`\\\\\\@\\@\\@o |\`\\\\
             o|\`\\\\\\@\\@\\@\\@\\@|\`\\\\\\@\\@\\@|\`\\\\\\@\\@\\@\\@\\\\ |\\@\\@\\@\\\\ |\\@\\@\\@\\@\\@\\\\ |o
           o\\@\\@\\\\ |\\@\\@\\@\\@\\@\\\\ |\\@\\@\\@\\\\ |\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@|\`\\\\\\@\\@\\@\\@\\@|\`\\\\\\@\\@o
          \\@\\@\\@\\@|\`\\\\\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@|\`\\\\\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\\\ |\\@\\@\\@\\@\\@\\\\ |\\@\\@\\@\\@
          p\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\\\ |\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@|\`\\\\\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@q
          \\@\\@o\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@|\`\\\\\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@o\\@\\@
          \\@:\\@\\@\\@o\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@o\\@\\@::\\@
          ::\\@\\@::\\@\\@o\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@o\\@\\@:\\@\\@::\\@
          ::\\@\\@::\\@\\@\\@\\@::oo\\@\\@\\@\\@oo\\@\\@\\@\\@\\@ooo\\@\\@\\@\\@\\@o:::\\@\\@\\@::::::
          %::::::\\@::::::\\@\\@\\@\\@:::\\@\\@\\@:::::\\@\\@\\@\\@:::::\\@\\@:::::%
          %%::::::::::::\\@\\@::::::\\@:::::::\\@\\@::::::::::::%%
          ::%%%::::::::::\\@::::::::::::::\\@::::::::::%%%::
        .#::%::%%%%%%:::::::::::::::::::::::::%%%%%::%::#.
      .###::::::%%:::%:%%%%%%%%%%%%%%%%%%%%%:%:::%%:::::###.
    .#####::::::%:::::%%::::::%%%%:::::%%::::%::::::::::#####.
   .######\`:::::::::::%:::::::%:::::::::%::::%:::::::::\\'######.
   .#########\`\`::::::::::::::::::::::::::::::::::::\\'\\'#########.
   \`.#############\`\`\`::::::::::::::::::::::::\\'\\'\\'#############.\\'
    \`.######################################################.\\'
      \` .###########,._.,,,. \\#######<_\\\\##################. \\'
         \` .#######,;:      \`,/____,__\`\\\\_____,_________,_____
            \`  .###;;;\`.   _,;>-,------,,--------,----------\\'
                \`  \`,;\\' ~~~ ,\\'\\\\######_/\\'#######  .  \\'
                    \\'\\'~\`\\'\\'\\'\\'    -  .\\'/;  -    \\'       -Catalyst
EOC
`,Dr=`#
#	Cat picture by Joan Stark
#	Transformed into cowfile by Myroslav Golub
#
$the_cow = <<EOC;
       $thoughts  
        $thoughts
         $thoughts
          $thoughts
          |\\\\___/|
         =) $eyeY$eye (=            
          \\\\  ^  /
           )=*=(       
          /     \\\\
          |     |
         /| | | |\\\\
         \\\\| | |_|/\\\\
         //_// ___/
             \\\\_) 
EOC
`,Tr=`# Cat
#
# used https://github.com/paulkaefer/flipFile.py
#  python flipFile.py cat " "
# and 
#  cat cat_flipped | sed 's/\\\\/\\\\\\\\/g' > cat.cow
#
$the_cow = <<EOC;
  $thoughts
   $thoughts                       _
                          / )      
                         / /       
      //|                \\\\ \\\\       
   .-\`^ \\\\   .-\`\`\`\`\`-.     \\\\ \\\\      
 o\` {|}  \\\\_/         \\\\    / /      
 '--,  _ //   .---.   \\\\  / /       
   ^^^\` )/  ,/     \\\\   \\\\/ /        
        (  /)      /\\\\/   /         
        / / (     / (   /          
    ___/ /) (  __/ __\\\\ (           
   (((__)((__)((__(((___)          
EOC

`,pr=`#
#	Cat picture by Joan Stark
#	Transformed into cowfile by Myroslav Golub
#
$the_cow = <<EOC;
       $thoughts     *     ,MMM8&&&.            *
                  MMMM88&&&&&    .
        $thoughts        MMMM88&&&&&&&
     *           MMM88&&&&&&&&
         $thoughts       MMM88&&&&&&&&
                 'MMM88&&&&&&'
          $thoughts        'MMM8&&&'      *
          |\\\\___/|
         =) $eyeY$eye (=            .              '
          \\\\  ^  /
           )=*=(       *
          /     \\\\
          |     |
         /| | | |\\\\
         \\\\| | |_|/\\\\
  _/\\\\_/\\\\_//_// ___/\\\\_/\\\\_/\\\\_/\\\\_/\\\\_/\\\\_/\\\\_/\\\\_/\\\\_
  |  |  |  | \\\\_) |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |     
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |

EOC
`,zr="$the_cow = <<\"EOC\";\n                        $thoughts\n                         $thoughts     ___.\n                          $thoughts    L._, \\\\\n               _.,         $thoughts   <  <\\\\                _\n             ,' '           $thoughts  `.   | \\\\            ( `\n          ../, `.            $thoughts  |    .\\\\`.           \\\\ \\\\_\n         ,' ,..  .           _.,'    ||\\\\l            )  '\".\n        , ,'   \\\\           ,'.-.`-._,'  |           .  _._`.\n      ,' /      \\\\ \\\\        `' ' `--/   | \\\\          / /   ..\\\\\n    .'  /        \\\\ .         |\\\\__ - _ ,'` `        / /     `.`.\n    |  '          ..         `-...-\"  |  `-'      / /        . `.\n    | /           |L__           |    |          / /          `. `.\n   , /            .   .          |    |         / /             ` `\n  / /          ,. ,`._ `-_       |    |  _   ,-' /               ` \\\\\n / .           \\\\\"`_/. `-_ \\\\_,.  ,'    +-' `-'  _,        ..,-.    \\\\`.\n  '         .-f    ,'   `    '.       \\\\__.---'     _   .'   '     \\\\ \\\\\n' /          `.'    l     .' /          \\\\..      ,_|/   `.  ,'`     L`\n|'      _.-\"\"` `.    \\\\ _,'  `            \\\\ `.___`.'\"`-.  , |   |    | \\\\\n||    ,'      `. `.   '       _,...._        `  |    `/ '  |   '     .|\n||  ,'          `. ;.,.---' ,'       `.   `.. `-'  .-' /_ .'    ;_   ||\n|| '              V      / /           `   | `   ,'   ,' '.    !  `. ||\n||/            _,-------7 '              . |  `-'    l         /    `||\n |          ,' .-   ,' ||               | .-.        `.      .'     ||\n `'        ,'    `\".'    |               |    `.        '. -.'       `'\n          /      ,'      |               |,'    \\\\-.._,.'/'\n          .     /        .               .       \\\\    .''\n        .`.    |         `.             /         :_,'.'\n          \\\\ `...\\\\   _     ,'-.        .'         /_.-'\n           `-.__ `,  `'   .  _.>----''.  _  __  /\n                .'        /\"'          |  \"'   '_\n               /_|.-'\\\\ ,\".             '.'`__'-( \\\\\n                 / ,\"'\"\\\\,'               `/  `-.|\" m\nEOC\n",Nr=`##
## KMB is God.
##
$the_cow = <<EOC;
  $thoughts
   $thoughts
    $thoughts     ,, ＿
        ／      ｀､
       /   (_ﾉL_） ヽ
      /   ´・ ・｀  l
    （l      し     l）
      l     ＿＿    l
      >  ､ _      ィ
    ／        ￣    ヽ
   /  |              iヽ
   |＼|              |/|
   |  ||/＼／＼／＼/ | |
EOC
`,Rr=`##
## The cheese from milk & cheese
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
      _____   _________
     /     \\\\_/         |
    |                 ||
    |                 ||
   |    ###\\\\  /###   | |
   |     $eye  \\\\/  $eye    | |
  /|                 | |
 / |        <        |\\\\ \\\\
| /|                 | | |
| |     \\\\_______/   |  | |
| |        $tongue       | / /
/||                 /|||
   ----------------|
        | |    | |
        ***    ***
       /___\\\\  /___\\\\
EOC
`,wr=`# Chessmen Lineup
#
# based on ASCII chess pieces from http://www.chessvariants.org/d.pieces/ascii.html
#
# used https://github.com/paulkaefer/connectFiles.py
#   to "glue" the pieces together into one file
$the_cow = <<EOC;
    $thoughts
     $thoughts 
      $thoughts
       $thoughts
                                           .::.                      
                                           _::_                      
                                 ()      _/____\\\\_                    
                               <~~~~>    \\\\      /                    
                       <>_      \\\\__/      \\\\____/      <>_            
           __/"""\\\\   (\\\\)  )    (____)     (____)    (\\\\)  )   __/"""\\\\ 
  WWWWWW  ]___ 0  }   \\\\__/      |  |       |  |      \\\\__/   ]___ 0  }  WWWWWW
   |  |       /   }  (____)     |  |       |__|     (____)      /   }   |  |
   |  |     /~    }   |  |      |__|      /    \\\\     |  |     /~    }   |  |
   |__|     \\\\____/    |__|     /____\\\\    (______)    |__|     \\\\____/    |__|
  /____\\\\    /____\\\\   /____\\\\   (______)  (________)  /____\\\\    /____\\\\   /____\\\\
 (______)  (______) (______) (________) /________\\\\ (______)  (______) (______)

    __        __       __        __         __        __        __       __
   (  )      (  )     (  )      (  )       (  )      (  )      (  )     (  )
    ||        ||       ||        ||         ||        ||        ||       ||
   /__\\\\      /__\\\\     /__\\\\      /__\\\\       /__\\\\      /__\\\\      /__\\\\     /__\\\\
  (____)    (____)   (____)    (____)     (____)    (____)    (____)   (____)
EOC
`,Zr=`#
# ちーちゃん
#
$the_cow = <<EOC;
   $thoughts
    $thoughts
                -一     一-
        ／                       ＼
       /             ________
      /     -~                     ミ､
      レ'     _  一ｧiァ ￢}￣Tii一- _  ＼
    ／    --::|::::/斗士  /   |[_Vい＿＞」
  ／ イ「::::|:::Y/  ｲ::ハ      ｨ-ﾐヽい
  ＜___｜:::へ|::|{ 乂-夕     {::ｄﾘ|い
        ＼八 |::｜             \`''   ﾊ|
    ＿ --＼ヽ|::|                  .ｲ ﾘ
  ／------.ゝ|:ﾄ|        -       ィ:|
  ＼        ＞ミ|\`ヽ!ﾆ  T  ﾌ￣.≧｜:/
     ∨         |::\\/ }-/く＼   /｜/ 
EOC
`,Yr=`# claw arm
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
  $thoughts
   $thoughts
       X MM X
       X MM X
       X MM X
       X MM X
       + HX +
     ,=\\$\\$XX%/-
   =X#########\\@%-
  ;##############=
 -###############M,
 ;##\\@\\@\\@######M\\@###=
 .+:;+:=H##\\$=:/:;H.
 - +###- \\## :###,,;
 +\\@:/%;-H##H==/::H;
  /#\\@/-=+\\$\\$%::+H#\\$
  \\$#%-,      ,.:##-
 -\\@/            =X%.
 %H=             -\\$;
  =HH,         .%M;
   /MM/       :\\@M/.
    .:XX,   -\\$H:.
EOC
`,xr=`# Clippy
#
# from http://www.reddit.com/r/commandline/comments/2lb5ij/what_is_your_favorite_ascii_art/cltg01p
#
$the_cow = <<EOC;
 $thoughts
  $thoughts
     __ 
    /  \\\\  
    |  |
    @  @
    |  |
    || |/ 
    || || 
    |\\\\_/|
    \\\\___/
EOC

`,Br=`# Companion Cube from Portal
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
     $thoughts
      $thoughts

 +\\@##########M/             :\\@#########\\@/
 \\##############\\$;H#######\\@;+#############
 \\###############M########################
 \\##############X,-/++/+%+/,%#############
 \\############M\\$:           -X############
 \\##########H;.      ,--.     =X##########
 :X######M;     -\\$H\\@M##MH%:    :H#######\\@
   =%#M+=,   ,+\\@#######M###H:    -=/M#%
   %M##\\@+   .X##\\$, ./+- ./###;    +M##%
   %####M.  /###=         \\@##M.   X###%
   %####M.  ;M##H:.     =\\$###X.   \\$###%
   %####\\@.   /####M\\$-./\\@#####:    %###%
   %H#M/,     /H###########\\@:     ./M#%
  ;\\$H##\\@\\@H:    .;\\$HM#MMMH\\$;,   ./H\\@M##M\\$=
 X#########%.      ..,,.     .;\\@#########
 \\###########H+:.           ./\\@###########
 \\##############/ ./%%%%+/.-M#############
 \\##############H\\$\\@#######\\@\\@##############
 \\##############X%########M\\$M#############
 +M##########H:            .\\$##########X=
EOC
`,Lr=`##
## A cowering cow
##
$the_cow = <<EOC;
     $thoughts
      $thoughts
        ,__, |    | 
        ($eyes)\\\\|    |___
        (__)\\\\|    |   )\\\\_
         $tongue  |    |_w |  \\\\
             |    |  ||   *

             Cower....
EOC
`,qr=`$the_cow = <<EOC;
   $thoughts      {
    $thoughts  }   }   {
      {   {  }  }
       }   }{  {
      {  }{  }  }
     ( }{ }{  { )
    .-{   }   }-.
   ( ( } { } { } )
   |\`-.._____..-'|
   |             ;--.
   |   (__)     (__  \\\\
   |   ($eyes)      | )  )
   |    \\\\/       |/  /
   |     $tongue      /  /
   |            (  /
   \\\\             y'
    \`-.._____..-'
EOC
`,Gr=`# Cthulhu
#
$the_cow = <<EOC;
  $thoughts
   $thoughts

      ^(;,;)^

EOC

`,jr=`# Cube
#
# from http://www.reddit.com/r/commandline/comments/2lb5ij/what_is_your_favorite_ascii_art/cltrase
#   also available at https://gist.github.com/th3m4ri0/6e3f631866da31d05030
# 
$the_cow = <<EOC;
   $thoughts
    $thoughts
       ____________
      /\\\\  ________ \\\\
     / /\\\\ \\\\______/\\\\ \\\\
    / / /\\\\ \\\\  / /\\\\ \\\\ \\\\
   / / /__\\\\ \\\\/ / /\\\\ \\\\ \\\\
  / /_/____\\\\ \\\\/_/__\\\\_\\\\ \\\\
  \\\\ \\\\ \\\\____/ / ________ \\\\
   \\\\ \\\\ \\\\  / / /\\\\ \\\\  / / /
    \\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\/ / /
     \\\\ \\\\/ / /__\\\\_\\\\/ / /
      \\\\  / /______\\\\/ /
       \\\\/___________/
EOC

`,Vr=`##
## 4.4 >> 5.4
##
$the_cow = <<EOC;
   $thoughts         ,        ,
    $thoughts       /(        )\`
     $thoughts      \\\\ \\\\___   / |
            /- _  \`-/  '
           (/\\\\/ \\\\ \\\\   /\\\\
           / /   | \`    \\\\
           $eye $eye   ) /    |
           \`-^--'\`<     '
          (_.)  _  )   /
           \`.___/\`    /
             \`-----' /
<----.     __ / __   \\\\
<----|====O)))==) \\\\) /====
<----'    \`--' \`.__,' \\\\
             |        |
              \\\\       /
        ______( (_  / \\\\______
      ,'  ,-----'   |        \\\\
      \`--{__________)        \\\\/
EOC
`,Kr=`# Dalek
# from http://www.ascii-art.de/ascii/def/dr_who.txt (accessed 4/30/2014)
$the_cow = <<EOC;
   $thoughts
    $thoughts
              ___
      D>=G==='   '.
            |======|
            |======|
        )--/]IIIIII]
           |_______|
           C O O O D
          C O  O  O D
         C  O  O  O  D
         C__O__O__O__D
snd     [_____________]
EOC
`,Qr=`# Dalek
# from http://www.asciiworld.com/-Robots,24-.html (accessed 4/30/2014)
$the_cow = <<EOC;
                                    $thoughts
                                     $thoughts
                                                         ____                   
                                               [(=]|[==/   @  \\\\     
                                                      |--------|                
     *                                     *  .       ==========                
.  / *    .                         *   .* . * /.     ==========                
 / /  .                      *   .    *  \\\\. * /      ||||||||||||               
 =-=-=-=-=-=-----==-=--=-=--=-=-=-=---=--= -. %%%%%%[-- ||||||||||              
  \\\\  \\\\ .                             *  (===========[  /=========]              
.  \\\\   *  *                          .    /  * \\\\   |==============]             
         *                        *      *         C @ @ @ @ @ @ |D             
        *  *                          .           /              |              
                                         .       C  @ @ @  @ @  @ |D            
          *                          *          /                 |             
                                               C  @  @  @  @  @  @ |D           
                                              /                    |            
                                             C  @   @   @   @  @  @ |D          
                                            /                       |           
                                           |@@@@@@@@@@@@@@@@@@@@@@@@@|          
                                            -------------------------           
Modified from howard1\\@vax.oxford.ac.uk
EOC
`,Jr=`##
## docker whale
##
$the_cow = <<EOC;
         $thoughts
          $thoughts
                    ##        .
              ## ## ##       ==
           ## ## ## ##      ===
       /""""""""""""""""\\___/ ===
  ~~~ {~~ ~~~~ ~~~ ~~~~ ~~ ~ /  ===- ~~~
       \\______ o          __/
         \\    \\        __/
          \\____\\______/

EOC
`,Ir=`##
## Doge
##
$the_cow = <<EOC;
   $thoughts
    $thoughts

           _                _
          / /.           _-//
         / ///         _-   /
        //_-//=========     /
      _///        //_ ||   ./
    _|                 -__-||
   |  __              - \\\\   \\
  |  |#-       _-|_           |
  |            |#|||       _   |  
 |  _==_                       ||
- ==|.=.=|_ =                  |
|  |-|-  ___                  |
|    --__   _                /
||     ===                  |
 |                     _. //
  ||_         __-   _-  _|
     \\_______/  ___/  _|
                   --*
EOC
`,Wr=`# dolphin (tiny)
#
# from http://www.chris.com/ascii/index.php?art=animals/other%20(water)
$the_cow = <<EOC;
     $thoughts
      $thoughts
               ,
             __)\\\\_  
       (\\_.-'    a\`-.
  jgs  (/~~\`\`\`\`(/~^^\` 

EOC
`,kr=`##
## A dragon smiting a cow, possible credit to kube@csua.berkeley.edu
##
$the_cow = <<EOC;
                       $thoughts                    ^    /^
                        $thoughts                  / \\\\  // \\\\
                         $thoughts   |\\\\___/|      /   \\\\//  .\\\\
                          $thoughts  /O  O  \\\\__  /    //  | \\\\ \\\\           *----*
                            /     /  \\\\/_/    //   |  \\\\  \\\\          \\\\   |
                            \\@___\\@\`    \\\\/_   //    |   \\\\   \\\\         \\\\/\\\\ \\\\
                           0/0/|       \\\\/_ //     |    \\\\    \\\\         \\\\  \\\\
                       0/0/0/0/|        \\\\///      |     \\\\     \\\\       |  |
                    0/0/0/0/0/_|_ /   (  //       |      \\\\     _\\\\     |  /
                 0/0/0/0/0/0/\`/,_ _ _/  ) ; -.    |    _ _\\\\.-~       /   /
                             ,-}        _      *-.|.-~-.           .~    ~
            \\\\     \\\\__/        \`/\\\\      /                 ~-. _ .-~      /
             \\\\____($eyes)           *.   }            {                   /
             (    (--)          .----~-.\\\\        \\\\-\`                 .~
             //__\\\\\\\\$tongue\\\\__ Ack!   ///.----..<        \\\\             _ -~
            //    \\\\\\\\               ///-._ _ _ _ _ _ _{^ - - - - ~
EOC
`,Fr=`##
## The Whitespace Dragon
##
$the_cow = <<EOC;
      $thoughts                    / \\\\  //\\\\
       $thoughts    |\\\\___/|      /   \\\\//  \\\\\\\\
            /$eye  $eye  \\\\__  /    //  | \\\\ \\\\    
           /     /  \\\\/_/    //   |  \\\\  \\\\  
           \\@_^_\\@'/   \\\\/_   //    |   \\\\   \\\\ 
           //_^_/     \\\\/_ //     |    \\\\    \\\\
        ( //) |        \\\\///      |     \\\\     \\\\
      ( / /) _|_ /   )  //       |      \\\\     _\\\\
    ( // /) '/,_ _ _/  ( ; -.    |    _ _\\\\.-~        .-~~~^-.
  (( / / )) ,-{        _      \`-.|.-~-.           .~         \`.
 (( // / ))  '/\\\\      /                 ~-. _ .-~      .-~^-.  \\\\
 (( /// ))      \`.   {            }                   /      \\\\  \\\\
  (( / ))     .----~-.\\\\        \\\\-'                 .~         \\\\  \`. \\\\^-.
             ///.----..>        \\\\             _ -~             \`.  ^-\`  ^-_
               ///-._ _ _ _ _ _ _}^ - - - - ~                     ~-- ,.-~
                                                                  /.-~
EOC
`,Pr=`#
# えびフライ
#

$the_cow = <<EOC;
  $thoughts
   $thoughts
      ,.,,､,..,､､.,､,､､.,_          ／i
    ;'\`;、､:、..:、:,:,.::｀'::ﾞ":,'´ --i
    '､;:..: ,:.､.:',.:.::_.;..;:.‐'ﾞ

EOC
`,nM=`# Elephant
$the_cow = <<EOC;
  $thoughts
   $thoughts                                 
      /  \\\\~~~/  \\\\         
     (    ..     )----,      
      \\\\__     __/      \\\\     
        )|  /)         |\\\\    
         | /\\\\  /___\\\\   / ^   
          "-|__|   |__|      
EOC
`,tM=`##
## An elephant out and about
##
$the_cow = <<EOC;
 $thoughts     /\\\\  ___  /\\\\
  $thoughts   // \\\\/   \\\\/ \\\\\\\\
     ((    $eye $eye    ))
      \\\\\\\\ /     \\\\ //
       \\\\/  | |  \\\\/ 
        |  | |  |  
        |  | |  |  
        |   o   |  
        | |   | |  
        |m|   |m|  
EOC
`,lM=`##
## Do we need to explain this?
##
$the_cow = <<EOC;
   $thoughts
    $thoughts              ....       
           ........    .      
          .            .      
         .             .      
.........              .......
..............................

Elephant inside ASCII snake
EOC
`,uM=`# Explosion
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
    $thoughts
     $thoughts
            .+
             /M;
              H#@:              ;,
              -###H-          -@/
               %####\\$.  -;  .%#X
                M#####+;#H :M#M.
..          .+/;%#########X###-
 -/%H%+;-,    +##############/
    .:\\$M###MH\\$%+############X  ,--=;-
        -/H#####################H+=.
           .+#################X.
         =%M####################H;.
            /@###############+;;/%%;,
         -%###################\\$.
       ;H######################M=
    ,%#####MH\\$%;+#####M###-/@####%
  :\\$H%+;=-      -####X.,H#   -+M##@-
 .              ,###;    ;      =\\$##+
                .#H,               :XH,
                 +                   .;-
EOC
`,aM=`##
## Evil-looking eyes
##
$the_cow = <<EOC;
    $thoughts
     $thoughts
                                   .::!!!!!!!:.
  .!!!!!:.                        .:!!!!!!!!!!!!
  ~~~~!!!!!!.                 .:!!!!!!!!!UWWW\\$\\$\\$ 
      :\\$\\$NWX!!:           .:!!!!!!XUWW\\$\\$\\$\\$\\$\\$\\$\\$\\$P 
      \\$\\$\\$\\$\\$##WX!:      .<!!!!UW\\$\\$\\$\\$"  \\$\\$\\$\\$\\$\\$\\$\\$# 
      \\$\\$\\$\\$\\$  \\$\\$\\$UX   :!!UW\\$\\$\\$\\$\\$\\$\\$\\$\\$   4\\$\\$\\$\\$\\$* 
      ^\\$\\$\\$B  \\$\\$\\$\\$\\\\     \\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$   d\\$\\$R" 
        "*\\$bd\\$\\$\\$\\$      '*\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$o+#" 
             """"          """"""" 
EOC
`,_M=`# fatter banana
# via https://www.reddit.com/r/cowsay/comments/3bkpwv/any_love_for_bananasay/
$the_cow = <<EOC;
           $thoughts
            $thoughts
        "-.. __      __.='>
         \`.     """""   ,'
           "-..__   _.-"
   ~ ~~ ~ ~  ~   """  ~~  ~
EOC
`,eM=`# fatter cow
# via https://www.reddit.com/r/cowsay/comments/39htd0/with_all_this_reddit_hype_what_about_a_little/
$the_cow = <<EOC;
  $thoughts
   $thoughts

    A__A
   ( OO )\\\\_----__
   (____)\\\\      )\\\\/\\\\
        ||      |
        ||\`---w||
EOC
`,cM=`$the_cow = <<EOC;
                          $thoughts
                           $thoughts         __.----.___
           ||            ||  (\\\\(__)/)-'||      ;--\` ||
          _||____________||___\`($eyes)'___||______;____||_
          -||------------||----)  (----||-----------||-
          _||____________||___(o  o)___||______;____||_
          -||------------||----\`--'----||-----------||-
           ||            ||     $tongue \`|| ||| || ||     ||jgs
        ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
EOC
`,iM=`# Fire
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
      $thoughts
       $thoughts
                     -\\$-
                    .H##H,
                   +######+
                .+#########H.
              -\\$############\\@.
            =H###############\\@  -X:
          .\\$##################:  \\@#\\@-
     ,;  .M###################;  H###;
   ;\\@#:  \\@###################\\@  ,#####:
 -M###.  M#################\\@.  ;######H
 M####-  +###############\\$   =\\@#######X
 H####\\$   -M###########+   :#########M,
  /####X-   =########%   :M########\\@/.
    ,;%H\\@X;   .\\$###X   :##MM\\@%+;:-
                 ..
  -/;:-,.              ,,-==+M########H
 -##################\\@HX%%+%%\\$%%%+:,,
    .-/H%%%+%%\\$H\\@###############M\\@+=:/+:
/XHX%:#####MH%=    ,---:;;;;/%%XHM,:###\\$
\\$\\@#MX %+;-                           .
EOC
`,fM=`##
## The flaming sheep, contributed by Geordan Rosario (geordan@csua.berkeley.edu)
##
$the_cow = <<EOC;
  $thoughts            .    .     .   
   $thoughts      .  . .     \`  ,     
    $thoughts    .; .  : .' :  :  : . 
     $thoughts   i..\`: i\` i.i.,i  i . 
      $thoughts   \`,--.|i |i|ii|ii|i: 
           U\${eyes}U\\\\.'\\@\\@\\@\\@\\@\\@\`.||' 
           \\\\__/(\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@)'  
             $tongue (\\@\\@\\@\\@\\@\\@\\@\\@)    
                \`YY~~~~YY'    
                 ||    ||     
EOC
`,oM=`# Fox
# http://www.retrojunkie.com/asciiart/animals/foxes.htm
$the_cow = <<EOC;
$thoughts
 $thoughts
   /\\\\   /\\\\   Todd Vargo
  //\\\\\\\\_//\\\\\\\\     ____
  \\\\_     _/    /   /
   / * * \\\\    /^^^]
   \\\\_\\\\O/_/    [   ]
    /   \\\\_    [   /
    \\\\     \\\\_  /  /
     [ [ /  \\\\/ _/
    _[ [ \\\\  /_/
EOC
`,hM=`##
## Ghostbusters!
##
$the_cow = <<EOC;
          $thoughts
           $thoughts
            $thoughts          __---__
                    _-       /--______
               __--( /     \\\\ )XXXXXXXXXXX\\\\v.
             .-XXX(   $eye   $eye  )XXXXXXXXXXXXXXX-
            /XXX(       U     )        XXXXXXX\\\\
          /XXXXX(              )--_  XXXXXXXXXXX\\\\
         /XXXXX/ (      O     )   XXXXXX   \\\\XXXXX\\\\
         XXXXX/   /            XXXXXX   \\\\__ \\\\XXXXX
         XXXXXX__/          XXXXXX         \\\\__---->
 ---___  XXX__/          XXXXXX      \\\\__         /
   \\\\-  --__/   ___/\\\\  XXXXXX            /  ___--/=
    \\\\-\\\\    ___/    XXXXXX              '--- XXXXXX
       \\\\-\\\\/XXX\\\\ XXXXXX                      /XXXXX
         \\\\XXXXXXXXX   \\\\                    /XXXXX/
          \\\\XXXXXX      >                 _/XXXXX/
            \\\\XXXXX--__/              __-- XXXX/
             -XXXXXXXX---------------  XXXXXX-
                \\\\XXXXXXXXXXXXXXXXXXXXXXXXXX/
                  ""VXXXXXXXXXXXXXXXXXXV""
EOC
`,$M="# art by Joan G. Stark, https://en.wikipedia.org/wiki/Joan_Stark\n$the_cow = <<\"EOC\";\n     $thoughts     .-.\n      $thoughts  .'   `.\n       $thoughts :g g   :\n        $thoughts: o    `.\n        :         ``.\n       :             `.\n      :  :         .   `.\n      :   :          ` . `.\n       `.. :            `. ``;\n          `:;             `:'\n             :              `.\n              `.              `.     .\n                `'`'`'`---..,___`;.-'\nEOC\n\n",sM=`# GLaDOS from Portal
# via http://pastebin.com/1AZwKrKp 
$the_cow = <<EOC;
  $thoughts
   $thoughts
       \\#+ \\@      \\# \\#              M#\\@
 .    .X  X.%##\\@;# \\#   +\\@#######X. \\@#%
   ,==.   ,######M+  -#####%M####M-    \\#
  :H##M%:=##+ .M##M,;#####/+#######% ,M#
 .M########=  =\\@#\\@.=#####M=M#######=  X#
 :\\@\\@MMM##M.  -##M.,#######M#######. =  M
             \\@##..###:.    .H####. \\@\\@ X,
   \\############: \\###,/####;  /##= \\@#. M
           ,M## ;##,\\@#M;/M#M  \\@# X#% X#
.%=   \\######M## \\##.M#:   ./#M ,M \\#M ,#\\$
\\##/         \\$## \\#+;#: \\#### ;#/ M M- \\@# :
\\#+ \\#M\\@MM###M-;M \\#:\\$#-##\\$H# .#X \\@ + \\$#. \\#
      \\######/.: \\#%=# M#:MM./#.-#  \\@#: H#
+,.=   \\@###: /\\@ %#,\\@  \\##\\@X \\#,-#\\@.##% .\\@#
\\#####+;/##/ \\@##  \\@#,+       /#M    . X,
   ;###M#\\@ M###H .#M-     ,##M  ;\\@\\@; \\###
   .M#M##H ;####X ,\\@#######M/ -M###\\$  -H
    .M###%  X####H  .\\@\\@MM\\@;  ;\\@#M\\@
      H#M    /\\@####/      ,++.  / ==-,
               ,=/:, .+X\\@MMH\\@#H  \\#####\\$=
EOC
`,XM=`#
#	CodeGoat.io: https://github.com/danyshaanan/goatsay
#
$the_cow = <<EOC;
        $thoughts
         $thoughts
          )__(
         '|$eyes|'________/
          |__|         |
           $tongue||"""""""||
             ||       ||

EOC
`,rM=`##
## ejm97 http://www.ascii-art.de/ascii/ghi/goat.txt
##
$the_cow = <<EOC;
       $thoughts
        $thoughts
         $thoughts  _))
           > $eye\\\\     _~
           \`;'\\\\\\\\__-' \\\\_
              | )  _ \\\\ \\\\
             / / \`\`   w w
            w w
EOC





`,MM=`# Golden Eagle (Marquette University mascot)
# 
$the_cow = <<EOC;
    $thoughts                                       ,:=+++++???++?+=+=
     $thoughts                               :+?????\\$MUUUUUUUUUMO+??~
      $thoughts                         :+I??\\$UUUUMUMMMMUUMUMUUMUUMM???I+:
       $thoughts                     ,+??+ZOUUMMUMMMUUUUUMUUUMUUUMUMUUMZI+?+:
        $thoughts                 ~I?+MMUMUUUMUUUOOUMMMMMMUUUUUMMMUUUUUUMMUM$??~
                       I?+7MMMMMUUO7?+?IUMMMMMMMMUUMUUMUUUUUUUUUUMMMUMO?I
                    ~I?+MMMUUUO????+?IOUZ7?,.......,+\\$\\$OUMUUUUUUMUMUUUMUU+I:
                   =??\\$UMUUU7++??????II???????=.....,?OUUMMMUUMUUUUUUUMMUUU+=
                 +??UUMMM7??????+??+?????+??=,...\\$MUMUUUUMUUMUUUUUUUUMMUM7II??=
               ,+?IUMMMI???III?++??+?????+~....... ......MUUMUUUUUUUUUMMU7?~
               IIUMMM+?+?IUUUUMUUM7I?????????????I?+=:......MUUMMUMUMMMMUUU+~
             :?+UMMU+?+?7UMMUUUZ7\\$\\$7????+++????????????=.....+UMUUUUMMMMMMUZ?
             ?+UMUM???+MMMMMU?++???????????++????????++????....OMMMUMMMMUMMUI:
            +\\$MMUM?+?ZMMU:\\$MM???OUUU+??+???+????????????????,...UMUMUUUUMMUMM?~
            IUUUU?I?OUUU,..UU?IMMUUMUUI???+?????????????????I,..:UUMUUUUMMUMU?+
            ?UUUMUM\\$UMUU~..UUUUU\\$,IUUUMM7+?????????????????+?I~..UUUUUUUMMMUU+?
            ?OUMUUUUMMUI+.?UUUU=...~UMMUU\\$?????+???????????????..MUMUUUUUMUMU??
           :??IUUMMUMUMMOMUU7........OUUUMMU?I????????????????I..MUMUUUUMUUMU?+
         +IIUMUO.IUUUUUUO..............?UMUMUM7??????????????+?..UUMUUUUMUUMU?=
       ,IZMMU,.:UU7:..........,UUUMUZ....MUUMMO+???????????????..UUUUUUUUUUU?:
       IZUUU:..UUUI=....... IUUUUUMMUZ,.MMUMU$?+???????????????.MUUMUUUUMUMUI
     ,+IUUM..O=..........\\$UUMMMUU?~....UMMUUI?????????????????=.UMMUUUUUMMU?+
     +?UMU~............OUMMUU~..... .UUMUMM+?????????????????=.UMMUMUMUUMOI=
     ?\\$MU~...    ...:MUMU=~........,UUMMMUI+????????????????+IUMMMUUUUMUU?+
     +OMU....   ...?UMU=..:~~,.....MMMUUU+?+????????????????~MMUUUUMUMMU?+~   
     ?OMU~ .. ...?UMUUUMUMUMUMUMUUUMUUMUI???????????????+?+OUUMUUMMMMUIUUUMO,
     ??UMU~.....\\$MUUUOM???UMMUUUMMMUUMM7?++????????????++OMMMUMUUMMUI??UMIU+~
     :?7UUU\\$...UMMM?I~,  +?MMUUMMMMMMUU?????????????+??\\$UMMMMUUUMU\\$?: ,??I?:
       ?IMUMUUZMU+?,      =?UMMMMMMMMO??????????????+UMUMMUMUMUU?I~
        ?+\\$MUMUMU??        ?MMMMMMMMU??+???????????IUMMMUUUMUUZ?=
          ,+???ZUO?~       +ZUMMUMUMU???++??+???IUMMUMUMMUUO??~
               ,,:~=       ,?UMUMUMU???+??+?+?7UMUMUMUMUI??:
                            ?UMUMMMM?+??++?ZUUMUMUMUZ++?,                  
                            ?UMMMMMO+???MMUMUMUMUMOII=,                       
                            ?UUUMUUZOMUUMUMMUMM+??=
                            ?UMMUMMUUUMUMM\\$???~
                           ,?UMUUMUUU\\$?+?~:                                  
                           :IUUUM?+?I=:                                  
                           ????~,
EOC
`,OM=`##
## これが私の本当の姿だ！
##  
##
$the_cow = <<EOC;
       $thoughts
        $thoughts
                           __ 
                  l^ヽ    /  }    _
                  |  |   /  /   ／  )
                  |  |  /  /  ／  ／ _
                  j. し'  / ／  ／ ／  )
                 /  .＿__ ´  ／ ／  ／
                /   {  /:｀ヽ ｀¨ ／
               /     ∨::::::ﾊ   ／
              |廴     ＼:::ノ}  /
    {￣￣￣￣ヽ  廴     ｀ー'  ー-､
    ヽ ＿＿_   ＼ 廴        ＿＿＿ﾉ
        ／       ＼ 辷_´￣
      ／           ﾍ￣
    ／             ,ﾍ
                  /、ﾍ
                 /＼__ﾉ
EOC

`,gM=`# happy whale
#
# modified from http://www.chris.com/ascii/index.php?art=animals/other%20(water)
$the_cow = <<EOC;
   $thoughts
    $thoughts
     $thoughts
        __ \\ / __
       /  \\\\ | /  \\\\
           \\\\|/
       _.---v---.,_
      /            \\\\  /\\\\__/\\\\
     /              \\\\ \\\\_  _/
     |__ @           |_/ /
      _/                / 
      \\\\       \\\\__,     /  
   ~~~~\\\\~~~~~~~~~~~~~~\`~~~

EOC
`,vM=`##
## A cute little hedgehog
##
$the_cow = <<EOC;
  $thoughts
   $thoughts ..:::::::::.
    ::::::::::::::
   /. \`::::::::::::
  O__,_:::::::::::'
EOC
`,yM=`##
## Hello Kitty
##
$the_cow = <<EOC;
  $thoughts
   $thoughts
      /\\\\_)o<
     |      \\\\
     | $eye . $eye|
      \\\\_____/
         $tongue
EOC
`,dM=`$the_cow = <<EOC;
                       $thoughts              ___
                        $thoughts            ///\\\\\\\\\\\\/----
                         $thoughts           ||//\\\\///\\\\\\\\\\\\\\\\
                          $thoughts         /\`-.__\\\\\\\\\\\\\\\\///|
                           $thoughts       /_  _   \`--._|
                               ___-\`---.___     |
                          ----------       \`-.__|
                       ----------( \\\\.-.$eye $eye;_  \\\\\\\\\\\\\\\\\\\\\\\\
                      ------------| \`-'-.(_)--/\\\\\\\\\\\\\\\\\\\\
                     /////------//|   \`-'       )\\\\\\\\\\\\\\\\\\\\\\\\
                     /////------///\\\\  \`--'\\\\  /"\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
                     ////--------///\\\\  \`-' /\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\   .-.  _
                      //////------////>---'\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\  | | / )
        _              ////////////// |__| )\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\  | |/ /
       / \`.       _    ////////.-'  >\\\\    <-._.--.\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\  _|__ /_
      (    \\\\  . .' )    /////// ( .- (    )() ( )_)\\\\\\\\\\\\\\\\\\\\\\\\\\\\  / __)-' )
       \`-   | |/          //// ( ) ( )|--'() ( ) \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\   \\\\  \`(.-')
          .---/ _()        /// ( ) () |  /() ( )  \\\\\\\\\\\\\\\\\\\\\\\\     > ._>-'
        ()+8 8 |            |  ( )( ) | /( ) ( )   \\\\        / \\\\/
        ()+8 8/-()__        /  ( )( ) \\\\/ ( ) ( )\\\\   \\\\      /\\\\ /
          |8 8|     \`.     |   () ( ).--.( ) ( )-\\\\   \\\\    /   |
        ()+||||-() (_/    _/   /| ()/ || \\\\ )  ()()\\\\   \\\\__/   /
        .-\`||||          /\\\\\\\\  / / ()|/  \\\\ ()     \\\\ \`.  /|   |
       (_  ||||        .'   _/-/  ()\\\\/||\\\\/()     \\\\-. \\\\     /
           ||( \\\\_    .'    ( )/  ( ) \`--' ( )     > ) \`.  /
        .--|_|\\\\_ \\\\ .'    .'( )_  ( )-.___.-( )  (  )    ""
        \`.__)-.( /.'\\\\  .'   (  )'_)-.______( ).-')'
          (___)|  \\\\ .-'      \`--'\`-._.---._.(_))-'
          (__)|| +-)'           |   /_.--.\\\\    |
          (__)||-'              \`._|\`-'  ) )  _|
            |||||                |  \`.\`-'.'--' /
            |||||               .'    | |   .\\\\|
            |||||             .'   _.-|_|     \\\\
            |||||            /   .'.-'  \\\\\\\\     |
            ||||||         .'     /      \\\\     \\\\
             |||||        /     .'        \\\\     \\\\
             |||||      .'     /           |    |
            _|||||----./     .'            \\\\     \\\\
         .-' |||||   \`/     /               \\\\    |
       .'     |||||   (    /                |    |
      /       |||||   |    |\\\\                \\\\   |
      |     .'|||||.  |    ||                |    )
       \\\\    | |||||\\\\  |    |/                |    \\\\
        \\\\   | ||||||  |    |                 /    |
        |    \`.||||' /     |                |     \\\\
        |      ||||  |     \\\\                |      |
        /      ||||| |      |\\\\             /       |
       /       |||||_/      | \\\\            |        \\\\
      /      ------'|       |  |           |        |
     |      |___.---|        \\\\ |           /        |
     |             /         | |          |         \\\\
     |             |         \\\\/           |          |
     |             /          |           |          |
      \\\\           |           |           |          |
       \`.        /             \\\\          |           \\\\
         \`--.___\`-_            |_         |           |
           .-.__.-''-,_         -         |           \\\\_'
          <\`.         '.-//|-/\`\`        (_)          _.-'
           \`._-.____.-'.|   /            '//, ,\\\\.-'\`\` |--.
              \`-.____.' |__/               '''\\\\      -'/ |
                                               \`.   _.// |
                                                 \`-.__.-'

VK
EOC
`,mM=`$the_cow = <<EOC;
           $thoughts     (      )
            $thoughts    ~(^^^^)~
             $thoughts    ) $eyes \\\\~_          |\\\\
              $thoughts  /     | \\\\        \\\\~ /
                ( 0  0  ) \\\\        | |
                 ---___/~  \\\\       | |
                  /'__/ |   ~-_____/ |
   o          _   ~----~      ___---~
     O       //     |         |
            ((~\\\\  _|         -|
      o  O //-_ \\\\/ |        ~  |
           ^   \\\\_ /         ~  |
                  |          ~ |
                  |     /     ~ |
                  |     (       |
                   \\\\     \\\\      /\\\\
                  / -_____-\\\\   \\\\ ~~-*
                  |  /       \\\\  \\\\       .==.
                  / /         / /       |  |
                /~  |      //~  |       |__|         W<
                ~~~~        ~~~~
EOC
`,EM=`##
## ひよ子
##
$the_cow = <<EOC;
  $thoughts
   $thoughts
    $thoughts
      ,､ ,._
      ﾉ ・  ヽ
     / :::   i  
    / :::    ﾞ､
   ,i:::       \`ｰ-､
   |:::           i
   !::::..        ﾉ
    \`ー――――'" 
EOC
`,UM=`# Homer Simpson
#
# from http://www.reddit.com/r/textfiles/comments/2s9ybk/random_ascii_art/
#
$the_cow = <<EOC;
            $thoughts
             $thoughts                __ 
                   _ ,___,-'",-=-. 
       __,-- _ _,-'_)_  (""\`'-._\\\\ \`. 
    _,'  __ |,' ,-' __)  ,-     /. | 
  ,'_,--'   |     -'  _)/         \`\\\\ 
,','      ,'       ,-'_,\`           : 
,'     ,-'       ,(,-(              : 
     ,'       ,-' ,    _            ; 
    /        ,-._/\`---'            / 
   /        (____)(----. )       ,' 
  /         (      \`.__,     /\\\\ /, 
 :           ;-.___         /__\\\\/| 
 |         ,'      \`--.      -,\\\\ | 
 :        /            \\\\    .__/ 
  \\\\      (__            \\\\    |_ 
   \\\\       ,\`-, *       /   _|,\\\\ 
    \\\\    ,'   \`-.     ,'_,-'    \\\\ 
   (_\\\\,-'    ,'\\\\")--,'-'       __\\\\ 
    \\\\       /  // ,'|      ,--'  \`-. 
     \`-.    \`-/ \\\\'  |   _,'         \`. 
        \`-._ /      \`--'/             \\\\ 
-hrr-      ,'           |              \\\\ 
          /             |               \\\\ 
       ,-'              |               / 
      /                 |             -'
EOC
`,SM=`$the_cow =<<"EOC"
  $thoughts
     ___        _--_
    /    -    /     \\\\
   ( $eyes   \\\\  (    $eyes )
   |  $eyes _;\\\\-/|  $eyes _|
    \\\\___/######\\\\___/\\\\
      /##############\\\\
     /  ######   ##  #|
    /  ##@##@##       |
   /    ######     ##  \\\\
 <______-------___\\\\  . //_
    |       ____  | | //# \\\\__~__
     \\\\      $tongue    \\\\  //###  \\\\   \\\\
      |             /\\'  ##  ##  ##\\\\   __--~--_
       \\\\_________- /\\\\ )    ^     ##|--########\\\\
  /--~-_\\\\________/_  |          #@##|#######Y##|
 | \\\\ \`  /|       /O/ ( ###  \\')    ##/######/###/
 \\\\  \\\\  | |       --  |  ###        /LLLLL--###/
  \\\\_ \\\\/  |            \\\\_   \\\\    ) /####_____--
 ___ /    \\\\           /     |   _-####\\\\
(___/     -\\\\_________/     / -- |#####@@@@@@\\'_
 (__\\\\_      __,) (.___     ,/    /#####      \`@@
      | -\\\\\\\\-          //-//      @@  @@@@@.
      | | \\\\\\\\_       _// //      @\\'       \\'@@.
      (.)   \\\\_)    / / //                   @@@
                  (_) (_\\'
EOC
`,bM=`#
# International Business Machines
#

$the_cow = << EOC;
  $thoughts
   $thoughts

■■■■■   ■■■■■■■■     ■■■■■       ■■■■■
■■■■■   ■■■■■■■■■■   ■■■■■■     ■■■■■■
 ■■■     ■■■   ■■■    ■■■■■■   ■■■■■■
 ■■■     ■■■■■■■■     ■■■■■■■ ■■■■■■■
 ■■■     ■■■■■■■■     ■■■ ■■■■■■■ ■■■
 ■■■     ■■■   ■■■    ■■■  ■■■■■  ■■■
■■■■■   ■■■■■■■■■■   ■■■■   ■■■   ■■■■
■■■■■   ■■■■■■■■     ■■■■    ■    ■■■■
EOC
`,CM=`##
## いわし
##  
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
         ＿＿＿＿ ＿＿＿＿＿__
      ｨ''  ＠ :. ,! ，， ， ，￣￣ ¨\` ‐-            ＿＿
       ＼    ノ   i            ’ ’’ ’’､_;:\`:‐.-_-‐ニ＝=彳
         ｀ ＜. _  .ｰ ､                       !三  ＜
                 ｀¨  ‐= . ＿＿＿_.. ﾆ=-‐‐\`'´｀ﾐ､   三＞
                                                 ￣￣
EOC
`,AM=`# jellyfish
#
# from http://ascii.co.uk/art/jellyfish
$the_cow = <<EOC;
     $thoughts
      $thoughts

         .-;\\':\\':\\'-.
        {\\'.\\'.\\'.\\'.\\'.}
         )        \\'\`.
        \\'-. ._ ,_.-=\\'
          \`). ( \`);(
          (\\'. .)(,\\'.)
           ) ( ,\\').(
          ( .\\').\\'(\\').
          .) (\\' ).(\\'
           '  ) (  ).
            .\\'( .)\\'
              .).\\'
jgs

EOC
`,HM=`##
## Karl Marx
##  
##
$the_cow = <<EOC;
       $thoughts
        $thoughts
                   ,―ヾヽヽ/ｖへ／⌒ー
                , ⌒ヽ ヽ ヽ / ／ ノ  ⌒ヽ、
              / ／ヾ,ゞ -ゞゞゞ､_ ⌒  ノ ヽ
            ／  ／            \`ヾ  ー   ミヽ
          ,/   /                   ヾ ＼  ヽﾐ
         /    /                      ゞ      ヽ
         i   /                       /      ＼
        /    -=ﾆヽ､,_  ,,,,;r;==-     ヾ  ヾミ ヽ
        | ;: \`ゞﾂヽ〉^\`ヾだ'=-､_        i    彡 ヽ
        i ,   /::::/     \`'''"""        ﾉ  ゞ ヾ ヽ
        } ;  |    人､,;-,'^            /    くヾ  ）
        /    彡ノノノﾉﾉﾉ(((((        ／ﾍミ        /
       /     /ﾉﾉﾉﾉﾉ,.-―ミヽヾヾヾヾヾヾ     _ノ\`ｰ'"
      ,i          -ー‐ \`ゞ           ヽ   ヽ
      彡彡                        ミ       ヽ
''""￣彡      /   /   /   /            ミ   ﾂ＼
      ＜    /   /   /   /        ヾ   ヾ  ノﾉﾉ
        '―彡                         ｒー'"
            ヾノ人,,.r--､ノノノノノり'"
EOC
`,DM=`# Kilroy
# from http://www.ascii-art.de/ascii/jkl/kilroy.txt (accessed 8/14/2014)
$the_cow = <<EOC;
     $thoughts 
      $thoughts
           ,,,
          (0 0)
   +---ooO-(_)-Ooo---+
   |                 |
EOC

`,TM=`# King (Chess piece)
#
# from http://www.chessvariants.org/d.pieces/ascii.html
#   by David Moeser
#
$the_cow = <<EOC;
 $thoughts
  $thoughts
    .::.
    _::_
  _/____\\\\_
  \\\\      /
   \\\\____/
   (____)
    |  |
    |__|
   /    \\\\
  (______)
 (________)
 /________\\\\
EOC
`,pM=`##
## A lovers' empbrace
##
$the_cow = <<EOC;
     $thoughts
      $thoughts
             ,;;;;;;;,
            ;;;;;;;;;;;,
           ;;;;;'_____;'
           ;;;(/))))|((\\\\
           _;;((((((|))))
          / |_\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
     .--~(  \\\\ ~))))))))))))
    /     \\\\  \`\\\\-(((((((((((\\\\\\\\
    |    | \`\\\\   ) |\\\\       /|)
     |    |  \`. _/  \\\\_____/ |
      |    , \`\\\\~            /
       |    \\\\  \\\\           /
      | \`.   \`\\\\|          /
      |   ~-   \`\\\\        /
       \\\\____~._/~ -_,   (\\\\
        |-----|\\\\   \\\\    ';;
       |      | :;;;'     \\\\
      |  /    |            |
      |       |            |
EOC
`,zM=`# Kitten
#
# based on rfksay by Andrew Northern
# http://robotfindskitten.org/aw.cgi?main=software.rfk#rfksay
#
$the_cow = <<EOC;
   $thoughts
    $thoughts

     |\\\\_/|
     |o o|__
     --*--__\\\\
     C_C_(___)
EOC
`,NM=`##
## A kitten of sorts, I think
##
$the_cow = <<EOC;
     $thoughts
      $thoughts
       ("\`-'  '-/") .___..--' ' "\`-._
         \` $eye_ $eye  )    \`-.   (      ) .\`-.__. \`)
         (_Y_.) ' ._   )   \`._\` ;  \`\` -. .-'
      _.. \`--'_..-_/   /--' _ .' ,4
   ( i l ),-''  ( l i),'  ( ( ! .-'    
EOC
`,RM=`# Knight (Chess piece)
#
# from http://www.chessvariants.org/d.pieces/ascii.html
#   by David Moeser
#
$the_cow = <<EOC;
 $thoughts
  $thoughts
  __/"""\\\\
 ]___ 0  }
     /   }
   /~    }
   \\\\____/
   /____\\\\
  (______)
EOC
`,wM=`##
## From the canonical koala collection
##
$the_cow = <<EOC;
  $thoughts
   $thoughts
       ___  
     {~$eye_$eye~}
      ( Y )
     ()~*~()   
     (_)-(_)   
EOC
`,ZM=`##
## It's a Kosh Cow!
##
$the_cow = <<EOC;
    $thoughts
     $thoughts
      $thoughts
  ___       _____     ___
 /   \\\\     /    /|   /   \\\\
|     |   /    / |  |     |
|     |  /____/  |  |     |     
|     |  |    |  |  |     |
|     |  | {} | /   |     |
|     |  |____|/    |     |
|     |    |==|     |     |
|      \\\\___________/      |
|                         |
|                         |
EOC
`,YM=`$the_cow = <<EOC;
 $thoughts
  $thoughts
  ,-''''-.
 (.  ,.   L        ___...__
 /$eye} ,-\`  \`'-==''\`\`        ''._
//{                           '\`.
\\\\_,X ,                         : )
 $tongue 7                          ;\`
    :                  ,       /
     \\\\_,                \\\\     ;
       Y   L_    __..--':\`.    L
       |  /| \`\`\`\`       ;  y  J
       [ j J            / / L ;
       | |Y \\\\          /_J  | |
       L_J/_)         /_)   L_J
      /_)               sk /_)
EOC
`,xM=`$the_cow = <<EOC;
                 $thoughts
                  $thoughts  _,._
                 __.'   _)
                <_,)'.-"$eye\\\\
                  /' (    \\\\
      _.-----..,-'   (\`"--^
     //              |   $tongue
    (|   \`;      ,   |  
      \\\\   ;.----/  ,/ 
       ) // /   | |\\\\ \\\\
       \\\\ \\\\\\\\\`\\\\   | |/ /
        \\\\ \\\\\\\\ \\\\  | |\\\\/
EOC
`,BM=`# lightbulb
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
$thoughts
 $thoughts
         ,=;%\\$%%\\$X%%%%;/%%%%;=,
     ,/\\$\\$+:-                -:+\\$\\$/,
   :X\\$=                          =\\$X:
 ;M%.                              .%M;
+#/                                  /#+
\\##                                    M#
H#,                     =;+/;,       ,#X
.HM-       :\\@X+%H:   .%M%- .M#.     -M\\@.
  /#%.     \\@#-  ,H\\@--MH, .;\\@\\$-    .%#+
   .\\$M;    .+\\@X;, MM#\\@:/\\$X;.     ;M\\$,
     =\\@H,     ,:+%H#M%;-       ,H\\@=
      .\\$#;        -#H         =#\\$
        %#;        \\#M        ;#%
         H#-       \\##       -#H
         ;#+       \\##       +#;
          ;H+;;;;;;HH;;;;;;+H/
           =H#\\@HHHHHHHHHH\\@#H=
           =\\@#H%%%%%%%\\$HH\\@#\\@=
           =\\@#X%%%%%%%\\$M###\\@=
               =+%XHHX%+=
EOC
`,LM=`# Lobster
#   lobster jgs   10/96
#   http://ascii.co.uk/art/lobster
$the_cow = <<EOC;
             $thoughts
              $thoughts
                             ,.---._
                   ,,,,     /       \`,
                    \\\\\\\\\\\\\\\\   /    '\\\\_  ;
                     |||| /\\\\/\`\`-.__\\\\;'
                     ::::/\\\\/_
     {{\`-.__.-'(\`(^^(^^^(^ 9 \`.========='
    {{{{{{ { ( ( (  (   (-----:=
     {{.-'~~'-.(,(,,(,,,(__6_.'=========.
                     ::::\\\\/\\\\
                     |||| \\\\/\\\\  ,-'/,
                    ////   \\\\ \`\` _/ ;
                   ''''     \\\\  \`  .'
                             \`---'
EOC
`,qM=`# LOLLERSKATES
$the_cow = <<EOC;
   $thoughts
    $thoughts
        /\\\\O
         /\\\\/
        /\\\\
       /  \\\\
      LOL LOL
:-D LOLLERSKATES :-D
EOC
`,GM=`##
## From the canonical koala collection
##
$the_cow = <<EOC;
  $thoughts
   $thoughts          .
       ___   //
     {~$eye_$eye~}// 
      ( Y )K/  
     ()~*~()   
     (_)-(_)   
     Luke    
     Skywalker
     koala   
EOC
`,jM=`# MailChimp
#
# view-source:http://mailchimp.com/
$the_cow = <<EOC;
$thoughts
 $thoughts
    ______
   / ___M ]__
C{ ( o o )}
    {     ••
      \\\\___
      ----´
EOC
`,VM=`# maze-runner.cow
#
#   a guy running through an ASCII maze
#   found at http://pip.readthedocs.org/en/user_builds/pip/rtd-builds/latest/installing/
#
$the_cow = <<EOC;
    $thoughts
     $thoughts
      $thoughts
       \\\\
        \\\\
         \\\\
    \\\\     \\\\                     /
     \\\\     \\\\                   /
      \\\\     \\\\                 /
       ]     \\\\               [    ,'|
       ]      \\\\              [   /  |
       ]___               ___[ ,'   |
       ]  ]\\\\             /[  [ |:   |
       ]  ] \\\\           / [  [ |:   |
       ]  ]  ]         [  [  [ |:   |
       ]  ]  ]__     __[  [  [ |:   |
       ]  ]  ] ]\\\\ _ /[ [  [  [ |:   |
       ]  ]  ] ] (#) [ [  [  [ :===='
       ]  ]  ]_].nHn.[_[  [  [
       ]  ]  ]  HHHHH. [  [  [
       ]  ] /   \`HH("N  \\\\ [  [
       ]__]/     HHH  "  \\\\[__[
       ]         NNN         [
       ]         N/"         [
       ]         N H         [
      /          N            \\\\
     /           q,            \\\\
    /                           \\\\
EOC

`,KM=`$the_cow = <<EOC;
      $thoughts                            |     |
       $thoughts                        ,--|     |-.
                         __,----|  |     | |
                       ,;::     |  \`_____' |
                       \`._______|    i^i   |
                                \`----| |---'| .
                           ,-------._| |== ||//
                           |       |_|P\`.  /'/
                           \`-------' 'Y Y/'/'
                                     .==\\ /_\\
   ^__^                             /   /'|  \`i
   ($eyes)\\_______                   /'   /  |   |
   (__)\\       )\\/\\             /'    /   |   \`i
    $tongue ||----w |           ___,;\`----'.___L_,-'\`\\__
       ||     ||          i_____;----\\.____i""\\____\\
EOC
`,QM=`##
## A meowing tiger?
##
$the_cow = <<EOC;
  $thoughts
   $thoughts ,   _ ___.--'''\`--''//-,-_--_.
      \\\\\`"' \` || \\\\\\\\ \\\\ \\\\\\\\/ / // / ,-\\\\\\\\\`,_
     /'\`  \\\\ \\\\ || Y  | \\\\|/ / // / - |__ \`-,
    /\\$eye"\\\\  \` \\\\ \`\\\\ |  | ||/ // | \\\\/  \\\\  \`-._\`-,_.,
   /  _.-. \`.-\\\\,___/\\\\ _/|_/_\\\\_\\\\/|_/ |     \`-._._)
   \`-'\`\`/  /  |  // \\\\__/\\\\__  /  \\\\__/ \\\\
    $tongue  \`-'  /-\\\\/  | -|   \\\\__ \\\\   |-' |
          __/\\\\ / _/ \\\\/ __,-'   ) ,' _|'
         (((__/(((_.' ((___..-'((__,'
EOC
`,JM=`##
## Milk from Milk and Cheese
##
$the_cow = <<EOC;
 $thoughts     ____________ 
  $thoughts    |__________|
      /           /\\\\
     /           /  \\\\
    /___________/___/|
    |          |     |
    |  ==\\\\ /== |     |
    |   $eye   $eye  | \\\\ \\\\ |
    |     <    |  \\\\ \\\\|
   /|          |   \\\\ \\\\
  / |  \\\\_____/ |   / /
 / /|    $tongue    |  / /|
/||\\\\|          | /||\\\\/
    -------------|   
        | |    | | 
       <__/    \\\\__>
EOC
`,IM=`$the_cow = <<"EOC";
        $thoughts   ^__^
         $thoughts  ($eyes)
            (__)
           /-||-\\\\
           \\\\|\\\\/|/
            o==o 
            ||||
            ()()
EOC
`,WM=`# Mona Lisa
#
# from http://www.heartnsoul.com/ascii_art/mona_lisa_ascii.htm
$the_cow = <<EOC;
          $thoughts
           $thoughts

!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!>''''''<!!!!!!!!!!!!!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!!!!!!!!!!!!'''''\`             \`\`'!!!!!!!!!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!!!!!!!!''\`          .....         \`'!!!!!!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!!!!!'\`      .      :::::'            \`'!!!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!!!'     .   '     .::::'                \`!!!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!!'      :          \`\`\`\`\`                   \`!!!!!!!!!!!!!!
!!!!!!!!!!!!!!!!        .,cchcccccc,,.                       \`!!!!!!!!!!!!
!!!!!!!!!!!!!!!     .-"?\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$c,                      \`!!!!!!!!!!!
!!!!!!!!!!!!!!    ,ccc\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$,                     \`!!!!!!!!!!
!!!!!!!!!!!!!    z\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$;.                    \`!!!!!!!!!
!!!!!!!!!!!!    <\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$:.                    \`!!!!!!!!
!!!!!!!!!!!     \\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$h;:.                   !!!!!!!!
!!!!!!!!!!'     \\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$h;.                   !!!!!!!
!!!!!!!!!'     <\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$                   !!!!!!!
!!!!!!!!'      \`\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$F                   \`!!!!!!
!!!!!!!!        c\\$\\$\\$\\$???\\$\\$\\$\\$\\$\\$\\$P""  """??????"                      !!!!!!
!!!!!!!         \`"" .,.. "\\$\\$\\$\\$F    .,zcr                            !!!!!!
!!!!!!!         .  dL    .?\\$\\$\\$   .,cc,      .,z\\$h.                  !!!!!!
!!!!!!!!        <. \\$\\$c= <\\$d\\$\\$\\$   <\\$\\$\\$\\$=-=+"\\$\\$\\$\\$\\$\\$\\$                  !!!!!!
!!!!!!!         d\\$\\$\\$hcccd\\$\\$\\$\\$\\$   d\\$\\$\\$hcccd\\$\\$\\$\\$\\$\\$\\$F                  \`!!!!!
!!!!!!         ,\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$h d\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$                   \`!!!!!
!!!!!          \`\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$<\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$'                    !!!!!
!!!!!          \`\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$"\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$P>                     !!!!!
!!!!!           ?\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$??\\$c\`\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$?>'                     \`!!!!
!!!!!           \`?\\$\\$\\$\\$\\$\\$I7?""    ,\\$\\$\\$\\$\\$\\$\\$\\$\\$?>>'                       !!!!
!!!!!.           <<?\\$\\$\\$\\$\\$\\$c.    ,d\\$\\$?\\$\\$\\$\\$\\$F>>''                       \`!!!
!!!!!!            <i?\\$P"??\\$\\$r--"?""  ,\\$\\$\\$\\$h;>''                       \`!!!
!!!!!!             \\$\\$\\$hccccccccc= cc\\$\\$\\$\\$\\$\\$\\$>>'                         !!!
!!!!!              \`?\\$\\$\\$\\$\\$\\$F""""  \`"\\$\\$\\$\\$\\$>>>''                         \`!!
!!!!!                "?\\$\\$\\$\\$\\$cccccc\\$\\$\\$\\$??>>>>'                           !!
!!!!>                  "\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$F>>>>''                            \`!
!!!!!                    "\\$\\$\\$\\$\\$\\$\\$\\$???>'''                                !
!!!!!>                     \`"""""                                        \`
!!!!!!;                       .                                          \`
!!!!!!!                       ?h.
!!!!!!!!                       \\$\\$c,
!!!!!!!!>                      ?\\$\\$\\$h.              .,c
!!!!!!!!!                       \\$\\$\\$\\$\\$\\$\\$\\$\\$hc,.,,cc\\$\\$\\$\\$\\$
!!!!!!!!!                  .,zcc\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$
!!!!!!!!!               .z\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$
!!!!!!!!!             ,d\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$          .
!!!!!!!!!           ,d\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$         !!
!!!!!!!!!         ,d\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$        ,!'
!!!!!!!!>        c\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$.       !'
!!!!!!''       ,d\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$>       '
!!!''         z\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$>
!'           ,\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$>             ..
            z\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$'           ;!!!!''\`
            \\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$F       ,;;!'\`'  .''
           <\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$>    ,;'\`'  ,;
           \`\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$F   -'   ,;!!'
            "?\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$?\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$F     .<!!!'''       <!
         !>    ""??\\$\\$\\$?C3\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$""     ;!'''          !!!
       ;!!!!;,      \`"''""????\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$\\$""   ,;-''               ',!
      ;!!!!<!!!; .                \`"""""""""""    \`'                  ' '
      !!!! ;!!! ;!!!!>;,;, ..                  ' .                   '  '
     !!' ,;!!! ;'\`!!!!!!!!;!!!!!;  .        >' .''                 ;
    !!' ;!!'!';! !! !!!!!!!!!!!!!  '         -'
   <!!  !! \`!;! \`!' !!!!!!!!!!<!       .
   \`!  ;!  ;!!! <' <!!!! \`!!! <       /
  \`;   !>  <!! ;'  !!!!'  !!';!     ;'
   !   !   !!! !   \`!!!  ;!! !      '  '
  ;   \`!  \`!! ,'    !'   ;!'
      '   /\`! !    <     !! <      '
           / ;!        >;! ;>
             !'       ; !! '
          ' ;!        > ! '

EOC
`,kM=`##
## MOOfasa.
##
$the_cow = <<EOC;
       $thoughts    ____
        $thoughts  /    \\\\
          | ^__^ |
          | ($eyes) |______
          | (__) |      )\\\\/\\\\
           \\\\____/|----w |
                ||     ||

	         Moofasa
EOC
`,FM="$the_cow = <<EOC;\n $thoughts       $thoughts      $thoughts      \n  $thoughts        ^__^  $thoughts        \n    ^__^   ($eyes)   ^__^  \n    ($eyes)   (__)   ($eyes)   \n    (__)    $tongue    (__)   \noyo/:$tongue            $tongue:/oy+\n/mmmmm+   syyyyo  `ommmmm/\n smmmmms. -ymmy. .smmmmmo \n `+dmmmmd+``::``+dmmmmd+  \n   -ymmmmmh/``+hmmmmmy-   \n    `/hmmmmmhhmmmmmh/`    \n      `/hmmmmmmmmh/`      \n        `/hmmmmmd/        \n      `oo.`/dmmmmdo`      \n     `ymmd+``ommmmmy`     \n     smmmmd-  /mmmmms     \n    -mmmmm+    ommmmm-    \n    -ooooo`    .ooooo.     \nEOC\n",PM="$the_cow = <<EOC;\n     $thoughts              \n      $thoughts    /ss/           \n   `oys:  .dmmd`  :syo`   \n   /dmmy   .//.   hmmd:   \n    -/:`          `:/-    \noyo/:.     ^__^     .:/oy+\n/mmmmm+   <($eyes\\)>  `ommmmm/\n smmmmms. -(__). .smmmmmo \n `+dmmmmd+``$tongue``+dmmmmd+  \n   -ymmmmmh/``+hmmmmmy-   \n    `/hmmmmmhhmmmmmh/`    \n      `/hmmmmmmmmh/`      \n        `/hmmmmmd/        \n      `oo.`/dmmmmdo`      \n     `ymmd+`VVmmmmmy`     \n     smmmmd-  /mmmmms     \n    -mmmmm+    ommmmm-    \n    -ooooo`    .ooooo.    \nEOC\n",nO=`$the_cow = <<EOC;
  $thoughts
   $thoughts   \\\\_\\\\_    _/_/
    $thoughts      \\\\__/
           ($eyes)\\\\_______
           (__)\\\\       )\\\\/\\\\
            $tongue ||----- |
               ||     ||
EOC
`,tO=`# Mule
#
# based on mule from http://rossmason.blogspot.com/2008/10/friday-ascii-art.html 
#
$the_cow = <<EOC;
     $thoughts
      $thoughts 
  /\\\\          /\\\\                               
 ( \\\\\\\\        // )                              
  \\\\ \\\\\\\\      // /                               
   \\\\_\\\\\\\\||||//_/                                
     / _  _ \\\\/                                 
                                               
     |(o)(o)|\\\\/                                
     |      | \\\\/                               
     \\\\      /  \\\\/_____________________         
      |____|     \\\\\\\\                  \\\\\\\\        
     /      \\\\     ||                  \\\\\\\\       
     \\\\ 0  0 /     |/                  |\\\\\\\\      
      \\\\____/ \\\\    V           (       / \\\\\\\\     
       / \\\\    \\\\     )          \\\\     /   \\\\\\\\    
      / | \\\\    \\\\_|  |___________\\\\   /     "" 
                  ||  |     \\\\   /\\\\  \\\\          
                  ||  /      \\\\  \\\\ \\\\  \\\\         
                  || |        | |  | |         
                  || |        | |  | |         
                  ||_|        |_|  |_|         
                 //_/        /_/  /_/          
EOC
`,lO=`##
## A mutilated cow, from aspolito@csua.berkeley.edu
##
$the_cow = <<EOC;
       $thoughts   \\\\_______
 v__v   $thoughts  \\\\   O   )
 ($eyes)      ||----w |
 (__)      ||     ||  \\\\/\\\\
  $tongue
EOC
`,uO=`# Nyan Cat
#
# from http://www.reddit.com/r/commandline/comments/2lb5ij/what_is_your_favorite_ascii_art/clt4ybl
#
$the_cow = <<EOC;
       $thoughts
        $thoughts

+      o     +              o   
    +             o     +       +
o          +
    o  +           +        +
+        o     o       +        o
-_-_-_-_-_-_-_,------,      o 
_-_-_-_-_-_-_-|   /\\\\_/\\\\  
-_-_-_-_-_-_-~|__( ^ .^)  +     +  
_-_-_-_-_-_-_-''  ''      
+      o         o   +       o
    +         +
o        o         o      o     +
    o           +
+      +     o        o      +    
EOC

`,aO=`# octopus
#   http://www.ascii-art.de/ascii/mno/octopus.txt
$the_cow = <<EOC;
        $thoughts               ___
         $thoughts           .-'   \`'.
                    /         \\\\
                    |         ;
                    |         |           ___.--,
           _.._     |0) ~ (0) |    _.---'\`__.-( (_.
    __.--'\`_.. '.__.\\\\    '--. \\\\_.-' ,.--'\`     \`""\`
   ( ,.--'\`   ',__ /./;   ;, '.__.'\`    __
   _\`) )  .---.__.' / |   |\\\\   \\\\__..--""  """--.,_
  \`---' .'.''-._.-'\`_./  /\\\\ '.  \\\\ _.-~~~\`\`\`\`~~~-._\`-.__.'
        | |  .' _.-' |  |  \\\\  \\\\  '.               \`~---\`
         \\\\ \\\\/ .'     \\\\  \\\\   '. '-._)
          \\\\/ /        \\\\  \\\\    \`=.__\`~-.
     jgs  / /\\\\         \`) )    / / \`"".\`\\\\
    , _.-'.'\\\\ \\\\        / /    ( (     / /
     \`--~\`   ) )    .-'.'      '.'.  | (
            (/\`    ( (\`          ) )  '-;
             \`      '-;         (-'
EOC
`,_O=`#
# おかず
#

$the_cow = <<EOC;
  $thoughts
   $thoughts                _, _ ,､
    $thoughts          , - ´      \`--、
             ノ               丶
           ／                  \`､_
         ,´                        、
        ,'                          丶
       ﾉ                             ヽ
    ＿;＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿',＿
    ヽ三三三三三三三三三三三三三三三三三ﾉ
      ヽ                              /
       ヽ三三三三三三三三三三三三三三/
         ＼                        ／
           ＼三三三三三三三三三三／
             \`＜              ＞´
               ｀丁三三三三丁´
     ＿          ｀ ｰ----‐ ´
  ／::/＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿_
（;;;ﾌ ｰ─----＝＝ === ニニニ 二二二三三三｣

         ＿|＿ ＼  ＿ｌ＿＼  _＿|＿_ヽヽ
          _|＿       ｜ヽ     __|
        ／ |  ヽ     ﾉ  │   (__|
        ＼ノ  ノ    ﾉ ヽﾉ     _ノ 
EOC
`,eO=`##
## An owl
##
$the_cow = <<EOC;
         $thoughts
          $thoughts
           ___
          (o o)
         (  V  )
        /--m-m-
EOC
`,cO=`# Pawn (Chess piece)
#
# from http://www.chessvariants.org/d.pieces/ascii.html
#   by David Moeser
#
$the_cow = <<EOC;
 $thoughts
  $thoughts
     __
    (  )
     ||
    /__\\\\
   (____)
EOC
`,iO=`$the_cow = <<EOC;
$thoughts
 $thoughts
   1A   2A                                         3A  4A  5A  6A  7A  8A
  -----                                                               -----
1 | H |                                                               |He |
  |---+----                                       --------------------+---|
2 |Li |Be |                                       | B | C | N | O | F |Ne |
  |---+---|                                       |---+---+---+---+---+---|
3 |Na |Mg |3B  4B  5B  6B  7B |    8B     |1B  2B |Al |Si | P | S |Cl |Ar |
  |---+---+---------------------------------------+---+---+---+---+---+---|
4 | K |Ca |Sc |Ti | V |Cr |Mn |Fe |Co |Ni |Cu |Zn |Ga |Ge |As |Se |Br |Kr |
  |---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---|
5 |Rb |Sr | Y |Zr |Nb |Mo |Tc |Ru |Rh |Pd |Ag |Cd |In |Sn |Sb |Te | I |Xe |
  |---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---|
6 |Cs |Ba |Lu |Hf |Ta | W |Re |Os |Ir |Pt |Au |Hg |Tl |Pb |Bi |Po |At |Rn |
  |---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---+---|
7 |Fr |Ra |Lr |Rf |Db |Sg |Bh |Hs |Mt |Ds |Rg |Cn |Nh |Fl |Mc |Lv |Ts |Og |
  -------------------------------------------------------------------------
              -------------------------------------------------------------
   Lanthanide |La |Ce |Pr |Nd |Pm |Sm |Eu |Gd |Tb |Dy |Ho |Er |Tm |Yb |Lu |
              |---+---+---+---+---+---+---+---+---+---+---+---+---+---+---|
   Actinide   |Ac |Th |Pa | U |Np |Pu |Am |Cm |Bk |Cf |Es |Fm |Md |No |Lr |
              -------------------------------------------------------------
EOC
`,fO=`# Personality Sphere from Portal/Portal 2
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
   $thoughts
    $thoughts
      .-+\\$H###MM\\@MMMMM##\\@\\$+-,. ....
-\\@\\$+%\\$+%HX+--..  .  . .,:X\\$/+/++\\$#:
-#MXH\\$=                      \\$HXH#:
 .--,:#+   ,+\\$HMX =\\@\\@X%, . .X#:,,,
     =#\\@\\$H :####H =####;,M%\\$#X
     X###\\$ \\$####X =####H %###X
    ;###X /###\\@\\$: ,+HM##H.+###;
   :###;,X##%=;%H\\@H\\$;-;M#\\@-;###/
  ,M##;.\\@##;-H#######M=.M##-:###-
  ;##M ;##X \\@###H-=\\@###.;##X H##;
  ;##M./##X.\\@###H:/M###-=##X X##;
  -###;,M##:,\\@########+-H##; \\@##-
   %##M==\\@##%==%HMH%::/M##+.X##+
    %###/./###X+: -+\\$M##M=,X##+
     X###X X####H +#####% \\@##H
     :###H %####H +#####; X##;
     /#\\$.  -HM##H /###\\@+.  +#\\$. .
/HX%\\$X:      .,-, .-,.      =XX\\$H\\@-
/#H+/+%+/+;=.          .=/%;;/;;+#+
 ..  .,-:XM#MM\\@\\@\\@\\@\\@\\@H\\@\\@M#\\@+=,.   ,,
EOC
`,oO=`# Pinball machine
#
# from http://ascii.co.uk/art/pinball
$the_cow = <<EOC;
    $thoughts
     $thoughts
              /\\\\
             <  \\\\
             |\\\\  \\\\
             | \\\\  \\\\
             | .\\\\  >
             |  .\\\\/|
             |   .||
             |    ||
            / \\\\   ||
           /,-.\\\\: ||
          /,,  \`\\\\ ||
         /,  ', \`\\\\||
        /, *   ''/ |
       /,    *,'/  |
      /,     , /   |
     / :    , /   .|
    /\\\\ :   , /   /||
   |\\\\ \\\\ .., /   / ||
   |.\\\\ \\\\ . /   /  ||
   |  \\\\ \\\\ /   /   ||
   |   \\\\ /   /    |'
   |\\\\o '|o  /
   ||\\\\o |  /
   || \\\\ | /
   ||  \\\\|/
   |'   ||
        ||
        ||
        |'
EOC
`,hO=`use utf8;
$the_cow = <<EOC;
 $thoughts      .------------------------.
  $thoughts     |       PSYCHIATRIC      |
   $thoughts    |         HELP  5¢       |
    $thoughts   |________________________|
     $thoughts  ||     .-"""--.         ||
      $thoughts ||    /        \\\\.-.     ||
        ||   |     ._,     \\\\    ||
        ||   \\\\_/\`-'   '-.,_/    ||
        ||   (_   (' _)') \\\\     ||
        ||   /|           |\\\\    ||
        ||  | \\\\     __   / |    ||
        ||   \\\\_).,_____,/}/     ||
      __||____;_--'___'/ (      ||
     |\\\\ ||   (__,\\\\\\\\    \\\\_/------||
     ||\\\\||______________________||
     ||||                        |
     ||||       THE DOCTOR       |
     \\\\|||         IS [IN]   _____|
      \\\\||                  (______)
 jgs   \`|___________________//||\\\\\\\\
                           //=||=\\\\\\\\
                           \`  \`\`  \`
EOC
`,$O=`$the_cow = <<EOC;
        $thoughts         ____________________
         $thoughts       |                    |
          $thoughts      |     PSYCHIATRIC    |
           $thoughts     |        HELP        |
            $thoughts    |____________________|
             $thoughts   ||  ,-..'\`\`.        ||
              $thoughts  || (,-..'\`. )       ||
                 ||   )-c - \`)\\\\      ||
   ,.,._.-.,_,.,-||,.(\`.--  ,\`',.-,_,||.-.,.,-,._.
              ___||____,\`,'--._______||
             |\`._||______\`'__________||
             |   ||     __           ||
             |   ||    |.-' ,|-      ||
   _,_,,..-,_|   ||    ._)) \`|-      ||,.,_,_.-.,_
            . \`._||__________________||   ____    .
     .              .           .     . <.____\`>
   .SSt  .      .     .      .    .   _.()\`'()\`'  .
EOC
   `,sO=`# pterodactyl.cow
#
#   a pterodactyl with its mouth open
#
$the_cow = <<EOC;
    $thoughts
     $thoughts
      $thoughts
                                                                                 -/- 
                                                                              -/ --/    
                                                                            /- -  /     
                                                                         //      /      
                                                                        /       /       
                                                                      //       /        
                                                                    //        /         
                                                                  //          /         
                                                                ///           /         
                                                               //            /          
                                                              //            /           
                                                             //          . ./           
                                                             //       .    /            
                                                             //    .      /             
                                                             //  .       /              
                                                            // .         /              
                                                          (=>            /              
                                                         (==>            /              
                                                          (=>            /              
             -_                                           //.           /               
             \\\\\\\\-_                                        //   .         /               
              \\\\ \\\\_-_                                     //     .       /               
               \\\\_ \\\\_--_                                 //        . . . /               
                 \\\\_ \\\\_ -_                              //              /                
                   \\\\_ \\\\_ (O)-___                      //               /                
                     \\\\ _\\\\   __  --__                  /                /                
                     _/    \\\\  ----__--____          //                 /                
                   _/  _/   \\\\       -------       //                  /                 
                 _/ __/ \\\\\\\\   \\\\\\\\                  /                   /                  
               _/ _/      \\\\\\\\   \\\\\\\\              //                   /                   
              -__/          \\\\\\\\   \\\\\\\\\\\\          //                   /                    
                              \\\\\\\\    \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\//   -                /                    
                                \\\\\\\\         _/         -            /                    
                                  \\\\\\\\                      -        \\\\                    
                                    \\\\\\\\\\\\                       -     \\\\                   
                                        \\\\\\\\                       -   \\\\                  
                                          \\\\\\\\\\\\                         \\\\--__             
                                           | \\\\\\\\                            \\\\__________  
                                            |  \\\\\\\\\\\\\\\\                ___      _________-\\\\\\\\
                                            |    \\\\\\\\\\\\\\\\\\\\                \\\\--__/____        
                                            |        \\\\\\\\\\\\\\\\________---\\\\-    ______-----   
                                             |                   /    \\\\--  \\\\_______     
                                             |                   /       \\\\-_________\\\\   
                                             \\\\                   /                  \\\\\\\\  
                                             \\\\                 ./                       
                                             \\\\            .     /                       
                                              \\\\        .       /                        
                                              \\\\    .           //                       
                                              \\\\                /                        
                                              |__              /                        
                                              \\\\==              /                        
                                               \\\\\\\\              \\\\                        
                                                \\\\\\\\  .          \\\\                        
                                                  \\\\\\\\    .  .   \\\\                        
                                                   \\\\           .\\\\                       
                                                   \\\\\\\\            \\\\                      
                                                     \\\\           \\\\                      
                                                      \\\\\\\\          \\\\                     
                                                        \\\\\\\\         \\\\                    
                                                          \\\\         \\\\--                 
                                                           \\\\\\\\          \\\\                
                                                             \\\\\\\\         \\\\\\\\\\\\\\\\            
                                                               \\\\\\\\\\\\\\\\_________\\\\\\\\\\\\         
EOC

`,XO=`# Queen (Chess piece)
#
# from http://www.chessvariants.org/d.pieces/ascii.html
#   by David Moeser
#
$the_cow = <<EOC;
 $thoughts
  $thoughts
     ()
   <~~~~>
    \\\\__/
   (____)
    |  |
    |  |
    |__|
   /____\\\\
  (______)
 (________)
EOC
`,rO=`# R2-D2
#
# from http://www.ascii-art.de/ascii/s/starwars.txt
$the_cow = <<EOC;
   $thoughts
    $thoughts
         _____
       .\\'/L|__\`.
      / =[_]O|\` \\\\
      |\\"+_____\\":|
    __:='|____\`-:__
   ||[] ||====| []||
   ||[] | |=| | []||
   |:||_|=|U| |_||:|
   |:|||]_=_ =[_||:| LS
   | |||] [_][]C|| |
   | ||-\\'\\"\\"\\"\\"\\"\`-|| |
   /|\\\\\\\\_\\\\_|_|_/_//|\\\\
  |___|   /|\\\\   |___|
  \`---\\'  |___|  \`---\\'
         \`---'
EOC
`,MO=`# radio from Portal
# via http://pastebin.com/1AZwKrKp
$the_cow = <<EOC;
     $thoughts
      $thoughts
                    ;=
                    /=
                    ;=
                    /=
                    ;=
                    /=
                    ;=
                    /=
             ,--==-:\\$;
         ,/\\$@#######\\@X+-
      ./@###############X=
     /M#####X+/;;;;+H#####\\$.
    %####M/;+H\\@XX@@%;;\\@####\\@,
   +####H=+##\\$,--,=M#X-%####\\@.
  -####X,X\\@HHXH##MXHXXH-+####\\$
  X###\\@.X/\\$M\\$:####\\$=\\@X/X,X####-
 .####:+\\$:##\\@:####\\$:##H/X=####%
 -%%\\$%,+==%\\$+-\\$+:\\$;-\\$\\$%-+,/\\$%%+
 -/+%%X\\$XX\\$\\$\\$\\$\\$\\$\\$%\\$\\$\\$%\\$X\\$X\\$%+/-
EOC
`,OO=`##
## Ren 
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
    ____  
   /# /_\\\\_
  |  |/$eye\\\\$eye\\\\
  |  \\\\\\\\_/_/
 / |_   |  
|  ||\\\\_ ~| 
|  ||| \\\\/  
|  |||_    
 \\\\//  |    
  ||  |    
  ||_  \\\\   
  \\\\_|  o|  
  /\\\\___/   
 /  ||||__ 
    (___)_)
EOC
`,gO=`##
## Nyanpasu~
##
$the_cow = <<EOC;
     $thoughts               _
      $thoughts            ´   ＼   __
       $thoughts        ／ ／⌒\\\\ | ／   ＼
   f|{r、       | /     '|/ ／⌒＼＼
   ||J |        \\\\/＞--＜\\\\/ /--    |
(＼|\`\` し]ﾄ----／          ⌒\` ＼| /
 ＼      ﾉ\\\\   /                ＼|/\\\\   --、___
  ゛    /  ＼/      /     |         \\\\/_       ﾉ
   \\\\、/\\\\_／/ｲ    ,/'|    /\\\\ 、        Ⅵ   __／
    [\\\\/   \\\\/_|   /\\\\|/|   |-]  、     く-く
    |      \\\\/|  |/___ﾉ\\\\  /\\\\___ \\\\     /   ＼
    {/      <|小| _ﾒﾘ  \\\\/  _ﾒﾘ\` \\\\   ｜|   |
     \\\\        ｜| \\\\/ｿ      \\\\/ｿ  ﾉ / /\\\\|＼_/
      \\\\       ｜|              /_ｲ\\\\/
       \\\\      ｜|     /ヽ      / /ﾉ
        \\\\     ｜/\\\\   └-     ,/ /'
         \\\\    ｜ |／>> r -=≦{{/ /ﾆ=_
          \\\\   人 | ／ｨ|     /ﾚ/__   ﾉﾆ-、
           ＼   \\\\|/  Xﾉ    / /   入//⌒Yﾊ
             \\\\  /し ｜\`---' //  /  \\\\ﾆﾆﾆﾉ|
              ＼/  / \\\\  --ｱ ｜  |   | _]|
               ｜ /   \\\\/\\\\/  ｜  |   |___|
               r勺    ｜_｜ ｜  |   |  ||
               |\`7    ｜ ｜ ｜  |   |   |
EOC
`,vO=`# Robot
#
# based on rfksay by Andrew Northern
# http://robotfindskitten.org/aw.cgi?main=software.rfk#rfksay
#
$the_cow = <<EOC;
  $thoughts
   $thoughts

     [-]
     (+)=C
     | |
     OOO
EOC
`,yO=`# Robot finds kitten <3
#
# based on rfksay by Andrew Northern
# http://robotfindskitten.org/aw.cgi?main=software.rfk#rfksay
#
$the_cow = <<EOC;
  $thoughts
   $thoughts

    [-]   |\\\\_/|
    (+)=C |o o|__
    | |   --*--__\\\\
    OOO   C_C_(___)
EOC
`,dO=`$the_cow = <<EOC;
   $thoughts
    $thoughts
 ROFL:ROFL:ROFL:ROFL
         _^___
 L    __/   $eyes \\\\    
LOL===__        \\\\ 
 L      \\\\________]
         I   I  $tongue
        --------/
EOC
`,mO=`# Rook (Chess piece)
#
# from http://www.chessvariants.org/d.pieces/ascii.html
#   by David Moeser
#
$the_cow = <<EOC;
 $thoughts
  $thoughts

   WWWWWW
    |  |
    |  |
    |__|
   /____\\\\
  (______)
EOC
`,EO=`#
# プロデューサーさんは独特の変わったセンスをしてますね！
#
$the_cow = <<EOC;
     $thoughts
      $thoughts
       $thoughts
             , -――- 、
          ／          ヽ、
        /爻ﾉﾘﾉﾊﾉﾘlﾉ ゝ  l
     ＜ﾉﾘﾉ‐'    ｰ  ﾘ ＞ }
        l ﾉ ┃    ┃ l ﾉ  ﾉ
        l人   r‐┐   !ﾉ＾)
           ゝ \` ´ ‐＜´
EOC
`,UO=`##
## Satanic cow, source unknown.
##
$the_cow = <<EOC;
     $thoughts
      $thoughts  (__)  
         (\\\\/)  
  /-------\\\\/    
 / | 666 ||$tongue  
*  ||----||      
   ~~    ~~      
EOC
`,SO=`# large seahorse
#
# adapted from http://www.chris.com/ascii/index.php?art=animals/other%20(water)
$the_cow = <<EOC;
     $thoughts
      $thoughts
                  ,
         ___     /^\\\\   ,
        \`\\  \\'...\`   \\\\_/^\\\\
          ) ~     ',    /__,
         /       ,.    ,, /___,
        (  .-.   \\'.\\'. /// ___/
         ) .-.\\'  .\`.\`///-.\\'.
        / ( o )  .\\"\\". ====) \\\\
       (   \\'-\`   \\\\  |\\'~~~\`  u\\\\,
        \\\\ _~  .\\"\\"\\"\` |~|^u^ u^(\\"\\"
        //  ."     /~/^ u^ u^\\
       // ."      /~  u^ u  ^u\\      _
      // ."      /~/U^ U^ U^ ^(     / )
     /\` ."       |~  U^ U^ ^ U^\\   /) _)
   ./\` ."        |~|^ U^ ^U ^ U(  / _  _)
  ;.\`."          |~ ^U ^ U^ U ^/ /)_ =  _)
   \\"\\"            |~|^ ^U ^ ^ U(_/_    )- _)
                 |~ U ^ ^U ^U ^ )   =    _)
                 \\\\~|^ U U^ U ^ =  ~ )  - _)
                  \\\\ U ^U ^ ^U^_)     =  _)
                   \\",^U^ ^U ^/ \\\\)_~   -_)
                     \\".u^u ^|   \\\\_  = _)
                      ).u ^u|    \\\\)  _)
                      \\\\u ^u^(     \\\\__)
                       )^u ^u\\\\
                       \\\\u ^u ^|
             ____       )^u ^u|
          ,-\`    '-.    )u ^u^|
         /  .---. ' \\\\  / ^ u^/
        |  ;  \`  '  | /u^u ^/
        |  ;  '-\` . \`:u^u^u/
        \\\\.\\'^\\'._   _.\`u ^.-\`
         \\\\_.~=_\`\`\`-.^.-\\"
           \\'\\"------\\"\`

EOC
`,bO=`# seahorse
#
# adapted from http://www.chris.com/ascii/index.php?art=animals/other%20(water)
$the_cow = <<EOC;
   $thoughts
    $thoughts

      (\\\\(\\\\/
  .-._)oo  '_
  \\'---.     .\\'\\\\
       )    \\\\.-\\'\\\\
      /__ ;     (
      |__ : /'._/
       \\\\_  (
       .,)  )
       \\'-.-\\'

EOC
`,CO=`##
## The non-flaming sheep.
##
$the_cow = <<EOC
  $thoughts
   $thoughts
       __     
      U\${eyes}U\\\\.'\\@\\@\\@\\@\\@\\@\`.
      \\\\__/(\\@\\@\\@\\@\\@\\@\\@\\@\\@\\@)
        $tongue (\\@\\@\\@\\@\\@\\@\\@\\@)
           \`YY~~~~YY'
            ||    ||
EOC
`,AO=`$the_cow = <<EOC;
  $thoughts
   $thoughts

     Lｰ'{r ｧjｰノ
      _\`)-ﾑ{
    /´::( ･)ヽ-- ､
   {::::::::::::::}
   ゝ:::::.ノー-
     しｿ¨UU
EOC
`,HO=`$the_cow = <<EOC;
  $thoughts
¯\\\\_(ツ)_/¯
EOC
`,DO=`##
## This 'Scowleton' brought to you by one of 
## {appel,kube,rowe}@csua.berkeley.edu
##
$the_cow = <<EOC;
          $thoughts      (__)      
           $thoughts     /$eyes|  
            $thoughts   (_"_)*+++++++++*
                   //I#\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\I\\\\
                   I[I|I|||||I I \`
                   I\`I'///'' I I
                   I I       I I
                   ~ ~       ~ ~
                     Scowleton
EOC
`,TO=`##
## A small cow, artist unknown
##
$eyes = ".." unless ($eyes);
$the_cow = <<EOC;
       $thoughts   ,__,
        $thoughts  ($eyes)____
           (__)    )\\\\
            $tongue||--|| *
EOC
`,pO=`# 
$the_cow = <<EOC;
      $thoughts
       $thoughts
        $thoughts                                     ,
                                            ,o
                                            :o
                   _....._                  \`:o
                 .\\'       \`\`-.                \\\\o
                /  _      _   \\\\                \\\\o
               :  /*\\\\    /*\\\\   )                ;o
               |  \\\\_/    \\\\_/   /                ;o
               (       U      /                 ;o
                \\\\  (\\\\_____/) /                  /o
                 \\\\   \\\\_m_/  (                  /o
                  \\\\         (                ,o:
                  )          \\\\,           .o;o\\'           ,o\\'o\\'o.
                ./          /\\\\o;o,,,,,;o;o;\\'\\'         _,-o,-\\'\\'\\'-o:o.
 .             ./o./)        \\\\    \\'o\\'o\\'o\\'\\'         _,-\\'o,o\\'         o
 o           ./o./ /       .o \\\\.              __,-o o,o\\'
 \\\\o.       ,/o /  /o/)     | o o\\'-..____,,-o\\'o o_o-\\'
 \`o:o...-o,o-\\' ,o,/ |     \\\\   \\'o.o_o_o_o,o--\\'\\'
 .,  \`\`o-o\\'  ,.oo/   \\'o /\\\\.o\`.
 \`o\`o-....o\\'o,-\\'   /o /   \\\\o \\\\.                       ,o..         o
   \`\`o-o.o--      /o /      \\\\o.o--..          ,,,o-o\\'o.--o:o:o,,..:o
                 (oo(          \`--o.o\`o---o\\'o\\'o,o,-\\'\\'\\'        o\\'o\\'o
                  \\\\ o\\\\              \`\`-o-o\\'\\'\\'\\'
   ,-o;o           \\\\o \\\\
  /o/               )o )  Carl Pilcher
 (o(               /o /                |
  \\\\o\\.       ...-o\\'o /              \\\\   |
    \\\\o\`o\`-o\\'o o,o,--\\'       ~~~~~~~~\\\\~~|~~~~~~~~~~~~~~~~~~~~~~~~~~~~
      \`\`\`o--\\'\\'\\'                       \\\\| /
                                       |/
 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|~~~~~~~~~~~~~~~~~~~~~~~~~~~~
                                       |
 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

EOC
`,zO=`##
## acsii picture From: kwok@menpachi.nmfs.hawaii.edu (William Kwok)
## from http://www.ascii-art.de/ascii/s/snoopy.txt
$the_cow = <<EOC;
 $thoughts
  $thoughts          , ----.
   $thoughts        -  -     \`
      ,__.,'           \\\\
    .'                 *\`
   /       $eye   $eye     / **\\\\
  .                 / ****.
  |    mm           | ****|
   \\\\                | ****|
    \` ._______      \\\\ ****/
              \\\\      /\`---'
               \\\\___(
               /~~~~\\\\
              /      \\\\
             /      | \\\\
            |       |  \\\\
  , ~~ .    |, ~~ . |  |\\\\
 ( |||| )   ( |||| )(,,,)\`
( |||||| )-( |||||| )    | ^
( |||||| ) ( |||||| )    |'/
( |||||| )-( |||||| )___,'-
 ( |||| )   ( |||| )
  \` ~~ '     \` ~~ '
EOC
`,NO=`##
## acsii picture from http://www.ascii-art.de/ascii/s/snoopy.txt
##
$the_cow = <<EOC;
       $thoughts
        $thoughts       __---__                         ______
         $thoughts     /    ___\\\\_             o  O  O _(      )__
              /====(_____\\\\___---_  o        _(           )_
             |                    \\\\        (_  AI-YA!!!!   )
             |                     |@        (_  Shot      _)
              \\\\       ___         /           (__  Again!__)
 \\\\ __----____--_\\\\____(____\\\\_____/                (______)
==|__----____--______|
 /              /    \\\\____/)_
              /        ______)
             /           |  |
            |           _|  |
       ______\\\\______________|______
      /                    *   *   \\\\
     /_____________*____*___________\\\\
     /   *     *                    \\\\
    /________________________________\\\\
    / *                              \\\\
   /__________________________________\\\\
        |                        |
        |________________________|
        |                        |
        |________________________|
EOC
`,RO=`##
## picture from http://www.ascii-art.de/ascii/ab/beagle.txt
## 
$the_cow = <<EOC;
 $thoughts
  $thoughts
   $thoughts     O_      __)(
       ,'  \`.   (_".\`.
      :      :    /|\`
      |      |   ((|_  ,-.
      ; -   /:  ,'  \`:(( -\\\\
     /    -'  \`: ____ \\\\\\\\\\\\-:
    _\\\\__   ____|___  \\\\____|_
   ;    | |        '-\`      :
  :_____|:|__________________:
  ;     |:|                  :
 :      |:|                   :
 ;_______\`'___________________:
:                              :
|______________________________|
 \`---.--------------------.---'
     |____________________|
     |                    |
     |____________________|
     |                    |
   _\\\\|_\\\\|_\\\\/(__\\\\__)\\\\__\\\\//_|(_
EOC
`,wO=`$the_cow = <<EOC;
          $thoughts     (
           $thoughts     )
            $thoughts   (
         /\\\\  .-""""-.  /\\\\
        //\\\\\\\\/  ,,,,  \\\\//\\\\\\\\
        |/\\\\| ,;;;;;;, |/\\\\|
        //\\\\\\\\\\\\;-""""-;///\\\\\\\\
       //  \\\\/   ..   \\\\/  \\\\\\\\
      (| ,-_| \\\\ || / |_-, |)
        //\`__(\\\\(__)/)__\`\\\\\\\\
       // /.-\\\\\`($eyes)'/-.\\\\ \\\\\\\\
      (\\\\ |)   ')  ('   (| /)
       \` (|   (o  o)   |) \`
         \\\\)    \`--'    (/
                $tongue
EOC
`,ZO=`#
# これスプラトゥーン感あるね
#

$the_cow = <<EOC;
    $thoughts
     $thoughts                                                           ＿＿＿ノ^l
      $thoughts                                            ＿,,ノ\`\`ｰ-'￣￣        ｌ
                                                 く                       /
                                                  \`ヽ,   __､-'           /
                                                    __＞‐´               |
                                           ._,;‐''\`\`              ,     /
                                         _;"                     /     /
                                       ／                       /     く
                                     ／                        /       |
                                   ／                        ／       ｌ
                                 ノ                        ／￣ヽ     /
                                /                        ／     ） _ノ
                            ,r'″ヽ、                   ／        ￣
                           /      ヽ                 ／
                        ＿ﾉ        \`r            _､‐'
                      ／          _l,_       _､‐'
                 __,r'          ／r;;,ヽ   ／
               ,/              ｜.;●,;;|  ノ
              ノ ／  ／／       ヽ､!!!ﾞﾉ "
            ／ ／／／  ／／___,r''"￣
           / ／ / / /／ / /
      ___／／/／／／ ／／/
  ／￣＿_／／／/ / ／／／
 l ／´___／／／／／／ /
 しレ"／／/ /  ／／//／
      / ,/ / ／／／ /
      ﾚ'   ﾚ'／／ ／
           ／l｜l/
          ｜|ﾚ'lノ
           レ'
EOC
`,YO=`$the_cow = <<EOC;
  $thoughts
     $thoughts
                  _ _
       | \\__/|  .~    ~.
       /$eyes \`./      .'
      {o__,   \\    {
        / .  . )    \\
        \`-\` '-' \\    }
       .(   _(   )_.'
      '---.~_ _ _|
                                                     
EOC
`,xO=`##
## A stegosaur with a top hat?
##
$the_cow = <<EOC;
$thoughts                             .       .
 $thoughts                           / \`.   .' " 
  $thoughts                  .---.  <    > <    >  .---.
   $thoughts                 |    \\\\  \\\\ - ~ ~ - /  /    |
         _____          ..-~             ~-..-~
        |     |   \\\\~~~\\\\.'                    \`./~~~/
       ---------   \\\\__/                        \\\\__/
      .'  $eye    \\\\     /               /       \\\\  " 
     (_____,    \`._.'               |         }  \\\\/~~~/
      \`----.          /       }     |        /    \\\\__/
            \`-.      |       /      |       /      \`. ,~~|
                ~-.__|      /_ - ~ ^|      /- _      \`..-‘ / \\\\  /\\\\
                     |     /        |     /     ~-.     \`-/ _ \\\\/__\\\\
                     |_____|        |_____|         ~ - . _ _ _ _ _>
EOC
`,BO=`##
## Stimpy!
##
$the_cow = <<EOC;
  $thoughts     .    _  .    
   $thoughts    |\\\\_|/__/|    
       / / \\\\/ \\\\  \\\\  
      /__|$eye||$eye|__ \\\\ 
     |/_ \\\\_/\\\\_/ _\\\\ |  
     | | (____) | ||  
     \\\\/\\\\___/\\\\__/  // 
     (_/         ||
      |          ||
      |          ||\\\\   
       \\\\        //_/  
        \\\\______//
       __ || __||
      (____(____)
EOC
`,LO=`# Sudowoodo (Pokémon)
#
# https://gist.github.com/rzabcik/9233650/
#
$the_cow = <<EOC;
     $thoughts
      $thoughts
     _              __
    / \`\\\\  (~._    ./  )
    \\\\__/ __\`-_\\\\__/ ./
   _ \\\\ \\\\/  \\\\   \\\\ |_   __
 (   )  \\\\__/ -^    \\\\ /  \\\\
  \\\\_/ "  \\\\  | o  o  |.. /  __
       \\\\. --' ====  /  || /  \\\\
         \\\\   .  .  |---__.\\\\__/
         /  :     /   |   |
         /   :   /     \\\\_/
      --/ ::    (
     (  |     (  (____
   .--  .. ----**.____)
   \\\\___/
EOC
`,qO=`##
## A cow being milked, probably from Lars Smith (lars@csua.berkeley.edu)
##
$the_cow = <<EOC;
  $thoughts   ^__^
   $thoughts  ($eyes)\\\\_______        ________
      (__)\\\\       )\\\\/\\\\    |Super |
       $tongue ||----W |       |Milker|
          ||    UDDDDDDDDD|______|
EOC
`,GO=`##
## A cow operation, artist unknown
##
$the_cow = <<EOC;
          $thoughts           \\\\  / 
           $thoughts           \\\\/  
               (__)    /\\\\         
               ($eyes)   O  O        
               _\\\\/_   //         
         *    (    ) //       
          \\\\  (\\\\\\\\    //       
           \\\\(  \\\\\\\\    )                              
            (   \\\\\\\\   )   /\\\\                          
  ___[\\\\______/^^^^^^^\\\\__/) o-)__                     
 |\\\\__[=======______//________)__\\\\                    
 \\\\|_______________//____________|                    
     |||      || //||     |||
     |||      || @.||     |||                        
      ||      \\\\/  .\\\\/      ||                        
                 . .                                 
                '.'.\`                                

            COW-OPERATION                           
EOC
`,jO=`$the_cow = <<EOC;
  $thoughts
(╯°□°）╯︵ ┻━┻
EOC
`,VO=`# Taxi cab
#
# from http://ascii.co.uk/art/taxi
$the_cow = <<EOC;
     $thoughts
      $thoughts
                   [\\\\
              .----' \`-----.
             //^^^^;;^^^^^^\`\\\\
     _______//_____||_____()_\\\\________
    /826    :      : ___              \`\\\\
   |>   ____;      ;  |/\\\\><|   ____   _<)
  {____/    \\\\_________________/    \\\\____}
       \\\\ '' /                 \\\\ '' /
 jgs    '--'                   '--'
EOC
`,KO=`##
## A cow performing an unnatural act, artist unknown.
##
$the_cow = <<EOC;
      $thoughts                _
       $thoughts              (_)   <-- TeleBEARS
        $thoughts   ^__^       / \\\\
         $thoughts  ($eyes)\\\\_____/_\\\\ \\\\
            (__)\\\\  you  ) /
             $tongue ||----w ((
                ||     ||>> 
EOC
`,QO=`# 
$the_cow = <<EOC;
$thoughts
 $thoughts
EOC
`,JO=`$the_cow = <<EOC;
       $thoughts
        $thoughts
         $thoughts
             ＿＿＿＿
           ／＿＿＿＿＼
         ／／ (⌒ ⌒ ヽ＼＼
        ｜｜  ﾉz(⌒ )| ｜｜
        ｜｜ <   (_ノ ｜｜
        ｜｜  L_／ )  ｜｜
         ＼＼ /＿／  ／／
           ＼⌒ )  (⌒ ／
           ／／    ＼＼
           ＼＼_  _／／
             ﾍ＿)(＿/
             ｜＝＝｜
              ＼三／
                ∧
              ／  ＼
              ＼  ／
                Ｖ
EOC
`,IO=`# Three cubes
#
# from http://www.reddit.com/r/commandline/comments/2lb5ij/what_is_your_favorite_ascii_art/cltcqs1
#   also available at https://gist.github.com/th3m4ri0/6e3f631866da31d05030
# 
$the_cow = <<EOC;
  $thoughts
   $thoughts
        ____________
       /\\\\  ________ \\\\
      /  \\\\ \\\\______/\\\\ \\\\
     / /\\\\ \\\\ \\\\  / /\\\\ \\\\ \\\\
    / / /\\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\
   / / /__\\\\ \\\\ \\\\/_/__\\\\_\\\\ \\\\__________
  / /_/____\\\\ \\\\__________  ________ \\\\
  \\\\ \\\\ \\\\____/ / ________/\\\\ \\\\______/\\\\ \\\\
   \\\\ \\\\ \\\\  / / /\\\\ \\\\  / /\\\\ \\\\ \\\\  / /\\\\ \\\\ \\\\
    \\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\
     \\\\ \\\\/ / /__\\\\_\\\\/ / /__\\\\ \\\\ \\\\/_/__\\\\_\\\\ \\\\
      \\\\  /_/______\\\\/_/____\\\\ \\\\___________\\\\
      /  \\\\ \\\\______/\\\\ \\\\____/ / ________  /
     / /\\\\ \\\\ \\\\  / /\\\\ \\\\ \\\\  / / /\\\\ \\\\  / / /
    / / /\\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\/ / /
   / / /__\\\\ \\\\ \\\\/_/__\\\\_\\\\/ / /__\\\\_\\\\/ / /
  / /_/____\\\\ \\\\_________\\\\/ /______\\\\/ /
  \\\\ \\\\ \\\\____/ / ________  __________/
   \\\\ \\\\ \\\\  / / /\\\\ \\\\  / / /
    \\\\ \\\\ \\\\/ / /\\\\ \\\\ \\\\/ / /
     \\\\ \\\\/ / /__\\\\_\\\\/ / /
      \\\\  / /______\\\\/ /
       \\\\/___________/
EOC

`,WO=`# Toaster
#   http://ascii.co.uk/art/toaster 
$the_cow = <<EOC;
   $thoughts                     .___________.
    $thoughts                    |           |
     $thoughts    ___________.   |  |    /~\\\\ |
         / __   __  /|   | _ _   |_| |
        / /:/  /:/ / |   !________|__!
       / /:/  /:/ /  |            |
      / /:/  /:/ /   |____________!
     / /:/  /:/ /    |
    / /:/  /:/ /     |
   /  ~~   ~~ /      |
   |~~~~~~~~~~|      |
   |    ::    |     /
   |    ==    |    /
   |    ::    |   /
   |    ::    |  /
   |    ::  @ | /
   !__________!/
EOC
`,kO=`# Tortoise
# from http://svn.haxx.se/tsvn/archive-2005-06/1030.shtml (accessed 9/11/2014)
$the_cow = <<EOC;
  $thoughts
   $thoughts       ___
      oo  // \\\\\\\\
     (_,\\\\/ \\\\_/ \\\\
       \\\\ \\\\_/_\\\\_/>
       /_/   \\\\_\\\\
EOC
`,FO=`##
## Turkey!
##
$the_cow = <<EOC;
  $thoughts                                  ,+*^^*+___+++_
   $thoughts                           ,*^^^^              )
    $thoughts                       _+*                     ^**+_
     $thoughts                    +^       _ _++*+_+++_,         )
              _+^^*+_    (     ,+*^ ^          \\\\+_        )
             {       )  (    ,(    ,_+--+--,      ^)      ^\\\\
            { (\\@)    } f   ,(  ,+-^ __*_*_  ^^\\\\_   ^\\\\       )
           {:;-/    (_+*-+^^^^^+*+*<_ _++_)_    )    )      /
          ( /  (    (        ,___    ^*+_+* )   <    <      \\\\
           U _/     )    *--<  ) ^\\\\-----++__)   )    )       )
            (      )  _(^)^^))  )  )\\\\^^^^^))^*+/    /       /
          (      /  (_))_^)) )  )  ))^^^^^))^^^)__/     +^^
         (     ,/    (^))^))  )  ) ))^^^^^^^))^^)       _)
          *+__+*       (_))^)  ) ) ))^^^^^^))^^^^^)____*^
          \\\\             \\\\_)^)_)) ))^^^^^^^^^^))^^^^)
           (_             ^\\\\__^^^^^^^^^^^^))^^^^^^^)
             ^\\\\___            ^\\\\__^^^^^^))^^^^^^^^)\\\\\\\\
                  ^^^^^\\\\uuu/^^\\\\uuu/^^^^\\\\^\\\\^\\\\^\\\\^\\\\^\\\\^\\\\^\\\\
                     ___) >____) >___   ^\\\\_\\\\_\\\\_\\\\_\\\\_\\\\_\\\\)
                    ^^^//\\\\\\\\_^^//\\\\\\\\_^       ^(\\\\_\\\\_\\\\_\\\\)
                      ^^^ ^^ ^^^ ^
EOC
`,PO=`##
## A mysterious turtle...
##
$the_cow = <<EOC;
    $thoughts                                  ___-------___
     $thoughts                             _-~~             ~~-_
      $thoughts                         _-~                    /~-_
             /^\\\\__/^\\\\         /~  \\\\                   /    \\\\
           /|  $eye|| $eye|        /      \\\\_______________/        \\\\
          | |___||__|      /       /                \\\\          \\\\
          |          \\\\    /      /                    \\\\          \\\\
          |   (_______) /______/                        \\\\_________ \\\\
          |      $tongue / /         \\\\                      /            \\\\
           \\\\         \\\\^\\\\\\\\         \\\\                  /               \\\\     /
             \\\\         ||           \\\\______________/      _-_       //\\\\__//
               \\\\       ||------_-~~-_ ------------- \\\\ --/~   ~\\\\    || __/
                 ~-----||====/~     |==================|       |/~~~~~
                  (_(__/  ./     /                    \\\\_\\\\      \\\\.
                         (_(___/                         \\\\_____)_)
EOC
`,ng=`# Tux the Penguin (large version)
#  seen when connected to irc.uslug.org
$the_cow = <<EOC;
       $thoughts
        $thoughts          .88888888:.
         $thoughts        88888888.88888.
               .8888888888888888.
               888888888888888888
               88' _\`88'_  \`88888
               88 88 88 88  88888
               88_88_::_88_:88888
               88:::,::,:::::8888
               88\`:::::::::'\`8888
              .88  \`::::'    8:88.
             8888            \`8:888.
           .8888'             \`888888.
          .8888:..  .::.  ...:'8888888:.
         .8888.'     :'     \`'::\`88:88888
        .8888        '         \`.888:8888.
       888:8         .           888:88888
     .888:88        .:           888:88888:   
     8888888.       ::           88:888888
     \`.::.888.      ::          .88888888
    .::::::.888.    ::         :::\`8888'.:.
   ::::::::::.888   '         .::::::::::::
   ::::::::::::.8    '      .:8::::::::::::.
  .::::::::::::::.        .:888:::::::::::::
  :::::::::::::::88:.__..:88888:::::::::::'
   \`'.:::::::::::88888888888.88:::::::::'
         \`':::_:' -- '' -'-' \`':_::::'\`
EOC
`,tg=`##
## TuX
## (c) pborys@p-soft.silesia.linux.org.pl 
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
        .--.
       |$eye_$eye |
       |:_/ |
      //   \\\\ \\\\
     (|     | )
    /'\\\\_   _/\`\\\\
    \\\\___)=(___/

EOC
`,lg=`# Tweety bird
#  from http://pastebin.com/isRcSy01
$the_cow = <<EOC;
    $thoughts
     $thoughts
      $thoughts
                    ___
                _.-'   \`\`\`'--.._    
              .'                \`-._ 
             /                      \`.     
            /                         \`.  
           /                            \`.  
          :       (                       \\\\   
          |    (   \\\\_                  )   \`.  
          |     \\\\__/ '.               /  )  ;  
          |   (___:    \\\\            _/__/   ;  
          :       | _  ;          .'   |__) :  
           :      |\` \\\\ |         /     /   /  
            \\\\     |_  ;|        /\`\\\\   /   / 
             \\\\    ; ) :|       ;_  ; /   /  
              \\\\_  .-''-.       | ) :/   /  
             .-         \`      .--.'   /  
            :         _.----._     \`  < 
            :       -'........'-       \`.
             \`.        \`''''\`           ;
               \`'-.__                  ,'
                     \`\`--.   :'-------'
                         :   :
                        .'   '.
EOC
`,ug=`# USA flag
#
# from http://chris.com/ascii/index.php?art=objects/flags
$the_cow = <<EOC;
   $thoughts
    $thoughts

  |* * * * * * * * * * OOOOOOOOOOOOOOOOOOOOOOOOO|
  | * * * * * * * * *  :::::::::::::::::::::::::|
  |* * * * * * * * * * OOOOOOOOOOOOOOOOOOOOOOOOO|
  | * * * * * * * * *  :::::::::::::::::::::::::|
  |* * * * * * * * * * OOOOOOOOOOOOOOOOOOOOOOOOO|
  | * * * * * * * * *  :::::::::::::::::::::::::|
  |* * * * * * * * * * OOOOOOOOOOOOOOOOOOOOOOOOO|
  |:::::::::::::::::::::::::::::::::::::::::::::|
  |OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO|
  |:::::::::::::::::::::::::::::::::::::::::::::|
  |OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO|
  |:::::::::::::::::::::::::::::::::::::::::::::|
  |OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO|

EOC
`,ag=`##
## Cowth Vader, from geordan@csua.berkeley.edu
##
$the_cow = <<EOC;
        $thoughts    ,-^-.
         $thoughts   !$eyeY$eye!
          $thoughts /./=\\\\.\\\\______
               ##      $tongue)\\\\/\\\\
                ||-----w||
                ||      ||

               Cowth Vader
EOC
`,_g=`##
## Another canonical koala?
##
$the_cow = <<EOC;
   $thoughts
    $thoughts        .
     .---.  //
    Y|$eye $eye|Y// 
   /_(i=i)K/ 
   ~()~*~()~  
    (_)-(_)   

     Darth 
     Vader    
     koala        
EOC
`,eg=`#
# Weeping Angel
#
# Don't blink!
#
# based on design found at http://shirt.woot.com/derby/entry/73182/dont-blink
#   and http://infinitywave.deviantart.com/art/Don-t-Blink-tee-391963389
#
$the_cow = <<EOC;
       $thoughts
        $thoughts

                                     ...I..
                            :XX:X\\$ . .7N..            ..\\$\\$.. .:~..
                            X:XX.. 8XXI..         ....XX..7..7KKK8.. .
                              N. .XXX,          ..:ZD- ..M.\\$K:XN?XX.XN .
                              .. XX\\$.            *. .KN7XXX+ -XX,CN.,XX
                        IXX?..                  ...--+..IXX:X:X..-ZN?DX,.
                      .\\$XXXXX. .X               ..XX~-7=\\$7+IX5\\$...+IM+XXXX.
                    .  +....7D=               .7=IX,: 7+..   . ,.  =+XXID..
                    .-\\$-.. .    .             .MM-,,..... . ,=7OI.. .,:N7%
          ..17KN. ..XX:XZ.  ..., .            .:.. .     .-IN78IN7=-.,..CMO.                     ..-.
        ..XXXXMO..  ..8X:X= 8D0..               .8 .    .+I:N-X:XXDXXXX.ID..                  ..-XX:XX- .
        .X:DX:XX.     ...8KI78M,                .X......-IM.D.XDXXXXXXX?:. .                .:++7CXXXXXX?.
      . X7XXXXD8 .      .  ?8XXX.....            X+ : ...XX.X.DCO.  .+X-8X,.              . .=?2XXXXXXXXXX.
       .=XXX887+.       .=:+?,:I.XXXXZ.         .7NO.=8+ ...M?.. 8X.\\$\\$X 7=..              ..=?X:X7++\\$NXXXXX:
       =XX:D-...  .:..  .  ...  ...?XXX         .*. X(O)X  :X .X(O)X+X.,.                .*XXX=    . -IXXXD,
     ,-X:XI..     ,.     ...           .       .X..........XX-....=.?N?.O?               .+XXX..       .-XX:X.
    .:ZX8-      . .   ..+\\$:,..                .DX..D:\\$78. .XX?:XXXXD?XZ...               +DXX,    ..  .. =X:XX
    --\\$D   .    ......+XX. .I.                  X-.*XX ..XZXXXXX.XXXXXX 8.              -.XXO.    .:=-7=..:8XX,
  ..:7Z. .      ..  +X:XX.  X..                 :I.........XXX....XX:XX  .            ..7X7Z..  .-II\\$%>I?+,-X:X.
   :,7..       , ...8X:XX.  XX                  .X ...  . .. .8XX:,-ZXX.              .7IXXX .  .+ODC8:\\$II7:ZXX:
  .,=.      ..?.  ,8X\\$XX=   .XX..               ..+..  .-..%77.XXX.\\$XX .            . *IXXXX    :78DX8D08DN7-XXX.
  .:..       *-...-XXXXX.   .,XX..                8,...O..VVVVV XX:XX               . ZOX:XI  . =ID0X0XODOX:+\\$XX..
  .:        .? . ,IX:X:X,    .:X=.                .\\$ .N VV ....VVM+XX.              .=ZOXXX.  . IDO0X0X0D0X:0?XX?.
  ,         ...  :IXXXXXX- .....O.                 7- O...,I.Z.X.X:X,               .7\\$:\\$\\$..   .OCO0X\\$%DCOXXD\\$7X>.
  -  ...    ?..  =+X:X:XXDX:XX+ .. . .            ., .I. .VVVVV  XX\\$..              :.\\$XXX     +DCXXX\\$+%\\$D8ZXXDXO+
  , .*...   .%7...,,,%%0%XXXXXXXXXXO-D\\$7J0\\$: ..-:.. ...W,XXXXX,-IXX                .:7XXXX    .CD88DCW..\\$DX:X:XX?%
 .,.-%,-.   . ?7.  .. ..+%8XX:X:XX:X:X:NO\\$DX..,XXX.. . ..XXDXXI\\$XX .               .-O:XX     -CDOI8XX*.*DX:X:X7=%
.--.:\\$.+ .     .I%       .:7XXXXXXXXXX    . . ....      ..*.-XDXX..               .-:XXX .   .=78CD8XX+  +IXXX>..Z
 ?=:=?.+.        .XX..      ...?8:XXXX-.           .    .:-Z+XX- ....... .       .+,DXX.    .7.,\\$88DXX:  .:OD%..%O.
 ?+IO--+           -XX.  .        .-7O.    .              .\\$\\$.. .7.M.\\$XXX:...   .++DZM.   ..I\\$  .\\$8DX7.,..  .. IXX..
 +??D,\\$\\$              .X8.       .        .*      .   . ..  ...*XX X,X:X-: ON?...,XIO     .-O\\$.   .-. =O,. .  OXXX-.
.:?ID,Z7              .. ....:I-..        .      ...  .+..   :7 XXD. XX,:...+XXX-.,*..    .=\\$?..  . .:O8.\\$D7 .IXXX?
 ,+78:Z7 . ,*. ..*.           .....  .....D . ?+.     .:+.  -X+.XX7.8XZ.*.  ..+7XX,     ..*+:.  ... ,8:+.-D0..7XXX7.
.,=\\$8I88   ,7  :XD-.  ....             +.:,...--|.. ..      7% CXZ..XX,.*.  ....+XX+.   ..:.    .\\$O..DO,  8D+.-XXXX,
 :-\\$X0XX ..,*. -DX,... 7... .           .X...::::::-O...    .  .. .7XX...  .,XX. 78-+:..        .OZ.-87   CD\\$.7XXXX.
.--7O0XI.. :-O:ZM8...-*O.  -.           :% .::-,,::..:,::::--*+I88XXXD....X:X:XX.7XXXXX:        .8%7DO....-8O77DXXX,
 -=78XX.   .**%XX .   %7:..Z .          8. .:X7.::*,* :,,,::-:-*7\\$DXX+.,.XXX?I+.7X:X:X.-X:      .-%%8O .  .8ODIDXXX,
 -=7IX8.    .*87.   ..\\$O7-I\\$..    -.    .... .. ....:,:O:,::-: .7IDXX ..XX..  .:X:... XXXXX.    ..=7+.    .=0D7CXXX:
.-+7IN..          . :..O\\$7X,      =.  ..,.  ..   ...   O..7.::. ?.XXX,.  .      ..  .X:XZ08. . .          ..\\$D8%XXX:
.-7II.            .+%. :77:.    .:..  . XD  .-  :...  .:. .   ..... ..          .-  ,X7...,X%.:            . DO8XXX,
 ,I* ,       -?:..8XX. . .....   ...   :XX...X .\\$  , .?%: ,? ==7X7., .           D..? . .XXXXX:%...         ..%8DXX
 ..      ..  DOX .8XX..-..:==.:  . .   .X%  .X .% .%. XXO DX.D?\\$X?               XX.  . 7XI.XX.. :.   ....    ..-?,.
        ... .DXX..8XX .?8-Z\\$?..*.* .    X-  .X..7 7\\$..XXX.DX+XXXX,   .        . .XX.  .  .  .XX...     .*.  ..  ..
  ....  :,:. IXX-.8XX .-XDXX- .++\\$..  . X,  .X.%,.+% .XXX.\\$XIDDDD. .=.  .. ...,8XO..        -XXXX ..    *...., .....
   ,,\\$. -:*. -DXO+8X\\$ .,ZXD7,  .:...  .,X.  .?.X- +-..XXX 7XOXXXXO. ..  .NXXXXXXXXX         87%:XX..    -..I7\\$:.,-.
 . .DX,.-I% ..\\$XX8DXI   *OI-..  ..    .XX   ..7X8.?,  XXX.\\$DX:XXID     .XXXXXXX8.. ..       .+XXXXX+  ..,  \\$XX..:?..
 . .8X-.-%8...*DO\\$XX7   ......         XX   . XX .I.. XXD 7XX:XX?,     ,..              .8D\\$X:XXXXXX   ... \\$8X. ,I7.
    I8\\$.-OXX..,\\$D8XX... .  -,,....     XX.  ..X  .?:. ZXO -XX:X\\$,:...                 .... :XX:IXXXX   ... %8X  .\\$X.
..  -8D.-O8X...-\\$CX+ ..D,  -X7,-,.     XX   . 7. .I7 .7X\\$ :X\\$XX-.XXI .                .:: ..X:XXXXXX.. ,. .%XX  .CX:
..  .CD.+OCX  . .,. .-.XO. ?8I,IX.  . :X7.  ...   78..8X-.+X+XX, XXD.     .     .:    ..*N= -XXXXXXD  .:. .OXN  .8XI
 .   78*COyX,       .8*XX  =8....   ..\\$X..... .   XXI XX .XX.XX..?XX..7.  ?,    ..      ..?XXXXXXXX.  ,:. ,OX*  ,DX\\$
 .  .%D7CO7X\\$ . .... X7XX   ..        XX . ..   ..XX\\$ X8  XX.XX...XXX%8   %-              .. .=\\$XX..  ,:. :ZX   :DX%
.... +XO8O7XD ...+.  X8XX.          .:X.  .7-    ,XX\\$.D= .XX 8X   DXX\\$X:  XD.                         .-,.*OX.  =DX%
 .,. .XD8O\\$XX  ,,\\$:. OXXX-          .XX.  .D?.  .XXX:-8. +XX DX:   XX7X\\$  XX                          .=-IZXD   +DX8 .
 ::.  XXXXZX\\$  .,\\$D  7XDXI          OX... O8?   .XXX.%8  IXX ZXI   ZX7XD. DX.             ..   .      .=+Z\\$X=   7DX%
.-:.  IXXN7X. ..:IX. 7DNK\\$        ..XZ  .\\$XX- ..OXX8 %Z  7XX.-XX ..+XDXX+.7X-.           :+   .D      .-*\\$+X... %DX%
.*,,. .XXDIX, ..??X. IDXXI        .XX   .XX8,  :XXX  %% .=DX..XX.. .XX:X8 .XX.           .=.  .X      ..+??X  ..%DX?
.+*-  .OX7?%. .:%77\\$.7DXX         -X7.  XXX+...XXX:. ZO...DX\\$.OXX  .+X\\$XX,.XX,          ....  ,X       .-8\\$.  .-OXX+
 *I*,. .8+ZI  .=D+XX ,8XX.        XX. .8XX%...7XX7...%X   8XX .XXX  .X\\$XX\\$.XXX..              -X      . -X. ..?+DXX:.
 =O7%:. :-I  ..*O+XX  I8,.       .XI. .XX%.. -XXD   .:X:  .XX* ZXXZ..\\$X7XD.:XX7.              ?8        .-...I8\\$XXX..
 -X\\$O%:    .,..=7-XX. .,..      .*X   .OD.  .:+%..   *XD  .8X- .7XX..XX..II +CO               -.     ..   .,%XODXXX...
 :XOOX-.  ..?..:I:XX..                 .\\$,  .:.     ..,:  .I?,. +8?..\\$%.  . ..,.            . ,.    .?..   =XX:XXXX
 .XXXD=    ,O. .I.\\$M=                    .     .     ...  ......-....,..     ..             ..X=     X .   -DXX8XXX
 .XXX8*.  ,,\\$:. .?+XX                                               .                        =N?..   D     :OXD8XXX
  %XXXI.  ,,7\\$. +I78N.            ...                                                        ID?.   .I    ..%X8CXX+
  +ICOI   .,:Z- .-XXD.            .,..                                    ..                 7D*..  ..      \\$D\\$ZDD..
  ,IOO+.  ,::Z7..7\\$\\$D              ,.. .                                  .@.                -O\\$.:  7.     .78OZ8D..
  .888..  ,-:7O+.7778.            .,.  I .     ..      ....     ...:..  . OO..               .--*:. 7.. .   :%XZ8.
.,.:%I..  ,+:?O?.=I7\\$.             .   .      ....... . ::    , .*7%..  :.OO=.               ..-+..,?.. .   .I?OI.
    .     ,7:=\\$7,,II7.            ..  ..   .. .-    ..  +7.   :  77\\$.-..? %%+                 .7\\$. +=:,..   .,..
          .+::7Z7.:I+.            ..  :.    .. -* .. \\$  I\\$ .  -,.I\\$7 =  7.XXI                 .*...*,,.... .    .
        . .-*:I\\$?..*.              .  *.    .  -7.. .7. I\\$.,  :-.7\\$7.=  7-\\$\\$7                ..    .,- .  ..  ...
    . ...  :7:777. .                  -.    +- +7.   7..7\\$+ ..?.?77  =  7+777                 .. ..7?I....-   .. .
    = .....,7:-7I-.                   -.    II =I:   :?.?I7   ?.?II. = .I?7::                   ..+--?.. -*,  .=?
    ,,..,. ,**,I?I..              .   ,.   .II :*?.   ?.??I.. ?.:?I. - .I?II?                   . ,:*?-. ==I..=I?.
    .=...+ .*+,-??.*              .   .:.   +7:.-7.  .+,+??:..*:.+7. :. 7777+                   .,7+++7. -+,.-=7*.
    .=...*. :=:,++:.  .           .   .:. .. =+=.-*: .=*=**= .:-.**, ,..*****.                  .,:=*=*.,:*..***=.
    .....-. ,*-,===.              .   .:  .  ,== :-*. .,*,*+*. .-.** :  -****.                   ,:**:*.,:+..*+*:
    .. .... .:-:=== .             .   .:     .*: ,:*.  .*,--*,  -.-***  :****,                   .:---: ,:-..-**,
.   ..    .. ,--:-- .             .    ,     .-: .,-,.  -::--,..:,---:, .----:                   .:=:=. .::.,===.
       :-::. .::::- .             ..   .     .::  ,:-   .::--:, ,,,;:.  .---::                   .,:.: ..:,.::-:.
     ,..,,,.  ,::::                .   .     .,,  ,,:.  .:,:::,..,.:::. .:::::                   .,,,, ..,.,::::
        ,,,,  .,,,,                .   ..     .,  .,:,   ,,:,,,. ,.,,,.  .:,,,                    ..,.. ...,,:,,
    ,,...,,,   ,,,.                    .      .,. .,,,   .,,,,,. ,.,,,.. .,,,,                    .    .,,.,,,,.
     .,......  ...                     .      ...  ,,,   .,,,,,. ...,,,. .,,,,                          ...,.,,.
      ,......  ...                  .  ...     ..  .....  .................,.,.                           ...,.
      .......   .                        .     ... ....   ....... ....... .....                      ...........
      ... ....                          ..     ...  ...   ....... .............                        ........
       .......                          ...     ..  ...    ...... .............                       ........
        ......                          ...     ...  ...   ... ..  ............                         ......
        .....                           ....      .   .      ....  ............                        .... .
        .. ...                       .. . ..           ..       .   . .... .. ..                       ....
           . .                          . .       ..   ...   ...      ... ....                          .  .
           .                              .       ..          .       .  .   ..
             .                           .                    . .    ..    . .                             .
EOC
`,cg=`# whale
#
# modified from https://www.reddit.com/r/pics/comments/25ji0n/man_face_to_face_with_whale/chi1kdy?context=3
$the_cow = <<EOC;
   $thoughts
    $thoughts
     $thoughts
                '-.
      .---._     \\\\ \\.--'
    /       \`-..__)  ,-'
   |    0           /
    \\--.__,   .__.,\`
     \`-.___'._\\\\_.'

EOC
`,ig=`# Wizard
#
$the_cow = <<EOC;
  $thoughts
   $thoughts
                     _____
                   .\\'* *.\\'
               ___/_*_(_
              / _______ \\\\
             _\\\\_)/___\\\\(_/_
            / _((\\\\- -/))_ \\\\
            \\\\ \\\\())(-)(()/ /
             ' \\\\(((()))/ \\'
            / \\' \\\\)).))\\\\ \\' \\\\
           / _ \\\\ - | - /_  \\\\
          (   ( .;\\'\\'\\';. .\\'  )
          _\\\\\\"__ /    )\\\\ __\\"/_
            \\\\/  \\\\   \\' /  \\\\/
             .\\'  \\'...\\' \\'  )
              / /  |   \\\\  \\\\
             / .   .    .  \\\\
            /   .      .    \\\\
           /   /   |    \\\\    \\\\
         .\\'   /    b     \\'.   \\'.
     _.-\\'    /     Bb      \\'-.  \\'-_
 _.-\\'       |      BBb        \\'-.  \\'-.
(________mrf\\____.dBBBb._________)____)
EOC

`,fg=`#
#  木
# 木木
#

$the_cow = <<EOC;
  $thoughts
   $thoughts   --木--
       ／｜＼
     ／  ｜  ＼
  --木-- ｜ --木--
  ／｜＼    ／｜＼
／  ｜　＼／  ｜  ＼
    ｜        ｜
EOC
`,og=`# World
$the_cow = <<EOC;
   $thoughts
    $thoughts
          _,--',   _._.--._____
   .--.--';_'-.', ";_      _.,-'
  .'--'.  _.'    {\`'-;_ .-.>.'
        '-:_      )  / \`' '=.
          ) >     {_/,     /~)
  snd     |/               \`^ .'
EOC
`,hg=`##
## A cow wadvertising the World Wide Web, from lim@csua.berkeley.edu
##
$the_cow = <<EOC;
        $thoughts   ^__^
         $thoughts  ($eyes)\\\\_______
            (__)\\\\       )\\\\/\\\\
             $tongue ||--WWW |
                ||     ||
EOC
`,$g=`##
## やすなちゃん
##  
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
  
            . .: ───:. .
         .／.: .: .: .: .: ヽ
        .:   .:l.:   .: .: .:.
        |.l:..ﾊ.ハ..|ヽ.ﾄ､:: |
        |:l.:/ヽ､_ヽ|_ノV:.:.|
        |:lﾊ.  {j    {j  |:ヽl
        ﾉ:l} ''        ''|:ノヽ／ )
        ヽﾍ:ヽ.､ r---､  ｨﾉ ┬' \`／
     γ::ヽ  ｀^Y\`TﾇΤ\` {__├'\`'
     ｀‐< ＼_ ハ |:|  Y
          ヽ_>､|  |:|／|
               /   V   l
             〈        〉
           〈:｀-:';\`-´:〉
            .>-:ｧ─--‐r-:ｨ
            /  /     |  |
           /  /      |  |
          /-,/       |--|
         に7         |二|
EOC
`,sg=`##
## やすなちゃん
##  
##
          $the_cow = <<EOC;
           $thoughts
            $thoughts
                           _.. .:-―-:. .._
                      .: .: .: .: .: .: .: .: .: 
                   ／ .: .: .: .: .: .: .: .: .: .＼
                 ,'         ,!    ∧           : .: ヽ
                /, .:: :｜./ |.:./ヽ.:iﾍ.: .: .: .: ::.
               ,''|.:: .人/--|':/  ヽ:| ､＿.: : .: .::|
                  |.:: ｲ  ,,=､ﾚ        ゞ=ﾐ､.:|..: .: :|
                  |.:: ｜{{    }}     {{    }}八.: .: :|
                 /.: : /  ゛= "        ゛= "    ;.:r ､:|
                /,.ｲ.:〈                     ,, //' ｝:|
               '  ヽ:: ゝ、        ｰ--┐       //  ノ::.
                    ヾ::.､＞ .    ヽ _ﾉ    ..  ＜¨ｨ.:}~＼
                      \`゜ヾ/｀>了、.    v 〔:／|:/  レ'
                        _ . -/: ,K:::>､/: :ﾄ._
                       |: :く_.:|/:〈 /: :}: /~ヽ
              r「「「ｈ,>:|: <: |'::ｿ::<¨.:n｢「「!､
              ゝ＿_ﾉ /: : |::ヽ |::/: ／: :.ﾍ＿_ノ｝
               | ￣ |,': :/: : ヽ:' ／ : :.:| ￣ |:}
EOC
`,Xg=`##
## ソーニャちゃんおめでとー！ソーニャちゃんおめでとー！
##
$the_cow = <<EOC;
 $thoughts
  $thoughts
   $thoughts
            . .: -----  .
         ／: .: .: .:.: .:＼
        /    ..  . l.: .: .:ヽ
       : .: ,/|-/|:ハ.:|-.ｌ.:
       |: :ノ |/.|/  ヽ|.Vﾊ.:|
       |.::|  =＝     ＝= }.:| 
       |.γ|| ''  ＿_   ''{::ﾊ 
       ﾉノﾊﾘ   ｛   }     ﾉV
       ∨Vvヽ､._  --'_ .イV
            γ:/:{.又 }ﾍヽ 
          ／:〉:V ﾊ.ﾘ〈: ＼ 
        ／ : Vヽ:V// /:V ::＼ 
    rイ: : ／|: :＼Vノ: :|ヽ: ヽ-､
   ｢  ヽ:／  |: o :  o:|   ＼:/ 」
    ー'    ./: : : : : ﾊ      ー' 
          ./::o: : : :o ﾊ 
          /ヽ: : :Λ: : :ﾉ:、 
        〈:::￣￣:::￣:::::〉 
          ＼:__:::::::__:／ 
            |  Τ￣Τ | 
            |  |   |  | 
            |''|   |''| 
EOC
`,rg=`##
## ソーニャちゃんおめでとー！ソーニャちゃんおめでとー！
##
$the_cow = <<EOC;
            . .: -----  .
         ／: .: .: .:.: .:＼
        /    ..  . l.: .: .:ヽ
       : .: ,/|-/|:ハ.:|-.ｌ.:
       |: :ノ |/.|/  ヽ|.Vﾊ.:|
       |.::|  =＝     ＝= }.:| 
       |.γ|| ''  ＿_   ''{::ﾊ 
       ﾉノﾊﾘ   ｛   }     ﾉV
       ∨Vvヽ､._  --'_ .イV
            γ:/:{.又 }ﾍヽ 
          ／:〉:V ﾊ.ﾘ〈: ＼ 
        ／ : Vヽ:V// /:V ::＼ 
    rイ: : ／|: :＼Vノ: :|ヽ: ヽ-､
   ｢  ヽ:／  |: o :  o:|   ＼:/ 」
    ー'    ./: : : : : ﾊ      ー' 
          ./::o: : : :o ﾊ 
          /ヽ: : :Λ: : :ﾉ:、 
        〈:::￣￣:::￣:::::〉 
          ＼:__:::::::__:／ 
            |  Τ￣Τ | 
            |  |   |  | 
            |''|   |''| 
EOC
`,Mg=`##
## 湿布
##
$the_cow = <<EOC;
            $thoughts
             $thoughts
              $thoughts
                    .  .:----.:  .      
                  ／    .: .: .: .:＼
                 .          .. .: .: ヽ
                /.: :/|:/.:ﾊ::ﾊ : .: .:.  
              ノ.: ./-|/ |/ V- V､.: .:.:|            
               ｜:ノ   _     _   V: .:,:|
                |:}  =＝     ＝= |:l､:.:|
                |:ﾉ''    ＿_   ''|:| }::|
               八:ヽ.   V_ 丿   .|ﾉｲ: :八
                 ヽ/≧=-z:-:r:=≦l:ﾉ|:／
                    ／/ ﾚﾇﾘ: 〉 ＼
                   / :〉|/l/:< : ハ  
                  /:}:{:|:/:/ : : :.     
                 /: { : ': /: : {: :|            
                 {: : :ヽ:/: : : : :}          
                /} :}:o : : o: {: : ﾊ                
                {: :ﾘ: : : : : |: : }  
EOC
`,Og=`##
## ダーツの才能
##
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
       ／ .: .: .: .: .: .: .:  .: .: . ＼
     ./   .: .: .: .: .: .: .:  .: .: .: .ヽ
     /          /  . ..l..  ヽ.: .: .: .: .:.
    ,    .. .: /  .| : ハ: .|  ＼.: .: .: .: .
    |.: .:.l.:/  ヽ|.:/  ､ .|.ノ ＼ .l:.: .: |
    |.: .:.|:/.ｨ≠ﾐ|:/    ＼| ィ≠ミ､|.:.: .:|
    |.: .: ノ /Y::::ヽ       Y::::ヽヽ＼ .: ｜
   /:.: /^|:|{.{:::::}       {:::::}.} |:|ヽ:､
 ノ:ノ: { |:| Ｕうーソ       うーソ  |:| }ヽ:＼
    | : ヽ|.|  '' ￣           ￣ ''U|:| /:|
     :: ::人|                        |人::ﾘ
     Vﾊ:: :: \\                     /::  ﾊ/
      \\|ヽ:: ::ヽ､     --      ,イ::／|／
          ＼| ヽ:≧=r-r---r-r=≦:ノ|／
             . :´:.ヽ二二.ノ: :｀: .
            ／: : :  ／ハ＼: : : : ＼
EOC
`,gg=`##
## 策士
##  
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
 
              ,.:￣￣￣￣:.､
            ／ .: .: .: .: .:＼
          ／   __ l  __    .: .ヽ
        ／:  ./ＶＶＶ＼:ﾄ､\`.: .:.
   (＼  ￣/.:ｲ.ｨ=ﾐ\` ´ｨ=ﾐ､ヽ,: .:|
   {ﾐと^ヘl.:ﾉ{ぅｿ,  ぅｿ}|:|^ヽ:|
    ヽ〃: ﾚ｛    __ -､ " |:| ﾉ::|
      ＼: :ﾊ＼  {    }  ,ﾚイ:::八
        ＼ :V.:>:ニニﾆ:＜ＶＶＶ
          ＼ :v:〈|父 /:|:ﾊ┐
            ヾ{:｢|/:|/ <:/:ﾉ＼
              {:\\|::/:／:{: :ヽ
              {: : : :\`: /> : :>
             / : ﾟ : : ﾟ : Y: :/
            /: : : : : : : |ヽ/
           〈: :ﾟ: ﾊ : :ﾟ: ∟ｺ
           /::---':::------く 
EOC
`,vg=`##
## ごぼう
##  
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
     $thoughts
               ＿＿＿＿＿
           .:´.: .: . : :. \`  、
     ..: ／.: .: .: . : .: .:   ＼
    .::／:::       ﾉ   /､         ＼
   ..:/.: ::.:|＿／::|:/  ＼:__|:  .\\
 .:: :::: :::/|／｀ヽ|/    '＼:ﾄ、:  .
 .:::|.:: ::/:ｨf于ミ     .ィ≠ﾐ､Ｖ: :. .
..:::|.:::ノ::{{:::}       {:::}}{: |＼|
..:::::::_::|::うﾆソ       う:ソＶ: |
.::: /.:/ |:|:ヽヽ       ｀      }: |
.:::/ｲ:{  |:|:    ／￣￣ ｧ      ﾉ  :|
 ..::|.ゝ,ヽ|:   /      /     ／:::八
 .:::Ｖ:::::＞:._ヽ、 ./__ .イ:ﾊ:／
  ..::＼|＼:斗:ｰrﾍ\`ア又＜Ｖ|／
   ..::::／⌒: :|:ＶＶ{ヽ:＼
      .:/.: :|::l::ﾍ}/\\|:}:.＼
    ..::｢.: :|::＞:Ｖ//|〈:.}.}
  ...::/.:: :|::＼: Ｖ/| / :}:.┐
 ...::/.::::rｰ::::＼:Ｖ|/〈::::.ヽ
..:::/.::::ｲ::::::: ＼ Y::ヽ:::::.＼ 
EOC
`,yg=`#
# ごぼう2
#

$the_cow << EOC;
  $thoughts
   $thoughts
    $thoughts
          ,.:──‐-:.,
        ／:.           ＼
      ／:. :. :. }:. :. :.ヽ
     .: :. :. }.:/＼.:|,:. :ﾍ
     |:.:. :. /Ｖノ ヽﾄ＼:|､ﾍ
     |:.:. /Ｖ_ﾆ    ﾆ＿_ {::ﾍ
     |:.ﾍ .| ΓT      | |Ｖ.＼
     |:{ |:|.l｜      | |八:ー
     ハ:\`:Ｖ､l｜∠二l.|.ｲ:ﾊ:ﾉ
      _Ｖ＼;＞=r rr r=＜ﾊ／   ＿＿
     |ざ |ﾍ :{Ｖ/V:}:＼      |ご  |
    {ﾐ}く{)}:＞Ｖ/< :  ＞-:-'{}ぼ{ﾐ}
     |ろ_|:ﾉ:＼:Y / }ﾐ : : : |  うY
          ﾉ :o: : :oj \`ー─-´ ￣￣
         / : : : : :{
        /: : o : :o:ﾍ
      〈 : : : /\\: : 〉
       /::ー──'::ー‐ﾍ
     〈:::::::::::::::::〉
       ￣|￣｢￣|￣|￣
         |  |  |  | 
EOC
`,dg=`#
# ちびきゃら
#

$the_cow = <<EOC;
  $thoughts
   $thoughts
    $thoughts
    
           ____
       ,: .: .: :.ヽ
     ,'       /\\   ｉ
     {: .:ﾉﾚﾍ/  Viﾍ:}
    .{,､〈 Ｏ   Ｏ{.:.
    ノヽ\\!"       }.:ﾊ
      Ｗﾊw=-､へ,ｬ<,V'      
         /ﾍ }{./\\
        ;: i:V:!;}
        |:｜: :｜}
        |:|:｡: ｡l}
        >-'-ﾟ-'\`ﾟu
        ｰi-i～i-i~
         |.|  |.|
         |-|  |-|
         ヒｺ  ヒｺ 
EOC
`,mg=`#
# 何でそういうときだけ凄そうなの！
#

$the_cow = <<EOC;
  $thoughts
   $thoughts
    $thoughts
             ＿＿＿＿
       ＜ :: :: :: :: \`丶､
       ／   _, ｨ:ﾊ ､＿: ::＼
     ∠:: :/ |/|/ \\/  \\/:: |
rヘn  /:\\/ c=＝.::.＝=っ\\/ |  rvへ
ヽ／＼i:｜   ┌──┐   i::|／＼ノ
  ＼::|(||   |:::::|    ||)|::／
    ＼|人|.、|:::::| .ｨ|ﾉ:八／
      ＼\\/\\/>|:::::|<\\/\\/／
        ＼ :::>TﾇT<::: ／
          Y : ＼W／ : Y 
EOC
`,Eg=`#
# きゅーっ！
#

$the_cow = <<EOC;
  $thoughts
   $thoughts          . .: -ーー― :._
    $thoughts       ／.: .: .: .:     ＞  r⌒ヽ
           / .:         ｜.､.:＼  ﾉ ノ
          .: .: .:|＼  |斗ﾍﾄ.:.:Ｖ  /
          |: .: /\\|ノ＼| ／ Ｖ::Ｎ./
          |: .:/ c─-        Ｙ:| /
          |:ﾊ:{\`\`   ,  --┐  人V /
          ﾉ:L＼>   く_,￣┘／  ＼
   /⌒￣￣￣|￣￣＞--r-rｭ＜|   ／
   L_,vー─-|    ､ }  ＶYﾊ   Y
             ￣￣Ｖ  ｜/∧   ﾍ
                  {   |//∧  ﾍ
                  {    ＼//   ﾍ
                  {            ＼
                  ｝             >
EOC
`,Ug=`#
# からあげ
#

$the_cow = <<EOC;
       $thoughts
        $thoughts
         $thoughts        .:  ￣￣￣￣:.丶､
               ／.: .: .: .: .: .: ＼
              /    ／|    /\\.:| .: :.
             / .:|乂 |/{:/ _乂/\\ .:.:|
           ノ.:\\/ｨ庁ﾐ\` \\/ｨ庁ﾐx  \\/:.:|
             |:}{弋.ﾉ    弋ノ } /.:.:|
             ﾚ:ﾘ''          '' ｜:ハ:＼
             {人       ,、    ,｜/ノ:厂 
EOC
`,Sg=`#
# 転んでも泣かない！
#

$the_cow = <<EOC;
       $thoughts
        $thoughts    ｡
         $thoughts       ＿＿＿__{_    o
      ○   ヽ￣    .: .: .: ｀丶＿_
           ／ .: .／;|.:/|::∧.:＼        О
     (ヽn∠ .::|∠二:|:/:|ン-:∨:「ﾚ^L
     ζ, ヘ /::(___)|/:(￣￣ )|.:/、  ζ
     \`く: :/_:ﾉ(_) ＿＿ ￣(_) |:/:\`ｰ:/
  。    ＼|＼人   |/   \`⌒ヽ ｜/ : :/  o
      __┌   ＼\`ヘ|/ヽ/ヽ／^ヽ/／/:/／/
      ＼                        /:／ / 
EOC
`,bg=`#
# くっ、くぅー！
#
$the_cow = <<EOC;
       $thoughts
        $thoughts
         $thoughts
                 .:-────-:.  .
             .: .: .: .: .: .: .: :.
          ／.: .: .: .: .: .: .: .:  ＼
         .: .:          /:  |        :.
        .: .: : :  |.:./ |.: ハ.:.|::|.: :＼
       /.: .: .: .:|.:/ u|.:/ u ､:|::|.:｜―\`
      /.: .: .:|:,|.＼._ｨ.:/ ､_／｜∨,::|
     /.: .: .: |:/ィ≠ミ |/  ィ=ミ､ ∨::｜
    /..: ,--|:｜  {んi:i}     ri:i}} ﾊ::|
   /.ノ.:/へ|:|.   ∨:タ...::.ヾ:タ  .:.:､
   ／:: :ﾊ (|:| u ''       '    ''  {:|ヽ:＼
     {: :＼_|:| ｕ   __          u ﾉ:｜
     ∨ﾊ:ﾊ:ヽ.|､   （- \`ｰｧ      ..ｲ::/ﾉ
       ,:＜:￣/|､＞:._￣..:-=≦::ﾊ:／
      /: ヽ::/:| ＼_ィ .ハ＞:、
     」: : :く:｜／{;;}∨: }::ﾊ
    /:＼ : }/￣\`Yヽ:∥:／: /:「Y二ヽ
   / : : : /  ￣}-':/::〉: }:/Y{─ }
  /: : : :/  .二ﾌ::/::/: : ﾘ::ﾊ{-- ﾉ
./へ──‐ﾊ  ,-ｲ :/::/ : :ﾑ:-{､_エノ
{: : : :.ヽ>イ:|:/::ノ: :/ : {{ ／ﾉ 
EOC
`,Cg=`$the_cow = <<EOC;
   $thoughts
    $thoughts
         ..: ￣￣￣￣: :.
       ／::  /｜.:/ |.: .:＼
      ,  /｜/  |./  |.ﾊ.: .:ヽ
    ./.:ｲ__ノ   ヽ､___∨.: .:.
   ./: .:≡≡     ≡≡.|.: .:｜
   /ノ|/} }.      } } |:ﾊ:.:｜
     .ヽ{,{ -~~~- {,{｜:/ﾉ:从
      ∨v､＞z-r-x-:r＜/ﾚﾚへ 
EOC
`,Ag=`#
# さっそく試してみよう 道具持ってないから作るしかないかな
#  

$the_cow = <<EOC;
   $thoughts
    $thoughts
     $thoughts                 ____
                 .: :<::. ::.>: :.
               ／:: ::. :. ::. ::\`:、
               \`::. ::.ィ:.i::.、::.ヽ
             /'      ./|..ﾄ.}V.. .. ﾊ
            '.. .. ./L/｜:| 一V::. ::１
            i::. ::/}/\` V:| V Vﾄ::. ::i
            |::. :/Y芋ミV!Y 芋ミ|::. .|
            ,::. ハ {::}  V {::}}:r,:代
            /::. :}  つﾉ    つﾉ｜:レ:}ゝ  ヽ
              V::八    r一 ┐   ｨ!::.:ﾘ      }
       ｛r     ＼ﾊ:＞- .一-'.s<:ハ}ヽ}   __ノ ﾉ
        弋二一   ヽ:{＞}_ノ  / ゝ､
                ｡＜   〈ﾊ〉  {    \`、
              ／     i       \`､.    \`、
            ／    フ^|   　   ',ﾞ、   \`、
           く   ／   |         ', ﾞ、y ヽ
           tゝ_r     r          ',  ><一'
                    /  ゞ＿      '
                   /      一      \`
EOC
`,Hg=`#
# ま、ありがちな言い訳だよね
#  

$the_cow = <<EOC;
   $thoughts
    $thoughts
                      ,:二二二二:. .,
                   ／.／＿＿＿_  ＼.:＼
                  /. /／.: .: .:＼  : .:＼
                 /.: .: .:/｜:/\\ .:＼}.: .:.
                .: |.:/一/ |:/ 一.:}: .: .:｜
                |.:|ノ |/_｜/ _  \\/ﾍ: .: .:|
                |.: ｜= ＝    ＝＝= \\/}: .:|
                |:: ﾘ''           '' /:/､.:|
               ノ:|:人    一一 ､    /:/ ﾉ.:|
                , ┴＜＼  {     ｝ ,{:/イ::八
               /_..   ＼\` ー┬一r＜:八八／
               ／  T＼   \`＜}ゞ=彡'⌒＼＼_>
              /___ |  >､    ｀''＼   ｜
             /ﾆ}::\\/／  ＼       ｜  ｜
          　{ﾆﾉ:: /''＼ | \`|r--ｯ＜|_／|
           /__   V    ｝|  》=《      |
           ＼ ＼/｀一ﾍノ|  { 6 }     ｛ 
             ￣        ｢   ゞ= '      }
                      ﾉ               〉 
EOC
`,Dg=`#
# やすなちゃんのまんまるお目目
#

$the_cow = <<EOC;
  $thoughts
   $thoughts

:. :.孑|:/仔:./  ＼:.| V｜:. ﾄ:. :.
:. :/  |/  |:/     ヽ|   \\/:!\\/:.:
:. / ,ィf芋ミ     ィf芋｀:V  .\\/.
:./ ,' :'::::ﾊ      ,':::::ﾊ ヽ /:.
:t  { {k)::::!     !k)::::!  },'.:
:ﾊ    弋 一ソ      弋 一 ｿ ,: ::
:.{      ￣    ,       ￣  ; :./
:.| ''                  '' |:./
:.ﾄ､      \` ､      ノ     ﾉ!:/ノ
ﾄ､!:＞ ､.     一  '   .,＜:|/::.
:: :: :: ::>z-一-z<:: :: :: :: :.
V|＼:/}ﾍ/  \`ー又ー' \\/}ノ{／|:／
  ,z'￣ ﾍ   /{ .ﾄ､  /￣  ヽ
／      /\\./x 一 ﾐ./       ＼ 
EOC
`,Tg=`#
# yasuna_20.cow - もしかしたら新種かも！
#

$the_cow = <<EOC;
  $thoughts
   $thoughts
    $thoughts            ________
             .:          :｀丶
           /.:   ｛ :｜､  .: .:＼
          /   |.: /\\.:|ﾉ＼.} .: :.
         .: .:/\\乂  ＼ｨ=ミV.:}.: |
         |.:\\/ ｨ=ﾐ    ﾋソ｝V:|.:｜
         |.:ﾊ{ ﾋソ '    ''｜:|ヽ｜
         |.: ﾊ''          ｜:ﾉノ:＼
        丿.:|人    ⌒ヽ    ｲ::\\/ ￣
    /^^ﾍ  \\/Vv:＞=rr::rr＜vV\\/
  ｛   ﾉ    ノ   \\/ヌ\\／ ＼
    ＼  ＼,く  }   |:|   V ＼
      ＼     >ィ   |:|   ｝  ﾉ
        ＼／  ﾉ    |:|   }-く ＼
             /      V     \\  ＼  ＼ 
EOC
`,pg=`##
## 山田うどん
##
$the_cow = <<EOC;
   $thoughts
    $thoughts
  
             _ - ￣ - _
           _-_＿＿＿＿_- _
         ￣ｌ  ●   ●  l￣
            ヽ､_ ⌒ _ノ
         _ -‐ニ ￣ ニ‐- _
  /⌒ ‐ﾆ‐ ￣   /    \\ ￣ ‐ﾆ‐⌒ヽ
 ヽ､_ノ       └-ｕ‐┘      ヽ､_ノ
EOC
`,zg=`$the_cow = <<EOC;
  $thoughts
   $thoughts
    $thoughts

     iﾆﾆi
    /   /ヽ
   ｜農｜｜
   ｜協｜｜
   ｜牛｜｜＿
 ／｜乳｜｜／
 ￣￣￣￣￣
EOC
`;function X$($){const H={e:$.eyes||"oo",T:$.tongue||"  ",n:$.wrap,W:$.wrapLength||40,text:$.text||"",_:$.text||[],f:$.cow};return $.mode&&(H[$.mode]=!0),H}function r$($,H){const A=$.f||s$,s=er($);return s.thoughts=H?"\\":"o",ur[H?"say":"think"]($.text||$._.join(" "),$.n?null:$.W)+`
`+ar(A,s)}function M$($){return r$(X$($),!0)}function Ng($){return r$(X$($),!1)}const ni=Object.freeze(Object.defineProperty({__proto__:null,ACKBAR:cr,APERTURE:fr,APERTURE_BLANK:ir,ARMADILLO:or,ATAT:hr,ATOM:$r,AWESOME_FACE:sr,BANANA:Xr,BEARFACE:rr,BEAVIS_ZEN:Mr,BEES:Or,BILL_THE_CAT:gr,BIOHAZARD:vr,BISHOP:yr,BLACK_MESA:dr,BONG:mr,BOX:Er,BROKEN_HEART:Ur,BUD_FROGS:Sr,BUNNY:br,C3PO:Cr,CAKE:Ar,CAKE_WITH_CANDLES:Hr,CAT:Tr,CAT2:Dr,CATFENCE:pr,CHARIZARDVICE:zr,CHARLIE:Nr,CHEESE:Rr,CHESSMEN:wr,CHITO:Zr,CLAW_ARM:Yr,CLIPPY:xr,COMPANION_CUBE:Br,COWER:Lr,COWFEE:qr,CTHULHU_MINI:Gr,CUBE:jr,DAEMON:Vr,DALEK:Kr,DALEK_SHOOTING:Qr,DEFAULT:s$,DOCKER_WHALE:Jr,DOGE:Ir,DOLPHIN:Wr,DRAGON:Fr,DRAGON_AND_COW:kr,EBI_FURAI:Pr,ELEPHANT:tM,ELEPHANT2:nM,ELEPHANT_IN_SNAKE:lM,EXPLOSION:uM,EYES:aM,FAT_BANANA:_M,FAT_COW:eM,FENCE:cM,FIRE:iM,FLAMING_SHEEP:fM,FOX:oM,GHOST:$M,GHOSTBUSTERS:hM,GLADOS:sM,GOAT:rM,GOAT2:XM,GOLDEN_EAGLE:MM,HAND:OM,HAPPY_WHALE:gM,HEDGEHOG:vM,HELLOKITTY:yM,HIPPIE:dM,HIYA:mM,HIYOKO:EM,HOMER:UM,HYPNO:SM,IBM:bM,IWASHI:CM,JELLYFISH:AM,KARL_MARX:HM,KILROY:DM,KING:TM,KISS:pM,KITTEN:zM,KITTY:NM,KNIGHT:RM,KOALA:wM,KOSH:ZM,LAMB:xM,LAMB2:YM,LIGHTBULB:BM,LOBSTER:LM,LOLLERSKATES:qM,LUKE_KOALA:GM,MAILCHIMP:jM,MAZE_RUNNER:VM,MECH_AND_COW:KM,MEOW:QM,MILK:JM,MINOTAUR:IM,MONA_LISA:WM,MOOFASA:kM,MOOGHIDJIRAH:FM,MOOJIRA:PM,MOOSE:nO,MULE:tO,MUTILATED:lO,NYAN:uO,OCTOPUS:aO,OKAZU:_O,OWL:eO,PAWN:cO,PERIODIC_TABLE:iO,PERSONALITY_SPHERE:fO,PINBALL_MACHINE:oO,PSYCHIATRICHELP:$O,PSYCHIATRICHELP2:hO,PTERODACTYL:sO,QUEEN:XO,R2_D2:rO,RADIO:MO,REN:OO,RENGE:gO,ROBOT:vO,ROBOTFINDSKITTEN:yO,ROFLCOPTER:dO,ROOK:mO,SACHIKO:EO,SATANIC:UO,SEAHORSE:bO,SEAHORSE_BIG:SO,SHEEP:CO,SHIKATO:AO,SHRUG:HO,SKELETON:DO,SMALL:TO,SMILING_OCTOPUS:pO,SNOOPY:zO,SNOOPYHOUSE:NO,SNOOPYSLEEP:RO,SPIDERCOW:wO,SQUID:ZO,SQUIRREL:YO,STEGOSAURUS:xO,STIMPY:BO,SUDOWOODO:LO,SUPERMILKER:qO,SURGERY:GO,TABLEFLIP:jO,TAXI:VO,TELEBEARS:KO,TEMPLATE:QO,THREADER:JO,THREECUBES:IO,TOASTER:WO,TORTOISE:kO,TURKEY:FO,TURTLE:PO,TUX:tg,TUX_BIG:ng,TWEETY_BIRD:lg,USA:ug,VADER:ag,VADER_KOALA:_g,WEEPING_ANGEL:eg,WHALE:cg,WIZARD:ig,WOOD:fg,WORLD:og,WWW:hg,YASUNA_01:$g,YASUNA_02:sg,YASUNA_03:rg,YASUNA_03A:Xg,YASUNA_04:Mg,YASUNA_05:Og,YASUNA_06:gg,YASUNA_07:vg,YASUNA_08:yg,YASUNA_09:dg,YASUNA_10:mg,YASUNA_11:Eg,YASUNA_12:Ug,YASUNA_13:Sg,YASUNA_14:bg,YASUNA_16:Cg,YASUNA_17:Ag,YASUNA_18:Hg,YASUNA_19:Dg,YASUNA_20:Tg,YMD_UDON:pg,ZEN_NOH_MILK:zg,say:M$,think:Ng},Symbol.toStringTag,{value:"Module"}));function Rg(){const[$,H]=ti.useState({text:"Hello, CC21",cow:void 0}),[A,s]=ti.useState(""),z=K=>{H({...$,cow:ni[K.target.value]})},x=K=>{K.preventDefault(),H({...$,text:A}),s("")};return yn.jsxs(yn.Fragment,{children:[yn.jsx("h1",{children:"Codecamp21"}),yn.jsx("hr",{}),yn.jsxs("form",{onSubmit:x,children:[yn.jsxs("select",{onChange:z,children:[yn.jsx("option",{disabled:!0,children:"Select Character"}),Object.keys(ni).map(K=>yn.jsx("option",{children:K},K))]}),yn.jsx("br",{}),yn.jsx("br",{}),yn.jsx("label",{children:yn.jsx("input",{onChange:K=>s(K.target.value),value:A})}),yn.jsx("button",{children:"Say it"})]}),yn.jsx("div",{children:yn.jsx("pre",{children:M$($)})}),yn.jsx("hr",{}),yn.jsx("pre",{children:JSON.stringify(Object.keys(ni),null,2)})]})}JX.createRoot(document.getElementById("root")).render(yn.jsx(ti.StrictMode,{children:yn.jsx(Rg,{})}));
