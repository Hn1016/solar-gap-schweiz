(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))h(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&h(f)}).observe(document,{childList:!0,subtree:!0});function s(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function h(l){if(l.ep)return;l.ep=!0;const u=s(l);fetch(l.href,u)}})();const ps=!1;var sr=Array.isArray,W_=Array.prototype.indexOf,be=Array.prototype.includes,fo=Array.from,H_=Object.defineProperty,ta=Object.getOwnPropertyDescriptor,ms=Object.getOwnPropertyDescriptors,G_=Object.prototype,K_=Array.prototype,_r=Object.getPrototypeOf,Ur=Object.isExtensible;const V_=()=>{};function U_(i){return i()}function Yo(i){for(var o=0;o<i.length;o++)i[o]()}function gs(){var i,o,s=new Promise((h,l)=>{i=h,o=l});return{promise:s,resolve:i,reject:o}}const Gn=2,ii=4,ra=8,ys=1<<24,vt=16,St=32,oe=64,Jo=128,ct=512,zn=1024,Nn=2048,xt=4096,Yn=8192,Dt=16384,Ae=32768,$r=1<<25,ai=65536,so=1<<17,ws=1<<18,si=1<<19,vs=1<<20,Tt=1<<25,Pe=65536,_o=1<<21,ei=1<<22,ie=1<<23,ke=Symbol("$state"),bs=Symbol("attributes"),Xo=Symbol("class"),Qo=Symbol("style"),nr=Symbol("text"),ao=Symbol("form reset"),po=new class extends Error{name="StaleReactionError";message="The reaction that called `getAbortSignal()` was re-run or destroyed"};function $_(i){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function q_(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function j_(i,o,s){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Y_(i){throw new Error("https://svelte.dev/e/effect_in_teardown")}function J_(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function X_(i){throw new Error("https://svelte.dev/e/effect_orphan")}function Q_(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function nl(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function tl(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function el(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function il(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}const al=1,ol=2,ks=4,rl=8,sl=16,_l=1,ll=2,In=Symbol("uninitialized"),Ds="http://www.w3.org/1999/xhtml";function hl(){console.warn("https://svelte.dev/e/derived_inert")}function ul(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function dl(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Ss(i){return i===this.v}function cl(i,o){return i!=i?o==o:i!==o||i!==null&&typeof i=="object"||typeof i=="function"}function xs(i){return!cl(i,this.v)}let sa=!1,fl=!1;function pl(){sa=!0}let Pn=null;function oi(i){Pn=i}function Ps(i,o=!1,s){Pn={p:Pn,i:!1,c:null,e:null,s:i,x:null,r:en,l:sa&&!o?{s:null,u:null,$:[]}:null}}function Ls(i){var o=Pn,s=o.e;if(s!==null){o.e=null;for(var h of s)$s(h)}return o.i=!0,Pn=o.p,{}}function _a(){return!sa||Pn!==null&&Pn.l===null}let we=[];function Ts(){var i=we;we=[],Yo(i)}function ae(i){if(we.length===0&&!ea){var o=we;queueMicrotask(()=>{o===we&&Ts()})}we.push(i)}function ml(){for(;we.length>0;)Ts()}function As(i){var o=en;if(o===null)return on.f|=ie,i;if((o.f&Ae)===0&&(o.f&ii)===0)throw i;ee(i,o)}function ee(i,o){for(;o!==null;){if((o.f&Jo)!==0){if((o.f&Ae)===0)throw i;try{o.b.error(i);return}catch(s){i=s}}o=o.parent}throw i}const gl=-7169;function xn(i,o){i.f=i.f&gl|o}function lr(i){(i.f&ct)!==0||i.deps===null?xn(i,zn):xn(i,xt)}function Ms(i){if(i!==null)for(const o of i)(o.f&Gn)===0||(o.f&Pe)===0||(o.f^=Pe,Ms(o.deps))}function zs(i,o,s){(i.f&Nn)!==0?o.add(i):(i.f&xt)!==0&&s.add(i),Ms(i.deps),xn(i,zn)}let Ho=null,ni=null,J=null,tr=null,bt=null,er=null,ea=!1,Go=!1,ti=null,oo=null;var qr=0;let yl=1;class re{id=yl++;#t=!1;linked=!0;#s=null;#n=null;async_deriveds=new Map;current=new Map;previous=new Map;unblocked=new Set;#_=new Set;#e=new Set;#a=new Set;#i=0;#o=new Map;#d=null;#r=[];#f=[];#c=new Set;#l=new Set;#h=new Map;#u=new Set;is_fork=!1;#m=!1;#k(){if(this.is_fork)return!0;for(const h of this.#o.keys()){for(var o=h,s=!1;o.parent!==null;){if(this.#h.has(o)){s=!0;break}o=o.parent}if(!s)return!0}return!1}skip_effect(o){this.#h.has(o)||this.#h.set(o,{d:[],m:[]}),this.#u.delete(o)}unskip_effect(o,s=h=>this.schedule(h)){var h=this.#h.get(o);if(h){this.#h.delete(o);for(var l of h.d)xn(l,Nn),s(l);for(l of h.m)xn(l,xt),s(l)}this.#u.add(o)}#g(){if(this.#t=!0,qr++>1e3&&(this.#v(),vl()),!this.#k()){for(const d of this.#c)this.#l.delete(d),xn(d,Nn),this.schedule(d);for(const d of this.#l)xn(d,xt),this.schedule(d)}const o=this.#r;this.#r=[],this.apply();var s=ti=[],h=[],l=oo=[];for(const d of o)try{this.#D(d,s,h)}catch(y){throw Os(d),y}if(J=null,l.length>0){var u=re.ensure();for(const d of l)u.schedule(d)}if(ti=null,oo=null,this.#k()){this.#p(h),this.#p(s);for(const[d,y]of this.#h)Cs(d,y);l.length>0&&J.#g();return}const f=this.#b();if(f){f.#y(this);return}this.#c.clear(),this.#l.clear();for(const d of this.#_)d(this);this.#_.clear(),tr=this,jr(h),jr(s),tr=null,this.#d?.resolve();var m=J;if(this.linked&&this.#i===0&&this.#v(),this.#r.length>0){m===null&&(m=this,this.#w());const d=m;d.#r.push(...this.#r.filter(y=>!d.#r.includes(y)))}m!==null&&m.#g()}#D(o,s,h){o.f^=zn;for(var l=o.first;l!==null;){var u=l.f,f=(u&(St|oe))!==0,m=f&&(u&zn)!==0,d=m||(u&Yn)!==0||this.#h.has(l);if(!d&&l.fn!==null){f?l.f^=zn:(u&ii)!==0?s.push(l):_i(l)&&((u&vt)!==0&&this.#l.add(l),Te(l));var y=l.first;if(y!==null){l=y;continue}}for(;l!==null;){var k=l.next;if(k!==null){l=k;break}l=l.parent}}}#b(){for(var o=this.#s;o!==null;){if(!o.is_fork){for(const[s,[,h]]of this.current)if(o.current.has(s)&&!h)return o}o=o.#s}return null}#y(o){for(const[h,l]of o.current)!this.previous.has(h)&&o.previous.has(h)&&this.previous.set(h,o.previous.get(h)),this.current.set(h,l);for(const[h,l]of o.async_deriveds){const u=this.async_deriveds.get(h);u&&l.promise.then(u.resolve)}const s=h=>{var l=h.reactions;if(l!==null)for(const m of l){var u=m.f;if((u&Gn)!==0)s(m);else{var f=m;u&(ei|vt)&&!this.async_deriveds.has(f)&&(this.#l.delete(f),xn(f,Nn),this.schedule(f))}}};for(const h of this.current.keys())s(h);this.oncommit(()=>o.discard()),o.#v(),J=this,this.#g()}#p(o){for(var s=0;s<o.length;s+=1)zs(o[s],this.#c,this.#l)}capture(o,s,h=!1){o.v!==In&&!this.previous.has(o)&&this.previous.set(o,o.v),(o.f&ie)===0&&(this.current.set(o,[s,h]),bt?.set(o,s)),this.is_fork||(o.v=s)}activate(){J=this}deactivate(){J=null,bt=null}flush(){try{Go=!0,J=this,this.#g()}finally{qr=0,er=null,ti=null,oo=null,Go=!1,J=null,bt=null,De.clear()}}discard(){for(const o of this.#e)o(this);this.#e.clear(),this.#a.clear(),this.#v()}register_created_effect(o){this.#f.push(o)}#S(){this.#v();for(let k=Ho;k!==null;k=k.#n){var o=k.id<this.id,s=[];for(const[P,[D,E]]of this.current){if(k.current.has(P)){var h=k.current.get(P)[0];if(o&&D!==h)k.current.set(P,[D,E]);else continue}s.push(P)}if(o)for(const[P,D]of this.async_deriveds){const E=k.async_deriveds.get(P);E&&D.promise.then(E.resolve)}if(k.#t){var l=[...k.current.keys()].filter(P=>!this.current.has(P));if(l.length===0)o&&k.discard();else if(s.length>0){if(o)for(const P of this.#u)k.unskip_effect(P,D=>{(D.f&(vt|ei))!==0?k.schedule(D):k.#p([D])});k.activate();var u=new Set,f=new Map;for(var m of s)Es(m,l,u,f);f=new Map;var d=[...k.current.keys()].filter(P=>this.current.has(P)?this.current.get(P)[0]!==P.v:!0);if(d.length>0)for(const P of this.#f)(P.f&(Dt|Yn|so))===0&&hr(P,d,f)&&((P.f&(ei|vt))!==0?(xn(P,Nn),k.schedule(P)):k.#c.add(P));if(k.#r.length>0&&!k.#m){k.apply();for(var y of k.#r)k.#D(y,[],[]);k.#r=[]}k.deactivate()}}}}increment(o,s){if(this.#i+=1,o){let h=this.#o.get(s)??0;this.#o.set(s,h+1)}}decrement(o,s){if(this.#i-=1,o){let h=this.#o.get(s)??0;h===1?this.#o.delete(s):this.#o.set(s,h-1)}this.#m||(this.#m=!0,ae(()=>{this.#m=!1,this.linked&&this.flush()}))}transfer_effects(o,s){for(const h of o)this.#c.add(h);for(const h of s)this.#l.add(h);o.clear(),s.clear()}oncommit(o){this.#_.add(o)}ondiscard(o){this.#e.add(o)}on_fork_commit(o){this.#a.add(o)}run_fork_commit_callbacks(){for(const o of this.#a)o(this);this.#a.clear()}settled(){return(this.#d??=gs()).promise}static ensure(){if(J===null){const o=J=new re;o.#w(),!Go&&!ea&&ae(()=>{o.#t||o.flush()})}return J}apply(){{bt=null;return}}schedule(o){if(er=o,o.b?.is_pending&&(o.f&(ii|ra|ys))!==0&&(o.f&Ae)===0){o.b.defer_effect(o);return}for(var s=o;s.parent!==null;){s=s.parent;var h=s.f;if(ti!==null&&s===en&&(on===null||(on.f&Gn)===0))return;if((h&(oe|St))!==0){if((h&zn)===0)return;s.f^=zn}}this.#r.push(s)}#w(){ni===null?Ho=ni=this:(ni.#n=this,this.#s=ni),ni=this}#v(){var o=this.#s,s=this.#n;o===null?Ho=s:o.#n=s,s===null?ni=o:s.#s=o,this.linked=!1}}function wl(i){var o=ea;ea=!0;try{for(var s;;){if(ml(),J===null)return s;J.flush()}}finally{ea=o}}function vl(){try{Q_()}catch(i){ee(i,er)}}let Wt=null;function jr(i){var o=i.length;if(o!==0){for(var s=0;s<o;){var h=i[s++];if((h.f&(Dt|Yn))===0&&_i(h)&&(Wt=new Set,Te(h),h.deps===null&&h.first===null&&h.nodes===null&&h.teardown===null&&h.ac===null&&Ys(h),Wt?.size>0)){De.clear();for(const l of Wt){if((l.f&(Dt|Yn))!==0)continue;const u=[l];let f=l.parent;for(;f!==null;)Wt.has(f)&&(Wt.delete(f),u.push(f)),f=f.parent;for(let m=u.length-1;m>=0;m--){const d=u[m];(d.f&(Dt|Yn))===0&&Te(d)}}Wt.clear()}}Wt=null}}function Es(i,o,s,h){if(!s.has(i)&&(s.add(i),i.reactions!==null))for(const l of i.reactions){const u=l.f;(u&Gn)!==0?Es(l,o,s,h):(u&(ei|vt))!==0&&(u&Nn)===0&&hr(l,o,h)&&(xn(l,Nn),ur(l))}}function hr(i,o,s){const h=s.get(i);if(h!==void 0)return h;if(i.deps!==null)for(const l of i.deps){if(be.call(o,l))return!0;if((l.f&Gn)!==0&&hr(l,o,s))return s.set(l,!0),!0}return s.set(i,!1),!1}function ur(i){J.schedule(i)}function Cs(i,o){if(!((i.f&St)!==0&&(i.f&zn)!==0)){(i.f&Nn)!==0?o.d.push(i):(i.f&xt)!==0&&o.m.push(i),xn(i,zn);for(var s=i.first;s!==null;)Cs(s,o),s=s.next}}function Os(i){xn(i,zn);for(var o=i.first;o!==null;)Os(o),o=o.next}function bl(i){let o=0,s=Le(0),h;return()=>{pr()&&(p(s),ha(()=>(o===0&&(h=C(()=>i(()=>ia(s)))),o+=1,()=>{ae(()=>{o-=1,o===0&&(h?.(),h=void 0,ia(s))})})))}}var kl=ai|si;function Dl(i,o,s,h){new Sl(i,o,s,h)}class Sl{parent;is_pending=!1;transform_error;#t;#s=null;#n;#_;#e;#a=null;#i=null;#o=null;#d=null;#r=0;#f=0;#c=!1;#l=new Set;#h=new Set;#u=null;#m=bl(()=>(this.#u=Le(this.#r),()=>{this.#u=null}));constructor(o,s,h,l){this.#t=o,this.#n=s,this.#_=u=>{var f=en;f.b=this,f.f|=Jo,h(u)},this.parent=en.b,this.transform_error=l??this.parent?.transform_error??(u=>u),this.#e=go(()=>{this.#b()},kl)}#k(){try{this.#a=st(()=>this.#_(this.#t))}catch(o){this.error(o)}}#g(o){const s=this.#n.failed;s&&(this.#o=st(()=>{s(this.#t,()=>o,()=>()=>{})}))}#D(){const o=this.#n.pending;o&&(this.is_pending=!0,this.#i=st(()=>o(this.#t)),ae(()=>{var s=this.#d=document.createDocumentFragment(),h=At();s.append(h),this.#a=this.#p(()=>st(()=>this.#_(h))),this.#f===0&&(this.#t.before(s),this.#d=null,Se(this.#i,()=>{this.#i=null}),this.#y(J))}))}#b(){try{if(this.is_pending=this.has_pending_snippet(),this.#f=0,this.#r=0,this.#a=st(()=>{this.#_(this.#t)}),this.#f>0){var o=this.#d=document.createDocumentFragment();wr(this.#a,o);const s=this.#n.pending;this.#i=st(()=>s(this.#t))}else this.#y(J)}catch(s){this.error(s)}}#y(o){this.is_pending=!1,o.transfer_effects(this.#l,this.#h)}defer_effect(o){zs(o,this.#l,this.#h)}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!this.#n.pending}#p(o){var s=en,h=on,l=Pn;mt(this.#e),pt(this.#e),oi(this.#e.ctx);try{return re.ensure(),o()}catch(u){return As(u),null}finally{mt(s),pt(h),oi(l)}}#S(o,s){if(!this.has_pending_snippet()){this.parent&&this.parent.#S(o,s);return}this.#f+=o,this.#f===0&&(this.#y(s),this.#i&&Se(this.#i,()=>{this.#i=null}),this.#d&&(this.#t.before(this.#d),this.#d=null))}update_pending_count(o,s){this.#S(o,s),this.#r+=o,!(!this.#u||this.#c)&&(this.#c=!0,ae(()=>{this.#c=!1,this.#u&&ri(this.#u,this.#r)}))}get_effect_pending(){return this.#m(),p(this.#u)}error(o){if(!this.#n.onerror&&!this.#n.failed)throw o;J?.is_fork?(this.#a&&J.skip_effect(this.#a),this.#i&&J.skip_effect(this.#i),this.#o&&J.skip_effect(this.#o),J.on_fork_commit(()=>{this.#w(o)})):this.#w(o)}#w(o){this.#a&&(et(this.#a),this.#a=null),this.#i&&(et(this.#i),this.#i=null),this.#o&&(et(this.#o),this.#o=null);var s=this.#n.onerror;let h=this.#n.failed;var l=!1,u=!1;const f=()=>{if(l){dl();return}l=!0,u&&il(),this.#o!==null&&Se(this.#o,()=>{this.#o=null}),this.#p(()=>{this.#b()})},m=d=>{try{u=!0,s?.(d,f),u=!1}catch(y){ee(y,this.#e&&this.#e.parent)}h&&(this.#o=this.#p(()=>{try{return st(()=>{var y=en;y.b=this,y.f|=Jo,h(this.#t,()=>d,()=>f)})}catch(y){return ee(y,this.#e.parent),null}}))};ae(()=>{var d;try{d=this.transform_error(o)}catch(y){ee(y,this.#e&&this.#e.parent);return}d!==null&&typeof d=="object"&&typeof d.then=="function"?d.then(m,y=>ee(y,this.#e&&this.#e.parent)):m(d)})}}function xl(i,o,s,h){const l=_a()?dr:Zs;var u=i.filter(D=>!D.settled);if(s.length===0&&u.length===0){h(o.map(l));return}var f=en,m=Pl(),d=u.length===1?u[0].promise:u.length>1?Promise.all(u.map(D=>D.promise)):null;function y(D){if((f.f&Dt)===0){m();try{h(D)}catch(E){ee(E,f)}lo()}}var k=Is();if(s.length===0){d.then(()=>y(o.map(l))).finally(k);return}function P(){Promise.all(s.map(D=>Ll(D))).then(D=>y([...o.map(l),...D])).catch(D=>ee(D,f)).finally(k)}d?d.then(()=>{m(),P(),lo()}):P()}function Pl(){var i=en,o=on,s=Pn,h=J;return function(u=!0){mt(i),pt(o),oi(s),u&&(i.f&Dt)===0&&(h?.activate(),h?.apply())}}function lo(i=!0){mt(null),pt(null),oi(null),i&&J?.deactivate()}function Is(){var i=en,o=i.b,s=J,h=o.is_rendered();return o.update_pending_count(1,s),s.increment(h,i),()=>{o.update_pending_count(-1,s),s.decrement(h,i)}}function dr(i){var o=Gn|Nn;return en!==null&&(en.f|=si),{ctx:Pn,deps:null,effects:null,equals:Ss,f:o,fn:i,reactions:null,rv:0,v:In,wv:0,parent:en,ac:null}}const Ja=Symbol("obsolete");function Ll(i,o,s){let h=en;h===null&&q_();var l=void 0,u=Le(In),f=!on,m=new Set;return Fl(()=>{var d=en,y=gs();l=y.promise;try{Promise.resolve(i()).then(y.resolve,E=>{E!==po&&y.reject(E)}).finally(lo)}catch(E){y.reject(E),lo()}var k=J;if(f){if((d.f&Ae)!==0)var P=Is();if(h.b.is_rendered())k.async_deriveds.get(d)?.reject(Ja);else for(const E of m.values())E.reject(Ja);m.add(y),k.async_deriveds.set(d,y)}const D=(E,O=void 0)=>{P?.(),m.delete(y),O!==Ja&&(k.activate(),O?(u.f|=ie,ri(u,O)):((u.f&ie)!==0&&(u.f^=ie),ri(u,E)),k.deactivate())};y.promise.then(D,E=>D(null,E||"unknown"))}),mr(()=>{for(const d of m)d.reject(Ja)}),new Promise(d=>{function y(k){function P(){k===l?d(u):y(l)}k.then(P,P)}y(l)})}function Zs(i){const o=dr(i);return o.equals=xs,o}function Tl(i){var o=i.effects;if(o!==null){i.effects=null;for(var s=0;s<o.length;s+=1)et(o[s])}}function cr(i){var o,s=en,h=i.parent;if(!se&&h!==null&&i.v!==In&&(h.f&(Dt|Yn))!==0)return hl(),i.v;mt(h);try{i.f&=~Pe,Tl(i),o=e_(i)}finally{mt(s)}return o}function Rs(i){var o=cr(i);if(!i.equals(o)&&(i.wv=n_(),(!J?.is_fork||i.deps===null)&&(J!==null?(J.capture(i,o,!0),tr?.capture(i,o,!0)):i.v=o,i.deps===null))){xn(i,zn);return}se||(bt!==null?(pr()||J?.is_fork)&&bt.set(i,o):lr(i))}function Al(i){if(i.effects!==null)for(const o of i.effects)(o.teardown||o.ac)&&(o.teardown?.(),o.ac?.abort(po),o.fn!==null&&(o.teardown=V_),o.ac=null,oa(o,0),gr(o))}function Bs(i){if(i.effects!==null)for(const o of i.effects)o.teardown&&o.fn!==null&&Te(o)}let ho=new Set;const De=new Map;let Ns=!1;function Le(i,o){var s={f:0,v:i,reactions:null,equals:Ss,rv:0,wv:0};return s}function Yt(i,o){const s=Le(i);return Gl(s),s}function Kn(i,o=!1,s=!0){const h=Le(i);return o||(h.equals=xs),sa&&s&&Pn!==null&&Pn.l!==null&&(Pn.l.s??=[]).push(h),h}function nn(i,o,s=!1){on!==null&&(!kt||(on.f&so)!==0)&&_a()&&(on.f&(Gn|vt|ei|so))!==0&&(ft===null||!be.call(ft,i))&&el();let h=s?Xi(o):o;return ri(i,h,oo)}function ri(i,o,s=null){if(!i.equals(o)){De.set(i,se?o:i.v);var h=re.ensure();if(h.capture(i,o),(i.f&Gn)!==0){const l=i;(i.f&Nn)!==0&&cr(l),bt===null&&lr(l)}i.wv=n_(),Fs(i,Nn,s),_a()&&en!==null&&(en.f&zn)!==0&&(en.f&(St|oe))===0&&(dt===null?Kl([i]):dt.push(i)),!h.is_fork&&ho.size>0&&!Ns&&Ml()}return o}function Ml(){Ns=!1;for(const i of ho){(i.f&zn)!==0&&xn(i,xt);let o;try{o=_i(i)}catch{o=!0}o&&Te(i)}ho.clear()}function ia(i){nn(i,i.v+1)}function Fs(i,o,s){var h=i.reactions;if(h!==null)for(var l=_a(),u=h.length,f=0;f<u;f++){var m=h[f],d=m.f;if(!(!l&&m===en)){var y=(d&Nn)===0;if(y&&xn(m,o),(d&so)!==0)ho.add(m);else if((d&Gn)!==0){var k=m;bt?.delete(k),(d&Pe)===0&&(d&ct&&(en===null||(en.f&_o)===0)&&(m.f|=Pe),Fs(k,xt,s))}else if(y){var P=m;(d&vt)!==0&&Wt!==null&&Wt.add(P),s!==null?s.push(P):ur(P)}}}}function Xi(i){if(typeof i!="object"||i===null||ke in i)return i;const o=_r(i);if(o!==G_&&o!==K_)return i;var s=new Map,h=sr(i),l=Yt(0),u=xe,f=m=>{if(xe===u)return m();var d=on,y=xe;pt(null),ns(u);var k=m();return pt(d),ns(y),k};return h&&s.set("length",Yt(i.length)),new Proxy(i,{defineProperty(m,d,y){(!("value"in y)||y.configurable===!1||y.enumerable===!1||y.writable===!1)&&nl();var k=s.get(d);return k===void 0?f(()=>{var P=Yt(y.value);return s.set(d,P),P}):nn(k,y.value,!0),!0},deleteProperty(m,d){var y=s.get(d);if(y===void 0){if(d in m){const k=f(()=>Yt(In));s.set(d,k),ia(l)}}else nn(y,In),ia(l);return!0},get(m,d,y){if(d===ke)return i;var k=s.get(d),P=d in m;if(k===void 0&&(!P||ta(m,d)?.writable)&&(k=f(()=>{var E=Xi(P?m[d]:In),O=Yt(E);return O}),s.set(d,k)),k!==void 0){var D=p(k);return D===In?void 0:D}return Reflect.get(m,d,y)},getOwnPropertyDescriptor(m,d){var y=Reflect.getOwnPropertyDescriptor(m,d);if(y&&"value"in y){var k=s.get(d);k&&(y.value=p(k))}else if(y===void 0){var P=s.get(d),D=P?.v;if(P!==void 0&&D!==In)return{enumerable:!0,configurable:!0,value:D,writable:!0}}return y},has(m,d){if(d===ke)return!0;var y=s.get(d),k=y!==void 0&&y.v!==In||Reflect.has(m,d);if(y!==void 0||en!==null&&(!k||ta(m,d)?.writable)){y===void 0&&(y=f(()=>{var D=k?Xi(m[d]):In,E=Yt(D);return E}),s.set(d,y));var P=p(y);if(P===In)return!1}return k},set(m,d,y,k){var P=s.get(d),D=d in m;if(h&&d==="length")for(var E=y;E<P.v;E+=1){var O=s.get(E+"");O!==void 0?nn(O,In):E in m&&(O=f(()=>Yt(In)),s.set(E+"",O))}if(P===void 0)(!D||ta(m,d)?.writable)&&(P=f(()=>Yt(void 0)),nn(P,Xi(y)),s.set(d,P));else{D=P.v!==In;var Z=f(()=>Xi(y));nn(P,Z)}var z=Reflect.getOwnPropertyDescriptor(m,d);if(z?.set&&z.set.call(k,y),!D){if(h&&typeof d=="string"){var j=s.get("length"),pn=Number(d);Number.isInteger(pn)&&pn>=j.v&&nn(j,pn+1)}ia(l)}return!0},ownKeys(m){p(l);var d=Reflect.ownKeys(m).filter(P=>{var D=s.get(P);return D===void 0||D.v!==In});for(var[y,k]of s)k.v!==In&&!(y in m)&&d.push(y);return d},setPrototypeOf(){tl()}})}function Yr(i){try{if(i!==null&&typeof i=="object"&&ke in i)return i[ke]}catch{}return i}function zl(i,o){return Object.is(Yr(i),Yr(o))}var Jr,Ws,Hs,Gs,Ks;function El(){if(Jr===void 0){Jr=window,Ws=document,Hs=/Firefox/.test(navigator.userAgent);var i=Element.prototype,o=Node.prototype,s=Text.prototype;Gs=ta(o,"firstChild").get,Ks=ta(o,"nextSibling").get,Ur(i)&&(i[Xo]=void 0,i[bs]=null,i[Qo]=void 0,i.__e=void 0),Ur(s)&&(s[nr]=void 0)}}function At(i=""){return document.createTextNode(i)}function uo(i){return Gs.call(i)}function la(i){return Ks.call(i)}function S(i,o){return uo(i)}function ji(i,o=!1){{var s=uo(i);return s instanceof Comment&&s.data===""?la(s):s}}function T(i,o=1,s=!1){let h=i;for(;o--;)h=la(h);return h}function Cl(i){i.textContent=""}function Vs(){return!1}function Ol(i,o,s){return document.createElementNS(Ds,i,void 0)}let Xr=!1;function Il(){Xr||(Xr=!0,document.addEventListener("reset",i=>{Promise.resolve().then(()=>{if(!i.defaultPrevented)for(const o of i.target.elements)o[ao]?.()})},{capture:!0}))}function mo(i){var o=on,s=en;pt(null),mt(null);try{return i()}finally{pt(o),mt(s)}}function fr(i,o,s,h=s){i.addEventListener(o,()=>mo(s));const l=i[ao];l?i[ao]=()=>{l(),h(!0)}:i[ao]=()=>h(!0),Il()}function Us(i){en===null&&(on===null&&X_(),J_()),se&&Y_()}function Zl(i,o){var s=o.last;s===null?o.last=o.first=i:(s.next=i,i.prev=s,o.last=i)}function Mt(i,o){var s=en;s!==null&&(s.f&Yn)!==0&&(i|=Yn);var h={ctx:Pn,deps:null,nodes:null,f:i|Nn|ct,first:null,fn:o,last:null,next:null,parent:s,b:s&&s.b,prev:null,teardown:null,wv:0,ac:null};J?.register_created_effect(h);var l=h;if((i&ii)!==0)ti!==null?ti.push(h):re.ensure().schedule(h);else if(o!==null){try{Te(h)}catch(f){throw et(h),f}l.deps===null&&l.teardown===null&&l.nodes===null&&l.first===l.last&&(l.f&si)===0&&(l=l.first,(i&vt)!==0&&(i&ai)!==0&&l!==null&&(l.f|=ai))}if(l!==null&&(l.parent=s,s!==null&&Zl(l,s),on!==null&&(on.f&Gn)!==0&&(i&oe)===0)){var u=on;(u.effects??=[]).push(l)}return h}function pr(){return on!==null&&!kt}function mr(i){const o=Mt(ra,null);return xn(o,zn),o.teardown=i,o}function ir(i){Us();var o=en.f,s=!on&&(o&St)!==0&&(o&Ae)===0;if(s){var h=Pn;(h.e??=[]).push(i)}else return $s(i)}function $s(i){return Mt(ii|vs,i)}function Rl(i){return Us(),Mt(ra|vs,i)}function Bl(i){re.ensure();const o=Mt(oe|si,i);return(s={})=>new Promise(h=>{s.outro?Se(o,()=>{et(o),h(void 0)}):(et(o),h(void 0))})}function qs(i){return Mt(ii,i)}function Xa(i,o){var s=Pn,h={effect:null,ran:!1,deps:i};s.l.$.push(h),h.effect=ha(()=>{if(i(),!h.ran){h.ran=!0;var l=en;try{mt(l.parent),C(o)}finally{mt(l)}}})}function Nl(){var i=Pn;ha(()=>{for(var o of i.l.$){o.deps();var s=o.effect;(s.f&zn)!==0&&s.deps!==null&&xn(s,xt),_i(s)&&Te(s),o.ran=!1}})}function Fl(i){return Mt(ei|si,i)}function ha(i,o=0){return Mt(ra|o,i)}function wt(i,o=[],s=[],h=[]){xl(h,o,s,l=>{Mt(ra,()=>i(...l.map(p)))})}function go(i,o=0){var s=Mt(vt|o,i);return s}function st(i){return Mt(St|si,i)}function js(i){var o=i.teardown;if(o!==null){const s=se,h=on;Qr(!0),pt(null);try{o.call(null)}finally{Qr(s),pt(h)}}}function gr(i,o=!1){var s=i.first;for(i.first=i.last=null;s!==null;){const l=s.ac;l!==null&&mo(()=>{l.abort(po)});var h=s.next;(s.f&oe)!==0?s.parent=null:et(s,o),s=h}}function Wl(i){for(var o=i.first;o!==null;){var s=o.next;(o.f&St)===0&&et(o),o=s}}function et(i,o=!0){var s=!1;(o||(i.f&ws)!==0)&&i.nodes!==null&&i.nodes.end!==null&&(Hl(i.nodes.start,i.nodes.end),s=!0),xn(i,$r),gr(i,o&&!s),oa(i,0);var h=i.nodes&&i.nodes.t;if(h!==null)for(const u of h)u.stop();js(i),i.f^=$r,i.f|=Dt;var l=i.parent;l!==null&&l.first!==null&&Ys(i),i.next=i.prev=i.teardown=i.ctx=i.deps=i.fn=i.nodes=i.ac=i.b=null}function Hl(i,o){for(;i!==null;){var s=i===o?null:la(i);i.remove(),i=s}}function Ys(i){var o=i.parent,s=i.prev,h=i.next;s!==null&&(s.next=h),h!==null&&(h.prev=s),o!==null&&(o.first===i&&(o.first=h),o.last===i&&(o.last=s))}function Se(i,o,s=!0){var h=[];Js(i,h,!0);var l=()=>{s&&et(i),o&&o()},u=h.length;if(u>0){var f=()=>--u||l();for(var m of h)m.out(f)}else l()}function Js(i,o,s){if((i.f&Yn)===0){i.f^=Yn;var h=i.nodes&&i.nodes.t;if(h!==null)for(const m of h)(m.is_global||s)&&o.push(m);for(var l=i.first;l!==null;){var u=l.next;if((l.f&oe)===0){var f=(l.f&ai)!==0||(l.f&St)!==0&&(i.f&vt)!==0;Js(l,o,f?s:!1)}l=u}}}function yr(i){Xs(i,!0)}function Xs(i,o){if((i.f&Yn)!==0){i.f^=Yn,(i.f&zn)===0&&(xn(i,Nn),re.ensure().schedule(i));for(var s=i.first;s!==null;){var h=s.next,l=(s.f&ai)!==0||(s.f&St)!==0;Xs(s,l?o:!1),s=h}var u=i.nodes&&i.nodes.t;if(u!==null)for(const f of u)(f.is_global||o)&&f.in()}}function wr(i,o){if(i.nodes)for(var s=i.nodes.start,h=i.nodes.end;s!==null;){var l=s===h?null:la(s);o.append(s),s=l}}let ro=!1,se=!1;function Qr(i){se=i}let on=null,kt=!1;function pt(i){on=i}let en=null;function mt(i){en=i}let ft=null;function Gl(i){on!==null&&(ft===null?ft=[i]:ft.push(i))}let tt=null,rt=0,dt=null;function Kl(i){dt=i}let Qs=1,ve=0,xe=ve;function ns(i){xe=i}function n_(){return++Qs}function _i(i){var o=i.f;if((o&Nn)!==0)return!0;if(o&Gn&&(i.f&=~Pe),(o&xt)!==0){for(var s=i.deps,h=s.length,l=0;l<h;l++){var u=s[l];if(_i(u)&&Rs(u),u.wv>i.wv)return!0}(o&ct)!==0&&bt===null&&xn(i,zn)}return!1}function t_(i,o,s=!0){var h=i.reactions;if(h!==null&&!(ft!==null&&be.call(ft,i)))for(var l=0;l<h.length;l++){var u=h[l];(u.f&Gn)!==0?t_(u,o,!1):o===u&&(s?xn(u,Nn):(u.f&zn)!==0&&xn(u,xt),ur(u))}}function e_(i){var o=tt,s=rt,h=dt,l=on,u=ft,f=Pn,m=kt,d=xe,y=i.f;tt=null,rt=0,dt=null,on=(y&(St|oe))===0?i:null,ft=null,oi(i.ctx),kt=!1,xe=++ve,i.ac!==null&&(mo(()=>{i.ac.abort(po)}),i.ac=null);try{i.f|=_o;var k=i.fn,P=k();i.f|=Ae;var D=i.deps,E=J?.is_fork;if(tt!==null){var O;if(E||oa(i,rt),D!==null&&rt>0)for(D.length=rt+tt.length,O=0;O<tt.length;O++)D[rt+O]=tt[O];else i.deps=D=tt;if(pr()&&(i.f&ct)!==0)for(O=rt;O<D.length;O++)(D[O].reactions??=[]).push(i)}else!E&&D!==null&&rt<D.length&&(oa(i,rt),D.length=rt);if(_a()&&dt!==null&&!kt&&D!==null&&(i.f&(Gn|xt|Nn))===0)for(O=0;O<dt.length;O++)t_(dt[O],i);if(l!==null&&l!==i){if(ve++,l.deps!==null)for(let Z=0;Z<s;Z+=1)l.deps[Z].rv=ve;if(o!==null)for(const Z of o)Z.rv=ve;dt!==null&&(h===null?h=dt:h.push(...dt))}return(i.f&ie)!==0&&(i.f^=ie),P}catch(Z){return As(Z)}finally{i.f^=_o,tt=o,rt=s,dt=h,on=l,ft=u,oi(f),kt=m,xe=d}}function Vl(i,o){let s=o.reactions;if(s!==null){var h=W_.call(s,i);if(h!==-1){var l=s.length-1;l===0?s=o.reactions=null:(s[h]=s[l],s.pop())}}if(s===null&&(o.f&Gn)!==0&&(tt===null||!be.call(tt,o))){var u=o;(u.f&ct)!==0&&(u.f^=ct,u.f&=~Pe),u.v!==In&&lr(u),Al(u),oa(u,0)}}function oa(i,o){var s=i.deps;if(s!==null)for(var h=o;h<s.length;h++)Vl(i,s[h])}function Te(i){var o=i.f;if((o&Dt)===0){xn(i,zn);var s=en,h=ro;en=i,ro=!0;try{(o&(vt|ys))!==0?Wl(i):gr(i),js(i);var l=e_(i);i.teardown=typeof l=="function"?l:null,i.wv=Qs;var u;ps&&fl&&(i.f&Nn)!==0&&i.deps}finally{ro=h,en=s}}}async function Ul(){await Promise.resolve(),wl()}function p(i){var o=i.f,s=(o&Gn)!==0;if(on!==null&&!kt){var h=en!==null&&(en.f&Dt)!==0;if(!h&&(ft===null||!be.call(ft,i))){var l=on.deps;if((on.f&_o)!==0)i.rv<ve&&(i.rv=ve,tt===null&&l!==null&&l[rt]===i?rt++:tt===null?tt=[i]:tt.push(i));else{on.deps??=[],be.call(on.deps,i)||on.deps.push(i);var u=i.reactions;u===null?i.reactions=[on]:be.call(u,on)||u.push(on)}}}if(se&&De.has(i))return De.get(i);if(s){var f=i;if(se){var m=f.v;return((f.f&zn)===0&&f.reactions!==null||a_(f))&&(m=cr(f)),De.set(f,m),m}var d=(f.f&ct)===0&&!kt&&on!==null&&(ro||(on.f&ct)!==0),y=(f.f&Ae)===0;_i(f)&&(d&&(f.f|=ct),Rs(f)),d&&!y&&(Bs(f),i_(f))}if(bt?.has(i))return bt.get(i);if((i.f&ie)!==0)throw i.v;return i.v}function i_(i){if(i.f|=ct,i.deps!==null)for(const o of i.deps)(o.reactions??=[]).push(i),(o.f&Gn)!==0&&(o.f&ct)===0&&(Bs(o),i_(o))}function a_(i){if(i.v===In)return!0;if(i.deps===null)return!1;for(const o of i.deps)if(De.has(o)||(o.f&Gn)!==0&&a_(o))return!0;return!1}function C(i){var o=kt;try{return kt=!0,i()}finally{kt=o}}function un(i){if(!(typeof i!="object"||!i||i instanceof EventTarget)){if(ke in i)ar(i);else if(!Array.isArray(i))for(let o in i){const s=i[o];typeof s=="object"&&s&&ke in s&&ar(s)}}}function ar(i,o=new Set){if(typeof i=="object"&&i!==null&&!(i instanceof EventTarget)&&!o.has(i)){o.add(i),i instanceof Date&&i.getTime();for(let h in i)try{ar(i[h],o)}catch{}const s=_r(i);if(s!==Object.prototype&&s!==Array.prototype&&s!==Map.prototype&&s!==Set.prototype&&s!==Date.prototype){const h=ms(s);for(let l in h){const u=h[l].get;if(u)try{u.call(i)}catch{}}}}}const $l=["touchstart","touchmove"];function ql(i){return $l.includes(i)}const Qa=Symbol("events"),jl=new Set,ts=new Set;function Yl(i,o,s,h={}){function l(u){if(h.capture||or.call(o,u),!u.cancelBubble)return mo(()=>s?.call(this,u))}return i.startsWith("pointer")||i.startsWith("touch")||i==="wheel"?ae(()=>{o.addEventListener(i,l,h)}):o.addEventListener(i,l,h),l}function Jt(i,o,s,h,l){var u={capture:h,passive:l},f=Yl(i,o,s,u);(o===document.body||o===window||o===document||o instanceof HTMLMediaElement)&&mr(()=>{o.removeEventListener(i,f,u)})}let es=null;function or(i){var o=this,s=o.ownerDocument,h=i.type,l=i.composedPath?.()||[],u=l[0]||i.target;es=i;var f=0,m=es===i&&i[Qa];if(m){var d=l.indexOf(m);if(d!==-1&&(o===document||o===window)){i[Qa]=o;return}var y=l.indexOf(o);if(y===-1)return;d<=y&&(f=d)}if(u=l[f]||i.target,u!==o){H_(i,"currentTarget",{configurable:!0,get(){return u||s}});var k=on,P=en;pt(null),mt(null);try{for(var D,E=[];u!==null;){var O=u.assignedSlot||u.parentNode||u.host||null;try{var Z=u[Qa]?.[h];Z!=null&&(!u.disabled||i.target===u)&&Z.call(u,i)}catch(z){D?E.push(z):D=z}if(i.cancelBubble||O===o||O===null)break;u=O}if(D){for(let z of E)queueMicrotask(()=>{throw z});throw D}}finally{i[Qa]=o,delete i.currentTarget,pt(k),mt(P)}}}const Jl=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:i=>i});function Xl(i){return Jl?.createHTML(i)??i}function Ql(i){var o=Ol("template");return o.innerHTML=Xl(i.replaceAll("<!>","<!---->")),o.content}function co(i,o){var s=en;s.nodes===null&&(s.nodes={start:i,end:o,a:null,t:null})}function it(i,o){var s=(o&_l)!==0,h=(o&ll)!==0,l,u=!i.startsWith("<!>");return()=>{l===void 0&&(l=Ql(u?i:"<!>"+i),s||(l=uo(l)));var f=h||Hs?document.importNode(l,!0):l.cloneNode(!0);if(s){var m=uo(f),d=f.lastChild;co(m,d)}else co(f,f);return f}}function Xt(i=""){{var o=At(i+"");return co(o,o),o}}function nh(){var i=document.createDocumentFragment(),o=document.createComment(""),s=At();return i.append(o,s),co(o,s),i}function Sn(i,o){i!==null&&i.before(o)}function G(i,o){var s=o==null?"":typeof o=="object"?`${o}`:o;s!==(i[nr]??=i.nodeValue)&&(i[nr]=s,i.nodeValue=`${s}`)}function th(i,o){return eh(i,o)}const no=new Map;function eh(i,{target:o,anchor:s,props:h={},events:l,context:u,intro:f=!0,transformError:m}){El();var d=void 0,y=Bl(()=>{var k=s??o.appendChild(At());Dl(k,{pending:()=>{}},E=>{Ps({});var O=Pn;u&&(O.c=u),l&&(h.$$events=l),d=i(E,h)||{},Ls()},m);var P=new Set,D=E=>{for(var O=0;O<E.length;O++){var Z=E[O];if(!P.has(Z)){P.add(Z);var z=ql(Z);for(const X of[o,document]){var j=no.get(X);j===void 0&&(j=new Map,no.set(X,j));var pn=j.get(Z);pn===void 0?(X.addEventListener(Z,or,{passive:z}),j.set(Z,1)):j.set(Z,pn+1)}}}};return D(fo(jl)),ts.add(D),()=>{for(var E of P)for(const z of[o,document]){var O=no.get(z),Z=O.get(E);--Z==0?(z.removeEventListener(E,or),O.delete(E),O.size===0&&no.delete(z)):O.set(E,Z)}ts.delete(D),k!==s&&k.parentNode?.removeChild(k)}});return ih.set(d,y),d}let ih=new WeakMap;class ah{anchor;#t=new Map;#s=new Map;#n=new Map;#_=new Set;#e=!0;constructor(o,s=!0){this.anchor=o,this.#e=s}#a=o=>{if(this.#t.has(o)){var s=this.#t.get(o),h=this.#s.get(s);if(h)yr(h),this.#_.delete(s);else{var l=this.#n.get(s);l&&(this.#s.set(s,l.effect),this.#n.delete(s),l.fragment.lastChild.remove(),this.anchor.before(l.fragment),h=l.effect)}for(const[u,f]of this.#t){if(this.#t.delete(u),u===o)break;const m=this.#n.get(f);m&&(et(m.effect),this.#n.delete(f))}for(const[u,f]of this.#s){if(u===s||this.#_.has(u))continue;const m=()=>{if(Array.from(this.#t.values()).includes(u)){var y=document.createDocumentFragment();wr(f,y),y.append(At()),this.#n.set(u,{effect:f,fragment:y})}else et(f);this.#_.delete(u),this.#s.delete(u)};this.#e||!h?(this.#_.add(u),Se(f,m,!1)):m()}}};#i=o=>{this.#t.delete(o);const s=Array.from(this.#t.values());for(const[h,l]of this.#n)s.includes(h)||(et(l.effect),this.#n.delete(h))};ensure(o,s){var h=J,l=Vs();if(s&&!this.#s.has(o)&&!this.#n.has(o))if(l){var u=document.createDocumentFragment(),f=At();u.append(f),this.#n.set(o,{effect:st(()=>s(f)),fragment:u})}else this.#s.set(o,st(()=>s(this.anchor)));if(this.#t.set(h,o),l){for(const[m,d]of this.#s)m===o?h.unskip_effect(d):h.skip_effect(d);for(const[m,d]of this.#n)m===o?h.unskip_effect(d.effect):h.skip_effect(d.effect);h.oncommit(this.#a),h.ondiscard(this.#i)}else this.#a(h)}}function Qt(i,o,s=!1){var h=new ah(i),l=s?ai:0;function u(f,m){h.ensure(f,m)}go(()=>{var f=!1;o((m,d=0)=>{f=!0,u(d,m)}),f||u(-1,null)},l)}function to(i,o){return o}function oh(i,o,s){for(var h=[],l=o.length,u,f=o.length,m=0;m<l;m++){let P=o[m];Se(P,()=>{if(u){if(u.pending.delete(P),u.done.add(P),u.pending.size===0){var D=i.outrogroups;rr(i,fo(u.done)),D.delete(u),D.size===0&&(i.outrogroups=null)}}else f-=1},!1)}if(f===0){var d=h.length===0&&s!==null;if(d){var y=s,k=y.parentNode;Cl(k),k.append(y),i.items.clear()}rr(i,o,!d)}else u={pending:new Set(o),done:new Set},(i.outrogroups??=new Set).add(u)}function rr(i,o,s=!0){var h;if(i.pending.size>0){h=new Set;for(const f of i.pending.values())for(const m of f)h.add(i.items.get(m).e)}for(var l=0;l<o.length;l++){var u=o[l];if(h?.has(u)){u.f|=Tt;const f=document.createDocumentFragment();wr(u,f)}else et(o[l],s)}}var is;function eo(i,o,s,h,l,u=null){var f=i,m=new Map,d=(o&ks)!==0;if(d){var y=i;f=y.appendChild(At())}var k=null,P=Zs(()=>{var X=s();return sr(X)?X:X==null?[]:fo(X)}),D,E=new Map,O=!0;function Z(X){(pn.effect.f&Dt)===0&&(pn.pending.delete(X),pn.fallback=k,rh(pn,D,f,o,h),k!==null&&(D.length===0?(k.f&Tt)===0?yr(k):(k.f^=Tt,Qi(k,null,f)):Se(k,()=>{k=null})))}function z(X){pn.pending.delete(X)}var j=go(()=>{D=p(P);for(var X=D.length,fn=new Set,I=J,Fn=Vs(),wn=0;wn<X;wn+=1){var Un=D[wn],Jn=h(Un,wn),vn=O?null:m.get(Jn);vn?(vn.v&&ri(vn.v,Un),vn.i&&ri(vn.i,wn),Fn&&I.unskip_effect(vn.e)):(vn=sh(m,O?f:is??=At(),Un,Jn,wn,l,o,s),O||(vn.e.f|=Tt),m.set(Jn,vn)),fn.add(Jn)}if(X===0&&u&&!k&&(O?k=st(()=>u(f)):(k=st(()=>u(is??=At())),k.f|=Tt)),X>fn.size&&j_(),!O)if(E.set(I,fn),Fn){for(const[Tn,Zn]of m)fn.has(Tn)||I.skip_effect(Zn.e);I.oncommit(Z),I.ondiscard(z)}else Z(I);p(P)}),pn={effect:j,items:m,pending:E,outrogroups:null,fallback:k};O=!1}function Yi(i){for(;i!==null&&(i.f&St)===0;)i=i.next;return i}function rh(i,o,s,h,l){var u=(h&rl)!==0,f=o.length,m=i.items,d=Yi(i.effect.first),y,k=null,P,D=[],E=[],O,Z,z,j;if(u)for(j=0;j<f;j+=1)O=o[j],Z=l(O,j),z=m.get(Z).e,(z.f&Tt)===0&&(z.nodes?.a?.measure(),(P??=new Set).add(z));for(j=0;j<f;j+=1){if(O=o[j],Z=l(O,j),z=m.get(Z).e,i.outrogroups!==null)for(const vn of i.outrogroups)vn.pending.delete(z),vn.done.delete(z);if((z.f&Yn)!==0&&(yr(z),u&&(z.nodes?.a?.unfix(),(P??=new Set).delete(z))),(z.f&Tt)!==0)if(z.f^=Tt,z===d)Qi(z,null,s);else{var pn=k?k.next:d;z===i.effect.last&&(i.effect.last=z.prev),z.prev&&(z.prev.next=z.next),z.next&&(z.next.prev=z.prev),ne(i,k,z),ne(i,z,pn),Qi(z,pn,s),k=z,D=[],E=[],d=Yi(k.next);continue}if(z!==d){if(y!==void 0&&y.has(z)){if(D.length<E.length){var X=E[0],fn;k=X.prev;var I=D[0],Fn=D[D.length-1];for(fn=0;fn<D.length;fn+=1)Qi(D[fn],X,s);for(fn=0;fn<E.length;fn+=1)y.delete(E[fn]);ne(i,I.prev,Fn.next),ne(i,k,I),ne(i,Fn,X),d=X,k=Fn,j-=1,D=[],E=[]}else y.delete(z),Qi(z,d,s),ne(i,z.prev,z.next),ne(i,z,k===null?i.effect.first:k.next),ne(i,k,z),k=z;continue}for(D=[],E=[];d!==null&&d!==z;)(y??=new Set).add(d),E.push(d),d=Yi(d.next);if(d===null)continue}(z.f&Tt)===0&&D.push(z),k=z,d=Yi(z.next)}if(i.outrogroups!==null){for(const vn of i.outrogroups)vn.pending.size===0&&(rr(i,fo(vn.done)),i.outrogroups?.delete(vn));i.outrogroups.size===0&&(i.outrogroups=null)}if(d!==null||y!==void 0){var wn=[];if(y!==void 0)for(z of y)(z.f&Yn)===0&&wn.push(z);for(;d!==null;)(d.f&Yn)===0&&d!==i.fallback&&wn.push(d),d=Yi(d.next);var Un=wn.length;if(Un>0){var Jn=(h&ks)!==0&&f===0?s:null;if(u){for(j=0;j<Un;j+=1)wn[j].nodes?.a?.measure();for(j=0;j<Un;j+=1)wn[j].nodes?.a?.fix()}oh(i,wn,Jn)}}u&&ae(()=>{if(P!==void 0)for(z of P)z.nodes?.a?.apply()})}function sh(i,o,s,h,l,u,f,m){var d=(f&al)!==0?(f&sl)===0?Kn(s,!1,!1):Le(s):null,y=(f&ol)!==0?Le(l):null;return{v:d,i:y,e:st(()=>(u(o,d??s,y??l,m),()=>{i.delete(h)}))}}function Qi(i,o,s){if(i.nodes)for(var h=i.nodes.start,l=i.nodes.end,u=o&&(o.f&Tt)===0?o.nodes.start:s;h!==null;){var f=la(h);if(u.before(h),h===l)return;h=f}}function ne(i,o,s){o===null?i.effect.first=s:o.next=s,s===null?i.effect.last=o:s.prev=o}function _h(i,o){var s;s=document.head.appendChild(At()),go(()=>{var h=st(()=>o(s));h.f|=ws})}const as=[...` 	
\r\f \v\uFEFF`];function lh(i,o,s){var h=i==null?"":""+i;if(s){for(var l of Object.keys(s))if(s[l])h=h?h+" "+l:l;else if(h.length)for(var u=l.length,f=0;(f=h.indexOf(l,f))>=0;){var m=f+u;(f===0||as.includes(h[f-1]))&&(m===h.length||as.includes(h[m]))?h=(f===0?"":h.substring(0,f))+h.substring(m+1):f=m}}return h===""?null:h}function hh(i,o){return i==null?null:String(i)}function os(i,o,s,h,l,u){var f=i[Xo];if(f!==s||f===void 0){var m=lh(s,h,u);m==null?i.removeAttribute("class"):i.className=m,i[Xo]=s}else if(u&&l!==u)for(var d in u){var y=!!u[d];(l==null||y!==!!l[d])&&i.classList.toggle(d,y)}return u}function uh(i,o,s,h){var l=i[Qo];if(l!==o){var u=hh(o);u==null?i.removeAttribute("style"):i.style.cssText=u,i[Qo]=o}return h}function o_(i,o,s=!1){if(i.multiple){if(o==null)return;if(!sr(o))return ul();for(var h of i.options)h.selected=o.includes(aa(h));return}for(h of i.options){var l=aa(h);if(zl(l,o)){h.selected=!0;return}}(!s||o!==void 0)&&(i.selectedIndex=-1)}function dh(i){var o=new MutationObserver(()=>{o_(i,i.__value)});o.observe(i,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),mr(()=>{o.disconnect()})}function rs(i,o,s=o){var h=new WeakSet,l=!0;fr(i,"change",u=>{var f=u?"[selected]":":checked",m;if(i.multiple)m=[].map.call(i.querySelectorAll(f),aa);else{var d=i.querySelector(f)??i.querySelector("option:not([disabled])");m=d&&aa(d)}s(m),i.__value=m,J!==null&&h.add(J)}),qs(()=>{var u=o();if(i===document.activeElement){var f=J;if(h.has(f))return}if(o_(i,u,l),l&&u===void 0){var m=i.querySelector(":checked");m!==null&&(u=aa(m),s(u))}i.__value=u,l=!1}),dh(i)}function aa(i){return"__value"in i?i.__value:i.value}const ch=Symbol("is custom element"),fh=Symbol("is html");function ph(i,o,s,h){var l=mh(i);l[o]!==(l[o]=s)&&(s==null?i.removeAttribute(o):typeof s!="string"&&gh(i).includes(o)?i[o]=s:i.setAttribute(o,s))}function mh(i){return i[bs]??={[ch]:i.nodeName.includes("-"),[fh]:i.namespaceURI===Ds}}var ss=new Map;function gh(i){var o=i.getAttribute("is")||i.nodeName,s=ss.get(o);if(s)return s;ss.set(o,s=[]);for(var h,l=i,u=Element.prototype;u!==l;){h=ms(l);for(var f in h)h[f].set&&f!=="innerHTML"&&f!=="textContent"&&f!=="innerText"&&s.push(f);l=_r(l)}return s}function _s(i,o,s=o){var h=new WeakSet;fr(i,"input",async l=>{var u=l?i.defaultValue:i.value;if(u=Ko(i)?Vo(u):u,s(u),J!==null&&h.add(J),await Ul(),u!==(u=o())){var f=i.selectionStart,m=i.selectionEnd,d=i.value.length;if(i.value=u??"",m!==null){var y=i.value.length;f===m&&m===d&&y>d?(i.selectionStart=y,i.selectionEnd=y):(i.selectionStart=f,i.selectionEnd=Math.min(m,y))}}}),C(o)==null&&i.value&&(s(Ko(i)?Vo(i.value):i.value),J!==null&&h.add(J)),ha(()=>{var l=o();if(i===document.activeElement){var u=J;if(h.has(u))return}Ko(i)&&l===Vo(i.value)||i.type==="date"&&!l&&!i.value||l!==i.value&&(i.value=l??"")})}function yh(i,o,s=o){fr(i,"change",h=>{var l=h?i.defaultChecked:i.checked;s(l)}),C(o)==null&&s(i.checked),ha(()=>{var h=o();i.checked=!!h})}function Ko(i){var o=i.type;return o==="number"||o==="range"}function Vo(i){return i===""?null:+i}function wh(i=!1){const o=Pn,s=o.l.u;if(!s)return;let h=()=>un(o.s);if(i){let l=0,u={};const f=dr(()=>{let m=!1;const d=o.s;for(const y in d)d[y]!==u[y]&&(u[y]=d[y],m=!0);return m&&l++,l});h=()=>p(f)}s.b.length&&Rl(()=>{ls(o,h),Yo(s.b)}),ir(()=>{const l=C(()=>s.m.map(U_));return()=>{for(const u of l)typeof u=="function"&&u()}}),s.a.length&&ir(()=>{ls(o,h),Yo(s.a)})}function ls(i,o){if(i.l.s)for(const s of i.l.s)p(s);o()}function vh(i){Pn===null&&$_(),sa&&Pn.l!==null?bh(Pn).m.push(i):ir(()=>{const o=C(i);if(typeof o=="function")return o})}function bh(i){var o=i.l;return o.u??={a:[],b:[],m:[]}}const kh="5";typeof window<"u"&&((window.__svelte??={}).v??=new Set).add(kh);pl();function Dh(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var na={exports:{}};var Sh=na.exports,hs;function xh(){return hs||(hs=1,(function(i,o){(function(s,h){h(o)})(Sh,(function(s){var h="1.9.4";function l(n){var t,e,a,r;for(e=1,a=arguments.length;e<a;e++){r=arguments[e];for(t in r)n[t]=r[t]}return n}var u=Object.create||(function(){function n(){}return function(t){return n.prototype=t,new n}})();function f(n,t){var e=Array.prototype.slice;if(n.bind)return n.bind.apply(n,e.call(arguments,1));var a=e.call(arguments,2);return function(){return n.apply(t,a.length?a.concat(e.call(arguments)):arguments)}}var m=0;function d(n){return"_leaflet_id"in n||(n._leaflet_id=++m),n._leaflet_id}function y(n,t,e){var a,r,_,c;return c=function(){a=!1,r&&(_.apply(e,r),r=!1)},_=function(){a?r=arguments:(n.apply(e,arguments),setTimeout(c,t),a=!0)},_}function k(n,t,e){var a=t[1],r=t[0],_=a-r;return n===a&&e?n:((n-r)%_+_)%_+r}function P(){return!1}function D(n,t){if(t===!1)return n;var e=Math.pow(10,t===void 0?6:t);return Math.round(n*e)/e}function E(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function O(n){return E(n).split(/\s+/)}function Z(n,t){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?u(n.options):{});for(var e in t)n.options[e]=t[e];return n.options}function z(n,t,e){var a=[];for(var r in n)a.push(encodeURIComponent(e?r.toUpperCase():r)+"="+encodeURIComponent(n[r]));return(!t||t.indexOf("?")===-1?"?":"&")+a.join("&")}var j=/\{ *([\w_ -]+) *\}/g;function pn(n,t){return n.replace(j,function(e,a){var r=t[a];if(r===void 0)throw new Error("No value provided for variable "+e);return typeof r=="function"&&(r=r(t)),r})}var X=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function fn(n,t){for(var e=0;e<n.length;e++)if(n[e]===t)return e;return-1}var I="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Fn(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var wn=0;function Un(n){var t=+new Date,e=Math.max(0,16-(t-wn));return wn=t+e,window.setTimeout(n,e)}var Jn=window.requestAnimationFrame||Fn("RequestAnimationFrame")||Un,vn=window.cancelAnimationFrame||Fn("CancelAnimationFrame")||Fn("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function Tn(n,t,e){if(e&&Jn===Un)n.call(t);else return Jn.call(window,f(n,t))}function Zn(n){n&&vn.call(window,n)}var Me={__proto__:null,extend:l,create:u,bind:f,get lastId(){return m},stamp:d,throttle:y,wrapNum:k,falseFn:P,formatNum:D,trim:E,splitWords:O,setOptions:Z,getParamString:z,template:pn,isArray:X,indexOf:fn,emptyImageUrl:I,requestFn:Jn,cancelFn:vn,requestAnimFrame:Tn,cancelAnimFrame:Zn};function at(){}at.extend=function(n){var t=function(){Z(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},e=t.__super__=this.prototype,a=u(e);a.constructor=t,t.prototype=a;for(var r in this)Object.prototype.hasOwnProperty.call(this,r)&&r!=="prototype"&&r!=="__super__"&&(t[r]=this[r]);return n.statics&&l(t,n.statics),n.includes&&(ze(n.includes),l.apply(null,[a].concat(n.includes))),l(a,n),delete a.statics,delete a.includes,a.options&&(a.options=e.options?u(e.options):{},l(a.options,n.options)),a._initHooks=[],a.callInitHooks=function(){if(!this._initHooksCalled){e.callInitHooks&&e.callInitHooks.call(this),this._initHooksCalled=!0;for(var _=0,c=a._initHooks.length;_<c;_++)a._initHooks[_].call(this)}},t},at.include=function(n){var t=this.prototype.options;return l(this.prototype,n),n.options&&(this.prototype.options=t,this.mergeOptions(n.options)),this},at.mergeOptions=function(n){return l(this.prototype.options,n),this},at.addInitHook=function(n){var t=Array.prototype.slice.call(arguments,1),e=typeof n=="function"?n:function(){this[n].apply(this,t)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(e),this};function ze(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=X(n)?n:[n];for(var t=0;t<n.length;t++)n[t]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var Wn={on:function(n,t,e){if(typeof n=="object")for(var a in n)this._on(a,n[a],t);else{n=O(n);for(var r=0,_=n.length;r<_;r++)this._on(n[r],t,e)}return this},off:function(n,t,e){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var a in n)this._off(a,n[a],t);else{n=O(n);for(var r=arguments.length===1,_=0,c=n.length;_<c;_++)r?this._off(n[_]):this._off(n[_],t,e)}return this},_on:function(n,t,e,a){if(typeof t!="function"){console.warn("wrong listener type: "+typeof t);return}if(this._listens(n,t,e)===!1){e===this&&(e=void 0);var r={fn:t,ctx:e};a&&(r.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(r)}},_off:function(n,t,e){var a,r,_;if(this._events&&(a=this._events[n],!!a)){if(arguments.length===1){if(this._firingCount)for(r=0,_=a.length;r<_;r++)a[r].fn=P;delete this._events[n];return}if(typeof t!="function"){console.warn("wrong listener type: "+typeof t);return}var c=this._listens(n,t,e);if(c!==!1){var g=a[c];this._firingCount&&(g.fn=P,this._events[n]=a=a.slice()),a.splice(c,1)}}},fire:function(n,t,e){if(!this.listens(n,e))return this;var a=l({},t,{type:n,target:this,sourceTarget:t&&t.sourceTarget||this});if(this._events){var r=this._events[n];if(r){this._firingCount=this._firingCount+1||1;for(var _=0,c=r.length;_<c;_++){var g=r[_],v=g.fn;g.once&&this.off(n,v,g.ctx),v.call(g.ctx||this,a)}this._firingCount--}}return e&&this._propagateEvent(a),this},listens:function(n,t,e,a){typeof n!="string"&&console.warn('"string" type argument expected');var r=t;typeof t!="function"&&(a=!!t,r=void 0,e=void 0);var _=this._events&&this._events[n];if(_&&_.length&&this._listens(n,r,e)!==!1)return!0;if(a){for(var c in this._eventParents)if(this._eventParents[c].listens(n,t,e,a))return!0}return!1},_listens:function(n,t,e){if(!this._events)return!1;var a=this._events[n]||[];if(!t)return!!a.length;e===this&&(e=void 0);for(var r=0,_=a.length;r<_;r++)if(a[r].fn===t&&a[r].ctx===e)return r;return!1},once:function(n,t,e){if(typeof n=="object")for(var a in n)this._on(a,n[a],t,!0);else{n=O(n);for(var r=0,_=n.length;r<_;r++)this._on(n[r],t,e,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[d(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[d(n)],this},_propagateEvent:function(n){for(var t in this._eventParents)this._eventParents[t].fire(n.type,l({layer:n.target,propagatedFrom:n.target},n),!0)}};Wn.addEventListener=Wn.on,Wn.removeEventListener=Wn.clearAllEventListeners=Wn.off,Wn.addOneTimeEventListener=Wn.once,Wn.fireEvent=Wn.fire,Wn.hasEventListeners=Wn.listens;var _t=at.extend(Wn);function U(n,t,e){this.x=e?Math.round(n):n,this.y=e?Math.round(t):t}var li=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};U.prototype={clone:function(){return new U(this.x,this.y)},add:function(n){return this.clone()._add(K(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(K(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new U(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new U(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=li(this.x),this.y=li(this.y),this},distanceTo:function(n){n=K(n);var t=n.x-this.x,e=n.y-this.y;return Math.sqrt(t*t+e*e)},equals:function(n){return n=K(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=K(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+D(this.x)+", "+D(this.y)+")"}};function K(n,t,e){return n instanceof U?n:X(n)?new U(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new U(n.x,n.y):new U(n,t,e)}function mn(n,t){if(n)for(var e=t?[n,t]:n,a=0,r=e.length;a<r;a++)this.extend(e[a])}mn.prototype={extend:function(n){var t,e;if(!n)return this;if(n instanceof U||typeof n[0]=="number"||"x"in n)t=e=K(n);else if(n=Rn(n),t=n.min,e=n.max,!t||!e)return this;return!this.min&&!this.max?(this.min=t.clone(),this.max=e.clone()):(this.min.x=Math.min(t.x,this.min.x),this.max.x=Math.max(e.x,this.max.x),this.min.y=Math.min(t.y,this.min.y),this.max.y=Math.max(e.y,this.max.y)),this},getCenter:function(n){return K((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return K(this.min.x,this.max.y)},getTopRight:function(){return K(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var t,e;return typeof n[0]=="number"||n instanceof U?n=K(n):n=Rn(n),n instanceof mn?(t=n.min,e=n.max):t=e=n,t.x>=this.min.x&&e.x<=this.max.x&&t.y>=this.min.y&&e.y<=this.max.y},intersects:function(n){n=Rn(n);var t=this.min,e=this.max,a=n.min,r=n.max,_=r.x>=t.x&&a.x<=e.x,c=r.y>=t.y&&a.y<=e.y;return _&&c},overlaps:function(n){n=Rn(n);var t=this.min,e=this.max,a=n.min,r=n.max,_=r.x>t.x&&a.x<e.x,c=r.y>t.y&&a.y<e.y;return _&&c},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var t=this.min,e=this.max,a=Math.abs(t.x-e.x)*n,r=Math.abs(t.y-e.y)*n;return Rn(K(t.x-a,t.y-r),K(e.x+a,e.y+r))},equals:function(n){return n?(n=Rn(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function Rn(n,t){return!n||n instanceof mn?n:new mn(n,t)}function En(n,t){if(n)for(var e=t?[n,t]:n,a=0,r=e.length;a<r;a++)this.extend(e[a])}En.prototype={extend:function(n){var t=this._southWest,e=this._northEast,a,r;if(n instanceof _n)a=n,r=n;else if(n instanceof En){if(a=n._southWest,r=n._northEast,!a||!r)return this}else return n?this.extend(tn(n)||bn(n)):this;return!t&&!e?(this._southWest=new _n(a.lat,a.lng),this._northEast=new _n(r.lat,r.lng)):(t.lat=Math.min(a.lat,t.lat),t.lng=Math.min(a.lng,t.lng),e.lat=Math.max(r.lat,e.lat),e.lng=Math.max(r.lng,e.lng)),this},pad:function(n){var t=this._southWest,e=this._northEast,a=Math.abs(t.lat-e.lat)*n,r=Math.abs(t.lng-e.lng)*n;return new En(new _n(t.lat-a,t.lng-r),new _n(e.lat+a,e.lng+r))},getCenter:function(){return new _n((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new _n(this.getNorth(),this.getWest())},getSouthEast:function(){return new _n(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof _n||"lat"in n?n=tn(n):n=bn(n);var t=this._southWest,e=this._northEast,a,r;return n instanceof En?(a=n.getSouthWest(),r=n.getNorthEast()):a=r=n,a.lat>=t.lat&&r.lat<=e.lat&&a.lng>=t.lng&&r.lng<=e.lng},intersects:function(n){n=bn(n);var t=this._southWest,e=this._northEast,a=n.getSouthWest(),r=n.getNorthEast(),_=r.lat>=t.lat&&a.lat<=e.lat,c=r.lng>=t.lng&&a.lng<=e.lng;return _&&c},overlaps:function(n){n=bn(n);var t=this._southWest,e=this._northEast,a=n.getSouthWest(),r=n.getNorthEast(),_=r.lat>t.lat&&a.lat<e.lat,c=r.lng>t.lng&&a.lng<e.lng;return _&&c},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,t){return n?(n=bn(n),this._southWest.equals(n.getSouthWest(),t)&&this._northEast.equals(n.getNorthEast(),t)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function bn(n,t){return n instanceof En?n:new En(n,t)}function _n(n,t,e){if(isNaN(n)||isNaN(t))throw new Error("Invalid LatLng object: ("+n+", "+t+")");this.lat=+n,this.lng=+t,e!==void 0&&(this.alt=+e)}_n.prototype={equals:function(n,t){if(!n)return!1;n=tn(n);var e=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return e<=(t===void 0?1e-9:t)},toString:function(n){return"LatLng("+D(this.lat,n)+", "+D(this.lng,n)+")"},distanceTo:function(n){return Pt.distance(this,tn(n))},wrap:function(){return Pt.wrapLatLng(this)},toBounds:function(n){var t=180*n/40075017,e=t/Math.cos(Math.PI/180*this.lat);return bn([this.lat-t,this.lng-e],[this.lat+t,this.lng+e])},clone:function(){return new _n(this.lat,this.lng,this.alt)}};function tn(n,t,e){return n instanceof _n?n:X(n)&&typeof n[0]!="object"?n.length===3?new _n(n[0],n[1],n[2]):n.length===2?new _n(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new _n(n.lat,"lng"in n?n.lng:n.lon,n.alt):t===void 0?null:new _n(n,t,e)}var $n={latLngToPoint:function(n,t){var e=this.projection.project(n),a=this.scale(t);return this.transformation._transform(e,a)},pointToLatLng:function(n,t){var e=this.scale(t),a=this.transformation.untransform(n,e);return this.projection.unproject(a)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var t=this.projection.bounds,e=this.scale(n),a=this.transformation.transform(t.min,e),r=this.transformation.transform(t.max,e);return new mn(a,r)},infinite:!1,wrapLatLng:function(n){var t=this.wrapLng?k(n.lng,this.wrapLng,!0):n.lng,e=this.wrapLat?k(n.lat,this.wrapLat,!0):n.lat,a=n.alt;return new _n(e,t,a)},wrapLatLngBounds:function(n){var t=n.getCenter(),e=this.wrapLatLng(t),a=t.lat-e.lat,r=t.lng-e.lng;if(a===0&&r===0)return n;var _=n.getSouthWest(),c=n.getNorthEast(),g=new _n(_.lat-a,_.lng-r),v=new _n(c.lat-a,c.lng-r);return new En(g,v)}},Pt=l({},$n,{wrapLng:[-180,180],R:6371e3,distance:function(n,t){var e=Math.PI/180,a=n.lat*e,r=t.lat*e,_=Math.sin((t.lat-n.lat)*e/2),c=Math.sin((t.lng-n.lng)*e/2),g=_*_+Math.cos(a)*Math.cos(r)*c*c,v=2*Math.atan2(Math.sqrt(g),Math.sqrt(1-g));return this.R*v}}),hi=6378137,ui={R:hi,MAX_LATITUDE:85.0511287798,project:function(n){var t=Math.PI/180,e=this.MAX_LATITUDE,a=Math.max(Math.min(e,n.lat),-e),r=Math.sin(a*t);return new U(this.R*n.lng*t,this.R*Math.log((1+r)/(1-r))/2)},unproject:function(n){var t=180/Math.PI;return new _n((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*t,n.x*t/this.R)},bounds:(function(){var n=hi*Math.PI;return new mn([-n,-n],[n,n])})()};function di(n,t,e,a){if(X(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=t,this._c=e,this._d=a}di.prototype={transform:function(n,t){return this._transform(n.clone(),t)},_transform:function(n,t){return t=t||1,n.x=t*(this._a*n.x+this._b),n.y=t*(this._c*n.y+this._d),n},untransform:function(n,t){return t=t||1,new U((n.x/t-this._b)/this._a,(n.y/t-this._d)/this._c)}};function Ht(n,t,e,a){return new di(n,t,e,a)}var Ee=l({},Pt,{code:"EPSG:3857",projection:ui,transformation:(function(){var n=.5/(Math.PI*ui.R);return Ht(n,.5,-n,.5)})()}),yo=l({},Ee,{code:"EPSG:900913"});function ci(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function fi(n,t){var e="",a,r,_,c,g,v;for(a=0,_=n.length;a<_;a++){for(g=n[a],r=0,c=g.length;r<c;r++)v=g[r],e+=(r?"L":"M")+v.x+" "+v.y;e+=t?R.svg?"z":"x":""}return e||"M0 0"}var Ce=document.documentElement.style,zt="ActiveXObject"in window,pi=zt&&!document.addEventListener,ua="msLaunchUri"in navigator&&!("documentMode"in document),mi=lt("webkit"),da=lt("android"),gi=lt("android 2")||lt("android 3"),yi=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),wi=da&&lt("Google")&&yi<537&&!("AudioNode"in window),vi=!!window.opera,ca=!ua&&lt("chrome"),bi=lt("gecko")&&!mi&&!vi&&!zt,fa=!ca&&lt("safari"),pa=lt("phantom"),ma="OTransition"in Ce,ga=navigator.platform.indexOf("Win")===0,ki=zt&&"transition"in Ce,_e="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!gi,Oe="MozPerspective"in Ce,ya=!window.L_DISABLE_3D&&(ki||_e||Oe)&&!ma&&!pa,le=typeof orientation<"u"||lt("mobile"),wa=le&&mi,wo=le&&_e,va=!window.PointerEvent&&window.MSPointerEvent,Di=!!(window.PointerEvent||va),Si="ontouchstart"in window||!!window.TouchEvent,ba=!window.L_NO_TOUCH&&(Si||Di),ka=le&&vi,vo=le&&bi,Da=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,bo=(function(){var n=!1;try{var t=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",P,t),window.removeEventListener("testPassiveEventSupport",P,t)}catch{}return n})(),Sa=(function(){return!!document.createElement("canvas").getContext})(),Ie=!!(document.createElementNS&&ci("svg").createSVGRect),ko=!!Ie&&(function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Do=!Ie&&(function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var t=n.firstChild;return t.style.behavior="url(#default#VML)",t&&typeof t.adj=="object"}catch{return!1}})(),xa=navigator.platform.indexOf("Mac")===0,So=navigator.platform.indexOf("Linux")===0;function lt(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var R={ie:zt,ielt9:pi,edge:ua,webkit:mi,android:da,android23:gi,androidStock:wi,opera:vi,chrome:ca,gecko:bi,safari:fa,phantom:pa,opera12:ma,win:ga,ie3d:ki,webkit3d:_e,gecko3d:Oe,any3d:ya,mobile:le,mobileWebkit:wa,mobileWebkit3d:wo,msPointer:va,pointer:Di,touch:ba,touchNative:Si,mobileOpera:ka,mobileGecko:vo,retina:Da,passiveEvents:bo,canvas:Sa,svg:Ie,vml:Do,inlineSvg:ko,mac:xa,linux:So},Pa=R.msPointer?"MSPointerDown":"pointerdown",La=R.msPointer?"MSPointerMove":"pointermove",Ta=R.msPointer?"MSPointerUp":"pointerup",Aa=R.msPointer?"MSPointerCancel":"pointercancel",xi={touchstart:Pa,touchmove:La,touchend:Ta,touchcancel:Aa},Pi={touchstart:Ea,touchmove:Ze,touchend:Ze,touchcancel:Ze},Gt={},Li=!1;function xo(n,t,e){return t==="touchstart"&&Lo(),Pi[t]?(e=Pi[t].bind(this,e),n.addEventListener(xi[t],e,!1),e):(console.warn("wrong event specified:",t),P)}function Ti(n,t,e){if(!xi[t]){console.warn("wrong event specified:",t);return}n.removeEventListener(xi[t],e,!1)}function Po(n){Gt[n.pointerId]=n}function Ma(n){Gt[n.pointerId]&&(Gt[n.pointerId]=n)}function za(n){delete Gt[n.pointerId]}function Lo(){Li||(document.addEventListener(Pa,Po,!0),document.addEventListener(La,Ma,!0),document.addEventListener(Ta,za,!0),document.addEventListener(Aa,za,!0),Li=!0)}function Ze(n,t){if(t.pointerType!==(t.MSPOINTER_TYPE_MOUSE||"mouse")){t.touches=[];for(var e in Gt)t.touches.push(Gt[e]);t.changedTouches=[t],n(t)}}function Ea(n,t){t.MSPOINTER_TYPE_TOUCH&&t.pointerType===t.MSPOINTER_TYPE_TOUCH&&Cn(t),Ze(n,t)}function To(n){var t={},e,a;for(a in n)e=n[a],t[a]=e&&e.bind?e.bind(n):e;return n=t,t.type="dblclick",t.detail=2,t.isTrusted=!1,t._simulated=!0,t}var Ao=200;function Mo(n,t){n.addEventListener("dblclick",t);var e=0,a;function r(_){if(_.detail!==1){a=_.detail;return}if(!(_.pointerType==="mouse"||_.sourceCapabilities&&!_.sourceCapabilities.firesTouchEvents)){var c=Ra(_);if(!(c.some(function(v){return v instanceof HTMLLabelElement&&v.attributes.for})&&!c.some(function(v){return v instanceof HTMLInputElement||v instanceof HTMLSelectElement}))){var g=Date.now();g-e<=Ao?(a++,a===2&&t(To(_))):a=1,e=g}}}return n.addEventListener("click",r),{dblclick:t,simDblclick:r}}function zo(n,t){n.removeEventListener("dblclick",t.dblclick),n.removeEventListener("click",t.simDblclick)}var Ai=Ne(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),he=Ne(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Ca=he==="webkitTransition"||he==="OTransition"?he+"End":"transitionend";function Mi(n){return typeof n=="string"?document.getElementById(n):n}function Kt(n,t){var e=n.style[t]||n.currentStyle&&n.currentStyle[t];if((!e||e==="auto")&&document.defaultView){var a=document.defaultView.getComputedStyle(n,null);e=a?a[t]:null}return e==="auto"?null:e}function an(n,t,e){var a=document.createElement(n);return a.className=t||"",e&&e.appendChild(a),a}function gn(n){var t=n.parentNode;t&&t.removeChild(n)}function Re(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function Vt(n){var t=n.parentNode;t&&t.lastChild!==n&&t.appendChild(n)}function Ut(n){var t=n.parentNode;t&&t.firstChild!==n&&t.insertBefore(n,t.firstChild)}function zi(n,t){if(n.classList!==void 0)return n.classList.contains(t);var e=Be(n);return e.length>0&&new RegExp("(^|\\s)"+t+"(\\s|$)").test(e)}function q(n,t){if(n.classList!==void 0)for(var e=O(t),a=0,r=e.length;a<r;a++)n.classList.add(e[a]);else if(!zi(n,t)){var _=Be(n);Ei(n,(_?_+" ":"")+t)}}function yn(n,t){n.classList!==void 0?n.classList.remove(t):Ei(n,E((" "+Be(n)+" ").replace(" "+t+" "," ")))}function Ei(n,t){n.className.baseVal===void 0?n.className=t:n.className.baseVal=t}function Be(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function Xn(n,t){"opacity"in n.style?n.style.opacity=t:"filter"in n.style&&Oa(n,t)}function Oa(n,t){var e=!1,a="DXImageTransform.Microsoft.Alpha";try{e=n.filters.item(a)}catch{if(t===1)return}t=Math.round(t*100),e?(e.Enabled=t!==100,e.Opacity=t):n.style.filter+=" progid:"+a+"(opacity="+t+")"}function Ne(n){for(var t=document.documentElement.style,e=0;e<n.length;e++)if(n[e]in t)return n[e];return!1}function Et(n,t,e){var a=t||new U(0,0);n.style[Ai]=(R.ie3d?"translate("+a.x+"px,"+a.y+"px)":"translate3d("+a.x+"px,"+a.y+"px,0)")+(e?" scale("+e+")":"")}function kn(n,t){n._leaflet_pos=t,R.any3d?Et(n,t):(n.style.left=t.x+"px",n.style.top=t.y+"px")}function Ct(n){return n._leaflet_pos||new U(0,0)}var ue,$t,Ci;if("onselectstart"in document)ue=function(){V(window,"selectstart",Cn)},$t=function(){dn(window,"selectstart",Cn)};else{var de=Ne(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);ue=function(){if(de){var n=document.documentElement.style;Ci=n[de],n[de]="none"}},$t=function(){de&&(document.documentElement.style[de]=Ci,Ci=void 0)}}function Oi(){V(window,"dragstart",Cn)}function Ii(){dn(window,"dragstart",Cn)}var Fe,We;function He(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(Ge(),Fe=n,We=n.style.outlineStyle,n.style.outlineStyle="none",V(window,"keydown",Ge))}function Ge(){Fe&&(Fe.style.outlineStyle=We,Fe=void 0,We=void 0,dn(window,"keydown",Ge))}function Ia(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function Zi(n){var t=n.getBoundingClientRect();return{x:t.width/n.offsetWidth||1,y:t.height/n.offsetHeight||1,boundingClientRect:t}}var Eo={__proto__:null,TRANSFORM:Ai,TRANSITION:he,TRANSITION_END:Ca,get:Mi,getStyle:Kt,create:an,remove:gn,empty:Re,toFront:Vt,toBack:Ut,hasClass:zi,addClass:q,removeClass:yn,setClass:Ei,getClass:Be,setOpacity:Xn,testProp:Ne,setTransform:Et,setPosition:kn,getPosition:Ct,get disableTextSelection(){return ue},get enableTextSelection(){return $t},disableImageDrag:Oi,enableImageDrag:Ii,preventOutline:He,restoreOutline:Ge,getSizedParentNode:Ia,getScale:Zi};function V(n,t,e,a){if(t&&typeof t=="object")for(var r in t)Bi(n,r,t[r],e);else{t=O(t);for(var _=0,c=t.length;_<c;_++)Bi(n,t[_],e,a)}return this}var ht="_leaflet_events";function dn(n,t,e,a){if(arguments.length===1)Za(n),delete n[ht];else if(t&&typeof t=="object")for(var r in t)Ni(n,r,t[r],e);else if(t=O(t),arguments.length===2)Za(n,function(g){return fn(t,g)!==-1});else for(var _=0,c=t.length;_<c;_++)Ni(n,t[_],e,a);return this}function Za(n,t){for(var e in n[ht]){var a=e.split(/\d/)[0];(!t||t(a))&&Ni(n,a,null,null,e)}}var Ri={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Bi(n,t,e,a){var r=t+d(e)+(a?"_"+d(a):"");if(n[ht]&&n[ht][r])return this;var _=function(g){return e.call(a||n,g||window.event)},c=_;!R.touchNative&&R.pointer&&t.indexOf("touch")===0?_=xo(n,t,_):R.touch&&t==="dblclick"?_=Mo(n,_):"addEventListener"in n?t==="touchstart"||t==="touchmove"||t==="wheel"||t==="mousewheel"?n.addEventListener(Ri[t]||t,_,R.passiveEvents?{passive:!1}:!1):t==="mouseenter"||t==="mouseleave"?(_=function(g){g=g||window.event,Fi(n,g)&&c(g)},n.addEventListener(Ri[t],_,!1)):n.addEventListener(t,c,!1):n.attachEvent("on"+t,_),n[ht]=n[ht]||{},n[ht][r]=_}function Ni(n,t,e,a,r){r=r||t+d(e)+(a?"_"+d(a):"");var _=n[ht]&&n[ht][r];if(!_)return this;!R.touchNative&&R.pointer&&t.indexOf("touch")===0?Ti(n,t,_):R.touch&&t==="dblclick"?zo(n,_):"removeEventListener"in n?n.removeEventListener(Ri[t]||t,_,!1):n.detachEvent("on"+t,_),n[ht][r]=null}function Ot(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function Ke(n){return Bi(n,"wheel",Ot),this}function ce(n){return V(n,"mousedown touchstart dblclick contextmenu",Ot),n._leaflet_disable_click=!0,this}function Cn(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function It(n){return Cn(n),Ot(n),this}function Ra(n){if(n.composedPath)return n.composedPath();for(var t=[],e=n.target;e;)t.push(e),e=e.parentNode;return t}function Ba(n,t){if(!t)return new U(n.clientX,n.clientY);var e=Zi(t),a=e.boundingClientRect;return new U((n.clientX-a.left)/e.x-t.clientLeft,(n.clientY-a.top)/e.y-t.clientTop)}var Co=R.linux&&R.chrome?window.devicePixelRatio:R.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Na(n){return R.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/Co:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function Fi(n,t){var e=t.relatedTarget;if(!e)return!0;try{for(;e&&e!==n;)e=e.parentNode}catch{return!1}return e!==n}var Oo={__proto__:null,on:V,off:dn,stopPropagation:Ot,disableScrollPropagation:Ke,disableClickPropagation:ce,preventDefault:Cn,stop:It,getPropagationPath:Ra,getMousePosition:Ba,getWheelDelta:Na,isExternalTarget:Fi,addListener:V,removeListener:dn},b=_t.extend({run:function(n,t,e,a){this.stop(),this._el=n,this._inProgress=!0,this._duration=e||.25,this._easeOutPower=1/Math.max(a||.5,.2),this._startPos=Ct(n),this._offset=t.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=Tn(this._animate,this),this._step()},_step:function(n){var t=+new Date-this._startTime,e=this._duration*1e3;t<e?this._runFrame(this._easeOut(t/e),n):(this._runFrame(1),this._complete())},_runFrame:function(n,t){var e=this._startPos.add(this._offset.multiplyBy(n));t&&e._round(),kn(this._el,e),this.fire("step")},_complete:function(){Zn(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),w=_t.extend({options:{crs:Ee,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,t){t=Z(this,t),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=f(this._onResize,this),this._initEvents(),t.maxBounds&&this.setMaxBounds(t.maxBounds),t.zoom!==void 0&&(this._zoom=this._limitZoom(t.zoom)),t.center&&t.zoom!==void 0&&this.setView(tn(t.center),t.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=he&&R.any3d&&!R.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),V(this._proxy,Ca,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,t,e){if(t=t===void 0?this._zoom:this._limitZoom(t),n=this._limitCenter(tn(n),t,this.options.maxBounds),e=e||{},this._stop(),this._loaded&&!e.reset&&e!==!0){e.animate!==void 0&&(e.zoom=l({animate:e.animate},e.zoom),e.pan=l({animate:e.animate,duration:e.duration},e.pan));var a=this._zoom!==t?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,t,e.zoom):this._tryAnimatedPan(n,e.pan);if(a)return clearTimeout(this._sizeTimer),this}return this._resetView(n,t,e.pan&&e.pan.noMoveStart),this},setZoom:function(n,t){return this._loaded?this.setView(this.getCenter(),n,{zoom:t}):(this._zoom=n,this)},zoomIn:function(n,t){return n=n||(R.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,t)},zoomOut:function(n,t){return n=n||(R.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,t)},setZoomAround:function(n,t,e){var a=this.getZoomScale(t),r=this.getSize().divideBy(2),_=n instanceof U?n:this.latLngToContainerPoint(n),c=_.subtract(r).multiplyBy(1-1/a),g=this.containerPointToLatLng(r.add(c));return this.setView(g,t,{zoom:e})},_getBoundsCenterZoom:function(n,t){t=t||{},n=n.getBounds?n.getBounds():bn(n);var e=K(t.paddingTopLeft||t.padding||[0,0]),a=K(t.paddingBottomRight||t.padding||[0,0]),r=this.getBoundsZoom(n,!1,e.add(a));if(r=typeof t.maxZoom=="number"?Math.min(t.maxZoom,r):r,r===1/0)return{center:n.getCenter(),zoom:r};var _=a.subtract(e).divideBy(2),c=this.project(n.getSouthWest(),r),g=this.project(n.getNorthEast(),r),v=this.unproject(c.add(g).divideBy(2).add(_),r);return{center:v,zoom:r}},fitBounds:function(n,t){if(n=bn(n),!n.isValid())throw new Error("Bounds are not valid.");var e=this._getBoundsCenterZoom(n,t);return this.setView(e.center,e.zoom,t)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,t){return this.setView(n,this._zoom,{pan:t})},panBy:function(n,t){if(n=K(n).round(),t=t||{},!n.x&&!n.y)return this.fire("moveend");if(t.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new b,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),t.noMoveStart||this.fire("movestart"),t.animate!==!1){q(this._mapPane,"leaflet-pan-anim");var e=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,e,t.duration||.25,t.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,t,e){if(e=e||{},e.animate===!1||!R.any3d)return this.setView(n,t,e);this._stop();var a=this.project(this.getCenter()),r=this.project(n),_=this.getSize(),c=this._zoom;n=tn(n),t=t===void 0?c:t;var g=Math.max(_.x,_.y),v=g*this.getZoomScale(c,t),x=r.distanceTo(a)||1,M=1.42,W=M*M;function Q(Mn){var Ya=Mn?-1:1,R_=Mn?v:g,B_=v*v-g*g+Ya*W*W*x*x,N_=2*R_*W*x,Wo=B_/N_,Vr=Math.sqrt(Wo*Wo+1)-Wo,F_=Vr<1e-9?-18:Math.log(Vr);return F_}function jn(Mn){return(Math.exp(Mn)-Math.exp(-Mn))/2}function Bn(Mn){return(Math.exp(Mn)+Math.exp(-Mn))/2}function ut(Mn){return jn(Mn)/Bn(Mn)}var nt=Q(0);function Qe(Mn){return g*(Bn(nt)/Bn(nt+M*Mn))}function C_(Mn){return g*(Bn(nt)*ut(nt+M*Mn)-jn(nt))/W}function O_(Mn){return 1-Math.pow(1-Mn,1.5)}var I_=Date.now(),Gr=(Q(1)-nt)/M,Z_=e.duration?1e3*e.duration:1e3*Gr*.8;function Kr(){var Mn=(Date.now()-I_)/Z_,Ya=O_(Mn)*Gr;Mn<=1?(this._flyToFrame=Tn(Kr,this),this._move(this.unproject(a.add(r.subtract(a).multiplyBy(C_(Ya)/x)),c),this.getScaleZoom(g/Qe(Ya),c),{flyTo:!0})):this._move(n,t)._moveEnd(!0)}return this._moveStart(!0,e.noMoveStart),Kr.call(this),this},flyToBounds:function(n,t){var e=this._getBoundsCenterZoom(n,t);return this.flyTo(e.center,e.zoom,t)},setMaxBounds:function(n){return n=bn(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var t=this.options.minZoom;return this.options.minZoom=n,this._loaded&&t!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var t=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&t!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,t){this._enforcingBounds=!0;var e=this.getCenter(),a=this._limitCenter(e,this._zoom,bn(n));return e.equals(a)||this.panTo(a,t),this._enforcingBounds=!1,this},panInside:function(n,t){t=t||{};var e=K(t.paddingTopLeft||t.padding||[0,0]),a=K(t.paddingBottomRight||t.padding||[0,0]),r=this.project(this.getCenter()),_=this.project(n),c=this.getPixelBounds(),g=Rn([c.min.add(e),c.max.subtract(a)]),v=g.getSize();if(!g.contains(_)){this._enforcingBounds=!0;var x=_.subtract(g.getCenter()),M=g.extend(_).getSize().subtract(v);r.x+=x.x<0?-M.x:M.x,r.y+=x.y<0?-M.y:M.y,this.panTo(this.unproject(r),t),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=l({animate:!1,pan:!0},n===!0?{animate:!0}:n);var t=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var e=this.getSize(),a=t.divideBy(2).round(),r=e.divideBy(2).round(),_=a.subtract(r);return!_.x&&!_.y?this:(n.animate&&n.pan?this.panBy(_):(n.pan&&this._rawPanBy(_),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(f(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:t,newSize:e}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=l({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var t=f(this._handleGeolocationResponse,this),e=f(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(t,e,n):navigator.geolocation.getCurrentPosition(t,e,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var t=n.code,e=n.message||(t===1?"permission denied":t===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:t,message:"Geolocation error: "+e+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var t=n.coords.latitude,e=n.coords.longitude,a=new _n(t,e),r=a.toBounds(n.coords.accuracy*2),_=this._locateOptions;if(_.setView){var c=this.getBoundsZoom(r);this.setView(a,_.maxZoom?Math.min(c,_.maxZoom):c)}var g={latlng:a,bounds:r,timestamp:n.timestamp};for(var v in n.coords)typeof n.coords[v]=="number"&&(g[v]=n.coords[v]);this.fire("locationfound",g)}},addHandler:function(n,t){if(!t)return this;var e=this[n]=new t(this);return this._handlers.push(e),this.options[n]&&e.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),gn(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(Zn(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)gn(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,t){var e="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),a=an("div",e,t||this._mapPane);return n&&(this._panes[n]=a),a},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),t=this.unproject(n.getBottomLeft()),e=this.unproject(n.getTopRight());return new En(t,e)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,t,e){n=bn(n),e=K(e||[0,0]);var a=this.getZoom()||0,r=this.getMinZoom(),_=this.getMaxZoom(),c=n.getNorthWest(),g=n.getSouthEast(),v=this.getSize().subtract(e),x=Rn(this.project(g,a),this.project(c,a)).getSize(),M=R.any3d?this.options.zoomSnap:1,W=v.x/x.x,Q=v.y/x.y,jn=t?Math.max(W,Q):Math.min(W,Q);return a=this.getScaleZoom(jn,a),M&&(a=Math.round(a/(M/100))*(M/100),a=t?Math.ceil(a/M)*M:Math.floor(a/M)*M),Math.max(r,Math.min(_,a))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new U(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,t){var e=this._getTopLeftPoint(n,t);return new mn(e,e.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,t){var e=this.options.crs;return t=t===void 0?this._zoom:t,e.scale(n)/e.scale(t)},getScaleZoom:function(n,t){var e=this.options.crs;t=t===void 0?this._zoom:t;var a=e.zoom(n*e.scale(t));return isNaN(a)?1/0:a},project:function(n,t){return t=t===void 0?this._zoom:t,this.options.crs.latLngToPoint(tn(n),t)},unproject:function(n,t){return t=t===void 0?this._zoom:t,this.options.crs.pointToLatLng(K(n),t)},layerPointToLatLng:function(n){var t=K(n).add(this.getPixelOrigin());return this.unproject(t)},latLngToLayerPoint:function(n){var t=this.project(tn(n))._round();return t._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(tn(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(bn(n))},distance:function(n,t){return this.options.crs.distance(tn(n),tn(t))},containerPointToLayerPoint:function(n){return K(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return K(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var t=this.containerPointToLayerPoint(K(n));return this.layerPointToLatLng(t)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(tn(n)))},mouseEventToContainerPoint:function(n){return Ba(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var t=this._container=Mi(n);if(t){if(t._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");V(t,"scroll",this._onScroll,this),this._containerId=d(t)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&R.any3d,q(n,"leaflet-container"+(R.touch?" leaflet-touch":"")+(R.retina?" leaflet-retina":"")+(R.ielt9?" leaflet-oldie":"")+(R.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var t=Kt(n,"position");t!=="absolute"&&t!=="relative"&&t!=="fixed"&&t!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),kn(this._mapPane,new U(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(q(n.markerPane,"leaflet-zoom-hide"),q(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,t,e){kn(this._mapPane,new U(0,0));var a=!this._loaded;this._loaded=!0,t=this._limitZoom(t),this.fire("viewprereset");var r=this._zoom!==t;this._moveStart(r,e)._move(n,t)._moveEnd(r),this.fire("viewreset"),a&&this.fire("load")},_moveStart:function(n,t){return n&&this.fire("zoomstart"),t||this.fire("movestart"),this},_move:function(n,t,e,a){t===void 0&&(t=this._zoom);var r=this._zoom!==t;return this._zoom=t,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),a?e&&e.pinch&&this.fire("zoom",e):((r||e&&e.pinch)&&this.fire("zoom",e),this.fire("move",e)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return Zn(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){kn(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[d(this._container)]=this;var t=n?dn:V;t(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&t(window,"resize",this._onResize,this),R.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){Zn(this._resizeRequest),this._resizeRequest=Tn(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,t){for(var e=[],a,r=t==="mouseout"||t==="mouseover",_=n.target||n.srcElement,c=!1;_;){if(a=this._targets[d(_)],a&&(t==="click"||t==="preclick")&&this._draggableMoved(a)){c=!0;break}if(a&&a.listens(t,!0)&&(r&&!Fi(_,n)||(e.push(a),r))||_===this._container)break;_=_.parentNode}return!e.length&&!c&&!r&&this.listens(t,!0)&&(e=[this]),e},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var t=n.target||n.srcElement;if(!(!this._loaded||t._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(t))){var e=n.type;e==="mousedown"&&He(t),this._fireDOMEvent(n,e)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,t,e){if(n.type==="click"){var a=l({},n);a.type="preclick",this._fireDOMEvent(a,a.type,e)}var r=this._findEventTargets(n,t);if(e){for(var _=[],c=0;c<e.length;c++)e[c].listens(t,!0)&&_.push(e[c]);r=_.concat(r)}if(r.length){t==="contextmenu"&&Cn(n);var g=r[0],v={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var x=g.getLatLng&&(!g._radius||g._radius<=10);v.containerPoint=x?this.latLngToContainerPoint(g.getLatLng()):this.mouseEventToContainerPoint(n),v.layerPoint=this.containerPointToLayerPoint(v.containerPoint),v.latlng=x?g.getLatLng():this.layerPointToLatLng(v.layerPoint)}for(c=0;c<r.length;c++)if(r[c].fire(t,v,!0),v.originalEvent._stopped||r[c].options.bubblingMouseEvents===!1&&fn(this._mouseEvents,t)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,t=this._handlers.length;n<t;n++)this._handlers[n].disable()},whenReady:function(n,t){return this._loaded?n.call(t||this,{target:this}):this.on("load",n,t),this},_getMapPanePos:function(){return Ct(this._mapPane)||new U(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,t){var e=n&&t!==void 0?this._getNewPixelOrigin(n,t):this.getPixelOrigin();return e.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,t){var e=this.getSize()._divideBy(2);return this.project(n,t)._subtract(e)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,t,e){var a=this._getNewPixelOrigin(e,t);return this.project(n,t)._subtract(a)},_latLngBoundsToNewLayerBounds:function(n,t,e){var a=this._getNewPixelOrigin(e,t);return Rn([this.project(n.getSouthWest(),t)._subtract(a),this.project(n.getNorthWest(),t)._subtract(a),this.project(n.getSouthEast(),t)._subtract(a),this.project(n.getNorthEast(),t)._subtract(a)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,t,e){if(!e)return n;var a=this.project(n,t),r=this.getSize().divideBy(2),_=new mn(a.subtract(r),a.add(r)),c=this._getBoundsOffset(_,e,t);return Math.abs(c.x)<=1&&Math.abs(c.y)<=1?n:this.unproject(a.add(c),t)},_limitOffset:function(n,t){if(!t)return n;var e=this.getPixelBounds(),a=new mn(e.min.add(n),e.max.add(n));return n.add(this._getBoundsOffset(a,t))},_getBoundsOffset:function(n,t,e){var a=Rn(this.project(t.getNorthEast(),e),this.project(t.getSouthWest(),e)),r=a.min.subtract(n.min),_=a.max.subtract(n.max),c=this._rebound(r.x,-_.x),g=this._rebound(r.y,-_.y);return new U(c,g)},_rebound:function(n,t){return n+t>0?Math.round(n-t)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(t))},_limitZoom:function(n){var t=this.getMinZoom(),e=this.getMaxZoom(),a=R.any3d?this.options.zoomSnap:1;return a&&(n=Math.round(n/a)*a),Math.max(t,Math.min(e,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){yn(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,t){var e=this._getCenterOffset(n)._trunc();return(t&&t.animate)!==!0&&!this.getSize().contains(e)?!1:(this.panBy(e,t),!0)},_createAnimProxy:function(){var n=this._proxy=an("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(t){var e=Ai,a=this._proxy.style[e];Et(this._proxy,this.project(t.center,t.zoom),this.getZoomScale(t.zoom,1)),a===this._proxy.style[e]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){gn(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),t=this.getZoom();Et(this._proxy,this.project(n,t),this.getZoomScale(t,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,t,e){if(this._animatingZoom)return!0;if(e=e||{},!this._zoomAnimated||e.animate===!1||this._nothingToAnimate()||Math.abs(t-this._zoom)>this.options.zoomAnimationThreshold)return!1;var a=this.getZoomScale(t),r=this._getCenterOffset(n)._divideBy(1-1/a);return e.animate!==!0&&!this.getSize().contains(r)?!1:(Tn(function(){this._moveStart(!0,e.noMoveStart||!1)._animateZoom(n,t,!0)},this),!0)},_animateZoom:function(n,t,e,a){this._mapPane&&(e&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=t,q(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:t,noUpdate:a}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(f(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&yn(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function B(n,t){return new w(n,t)}var $=at.extend({options:{position:"topright"},initialize:function(n){Z(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var t=this._map;return t&&t.removeControl(this),this.options.position=n,t&&t.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var t=this._container=this.onAdd(n),e=this.getPosition(),a=n._controlCorners[e];return q(t,"leaflet-control"),e.indexOf("bottom")!==-1?a.insertBefore(t,a.firstChild):a.appendChild(t),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(gn(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),A=function(n){return new $(n)};w.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},t="leaflet-",e=this._controlContainer=an("div",t+"control-container",this._container);function a(r,_){var c=t+r+" "+t+_;n[r+_]=an("div",c,e)}a("top","left"),a("top","right"),a("bottom","left"),a("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)gn(this._controlCorners[n]);gn(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var F=$.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,t,e,a){return e<a?-1:a<e?1:0}},initialize:function(n,t,e){Z(this,e),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var a in n)this._addLayer(n[a],a);for(a in t)this._addLayer(t[a],a,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return $.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,t){return this._addLayer(n,t),this._map?this._update():this},addOverlay:function(n,t){return this._addLayer(n,t,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var t=this._getLayer(d(n));return t&&this._layers.splice(this._layers.indexOf(t),1),this._map?this._update():this},expand:function(){q(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(q(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):yn(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return yn(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",t=this._container=an("div",n),e=this.options.collapsed;t.setAttribute("aria-haspopup",!0),ce(t),Ke(t);var a=this._section=an("section",n+"-list");e&&(this._map.on("click",this.collapse,this),V(t,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var r=this._layersLink=an("a",n+"-toggle",t);r.href="#",r.title="Layers",r.setAttribute("role","button"),V(r,{keydown:function(_){_.keyCode===13&&this._expandSafely()},click:function(_){Cn(_),this._expandSafely()}},this),e||this.expand(),this._baseLayersList=an("div",n+"-base",a),this._separator=an("div",n+"-separator",a),this._overlaysList=an("div",n+"-overlays",a),t.appendChild(a)},_getLayer:function(n){for(var t=0;t<this._layers.length;t++)if(this._layers[t]&&d(this._layers[t].layer)===n)return this._layers[t]},_addLayer:function(n,t,e){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:t,overlay:e}),this.options.sortLayers&&this._layers.sort(f(function(a,r){return this.options.sortFunction(a.layer,r.layer,a.name,r.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Re(this._baseLayersList),Re(this._overlaysList),this._layerControlInputs=[];var n,t,e,a,r=0;for(e=0;e<this._layers.length;e++)a=this._layers[e],this._addItem(a),t=t||a.overlay,n=n||!a.overlay,r+=a.overlay?0:1;return this.options.hideSingleBase&&(n=n&&r>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=t&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var t=this._getLayer(d(n.target)),e=t.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;e&&this._map.fire(e,t)},_createRadioElement:function(n,t){var e='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(t?' checked="checked"':"")+"/>",a=document.createElement("div");return a.innerHTML=e,a.firstChild},_addItem:function(n){var t=document.createElement("label"),e=this._map.hasLayer(n.layer),a;n.overlay?(a=document.createElement("input"),a.type="checkbox",a.className="leaflet-control-layers-selector",a.defaultChecked=e):a=this._createRadioElement("leaflet-base-layers_"+d(this),e),this._layerControlInputs.push(a),a.layerId=d(n.layer),V(a,"click",this._onInputClick,this);var r=document.createElement("span");r.innerHTML=" "+n.name;var _=document.createElement("span");t.appendChild(_),_.appendChild(a),_.appendChild(r);var c=n.overlay?this._overlaysList:this._baseLayersList;return c.appendChild(t),this._checkDisabledLayers(),t},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,t,e,a=[],r=[];this._handlingClick=!0;for(var _=n.length-1;_>=0;_--)t=n[_],e=this._getLayer(t.layerId).layer,t.checked?a.push(e):t.checked||r.push(e);for(_=0;_<r.length;_++)this._map.hasLayer(r[_])&&this._map.removeLayer(r[_]);for(_=0;_<a.length;_++)this._map.hasLayer(a[_])||this._map.addLayer(a[_]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,t,e,a=this._map.getZoom(),r=n.length-1;r>=0;r--)t=n[r],e=this._getLayer(t.layerId).layer,t.disabled=e.options.minZoom!==void 0&&a<e.options.minZoom||e.options.maxZoom!==void 0&&a>e.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,V(n,"click",Cn),this.expand();var t=this;setTimeout(function(){dn(n,"click",Cn),t._preventClick=!1})}}),cn=function(n,t,e){return new F(n,t,e)},ln=$.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var t="leaflet-control-zoom",e=an("div",t+" leaflet-bar"),a=this.options;return this._zoomInButton=this._createButton(a.zoomInText,a.zoomInTitle,t+"-in",e,this._zoomIn),this._zoomOutButton=this._createButton(a.zoomOutText,a.zoomOutTitle,t+"-out",e,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),e},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,t,e,a,r){var _=an("a",e,a);return _.innerHTML=n,_.href="#",_.title=t,_.setAttribute("role","button"),_.setAttribute("aria-label",t),ce(_),V(_,"click",It),V(_,"click",r,this),V(_,"click",this._refocusOnMap,this),_},_updateDisabled:function(){var n=this._map,t="leaflet-disabled";yn(this._zoomInButton,t),yn(this._zoomOutButton,t),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(q(this._zoomOutButton,t),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(q(this._zoomInButton,t),this._zoomInButton.setAttribute("aria-disabled","true"))}});w.mergeOptions({zoomControl:!0}),w.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new ln,this.addControl(this.zoomControl))});var Dn=function(n){return new ln(n)},Ln=$.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var t="leaflet-control-scale",e=an("div",t),a=this.options;return this._addScales(a,t+"-line",e),n.on(a.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),e},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,t,e){n.metric&&(this._mScale=an("div",t,e)),n.imperial&&(this._iScale=an("div",t,e))},_update:function(){var n=this._map,t=n.getSize().y/2,e=n.distance(n.containerPointToLatLng([0,t]),n.containerPointToLatLng([this.options.maxWidth,t]));this._updateScales(e)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var t=this._getRoundNum(n),e=t<1e3?t+" m":t/1e3+" km";this._updateScale(this._mScale,e,t/n)},_updateImperial:function(n){var t=n*3.2808399,e,a,r;t>5280?(e=t/5280,a=this._getRoundNum(e),this._updateScale(this._iScale,a+" mi",a/e)):(r=this._getRoundNum(t),this._updateScale(this._iScale,r+" ft",r/t))},_updateScale:function(n,t,e){n.style.width=Math.round(this.options.maxWidth*e)+"px",n.innerHTML=t},_getRoundNum:function(n){var t=Math.pow(10,(Math.floor(n)+"").length-1),e=n/t;return e=e>=10?10:e>=5?5:e>=3?3:e>=2?2:1,t*e}}),On=function(n){return new Ln(n)},qn='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',H=$.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(R.inlineSvg?qn+" ":"")+"Leaflet</a>"},initialize:function(n){Z(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=an("div","leaflet-control-attribution"),ce(this._container);for(var t in n._layers)n._layers[t].getAttribution&&this.addAttribution(n._layers[t].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var t in this._attributions)this._attributions[t]&&n.push(t);var e=[];this.options.prefix&&e.push(this.options.prefix),n.length&&e.push(n.join(", ")),this._container.innerHTML=e.join(' <span aria-hidden="true">|</span> ')}}});w.mergeOptions({attributionControl:!0}),w.addInitHook(function(){this.options.attributionControl&&new H().addTo(this)});var Y=function(n){return new H(n)};$.Layers=F,$.Zoom=ln,$.Scale=Ln,$.Attribution=H,A.layers=cn,A.zoom=Dn,A.scale=On,A.attribution=Y;var rn=at.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});rn.addTo=function(n,t){return n.addHandler(t,this),this};var Zt={Events:Wn},ot=R.touch?"touchstart mousedown":"mousedown",Hn=_t.extend({options:{clickTolerance:3},initialize:function(n,t,e,a){Z(this,a),this._element=n,this._dragStartTarget=t||n,this._preventOutline=e},enable:function(){this._enabled||(V(this._dragStartTarget,ot,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Hn._dragging===this&&this.finishDrag(!0),dn(this._dragStartTarget,ot,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!zi(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){Hn._dragging===this&&this.finishDrag();return}if(!(Hn._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(Hn._dragging=this,this._preventOutline&&He(this._element),Oi(),ue(),!this._moving)){this.fire("down");var t=n.touches?n.touches[0]:n,e=Ia(this._element);this._startPoint=new U(t.clientX,t.clientY),this._startPos=Ct(this._element),this._parentScale=Zi(e);var a=n.type==="mousedown";V(document,a?"mousemove":"touchmove",this._onMove,this),V(document,a?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var t=n.touches&&n.touches.length===1?n.touches[0]:n,e=new U(t.clientX,t.clientY)._subtract(this._startPoint);!e.x&&!e.y||Math.abs(e.x)+Math.abs(e.y)<this.options.clickTolerance||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,Cn(n),this._moved||(this.fire("dragstart"),this._moved=!0,q(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),q(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),kn(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){yn(document.body,"leaflet-dragging"),this._lastTarget&&(yn(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),dn(document,"mousemove touchmove",this._onMove,this),dn(document,"mouseup touchend touchcancel",this._onUp,this),Ii(),$t();var t=this._moved&&this._moving;this._moving=!1,Hn._dragging=!1,t&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function sn(n,t,e){var a,r=[1,4,2,8],_,c,g,v,x,M,W,Q;for(_=0,M=n.length;_<M;_++)n[_]._code=gt(n[_],t);for(g=0;g<4;g++){for(W=r[g],a=[],_=0,M=n.length,c=M-1;_<M;c=_++)v=n[_],x=n[c],v._code&W?x._code&W||(Q=qt(x,v,W,t,e),Q._code=gt(Q,t),a.push(Q)):(x._code&W&&(Q=qt(x,v,W,t,e),Q._code=gt(Q,t),a.push(Q)),a.push(v));n=a}return n}function An(n,t){var e,a,r,_,c,g,v,x,M;if(!n||n.length===0)throw new Error("latlngs not passed");Qn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var W=tn([0,0]),Q=bn(n),jn=Q.getNorthWest().distanceTo(Q.getSouthWest())*Q.getNorthEast().distanceTo(Q.getNorthWest());jn<1700&&(W=fe(n));var Bn=n.length,ut=[];for(e=0;e<Bn;e++){var nt=tn(n[e]);ut.push(t.project(tn([nt.lat-W.lat,nt.lng-W.lng])))}for(g=v=x=0,e=0,a=Bn-1;e<Bn;a=e++)r=ut[e],_=ut[a],c=r.y*_.x-_.y*r.x,v+=(r.x+_.x)*c,x+=(r.y+_.y)*c,g+=c*3;g===0?M=ut[0]:M=[v/g,x/g];var Qe=t.unproject(K(M));return tn([Qe.lat+W.lat,Qe.lng+W.lng])}function fe(n){for(var t=0,e=0,a=0,r=0;r<n.length;r++){var _=tn(n[r]);t+=_.lat,e+=_.lng,a++}return tn([t/a,e/a])}var Wi={__proto__:null,clipPolygon:sn,polygonCenter:An,centroid:fe};function pe(n,t){if(!t||!n.length)return n.slice();var e=t*t;return n=Gi(n,e),n=me(n,e),n}function Ve(n,t,e){return Math.sqrt(ye(n,t,e,!0))}function Hi(n,t,e){return ye(n,t,e)}function me(n,t){var e=n.length,a=typeof Uint8Array<"u"?Uint8Array:Array,r=new a(e);r[0]=r[e-1]=1,ge(n,r,t,0,e-1);var _,c=[];for(_=0;_<e;_++)r[_]&&c.push(n[_]);return c}function ge(n,t,e,a,r){var _=0,c,g,v;for(g=a+1;g<=r-1;g++)v=ye(n[g],n[a],n[r],!0),v>_&&(c=g,_=v);_>e&&(t[c]=1,ge(n,t,e,a,c),ge(n,t,e,c,r))}function Gi(n,t){for(var e=[n[0]],a=1,r=0,_=n.length;a<_;a++)Ki(n[a],n[r])>t&&(e.push(n[a]),r=a);return r<_-1&&e.push(n[_-1]),e}var Ue;function $e(n,t,e,a,r){var _=a?Ue:gt(n,e),c=gt(t,e),g,v,x;for(Ue=c;;){if(!(_|c))return[n,t];if(_&c)return!1;g=_||c,v=qt(n,t,g,e,r),x=gt(v,e),g===_?(n=v,_=x):(t=v,c=x)}}function qt(n,t,e,a,r){var _=t.x-n.x,c=t.y-n.y,g=a.min,v=a.max,x,M;return e&8?(x=n.x+_*(v.y-n.y)/c,M=v.y):e&4?(x=n.x+_*(g.y-n.y)/c,M=g.y):e&2?(x=v.x,M=n.y+c*(v.x-n.x)/_):e&1&&(x=g.x,M=n.y+c*(g.x-n.x)/_),new U(x,M,r)}function gt(n,t){var e=0;return n.x<t.min.x?e|=1:n.x>t.max.x&&(e|=2),n.y<t.min.y?e|=4:n.y>t.max.y&&(e|=8),e}function Ki(n,t){var e=t.x-n.x,a=t.y-n.y;return e*e+a*a}function ye(n,t,e,a){var r=t.x,_=t.y,c=e.x-r,g=e.y-_,v=c*c+g*g,x;return v>0&&(x=((n.x-r)*c+(n.y-_)*g)/v,x>1?(r=e.x,_=e.y):x>0&&(r+=c*x,_+=g*x)),c=n.x-r,g=n.y-_,a?c*c+g*g:new U(r,_)}function Qn(n){return!X(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function br(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Qn(n)}function kr(n,t){var e,a,r,_,c,g,v,x;if(!n||n.length===0)throw new Error("latlngs not passed");Qn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var M=tn([0,0]),W=bn(n),Q=W.getNorthWest().distanceTo(W.getSouthWest())*W.getNorthEast().distanceTo(W.getNorthWest());Q<1700&&(M=fe(n));var jn=n.length,Bn=[];for(e=0;e<jn;e++){var ut=tn(n[e]);Bn.push(t.project(tn([ut.lat-M.lat,ut.lng-M.lng])))}for(e=0,a=0;e<jn-1;e++)a+=Bn[e].distanceTo(Bn[e+1])/2;if(a===0)x=Bn[0];else for(e=0,_=0;e<jn-1;e++)if(c=Bn[e],g=Bn[e+1],r=c.distanceTo(g),_+=r,_>a){v=(_-a)/r,x=[g.x-v*(g.x-c.x),g.y-v*(g.y-c.y)];break}var nt=t.unproject(K(x));return tn([nt.lat+M.lat,nt.lng+M.lng])}var __={__proto__:null,simplify:pe,pointToSegmentDistance:Ve,closestPointOnSegment:Hi,clipSegment:$e,_getEdgeIntersection:qt,_getBitCode:gt,_sqClosestPointOnSegment:ye,isFlat:Qn,_flat:br,polylineCenter:kr},Io={project:function(n){return new U(n.lng,n.lat)},unproject:function(n){return new _n(n.y,n.x)},bounds:new mn([-180,-90],[180,90])},Zo={R:6378137,R_MINOR:6356752314245179e-9,bounds:new mn([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var t=Math.PI/180,e=this.R,a=n.lat*t,r=this.R_MINOR/e,_=Math.sqrt(1-r*r),c=_*Math.sin(a),g=Math.tan(Math.PI/4-a/2)/Math.pow((1-c)/(1+c),_/2);return a=-e*Math.log(Math.max(g,1e-10)),new U(n.lng*t*e,a)},unproject:function(n){for(var t=180/Math.PI,e=this.R,a=this.R_MINOR/e,r=Math.sqrt(1-a*a),_=Math.exp(-n.y/e),c=Math.PI/2-2*Math.atan(_),g=0,v=.1,x;g<15&&Math.abs(v)>1e-7;g++)x=r*Math.sin(c),x=Math.pow((1-x)/(1+x),r/2),v=Math.PI/2-2*Math.atan(_*x)-c,c+=v;return new _n(c*t,n.x*t/e)}},l_={__proto__:null,LonLat:Io,Mercator:Zo,SphericalMercator:ui},h_=l({},Pt,{code:"EPSG:3395",projection:Zo,transformation:(function(){var n=.5/(Math.PI*Zo.R);return Ht(n,.5,-n,.5)})()}),Dr=l({},Pt,{code:"EPSG:4326",projection:Io,transformation:Ht(1/180,1,-1/180,.5)}),u_=l({},$n,{projection:Io,transformation:Ht(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,t){var e=t.lng-n.lng,a=t.lat-n.lat;return Math.sqrt(e*e+a*a)},infinite:!0});$n.Earth=Pt,$n.EPSG3395=h_,$n.EPSG3857=Ee,$n.EPSG900913=yo,$n.EPSG4326=Dr,$n.Simple=u_;var yt=_t.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[d(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[d(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var t=n.target;if(t.hasLayer(this)){if(this._map=t,this._zoomAnimated=t._zoomAnimated,this.getEvents){var e=this.getEvents();t.on(e,this),this.once("remove",function(){t.off(e,this)},this)}this.onAdd(t),this.fire("add"),t.fire("layeradd",{layer:this})}}});w.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var t=d(n);return this._layers[t]?this:(this._layers[t]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var t=d(n);return this._layers[t]?(this._loaded&&n.onRemove(this),delete this._layers[t],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return d(n)in this._layers},eachLayer:function(n,t){for(var e in this._layers)n.call(t,this._layers[e]);return this},_addLayers:function(n){n=n?X(n)?n:[n]:[];for(var t=0,e=n.length;t<e;t++)this.addLayer(n[t])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[d(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var t=d(n);this._zoomBoundLayers[t]&&(delete this._zoomBoundLayers[t],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,t=-1/0,e=this._getZoomSpan();for(var a in this._zoomBoundLayers){var r=this._zoomBoundLayers[a].options;n=r.minZoom===void 0?n:Math.min(n,r.minZoom),t=r.maxZoom===void 0?t:Math.max(t,r.maxZoom)}this._layersMaxZoom=t===-1/0?void 0:t,this._layersMinZoom=n===1/0?void 0:n,e!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var qe=yt.extend({initialize:function(n,t){Z(this,t),this._layers={};var e,a;if(n)for(e=0,a=n.length;e<a;e++)this.addLayer(n[e])},addLayer:function(n){var t=this.getLayerId(n);return this._layers[t]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var t=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[t]&&this._map.removeLayer(this._layers[t]),delete this._layers[t],this},hasLayer:function(n){var t=typeof n=="number"?n:this.getLayerId(n);return t in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var t=Array.prototype.slice.call(arguments,1),e,a;for(e in this._layers)a=this._layers[e],a[n]&&a[n].apply(a,t);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,t){for(var e in this._layers)n.call(t,this._layers[e]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return d(n)}}),d_=function(n,t){return new qe(n,t)},Rt=qe.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),qe.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),qe.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new En;for(var t in this._layers){var e=this._layers[t];n.extend(e.getBounds?e.getBounds():e.getLatLng())}return n}}),c_=function(n,t){return new Rt(n,t)},je=at.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){Z(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,t){var e=this._getIconUrl(n);if(!e){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var a=this._createImg(e,t&&t.tagName==="IMG"?t:null);return this._setIconStyles(a,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(a.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),a},_setIconStyles:function(n,t){var e=this.options,a=e[t+"Size"];typeof a=="number"&&(a=[a,a]);var r=K(a),_=K(t==="shadow"&&e.shadowAnchor||e.iconAnchor||r&&r.divideBy(2,!0));n.className="leaflet-marker-"+t+" "+(e.className||""),_&&(n.style.marginLeft=-_.x+"px",n.style.marginTop=-_.y+"px"),r&&(n.style.width=r.x+"px",n.style.height=r.y+"px")},_createImg:function(n,t){return t=t||document.createElement("img"),t.src=n,t},_getIconUrl:function(n){return R.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function f_(n){return new je(n)}var Vi=je.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof Vi.imagePath!="string"&&(Vi.imagePath=this._detectIconPath()),(this.options.imagePath||Vi.imagePath)+je.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var t=function(e,a,r){var _=a.exec(e);return _&&_[r]};return n=t(n,/^url\((['"])?(.+)\1\)$/,2),n&&t(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=an("div","leaflet-default-icon-path",document.body),t=Kt(n,"background-image")||Kt(n,"backgroundImage");if(document.body.removeChild(n),t=this._stripUrl(t),t)return t;var e=document.querySelector('link[href$="leaflet.css"]');return e?e.href.substring(0,e.href.length-11-1):""}}),Sr=rn.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new Hn(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),q(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&yn(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var t=this._marker,e=t._map,a=this._marker.options.autoPanSpeed,r=this._marker.options.autoPanPadding,_=Ct(t._icon),c=e.getPixelBounds(),g=e.getPixelOrigin(),v=Rn(c.min._subtract(g).add(r),c.max._subtract(g).subtract(r));if(!v.contains(_)){var x=K((Math.max(v.max.x,_.x)-v.max.x)/(c.max.x-v.max.x)-(Math.min(v.min.x,_.x)-v.min.x)/(c.min.x-v.min.x),(Math.max(v.max.y,_.y)-v.max.y)/(c.max.y-v.max.y)-(Math.min(v.min.y,_.y)-v.min.y)/(c.min.y-v.min.y)).multiplyBy(a);e.panBy(x,{animate:!1}),this._draggable._newPos._add(x),this._draggable._startPos._add(x),kn(t._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=Tn(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(Zn(this._panRequest),this._panRequest=Tn(this._adjustPan.bind(this,n)))},_onDrag:function(n){var t=this._marker,e=t._shadow,a=Ct(t._icon),r=t._map.layerPointToLatLng(a);e&&kn(e,a),t._latlng=r,n.latlng=r,n.oldLatLng=this._oldLatLng,t.fire("move",n).fire("drag",n)},_onDragEnd:function(n){Zn(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),Fa=yt.extend({options:{icon:new Vi,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,t){Z(this,t),this._latlng=tn(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var t=this._latlng;return this._latlng=tn(n),this.update(),this.fire("move",{oldLatLng:t,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,t="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),e=n.icon.createIcon(this._icon),a=!1;e!==this._icon&&(this._icon&&this._removeIcon(),a=!0,n.title&&(e.title=n.title),e.tagName==="IMG"&&(e.alt=n.alt||"")),q(e,t),n.keyboard&&(e.tabIndex="0",e.setAttribute("role","button")),this._icon=e,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&V(e,"focus",this._panOnFocus,this);var r=n.icon.createShadow(this._shadow),_=!1;r!==this._shadow&&(this._removeShadow(),_=!0),r&&(q(r,t),r.alt=""),this._shadow=r,n.opacity<1&&this._updateOpacity(),a&&this.getPane().appendChild(this._icon),this._initInteraction(),r&&_&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&dn(this._icon,"focus",this._panOnFocus,this),gn(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&gn(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&kn(this._icon,n),this._shadow&&kn(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var t=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(t)},_initInteraction:function(){if(this.options.interactive&&(q(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Sr)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Sr(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&Xn(this._icon,n),this._shadow&&Xn(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var t=this.options.icon.options,e=t.iconSize?K(t.iconSize):K(0,0),a=t.iconAnchor?K(t.iconAnchor):K(0,0);n.panInside(this._latlng,{paddingTopLeft:a,paddingBottomRight:e.subtract(a)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function p_(n,t){return new Fa(n,t)}var jt=yt.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return Z(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Wa=jt.extend({options:{fill:!0,radius:10},initialize:function(n,t){Z(this,t),this._latlng=tn(n),this._radius=this.options.radius},setLatLng:function(n){var t=this._latlng;return this._latlng=tn(n),this.redraw(),this.fire("move",{oldLatLng:t,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var t=n&&n.radius||this._radius;return jt.prototype.setStyle.call(this,n),this.setRadius(t),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,t=this._radiusY||n,e=this._clickTolerance(),a=[n+e,t+e];this._pxBounds=new mn(this._point.subtract(a),this._point.add(a))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function m_(n,t){return new Wa(n,t)}var Ro=Wa.extend({initialize:function(n,t,e){if(typeof t=="number"&&(t=l({},e,{radius:t})),Z(this,t),this._latlng=tn(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new En(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:jt.prototype.setStyle,_project:function(){var n=this._latlng.lng,t=this._latlng.lat,e=this._map,a=e.options.crs;if(a.distance===Pt.distance){var r=Math.PI/180,_=this._mRadius/Pt.R/r,c=e.project([t+_,n]),g=e.project([t-_,n]),v=c.add(g).divideBy(2),x=e.unproject(v).lat,M=Math.acos((Math.cos(_*r)-Math.sin(t*r)*Math.sin(x*r))/(Math.cos(t*r)*Math.cos(x*r)))/r;(isNaN(M)||M===0)&&(M=_/Math.cos(Math.PI/180*t)),this._point=v.subtract(e.getPixelOrigin()),this._radius=isNaN(M)?0:v.x-e.project([x,n-M]).x,this._radiusY=v.y-c.y}else{var W=a.unproject(a.project(this._latlng).subtract([this._mRadius,0]));this._point=e.latLngToLayerPoint(this._latlng),this._radius=this._point.x-e.latLngToLayerPoint(W).x}this._updateBounds()}});function g_(n,t,e){return new Ro(n,t,e)}var Bt=jt.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,t){Z(this,t),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var t=1/0,e=null,a=ye,r,_,c=0,g=this._parts.length;c<g;c++)for(var v=this._parts[c],x=1,M=v.length;x<M;x++){r=v[x-1],_=v[x];var W=a(n,r,_,!0);W<t&&(t=W,e=a(n,r,_))}return e&&(e.distance=Math.sqrt(t)),e},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return kr(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,t){return t=t||this._defaultShape(),n=tn(n),t.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new En,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return Qn(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var t=[],e=Qn(n),a=0,r=n.length;a<r;a++)e?(t[a]=tn(n[a]),this._bounds.extend(t[a])):t[a]=this._convertLatLngs(n[a]);return t},_project:function(){var n=new mn;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),t=new U(n,n);this._rawPxBounds&&(this._pxBounds=new mn([this._rawPxBounds.min.subtract(t),this._rawPxBounds.max.add(t)]))},_projectLatlngs:function(n,t,e){var a=n[0]instanceof _n,r=n.length,_,c;if(a){for(c=[],_=0;_<r;_++)c[_]=this._map.latLngToLayerPoint(n[_]),e.extend(c[_]);t.push(c)}else for(_=0;_<r;_++)this._projectLatlngs(n[_],t,e)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var t=this._parts,e,a,r,_,c,g,v;for(e=0,r=0,_=this._rings.length;e<_;e++)for(v=this._rings[e],a=0,c=v.length;a<c-1;a++)g=$e(v[a],v[a+1],n,a,!0),g&&(t[r]=t[r]||[],t[r].push(g[0]),(g[1]!==v[a+1]||a===c-2)&&(t[r].push(g[1]),r++))}},_simplifyPoints:function(){for(var n=this._parts,t=this.options.smoothFactor,e=0,a=n.length;e<a;e++)n[e]=pe(n[e],t)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,t){var e,a,r,_,c,g,v=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(e=0,_=this._parts.length;e<_;e++)for(g=this._parts[e],a=0,c=g.length,r=c-1;a<c;r=a++)if(!(!t&&a===0)&&Ve(n,g[r],g[a])<=v)return!0;return!1}});function y_(n,t){return new Bt(n,t)}Bt._flat=br;var Ye=Bt.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return An(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var t=Bt.prototype._convertLatLngs.call(this,n),e=t.length;return e>=2&&t[0]instanceof _n&&t[0].equals(t[e-1])&&t.pop(),t},_setLatLngs:function(n){Bt.prototype._setLatLngs.call(this,n),Qn(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Qn(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,t=this.options.weight,e=new U(t,t);if(n=new mn(n.min.subtract(e),n.max.add(e)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var a=0,r=this._rings.length,_;a<r;a++)_=sn(this._rings[a],n,!0),_.length&&this._parts.push(_)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var t=!1,e,a,r,_,c,g,v,x;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(_=0,v=this._parts.length;_<v;_++)for(e=this._parts[_],c=0,x=e.length,g=x-1;c<x;g=c++)a=e[c],r=e[g],a.y>n.y!=r.y>n.y&&n.x<(r.x-a.x)*(n.y-a.y)/(r.y-a.y)+a.x&&(t=!t);return t||Bt.prototype._containsPoint.call(this,n,!0)}});function w_(n,t){return new Ye(n,t)}var Nt=Rt.extend({initialize:function(n,t){Z(this,t),this._layers={},n&&this.addData(n)},addData:function(n){var t=X(n)?n:n.features,e,a,r;if(t){for(e=0,a=t.length;e<a;e++)r=t[e],(r.geometries||r.geometry||r.features||r.coordinates)&&this.addData(r);return this}var _=this.options;if(_.filter&&!_.filter(n))return this;var c=Ha(n,_);return c?(c.feature=Va(n),c.defaultOptions=c.options,this.resetStyle(c),_.onEachFeature&&_.onEachFeature(n,c),this.addLayer(c)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=l({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(t){this._setLayerStyle(t,n)},this)},_setLayerStyle:function(n,t){n.setStyle&&(typeof t=="function"&&(t=t(n.feature)),n.setStyle(t))}});function Ha(n,t){var e=n.type==="Feature"?n.geometry:n,a=e?e.coordinates:null,r=[],_=t&&t.pointToLayer,c=t&&t.coordsToLatLng||Bo,g,v,x,M;if(!a&&!e)return null;switch(e.type){case"Point":return g=c(a),xr(_,n,g,t);case"MultiPoint":for(x=0,M=a.length;x<M;x++)g=c(a[x]),r.push(xr(_,n,g,t));return new Rt(r);case"LineString":case"MultiLineString":return v=Ga(a,e.type==="LineString"?0:1,c),new Bt(v,t);case"Polygon":case"MultiPolygon":return v=Ga(a,e.type==="Polygon"?1:2,c),new Ye(v,t);case"GeometryCollection":for(x=0,M=e.geometries.length;x<M;x++){var W=Ha({geometry:e.geometries[x],type:"Feature",properties:n.properties},t);W&&r.push(W)}return new Rt(r);case"FeatureCollection":for(x=0,M=e.features.length;x<M;x++){var Q=Ha(e.features[x],t);Q&&r.push(Q)}return new Rt(r);default:throw new Error("Invalid GeoJSON object.")}}function xr(n,t,e,a){return n?n(t,e):new Fa(e,a&&a.markersInheritOptions&&a)}function Bo(n){return new _n(n[1],n[0],n[2])}function Ga(n,t,e){for(var a=[],r=0,_=n.length,c;r<_;r++)c=t?Ga(n[r],t-1,e):(e||Bo)(n[r]),a.push(c);return a}function No(n,t){return n=tn(n),n.alt!==void 0?[D(n.lng,t),D(n.lat,t),D(n.alt,t)]:[D(n.lng,t),D(n.lat,t)]}function Ka(n,t,e,a){for(var r=[],_=0,c=n.length;_<c;_++)r.push(t?Ka(n[_],Qn(n[_])?0:t-1,e,a):No(n[_],a));return!t&&e&&r.length>0&&r.push(r[0].slice()),r}function Je(n,t){return n.feature?l({},n.feature,{geometry:t}):Va(t)}function Va(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var Fo={toGeoJSON:function(n){return Je(this,{type:"Point",coordinates:No(this.getLatLng(),n)})}};Fa.include(Fo),Ro.include(Fo),Wa.include(Fo),Bt.include({toGeoJSON:function(n){var t=!Qn(this._latlngs),e=Ka(this._latlngs,t?1:0,!1,n);return Je(this,{type:(t?"Multi":"")+"LineString",coordinates:e})}}),Ye.include({toGeoJSON:function(n){var t=!Qn(this._latlngs),e=t&&!Qn(this._latlngs[0]),a=Ka(this._latlngs,e?2:t?1:0,!0,n);return t||(a=[a]),Je(this,{type:(e?"Multi":"")+"Polygon",coordinates:a})}}),qe.include({toMultiPoint:function(n){var t=[];return this.eachLayer(function(e){t.push(e.toGeoJSON(n).geometry.coordinates)}),Je(this,{type:"MultiPoint",coordinates:t})},toGeoJSON:function(n){var t=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(t==="MultiPoint")return this.toMultiPoint(n);var e=t==="GeometryCollection",a=[];return this.eachLayer(function(r){if(r.toGeoJSON){var _=r.toGeoJSON(n);if(e)a.push(_.geometry);else{var c=Va(_);c.type==="FeatureCollection"?a.push.apply(a,c.features):a.push(c)}}}),e?Je(this,{geometries:a,type:"GeometryCollection"}):{type:"FeatureCollection",features:a}}});function Pr(n,t){return new Nt(n,t)}var v_=Pr,Ua=yt.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,t,e){this._url=n,this._bounds=bn(t),Z(this,e)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(q(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){gn(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&Vt(this._image),this},bringToBack:function(){return this._map&&Ut(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=bn(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",t=this._image=n?this._url:an("img");if(q(t,"leaflet-image-layer"),this._zoomAnimated&&q(t,"leaflet-zoom-animated"),this.options.className&&q(t,this.options.className),t.onselectstart=P,t.onmousemove=P,t.onload=f(this.fire,this,"load"),t.onerror=f(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(t.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=t.src;return}t.src=this._url,t.alt=this.options.alt},_animateZoom:function(n){var t=this._map.getZoomScale(n.zoom),e=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;Et(this._image,e,t)},_reset:function(){var n=this._image,t=new mn(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),e=t.getSize();kn(n,t.min),n.style.width=e.x+"px",n.style.height=e.y+"px"},_updateOpacity:function(){Xn(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),b_=function(n,t,e){return new Ua(n,t,e)},Lr=Ua.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",t=this._image=n?this._url:an("video");if(q(t,"leaflet-image-layer"),this._zoomAnimated&&q(t,"leaflet-zoom-animated"),this.options.className&&q(t,this.options.className),t.onselectstart=P,t.onmousemove=P,t.onloadeddata=f(this.fire,this,"load"),n){for(var e=t.getElementsByTagName("source"),a=[],r=0;r<e.length;r++)a.push(e[r].src);this._url=e.length>0?a:[t.src];return}X(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(t.style,"objectFit")&&(t.style.objectFit="fill"),t.autoplay=!!this.options.autoplay,t.loop=!!this.options.loop,t.muted=!!this.options.muted,t.playsInline=!!this.options.playsInline;for(var _=0;_<this._url.length;_++){var c=an("source");c.src=this._url[_],t.appendChild(c)}}});function k_(n,t,e){return new Lr(n,t,e)}var Tr=Ua.extend({_initImage:function(){var n=this._image=this._url;q(n,"leaflet-image-layer"),this._zoomAnimated&&q(n,"leaflet-zoom-animated"),this.options.className&&q(n,this.options.className),n.onselectstart=P,n.onmousemove=P}});function D_(n,t,e){return new Tr(n,t,e)}var Lt=yt.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,t){n&&(n instanceof _n||X(n))?(this._latlng=tn(n),Z(this,t)):(Z(this,n),this._source=t),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&Xn(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&Xn(this._container,1),this.bringToFront(),this.options.interactive&&(q(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(Xn(this._container,0),this._removeTimeout=setTimeout(f(gn,void 0,this._container),200)):gn(this._container),this.options.interactive&&(yn(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=tn(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Vt(this._container),this},bringToBack:function(){return this._map&&Ut(this._container),this},_prepareOpen:function(n){var t=this._source;if(!t._map)return!1;if(t instanceof Rt){t=null;var e=this._source._layers;for(var a in e)if(e[a]._map){t=e[a];break}if(!t)return!1;this._source=t}if(!n)if(t.getCenter)n=t.getCenter();else if(t.getLatLng)n=t.getLatLng();else if(t.getBounds)n=t.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,t=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof t=="string")n.innerHTML=t;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(t)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),t=K(this.options.offset),e=this._getAnchor();this._zoomAnimated?kn(this._container,n.add(e)):t=t.add(n).add(e);var a=this._containerBottom=-t.y,r=this._containerLeft=-Math.round(this._containerWidth/2)+t.x;this._container.style.bottom=a+"px",this._container.style.left=r+"px"}},_getAnchor:function(){return[0,0]}});w.include({_initOverlay:function(n,t,e,a){var r=t;return r instanceof n||(r=new n(a).setContent(t)),e&&r.setLatLng(e),r}}),yt.include({_initOverlay:function(n,t,e,a){var r=e;return r instanceof n?(Z(r,a),r._source=this):(r=t&&!a?t:new n(a,this),r.setContent(e)),r}});var $a=Lt.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,Lt.prototype.openOn.call(this,n)},onAdd:function(n){Lt.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof jt||this._source.on("preclick",Ot))},onRemove:function(n){Lt.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof jt||this._source.off("preclick",Ot))},getEvents:function(){var n=Lt.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",t=this._container=an("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),e=this._wrapper=an("div",n+"-content-wrapper",t);if(this._contentNode=an("div",n+"-content",e),ce(t),Ke(this._contentNode),V(t,"contextmenu",Ot),this._tipContainer=an("div",n+"-tip-container",t),this._tip=an("div",n+"-tip",this._tipContainer),this.options.closeButton){var a=this._closeButton=an("a",n+"-close-button",t);a.setAttribute("role","button"),a.setAttribute("aria-label","Close popup"),a.href="#close",a.innerHTML='<span aria-hidden="true">&#215;</span>',V(a,"click",function(r){Cn(r),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,t=n.style;t.width="",t.whiteSpace="nowrap";var e=n.offsetWidth;e=Math.min(e,this.options.maxWidth),e=Math.max(e,this.options.minWidth),t.width=e+1+"px",t.whiteSpace="",t.height="";var a=n.offsetHeight,r=this.options.maxHeight,_="leaflet-popup-scrolled";r&&a>r?(t.height=r+"px",q(n,_)):yn(n,_),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var t=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),e=this._getAnchor();kn(this._container,t.add(e))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,t=parseInt(Kt(this._container,"marginBottom"),10)||0,e=this._container.offsetHeight+t,a=this._containerWidth,r=new U(this._containerLeft,-e-this._containerBottom);r._add(Ct(this._container));var _=n.layerPointToContainerPoint(r),c=K(this.options.autoPanPadding),g=K(this.options.autoPanPaddingTopLeft||c),v=K(this.options.autoPanPaddingBottomRight||c),x=n.getSize(),M=0,W=0;_.x+a+v.x>x.x&&(M=_.x+a-x.x+v.x),_.x-M-g.x<0&&(M=_.x-g.x),_.y+e+v.y>x.y&&(W=_.y+e-x.y+v.y),_.y-W-g.y<0&&(W=_.y-g.y),(M||W)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([M,W]))}},_getAnchor:function(){return K(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),S_=function(n,t){return new $a(n,t)};w.mergeOptions({closePopupOnClick:!0}),w.include({openPopup:function(n,t,e){return this._initOverlay($a,n,t,e).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),yt.include({bindPopup:function(n,t){return this._popup=this._initOverlay($a,this._popup,n,t),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof Rt||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){It(n);var t=n.layer||n.target;if(this._popup._source===t&&!(t instanceof jt)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=t,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var qa=Lt.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){Lt.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){Lt.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=Lt.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",t=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=an("div",t),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+d(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var t,e,a=this._map,r=this._container,_=a.latLngToContainerPoint(a.getCenter()),c=a.layerPointToContainerPoint(n),g=this.options.direction,v=r.offsetWidth,x=r.offsetHeight,M=K(this.options.offset),W=this._getAnchor();g==="top"?(t=v/2,e=x):g==="bottom"?(t=v/2,e=0):g==="center"?(t=v/2,e=x/2):g==="right"?(t=0,e=x/2):g==="left"?(t=v,e=x/2):c.x<_.x?(g="right",t=0,e=x/2):(g="left",t=v+(M.x+W.x)*2,e=x/2),n=n.subtract(K(t,e,!0)).add(M).add(W),yn(r,"leaflet-tooltip-right"),yn(r,"leaflet-tooltip-left"),yn(r,"leaflet-tooltip-top"),yn(r,"leaflet-tooltip-bottom"),q(r,"leaflet-tooltip-"+g),kn(r,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&Xn(this._container,n)},_animateZoom:function(n){var t=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(t)},_getAnchor:function(){return K(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),x_=function(n,t){return new qa(n,t)};w.include({openTooltip:function(n,t,e){return this._initOverlay(qa,n,t,e).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),yt.include({bindTooltip:function(n,t){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(qa,this._tooltip,n,t),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var t=n?"off":"on",e={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?e.add=this._openTooltip:(e.mouseover=this._openTooltip,e.mouseout=this.closeTooltip,e.click=this._openTooltip,this._map?this._addFocusListeners():e.add=this._addFocusListeners),this._tooltip.options.sticky&&(e.mousemove=this._moveTooltip),this[t](e),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof Rt||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var t=typeof n.getElement=="function"&&n.getElement();t&&(V(t,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),V(t,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var t=typeof n.getElement=="function"&&n.getElement();t&&t.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var t=this;this._map.once("moveend",function(){t._openOnceFlag=!1,t._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var t=n.latlng,e,a;this._tooltip.options.sticky&&n.originalEvent&&(e=this._map.mouseEventToContainerPoint(n.originalEvent),a=this._map.containerPointToLayerPoint(e),t=this._map.layerPointToLatLng(a)),this._tooltip.setLatLng(t)}});var Ar=je.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var t=n&&n.tagName==="DIV"?n:document.createElement("div"),e=this.options;if(e.html instanceof Element?(Re(t),t.appendChild(e.html)):t.innerHTML=e.html!==!1?e.html:"",e.bgPos){var a=K(e.bgPos);t.style.backgroundPosition=-a.x+"px "+-a.y+"px"}return this._setIconStyles(t,"icon"),t},createShadow:function(){return null}});function P_(n){return new Ar(n)}je.Default=Vi;var Ui=yt.extend({options:{tileSize:256,opacity:1,updateWhenIdle:R.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){Z(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),gn(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Vt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Ut(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=y(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof U?n:new U(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var t=this.getPane().children,e=-n(-1/0,1/0),a=0,r=t.length,_;a<r;a++)_=t[a].style.zIndex,t[a]!==this._container&&_&&(e=n(e,+_));isFinite(e)&&(this.options.zIndex=e+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!R.ielt9){Xn(this._container,this.options.opacity);var n=+new Date,t=!1,e=!1;for(var a in this._tiles){var r=this._tiles[a];if(!(!r.current||!r.loaded)){var _=Math.min(1,(n-r.loaded)/200);Xn(r.el,_),_<1?t=!0:(r.active?e=!0:this._onOpaqueTile(r),r.active=!0)}}e&&!this._noPrune&&this._pruneTiles(),t&&(Zn(this._fadeFrame),this._fadeFrame=Tn(this._updateOpacity,this))}},_onOpaqueTile:P,_initContainer:function(){this._container||(this._container=an("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,t=this.options.maxZoom;if(n!==void 0){for(var e in this._levels)e=Number(e),this._levels[e].el.children.length||e===n?(this._levels[e].el.style.zIndex=t-Math.abs(n-e),this._onUpdateLevel(e)):(gn(this._levels[e].el),this._removeTilesAtZoom(e),this._onRemoveLevel(e),delete this._levels[e]);var a=this._levels[n],r=this._map;return a||(a=this._levels[n]={},a.el=an("div","leaflet-tile-container leaflet-zoom-animated",this._container),a.el.style.zIndex=t,a.origin=r.project(r.unproject(r.getPixelOrigin()),n).round(),a.zoom=n,this._setZoomTransform(a,r.getCenter(),r.getZoom()),P(a.el.offsetWidth),this._onCreateLevel(a)),this._level=a,a}},_onUpdateLevel:P,_onRemoveLevel:P,_onCreateLevel:P,_pruneTiles:function(){if(this._map){var n,t,e=this._map.getZoom();if(e>this.options.maxZoom||e<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)t=this._tiles[n],t.retain=t.current;for(n in this._tiles)if(t=this._tiles[n],t.current&&!t.active){var a=t.coords;this._retainParent(a.x,a.y,a.z,a.z-5)||this._retainChildren(a.x,a.y,a.z,a.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var t in this._tiles)this._tiles[t].coords.z===n&&this._removeTile(t)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)gn(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,t,e,a){var r=Math.floor(n/2),_=Math.floor(t/2),c=e-1,g=new U(+r,+_);g.z=+c;var v=this._tileCoordsToKey(g),x=this._tiles[v];return x&&x.active?(x.retain=!0,!0):(x&&x.loaded&&(x.retain=!0),c>a?this._retainParent(r,_,c,a):!1)},_retainChildren:function(n,t,e,a){for(var r=2*n;r<2*n+2;r++)for(var _=2*t;_<2*t+2;_++){var c=new U(r,_);c.z=e+1;var g=this._tileCoordsToKey(c),v=this._tiles[g];if(v&&v.active){v.retain=!0;continue}else v&&v.loaded&&(v.retain=!0);e+1<a&&this._retainChildren(r,_,e+1,a)}},_resetView:function(n){var t=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),t,t)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var t=this.options;return t.minNativeZoom!==void 0&&n<t.minNativeZoom?t.minNativeZoom:t.maxNativeZoom!==void 0&&t.maxNativeZoom<n?t.maxNativeZoom:n},_setView:function(n,t,e,a){var r=Math.round(t);this.options.maxZoom!==void 0&&r>this.options.maxZoom||this.options.minZoom!==void 0&&r<this.options.minZoom?r=void 0:r=this._clampZoom(r);var _=this.options.updateWhenZooming&&r!==this._tileZoom;(!a||_)&&(this._tileZoom=r,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),r!==void 0&&this._update(n),e||this._pruneTiles(),this._noPrune=!!e),this._setZoomTransforms(n,t)},_setZoomTransforms:function(n,t){for(var e in this._levels)this._setZoomTransform(this._levels[e],n,t)},_setZoomTransform:function(n,t,e){var a=this._map.getZoomScale(e,n.zoom),r=n.origin.multiplyBy(a).subtract(this._map._getNewPixelOrigin(t,e)).round();R.any3d?Et(n.el,r,a):kn(n.el,r)},_resetGrid:function(){var n=this._map,t=n.options.crs,e=this._tileSize=this.getTileSize(),a=this._tileZoom,r=this._map.getPixelWorldBounds(this._tileZoom);r&&(this._globalTileRange=this._pxBoundsToTileRange(r)),this._wrapX=t.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,t.wrapLng[0]],a).x/e.x),Math.ceil(n.project([0,t.wrapLng[1]],a).x/e.y)],this._wrapY=t.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([t.wrapLat[0],0],a).y/e.x),Math.ceil(n.project([t.wrapLat[1],0],a).y/e.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var t=this._map,e=t._animatingZoom?Math.max(t._animateToZoom,t.getZoom()):t.getZoom(),a=t.getZoomScale(e,this._tileZoom),r=t.project(n,this._tileZoom).floor(),_=t.getSize().divideBy(a*2);return new mn(r.subtract(_),r.add(_))},_update:function(n){var t=this._map;if(t){var e=this._clampZoom(t.getZoom());if(n===void 0&&(n=t.getCenter()),this._tileZoom!==void 0){var a=this._getTiledPixelBounds(n),r=this._pxBoundsToTileRange(a),_=r.getCenter(),c=[],g=this.options.keepBuffer,v=new mn(r.getBottomLeft().subtract([g,-g]),r.getTopRight().add([g,-g]));if(!(isFinite(r.min.x)&&isFinite(r.min.y)&&isFinite(r.max.x)&&isFinite(r.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var x in this._tiles){var M=this._tiles[x].coords;(M.z!==this._tileZoom||!v.contains(new U(M.x,M.y)))&&(this._tiles[x].current=!1)}if(Math.abs(e-this._tileZoom)>1){this._setView(n,e);return}for(var W=r.min.y;W<=r.max.y;W++)for(var Q=r.min.x;Q<=r.max.x;Q++){var jn=new U(Q,W);if(jn.z=this._tileZoom,!!this._isValidTile(jn)){var Bn=this._tiles[this._tileCoordsToKey(jn)];Bn?Bn.current=!0:c.push(jn)}}if(c.sort(function(nt,Qe){return nt.distanceTo(_)-Qe.distanceTo(_)}),c.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var ut=document.createDocumentFragment();for(Q=0;Q<c.length;Q++)this._addTile(c[Q],ut);this._level.el.appendChild(ut)}}}},_isValidTile:function(n){var t=this._map.options.crs;if(!t.infinite){var e=this._globalTileRange;if(!t.wrapLng&&(n.x<e.min.x||n.x>e.max.x)||!t.wrapLat&&(n.y<e.min.y||n.y>e.max.y))return!1}if(!this.options.bounds)return!0;var a=this._tileCoordsToBounds(n);return bn(this.options.bounds).overlaps(a)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var t=this._map,e=this.getTileSize(),a=n.scaleBy(e),r=a.add(e),_=t.unproject(a,n.z),c=t.unproject(r,n.z);return[_,c]},_tileCoordsToBounds:function(n){var t=this._tileCoordsToNwSe(n),e=new En(t[0],t[1]);return this.options.noWrap||(e=this._map.wrapLatLngBounds(e)),e},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var t=n.split(":"),e=new U(+t[0],+t[1]);return e.z=+t[2],e},_removeTile:function(n){var t=this._tiles[n];t&&(gn(t.el),delete this._tiles[n],this.fire("tileunload",{tile:t.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){q(n,"leaflet-tile");var t=this.getTileSize();n.style.width=t.x+"px",n.style.height=t.y+"px",n.onselectstart=P,n.onmousemove=P,R.ielt9&&this.options.opacity<1&&Xn(n,this.options.opacity)},_addTile:function(n,t){var e=this._getTilePos(n),a=this._tileCoordsToKey(n),r=this.createTile(this._wrapCoords(n),f(this._tileReady,this,n));this._initTile(r),this.createTile.length<2&&Tn(f(this._tileReady,this,n,null,r)),kn(r,e),this._tiles[a]={el:r,coords:n,current:!0},t.appendChild(r),this.fire("tileloadstart",{tile:r,coords:n})},_tileReady:function(n,t,e){t&&this.fire("tileerror",{error:t,tile:e,coords:n});var a=this._tileCoordsToKey(n);e=this._tiles[a],e&&(e.loaded=+new Date,this._map._fadeAnimated?(Xn(e.el,0),Zn(this._fadeFrame),this._fadeFrame=Tn(this._updateOpacity,this)):(e.active=!0,this._pruneTiles()),t||(q(e.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:e.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),R.ielt9||!this._map._fadeAnimated?Tn(this._pruneTiles,this):setTimeout(f(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var t=new U(this._wrapX?k(n.x,this._wrapX):n.x,this._wrapY?k(n.y,this._wrapY):n.y);return t.z=n.z,t},_pxBoundsToTileRange:function(n){var t=this.getTileSize();return new mn(n.min.unscaleBy(t).floor(),n.max.unscaleBy(t).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function L_(n){return new Ui(n)}var Xe=Ui.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,t){this._url=n,t=Z(this,t),t.detectRetina&&R.retina&&t.maxZoom>0?(t.tileSize=Math.floor(t.tileSize/2),t.zoomReverse?(t.zoomOffset--,t.minZoom=Math.min(t.maxZoom,t.minZoom+1)):(t.zoomOffset++,t.maxZoom=Math.max(t.minZoom,t.maxZoom-1)),t.minZoom=Math.max(0,t.minZoom)):t.zoomReverse?t.minZoom=Math.min(t.maxZoom,t.minZoom):t.maxZoom=Math.max(t.minZoom,t.maxZoom),typeof t.subdomains=="string"&&(t.subdomains=t.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,t){return this._url===n&&t===void 0&&(t=!0),this._url=n,t||this.redraw(),this},createTile:function(n,t){var e=document.createElement("img");return V(e,"load",f(this._tileOnLoad,this,t,e)),V(e,"error",f(this._tileOnError,this,t,e)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(e.referrerPolicy=this.options.referrerPolicy),e.alt="",e.src=this.getTileUrl(n),e},getTileUrl:function(n){var t={r:R.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var e=this._globalTileRange.max.y-n.y;this.options.tms&&(t.y=e),t["-y"]=e}return pn(this._url,l(t,this.options))},_tileOnLoad:function(n,t){R.ielt9?setTimeout(f(n,this,null,t),0):n(null,t)},_tileOnError:function(n,t,e){var a=this.options.errorTileUrl;a&&t.getAttribute("src")!==a&&(t.src=a),n(e,t)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,t=this.options.maxZoom,e=this.options.zoomReverse,a=this.options.zoomOffset;return e&&(n=t-n),n+a},_getSubdomain:function(n){var t=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[t]},_abortLoading:function(){var n,t;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(t=this._tiles[n].el,t.onload=P,t.onerror=P,!t.complete)){t.src=I;var e=this._tiles[n].coords;gn(t),delete this._tiles[n],this.fire("tileabort",{tile:t,coords:e})}},_removeTile:function(n){var t=this._tiles[n];if(t)return t.el.setAttribute("src",I),Ui.prototype._removeTile.call(this,n)},_tileReady:function(n,t,e){if(!(!this._map||e&&e.getAttribute("src")===I))return Ui.prototype._tileReady.call(this,n,t,e)}});function Mr(n,t){return new Xe(n,t)}var zr=Xe.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,t){this._url=n;var e=l({},this.defaultWmsParams);for(var a in t)a in this.options||(e[a]=t[a]);t=Z(this,t);var r=t.detectRetina&&R.retina?2:1,_=this.getTileSize();e.width=_.x*r,e.height=_.y*r,this.wmsParams=e},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var t=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[t]=this._crs.code,Xe.prototype.onAdd.call(this,n)},getTileUrl:function(n){var t=this._tileCoordsToNwSe(n),e=this._crs,a=Rn(e.project(t[0]),e.project(t[1])),r=a.min,_=a.max,c=(this._wmsVersion>=1.3&&this._crs===Dr?[r.y,r.x,_.y,_.x]:[r.x,r.y,_.x,_.y]).join(","),g=Xe.prototype.getTileUrl.call(this,n);return g+z(this.wmsParams,g,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+c},setParams:function(n,t){return l(this.wmsParams,n),t||this.redraw(),this}});function T_(n,t){return new zr(n,t)}Xe.WMS=zr,Mr.wms=T_;var Ft=yt.extend({options:{padding:.1},initialize:function(n){Z(this,n),d(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),q(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,t){var e=this._map.getZoomScale(t,this._zoom),a=this._map.getSize().multiplyBy(.5+this.options.padding),r=this._map.project(this._center,t),_=a.multiplyBy(-e).add(r).subtract(this._map._getNewPixelOrigin(n,t));R.any3d?Et(this._container,_,e):kn(this._container,_)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,t=this._map.getSize(),e=this._map.containerPointToLayerPoint(t.multiplyBy(-n)).round();this._bounds=new mn(e,e.add(t.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Er=Ft.extend({options:{tolerance:0},getEvents:function(){var n=Ft.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Ft.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");V(n,"mousemove",this._onMouseMove,this),V(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),V(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){Zn(this._redrawRequest),delete this._ctx,gn(this._container),dn(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var t in this._layers)n=this._layers[t],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Ft.prototype._update.call(this);var n=this._bounds,t=this._container,e=n.getSize(),a=R.retina?2:1;kn(t,n.min),t.width=a*e.x,t.height=a*e.y,t.style.width=e.x+"px",t.style.height=e.y+"px",R.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){Ft.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[d(n)]=n;var t=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=t),this._drawLast=t,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var t=n._order,e=t.next,a=t.prev;e?e.prev=a:this._drawLast=a,a?a.next=e:this._drawFirst=e,delete n._order,delete this._layers[d(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var t=n.options.dashArray.split(/[, ]+/),e=[],a,r;for(r=0;r<t.length;r++){if(a=Number(t[r]),isNaN(a))return;e.push(a)}n.options._dashArray=e}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||Tn(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var t=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new mn,this._redrawBounds.extend(n._pxBounds.min.subtract([t,t])),this._redrawBounds.extend(n._pxBounds.max.add([t,t]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var t=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,t.x,t.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,t=this._redrawBounds;if(this._ctx.save(),t){var e=t.getSize();this._ctx.beginPath(),this._ctx.rect(t.min.x,t.min.y,e.x,e.y),this._ctx.clip()}this._drawing=!0;for(var a=this._drawFirst;a;a=a.next)n=a.layer,(!t||n._pxBounds&&n._pxBounds.intersects(t))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,t){if(this._drawing){var e,a,r,_,c=n._parts,g=c.length,v=this._ctx;if(g){for(v.beginPath(),e=0;e<g;e++){for(a=0,r=c[e].length;a<r;a++)_=c[e][a],v[a?"lineTo":"moveTo"](_.x,_.y);t&&v.closePath()}this._fillStroke(v,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var t=n._point,e=this._ctx,a=Math.max(Math.round(n._radius),1),r=(Math.max(Math.round(n._radiusY),1)||a)/a;r!==1&&(e.save(),e.scale(1,r)),e.beginPath(),e.arc(t.x,t.y/r,a,0,Math.PI*2,!1),r!==1&&e.restore(),this._fillStroke(e,n)}},_fillStroke:function(n,t){var e=t.options;e.fill&&(n.globalAlpha=e.fillOpacity,n.fillStyle=e.fillColor||e.color,n.fill(e.fillRule||"evenodd")),e.stroke&&e.weight!==0&&(n.setLineDash&&n.setLineDash(t.options&&t.options._dashArray||[]),n.globalAlpha=e.opacity,n.lineWidth=e.weight,n.strokeStyle=e.color,n.lineCap=e.lineCap,n.lineJoin=e.lineJoin,n.stroke())},_onClick:function(n){for(var t=this._map.mouseEventToLayerPoint(n),e,a,r=this._drawFirst;r;r=r.next)e=r.layer,e.options.interactive&&e._containsPoint(t)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(e))&&(a=e);this._fireEvent(a?[a]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var t=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,t)}},_handleMouseOut:function(n){var t=this._hoveredLayer;t&&(yn(this._container,"leaflet-interactive"),this._fireEvent([t],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,t){if(!this._mouseHoverThrottled){for(var e,a,r=this._drawFirst;r;r=r.next)e=r.layer,e.options.interactive&&e._containsPoint(t)&&(a=e);a!==this._hoveredLayer&&(this._handleMouseOut(n),a&&(q(this._container,"leaflet-interactive"),this._fireEvent([a],n,"mouseover"),this._hoveredLayer=a)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(f(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,t,e){this._map._fireDOMEvent(t,e||t.type,n)},_bringToFront:function(n){var t=n._order;if(t){var e=t.next,a=t.prev;if(e)e.prev=a;else return;a?a.next=e:e&&(this._drawFirst=e),t.prev=this._drawLast,this._drawLast.next=t,t.next=null,this._drawLast=t,this._requestRedraw(n)}},_bringToBack:function(n){var t=n._order;if(t){var e=t.next,a=t.prev;if(a)a.next=e;else return;e?e.prev=a:a&&(this._drawLast=a),t.prev=null,t.next=this._drawFirst,this._drawFirst.prev=t,this._drawFirst=t,this._requestRedraw(n)}}});function Cr(n){return R.canvas?new Er(n):null}var $i=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),A_={_initContainer:function(){this._container=an("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Ft.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var t=n._container=$i("shape");q(t,"leaflet-vml-shape "+(this.options.className||"")),t.coordsize="1 1",n._path=$i("path"),t.appendChild(n._path),this._updateStyle(n),this._layers[d(n)]=n},_addPath:function(n){var t=n._container;this._container.appendChild(t),n.options.interactive&&n.addInteractiveTarget(t)},_removePath:function(n){var t=n._container;gn(t),n.removeInteractiveTarget(t),delete this._layers[d(n)]},_updateStyle:function(n){var t=n._stroke,e=n._fill,a=n.options,r=n._container;r.stroked=!!a.stroke,r.filled=!!a.fill,a.stroke?(t||(t=n._stroke=$i("stroke")),r.appendChild(t),t.weight=a.weight+"px",t.color=a.color,t.opacity=a.opacity,a.dashArray?t.dashStyle=X(a.dashArray)?a.dashArray.join(" "):a.dashArray.replace(/( *, *)/g," "):t.dashStyle="",t.endcap=a.lineCap.replace("butt","flat"),t.joinstyle=a.lineJoin):t&&(r.removeChild(t),n._stroke=null),a.fill?(e||(e=n._fill=$i("fill")),r.appendChild(e),e.color=a.fillColor||a.color,e.opacity=a.fillOpacity):e&&(r.removeChild(e),n._fill=null)},_updateCircle:function(n){var t=n._point.round(),e=Math.round(n._radius),a=Math.round(n._radiusY||e);this._setPath(n,n._empty()?"M0 0":"AL "+t.x+","+t.y+" "+e+","+a+" 0,"+65535*360)},_setPath:function(n,t){n._path.v=t},_bringToFront:function(n){Vt(n._container)},_bringToBack:function(n){Ut(n._container)}},ja=R.vml?$i:ci,qi=Ft.extend({_initContainer:function(){this._container=ja("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=ja("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){gn(this._container),dn(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Ft.prototype._update.call(this);var n=this._bounds,t=n.getSize(),e=this._container;(!this._svgSize||!this._svgSize.equals(t))&&(this._svgSize=t,e.setAttribute("width",t.x),e.setAttribute("height",t.y)),kn(e,n.min),e.setAttribute("viewBox",[n.min.x,n.min.y,t.x,t.y].join(" ")),this.fire("update")}},_initPath:function(n){var t=n._path=ja("path");n.options.className&&q(t,n.options.className),n.options.interactive&&q(t,"leaflet-interactive"),this._updateStyle(n),this._layers[d(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){gn(n._path),n.removeInteractiveTarget(n._path),delete this._layers[d(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var t=n._path,e=n.options;t&&(e.stroke?(t.setAttribute("stroke",e.color),t.setAttribute("stroke-opacity",e.opacity),t.setAttribute("stroke-width",e.weight),t.setAttribute("stroke-linecap",e.lineCap),t.setAttribute("stroke-linejoin",e.lineJoin),e.dashArray?t.setAttribute("stroke-dasharray",e.dashArray):t.removeAttribute("stroke-dasharray"),e.dashOffset?t.setAttribute("stroke-dashoffset",e.dashOffset):t.removeAttribute("stroke-dashoffset")):t.setAttribute("stroke","none"),e.fill?(t.setAttribute("fill",e.fillColor||e.color),t.setAttribute("fill-opacity",e.fillOpacity),t.setAttribute("fill-rule",e.fillRule||"evenodd")):t.setAttribute("fill","none"))},_updatePoly:function(n,t){this._setPath(n,fi(n._parts,t))},_updateCircle:function(n){var t=n._point,e=Math.max(Math.round(n._radius),1),a=Math.max(Math.round(n._radiusY),1)||e,r="a"+e+","+a+" 0 1,0 ",_=n._empty()?"M0 0":"M"+(t.x-e)+","+t.y+r+e*2+",0 "+r+-e*2+",0 ";this._setPath(n,_)},_setPath:function(n,t){n._path.setAttribute("d",t)},_bringToFront:function(n){Vt(n._path)},_bringToBack:function(n){Ut(n._path)}});R.vml&&qi.include(A_);function Or(n){return R.svg||R.vml?new qi(n):null}w.include({getRenderer:function(n){var t=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return t||(t=this._renderer=this._createRenderer()),this.hasLayer(t)||this.addLayer(t),t},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var t=this._paneRenderers[n];return t===void 0&&(t=this._createRenderer({pane:n}),this._paneRenderers[n]=t),t},_createRenderer:function(n){return this.options.preferCanvas&&Cr(n)||Or(n)}});var Ir=Ye.extend({initialize:function(n,t){Ye.prototype.initialize.call(this,this._boundsToLatLngs(n),t)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=bn(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function M_(n,t){return new Ir(n,t)}qi.create=ja,qi.pointsToPath=fi,Nt.geometryToLayer=Ha,Nt.coordsToLatLng=Bo,Nt.coordsToLatLngs=Ga,Nt.latLngToCoords=No,Nt.latLngsToCoords=Ka,Nt.getFeature=Je,Nt.asFeature=Va,w.mergeOptions({boxZoom:!0});var Zr=rn.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){V(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){dn(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){gn(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),ue(),Oi(),this._startPoint=this._map.mouseEventToContainerPoint(n),V(document,{contextmenu:It,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=an("div","leaflet-zoom-box",this._container),q(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var t=new mn(this._point,this._startPoint),e=t.getSize();kn(this._box,t.min),this._box.style.width=e.x+"px",this._box.style.height=e.y+"px"},_finish:function(){this._moved&&(gn(this._box),yn(this._container,"leaflet-crosshair")),$t(),Ii(),dn(document,{contextmenu:It,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(f(this._resetState,this),0);var t=new En(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(t).fire("boxzoomend",{boxZoomBounds:t})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});w.addInitHook("addHandler","boxZoom",Zr),w.mergeOptions({doubleClickZoom:!0});var Rr=rn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var t=this._map,e=t.getZoom(),a=t.options.zoomDelta,r=n.originalEvent.shiftKey?e-a:e+a;t.options.doubleClickZoom==="center"?t.setZoom(r):t.setZoomAround(n.containerPoint,r)}});w.addInitHook("addHandler","doubleClickZoom",Rr),w.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Br=rn.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new Hn(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}q(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){yn(this._map._container,"leaflet-grab"),yn(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var t=bn(this._map.options.maxBounds);this._offsetLimit=Rn(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var t=this._lastTime=+new Date,e=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(e),this._times.push(t),this._prunePositions(t)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),t=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=t.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,t){return n-(n-t)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),t=this._offsetLimit;n.x<t.min.x&&(n.x=this._viscousLimit(n.x,t.min.x)),n.y<t.min.y&&(n.y=this._viscousLimit(n.y,t.min.y)),n.x>t.max.x&&(n.x=this._viscousLimit(n.x,t.max.x)),n.y>t.max.y&&(n.y=this._viscousLimit(n.y,t.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,t=Math.round(n/2),e=this._initialWorldOffset,a=this._draggable._newPos.x,r=(a-t+e)%n+t-e,_=(a+t+e)%n-t-e,c=Math.abs(r+e)<Math.abs(_+e)?r:_;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=c},_onDragEnd:function(n){var t=this._map,e=t.options,a=!e.inertia||n.noInertia||this._times.length<2;if(t.fire("dragend",n),a)t.fire("moveend");else{this._prunePositions(+new Date);var r=this._lastPos.subtract(this._positions[0]),_=(this._lastTime-this._times[0])/1e3,c=e.easeLinearity,g=r.multiplyBy(c/_),v=g.distanceTo([0,0]),x=Math.min(e.inertiaMaxSpeed,v),M=g.multiplyBy(x/v),W=x/(e.inertiaDeceleration*c),Q=M.multiplyBy(-W/2).round();!Q.x&&!Q.y?t.fire("moveend"):(Q=t._limitOffset(Q,t.options.maxBounds),Tn(function(){t.panBy(Q,{duration:W,easeLinearity:c,noMoveStart:!0,animate:!0})}))}}});w.addInitHook("addHandler","dragging",Br),w.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Nr=rn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),V(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),dn(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,t=document.documentElement,e=n.scrollTop||t.scrollTop,a=n.scrollLeft||t.scrollLeft;this._map._container.focus(),window.scrollTo(a,e)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var t=this._panKeys={},e=this.keyCodes,a,r;for(a=0,r=e.left.length;a<r;a++)t[e.left[a]]=[-1*n,0];for(a=0,r=e.right.length;a<r;a++)t[e.right[a]]=[n,0];for(a=0,r=e.down.length;a<r;a++)t[e.down[a]]=[0,n];for(a=0,r=e.up.length;a<r;a++)t[e.up[a]]=[0,-1*n]},_setZoomDelta:function(n){var t=this._zoomKeys={},e=this.keyCodes,a,r;for(a=0,r=e.zoomIn.length;a<r;a++)t[e.zoomIn[a]]=n;for(a=0,r=e.zoomOut.length;a<r;a++)t[e.zoomOut[a]]=-n},_addHooks:function(){V(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){dn(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var t=n.keyCode,e=this._map,a;if(t in this._panKeys){if(!e._panAnim||!e._panAnim._inProgress)if(a=this._panKeys[t],n.shiftKey&&(a=K(a).multiplyBy(3)),e.options.maxBounds&&(a=e._limitOffset(K(a),e.options.maxBounds)),e.options.worldCopyJump){var r=e.wrapLatLng(e.unproject(e.project(e.getCenter()).add(a)));e.panTo(r)}else e.panBy(a)}else if(t in this._zoomKeys)e.setZoom(e.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[t]);else if(t===27&&e._popup&&e._popup.options.closeOnEscapeKey)e.closePopup();else return;It(n)}}});w.addInitHook("addHandler","keyboard",Nr),w.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Fr=rn.extend({addHooks:function(){V(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){dn(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var t=Na(n),e=this._map.options.wheelDebounceTime;this._delta+=t,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var a=Math.max(e-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(f(this._performZoom,this),a),It(n)},_performZoom:function(){var n=this._map,t=n.getZoom(),e=this._map.options.zoomSnap||0;n._stop();var a=this._delta/(this._map.options.wheelPxPerZoomLevel*4),r=4*Math.log(2/(1+Math.exp(-Math.abs(a))))/Math.LN2,_=e?Math.ceil(r/e)*e:r,c=n._limitZoom(t+(this._delta>0?_:-_))-t;this._delta=0,this._startTime=null,c&&(n.options.scrollWheelZoom==="center"?n.setZoom(t+c):n.setZoomAround(this._lastMousePos,t+c))}});w.addInitHook("addHandler","scrollWheelZoom",Fr);var z_=600;w.mergeOptions({tapHold:R.touchNative&&R.safari&&R.mobile,tapTolerance:15});var Wr=rn.extend({addHooks:function(){V(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){dn(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var t=n.touches[0];this._startPos=this._newPos=new U(t.clientX,t.clientY),this._holdTimeout=setTimeout(f(function(){this._cancel(),this._isTapValid()&&(V(document,"touchend",Cn),V(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",t))},this),z_),V(document,"touchend touchcancel contextmenu",this._cancel,this),V(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){dn(document,"touchend",Cn),dn(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),dn(document,"touchend touchcancel contextmenu",this._cancel,this),dn(document,"touchmove",this._onMove,this)},_onMove:function(n){var t=n.touches[0];this._newPos=new U(t.clientX,t.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,t){var e=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:t.screenX,screenY:t.screenY,clientX:t.clientX,clientY:t.clientY});e._simulated=!0,t.target.dispatchEvent(e)}});w.addInitHook("addHandler","tapHold",Wr),w.mergeOptions({touchZoom:R.touch,bounceAtZoomLimits:!0});var Hr=rn.extend({addHooks:function(){q(this._map._container,"leaflet-touch-zoom"),V(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){yn(this._map._container,"leaflet-touch-zoom"),dn(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var t=this._map;if(!(!n.touches||n.touches.length!==2||t._animatingZoom||this._zooming)){var e=t.mouseEventToContainerPoint(n.touches[0]),a=t.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=t.getSize()._divideBy(2),this._startLatLng=t.containerPointToLatLng(this._centerPoint),t.options.touchZoom!=="center"&&(this._pinchStartLatLng=t.containerPointToLatLng(e.add(a)._divideBy(2))),this._startDist=e.distanceTo(a),this._startZoom=t.getZoom(),this._moved=!1,this._zooming=!0,t._stop(),V(document,"touchmove",this._onTouchMove,this),V(document,"touchend touchcancel",this._onTouchEnd,this),Cn(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var t=this._map,e=t.mouseEventToContainerPoint(n.touches[0]),a=t.mouseEventToContainerPoint(n.touches[1]),r=e.distanceTo(a)/this._startDist;if(this._zoom=t.getScaleZoom(r,this._startZoom),!t.options.bounceAtZoomLimits&&(this._zoom<t.getMinZoom()&&r<1||this._zoom>t.getMaxZoom()&&r>1)&&(this._zoom=t._limitZoom(this._zoom)),t.options.touchZoom==="center"){if(this._center=this._startLatLng,r===1)return}else{var _=e._add(a)._divideBy(2)._subtract(this._centerPoint);if(r===1&&_.x===0&&_.y===0)return;this._center=t.unproject(t.project(this._pinchStartLatLng,this._zoom).subtract(_),this._zoom)}this._moved||(t._moveStart(!0,!1),this._moved=!0),Zn(this._animRequest);var c=f(t._move,t,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=Tn(c,this,!0),Cn(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,Zn(this._animRequest),dn(document,"touchmove",this._onTouchMove,this),dn(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});w.addInitHook("addHandler","touchZoom",Hr),w.BoxZoom=Zr,w.DoubleClickZoom=Rr,w.Drag=Br,w.Keyboard=Nr,w.ScrollWheelZoom=Fr,w.TapHold=Wr,w.TouchZoom=Hr,s.Bounds=mn,s.Browser=R,s.CRS=$n,s.Canvas=Er,s.Circle=Ro,s.CircleMarker=Wa,s.Class=at,s.Control=$,s.DivIcon=Ar,s.DivOverlay=Lt,s.DomEvent=Oo,s.DomUtil=Eo,s.Draggable=Hn,s.Evented=_t,s.FeatureGroup=Rt,s.GeoJSON=Nt,s.GridLayer=Ui,s.Handler=rn,s.Icon=je,s.ImageOverlay=Ua,s.LatLng=_n,s.LatLngBounds=En,s.Layer=yt,s.LayerGroup=qe,s.LineUtil=__,s.Map=w,s.Marker=Fa,s.Mixin=Zt,s.Path=jt,s.Point=U,s.PolyUtil=Wi,s.Polygon=Ye,s.Polyline=Bt,s.Popup=$a,s.PosAnimation=b,s.Projection=l_,s.Rectangle=Ir,s.Renderer=Ft,s.SVG=qi,s.SVGOverlay=Tr,s.TileLayer=Xe,s.Tooltip=qa,s.Transformation=di,s.Util=Me,s.VideoOverlay=Lr,s.bind=f,s.bounds=Rn,s.canvas=Cr,s.circle=g_,s.circleMarker=m_,s.control=A,s.divIcon=P_,s.extend=l,s.featureGroup=c_,s.geoJSON=Pr,s.geoJson=v_,s.gridLayer=L_,s.icon=f_,s.imageOverlay=b_,s.latLng=tn,s.latLngBounds=bn,s.layerGroup=d_,s.map=B,s.marker=p_,s.point=K,s.polygon=w_,s.polyline=y_,s.popup=S_,s.rectangle=M_,s.setOptions=Z,s.stamp=d,s.svg=Or,s.svgOverlay=D_,s.tileLayer=Mr,s.tooltip=x_,s.transformation=Ht,s.version=h,s.videoOverlay=k_;var E_=window.L;s.noConflict=function(){return window.L=E_,this},window.L=s}))})(na,na.exports)),na.exports}var Ph=xh();const hn=Dh(Ph),Lh=`window.SOLAR_GAP_DATA = {
  "meta": {
    "title": "SolarGap Schweiz",
    "region": "Kanton Thurgau Demo-Ausschnitt",
    "research_question": "Wo ist das Delta zwischen theoretisch möglichem und aktuell realisiertem Solarausbau auf Gemeindeebene am grössten?",
    "data_note": "Demo-Daten für UI und Methodik. Die Pipeline ist für GeoAdmin-Daten vorbereitet."
  },
  "municipalities": [
    {
      "municipality_id": "tg-frauenfeld",
      "name": "Frauenfeld",
      "canton": "TG",
      "population": 48300,
      "center_lon": 8.86,
      "center_lat": 47.56,
      "polygon": [
        [
          8.8225,
          47.5375
        ],
        [
          8.8975,
          47.5375
        ],
        [
          8.8975,
          47.5825
        ],
        [
          8.8225,
          47.5825
        ],
        [
          8.8225,
          47.5375
        ]
      ],
      "roof_count": 90,
      "high_potential_roofs": 38,
      "gap_roofs": 23,
      "existing_pv_roofs": 27,
      "total_potential_kwh": 1515852.0,
      "high_potential_kwh": 829836.0,
      "unused_potential_kwh": 497946.0,
      "realised_potential_kwh": 462453.0,
      "gap_area_m2": 3041.6,
      "gap_rate": 0.6000535045,
      "pv_penetration_rate": 0.7105263158,
      "roof_density": 0.4761904762,
      "market_score": 0.0,
      "unused_potential_mwh": 497.9,
      "realised_potential_mwh": 462.5,
      "gap_rate_pct": 60.0,
      "pv_penetration_pct": 71.1
    },
    {
      "municipality_id": "tg-kreuzlingen",
      "name": "Kreuzlingen",
      "canton": "TG",
      "population": 23000,
      "center_lon": 9.18,
      "center_lat": 47.65,
      "polygon": [
        [
          9.15,
          47.6325
        ],
        [
          9.21,
          47.6325
        ],
        [
          9.21,
          47.6675
        ],
        [
          9.15,
          47.6675
        ],
        [
          9.15,
          47.6325
        ]
      ],
      "roof_count": 101,
      "high_potential_roofs": 51,
      "gap_roofs": 35,
      "existing_pv_roofs": 27,
      "total_potential_kwh": 1360812.0,
      "high_potential_kwh": 910080.0,
      "unused_potential_kwh": 632580.0,
      "realised_potential_kwh": 367420.0,
      "gap_area_m2": 4298.7,
      "gap_rate": 0.6950817511,
      "pv_penetration_rate": 0.5294117647,
      "roof_density": 1.5217391304,
      "market_score": 28.4,
      "unused_potential_mwh": 632.6,
      "realised_potential_mwh": 367.4,
      "gap_rate_pct": 69.5,
      "pv_penetration_pct": 52.9
    },
    {
      "municipality_id": "tg-weinfelden",
      "name": "Weinfelden",
      "canton": "TG",
      "population": 11800,
      "center_lon": 9.11,
      "center_lat": 47.57,
      "polygon": [
        [
          9.0825,
          47.5525
        ],
        [
          9.1375,
          47.5525
        ],
        [
          9.1375,
          47.5875
        ],
        [
          9.0825,
          47.5875
        ],
        [
          9.0825,
          47.5525
        ]
      ],
      "roof_count": 112,
      "high_potential_roofs": 52,
      "gap_roofs": 37,
      "existing_pv_roofs": 26,
      "total_potential_kwh": 1371936.0,
      "high_potential_kwh": 842728.0,
      "unused_potential_kwh": 591997.0,
      "realised_potential_kwh": 346757.0,
      "gap_area_m2": 4588.1,
      "gap_rate": 0.7024769558,
      "pv_penetration_rate": 0.5,
      "roof_density": 3.1355932203,
      "market_score": 29.6,
      "unused_potential_mwh": 592.0,
      "realised_potential_mwh": 346.8,
      "gap_rate_pct": 70.2,
      "pv_penetration_pct": 50.0
    },
    {
      "municipality_id": "tg-amriswil",
      "name": "Amriswil",
      "canton": "TG",
      "population": 14400,
      "center_lon": 9.3,
      "center_lat": 47.55,
      "polygon": [
        [
          9.2725,
          47.53
        ],
        [
          9.3275,
          47.53
        ],
        [
          9.3275,
          47.57
        ],
        [
          9.2725,
          47.57
        ],
        [
          9.2725,
          47.53
        ]
      ],
      "roof_count": 123,
      "high_potential_roofs": 63,
      "gap_roofs": 41,
      "existing_pv_roofs": 31,
      "total_potential_kwh": 1938627.0,
      "high_potential_kwh": 1335148.0,
      "unused_potential_kwh": 827387.0,
      "realised_potential_kwh": 633764.0,
      "gap_area_m2": 5437.6,
      "gap_rate": 0.6196968426,
      "pv_penetration_rate": 0.4920634921,
      "roof_density": 2.8472222222,
      "market_score": 40.0,
      "unused_potential_mwh": 827.4,
      "realised_potential_mwh": 633.8,
      "gap_rate_pct": 62.0,
      "pv_penetration_pct": 49.2
    },
    {
      "municipality_id": "tg-arbon",
      "name": "Arbon",
      "canton": "TG",
      "population": 15700,
      "center_lon": 9.43,
      "center_lat": 47.52,
      "polygon": [
        [
          9.405,
          47.5025
        ],
        [
          9.455,
          47.5025
        ],
        [
          9.455,
          47.5375
        ],
        [
          9.405,
          47.5375
        ],
        [
          9.405,
          47.5025
        ]
      ],
      "roof_count": 134,
      "high_potential_roofs": 63,
      "gap_roofs": 44,
      "existing_pv_roofs": 30,
      "total_potential_kwh": 1731012.0,
      "high_potential_kwh": 1034540.0,
      "unused_potential_kwh": 745420.0,
      "realised_potential_kwh": 402589.0,
      "gap_area_m2": 5432.4,
      "gap_rate": 0.7205327972,
      "pv_penetration_rate": 0.4761904762,
      "roof_density": 2.8025477707,
      "market_score": 45.9,
      "unused_potential_mwh": 745.4,
      "realised_potential_mwh": 402.6,
      "gap_rate_pct": 72.1,
      "pv_penetration_pct": 47.6
    },
    {
      "municipality_id": "tg-romanshorn",
      "name": "Romanshorn",
      "canton": "TG",
      "population": 11600,
      "center_lon": 9.38,
      "center_lat": 47.57,
      "polygon": [
        [
          9.3575,
          47.555
        ],
        [
          9.4025,
          47.555
        ],
        [
          9.4025,
          47.585
        ],
        [
          9.3575,
          47.585
        ],
        [
          9.3575,
          47.555
        ]
      ],
      "roof_count": 145,
      "high_potential_roofs": 66,
      "gap_roofs": 50,
      "existing_pv_roofs": 29,
      "total_potential_kwh": 1818563.0,
      "high_potential_kwh": 1018463.0,
      "unused_potential_kwh": 766646.0,
      "realised_potential_kwh": 366273.0,
      "gap_area_m2": 6300.8,
      "gap_rate": 0.7527480134,
      "pv_penetration_rate": 0.4393939394,
      "roof_density": 4.3103448276,
      "market_score": 56.1,
      "unused_potential_mwh": 766.6,
      "realised_potential_mwh": 366.3,
      "gap_rate_pct": 75.3,
      "pv_penetration_pct": 43.9
    },
    {
      "municipality_id": "tg-aadorf",
      "name": "Aadorf",
      "canton": "TG",
      "population": 9400,
      "center_lon": 8.9,
      "center_lat": 47.49,
      "polygon": [
        [
          8.8725,
          47.47
        ],
        [
          8.9275,
          47.47
        ],
        [
          8.9275,
          47.51
        ],
        [
          8.8725,
          47.51
        ],
        [
          8.8725,
          47.47
        ]
      ],
      "roof_count": 156,
      "high_potential_roofs": 79,
      "gap_roofs": 63,
      "existing_pv_roofs": 23,
      "total_potential_kwh": 1961942.0,
      "high_potential_kwh": 1248534.0,
      "unused_potential_kwh": 1022623.0,
      "realised_potential_kwh": 285490.0,
      "gap_area_m2": 9073.3,
      "gap_rate": 0.8190589924,
      "pv_penetration_rate": 0.2911392405,
      "roof_density": 6.7021276596,
      "market_score": 95.5,
      "unused_potential_mwh": 1022.6,
      "realised_potential_mwh": 285.5,
      "gap_rate_pct": 81.9,
      "pv_penetration_pct": 29.1
    },
    {
      "municipality_id": "tg-sirnach",
      "name": "Sirnach",
      "canton": "TG",
      "population": 8100,
      "center_lon": 8.99,
      "center_lat": 47.46,
      "polygon": [
        [
          8.965,
          47.4425
        ],
        [
          9.015,
          47.4425
        ],
        [
          9.015,
          47.4775
        ],
        [
          8.965,
          47.4775
        ],
        [
          8.965,
          47.4425
        ]
      ],
      "roof_count": 167,
      "high_potential_roofs": 84,
      "gap_roofs": 69,
      "existing_pv_roofs": 21,
      "total_potential_kwh": 1809520.0,
      "high_potential_kwh": 1136631.0,
      "unused_potential_kwh": 913058.0,
      "realised_potential_kwh": 256158.0,
      "gap_area_m2": 8496.9,
      "gap_rate": 0.8033020391,
      "pv_penetration_rate": 0.25,
      "roof_density": 8.5185185185,
      "market_score": 87.4,
      "unused_potential_mwh": 913.1,
      "realised_potential_mwh": 256.2,
      "gap_rate_pct": 80.3,
      "pv_penetration_pct": 25.0
    }
  ],
  "ranked": [
    {
      "municipality_id": "tg-aadorf",
      "name": "Aadorf",
      "canton": "TG",
      "population": 9400,
      "center_lon": 8.9,
      "center_lat": 47.49,
      "polygon": [
        [
          8.8725,
          47.47
        ],
        [
          8.9275,
          47.47
        ],
        [
          8.9275,
          47.51
        ],
        [
          8.8725,
          47.51
        ],
        [
          8.8725,
          47.47
        ]
      ],
      "roof_count": 156,
      "high_potential_roofs": 79,
      "gap_roofs": 63,
      "existing_pv_roofs": 23,
      "total_potential_kwh": 1961942.0,
      "high_potential_kwh": 1248534.0,
      "unused_potential_kwh": 1022623.0,
      "realised_potential_kwh": 285490.0,
      "gap_area_m2": 9073.3,
      "gap_rate": 0.8190589924,
      "pv_penetration_rate": 0.2911392405,
      "roof_density": 6.7021276596,
      "market_score": 95.5,
      "unused_potential_mwh": 1022.6,
      "realised_potential_mwh": 285.5,
      "gap_rate_pct": 81.9,
      "pv_penetration_pct": 29.1
    },
    {
      "municipality_id": "tg-sirnach",
      "name": "Sirnach",
      "canton": "TG",
      "population": 8100,
      "center_lon": 8.99,
      "center_lat": 47.46,
      "polygon": [
        [
          8.965,
          47.4425
        ],
        [
          9.015,
          47.4425
        ],
        [
          9.015,
          47.4775
        ],
        [
          8.965,
          47.4775
        ],
        [
          8.965,
          47.4425
        ]
      ],
      "roof_count": 167,
      "high_potential_roofs": 84,
      "gap_roofs": 69,
      "existing_pv_roofs": 21,
      "total_potential_kwh": 1809520.0,
      "high_potential_kwh": 1136631.0,
      "unused_potential_kwh": 913058.0,
      "realised_potential_kwh": 256158.0,
      "gap_area_m2": 8496.9,
      "gap_rate": 0.8033020391,
      "pv_penetration_rate": 0.25,
      "roof_density": 8.5185185185,
      "market_score": 87.4,
      "unused_potential_mwh": 913.1,
      "realised_potential_mwh": 256.2,
      "gap_rate_pct": 80.3,
      "pv_penetration_pct": 25.0
    },
    {
      "municipality_id": "tg-romanshorn",
      "name": "Romanshorn",
      "canton": "TG",
      "population": 11600,
      "center_lon": 9.38,
      "center_lat": 47.57,
      "polygon": [
        [
          9.3575,
          47.555
        ],
        [
          9.4025,
          47.555
        ],
        [
          9.4025,
          47.585
        ],
        [
          9.3575,
          47.585
        ],
        [
          9.3575,
          47.555
        ]
      ],
      "roof_count": 145,
      "high_potential_roofs": 66,
      "gap_roofs": 50,
      "existing_pv_roofs": 29,
      "total_potential_kwh": 1818563.0,
      "high_potential_kwh": 1018463.0,
      "unused_potential_kwh": 766646.0,
      "realised_potential_kwh": 366273.0,
      "gap_area_m2": 6300.8,
      "gap_rate": 0.7527480134,
      "pv_penetration_rate": 0.4393939394,
      "roof_density": 4.3103448276,
      "market_score": 56.1,
      "unused_potential_mwh": 766.6,
      "realised_potential_mwh": 366.3,
      "gap_rate_pct": 75.3,
      "pv_penetration_pct": 43.9
    },
    {
      "municipality_id": "tg-arbon",
      "name": "Arbon",
      "canton": "TG",
      "population": 15700,
      "center_lon": 9.43,
      "center_lat": 47.52,
      "polygon": [
        [
          9.405,
          47.5025
        ],
        [
          9.455,
          47.5025
        ],
        [
          9.455,
          47.5375
        ],
        [
          9.405,
          47.5375
        ],
        [
          9.405,
          47.5025
        ]
      ],
      "roof_count": 134,
      "high_potential_roofs": 63,
      "gap_roofs": 44,
      "existing_pv_roofs": 30,
      "total_potential_kwh": 1731012.0,
      "high_potential_kwh": 1034540.0,
      "unused_potential_kwh": 745420.0,
      "realised_potential_kwh": 402589.0,
      "gap_area_m2": 5432.4,
      "gap_rate": 0.7205327972,
      "pv_penetration_rate": 0.4761904762,
      "roof_density": 2.8025477707,
      "market_score": 45.9,
      "unused_potential_mwh": 745.4,
      "realised_potential_mwh": 402.6,
      "gap_rate_pct": 72.1,
      "pv_penetration_pct": 47.6
    },
    {
      "municipality_id": "tg-amriswil",
      "name": "Amriswil",
      "canton": "TG",
      "population": 14400,
      "center_lon": 9.3,
      "center_lat": 47.55,
      "polygon": [
        [
          9.2725,
          47.53
        ],
        [
          9.3275,
          47.53
        ],
        [
          9.3275,
          47.57
        ],
        [
          9.2725,
          47.57
        ],
        [
          9.2725,
          47.53
        ]
      ],
      "roof_count": 123,
      "high_potential_roofs": 63,
      "gap_roofs": 41,
      "existing_pv_roofs": 31,
      "total_potential_kwh": 1938627.0,
      "high_potential_kwh": 1335148.0,
      "unused_potential_kwh": 827387.0,
      "realised_potential_kwh": 633764.0,
      "gap_area_m2": 5437.6,
      "gap_rate": 0.6196968426,
      "pv_penetration_rate": 0.4920634921,
      "roof_density": 2.8472222222,
      "market_score": 40.0,
      "unused_potential_mwh": 827.4,
      "realised_potential_mwh": 633.8,
      "gap_rate_pct": 62.0,
      "pv_penetration_pct": 49.2
    },
    {
      "municipality_id": "tg-weinfelden",
      "name": "Weinfelden",
      "canton": "TG",
      "population": 11800,
      "center_lon": 9.11,
      "center_lat": 47.57,
      "polygon": [
        [
          9.0825,
          47.5525
        ],
        [
          9.1375,
          47.5525
        ],
        [
          9.1375,
          47.5875
        ],
        [
          9.0825,
          47.5875
        ],
        [
          9.0825,
          47.5525
        ]
      ],
      "roof_count": 112,
      "high_potential_roofs": 52,
      "gap_roofs": 37,
      "existing_pv_roofs": 26,
      "total_potential_kwh": 1371936.0,
      "high_potential_kwh": 842728.0,
      "unused_potential_kwh": 591997.0,
      "realised_potential_kwh": 346757.0,
      "gap_area_m2": 4588.1,
      "gap_rate": 0.7024769558,
      "pv_penetration_rate": 0.5,
      "roof_density": 3.1355932203,
      "market_score": 29.6,
      "unused_potential_mwh": 592.0,
      "realised_potential_mwh": 346.8,
      "gap_rate_pct": 70.2,
      "pv_penetration_pct": 50.0
    },
    {
      "municipality_id": "tg-kreuzlingen",
      "name": "Kreuzlingen",
      "canton": "TG",
      "population": 23000,
      "center_lon": 9.18,
      "center_lat": 47.65,
      "polygon": [
        [
          9.15,
          47.6325
        ],
        [
          9.21,
          47.6325
        ],
        [
          9.21,
          47.6675
        ],
        [
          9.15,
          47.6675
        ],
        [
          9.15,
          47.6325
        ]
      ],
      "roof_count": 101,
      "high_potential_roofs": 51,
      "gap_roofs": 35,
      "existing_pv_roofs": 27,
      "total_potential_kwh": 1360812.0,
      "high_potential_kwh": 910080.0,
      "unused_potential_kwh": 632580.0,
      "realised_potential_kwh": 367420.0,
      "gap_area_m2": 4298.7,
      "gap_rate": 0.6950817511,
      "pv_penetration_rate": 0.5294117647,
      "roof_density": 1.5217391304,
      "market_score": 28.4,
      "unused_potential_mwh": 632.6,
      "realised_potential_mwh": 367.4,
      "gap_rate_pct": 69.5,
      "pv_penetration_pct": 52.9
    },
    {
      "municipality_id": "tg-frauenfeld",
      "name": "Frauenfeld",
      "canton": "TG",
      "population": 48300,
      "center_lon": 8.86,
      "center_lat": 47.56,
      "polygon": [
        [
          8.8225,
          47.5375
        ],
        [
          8.8975,
          47.5375
        ],
        [
          8.8975,
          47.5825
        ],
        [
          8.8225,
          47.5825
        ],
        [
          8.8225,
          47.5375
        ]
      ],
      "roof_count": 90,
      "high_potential_roofs": 38,
      "gap_roofs": 23,
      "existing_pv_roofs": 27,
      "total_potential_kwh": 1515852.0,
      "high_potential_kwh": 829836.0,
      "unused_potential_kwh": 497946.0,
      "realised_potential_kwh": 462453.0,
      "gap_area_m2": 3041.6,
      "gap_rate": 0.6000535045,
      "pv_penetration_rate": 0.7105263158,
      "roof_density": 0.4761904762,
      "market_score": 0.0,
      "unused_potential_mwh": 497.9,
      "realised_potential_mwh": 462.5,
      "gap_rate_pct": 60.0,
      "pv_penetration_pct": 71.1
    }
  ],
  "roofs": [
    {
      "roof_id": "tg-frauenfeld-roof-003",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.834593,
      "lat": 47.573135,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 126.4,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8347069,
          47.5731811
        ],
        [
          8.8344791,
          47.5731811
        ],
        [
          8.8344791,
          47.5730889
        ],
        [
          8.8347069,
          47.5730889
        ],
        [
          8.8347069,
          47.5731811
        ]
      ],
      "area_m2": 175.5,
      "potential_kwh": 32323.0,
      "has_pv": false,
      "address_label": "Demo-Dach 4, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 32323.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 32.3
    },
    {
      "roof_id": "tg-frauenfeld-roof-005",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.877203,
      "lat": 47.578341,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 49.1,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8772795,
          47.5783676
        ],
        [
          8.8771265,
          47.5783676
        ],
        [
          8.8771265,
          47.5783144
        ],
        [
          8.8772795,
          47.5783144
        ],
        [
          8.8772795,
          47.5783676
        ]
      ],
      "area_m2": 68.2,
      "potential_kwh": 11377.0,
      "has_pv": false,
      "address_label": "Demo-Dach 6, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11377.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.4
    },
    {
      "roof_id": "tg-frauenfeld-roof-006",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.851821,
      "lat": 47.549019,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 84.4,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8517587,
          47.5490752
        ],
        [
          8.8517587,
          47.5489628
        ],
        [
          8.8518833,
          47.5489628
        ],
        [
          8.8518833,
          47.5490752
        ],
        [
          8.8517587,
          47.5490752
        ]
      ],
      "area_m2": 117.2,
      "potential_kwh": 16033.0,
      "has_pv": false,
      "address_label": "Demo-Dach 7, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16033.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.0
    },
    {
      "roof_id": "tg-frauenfeld-roof-009",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.841895,
      "lat": 47.559971,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 150.7,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8419636,
          47.5598798
        ],
        [
          8.8419636,
          47.5600622
        ],
        [
          8.8418264,
          47.5600622
        ],
        [
          8.8418264,
          47.5598798
        ],
        [
          8.8419636,
          47.5598798
        ]
      ],
      "area_m2": 209.3,
      "potential_kwh": 29730.0,
      "has_pv": false,
      "address_label": "Demo-Dach 10, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 29730.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 29.7
    },
    {
      "roof_id": "tg-frauenfeld-roof-010",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.845053,
      "lat": 47.563197,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 42.0,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8451291,
          47.56318
        ],
        [
          8.8450279,
          47.5632484
        ],
        [
          8.8449769,
          47.563214
        ],
        [
          8.8450781,
          47.5631456
        ],
        [
          8.8451291,
          47.56318
        ]
      ],
      "area_m2": 58.3,
      "potential_kwh": 10675.0,
      "has_pv": false,
      "address_label": "Demo-Dach 11, Frauenfeld",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10675.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.7
    },
    {
      "roof_id": "tg-frauenfeld-roof-017",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.833896,
      "lat": 47.55947,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 55.7,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.833979,
          47.5594658
        ],
        [
          8.8338898,
          47.559526
        ],
        [
          8.833813,
          47.5594742
        ],
        [
          8.8339022,
          47.559414
        ],
        [
          8.833979,
          47.5594658
        ]
      ],
      "area_m2": 77.3,
      "potential_kwh": 11503.0,
      "has_pv": false,
      "address_label": "Demo-Dach 18, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11503.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.5
    },
    {
      "roof_id": "tg-frauenfeld-roof-024",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.862286,
      "lat": 47.546399,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 139.7,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8623901,
          47.5464547
        ],
        [
          8.8621819,
          47.5464547
        ],
        [
          8.8621819,
          47.5463433
        ],
        [
          8.8623901,
          47.5463433
        ],
        [
          8.8623901,
          47.5464547
        ]
      ],
      "area_m2": 194.0,
      "potential_kwh": 32371.0,
      "has_pv": false,
      "address_label": "Demo-Dach 25, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 32371.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 32.4
    },
    {
      "roof_id": "tg-frauenfeld-roof-027",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.846471,
      "lat": 47.567431,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 156.4,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8466027,
          47.5674803
        ],
        [
          8.8463393,
          47.5674803
        ],
        [
          8.8463393,
          47.5673817
        ],
        [
          8.8466027,
          47.5673817
        ],
        [
          8.8466027,
          47.5674803
        ]
      ],
      "area_m2": 217.2,
      "potential_kwh": 39995.0,
      "has_pv": false,
      "address_label": "Demo-Dach 28, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 39995.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 40.0
    },
    {
      "roof_id": "tg-frauenfeld-roof-032",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.887028,
      "lat": 47.576471,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 114.0,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8871163,
          47.5765246
        ],
        [
          8.8869397,
          47.5765246
        ],
        [
          8.8869397,
          47.5764174
        ],
        [
          8.8871163,
          47.5764174
        ],
        [
          8.8871163,
          47.5765246
        ]
      ],
      "area_m2": 158.3,
      "potential_kwh": 27428.0,
      "has_pv": false,
      "address_label": "Demo-Dach 33, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 27428.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 27.4
    },
    {
      "roof_id": "tg-frauenfeld-roof-039",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.84792,
      "lat": 47.575082,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 97.8,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.847955,
          47.5751597
        ],
        [
          8.8478048,
          47.5750584
        ],
        [
          8.847885,
          47.5750043
        ],
        [
          8.8480352,
          47.5751056
        ],
        [
          8.847955,
          47.5751597
        ]
      ],
      "area_m2": 135.9,
      "potential_kwh": 20198.0,
      "has_pv": false,
      "address_label": "Demo-Dach 40, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20198.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.2
    },
    {
      "roof_id": "tg-frauenfeld-roof-046",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.855993,
      "lat": 47.578304,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 103.8,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8560034,
          47.5783806
        ],
        [
          8.8558794,
          47.578297
        ],
        [
          8.8559826,
          47.5782274
        ],
        [
          8.8561066,
          47.578311
        ],
        [
          8.8560034,
          47.5783806
        ]
      ],
      "area_m2": 144.2,
      "potential_kwh": 26382.0,
      "has_pv": false,
      "address_label": "Demo-Dach 47, Frauenfeld",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26382.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.4
    },
    {
      "roof_id": "tg-frauenfeld-roof-047",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.886811,
      "lat": 47.561453,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 29.0,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8868274,
          47.5614959
        ],
        [
          8.8867475,
          47.5614419
        ],
        [
          8.8867946,
          47.5614101
        ],
        [
          8.8868745,
          47.5614641
        ],
        [
          8.8868274,
          47.5614959
        ]
      ],
      "area_m2": 40.3,
      "potential_kwh": 6560.0,
      "has_pv": false,
      "address_label": "Demo-Dach 48, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6560.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.6
    },
    {
      "roof_id": "tg-frauenfeld-roof-053",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.890488,
      "lat": 47.564206,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 50.0,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8905633,
          47.5642336
        ],
        [
          8.8904127,
          47.5642336
        ],
        [
          8.8904127,
          47.5641784
        ],
        [
          8.8905633,
          47.5641784
        ],
        [
          8.8905633,
          47.5642336
        ]
      ],
      "area_m2": 69.4,
      "potential_kwh": 11586.0,
      "has_pv": false,
      "address_label": "Demo-Dach 54, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11586.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.6
    },
    {
      "roof_id": "tg-frauenfeld-roof-059",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.884761,
      "lat": 47.544146,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 61.7,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8848294,
          47.5441834
        ],
        [
          8.8846926,
          47.5441834
        ],
        [
          8.8846926,
          47.5441086
        ],
        [
          8.8848294,
          47.5441086
        ],
        [
          8.8848294,
          47.5441834
        ]
      ],
      "area_m2": 85.7,
      "potential_kwh": 16689.0,
      "has_pv": false,
      "address_label": "Demo-Dach 60, Frauenfeld",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16689.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.7
    },
    {
      "roof_id": "tg-frauenfeld-roof-060",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.862685,
      "lat": 47.556816,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 52.0,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.862695,
          47.5568704
        ],
        [
          8.8626044,
          47.5568093
        ],
        [
          8.862675,
          47.5567616
        ],
        [
          8.8627656,
          47.5568227
        ],
        [
          8.862695,
          47.5568704
        ]
      ],
      "area_m2": 72.2,
      "potential_kwh": 13216.0,
      "has_pv": false,
      "address_label": "Demo-Dach 61, Frauenfeld",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13216.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.2
    },
    {
      "roof_id": "tg-frauenfeld-roof-063",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.874123,
      "lat": 47.572871,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 75.7,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8742255,
          47.5728478
        ],
        [
          8.8740886,
          47.5729401
        ],
        [
          8.8740205,
          47.5728942
        ],
        [
          8.8741574,
          47.5728019
        ],
        [
          8.8742255,
          47.5728478
        ]
      ],
      "area_m2": 105.1,
      "potential_kwh": 18195.0,
      "has_pv": false,
      "address_label": "Demo-Dach 64, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18195.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.2
    },
    {
      "roof_id": "tg-frauenfeld-roof-065",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.876457,
      "lat": 47.555431,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 67.3,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8764848,
          47.5554952
        ],
        [
          8.8763618,
          47.5554123
        ],
        [
          8.8764292,
          47.5553668
        ],
        [
          8.8765522,
          47.5554497
        ],
        [
          8.8764848,
          47.5554952
        ]
      ],
      "area_m2": 93.5,
      "potential_kwh": 15223.0,
      "has_pv": false,
      "address_label": "Demo-Dach 66, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15223.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.2
    },
    {
      "roof_id": "tg-frauenfeld-roof-069",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.864957,
      "lat": 47.576212,
      "suitability": "hervorragend",
      "aspect_label": "Nordost",
      "aspect_deg": 45,
      "tilt_deg": 18,
      "orientation_factor": 0.55,
      "tilt_factor": 0.859,
      "usable_area_m2": 133.9,
      "specific_yield_kwh_m2": 113.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8648246,
          47.5762336
        ],
        [
          8.8649891,
          47.5761227
        ],
        [
          8.8650894,
          47.5761904
        ],
        [
          8.8649249,
          47.5763013
        ],
        [
          8.8648246,
          47.5762336
        ]
      ],
      "area_m2": 186.0,
      "potential_kwh": 18173.0,
      "has_pv": false,
      "address_label": "Demo-Dach 70, Frauenfeld",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18173.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.2
    },
    {
      "roof_id": "tg-frauenfeld-roof-070",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.872009,
      "lat": 47.56481,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 150.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.872114,
          47.5648695
        ],
        [
          8.871904,
          47.5648695
        ],
        [
          8.871904,
          47.5647505
        ],
        [
          8.872114,
          47.5647505
        ],
        [
          8.872114,
          47.5648695
        ]
      ],
      "area_m2": 209.0,
      "potential_kwh": 36210.0,
      "has_pv": false,
      "address_label": "Demo-Dach 71, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 36210.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 36.2
    },
    {
      "roof_id": "tg-frauenfeld-roof-075",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.859641,
      "lat": 47.553386,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 105.6,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8596662,
          47.5534648
        ],
        [
          8.8595243,
          47.553369
        ],
        [
          8.8596158,
          47.5533072
        ],
        [
          8.8597577,
          47.553403
        ],
        [
          8.8596662,
          47.5534648
        ]
      ],
      "area_m2": 146.7,
      "potential_kwh": 21809.0,
      "has_pv": false,
      "address_label": "Demo-Dach 76, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21809.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.8
    },
    {
      "roof_id": "tg-frauenfeld-roof-078",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.851748,
      "lat": 47.562021,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 116.7,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8518486,
          47.5620692
        ],
        [
          8.8516474,
          47.5620692
        ],
        [
          8.8516474,
          47.5619728
        ],
        [
          8.8518486,
          47.5619728
        ],
        [
          8.8518486,
          47.5620692
        ]
      ],
      "area_m2": 162.1,
      "potential_kwh": 28078.0,
      "has_pv": false,
      "address_label": "Demo-Dach 79, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 28078.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.1
    },
    {
      "roof_id": "tg-frauenfeld-roof-084",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.837899,
      "lat": 47.562375,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 101.2,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.838012,
          47.562363
        ],
        [
          8.8378813,
          47.5624512
        ],
        [
          8.837786,
          47.562387
        ],
        [
          8.8379167,
          47.5622988
        ],
        [
          8.838012,
          47.562363
        ]
      ],
      "area_m2": 140.5,
      "potential_kwh": 22041.0,
      "has_pv": false,
      "address_label": "Demo-Dach 85, Frauenfeld",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22041.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.0
    },
    {
      "roof_id": "tg-frauenfeld-roof-085",
      "municipality_id": "tg-frauenfeld",
      "lon": 8.842718,
      "lat": 47.560853,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 126.5,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8428455,
          47.5608354
        ],
        [
          8.842692,
          47.560939
        ],
        [
          8.8425905,
          47.5608706
        ],
        [
          8.842744,
          47.560767
        ],
        [
          8.8428455,
          47.5608354
        ]
      ],
      "area_m2": 175.7,
      "potential_kwh": 32151.0,
      "has_pv": false,
      "address_label": "Demo-Dach 86, Frauenfeld",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 32151.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 32.2
    },
    {
      "roof_id": "tg-kreuzlingen-roof-002",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.166338,
      "lat": 47.655124,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 66.7,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1664275,
          47.655155
        ],
        [
          9.1662485,
          47.655155
        ],
        [
          9.1662485,
          47.655093
        ],
        [
          9.1664275,
          47.655093
        ],
        [
          9.1664275,
          47.655155
        ]
      ],
      "area_m2": 92.6,
      "potential_kwh": 12823.0,
      "has_pv": false,
      "address_label": "Demo-Dach 3, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12823.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-003",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.156828,
      "lat": 47.657534,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 126.6,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1567566,
          47.6576077
        ],
        [
          9.1567566,
          47.6574603
        ],
        [
          9.1568994,
          47.6574603
        ],
        [
          9.1568994,
          47.6576077
        ],
        [
          9.1567566,
          47.6576077
        ]
      ],
      "area_m2": 175.8,
      "potential_kwh": 24565.0,
      "has_pv": false,
      "address_label": "Demo-Dach 4, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24565.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.6
    },
    {
      "roof_id": "tg-kreuzlingen-roof-005",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.169326,
      "lat": 47.663089,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 44.8,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1693501,
          47.6631417
        ],
        [
          9.1692478,
          47.6630728
        ],
        [
          9.1693019,
          47.6630363
        ],
        [
          9.1694042,
          47.6631052
        ],
        [
          9.1693501,
          47.6631417
        ]
      ],
      "area_m2": 62.2,
      "potential_kwh": 10589.0,
      "has_pv": false,
      "address_label": "Demo-Dach 6, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10589.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.6
    },
    {
      "roof_id": "tg-kreuzlingen-roof-006",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.198391,
      "lat": 47.659553,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 65.6,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1984579,
          47.6595938
        ],
        [
          9.1983241,
          47.6595938
        ],
        [
          9.1983241,
          47.6595122
        ],
        [
          9.1984579,
          47.6595122
        ],
        [
          9.1984579,
          47.6595938
        ]
      ],
      "area_m2": 91.1,
      "potential_kwh": 14678.0,
      "has_pv": false,
      "address_label": "Demo-Dach 7, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14678.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.7
    },
    {
      "roof_id": "tg-kreuzlingen-roof-009",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.166125,
      "lat": 47.660037,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 97.6,
      "specific_yield_kwh_m2": 193.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1662353,
          47.6600303
        ],
        [
          9.166115,
          47.6601113
        ],
        [
          9.1660147,
          47.6600437
        ],
        [
          9.166135,
          47.6599627
        ],
        [
          9.1662353,
          47.6600303
        ]
      ],
      "area_m2": 135.6,
      "potential_kwh": 19820.0,
      "has_pv": false,
      "address_label": "Demo-Dach 10, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19820.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-017",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.158571,
      "lat": 47.658277,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 120.8,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1585888,
          47.6583601
        ],
        [
          9.1584476,
          47.658265
        ],
        [
          9.1585532,
          47.6581939
        ],
        [
          9.1586944,
          47.658289
        ],
        [
          9.1585888,
          47.6583601
        ]
      ],
      "area_m2": 167.8,
      "potential_kwh": 23021.0,
      "has_pv": false,
      "address_label": "Demo-Dach 18, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23021.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.0
    },
    {
      "roof_id": "tg-kreuzlingen-roof-018",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.173952,
      "lat": 47.64461,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 33.9,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1740132,
          47.644633
        ],
        [
          9.1738908,
          47.644633
        ],
        [
          9.1738908,
          47.644587
        ],
        [
          9.1740132,
          47.644587
        ],
        [
          9.1740132,
          47.644633
        ]
      ],
      "area_m2": 47.1,
      "potential_kwh": 7137.0,
      "has_pv": false,
      "address_label": "Demo-Dach 19, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7137.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.1
    },
    {
      "roof_id": "tg-kreuzlingen-roof-021",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.189163,
      "lat": 47.640594,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 42.8,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1891713,
          47.6406433
        ],
        [
          9.1890899,
          47.6405884
        ],
        [
          9.1891547,
          47.6405447
        ],
        [
          9.1892361,
          47.6405996
        ],
        [
          9.1891713,
          47.6406433
        ]
      ],
      "area_m2": 59.4,
      "potential_kwh": 8471.0,
      "has_pv": false,
      "address_label": "Demo-Dach 22, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8471.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.5
    },
    {
      "roof_id": "tg-kreuzlingen-roof-023",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.162762,
      "lat": 47.648287,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 132.0,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.162838,
          47.6482147
        ],
        [
          9.162838,
          47.6483593
        ],
        [
          9.162686,
          47.6483593
        ],
        [
          9.162686,
          47.6482147
        ],
        [
          9.162838,
          47.6482147
        ]
      ],
      "area_m2": 183.3,
      "potential_kwh": 25613.0,
      "has_pv": false,
      "address_label": "Demo-Dach 24, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 25613.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 25.6
    },
    {
      "roof_id": "tg-kreuzlingen-roof-027",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.186093,
      "lat": 47.655226,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 131.6,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1862137,
          47.6552714
        ],
        [
          9.1859723,
          47.6552714
        ],
        [
          9.1859723,
          47.6551806
        ],
        [
          9.1862137,
          47.6551806
        ],
        [
          9.1862137,
          47.6552714
        ]
      ],
      "area_m2": 182.8,
      "potential_kwh": 26683.0,
      "has_pv": false,
      "address_label": "Demo-Dach 28, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26683.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.7
    },
    {
      "roof_id": "tg-kreuzlingen-roof-029",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.16492,
      "lat": 47.658423,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 63.0,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1650133,
          47.6584026
        ],
        [
          9.1648897,
          47.6584858
        ],
        [
          9.1648267,
          47.6584434
        ],
        [
          9.1649503,
          47.6583602
        ],
        [
          9.1650133,
          47.6584026
        ]
      ],
      "area_m2": 87.5,
      "potential_kwh": 13495.0,
      "has_pv": false,
      "address_label": "Demo-Dach 30, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13495.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.5
    },
    {
      "roof_id": "tg-kreuzlingen-roof-031",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.198151,
      "lat": 47.656592,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 33.3,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1981177,
          47.656636
        ],
        [
          9.1981177,
          47.656548
        ],
        [
          9.1981843,
          47.656548
        ],
        [
          9.1981843,
          47.656636
        ],
        [
          9.1981177,
          47.656636
        ]
      ],
      "area_m2": 46.2,
      "potential_kwh": 5535.0,
      "has_pv": false,
      "address_label": "Demo-Dach 32, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5535.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.5
    },
    {
      "roof_id": "tg-kreuzlingen-roof-033",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.160261,
      "lat": 47.642174,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 74.6,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1603571,
          47.6421702
        ],
        [
          9.1602554,
          47.6422388
        ],
        [
          9.1601649,
          47.6421778
        ],
        [
          9.1602666,
          47.6421092
        ],
        [
          9.1603571,
          47.6421702
        ]
      ],
      "area_m2": 103.6,
      "potential_kwh": 14765.0,
      "has_pv": false,
      "address_label": "Demo-Dach 34, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14765.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-035",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.160652,
      "lat": 47.642203,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 29.2,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1607057,
          47.6422256
        ],
        [
          9.1605983,
          47.6422256
        ],
        [
          9.1605983,
          47.6421804
        ],
        [
          9.1607057,
          47.6421804
        ],
        [
          9.1607057,
          47.6422256
        ]
      ],
      "area_m2": 40.5,
      "potential_kwh": 7343.0,
      "has_pv": false,
      "address_label": "Demo-Dach 36, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7343.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.3
    },
    {
      "roof_id": "tg-kreuzlingen-roof-036",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.175924,
      "lat": 47.657123,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 151.6,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1760616,
          47.6571132
        ],
        [
          9.1759095,
          47.6572157
        ],
        [
          9.1757864,
          47.6571328
        ],
        [
          9.1759385,
          47.6570303
        ],
        [
          9.1760616,
          47.6571132
        ]
      ],
      "area_m2": 210.5,
      "potential_kwh": 30005.0,
      "has_pv": false,
      "address_label": "Demo-Dach 37, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 30005.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 30.0
    },
    {
      "roof_id": "tg-kreuzlingen-roof-037",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.156449,
      "lat": 47.646194,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 89.3,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1564707,
          47.6462662
        ],
        [
          9.1563418,
          47.6461794
        ],
        [
          9.1564273,
          47.6461218
        ],
        [
          9.1565562,
          47.6462086
        ],
        [
          9.1564707,
          47.6462662
        ]
      ],
      "area_m2": 124.0,
      "potential_kwh": 19859.0,
      "has_pv": false,
      "address_label": "Demo-Dach 38, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19859.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.9
    },
    {
      "roof_id": "tg-kreuzlingen-roof-042",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.161443,
      "lat": 47.645832,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 46.7,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1615226,
          47.6458158
        ],
        [
          9.161419,
          47.6458856
        ],
        [
          9.1613634,
          47.6458482
        ],
        [
          9.161467,
          47.6457784
        ],
        [
          9.1615226,
          47.6458158
        ]
      ],
      "area_m2": 64.8,
      "potential_kwh": 8439.0,
      "has_pv": false,
      "address_label": "Demo-Dach 43, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8439.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.4
    },
    {
      "roof_id": "tg-kreuzlingen-roof-043",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.181315,
      "lat": 47.657223,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 59.0,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1813899,
          47.6572558
        ],
        [
          9.1812401,
          47.6572558
        ],
        [
          9.1812401,
          47.6571902
        ],
        [
          9.1813899,
          47.6571902
        ],
        [
          9.1813899,
          47.6572558
        ]
      ],
      "area_m2": 81.9,
      "potential_kwh": 14837.0,
      "has_pv": false,
      "address_label": "Demo-Dach 44, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14837.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-045",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.197504,
      "lat": 47.647832,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 153.5,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1976104,
          47.647892
        ],
        [
          9.1973976,
          47.647892
        ],
        [
          9.1973976,
          47.647772
        ],
        [
          9.1976104,
          47.647772
        ],
        [
          9.1976104,
          47.647892
        ]
      ],
      "area_m2": 213.2,
      "potential_kwh": 34346.0,
      "has_pv": false,
      "address_label": "Demo-Dach 46, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 34346.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 34.3
    },
    {
      "roof_id": "tg-kreuzlingen-roof-046",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.15811,
      "lat": 47.643385,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 144.8,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1582332,
          47.6434339
        ],
        [
          9.1579868,
          47.6434339
        ],
        [
          9.1579868,
          47.6433361
        ],
        [
          9.1582332,
          47.6433361
        ],
        [
          9.1582332,
          47.6434339
        ]
      ],
      "area_m2": 201.1,
      "potential_kwh": 29359.0,
      "has_pv": false,
      "address_label": "Demo-Dach 47, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 29359.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 29.4
    },
    {
      "roof_id": "tg-kreuzlingen-roof-049",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.188321,
      "lat": 47.646304,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 121.8,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1884174,
          47.6463566
        ],
        [
          9.1882246,
          47.6463566
        ],
        [
          9.1882246,
          47.6462514
        ],
        [
          9.1884174,
          47.6462514
        ],
        [
          9.1884174,
          47.6463566
        ]
      ],
      "area_m2": 169.2,
      "potential_kwh": 25642.0,
      "has_pv": false,
      "address_label": "Demo-Dach 50, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 25642.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 25.6
    },
    {
      "roof_id": "tg-kreuzlingen-roof-055",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.172492,
      "lat": 47.640633,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 118.2,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1725866,
          47.640685
        ],
        [
          9.1723974,
          47.640685
        ],
        [
          9.1723974,
          47.640581
        ],
        [
          9.1725866,
          47.640581
        ],
        [
          9.1725866,
          47.640685
        ]
      ],
      "area_m2": 164.1,
      "potential_kwh": 27974.0,
      "has_pv": false,
      "address_label": "Demo-Dach 56, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 27974.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.0
    },
    {
      "roof_id": "tg-kreuzlingen-roof-056",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.192404,
      "lat": 47.641625,
      "suitability": "hervorragend",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 18,
      "orientation_factor": 0.55,
      "tilt_factor": 0.859,
      "usable_area_m2": 123.3,
      "specific_yield_kwh_m2": 113.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1923795,
          47.6415402
        ],
        [
          9.1925298,
          47.6416415
        ],
        [
          9.1924285,
          47.6417098
        ],
        [
          9.1922782,
          47.6416085
        ],
        [
          9.1923795,
          47.6415402
        ]
      ],
      "area_m2": 171.3,
      "potential_kwh": 14642.0,
      "has_pv": false,
      "address_label": "Demo-Dach 57, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14642.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.6
    },
    {
      "roof_id": "tg-kreuzlingen-roof-057",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.18485,
      "lat": 47.66127,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 120.7,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1847724,
          47.6613347
        ],
        [
          9.1847724,
          47.6612053
        ],
        [
          9.1849276,
          47.6612053
        ],
        [
          9.1849276,
          47.6613347
        ],
        [
          9.1847724,
          47.6613347
        ]
      ],
      "area_m2": 167.7,
      "potential_kwh": 20835.0,
      "has_pv": false,
      "address_label": "Demo-Dach 58, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20835.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-058",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.179277,
      "lat": 47.648296,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 34.1,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1792868,
          47.6483402
        ],
        [
          9.1792114,
          47.6482894
        ],
        [
          9.1792672,
          47.6482518
        ],
        [
          9.1793426,
          47.6483026
        ],
        [
          9.1792868,
          47.6483402
        ]
      ],
      "area_m2": 47.3,
      "potential_kwh": 8060.0,
      "has_pv": false,
      "address_label": "Demo-Dach 59, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8060.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.1
    },
    {
      "roof_id": "tg-kreuzlingen-roof-059",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.179326,
      "lat": 47.654914,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 81.2,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1794016,
          47.6549587
        ],
        [
          9.1792504,
          47.6549587
        ],
        [
          9.1792504,
          47.6548693
        ],
        [
          9.1794016,
          47.6548693
        ],
        [
          9.1794016,
          47.6549587
        ]
      ],
      "area_m2": 112.8,
      "potential_kwh": 19218.0,
      "has_pv": false,
      "address_label": "Demo-Dach 60, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19218.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.2
    },
    {
      "roof_id": "tg-kreuzlingen-roof-061",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.190265,
      "lat": 47.650008,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 81.4,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.190363,
          47.6500425
        ],
        [
          9.190167,
          47.6500425
        ],
        [
          9.190167,
          47.6499735
        ],
        [
          9.190363,
          47.6499735
        ],
        [
          9.190363,
          47.6500425
        ]
      ],
      "area_m2": 113.0,
      "potential_kwh": 17137.0,
      "has_pv": false,
      "address_label": "Demo-Dach 62, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17137.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.1
    },
    {
      "roof_id": "tg-kreuzlingen-roof-062",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.177972,
      "lat": 47.637589,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 139.7,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1780811,
          47.6376422
        ],
        [
          9.1778629,
          47.6376422
        ],
        [
          9.1778629,
          47.6375358
        ],
        [
          9.1780811,
          47.6375358
        ],
        [
          9.1780811,
          47.6376422
        ]
      ],
      "area_m2": 194.0,
      "potential_kwh": 30173.0,
      "has_pv": false,
      "address_label": "Demo-Dach 63, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 30173.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 30.2
    },
    {
      "roof_id": "tg-kreuzlingen-roof-063",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.155851,
      "lat": 47.644848,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 109.7,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1559638,
          47.6448884
        ],
        [
          9.1557382,
          47.6448884
        ],
        [
          9.1557382,
          47.6448076
        ],
        [
          9.1559638,
          47.6448076
        ],
        [
          9.1559638,
          47.6448884
        ]
      ],
      "area_m2": 152.3,
      "potential_kwh": 24546.0,
      "has_pv": false,
      "address_label": "Demo-Dach 64, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24546.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.5
    },
    {
      "roof_id": "tg-kreuzlingen-roof-070",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.185796,
      "lat": 47.650208,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 61.9,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1858854,
          47.6501955
        ],
        [
          9.1857774,
          47.6502682
        ],
        [
          9.1857066,
          47.6502205
        ],
        [
          9.1858146,
          47.6501478
        ],
        [
          9.1858854,
          47.6501955
        ]
      ],
      "area_m2": 86.0,
      "potential_kwh": 11186.0,
      "has_pv": false,
      "address_label": "Demo-Dach 71, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11186.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.2
    },
    {
      "roof_id": "tg-kreuzlingen-roof-080",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.195576,
      "lat": 47.640167,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 45.0,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.195533,
          47.6402105
        ],
        [
          9.195533,
          47.6401235
        ],
        [
          9.195619,
          47.6401235
        ],
        [
          9.195619,
          47.6402105
        ],
        [
          9.195533,
          47.6402105
        ]
      ],
      "area_m2": 62.5,
      "potential_kwh": 7768.0,
      "has_pv": false,
      "address_label": "Demo-Dach 81, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7768.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-085",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.159422,
      "lat": 47.662069,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 83.9,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1594551,
          47.6621411
        ],
        [
          9.159315,
          47.6620467
        ],
        [
          9.1593889,
          47.6619969
        ],
        [
          9.159529,
          47.6620913
        ],
        [
          9.1594551,
          47.6621411
        ]
      ],
      "area_m2": 116.5,
      "potential_kwh": 19830.0,
      "has_pv": false,
      "address_label": "Demo-Dach 86, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19830.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.8
    },
    {
      "roof_id": "tg-kreuzlingen-roof-091",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.183561,
      "lat": 47.640807,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 81.1,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1836649,
          47.6407882
        ],
        [
          9.1835331,
          47.640877
        ],
        [
          9.1834571,
          47.6408258
        ],
        [
          9.1835889,
          47.640737
        ],
        [
          9.1836649,
          47.6407882
        ]
      ],
      "area_m2": 112.7,
      "potential_kwh": 17372.0,
      "has_pv": false,
      "address_label": "Demo-Dach 92, Kreuzlingen",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17372.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.4
    },
    {
      "roof_id": "tg-kreuzlingen-roof-092",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.182729,
      "lat": 47.646779,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 152.1,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1828692,
          47.6467591
        ],
        [
          9.1826995,
          47.6468734
        ],
        [
          9.1825888,
          47.6467989
        ],
        [
          9.1827585,
          47.6466846
        ],
        [
          9.1828692,
          47.6467591
        ]
      ],
      "area_m2": 211.2,
      "potential_kwh": 30104.0,
      "has_pv": false,
      "address_label": "Demo-Dach 93, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 30104.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 30.1
    },
    {
      "roof_id": "tg-kreuzlingen-roof-100",
      "municipality_id": "tg-kreuzlingen",
      "lon": 9.177274,
      "lat": 47.656399,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 33.9,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1773395,
          47.6563923
        ],
        [
          9.177264,
          47.6564431
        ],
        [
          9.1772085,
          47.6564057
        ],
        [
          9.177284,
          47.6563549
        ],
        [
          9.1773395,
          47.6563923
        ]
      ],
      "area_m2": 47.1,
      "potential_kwh": 6710.0,
      "has_pv": false,
      "address_label": "Demo-Dach 101, Kreuzlingen",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6710.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.7
    },
    {
      "roof_id": "tg-weinfelden-roof-000",
      "municipality_id": "tg-weinfelden",
      "lon": 9.133015,
      "lat": 47.563372,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 121.4,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1330749,
          47.5632879
        ],
        [
          9.1330749,
          47.5634561
        ],
        [
          9.1329551,
          47.5634561
        ],
        [
          9.1329551,
          47.5632879
        ],
        [
          9.1330749,
          47.5632879
        ]
      ],
      "area_m2": 168.6,
      "potential_kwh": 18960.0,
      "has_pv": false,
      "address_label": "Demo-Dach 1, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18960.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.0
    },
    {
      "roof_id": "tg-weinfelden-roof-001",
      "municipality_id": "tg-weinfelden",
      "lon": 9.130919,
      "lat": 47.559498,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 109.4,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1309491,
          47.5595789
        ],
        [
          9.1307991,
          47.5594777
        ],
        [
          9.1308889,
          47.5594171
        ],
        [
          9.1310389,
          47.5595183
        ],
        [
          9.1309491,
          47.5595789
        ]
      ],
      "area_m2": 151.9,
      "potential_kwh": 21202.0,
      "has_pv": false,
      "address_label": "Demo-Dach 2, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21202.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.2
    },
    {
      "roof_id": "tg-weinfelden-roof-003",
      "municipality_id": "tg-weinfelden",
      "lon": 9.113415,
      "lat": 47.570866,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 73.2,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1134331,
          47.5709312
        ],
        [
          9.1133183,
          47.5708538
        ],
        [
          9.1133969,
          47.5708008
        ],
        [
          9.1135117,
          47.5708782
        ],
        [
          9.1134331,
          47.5709312
        ]
      ],
      "area_m2": 101.7,
      "potential_kwh": 11968.0,
      "has_pv": false,
      "address_label": "Demo-Dach 4, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11968.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.0
    },
    {
      "roof_id": "tg-weinfelden-roof-004",
      "municipality_id": "tg-weinfelden",
      "lon": 9.11082,
      "lat": 47.582158,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 38.4,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.110889,
          47.5821537
        ],
        [
          9.1108136,
          47.5822046
        ],
        [
          9.110751,
          47.5821623
        ],
        [
          9.1108264,
          47.5821114
        ],
        [
          9.110889,
          47.5821537
        ]
      ],
      "area_m2": 53.3,
      "potential_kwh": 7307.0,
      "has_pv": false,
      "address_label": "Demo-Dach 5, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7307.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.3
    },
    {
      "roof_id": "tg-weinfelden-roof-015",
      "municipality_id": "tg-weinfelden",
      "lon": 9.122334,
      "lat": 47.567548,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 109.9,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1224545,
          47.5675268
        ],
        [
          9.1223026,
          47.5676293
        ],
        [
          9.1222135,
          47.5675692
        ],
        [
          9.1223654,
          47.5674667
        ],
        [
          9.1224545,
          47.5675268
        ]
      ],
      "area_m2": 152.6,
      "potential_kwh": 21299.0,
      "has_pv": false,
      "address_label": "Demo-Dach 16, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21299.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.3
    },
    {
      "roof_id": "tg-weinfelden-roof-023",
      "municipality_id": "tg-weinfelden",
      "lon": 9.105407,
      "lat": 47.572066,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 72.6,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1054184,
          47.5721302
        ],
        [
          9.1053118,
          47.5720583
        ],
        [
          9.1053956,
          47.5720018
        ],
        [
          9.1055022,
          47.5720737
        ],
        [
          9.1054184,
          47.5721302
        ]
      ],
      "area_m2": 100.8,
      "potential_kwh": 11870.0,
      "has_pv": false,
      "address_label": "Demo-Dach 24, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11870.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.9
    },
    {
      "roof_id": "tg-weinfelden-roof-025",
      "municipality_id": "tg-weinfelden",
      "lon": 9.130279,
      "lat": 47.577496,
      "suitability": "hervorragend",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 35,
      "orientation_factor": 0.55,
      "tilt_factor": 0.941,
      "usable_area_m2": 73.6,
      "specific_yield_kwh_m2": 123.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1302674,
          47.5774313
        ],
        [
          9.1303749,
          47.5775038
        ],
        [
          9.1302906,
          47.5775607
        ],
        [
          9.1301831,
          47.5774882
        ],
        [
          9.1302674,
          47.5774313
        ]
      ],
      "area_m2": 102.2,
      "potential_kwh": 8663.0,
      "has_pv": false,
      "address_label": "Demo-Dach 26, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8663.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.7
    },
    {
      "roof_id": "tg-weinfelden-roof-027",
      "municipality_id": "tg-weinfelden",
      "lon": 9.132666,
      "lat": 47.577036,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 149.1,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1327781,
          47.5770913
        ],
        [
          9.1325539,
          47.5770913
        ],
        [
          9.1325539,
          47.5769807
        ],
        [
          9.1327781,
          47.5769807
        ],
        [
          9.1327781,
          47.5770913
        ]
      ],
      "area_m2": 207.1,
      "potential_kwh": 33924.0,
      "has_pv": false,
      "address_label": "Demo-Dach 28, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 33924.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 33.9
    },
    {
      "roof_id": "tg-weinfelden-roof-029",
      "municipality_id": "tg-weinfelden",
      "lon": 9.114477,
      "lat": 47.563107,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 64.7,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1145251,
          47.5630511
        ],
        [
          9.1145251,
          47.5631629
        ],
        [
          9.1144289,
          47.5631629
        ],
        [
          9.1144289,
          47.5630511
        ],
        [
          9.1145251,
          47.5630511
        ]
      ],
      "area_m2": 89.8,
      "potential_kwh": 9226.0,
      "has_pv": false,
      "address_label": "Demo-Dach 30, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9226.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.2
    },
    {
      "roof_id": "tg-weinfelden-roof-031",
      "municipality_id": "tg-weinfelden",
      "lon": 9.095714,
      "lat": 47.568267,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 115.2,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0958165,
          47.5683137
        ],
        [
          9.0956115,
          47.5683137
        ],
        [
          9.0956115,
          47.5682203
        ],
        [
          9.0958165,
          47.5682203
        ],
        [
          9.0958165,
          47.5683137
        ]
      ],
      "area_m2": 160.0,
      "potential_kwh": 22512.0,
      "has_pv": false,
      "address_label": "Demo-Dach 32, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22512.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.5
    },
    {
      "roof_id": "tg-weinfelden-roof-033",
      "municipality_id": "tg-weinfelden",
      "lon": 9.104309,
      "lat": 47.583427,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 67.0,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1044019,
          47.583414
        ],
        [
          9.1042898,
          47.5834896
        ],
        [
          9.1042161,
          47.58344
        ],
        [
          9.1043282,
          47.5833644
        ],
        [
          9.1044019,
          47.583414
        ]
      ],
      "area_m2": 93.1,
      "potential_kwh": 11998.0,
      "has_pv": false,
      "address_label": "Demo-Dach 34, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11998.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.0
    },
    {
      "roof_id": "tg-weinfelden-roof-035",
      "municipality_id": "tg-weinfelden",
      "lon": 9.119466,
      "lat": 47.575593,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 154.7,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1195876,
          47.5756459
        ],
        [
          9.1193444,
          47.5756459
        ],
        [
          9.1193444,
          47.5755401
        ],
        [
          9.1195876,
          47.5755401
        ],
        [
          9.1195876,
          47.5756459
        ]
      ],
      "area_m2": 214.9,
      "potential_kwh": 29466.0,
      "has_pv": false,
      "address_label": "Demo-Dach 36, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 29466.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 29.5
    },
    {
      "roof_id": "tg-weinfelden-roof-040",
      "municipality_id": "tg-weinfelden",
      "lon": 9.132079,
      "lat": 47.559943,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 115.3,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1321894,
          47.5599863
        ],
        [
          9.1319686,
          47.5599863
        ],
        [
          9.1319686,
          47.5598997
        ],
        [
          9.1321894,
          47.5598997
        ],
        [
          9.1321894,
          47.5599863
        ]
      ],
      "area_m2": 160.1,
      "potential_kwh": 21962.0,
      "has_pv": false,
      "address_label": "Demo-Dach 41, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21962.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.0
    },
    {
      "roof_id": "tg-weinfelden-roof-044",
      "municipality_id": "tg-weinfelden",
      "lon": 9.100047,
      "lat": 47.58438,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 63.4,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1001379,
          47.5843657
        ],
        [
          9.1000259,
          47.5844413
        ],
        [
          9.0999561,
          47.5843943
        ],
        [
          9.1000681,
          47.5843187
        ],
        [
          9.1001379,
          47.5843657
        ]
      ],
      "area_m2": 88.1,
      "potential_kwh": 12757.0,
      "has_pv": false,
      "address_label": "Demo-Dach 45, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12757.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.8
    },
    {
      "roof_id": "tg-weinfelden-roof-049",
      "municipality_id": "tg-weinfelden",
      "lon": 9.117752,
      "lat": 47.568983,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 111.5,
      "specific_yield_kwh_m2": 193.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1178699,
          47.5689745
        ],
        [
          9.1177393,
          47.5690625
        ],
        [
          9.1176341,
          47.5689915
        ],
        [
          9.1177647,
          47.5689035
        ],
        [
          9.1178699,
          47.5689745
        ]
      ],
      "area_m2": 154.9,
      "potential_kwh": 20486.0,
      "has_pv": false,
      "address_label": "Demo-Dach 50, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20486.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.5
    },
    {
      "roof_id": "tg-weinfelden-roof-055",
      "municipality_id": "tg-weinfelden",
      "lon": 9.108262,
      "lat": 47.579023,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 79.3,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1083651,
          47.5790032
        ],
        [
          9.1082327,
          47.5790925
        ],
        [
          9.1081589,
          47.5790428
        ],
        [
          9.1082913,
          47.5789535
        ],
        [
          9.1083651,
          47.5790032
        ]
      ],
      "area_m2": 110.1,
      "potential_kwh": 15956.0,
      "has_pv": false,
      "address_label": "Demo-Dach 56, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15956.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.0
    },
    {
      "roof_id": "tg-weinfelden-roof-061",
      "municipality_id": "tg-weinfelden",
      "lon": 9.130208,
      "lat": 47.576616,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 85.4,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1302874,
          47.5766607
        ],
        [
          9.1301286,
          47.5766607
        ],
        [
          9.1301286,
          47.5765713
        ],
        [
          9.1302874,
          47.5765713
        ],
        [
          9.1302874,
          47.5766607
        ]
      ],
      "area_m2": 118.6,
      "potential_kwh": 15666.0,
      "has_pv": false,
      "address_label": "Demo-Dach 62, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15666.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.7
    },
    {
      "roof_id": "tg-weinfelden-roof-062",
      "municipality_id": "tg-weinfelden",
      "lon": 9.098019,
      "lat": 47.557278,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 126.7,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0980876,
          47.5572013
        ],
        [
          9.0980876,
          47.5573547
        ],
        [
          9.0979504,
          47.5573547
        ],
        [
          9.0979504,
          47.5572013
        ],
        [
          9.0980876,
          47.5572013
        ]
      ],
      "area_m2": 176.0,
      "potential_kwh": 18067.0,
      "has_pv": false,
      "address_label": "Demo-Dach 63, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18067.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.1
    },
    {
      "roof_id": "tg-weinfelden-roof-064",
      "municipality_id": "tg-weinfelden",
      "lon": 9.101633,
      "lat": 47.572879,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 91.2,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1017318,
          47.5729173
        ],
        [
          9.1015342,
          47.5729173
        ],
        [
          9.1015342,
          47.5728407
        ],
        [
          9.1017318,
          47.5728407
        ],
        [
          9.1017318,
          47.5729173
        ]
      ],
      "area_m2": 126.7,
      "potential_kwh": 19529.0,
      "has_pv": false,
      "address_label": "Demo-Dach 65, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19529.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.5
    },
    {
      "roof_id": "tg-weinfelden-roof-065",
      "municipality_id": "tg-weinfelden",
      "lon": 9.106006,
      "lat": 47.56339,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 42.4,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1060804,
          47.5633781
        ],
        [
          9.1059884,
          47.5634402
        ],
        [
          9.1059316,
          47.5634019
        ],
        [
          9.1060236,
          47.5633398
        ],
        [
          9.1060804,
          47.5633781
        ]
      ],
      "area_m2": 58.9,
      "potential_kwh": 7311.0,
      "has_pv": false,
      "address_label": "Demo-Dach 66, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7311.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.3
    },
    {
      "roof_id": "tg-weinfelden-roof-068",
      "municipality_id": "tg-weinfelden",
      "lon": 9.129161,
      "lat": 47.571834,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 139.1,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.129294,
          47.5718774
        ],
        [
          9.129028,
          47.5718774
        ],
        [
          9.129028,
          47.5717906
        ],
        [
          9.129294,
          47.5717906
        ],
        [
          9.129294,
          47.5718774
        ]
      ],
      "area_m2": 193.2,
      "potential_kwh": 28160.0,
      "has_pv": false,
      "address_label": "Demo-Dach 69, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 28160.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.2
    },
    {
      "roof_id": "tg-weinfelden-roof-069",
      "municipality_id": "tg-weinfelden",
      "lon": 9.129507,
      "lat": 47.580206,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 55.9,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1295708,
          47.5802424
        ],
        [
          9.1294432,
          47.5802424
        ],
        [
          9.1294432,
          47.5801696
        ],
        [
          9.1295708,
          47.5801696
        ],
        [
          9.1295708,
          47.5802424
        ]
      ],
      "area_m2": 77.7,
      "potential_kwh": 10924.0,
      "has_pv": false,
      "address_label": "Demo-Dach 70, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10924.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.9
    },
    {
      "roof_id": "tg-weinfelden-roof-070",
      "municipality_id": "tg-weinfelden",
      "lon": 9.088727,
      "lat": 47.55744,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 59.4,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0888168,
          47.5574215
        ],
        [
          9.0886995,
          47.5575006
        ],
        [
          9.0886372,
          47.5574585
        ],
        [
          9.0887545,
          47.5573794
        ],
        [
          9.0888168,
          47.5574215
        ]
      ],
      "area_m2": 82.5,
      "potential_kwh": 10637.0,
      "has_pv": false,
      "address_label": "Demo-Dach 71, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10637.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.6
    },
    {
      "roof_id": "tg-weinfelden-roof-073",
      "municipality_id": "tg-weinfelden",
      "lon": 9.101149,
      "lat": 47.565874,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 61.3,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.101179,
          47.565936
        ],
        [
          9.1010571,
          47.5658538
        ],
        [
          9.101119,
          47.565812
        ],
        [
          9.1012409,
          47.5658942
        ],
        [
          9.101179,
          47.565936
        ]
      ],
      "area_m2": 85.2,
      "potential_kwh": 10977.0,
      "has_pv": false,
      "address_label": "Demo-Dach 74, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10977.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.0
    },
    {
      "roof_id": "tg-weinfelden-roof-075",
      "municipality_id": "tg-weinfelden",
      "lon": 9.113656,
      "lat": 47.567577,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 42.8,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.113713,
          47.5676082
        ],
        [
          9.113599,
          47.5676082
        ],
        [
          9.113599,
          47.5675458
        ],
        [
          9.113713,
          47.5675458
        ],
        [
          9.113713,
          47.5676082
        ]
      ],
      "area_m2": 59.4,
      "potential_kwh": 8152.0,
      "has_pv": false,
      "address_label": "Demo-Dach 76, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8152.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.2
    },
    {
      "roof_id": "tg-weinfelden-roof-076",
      "municipality_id": "tg-weinfelden",
      "lon": 9.098788,
      "lat": 47.579455,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 135.9,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0988359,
          47.579548
        ],
        [
          9.0986501,
          47.5794227
        ],
        [
          9.0987401,
          47.579362
        ],
        [
          9.0989259,
          47.5794873
        ],
        [
          9.0988359,
          47.579548
        ]
      ],
      "area_m2": 188.7,
      "potential_kwh": 24336.0,
      "has_pv": false,
      "address_label": "Demo-Dach 77, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24336.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.3
    },
    {
      "roof_id": "tg-weinfelden-roof-077",
      "municipality_id": "tg-weinfelden",
      "lon": 9.093366,
      "lat": 47.571368,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 45.8,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0933187,
          47.5714082
        ],
        [
          9.0933187,
          47.5713278
        ],
        [
          9.0934133,
          47.5713278
        ],
        [
          9.0934133,
          47.5714082
        ],
        [
          9.0933187,
          47.5714082
        ]
      ],
      "area_m2": 63.6,
      "potential_kwh": 6888.0,
      "has_pv": false,
      "address_label": "Demo-Dach 78, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6888.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.9
    },
    {
      "roof_id": "tg-weinfelden-roof-082",
      "municipality_id": "tg-weinfelden",
      "lon": 9.09925,
      "lat": 47.566969,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 49.0,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0992642,
          47.5670223
        ],
        [
          9.099171,
          47.5669594
        ],
        [
          9.0992358,
          47.5669157
        ],
        [
          9.099329,
          47.5669786
        ],
        [
          9.0992642,
          47.5670223
        ]
      ],
      "area_m2": 68.1,
      "potential_kwh": 9859.0,
      "has_pv": false,
      "address_label": "Demo-Dach 83, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9859.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.9
    },
    {
      "roof_id": "tg-weinfelden-roof-084",
      "municipality_id": "tg-weinfelden",
      "lon": 9.119371,
      "lat": 47.557731,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 97.8,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1194787,
          47.5577687
        ],
        [
          9.1192633,
          47.5577687
        ],
        [
          9.1192633,
          47.5576933
        ],
        [
          9.1194787,
          47.5576933
        ],
        [
          9.1194787,
          47.5577687
        ]
      ],
      "area_m2": 135.9,
      "potential_kwh": 17012.0,
      "has_pv": false,
      "address_label": "Demo-Dach 85, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17012.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.0
    },
    {
      "roof_id": "tg-weinfelden-roof-085",
      "municipality_id": "tg-weinfelden",
      "lon": 9.129365,
      "lat": 47.562055,
      "suitability": "sehr gut",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 35,
      "orientation_factor": 0.55,
      "tilt_factor": 0.941,
      "usable_area_m2": 155.3,
      "specific_yield_kwh_m2": 110.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1293165,
          47.5619561
        ],
        [
          9.1295115,
          47.5620877
        ],
        [
          9.1294135,
          47.5621539
        ],
        [
          9.1292185,
          47.5620223
        ],
        [
          9.1293165,
          47.5619561
        ]
      ],
      "area_m2": 215.7,
      "potential_kwh": 16273.0,
      "has_pv": false,
      "address_label": "Demo-Dach 86, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16273.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.3
    },
    {
      "roof_id": "tg-weinfelden-roof-087",
      "municipality_id": "tg-weinfelden",
      "lon": 9.129814,
      "lat": 47.564099,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 153.2,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1299554,
          47.5640762
        ],
        [
          9.1297802,
          47.5641944
        ],
        [
          9.1296726,
          47.5641218
        ],
        [
          9.1298478,
          47.5640036
        ],
        [
          9.1299554,
          47.5640762
        ]
      ],
      "area_m2": 212.8,
      "potential_kwh": 29152.0,
      "has_pv": false,
      "address_label": "Demo-Dach 88, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 29152.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 29.2
    },
    {
      "roof_id": "tg-weinfelden-roof-091",
      "municipality_id": "tg-weinfelden",
      "lon": 9.090859,
      "lat": 47.573487,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 48.2,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0909398,
          47.5734704
        ],
        [
          9.0908344,
          47.5735415
        ],
        [
          9.0907782,
          47.5735036
        ],
        [
          9.0908836,
          47.5734325
        ],
        [
          9.0909398,
          47.5734704
        ]
      ],
      "area_m2": 66.9,
      "potential_kwh": 9172.0,
      "has_pv": false,
      "address_label": "Demo-Dach 92, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9172.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.2
    },
    {
      "roof_id": "tg-weinfelden-roof-093",
      "municipality_id": "tg-weinfelden",
      "lon": 9.090933,
      "lat": 47.567971,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 71.8,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0910176,
          47.5680062
        ],
        [
          9.0908484,
          47.5680062
        ],
        [
          9.0908484,
          47.5679358
        ],
        [
          9.0910176,
          47.5679358
        ],
        [
          9.0910176,
          47.5680062
        ]
      ],
      "area_m2": 99.7,
      "potential_kwh": 13171.0,
      "has_pv": false,
      "address_label": "Demo-Dach 94, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13171.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.2
    },
    {
      "roof_id": "tg-weinfelden-roof-094",
      "municipality_id": "tg-weinfelden",
      "lon": 9.11453,
      "lat": 47.564838,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 35.1,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1145969,
          47.5648297
        ],
        [
          9.1145177,
          47.5648831
        ],
        [
          9.1144631,
          47.5648463
        ],
        [
          9.1145423,
          47.5647929
        ],
        [
          9.1145969,
          47.5648297
        ]
      ],
      "area_m2": 48.8,
      "potential_kwh": 7062.0,
      "has_pv": false,
      "address_label": "Demo-Dach 95, Weinfelden",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7062.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.1
    },
    {
      "roof_id": "tg-weinfelden-roof-096",
      "municipality_id": "tg-weinfelden",
      "lon": 9.099649,
      "lat": 47.564113,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 89.8,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0997503,
          47.5641498
        ],
        [
          9.0995477,
          47.5641498
        ],
        [
          9.0995477,
          47.5640762
        ],
        [
          9.0997503,
          47.5640762
        ],
        [
          9.0997503,
          47.5641498
        ]
      ],
      "area_m2": 124.7,
      "potential_kwh": 18180.0,
      "has_pv": false,
      "address_label": "Demo-Dach 97, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18180.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.2
    },
    {
      "roof_id": "tg-weinfelden-roof-098",
      "municipality_id": "tg-weinfelden",
      "lon": 9.107238,
      "lat": 47.56796,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 107.0,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1071792,
          47.5680355
        ],
        [
          9.1071792,
          47.5678845
        ],
        [
          9.1072968,
          47.5678845
        ],
        [
          9.1072968,
          47.5680355
        ],
        [
          9.1071792,
          47.5680355
        ]
      ],
      "area_m2": 148.6,
      "potential_kwh": 16711.0,
      "has_pv": false,
      "address_label": "Demo-Dach 99, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16711.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.7
    },
    {
      "roof_id": "tg-weinfelden-roof-104",
      "municipality_id": "tg-weinfelden",
      "lon": 9.112016,
      "lat": 47.578547,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 91.6,
      "specific_yield_kwh_m2": 174.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.1120789,
          47.5784865
        ],
        [
          9.1120789,
          47.5786075
        ],
        [
          9.1119531,
          47.5786075
        ],
        [
          9.1119531,
          47.5784865
        ],
        [
          9.1120789,
          47.5784865
        ]
      ],
      "area_m2": 127.2,
      "potential_kwh": 15202.0,
      "has_pv": false,
      "address_label": "Demo-Dach 105, Weinfelden",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15202.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.2
    },
    {
      "roof_id": "tg-amriswil-roof-000",
      "municipality_id": "tg-amriswil",
      "lon": 9.30649,
      "lat": 47.54772,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 131.0,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3066172,
          47.5477149
        ],
        [
          9.3064824,
          47.5478058
        ],
        [
          9.3063628,
          47.5477251
        ],
        [
          9.3064976,
          47.5476342
        ],
        [
          9.3066172,
          47.5477149
        ]
      ],
      "area_m2": 182.0,
      "potential_kwh": 27343.0,
      "has_pv": false,
      "address_label": "Demo-Dach 1, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 27343.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 27.3
    },
    {
      "roof_id": "tg-amriswil-roof-002",
      "municipality_id": "tg-amriswil",
      "lon": 9.286005,
      "lat": 47.537029,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 141.0,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2861278,
          47.5370767
        ],
        [
          9.2858822,
          47.5370767
        ],
        [
          9.2858822,
          47.5369813
        ],
        [
          9.2861278,
          47.5369813
        ],
        [
          9.2861278,
          47.5370767
        ]
      ],
      "area_m2": 195.9,
      "potential_kwh": 36549.0,
      "has_pv": false,
      "address_label": "Demo-Dach 3, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 36549.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 36.5
    },
    {
      "roof_id": "tg-amriswil-roof-007",
      "municipality_id": "tg-amriswil",
      "lon": 9.299289,
      "lat": 47.539756,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 30.3,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2993019,
          47.5397981
        ],
        [
          9.2992266,
          47.5397473
        ],
        [
          9.2992761,
          47.5397139
        ],
        [
          9.2993514,
          47.5397647
        ],
        [
          9.2993019,
          47.5397981
        ]
      ],
      "area_m2": 42.1,
      "potential_kwh": 5997.0,
      "has_pv": false,
      "address_label": "Demo-Dach 8, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5997.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.0
    },
    {
      "roof_id": "tg-amriswil-roof-009",
      "municipality_id": "tg-amriswil",
      "lon": 9.31297,
      "lat": 47.552206,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 60.3,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3129968,
          47.5522669
        ],
        [
          9.3128798,
          47.5521879
        ],
        [
          9.3129432,
          47.5521451
        ],
        [
          9.3130602,
          47.5522241
        ],
        [
          9.3129968,
          47.5522669
        ]
      ],
      "area_m2": 83.7,
      "potential_kwh": 12586.0,
      "has_pv": false,
      "address_label": "Demo-Dach 10, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12586.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.6
    },
    {
      "roof_id": "tg-amriswil-roof-014",
      "municipality_id": "tg-amriswil",
      "lon": 9.304475,
      "lat": 47.538857,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 31.1,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3044961,
          47.538903
        ],
        [
          9.3044069,
          47.5388428
        ],
        [
          9.3044539,
          47.538811
        ],
        [
          9.3045431,
          47.5388712
        ],
        [
          9.3044961,
          47.538903
        ]
      ],
      "area_m2": 43.2,
      "potential_kwh": 6742.0,
      "has_pv": false,
      "address_label": "Demo-Dach 15, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6742.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.7
    },
    {
      "roof_id": "tg-amriswil-roof-016",
      "municipality_id": "tg-amriswil",
      "lon": 9.288435,
      "lat": 47.557103,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 111.8,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2885585,
          47.557077
        ],
        [
          9.2883964,
          47.5571863
        ],
        [
          9.2883115,
          47.557129
        ],
        [
          9.2884736,
          47.5570197
        ],
        [
          9.2885585,
          47.557077
        ]
      ],
      "area_m2": 155.3,
      "potential_kwh": 23335.0,
      "has_pv": false,
      "address_label": "Demo-Dach 17, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23335.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.3
    },
    {
      "roof_id": "tg-amriswil-roof-021",
      "municipality_id": "tg-amriswil",
      "lon": 9.305829,
      "lat": 47.561313,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 115.4,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.305918,
          47.5613668
        ],
        [
          9.30574,
          47.5613668
        ],
        [
          9.30574,
          47.5612592
        ],
        [
          9.305918,
          47.5612592
        ],
        [
          9.305918,
          47.5613668
        ]
      ],
      "area_m2": 160.3,
      "potential_kwh": 24299.0,
      "has_pv": false,
      "address_label": "Demo-Dach 22, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24299.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.3
    },
    {
      "roof_id": "tg-amriswil-roof-022",
      "municipality_id": "tg-amriswil",
      "lon": 9.286247,
      "lat": 47.556337,
      "suitability": "hervorragend",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 30,
      "orientation_factor": 0.35,
      "tilt_factor": 1.0,
      "usable_area_m2": 84.8,
      "specific_yield_kwh_m2": 83.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2861673,
          47.5562928
        ],
        [
          9.2863267,
          47.5562928
        ],
        [
          9.2863267,
          47.5563812
        ],
        [
          9.2861673,
          47.5563812
        ],
        [
          9.2861673,
          47.5562928
        ]
      ],
      "area_m2": 117.8,
      "potential_kwh": 8172.0,
      "has_pv": false,
      "address_label": "Demo-Dach 23, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8172.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.2
    },
    {
      "roof_id": "tg-amriswil-roof-025",
      "municipality_id": "tg-amriswil",
      "lon": 9.277329,
      "lat": 47.556572,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 103.4,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2773657,
          47.556652
        ],
        [
          9.2772104,
          47.5565472
        ],
        [
          9.2772923,
          47.556492
        ],
        [
          9.2774476,
          47.5565968
        ],
        [
          9.2773657,
          47.556652
        ]
      ],
      "area_m2": 143.6,
      "potential_kwh": 26767.0,
      "has_pv": false,
      "address_label": "Demo-Dach 26, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26767.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.8
    },
    {
      "roof_id": "tg-amriswil-roof-026",
      "municipality_id": "tg-amriswil",
      "lon": 9.281027,
      "lat": 47.56028,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 40.9,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2810817,
          47.560311
        ],
        [
          9.2809723,
          47.560311
        ],
        [
          9.2809723,
          47.560249
        ],
        [
          9.2810817,
          47.560249
        ],
        [
          9.2810817,
          47.560311
        ]
      ],
      "area_m2": 56.8,
      "potential_kwh": 10023.0,
      "has_pv": false,
      "address_label": "Demo-Dach 27, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10023.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.0
    },
    {
      "roof_id": "tg-amriswil-roof-027",
      "municipality_id": "tg-amriswil",
      "lon": 9.306541,
      "lat": 47.555952,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 74.9,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.306478,
          47.5560013
        ],
        [
          9.306478,
          47.5559027
        ],
        [
          9.306604,
          47.5559027
        ],
        [
          9.306604,
          47.5560013
        ],
        [
          9.306478,
          47.5560013
        ]
      ],
      "area_m2": 104.0,
      "potential_kwh": 13635.0,
      "has_pv": false,
      "address_label": "Demo-Dach 28, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13635.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.6
    },
    {
      "roof_id": "tg-amriswil-roof-030",
      "municipality_id": "tg-amriswil",
      "lon": 9.304666,
      "lat": 47.557432,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 60.6,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.304737,
          47.5574674
        ],
        [
          9.304595,
          47.5574674
        ],
        [
          9.304595,
          47.5573966
        ],
        [
          9.304737,
          47.5573966
        ],
        [
          9.304737,
          47.5574674
        ]
      ],
      "area_m2": 84.1,
      "potential_kwh": 15708.0,
      "has_pv": false,
      "address_label": "Demo-Dach 31, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15708.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.7
    },
    {
      "roof_id": "tg-amriswil-roof-031",
      "municipality_id": "tg-amriswil",
      "lon": 9.30082,
      "lat": 47.55032,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 137.7,
      "specific_yield_kwh_m2": 177.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3008882,
          47.5502362
        ],
        [
          9.3008882,
          47.5504038
        ],
        [
          9.3007518,
          47.5504038
        ],
        [
          9.3007518,
          47.5502362
        ],
        [
          9.3008882,
          47.5502362
        ]
      ],
      "area_m2": 191.2,
      "potential_kwh": 28171.0,
      "has_pv": false,
      "address_label": "Demo-Dach 32, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 28171.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.2
    },
    {
      "roof_id": "tg-amriswil-roof-035",
      "municipality_id": "tg-amriswil",
      "lon": 9.31234,
      "lat": 47.547432,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 129.9,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3123643,
          47.5475189
        ],
        [
          9.3122113,
          47.5474156
        ],
        [
          9.3123157,
          47.5473451
        ],
        [
          9.3124687,
          47.5474484
        ],
        [
          9.3123643,
          47.5475189
        ]
      ],
      "area_m2": 180.4,
      "potential_kwh": 31640.0,
      "has_pv": false,
      "address_label": "Demo-Dach 36, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 31640.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 31.6
    },
    {
      "roof_id": "tg-amriswil-roof-038",
      "municipality_id": "tg-amriswil",
      "lon": 9.305028,
      "lat": 47.543592,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 148.2,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3051565,
          47.5436398
        ],
        [
          9.3048995,
          47.5436398
        ],
        [
          9.3048995,
          47.5435442
        ],
        [
          9.3051565,
          47.5435442
        ],
        [
          9.3051565,
          47.5436398
        ]
      ],
      "area_m2": 205.8,
      "potential_kwh": 34171.0,
      "has_pv": false,
      "address_label": "Demo-Dach 39, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 34171.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 34.2
    },
    {
      "roof_id": "tg-amriswil-roof-039",
      "municipality_id": "tg-amriswil",
      "lon": 9.299834,
      "lat": 47.544849,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 118.9,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2999581,
          47.5448302
        ],
        [
          9.2998061,
          47.5449328
        ],
        [
          9.2997099,
          47.5448678
        ],
        [
          9.2998619,
          47.5447652
        ],
        [
          9.2999581,
          47.5448302
        ]
      ],
      "area_m2": 165.1,
      "potential_kwh": 27894.0,
      "has_pv": false,
      "address_label": "Demo-Dach 40, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 27894.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 27.9
    },
    {
      "roof_id": "tg-amriswil-roof-040",
      "municipality_id": "tg-amriswil",
      "lon": 9.310762,
      "lat": 47.537167,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 73.4,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3108626,
          47.5371445
        ],
        [
          9.3107287,
          47.5372349
        ],
        [
          9.3106614,
          47.5371895
        ],
        [
          9.3107953,
          47.5370991
        ],
        [
          9.3108626,
          47.5371445
        ]
      ],
      "area_m2": 101.9,
      "potential_kwh": 15911.0,
      "has_pv": false,
      "address_label": "Demo-Dach 41, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15911.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.9
    },
    {
      "roof_id": "tg-amriswil-roof-043",
      "municipality_id": "tg-amriswil",
      "lon": 9.298696,
      "lat": 47.546068,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 139.2,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2987987,
          47.5461243
        ],
        [
          9.2985933,
          47.5461243
        ],
        [
          9.2985933,
          47.5460117
        ],
        [
          9.2987987,
          47.5460117
        ],
        [
          9.2987987,
          47.5461243
        ]
      ],
      "area_m2": 193.4,
      "potential_kwh": 32928.0,
      "has_pv": false,
      "address_label": "Demo-Dach 44, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 32928.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 32.9
    },
    {
      "roof_id": "tg-amriswil-roof-051",
      "municipality_id": "tg-amriswil",
      "lon": 9.298081,
      "lat": 47.558329,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 137.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2981137,
          47.5584195
        ],
        [
          9.2979469,
          47.5583069
        ],
        [
          9.2980483,
          47.5582385
        ],
        [
          9.2982151,
          47.5583511
        ],
        [
          9.2981137,
          47.5584195
        ]
      ],
      "area_m2": 191.0,
      "potential_kwh": 29807.0,
      "has_pv": false,
      "address_label": "Demo-Dach 52, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 29807.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 29.8
    },
    {
      "roof_id": "tg-amriswil-roof-062",
      "municipality_id": "tg-amriswil",
      "lon": 9.297506,
      "lat": 47.538194,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 52.1,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2975793,
          47.5382235
        ],
        [
          9.2974327,
          47.5382235
        ],
        [
          9.2974327,
          47.5381645
        ],
        [
          9.2975793,
          47.5381645
        ],
        [
          9.2975793,
          47.5382235
        ]
      ],
      "area_m2": 72.4,
      "potential_kwh": 13505.0,
      "has_pv": false,
      "address_label": "Demo-Dach 63, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13505.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.5
    },
    {
      "roof_id": "tg-amriswil-roof-066",
      "municipality_id": "tg-amriswil",
      "lon": 9.30136,
      "lat": 47.558966,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 132.8,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.301491,
          47.5590081
        ],
        [
          9.301229,
          47.5590081
        ],
        [
          9.301229,
          47.5589239
        ],
        [
          9.301491,
          47.5589239
        ],
        [
          9.301491,
          47.5590081
        ]
      ],
      "area_m2": 184.4,
      "potential_kwh": 36576.0,
      "has_pv": false,
      "address_label": "Demo-Dach 67, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 36576.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 36.6
    },
    {
      "roof_id": "tg-amriswil-roof-067",
      "municipality_id": "tg-amriswil",
      "lon": 9.312199,
      "lat": 47.565046,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 112.0,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3123053,
          47.5650897
        ],
        [
          9.3120927,
          47.5650897
        ],
        [
          9.3120927,
          47.5650023
        ],
        [
          9.3123053,
          47.5650023
        ],
        [
          9.3123053,
          47.5650897
        ]
      ],
      "area_m2": 155.5,
      "potential_kwh": 26494.0,
      "has_pv": false,
      "address_label": "Demo-Dach 68, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26494.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.5
    },
    {
      "roof_id": "tg-amriswil-roof-068",
      "municipality_id": "tg-amriswil",
      "lon": 9.285036,
      "lat": 47.553109,
      "suitability": "sehr gut",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 22,
      "orientation_factor": 0.35,
      "tilt_factor": 0.906,
      "usable_area_m2": 149.6,
      "specific_yield_kwh_m2": 67.6,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2849043,
          47.5530618
        ],
        [
          9.2851677,
          47.5530618
        ],
        [
          9.2851677,
          47.5531562
        ],
        [
          9.2849043,
          47.5531562
        ],
        [
          9.2849043,
          47.5530618
        ]
      ],
      "area_m2": 207.8,
      "potential_kwh": 11630.0,
      "has_pv": false,
      "address_label": "Demo-Dach 69, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11630.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.6
    },
    {
      "roof_id": "tg-amriswil-roof-071",
      "municipality_id": "tg-amriswil",
      "lon": 9.292643,
      "lat": 47.539163,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 68.0,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.292739,
          47.5391432
        ],
        [
          9.2926137,
          47.5392278
        ],
        [
          9.292547,
          47.5391828
        ],
        [
          9.2926723,
          47.5390982
        ],
        [
          9.292739,
          47.5391432
        ]
      ],
      "area_m2": 94.4,
      "potential_kwh": 14193.0,
      "has_pv": false,
      "address_label": "Demo-Dach 72, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14193.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.2
    },
    {
      "roof_id": "tg-amriswil-roof-072",
      "municipality_id": "tg-amriswil",
      "lon": 9.312676,
      "lat": 47.561642,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 43.1,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3127529,
          47.5616254
        ],
        [
          9.3126514,
          47.5616939
        ],
        [
          9.3125991,
          47.5616586
        ],
        [
          9.3127006,
          47.5615901
        ],
        [
          9.3127529,
          47.5616254
        ]
      ],
      "area_m2": 59.8,
      "potential_kwh": 10111.0,
      "has_pv": false,
      "address_label": "Demo-Dach 73, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10111.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.1
    },
    {
      "roof_id": "tg-amriswil-roof-073",
      "municipality_id": "tg-amriswil",
      "lon": 9.292449,
      "lat": 47.544039,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 150.6,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2924998,
          47.544137
        ],
        [
          9.2923038,
          47.5440047
        ],
        [
          9.2923982,
          47.543941
        ],
        [
          9.2925942,
          47.5440733
        ],
        [
          9.2924998,
          47.544137
        ]
      ],
      "area_m2": 209.1,
      "potential_kwh": 29806.0,
      "has_pv": false,
      "address_label": "Demo-Dach 74, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 29806.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 29.8
    },
    {
      "roof_id": "tg-amriswil-roof-074",
      "municipality_id": "tg-amriswil",
      "lon": 9.284948,
      "lat": 47.56575,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 109.6,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2849813,
          47.5658315
        ],
        [
          9.2848272,
          47.5657275
        ],
        [
          9.2849147,
          47.5656685
        ],
        [
          9.2850688,
          47.5657725
        ],
        [
          9.2849813,
          47.5658315
        ]
      ],
      "area_m2": 152.2,
      "potential_kwh": 23759.0,
      "has_pv": false,
      "address_label": "Demo-Dach 75, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23759.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.8
    },
    {
      "roof_id": "tg-amriswil-roof-076",
      "municipality_id": "tg-amriswil",
      "lon": 9.278396,
      "lat": 47.55344,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 118.1,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.278524,
          47.553411
        ],
        [
          9.278353,
          47.5535264
        ],
        [
          9.278268,
          47.553469
        ],
        [
          9.278439,
          47.5533536
        ],
        [
          9.278524,
          47.553411
        ]
      ],
      "area_m2": 164.0,
      "potential_kwh": 28766.0,
      "has_pv": false,
      "address_label": "Demo-Dach 77, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 28766.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.8
    },
    {
      "roof_id": "tg-amriswil-roof-077",
      "municipality_id": "tg-amriswil",
      "lon": 9.2922,
      "lat": 47.535814,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 99.6,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2922658,
          47.5357512
        ],
        [
          9.2922658,
          47.5358768
        ],
        [
          9.2921342,
          47.5358768
        ],
        [
          9.2921342,
          47.5357512
        ],
        [
          9.2922658,
          47.5357512
        ]
      ],
      "area_m2": 138.3,
      "potential_kwh": 18132.0,
      "has_pv": false,
      "address_label": "Demo-Dach 78, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18132.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.1
    },
    {
      "roof_id": "tg-amriswil-roof-079",
      "municipality_id": "tg-amriswil",
      "lon": 9.297146,
      "lat": 47.5473,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 37.7,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2971997,
          47.5473291
        ],
        [
          9.2970923,
          47.5473291
        ],
        [
          9.2970923,
          47.5472709
        ],
        [
          9.2971997,
          47.5472709
        ],
        [
          9.2971997,
          47.5473291
        ]
      ],
      "area_m2": 52.3,
      "potential_kwh": 9239.0,
      "has_pv": false,
      "address_label": "Demo-Dach 80, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9239.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.2
    },
    {
      "roof_id": "tg-amriswil-roof-082",
      "municipality_id": "tg-amriswil",
      "lon": 9.292513,
      "lat": 47.566305,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 122.1,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2926428,
          47.5662762
        ],
        [
          9.2924703,
          47.5663926
        ],
        [
          9.2923832,
          47.5663338
        ],
        [
          9.2925557,
          47.5662174
        ],
        [
          9.2926428,
          47.5662762
        ]
      ],
      "area_m2": 169.6,
      "potential_kwh": 24165.0,
      "has_pv": false,
      "address_label": "Demo-Dach 83, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24165.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.2
    },
    {
      "roof_id": "tg-amriswil-roof-086",
      "municipality_id": "tg-amriswil",
      "lon": 9.32204,
      "lat": 47.549112,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 26.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3220932,
          47.5491345
        ],
        [
          9.3219868,
          47.5491345
        ],
        [
          9.3219868,
          47.5490895
        ],
        [
          9.3220932,
          47.5490895
        ],
        [
          9.3220932,
          47.5491345
        ]
      ],
      "area_m2": 36.8,
      "potential_kwh": 6110.0,
      "has_pv": false,
      "address_label": "Demo-Dach 87, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6110.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.1
    },
    {
      "roof_id": "tg-amriswil-roof-092",
      "municipality_id": "tg-amriswil",
      "lon": 9.28273,
      "lat": 47.547425,
      "suitability": "hervorragend",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 22,
      "orientation_factor": 0.55,
      "tilt_factor": 0.906,
      "usable_area_m2": 156.3,
      "specific_yield_kwh_m2": 119.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2826778,
          47.547325
        ],
        [
          9.2828782,
          47.5474603
        ],
        [
          9.2827822,
          47.547525
        ],
        [
          9.2825818,
          47.5473897
        ],
        [
          9.2826778,
          47.547325
        ]
      ],
      "area_m2": 217.1,
      "potential_kwh": 21444.0,
      "has_pv": false,
      "address_label": "Demo-Dach 93, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21444.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.4
    },
    {
      "roof_id": "tg-amriswil-roof-096",
      "municipality_id": "tg-amriswil",
      "lon": 9.317562,
      "lat": 47.562697,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 128.6,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.317485,
          47.5627664
        ],
        [
          9.317485,
          47.5626276
        ],
        [
          9.317639,
          47.5626276
        ],
        [
          9.317639,
          47.5627664
        ],
        [
          9.317485,
          47.5627664
        ]
      ],
      "area_m2": 178.6,
      "potential_kwh": 27330.0,
      "has_pv": false,
      "address_label": "Demo-Dach 97, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 27330.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 27.3
    },
    {
      "roof_id": "tg-amriswil-roof-099",
      "municipality_id": "tg-amriswil",
      "lon": 9.321829,
      "lat": 47.540859,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 61.0,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3218427,
          47.5409182
        ],
        [
          9.3217413,
          47.5408498
        ],
        [
          9.3218153,
          47.5407998
        ],
        [
          9.3219167,
          47.5408682
        ],
        [
          9.3218427,
          47.5409182
        ]
      ],
      "area_m2": 84.7,
      "potential_kwh": 12073.0,
      "has_pv": false,
      "address_label": "Demo-Dach 100, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12073.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.1
    },
    {
      "roof_id": "tg-amriswil-roof-103",
      "municipality_id": "tg-amriswil",
      "lon": 9.289558,
      "lat": 47.56087,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 29.9,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2895717,
          47.560912
        ],
        [
          9.2894958,
          47.5608607
        ],
        [
          9.2895443,
          47.560828
        ],
        [
          9.2896202,
          47.5608793
        ],
        [
          9.2895717,
          47.560912
        ]
      ],
      "area_m2": 41.5,
      "potential_kwh": 7015.0,
      "has_pv": false,
      "address_label": "Demo-Dach 104, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7015.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.0
    },
    {
      "roof_id": "tg-amriswil-roof-104",
      "municipality_id": "tg-amriswil",
      "lon": 9.29751,
      "lat": 47.565473,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 27.1,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2975241,
          47.5655143
        ],
        [
          9.2974488,
          47.5654635
        ],
        [
          9.2974959,
          47.5654317
        ],
        [
          9.2975712,
          47.5654825
        ],
        [
          9.2975241,
          47.5655143
        ]
      ],
      "area_m2": 37.7,
      "potential_kwh": 6601.0,
      "has_pv": false,
      "address_label": "Demo-Dach 105, Amriswil",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6601.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.6
    },
    {
      "roof_id": "tg-amriswil-roof-105",
      "municipality_id": "tg-amriswil",
      "lon": 9.29007,
      "lat": 47.546189,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 136.4,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2901722,
          47.5462444
        ],
        [
          9.2899678,
          47.5462444
        ],
        [
          9.2899678,
          47.5461336
        ],
        [
          9.2901722,
          47.5461336
        ],
        [
          9.2901722,
          47.5462444
        ]
      ],
      "area_m2": 189.5,
      "potential_kwh": 28721.0,
      "has_pv": false,
      "address_label": "Demo-Dach 106, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 28721.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.7
    },
    {
      "roof_id": "tg-amriswil-roof-109",
      "municipality_id": "tg-amriswil",
      "lon": 9.281627,
      "lat": 47.550387,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 93.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.2817383,
          47.5503669
        ],
        [
          9.2815973,
          47.5504621
        ],
        [
          9.2815157,
          47.5504071
        ],
        [
          9.2816567,
          47.5503119
        ],
        [
          9.2817383,
          47.5503669
        ]
      ],
      "area_m2": 129.9,
      "potential_kwh": 20268.0,
      "has_pv": false,
      "address_label": "Demo-Dach 110, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20268.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.3
    },
    {
      "roof_id": "tg-amriswil-roof-110",
      "municipality_id": "tg-amriswil",
      "lon": 9.30852,
      "lat": 47.549386,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 110.7,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3086384,
          47.5493726
        ],
        [
          9.3085001,
          47.5494659
        ],
        [
          9.3084016,
          47.5493994
        ],
        [
          9.3085399,
          47.5493061
        ],
        [
          9.3086384,
          47.5493726
        ]
      ],
      "area_m2": 153.7,
      "potential_kwh": 23997.0,
      "has_pv": false,
      "address_label": "Demo-Dach 111, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23997.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.0
    },
    {
      "roof_id": "tg-amriswil-roof-113",
      "municipality_id": "tg-amriswil",
      "lon": 9.303836,
      "lat": 47.566624,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 79.7,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3038682,
          47.5666943
        ],
        [
          9.3037319,
          47.5666023
        ],
        [
          9.3038038,
          47.5665537
        ],
        [
          9.3039401,
          47.5666457
        ],
        [
          9.3038682,
          47.5666943
        ]
      ],
      "area_m2": 110.7,
      "potential_kwh": 15774.0,
      "has_pv": false,
      "address_label": "Demo-Dach 114, Amriswil",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15774.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.8
    },
    {
      "roof_id": "tg-arbon-roof-002",
      "municipality_id": "tg-arbon",
      "lon": 9.427214,
      "lat": 47.525491,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 121.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4273368,
          47.5254829
        ],
        [
          9.4272019,
          47.5255739
        ],
        [
          9.4270912,
          47.5254991
        ],
        [
          9.4272261,
          47.5254081
        ],
        [
          9.4273368,
          47.5254829
        ]
      ],
      "area_m2": 168.8,
      "potential_kwh": 22903.0,
      "has_pv": false,
      "address_label": "Demo-Dach 3, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22903.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.9
    },
    {
      "roof_id": "tg-arbon-roof-004",
      "municipality_id": "tg-arbon",
      "lon": 9.424758,
      "lat": 47.524125,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 91.4,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4248598,
          47.5241622
        ],
        [
          9.4246562,
          47.5241622
        ],
        [
          9.4246562,
          47.5240878
        ],
        [
          9.4248598,
          47.5240878
        ],
        [
          9.4248598,
          47.5241622
        ]
      ],
      "area_m2": 126.9,
      "potential_kwh": 18801.0,
      "has_pv": false,
      "address_label": "Demo-Dach 5, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18801.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.8
    },
    {
      "roof_id": "tg-arbon-roof-012",
      "municipality_id": "tg-arbon",
      "lon": 9.41299,
      "lat": 47.527591,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 131.5,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4130861,
          47.5276478
        ],
        [
          9.4128939,
          47.5276478
        ],
        [
          9.4128939,
          47.5275342
        ],
        [
          9.4130861,
          47.5275342
        ],
        [
          9.4130861,
          47.5276478
        ]
      ],
      "area_m2": 182.7,
      "potential_kwh": 24078.0,
      "has_pv": false,
      "address_label": "Demo-Dach 13, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24078.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.1
    },
    {
      "roof_id": "tg-arbon-roof-014",
      "municipality_id": "tg-arbon",
      "lon": 9.420417,
      "lat": 47.51664,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 38.4,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4204401,
          47.516689
        ],
        [
          9.4203445,
          47.5166244
        ],
        [
          9.4203939,
          47.516591
        ],
        [
          9.4204895,
          47.5166556
        ],
        [
          9.4204401,
          47.516689
        ]
      ],
      "area_m2": 53.4,
      "potential_kwh": 7692.0,
      "has_pv": false,
      "address_label": "Demo-Dach 15, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7692.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.7
    },
    {
      "roof_id": "tg-arbon-roof-016",
      "municipality_id": "tg-arbon",
      "lon": 9.42495,
      "lat": 47.515843,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 100.1,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4249566,
          47.515918
        ],
        [
          9.4248389,
          47.5158385
        ],
        [
          9.4249434,
          47.515768
        ],
        [
          9.4250611,
          47.5158475
        ],
        [
          9.4249566,
          47.515918
        ]
      ],
      "area_m2": 139.0,
      "potential_kwh": 18869.0,
      "has_pv": false,
      "address_label": "Demo-Dach 17, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18869.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.9
    },
    {
      "roof_id": "tg-arbon-roof-018",
      "municipality_id": "tg-arbon",
      "lon": 9.439398,
      "lat": 47.511885,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 118.4,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4395265,
          47.5118551
        ],
        [
          9.4393537,
          47.5119718
        ],
        [
          9.4392695,
          47.5119149
        ],
        [
          9.4394423,
          47.5117982
        ],
        [
          9.4395265,
          47.5118551
        ]
      ],
      "area_m2": 164.5,
      "potential_kwh": 22318.0,
      "has_pv": false,
      "address_label": "Demo-Dach 19, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22318.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.3
    },
    {
      "roof_id": "tg-arbon-roof-020",
      "municipality_id": "tg-arbon",
      "lon": 9.411292,
      "lat": 47.524216,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 136.6,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4114223,
          47.5242066
        ],
        [
          9.4112781,
          47.524304
        ],
        [
          9.4111617,
          47.5242254
        ],
        [
          9.4113059,
          47.524128
        ],
        [
          9.4114223,
          47.5242066
        ]
      ],
      "area_m2": 189.7,
      "potential_kwh": 25749.0,
      "has_pv": false,
      "address_label": "Demo-Dach 21, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 25749.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 25.7
    },
    {
      "roof_id": "tg-arbon-roof-024",
      "municipality_id": "tg-arbon",
      "lon": 9.446385,
      "lat": 47.521833,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 104.8,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4465027,
          47.5218119
        ],
        [
          9.4463538,
          47.5219125
        ],
        [
          9.4462673,
          47.5218541
        ],
        [
          9.4464162,
          47.5217535
        ],
        [
          9.4465027,
          47.5218119
        ]
      ],
      "area_m2": 145.6,
      "potential_kwh": 22197.0,
      "has_pv": false,
      "address_label": "Demo-Dach 25, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22197.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.2
    },
    {
      "roof_id": "tg-arbon-roof-025",
      "municipality_id": "tg-arbon",
      "lon": 9.422943,
      "lat": 47.527862,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 134.8,
      "specific_yield_kwh_m2": 174.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4228724,
          47.5279413
        ],
        [
          9.4228724,
          47.5277827
        ],
        [
          9.4230136,
          47.5277827
        ],
        [
          9.4230136,
          47.5279413
        ],
        [
          9.4228724,
          47.5279413
        ]
      ],
      "area_m2": 187.2,
      "potential_kwh": 23550.0,
      "has_pv": false,
      "address_label": "Demo-Dach 26, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23550.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.6
    },
    {
      "roof_id": "tg-arbon-roof-026",
      "municipality_id": "tg-arbon",
      "lon": 9.409092,
      "lat": 47.515741,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 84.3,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4091858,
          47.5157783
        ],
        [
          9.4089982,
          47.5157783
        ],
        [
          9.4089982,
          47.5157037
        ],
        [
          9.4091858,
          47.5157037
        ],
        [
          9.4091858,
          47.5157783
        ]
      ],
      "area_m2": 117.1,
      "potential_kwh": 16278.0,
      "has_pv": false,
      "address_label": "Demo-Dach 27, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16278.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.3
    },
    {
      "roof_id": "tg-arbon-roof-028",
      "municipality_id": "tg-arbon",
      "lon": 9.418055,
      "lat": 47.529542,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 49.5,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4181171,
          47.5295751
        ],
        [
          9.4179929,
          47.5295751
        ],
        [
          9.4179929,
          47.5295089
        ],
        [
          9.4181171,
          47.5295089
        ],
        [
          9.4181171,
          47.5295751
        ]
      ],
      "area_m2": 68.8,
      "potential_kwh": 10548.0,
      "has_pv": false,
      "address_label": "Demo-Dach 29, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10548.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.5
    },
    {
      "roof_id": "tg-arbon-roof-036",
      "municipality_id": "tg-arbon",
      "lon": 9.437318,
      "lat": 47.53158,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 88.1,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4374249,
          47.5315634
        ],
        [
          9.4372934,
          47.5316522
        ],
        [
          9.4372111,
          47.5315966
        ],
        [
          9.4373426,
          47.5315078
        ],
        [
          9.4374249,
          47.5315634
        ]
      ],
      "area_m2": 122.3,
      "potential_kwh": 17646.0,
      "has_pv": false,
      "address_label": "Demo-Dach 37, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17646.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.6
    },
    {
      "roof_id": "tg-arbon-roof-037",
      "municipality_id": "tg-arbon",
      "lon": 9.415104,
      "lat": 47.525005,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 24.8,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4151572,
          47.5250275
        ],
        [
          9.4150508,
          47.5250275
        ],
        [
          9.4150508,
          47.5249825
        ],
        [
          9.4151572,
          47.5249825
        ],
        [
          9.4151572,
          47.5250275
        ]
      ],
      "area_m2": 34.4,
      "potential_kwh": 5285.0,
      "has_pv": false,
      "address_label": "Demo-Dach 38, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5285.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.3
    },
    {
      "roof_id": "tg-arbon-roof-041",
      "municipality_id": "tg-arbon",
      "lon": 9.41753,
      "lat": 47.530844,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 97.8,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4176381,
          47.5308815
        ],
        [
          9.4174219,
          47.5308815
        ],
        [
          9.4174219,
          47.5308065
        ],
        [
          9.4176381,
          47.5308065
        ],
        [
          9.4176381,
          47.5308815
        ]
      ],
      "area_m2": 135.8,
      "potential_kwh": 19609.0,
      "has_pv": false,
      "address_label": "Demo-Dach 42, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19609.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.6
    },
    {
      "roof_id": "tg-arbon-roof-042",
      "municipality_id": "tg-arbon",
      "lon": 9.440715,
      "lat": 47.52137,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 108.9,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4408345,
          47.5213498
        ],
        [
          9.4406851,
          47.5214507
        ],
        [
          9.4405955,
          47.5213902
        ],
        [
          9.4407449,
          47.5212893
        ],
        [
          9.4408345,
          47.5213498
        ]
      ],
      "area_m2": 151.2,
      "potential_kwh": 20528.0,
      "has_pv": false,
      "address_label": "Demo-Dach 43, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20528.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.5
    },
    {
      "roof_id": "tg-arbon-roof-044",
      "municipality_id": "tg-arbon",
      "lon": 9.444533,
      "lat": 47.505466,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 98.4,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4446291,
          47.5055085
        ],
        [
          9.4444369,
          47.5055085
        ],
        [
          9.4444369,
          47.5054235
        ],
        [
          9.4446291,
          47.5054235
        ],
        [
          9.4446291,
          47.5055085
        ]
      ],
      "area_m2": 136.6,
      "potential_kwh": 19729.0,
      "has_pv": false,
      "address_label": "Demo-Dach 45, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19729.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.7
    },
    {
      "roof_id": "tg-arbon-roof-045",
      "municipality_id": "tg-arbon",
      "lon": 9.444412,
      "lat": 47.514154,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 148.8,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4445538,
          47.5141251
        ],
        [
          9.4443692,
          47.5142498
        ],
        [
          9.4442702,
          47.5141829
        ],
        [
          9.4444548,
          47.5140582
        ],
        [
          9.4445538,
          47.5141251
        ]
      ],
      "area_m2": 206.6,
      "potential_kwh": 31516.0,
      "has_pv": false,
      "address_label": "Demo-Dach 46, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 31516.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 31.5
    },
    {
      "roof_id": "tg-arbon-roof-046",
      "municipality_id": "tg-arbon",
      "lon": 9.430865,
      "lat": 47.528416,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 118.8,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.430878,
          47.5284981
        ],
        [
          9.4307435,
          47.5284072
        ],
        [
          9.430852,
          47.5283339
        ],
        [
          9.4309865,
          47.5284248
        ],
        [
          9.430878,
          47.5284981
        ]
      ],
      "area_m2": 165.0,
      "potential_kwh": 24235.0,
      "has_pv": false,
      "address_label": "Demo-Dach 47, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24235.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.2
    },
    {
      "roof_id": "tg-arbon-roof-047",
      "municipality_id": "tg-arbon",
      "lon": 9.422905,
      "lat": 47.513931,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 70.3,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.422951,
          47.5138675
        ],
        [
          9.422951,
          47.5139945
        ],
        [
          9.422859,
          47.5139945
        ],
        [
          9.422859,
          47.5138675
        ],
        [
          9.422951,
          47.5138675
        ]
      ],
      "area_m2": 97.7,
      "potential_kwh": 11557.0,
      "has_pv": false,
      "address_label": "Demo-Dach 48, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11557.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.6
    },
    {
      "roof_id": "tg-arbon-roof-048",
      "municipality_id": "tg-arbon",
      "lon": 9.413818,
      "lat": 47.515473,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 99.0,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.41375,
          47.5155334
        ],
        [
          9.41375,
          47.5154126
        ],
        [
          9.413886,
          47.5154126
        ],
        [
          9.413886,
          47.5155334
        ],
        [
          9.41375,
          47.5155334
        ]
      ],
      "area_m2": 137.5,
      "potential_kwh": 14860.0,
      "has_pv": false,
      "address_label": "Demo-Dach 49, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14860.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.9
    },
    {
      "roof_id": "tg-arbon-roof-052",
      "municipality_id": "tg-arbon",
      "lon": 9.444098,
      "lat": 47.511344,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 113.8,
      "specific_yield_kwh_m2": 196.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4440375,
          47.511422
        ],
        [
          9.4440375,
          47.511266
        ],
        [
          9.4441585,
          47.511266
        ],
        [
          9.4441585,
          47.511422
        ],
        [
          9.4440375,
          47.511422
        ]
      ],
      "area_m2": 158.0,
      "potential_kwh": 22350.0,
      "has_pv": false,
      "address_label": "Demo-Dach 53, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22350.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.4
    },
    {
      "roof_id": "tg-arbon-roof-054",
      "municipality_id": "tg-arbon",
      "lon": 9.411959,
      "lat": 47.529456,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 30.4,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4119257,
          47.5294973
        ],
        [
          9.4119257,
          47.5294147
        ],
        [
          9.4119923,
          47.5294147
        ],
        [
          9.4119923,
          47.5294973
        ],
        [
          9.4119257,
          47.5294973
        ]
      ],
      "area_m2": 42.2,
      "potential_kwh": 5618.0,
      "has_pv": false,
      "address_label": "Demo-Dach 55, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5618.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.6
    },
    {
      "roof_id": "tg-arbon-roof-055",
      "municipality_id": "tg-arbon",
      "lon": 9.437279,
      "lat": 47.521024,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 77.8,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4373693,
          47.5210597
        ],
        [
          9.4371887,
          47.5210597
        ],
        [
          9.4371887,
          47.5209883
        ],
        [
          9.4373693,
          47.5209883
        ],
        [
          9.4373693,
          47.5210597
        ]
      ],
      "area_m2": 108.0,
      "potential_kwh": 16579.0,
      "has_pv": false,
      "address_label": "Demo-Dach 56, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16579.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.6
    },
    {
      "roof_id": "tg-arbon-roof-058",
      "municipality_id": "tg-arbon",
      "lon": 9.421389,
      "lat": 47.523941,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 76.0,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4213306,
          47.5239949
        ],
        [
          9.4213306,
          47.5238871
        ],
        [
          9.4214474,
          47.5238871
        ],
        [
          9.4214474,
          47.5239949
        ],
        [
          9.4213306,
          47.5239949
        ]
      ],
      "area_m2": 105.5,
      "potential_kwh": 14045.0,
      "has_pv": false,
      "address_label": "Demo-Dach 59, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14045.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.0
    },
    {
      "roof_id": "tg-arbon-roof-064",
      "municipality_id": "tg-arbon",
      "lon": 9.434886,
      "lat": 47.514287,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 49.2,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4349056,
          47.5143412
        ],
        [
          9.4348058,
          47.5142737
        ],
        [
          9.4348664,
          47.5142328
        ],
        [
          9.4349662,
          47.5143003
        ],
        [
          9.4349056,
          47.5143412
        ]
      ],
      "area_m2": 68.4,
      "potential_kwh": 10421.0,
      "has_pv": false,
      "address_label": "Demo-Dach 65, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10421.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.4
    },
    {
      "roof_id": "tg-arbon-roof-065",
      "municipality_id": "tg-arbon",
      "lon": 9.422155,
      "lat": 47.528398,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 65.9,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4221814,
          47.5284613
        ],
        [
          9.4220612,
          47.5283802
        ],
        [
          9.4221286,
          47.5283347
        ],
        [
          9.4222488,
          47.5284158
        ],
        [
          9.4221814,
          47.5284613
        ]
      ],
      "area_m2": 91.5,
      "potential_kwh": 11341.0,
      "has_pv": false,
      "address_label": "Demo-Dach 66, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11341.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.3
    },
    {
      "roof_id": "tg-arbon-roof-070",
      "municipality_id": "tg-arbon",
      "lon": 9.414623,
      "lat": 47.520033,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 53.3,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4145703,
          47.520075
        ],
        [
          9.4145703,
          47.519991
        ],
        [
          9.4146757,
          47.519991
        ],
        [
          9.4146757,
          47.520075
        ],
        [
          9.4145703,
          47.520075
        ]
      ],
      "area_m2": 74.0,
      "potential_kwh": 8763.0,
      "has_pv": false,
      "address_label": "Demo-Dach 71, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8763.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.8
    },
    {
      "roof_id": "tg-arbon-roof-073",
      "municipality_id": "tg-arbon",
      "lon": 9.437081,
      "lat": 47.520526,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 31.5,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4371,
          47.5205706
        ],
        [
          9.437015,
          47.5205132
        ],
        [
          9.437062,
          47.5204814
        ],
        [
          9.437147,
          47.5205388
        ],
        [
          9.4371,
          47.5205706
        ]
      ],
      "area_m2": 43.8,
      "potential_kwh": 5421.0,
      "has_pv": false,
      "address_label": "Demo-Dach 74, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5421.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.4
    },
    {
      "roof_id": "tg-arbon-roof-082",
      "municipality_id": "tg-arbon",
      "lon": 9.442374,
      "lat": 47.529421,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 52.7,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4423833,
          47.5294757
        ],
        [
          9.442293,
          47.5294147
        ],
        [
          9.4423647,
          47.5293663
        ],
        [
          9.442455,
          47.5294273
        ],
        [
          9.4423833,
          47.5294757
        ]
      ],
      "area_m2": 73.2,
      "potential_kwh": 9565.0,
      "has_pv": false,
      "address_label": "Demo-Dach 83, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9565.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.6
    },
    {
      "roof_id": "tg-arbon-roof-084",
      "municipality_id": "tg-arbon",
      "lon": 9.443714,
      "lat": 47.523102,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 93.8,
      "specific_yield_kwh_m2": 196.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4437817,
          47.5230445
        ],
        [
          9.4437817,
          47.5231595
        ],
        [
          9.4436463,
          47.5231595
        ],
        [
          9.4436463,
          47.5230445
        ],
        [
          9.4437817,
          47.5230445
        ]
      ],
      "area_m2": 130.3,
      "potential_kwh": 18422.0,
      "has_pv": false,
      "address_label": "Demo-Dach 85, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18422.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.4
    },
    {
      "roof_id": "tg-arbon-roof-086",
      "municipality_id": "tg-arbon",
      "lon": 9.430926,
      "lat": 47.516189,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 150.0,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.431062,
          47.516183
        ],
        [
          9.4309171,
          47.5162809
        ],
        [
          9.43079,
          47.516195
        ],
        [
          9.4309349,
          47.5160971
        ],
        [
          9.431062,
          47.516183
        ]
      ],
      "area_m2": 208.3,
      "potential_kwh": 33765.0,
      "has_pv": false,
      "address_label": "Demo-Dach 87, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 33765.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 33.8
    },
    {
      "roof_id": "tg-arbon-roof-087",
      "municipality_id": "tg-arbon",
      "lon": 9.423722,
      "lat": 47.528956,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 131.6,
      "specific_yield_kwh_m2": 174.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4236584,
          47.5290418
        ],
        [
          9.4236584,
          47.5288702
        ],
        [
          9.4237856,
          47.5288702
        ],
        [
          9.4237856,
          47.5290418
        ],
        [
          9.4236584,
          47.5290418
        ]
      ],
      "area_m2": 182.8,
      "potential_kwh": 22991.0,
      "has_pv": false,
      "address_label": "Demo-Dach 88, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22991.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.0
    },
    {
      "roof_id": "tg-arbon-roof-089",
      "municipality_id": "tg-arbon",
      "lon": 9.433275,
      "lat": 47.508764,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 23.8,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4333361,
          47.5087545
        ],
        [
          9.4332609,
          47.5088053
        ],
        [
          9.4332139,
          47.5087735
        ],
        [
          9.4332891,
          47.5087227
        ],
        [
          9.4333361,
          47.5087545
        ]
      ],
      "area_m2": 33.0,
      "potential_kwh": 4096.0,
      "has_pv": false,
      "address_label": "Demo-Dach 90, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4096.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.1
    },
    {
      "roof_id": "tg-arbon-roof-096",
      "municipality_id": "tg-arbon",
      "lon": 9.411413,
      "lat": 47.528044,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 111.9,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4115059,
          47.528094
        ],
        [
          9.4113201,
          47.528094
        ],
        [
          9.4113201,
          47.527994
        ],
        [
          9.4115059,
          47.527994
        ],
        [
          9.4115059,
          47.528094
        ]
      ],
      "area_m2": 155.4,
      "potential_kwh": 22436.0,
      "has_pv": false,
      "address_label": "Demo-Dach 97, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22436.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.4
    },
    {
      "roof_id": "tg-arbon-roof-097",
      "municipality_id": "tg-arbon",
      "lon": 9.421012,
      "lat": 47.506288,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 138.2,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4210834,
          47.5062077
        ],
        [
          9.4210834,
          47.5063683
        ],
        [
          9.4209406,
          47.5063683
        ],
        [
          9.4209406,
          47.5062077
        ],
        [
          9.4210834,
          47.5062077
        ]
      ],
      "area_m2": 191.9,
      "potential_kwh": 25539.0,
      "has_pv": false,
      "address_label": "Demo-Dach 98, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 25539.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 25.5
    },
    {
      "roof_id": "tg-arbon-roof-100",
      "municipality_id": "tg-arbon",
      "lon": 9.423594,
      "lat": 47.529276,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 135.4,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.423674,
          47.5292058
        ],
        [
          9.423674,
          47.5293462
        ],
        [
          9.423514,
          47.5293462
        ],
        [
          9.423514,
          47.5292058
        ],
        [
          9.423674,
          47.5292058
        ]
      ],
      "area_m2": 188.0,
      "potential_kwh": 22260.0,
      "has_pv": false,
      "address_label": "Demo-Dach 101, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22260.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.3
    },
    {
      "roof_id": "tg-arbon-roof-104",
      "municipality_id": "tg-arbon",
      "lon": 9.43743,
      "lat": 47.51206,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 74.8,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4373724,
          47.5121139
        ],
        [
          9.4373724,
          47.5120061
        ],
        [
          9.4374876,
          47.5120061
        ],
        [
          9.4374876,
          47.5121139
        ],
        [
          9.4373724,
          47.5121139
        ]
      ],
      "area_m2": 103.9,
      "potential_kwh": 11841.0,
      "has_pv": false,
      "address_label": "Demo-Dach 105, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11841.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.8
    },
    {
      "roof_id": "tg-arbon-roof-112",
      "municipality_id": "tg-arbon",
      "lon": 9.409496,
      "lat": 47.511496,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 93.2,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.409593,
          47.5115358
        ],
        [
          9.409399,
          47.5115358
        ],
        [
          9.409399,
          47.5114562
        ],
        [
          9.409593,
          47.5114562
        ],
        [
          9.409593,
          47.5115358
        ]
      ],
      "area_m2": 129.4,
      "potential_kwh": 19171.0,
      "has_pv": false,
      "address_label": "Demo-Dach 113, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19171.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.2
    },
    {
      "roof_id": "tg-arbon-roof-118",
      "municipality_id": "tg-arbon",
      "lon": 9.427894,
      "lat": 47.515139,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 52.2,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4279616,
          47.515171
        ],
        [
          9.4278264,
          47.515171
        ],
        [
          9.4278264,
          47.515107
        ],
        [
          9.4279616,
          47.515107
        ],
        [
          9.4279616,
          47.515171
        ]
      ],
      "area_m2": 72.5,
      "potential_kwh": 10738.0,
      "has_pv": false,
      "address_label": "Demo-Dach 119, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10738.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.7
    },
    {
      "roof_id": "tg-arbon-roof-123",
      "municipality_id": "tg-arbon",
      "lon": 9.441801,
      "lat": 47.5329,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 110.3,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4419121,
          47.5329412
        ],
        [
          9.4416899,
          47.5329412
        ],
        [
          9.4416899,
          47.5328588
        ],
        [
          9.4419121,
          47.5328588
        ],
        [
          9.4419121,
          47.5329412
        ]
      ],
      "area_m2": 153.2,
      "potential_kwh": 23505.0,
      "has_pv": false,
      "address_label": "Demo-Dach 124, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23505.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.5
    },
    {
      "roof_id": "tg-arbon-roof-124",
      "municipality_id": "tg-arbon",
      "lon": 9.439566,
      "lat": 47.524763,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 45.7,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4396032,
          47.524712
        ],
        [
          9.4396032,
          47.524814
        ],
        [
          9.4395288,
          47.524814
        ],
        [
          9.4395288,
          47.524712
        ],
        [
          9.4396032,
          47.524712
        ]
      ],
      "area_m2": 63.5,
      "potential_kwh": 7234.0,
      "has_pv": false,
      "address_label": "Demo-Dach 125, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7234.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.2
    },
    {
      "roof_id": "tg-arbon-roof-125",
      "municipality_id": "tg-arbon",
      "lon": 9.448345,
      "lat": 47.519212,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 45.6,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4484017,
          47.5192454
        ],
        [
          9.4482883,
          47.5192454
        ],
        [
          9.4482883,
          47.5191786
        ],
        [
          9.4484017,
          47.5191786
        ],
        [
          9.4484017,
          47.5192454
        ]
      ],
      "area_m2": 63.4,
      "potential_kwh": 9380.0,
      "has_pv": false,
      "address_label": "Demo-Dach 126, Arbon",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9380.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.4
    },
    {
      "roof_id": "tg-arbon-roof-127",
      "municipality_id": "tg-arbon",
      "lon": 9.431123,
      "lat": 47.510316,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 61.5,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4312101,
          47.5103124
        ],
        [
          9.4311176,
          47.5103748
        ],
        [
          9.4310359,
          47.5103196
        ],
        [
          9.4311284,
          47.5102572
        ],
        [
          9.4312101,
          47.5103124
        ]
      ],
      "area_m2": 85.4,
      "potential_kwh": 11162.0,
      "has_pv": false,
      "address_label": "Demo-Dach 128, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11162.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.2
    },
    {
      "roof_id": "tg-arbon-roof-132",
      "municipality_id": "tg-arbon",
      "lon": 9.418711,
      "lat": 47.505512,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 126.7,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.4186375,
          47.5055835
        ],
        [
          9.4186375,
          47.5054405
        ],
        [
          9.4187845,
          47.5054405
        ],
        [
          9.4187845,
          47.5055835
        ],
        [
          9.4186375,
          47.5055835
        ]
      ],
      "area_m2": 176.0,
      "potential_kwh": 20829.0,
      "has_pv": false,
      "address_label": "Demo-Dach 133, Arbon",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20829.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.8
    },
    {
      "roof_id": "tg-romanshorn-roof-002",
      "municipality_id": "tg-romanshorn",
      "lon": 9.397854,
      "lat": 47.564509,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 29.7,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3978674,
          47.5645508
        ],
        [
          9.397792,
          47.5645
        ],
        [
          9.3978406,
          47.5644672
        ],
        [
          9.397916,
          47.564518
        ],
        [
          9.3978674,
          47.5645508
        ]
      ],
      "area_m2": 41.3,
      "potential_kwh": 5453.0,
      "has_pv": false,
      "address_label": "Demo-Dach 3, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5453.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.5
    },
    {
      "roof_id": "tg-romanshorn-roof-003",
      "municipality_id": "tg-romanshorn",
      "lon": 9.374024,
      "lat": 47.565252,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 35.3,
      "specific_yield_kwh_m2": 217.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3740878,
          47.565275
        ],
        [
          9.3739602,
          47.565275
        ],
        [
          9.3739602,
          47.565229
        ],
        [
          9.3740878,
          47.565229
        ],
        [
          9.3740878,
          47.565275
        ]
      ],
      "area_m2": 49.0,
      "potential_kwh": 6894.0,
      "has_pv": false,
      "address_label": "Demo-Dach 4, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6894.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.9
    },
    {
      "roof_id": "tg-romanshorn-roof-004",
      "municipality_id": "tg-romanshorn",
      "lon": 9.363218,
      "lat": 47.576946,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 130.2,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3632276,
          47.5770317
        ],
        [
          9.363091,
          47.5769395
        ],
        [
          9.3632084,
          47.5768603
        ],
        [
          9.363345,
          47.5769525
        ],
        [
          9.3632276,
          47.5770317
        ]
      ],
      "area_m2": 180.8,
      "potential_kwh": 21268.0,
      "has_pv": false,
      "address_label": "Demo-Dach 5, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21268.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.3
    },
    {
      "roof_id": "tg-romanshorn-roof-005",
      "municipality_id": "tg-romanshorn",
      "lon": 9.36571,
      "lat": 47.576757,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 136.9,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3656301,
          47.5768282
        ],
        [
          9.3656301,
          47.5766858
        ],
        [
          9.3657899,
          47.5766858
        ],
        [
          9.3657899,
          47.5768282
        ],
        [
          9.3656301,
          47.5768282
        ]
      ],
      "area_m2": 190.2,
      "potential_kwh": 18494.0,
      "has_pv": false,
      "address_label": "Demo-Dach 6, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18494.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.5
    },
    {
      "roof_id": "tg-romanshorn-roof-007",
      "municipality_id": "tg-romanshorn",
      "lon": 9.384882,
      "lat": 47.558463,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 153.1,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3849501,
          47.5583697
        ],
        [
          9.3849501,
          47.5585563
        ],
        [
          9.3848139,
          47.5585563
        ],
        [
          9.3848139,
          47.5583697
        ],
        [
          9.3849501,
          47.5583697
        ]
      ],
      "area_m2": 212.7,
      "potential_kwh": 21812.0,
      "has_pv": false,
      "address_label": "Demo-Dach 8, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21812.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.8
    },
    {
      "roof_id": "tg-romanshorn-roof-008",
      "municipality_id": "tg-romanshorn",
      "lon": 9.393746,
      "lat": 47.562888,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 109.4,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3938359,
          47.5629386
        ],
        [
          9.3936561,
          47.5629386
        ],
        [
          9.3936561,
          47.5628374
        ],
        [
          9.3938359,
          47.5628374
        ],
        [
          9.3938359,
          47.5629386
        ]
      ],
      "area_m2": 152.0,
      "potential_kwh": 18028.0,
      "has_pv": false,
      "address_label": "Demo-Dach 9, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18028.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.0
    },
    {
      "roof_id": "tg-romanshorn-roof-009",
      "municipality_id": "tg-romanshorn",
      "lon": 9.376062,
      "lat": 47.563526,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 45.7,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3761383,
          47.5635509
        ],
        [
          9.3759857,
          47.5635509
        ],
        [
          9.3759857,
          47.5635011
        ],
        [
          9.3761383,
          47.5635011
        ],
        [
          9.3761383,
          47.5635509
        ]
      ],
      "area_m2": 63.5,
      "potential_kwh": 7531.0,
      "has_pv": false,
      "address_label": "Demo-Dach 10, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7531.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.5
    },
    {
      "roof_id": "tg-romanshorn-roof-012",
      "municipality_id": "tg-romanshorn",
      "lon": 9.391549,
      "lat": 47.568456,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 156.0,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3914621,
          47.5685305
        ],
        [
          9.3914621,
          47.5683815
        ],
        [
          9.3916359,
          47.5683815
        ],
        [
          9.3916359,
          47.5685305
        ],
        [
          9.3914621,
          47.5685305
        ]
      ],
      "area_m2": 216.6,
      "potential_kwh": 23082.0,
      "has_pv": false,
      "address_label": "Demo-Dach 13, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23082.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.1
    },
    {
      "roof_id": "tg-romanshorn-roof-013",
      "municipality_id": "tg-romanshorn",
      "lon": 9.38781,
      "lat": 47.571487,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 41.3,
      "specific_yield_kwh_m2": 174.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3878498,
          47.5714439
        ],
        [
          9.3878498,
          47.5715301
        ],
        [
          9.3877702,
          47.5715301
        ],
        [
          9.3877702,
          47.5714439
        ],
        [
          9.3878498,
          47.5714439
        ]
      ],
      "area_m2": 57.3,
      "potential_kwh": 6494.0,
      "has_pv": false,
      "address_label": "Demo-Dach 14, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6494.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.5
    },
    {
      "roof_id": "tg-romanshorn-roof-015",
      "municipality_id": "tg-romanshorn",
      "lon": 9.381573,
      "lat": 47.568843,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 44.0,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3816438,
          47.5688688
        ],
        [
          9.3815022,
          47.5688688
        ],
        [
          9.3815022,
          47.5688172
        ],
        [
          9.3816438,
          47.5688172
        ],
        [
          9.3816438,
          47.5688688
        ]
      ],
      "area_m2": 61.1,
      "potential_kwh": 8926.0,
      "has_pv": false,
      "address_label": "Demo-Dach 16, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8926.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.9
    },
    {
      "roof_id": "tg-romanshorn-roof-020",
      "municipality_id": "tg-romanshorn",
      "lon": 9.385887,
      "lat": 47.580796,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 105.0,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3859982,
          47.5808352
        ],
        [
          9.3857758,
          47.5808352
        ],
        [
          9.3857758,
          47.5807568
        ],
        [
          9.3859982,
          47.5807568
        ],
        [
          9.3859982,
          47.5808352
        ]
      ],
      "area_m2": 145.9,
      "potential_kwh": 18248.0,
      "has_pv": false,
      "address_label": "Demo-Dach 21, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18248.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.2
    },
    {
      "roof_id": "tg-romanshorn-roof-027",
      "municipality_id": "tg-romanshorn",
      "lon": 9.39745,
      "lat": 47.568677,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 97.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3975615,
          47.5686629
        ],
        [
          9.3974291,
          47.5687522
        ],
        [
          9.3973385,
          47.5686911
        ],
        [
          9.3974709,
          47.5686018
        ],
        [
          9.3975615,
          47.5686629
        ]
      ],
      "area_m2": 135.4,
      "potential_kwh": 16541.0,
      "has_pv": false,
      "address_label": "Demo-Dach 28, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16541.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.5
    },
    {
      "roof_id": "tg-romanshorn-roof-030",
      "municipality_id": "tg-romanshorn",
      "lon": 9.370545,
      "lat": 47.563857,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 44.1,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.370606,
          47.5638871
        ],
        [
          9.370484,
          47.5638871
        ],
        [
          9.370484,
          47.5638269
        ],
        [
          9.370606,
          47.5638269
        ],
        [
          9.370606,
          47.5638871
        ]
      ],
      "area_m2": 61.3,
      "potential_kwh": 7958.0,
      "has_pv": false,
      "address_label": "Demo-Dach 31, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7958.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.0
    },
    {
      "roof_id": "tg-romanshorn-roof-036",
      "municipality_id": "tg-romanshorn",
      "lon": 9.36422,
      "lat": 47.5718,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 129.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3643155,
          47.5718563
        ],
        [
          9.3641245,
          47.5718563
        ],
        [
          9.3641245,
          47.5717437
        ],
        [
          9.3643155,
          47.5717437
        ],
        [
          9.3643155,
          47.5718563
        ]
      ],
      "area_m2": 179.8,
      "potential_kwh": 23368.0,
      "has_pv": false,
      "address_label": "Demo-Dach 37, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23368.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.4
    },
    {
      "roof_id": "tg-romanshorn-roof-037",
      "municipality_id": "tg-romanshorn",
      "lon": 9.389905,
      "lat": 47.569519,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 90.9,
      "specific_yield_kwh_m2": 177.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3898387,
          47.569576
        ],
        [
          9.3898387,
          47.569462
        ],
        [
          9.3899713,
          47.569462
        ],
        [
          9.3899713,
          47.569576
        ],
        [
          9.3898387,
          47.569576
        ]
      ],
      "area_m2": 126.3,
      "potential_kwh": 14554.0,
      "has_pv": false,
      "address_label": "Demo-Dach 38, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14554.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.6
    },
    {
      "roof_id": "tg-romanshorn-roof-043",
      "municipality_id": "tg-romanshorn",
      "lon": 9.379358,
      "lat": 47.575794,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 97.0,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3792882,
          47.5758517
        ],
        [
          9.3792882,
          47.5757363
        ],
        [
          9.3794278,
          47.5757363
        ],
        [
          9.3794278,
          47.5758517
        ],
        [
          9.3792882,
          47.5758517
        ]
      ],
      "area_m2": 134.7,
      "potential_kwh": 14352.0,
      "has_pv": false,
      "address_label": "Demo-Dach 44, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14352.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.4
    },
    {
      "roof_id": "tg-romanshorn-roof-044",
      "municipality_id": "tg-romanshorn",
      "lon": 9.370756,
      "lat": 47.558915,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 102.0,
      "specific_yield_kwh_m2": 193.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3708688,
          47.5589057
        ],
        [
          9.3707422,
          47.5589912
        ],
        [
          9.3706432,
          47.5589243
        ],
        [
          9.3707698,
          47.5588388
        ],
        [
          9.3708688,
          47.5589057
        ]
      ],
      "area_m2": 141.6,
      "potential_kwh": 17754.0,
      "has_pv": false,
      "address_label": "Demo-Dach 45, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17754.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.8
    },
    {
      "roof_id": "tg-romanshorn-roof-045",
      "municipality_id": "tg-romanshorn",
      "lon": 9.375791,
      "lat": 47.564237,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 86.0,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3758433,
          47.5641687
        ],
        [
          9.3758433,
          47.5643053
        ],
        [
          9.3757387,
          47.5643053
        ],
        [
          9.3757387,
          47.5641687
        ],
        [
          9.3758433,
          47.5641687
        ]
      ],
      "area_m2": 119.4,
      "potential_kwh": 11618.0,
      "has_pv": false,
      "address_label": "Demo-Dach 46, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11618.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.6
    },
    {
      "roof_id": "tg-romanshorn-roof-047",
      "municipality_id": "tg-romanshorn",
      "lon": 9.368617,
      "lat": 47.581763,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 140.4,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3686492,
          47.5818543
        ],
        [
          9.3684816,
          47.5817413
        ],
        [
          9.3685848,
          47.5816717
        ],
        [
          9.3687524,
          47.5817847
        ],
        [
          9.3686492,
          47.5818543
        ]
      ],
      "area_m2": 195.0,
      "potential_kwh": 22934.0,
      "has_pv": false,
      "address_label": "Demo-Dach 48, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22934.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.9
    },
    {
      "roof_id": "tg-romanshorn-roof-048",
      "municipality_id": "tg-romanshorn",
      "lon": 9.375971,
      "lat": 47.561357,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 147.9,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3760844,
          47.5614112
        ],
        [
          9.3758576,
          47.5614112
        ],
        [
          9.3758576,
          47.5613028
        ],
        [
          9.3760844,
          47.5613028
        ],
        [
          9.3760844,
          47.5614112
        ]
      ],
      "area_m2": 205.4,
      "potential_kwh": 31880.0,
      "has_pv": false,
      "address_label": "Demo-Dach 49, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 31880.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 31.9
    },
    {
      "roof_id": "tg-romanshorn-roof-055",
      "municipality_id": "tg-romanshorn",
      "lon": 9.377846,
      "lat": 47.580931,
      "suitability": "sehr gut",
      "aspect_label": "Nordost",
      "aspect_deg": 45,
      "tilt_deg": 25,
      "orientation_factor": 0.55,
      "tilt_factor": 0.941,
      "usable_area_m2": 154.7,
      "specific_yield_kwh_m2": 110.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3776998,
          47.5809635
        ],
        [
          9.3778941,
          47.5808324
        ],
        [
          9.3779922,
          47.5808985
        ],
        [
          9.3777979,
          47.5810296
        ],
        [
          9.3776998,
          47.5809635
        ]
      ],
      "area_m2": 214.9,
      "potential_kwh": 15357.0,
      "has_pv": false,
      "address_label": "Demo-Dach 56, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15357.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.4
    },
    {
      "roof_id": "tg-romanshorn-roof-056",
      "municipality_id": "tg-romanshorn",
      "lon": 9.36209,
      "lat": 47.582246,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 128.5,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3622054,
          47.5822923
        ],
        [
          9.3619746,
          47.5822923
        ],
        [
          9.3619746,
          47.5821997
        ],
        [
          9.3622054,
          47.5821997
        ],
        [
          9.3622054,
          47.5822923
        ]
      ],
      "area_m2": 178.5,
      "potential_kwh": 22332.0,
      "has_pv": false,
      "address_label": "Demo-Dach 57, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22332.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.3
    },
    {
      "roof_id": "tg-romanshorn-roof-061",
      "municipality_id": "tg-romanshorn",
      "lon": 9.388324,
      "lat": 47.567333,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 28.7,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3883899,
          47.5673203
        ],
        [
          9.3883051,
          47.5673775
        ],
        [
          9.3882581,
          47.5673457
        ],
        [
          9.3883429,
          47.5672885
        ],
        [
          9.3883899,
          47.5673203
        ]
      ],
      "area_m2": 39.9,
      "potential_kwh": 5174.0,
      "has_pv": false,
      "address_label": "Demo-Dach 62, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5174.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.2
    },
    {
      "roof_id": "tg-romanshorn-roof-067",
      "municipality_id": "tg-romanshorn",
      "lon": 9.388255,
      "lat": 47.560513,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 84.6,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3883341,
          47.5605574
        ],
        [
          9.3881759,
          47.5605574
        ],
        [
          9.3881759,
          47.5604686
        ],
        [
          9.3883341,
          47.5604686
        ],
        [
          9.3883341,
          47.5605574
        ]
      ],
      "area_m2": 117.5,
      "potential_kwh": 14703.0,
      "has_pv": false,
      "address_label": "Demo-Dach 68, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14703.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.7
    },
    {
      "roof_id": "tg-romanshorn-roof-077",
      "municipality_id": "tg-romanshorn",
      "lon": 9.381023,
      "lat": 47.570621,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 39.5,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3810601,
          47.5705768
        ],
        [
          9.3810601,
          47.5706652
        ],
        [
          9.3809859,
          47.5706652
        ],
        [
          9.3809859,
          47.5705768
        ],
        [
          9.3810601,
          47.5705768
        ]
      ],
      "area_m2": 54.9,
      "potential_kwh": 5844.0,
      "has_pv": false,
      "address_label": "Demo-Dach 78, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5844.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.8
    },
    {
      "roof_id": "tg-romanshorn-roof-078",
      "municipality_id": "tg-romanshorn",
      "lon": 9.379382,
      "lat": 47.574754,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 121.8,
      "specific_yield_kwh_m2": 193.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3795122,
          47.5747242
        ],
        [
          9.3793378,
          47.5748418
        ],
        [
          9.3792518,
          47.5747838
        ],
        [
          9.3794262,
          47.5746662
        ],
        [
          9.3795122,
          47.5747242
        ]
      ],
      "area_m2": 169.2,
      "potential_kwh": 21201.0,
      "has_pv": false,
      "address_label": "Demo-Dach 79, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21201.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.2
    },
    {
      "roof_id": "tg-romanshorn-roof-079",
      "municipality_id": "tg-romanshorn",
      "lon": 9.38284,
      "lat": 47.573106,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 105.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3829545,
          47.5731443
        ],
        [
          9.3827255,
          47.5731443
        ],
        [
          9.3827255,
          47.5730677
        ],
        [
          9.3829545,
          47.5730677
        ],
        [
          9.3829545,
          47.5731443
        ]
      ],
      "area_m2": 146.5,
      "potential_kwh": 19037.0,
      "has_pv": false,
      "address_label": "Demo-Dach 80, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19037.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.0
    },
    {
      "roof_id": "tg-romanshorn-roof-081",
      "municipality_id": "tg-romanshorn",
      "lon": 9.391324,
      "lat": 47.582574,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 86.0,
      "specific_yield_kwh_m2": 177.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3912641,
          47.5826337
        ],
        [
          9.3912641,
          47.5825143
        ],
        [
          9.3913839,
          47.5825143
        ],
        [
          9.3913839,
          47.5826337
        ],
        [
          9.3912641,
          47.5826337
        ]
      ],
      "area_m2": 119.4,
      "potential_kwh": 13769.0,
      "has_pv": false,
      "address_label": "Demo-Dach 82, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13769.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.8
    },
    {
      "roof_id": "tg-romanshorn-roof-084",
      "municipality_id": "tg-romanshorn",
      "lon": 9.395731,
      "lat": 47.577491,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 67.8,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3957558,
          47.5775549
        ],
        [
          9.3956363,
          47.5774742
        ],
        [
          9.3957062,
          47.5774271
        ],
        [
          9.3958257,
          47.5775078
        ],
        [
          9.3957558,
          47.5775549
        ]
      ],
      "area_m2": 94.1,
      "potential_kwh": 13736.0,
      "has_pv": false,
      "address_label": "Demo-Dach 85, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13736.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.7
    },
    {
      "roof_id": "tg-romanshorn-roof-088",
      "municipality_id": "tg-romanshorn",
      "lon": 9.393782,
      "lat": 47.576339,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 105.0,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3938891,
          47.5763797
        ],
        [
          9.3936749,
          47.5763797
        ],
        [
          9.3936749,
          47.5762983
        ],
        [
          9.3938891,
          47.5762983
        ],
        [
          9.3938891,
          47.5763797
        ]
      ],
      "area_m2": 145.9,
      "potential_kwh": 19439.0,
      "has_pv": false,
      "address_label": "Demo-Dach 89, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19439.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 19.4
    },
    {
      "roof_id": "tg-romanshorn-roof-089",
      "municipality_id": "tg-romanshorn",
      "lon": 9.375146,
      "lat": 47.578302,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 79.1,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3751616,
          47.5783694
        ],
        [
          9.3750461,
          47.5782914
        ],
        [
          9.3751304,
          47.5782346
        ],
        [
          9.3752459,
          47.5783126
        ],
        [
          9.3751616,
          47.5783694
        ]
      ],
      "area_m2": 109.8,
      "potential_kwh": 14523.0,
      "has_pv": false,
      "address_label": "Demo-Dach 90, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14523.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.5
    },
    {
      "roof_id": "tg-romanshorn-roof-090",
      "municipality_id": "tg-romanshorn",
      "lon": 9.395625,
      "lat": 47.568583,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 73.7,
      "specific_yield_kwh_m2": 217.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3956964,
          47.5686259
        ],
        [
          9.3955536,
          47.5686259
        ],
        [
          9.3955536,
          47.5685401
        ],
        [
          9.3956964,
          47.5685401
        ],
        [
          9.3956964,
          47.5686259
        ]
      ],
      "area_m2": 102.4,
      "potential_kwh": 14394.0,
      "has_pv": false,
      "address_label": "Demo-Dach 91, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14394.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.4
    },
    {
      "roof_id": "tg-romanshorn-roof-097",
      "municipality_id": "tg-romanshorn",
      "lon": 9.37787,
      "lat": 47.560678,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 65.2,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3779211,
          47.5606251
        ],
        [
          9.3779211,
          47.5607309
        ],
        [
          9.3778189,
          47.5607309
        ],
        [
          9.3778189,
          47.5606251
        ],
        [
          9.3779211,
          47.5606251
        ]
      ],
      "area_m2": 90.5,
      "potential_kwh": 10844.0,
      "has_pv": false,
      "address_label": "Demo-Dach 98, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10844.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.8
    },
    {
      "roof_id": "tg-romanshorn-roof-098",
      "municipality_id": "tg-romanshorn",
      "lon": 9.387737,
      "lat": 47.57986,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 30.3,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3877532,
          47.5799027
        ],
        [
          9.3876737,
          47.5798491
        ],
        [
          9.3877208,
          47.5798173
        ],
        [
          9.3878003,
          47.5798709
        ],
        [
          9.3877532,
          47.5799027
        ]
      ],
      "area_m2": 42.1,
      "potential_kwh": 5563.0,
      "has_pv": false,
      "address_label": "Demo-Dach 99, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5563.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.6
    },
    {
      "roof_id": "tg-romanshorn-roof-099",
      "municipality_id": "tg-romanshorn",
      "lon": 9.388048,
      "lat": 47.574306,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 71.2,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3880701,
          47.5743709
        ],
        [
          9.3879518,
          47.5742911
        ],
        [
          9.3880259,
          47.5742411
        ],
        [
          9.3881442,
          47.5743209
        ],
        [
          9.3880701,
          47.5743709
        ]
      ],
      "area_m2": 98.9,
      "potential_kwh": 11631.0,
      "has_pv": false,
      "address_label": "Demo-Dach 100, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11631.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.6
    },
    {
      "roof_id": "tg-romanshorn-roof-101",
      "municipality_id": "tg-romanshorn",
      "lon": 9.370854,
      "lat": 47.566559,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 151.3,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3709624,
          47.566617
        ],
        [
          9.3707456,
          47.566617
        ],
        [
          9.3707456,
          47.566501
        ],
        [
          9.3709624,
          47.566501
        ],
        [
          9.3709624,
          47.566617
        ]
      ],
      "area_m2": 210.1,
      "potential_kwh": 27302.0,
      "has_pv": false,
      "address_label": "Demo-Dach 102, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 27302.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 27.3
    },
    {
      "roof_id": "tg-romanshorn-roof-102",
      "municipality_id": "tg-romanshorn",
      "lon": 9.362244,
      "lat": 47.569378,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 139.5,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3623543,
          47.5694305
        ],
        [
          9.3621337,
          47.5694305
        ],
        [
          9.3621337,
          47.5693255
        ],
        [
          9.3623543,
          47.5693255
        ],
        [
          9.3623543,
          47.5694305
        ]
      ],
      "area_m2": 193.8,
      "potential_kwh": 26755.0,
      "has_pv": false,
      "address_label": "Demo-Dach 103, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26755.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.8
    },
    {
      "roof_id": "tg-romanshorn-roof-107",
      "municipality_id": "tg-romanshorn",
      "lon": 9.363731,
      "lat": 47.56014,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 83.3,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3638295,
          47.5601751
        ],
        [
          9.3636325,
          47.5601751
        ],
        [
          9.3636325,
          47.5601049
        ],
        [
          9.3638295,
          47.5601049
        ],
        [
          9.3638295,
          47.5601751
        ]
      ],
      "area_m2": 115.7,
      "potential_kwh": 17955.0,
      "has_pv": false,
      "address_label": "Demo-Dach 108, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17955.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.0
    },
    {
      "roof_id": "tg-romanshorn-roof-108",
      "municipality_id": "tg-romanshorn",
      "lon": 9.369326,
      "lat": 47.560901,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 89.9,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3694345,
          47.5608832
        ],
        [
          9.3692996,
          47.5609742
        ],
        [
          9.3692175,
          47.5609188
        ],
        [
          9.3693524,
          47.5608278
        ],
        [
          9.3694345,
          47.5608832
        ]
      ],
      "area_m2": 124.9,
      "potential_kwh": 13925.0,
      "has_pv": false,
      "address_label": "Demo-Dach 109, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13925.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.9
    },
    {
      "roof_id": "tg-romanshorn-roof-120",
      "municipality_id": "tg-romanshorn",
      "lon": 9.384939,
      "lat": 47.574126,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 143.5,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3850628,
          47.5741741
        ],
        [
          9.3848152,
          47.5741741
        ],
        [
          9.3848152,
          47.5740779
        ],
        [
          9.3850628,
          47.5740779
        ],
        [
          9.3850628,
          47.5741741
        ]
      ],
      "area_m2": 199.3,
      "potential_kwh": 30931.0,
      "has_pv": false,
      "address_label": "Demo-Dach 121, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 30931.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 30.9
    },
    {
      "roof_id": "tg-romanshorn-roof-125",
      "municipality_id": "tg-romanshorn",
      "lon": 9.383924,
      "lat": 47.580335,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 139.2,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3840486,
          47.5803814
        ],
        [
          9.3837994,
          47.5803814
        ],
        [
          9.3837994,
          47.5802886
        ],
        [
          9.3840486,
          47.5802886
        ],
        [
          9.3840486,
          47.5803814
        ]
      ],
      "area_m2": 193.3,
      "potential_kwh": 22939.0,
      "has_pv": false,
      "address_label": "Demo-Dach 126, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22939.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.9
    },
    {
      "roof_id": "tg-romanshorn-roof-126",
      "municipality_id": "tg-romanshorn",
      "lon": 9.37943,
      "lat": 47.577544,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 46.8,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3793915,
          47.5775945
        ],
        [
          9.3793915,
          47.5774935
        ],
        [
          9.3794685,
          47.5774935
        ],
        [
          9.3794685,
          47.5775945
        ],
        [
          9.3793915,
          47.5775945
        ]
      ],
      "area_m2": 65.0,
      "potential_kwh": 6668.0,
      "has_pv": false,
      "address_label": "Demo-Dach 127, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6668.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.7
    },
    {
      "roof_id": "tg-romanshorn-roof-127",
      "municipality_id": "tg-romanshorn",
      "lon": 9.392762,
      "lat": 47.57637,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 42.7,
      "specific_yield_kwh_m2": 177.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3928042,
          47.576328
        ],
        [
          9.3928042,
          47.576412
        ],
        [
          9.3927198,
          47.576412
        ],
        [
          9.3927198,
          47.576328
        ],
        [
          9.3928042,
          47.576328
        ]
      ],
      "area_m2": 59.3,
      "potential_kwh": 6837.0,
      "has_pv": false,
      "address_label": "Demo-Dach 128, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6837.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.8
    },
    {
      "roof_id": "tg-romanshorn-roof-134",
      "municipality_id": "tg-romanshorn",
      "lon": 9.361552,
      "lat": 47.559862,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 24.5,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3616052,
          47.5598845
        ],
        [
          9.3614988,
          47.5598845
        ],
        [
          9.3614988,
          47.5598395
        ],
        [
          9.3616052,
          47.5598395
        ],
        [
          9.3616052,
          47.5598845
        ]
      ],
      "area_m2": 34.0,
      "potential_kwh": 4037.0,
      "has_pv": false,
      "address_label": "Demo-Dach 135, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4037.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.0
    },
    {
      "roof_id": "tg-romanshorn-roof-135",
      "municipality_id": "tg-romanshorn",
      "lon": 9.384513,
      "lat": 47.558833,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 61.4,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3845922,
          47.5588652
        ],
        [
          9.3844338,
          47.5588652
        ],
        [
          9.3844338,
          47.5588008
        ],
        [
          9.3845922,
          47.5588008
        ],
        [
          9.3845922,
          47.5588652
        ]
      ],
      "area_m2": 85.3,
      "potential_kwh": 10118.0,
      "has_pv": false,
      "address_label": "Demo-Dach 136, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10118.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.1
    },
    {
      "roof_id": "tg-romanshorn-roof-136",
      "municipality_id": "tg-romanshorn",
      "lon": 9.364365,
      "lat": 47.572638,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 104.2,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3644611,
          47.572683
        ],
        [
          9.3642689,
          47.572683
        ],
        [
          9.3642689,
          47.572593
        ],
        [
          9.3644611,
          47.572593
        ],
        [
          9.3644611,
          47.572683
        ]
      ],
      "area_m2": 144.7,
      "potential_kwh": 17171.0,
      "has_pv": false,
      "address_label": "Demo-Dach 137, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17171.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.2
    },
    {
      "roof_id": "tg-romanshorn-roof-140",
      "municipality_id": "tg-romanshorn",
      "lon": 9.375942,
      "lat": 47.573666,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 89.6,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3760099,
          47.5736112
        ],
        [
          9.3760099,
          47.5737208
        ],
        [
          9.3758741,
          47.5737208
        ],
        [
          9.3758741,
          47.5736112
        ],
        [
          9.3760099,
          47.5736112
        ]
      ],
      "area_m2": 124.4,
      "potential_kwh": 13257.0,
      "has_pv": false,
      "address_label": "Demo-Dach 141, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13257.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.3
    },
    {
      "roof_id": "tg-romanshorn-roof-141",
      "municipality_id": "tg-romanshorn",
      "lon": 9.388142,
      "lat": 47.560003,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 106.1,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3882292,
          47.5600535
        ],
        [
          9.3880548,
          47.5600535
        ],
        [
          9.3880548,
          47.5599525
        ],
        [
          9.3882292,
          47.5599525
        ],
        [
          9.3882292,
          47.5600535
        ]
      ],
      "area_m2": 147.4,
      "potential_kwh": 20349.0,
      "has_pv": false,
      "address_label": "Demo-Dach 142, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20349.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.3
    },
    {
      "roof_id": "tg-romanshorn-roof-142",
      "municipality_id": "tg-romanshorn",
      "lon": 9.385778,
      "lat": 47.557422,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 83.4,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3858452,
          47.5573705
        ],
        [
          9.3858452,
          47.5574735
        ],
        [
          9.3857108,
          47.5574735
        ],
        [
          9.3857108,
          47.5573705
        ],
        [
          9.3858452,
          47.5573705
        ]
      ],
      "area_m2": 115.8,
      "potential_kwh": 11882.0,
      "has_pv": false,
      "address_label": "Demo-Dach 143, Romanshorn",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11882.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.9
    },
    {
      "roof_id": "tg-romanshorn-roof-143",
      "municipality_id": "tg-romanshorn",
      "lon": 9.380581,
      "lat": 47.581086,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 67.7,
      "specific_yield_kwh_m2": 193.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.3806013,
          47.5811491
        ],
        [
          9.3804875,
          47.5810723
        ],
        [
          9.3805607,
          47.5810229
        ],
        [
          9.3806745,
          47.5810997
        ],
        [
          9.3806013,
          47.5811491
        ]
      ],
      "area_m2": 94.0,
      "potential_kwh": 11784.0,
      "has_pv": false,
      "address_label": "Demo-Dach 144, Romanshorn",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11784.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.8
    },
    {
      "roof_id": "tg-aadorf-roof-000",
      "municipality_id": "tg-aadorf",
      "lon": 8.908401,
      "lat": 47.486661,
      "suitability": "hervorragend",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 25,
      "orientation_factor": 0.35,
      "tilt_factor": 0.941,
      "usable_area_m2": 95.5,
      "specific_yield_kwh_m2": 78.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9083013,
          47.4866213
        ],
        [
          8.9085007,
          47.4866213
        ],
        [
          8.9085007,
          47.4867007
        ],
        [
          8.9083013,
          47.4867007
        ],
        [
          8.9083013,
          47.4866213
        ]
      ],
      "area_m2": 132.6,
      "potential_kwh": 6405.0,
      "has_pv": false,
      "address_label": "Demo-Dach 1, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6405.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.4
    },
    {
      "roof_id": "tg-aadorf-roof-001",
      "municipality_id": "tg-aadorf",
      "lon": 8.915763,
      "lat": 47.498751,
      "suitability": "hervorragend",
      "aspect_label": "Nordost",
      "aspect_deg": 45,
      "tilt_deg": 18,
      "orientation_factor": 0.55,
      "tilt_factor": 0.859,
      "usable_area_m2": 95.4,
      "specific_yield_kwh_m2": 113.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9156535,
          47.4987623
        ],
        [
          8.9157797,
          47.498677
        ],
        [
          8.9158725,
          47.4987397
        ],
        [
          8.9157463,
          47.498825
        ],
        [
          8.9156535,
          47.4987623
        ]
      ],
      "area_m2": 132.5,
      "potential_kwh": 9171.0,
      "has_pv": false,
      "address_label": "Demo-Dach 2, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9171.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.2
    },
    {
      "roof_id": "tg-aadorf-roof-003",
      "municipality_id": "tg-aadorf",
      "lon": 8.878549,
      "lat": 47.474052,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 108.7,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8786725,
          47.4740224
        ],
        [
          8.8785052,
          47.4741355
        ],
        [
          8.8784255,
          47.4740816
        ],
        [
          8.8785928,
          47.4739685
        ],
        [
          8.8786725,
          47.4740224
        ]
      ],
      "area_m2": 151.0,
      "potential_kwh": 18849.0,
      "has_pv": false,
      "address_label": "Demo-Dach 4, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18849.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.8
    },
    {
      "roof_id": "tg-aadorf-roof-004",
      "municipality_id": "tg-aadorf",
      "lon": 8.901568,
      "lat": 47.501231,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 130.3,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9016972,
          47.5012132
        ],
        [
          8.9015417,
          47.5013183
        ],
        [
          8.9014388,
          47.5012488
        ],
        [
          8.9015943,
          47.5011437
        ],
        [
          8.9016972,
          47.5012132
        ]
      ],
      "area_m2": 181.0,
      "potential_kwh": 22184.0,
      "has_pv": false,
      "address_label": "Demo-Dach 5, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22184.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.2
    },
    {
      "roof_id": "tg-aadorf-roof-005",
      "municipality_id": "tg-aadorf",
      "lon": 8.895634,
      "lat": 47.480312,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 30.6,
      "specific_yield_kwh_m2": 168.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8956008,
          47.4803504
        ],
        [
          8.8956008,
          47.4802736
        ],
        [
          8.8956672,
          47.4802736
        ],
        [
          8.8956672,
          47.4803504
        ],
        [
          8.8956008,
          47.4803504
        ]
      ],
      "area_m2": 42.5,
      "potential_kwh": 4388.0,
      "has_pv": false,
      "address_label": "Demo-Dach 6, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4388.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.4
    },
    {
      "roof_id": "tg-aadorf-roof-011",
      "municipality_id": "tg-aadorf",
      "lon": 8.884664,
      "lat": 47.48563,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 31.6,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8847172,
          47.4856546
        ],
        [
          8.8846108,
          47.4856546
        ],
        [
          8.8846108,
          47.4856054
        ],
        [
          8.8847172,
          47.4856054
        ],
        [
          8.8847172,
          47.4856546
        ]
      ],
      "area_m2": 43.9,
      "potential_kwh": 6433.0,
      "has_pv": false,
      "address_label": "Demo-Dach 12, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6433.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.4
    },
    {
      "roof_id": "tg-aadorf-roof-013",
      "municipality_id": "tg-aadorf",
      "lon": 8.917875,
      "lat": 47.487185,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 148.4,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9180168,
          47.4871556
        ],
        [
          8.9178315,
          47.4872808
        ],
        [
          8.9177332,
          47.4872144
        ],
        [
          8.9179185,
          47.4870892
        ],
        [
          8.9180168,
          47.4871556
        ]
      ],
      "area_m2": 206.1,
      "potential_kwh": 26716.0,
      "has_pv": false,
      "address_label": "Demo-Dach 14, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26716.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.7
    },
    {
      "roof_id": "tg-aadorf-roof-016",
      "municipality_id": "tg-aadorf",
      "lon": 8.905494,
      "lat": 47.502188,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 39.0,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.90552,
          47.5022379
        ],
        [
          8.9054201,
          47.5021704
        ],
        [
          8.905468,
          47.5021381
        ],
        [
          8.9055679,
          47.5022056
        ],
        [
          8.90552,
          47.5022379
        ]
      ],
      "area_m2": 54.1,
      "potential_kwh": 5705.0,
      "has_pv": false,
      "address_label": "Demo-Dach 17, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5705.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.7
    },
    {
      "roof_id": "tg-aadorf-roof-017",
      "municipality_id": "tg-aadorf",
      "lon": 8.88585,
      "lat": 47.499966,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 107.9,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8859577,
          47.5000075
        ],
        [
          8.8857423,
          47.5000075
        ],
        [
          8.8857423,
          47.4999245
        ],
        [
          8.8859577,
          47.4999245
        ],
        [
          8.8859577,
          47.5000075
        ]
      ],
      "area_m2": 149.8,
      "potential_kwh": 16793.0,
      "has_pv": false,
      "address_label": "Demo-Dach 18, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16793.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.8
    },
    {
      "roof_id": "tg-aadorf-roof-018",
      "municipality_id": "tg-aadorf",
      "lon": 8.879396,
      "lat": 47.485437,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 46.9,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8794724,
          47.4854305
        ],
        [
          8.8793864,
          47.4854887
        ],
        [
          8.8793196,
          47.4854435
        ],
        [
          8.8794056,
          47.4853853
        ],
        [
          8.8794724,
          47.4854305
        ]
      ],
      "area_m2": 65.1,
      "potential_kwh": 6861.0,
      "has_pv": false,
      "address_label": "Demo-Dach 19, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6861.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.9
    },
    {
      "roof_id": "tg-aadorf-roof-020",
      "municipality_id": "tg-aadorf",
      "lon": 8.904283,
      "lat": 47.484153,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 38.7,
      "specific_yield_kwh_m2": 174.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9043262,
          47.4841158
        ],
        [
          8.9043262,
          47.4841902
        ],
        [
          8.9042398,
          47.4841902
        ],
        [
          8.9042398,
          47.4841158
        ],
        [
          8.9043262,
          47.4841158
        ]
      ],
      "area_m2": 53.8,
      "potential_kwh": 5747.0,
      "has_pv": false,
      "address_label": "Demo-Dach 21, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5747.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.7
    },
    {
      "roof_id": "tg-aadorf-roof-021",
      "municipality_id": "tg-aadorf",
      "lon": 8.887855,
      "lat": 47.487063,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 128.4,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8879553,
          47.4871161
        ],
        [
          8.8877547,
          47.4871161
        ],
        [
          8.8877547,
          47.4870099
        ],
        [
          8.8879553,
          47.4870099
        ],
        [
          8.8879553,
          47.4871161
        ]
      ],
      "area_m2": 178.4,
      "potential_kwh": 19984.0,
      "has_pv": false,
      "address_label": "Demo-Dach 22, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 19984.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.0
    },
    {
      "roof_id": "tg-aadorf-roof-022",
      "municipality_id": "tg-aadorf",
      "lon": 8.883596,
      "lat": 47.504377,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 102.2,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8836936,
          47.5044204
        ],
        [
          8.8834984,
          47.5044204
        ],
        [
          8.8834984,
          47.5043336
        ],
        [
          8.8836936,
          47.5043336
        ],
        [
          8.8836936,
          47.5044204
        ]
      ],
      "area_m2": 142.0,
      "potential_kwh": 20805.0,
      "has_pv": false,
      "address_label": "Demo-Dach 23, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20805.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.8
    },
    {
      "roof_id": "tg-aadorf-roof-026",
      "municipality_id": "tg-aadorf",
      "lon": 8.889798,
      "lat": 47.497729,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 157.8,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8899433,
          47.4977008
        ],
        [
          8.8897562,
          47.4978272
        ],
        [
          8.8896527,
          47.4977572
        ],
        [
          8.8898398,
          47.4976308
        ],
        [
          8.8899433,
          47.4977008
        ]
      ],
      "area_m2": 219.2,
      "potential_kwh": 26866.0,
      "has_pv": false,
      "address_label": "Demo-Dach 27, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26866.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.9
    },
    {
      "roof_id": "tg-aadorf-roof-027",
      "municipality_id": "tg-aadorf",
      "lon": 8.920617,
      "lat": 47.503902,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 101.4,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.920673,
          47.5038269
        ],
        [
          8.920673,
          47.5039771
        ],
        [
          8.920561,
          47.5039771
        ],
        [
          8.920561,
          47.5038269
        ],
        [
          8.920673,
          47.5038269
        ]
      ],
      "area_m2": 140.9,
      "potential_kwh": 14170.0,
      "has_pv": false,
      "address_label": "Demo-Dach 28, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14170.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.2
    },
    {
      "roof_id": "tg-aadorf-roof-028",
      "municipality_id": "tg-aadorf",
      "lon": 8.878453,
      "lat": 47.491046,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 157.2,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8785952,
          47.4910255
        ],
        [
          8.8784227,
          47.4911421
        ],
        [
          8.8783108,
          47.4910665
        ],
        [
          8.8784833,
          47.4909499
        ],
        [
          8.8785952,
          47.4910255
        ]
      ],
      "area_m2": 218.4,
      "potential_kwh": 28301.0,
      "has_pv": false,
      "address_label": "Demo-Dach 29, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 28301.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 28.3
    },
    {
      "roof_id": "tg-aadorf-roof-030",
      "municipality_id": "tg-aadorf",
      "lon": 8.899066,
      "lat": 47.483443,
      "suitability": "sehr gut",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 18,
      "orientation_factor": 0.35,
      "tilt_factor": 0.859,
      "usable_area_m2": 55.4,
      "specific_yield_kwh_m2": 64.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8989884,
          47.4834134
        ],
        [
          8.8991436,
          47.4834134
        ],
        [
          8.8991436,
          47.4834726
        ],
        [
          8.8989884,
          47.4834726
        ],
        [
          8.8989884,
          47.4834134
        ]
      ],
      "area_m2": 76.9,
      "potential_kwh": 3018.0,
      "has_pv": false,
      "address_label": "Demo-Dach 31, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 3018.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 3.0
    },
    {
      "roof_id": "tg-aadorf-roof-032",
      "municipality_id": "tg-aadorf",
      "lon": 8.894681,
      "lat": 47.496409,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 108.8,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8947457,
          47.4963393
        ],
        [
          8.8947457,
          47.4964787
        ],
        [
          8.8946163,
          47.4964787
        ],
        [
          8.8946163,
          47.4963393
        ],
        [
          8.8947457,
          47.4963393
        ]
      ],
      "area_m2": 151.1,
      "potential_kwh": 13881.0,
      "has_pv": false,
      "address_label": "Demo-Dach 33, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13881.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.9
    },
    {
      "roof_id": "tg-aadorf-roof-035",
      "municipality_id": "tg-aadorf",
      "lon": 8.902807,
      "lat": 47.499192,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 46.8,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9028832,
          47.4991869
        ],
        [
          8.9027994,
          47.4992435
        ],
        [
          8.9027308,
          47.4991971
        ],
        [
          8.9028146,
          47.4991405
        ],
        [
          8.9028832,
          47.4991869
        ]
      ],
      "area_m2": 65.0,
      "potential_kwh": 6846.0,
      "has_pv": false,
      "address_label": "Demo-Dach 36, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6846.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.8
    },
    {
      "roof_id": "tg-aadorf-roof-037",
      "municipality_id": "tg-aadorf",
      "lon": 8.889704,
      "lat": 47.475329,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 144.6,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8897271,
          47.4754204
        ],
        [
          8.8895688,
          47.4753134
        ],
        [
          8.8896809,
          47.4752376
        ],
        [
          8.8898392,
          47.4753446
        ],
        [
          8.8897271,
          47.4754204
        ]
      ],
      "area_m2": 200.8,
      "potential_kwh": 24619.0,
      "has_pv": false,
      "address_label": "Demo-Dach 38, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24619.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.6
    },
    {
      "roof_id": "tg-aadorf-roof-040",
      "municipality_id": "tg-aadorf",
      "lon": 8.882076,
      "lat": 47.478171,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 152.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8821834,
          47.4782299
        ],
        [
          8.8819686,
          47.4782299
        ],
        [
          8.8819686,
          47.4781121
        ],
        [
          8.8821834,
          47.4781121
        ],
        [
          8.8821834,
          47.4782299
        ]
      ],
      "area_m2": 211.8,
      "potential_kwh": 25990.0,
      "has_pv": false,
      "address_label": "Demo-Dach 41, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 25990.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.0
    },
    {
      "roof_id": "tg-aadorf-roof-042",
      "municipality_id": "tg-aadorf",
      "lon": 8.915475,
      "lat": 47.490659,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 48.6,
      "specific_yield_kwh_m2": 217.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9155397,
          47.4906902
        ],
        [
          8.9154103,
          47.4906902
        ],
        [
          8.9154103,
          47.4906278
        ],
        [
          8.9155397,
          47.4906278
        ],
        [
          8.9155397,
          47.4906902
        ]
      ],
      "area_m2": 67.5,
      "potential_kwh": 8964.0,
      "has_pv": false,
      "address_label": "Demo-Dach 43, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8964.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.0
    },
    {
      "roof_id": "tg-aadorf-roof-045",
      "municipality_id": "tg-aadorf",
      "lon": 8.909786,
      "lat": 47.482784,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 152.5,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.909932,
          47.4827496
        ],
        [
          8.9097351,
          47.4828826
        ],
        [
          8.90964,
          47.4828184
        ],
        [
          8.9098369,
          47.4826854
        ],
        [
          8.909932,
          47.4827496
        ]
      ],
      "area_m2": 211.8,
      "potential_kwh": 23527.0,
      "has_pv": false,
      "address_label": "Demo-Dach 46, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23527.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.5
    },
    {
      "roof_id": "tg-aadorf-roof-047",
      "municipality_id": "tg-aadorf",
      "lon": 8.922085,
      "lat": 47.478171,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 50.8,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9221657,
          47.4781599
        ],
        [
          8.9220686,
          47.4782255
        ],
        [
          8.9220043,
          47.4781821
        ],
        [
          8.9221014,
          47.4781165
        ],
        [
          8.9221657,
          47.4781599
        ]
      ],
      "area_m2": 70.6,
      "potential_kwh": 8139.0,
      "has_pv": false,
      "address_label": "Demo-Dach 48, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8139.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.1
    },
    {
      "roof_id": "tg-aadorf-roof-054",
      "municipality_id": "tg-aadorf",
      "lon": 8.894738,
      "lat": 47.47361,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 43.1,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8947813,
          47.4735687
        ],
        [
          8.8947813,
          47.4736513
        ],
        [
          8.8946947,
          47.4736513
        ],
        [
          8.8946947,
          47.4735687
        ],
        [
          8.8947813,
          47.4735687
        ]
      ],
      "area_m2": 59.8,
      "potential_kwh": 6023.0,
      "has_pv": false,
      "address_label": "Demo-Dach 55, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6023.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.0
    },
    {
      "roof_id": "tg-aadorf-roof-059",
      "municipality_id": "tg-aadorf",
      "lon": 8.915458,
      "lat": 47.483412,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 98.0,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9155568,
          47.4834531
        ],
        [
          8.9153592,
          47.4834531
        ],
        [
          8.9153592,
          47.4833709
        ],
        [
          8.9155568,
          47.4833709
        ],
        [
          8.9155568,
          47.4834531
        ]
      ],
      "area_m2": 136.1,
      "potential_kwh": 16702.0,
      "has_pv": false,
      "address_label": "Demo-Dach 60, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16702.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.7
    },
    {
      "roof_id": "tg-aadorf-roof-062",
      "municipality_id": "tg-aadorf",
      "lon": 8.921911,
      "lat": 47.500694,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 82.1,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9219961,
          47.500734
        ],
        [
          8.9218259,
          47.500734
        ],
        [
          8.9218259,
          47.500654
        ],
        [
          8.9219961,
          47.500654
        ],
        [
          8.9219961,
          47.500734
        ]
      ],
      "area_m2": 114.0,
      "potential_kwh": 14871.0,
      "has_pv": false,
      "address_label": "Demo-Dach 63, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14871.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.9
    },
    {
      "roof_id": "tg-aadorf-roof-065",
      "municipality_id": "tg-aadorf",
      "lon": 8.911671,
      "lat": 47.491469,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 108.1,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9116128,
          47.491546
        ],
        [
          8.9116128,
          47.491392
        ],
        [
          8.9117292,
          47.491392
        ],
        [
          8.9117292,
          47.491546
        ],
        [
          8.9116128,
          47.491546
        ]
      ],
      "area_m2": 150.1,
      "potential_kwh": 15106.0,
      "has_pv": false,
      "address_label": "Demo-Dach 66, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15106.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.1
    },
    {
      "roof_id": "tg-aadorf-roof-069",
      "municipality_id": "tg-aadorf",
      "lon": 8.919562,
      "lat": 47.489312,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 147.0,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9196736,
          47.4893666
        ],
        [
          8.9194504,
          47.4893666
        ],
        [
          8.9194504,
          47.4892574
        ],
        [
          8.9196736,
          47.4892574
        ],
        [
          8.9196736,
          47.4893666
        ]
      ],
      "area_m2": 204.2,
      "potential_kwh": 24128.0,
      "has_pv": false,
      "address_label": "Demo-Dach 70, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24128.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.1
    },
    {
      "roof_id": "tg-aadorf-roof-071",
      "municipality_id": "tg-aadorf",
      "lon": 8.882691,
      "lat": 47.477575,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 117.0,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8828112,
          47.4775687
        ],
        [
          8.8826816,
          47.4776562
        ],
        [
          8.8825708,
          47.4775813
        ],
        [
          8.8827004,
          47.4774938
        ],
        [
          8.8828112,
          47.4775687
        ]
      ],
      "area_m2": 162.5,
      "potential_kwh": 21064.0,
      "has_pv": false,
      "address_label": "Demo-Dach 72, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21064.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.1
    },
    {
      "roof_id": "tg-aadorf-roof-076",
      "municipality_id": "tg-aadorf",
      "lon": 8.884836,
      "lat": 47.498535,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 52.4,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8848957,
          47.4985714
        ],
        [
          8.8847763,
          47.4985714
        ],
        [
          8.8847763,
          47.4984986
        ],
        [
          8.8848957,
          47.4984986
        ],
        [
          8.8848957,
          47.4985714
        ]
      ],
      "area_m2": 72.8,
      "potential_kwh": 10039.0,
      "has_pv": false,
      "address_label": "Demo-Dach 77, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10039.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.0
    },
    {
      "roof_id": "tg-aadorf-roof-078",
      "municipality_id": "tg-aadorf",
      "lon": 8.900658,
      "lat": 47.486895,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 71.1,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9006868,
          47.486961
        ],
        [
          8.9005603,
          47.4868756
        ],
        [
          8.9006292,
          47.486829
        ],
        [
          8.9007557,
          47.4869144
        ],
        [
          8.9006868,
          47.486961
        ]
      ],
      "area_m2": 98.7,
      "potential_kwh": 12329.0,
      "has_pv": false,
      "address_label": "Demo-Dach 79, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12329.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.3
    },
    {
      "roof_id": "tg-aadorf-roof-079",
      "municipality_id": "tg-aadorf",
      "lon": 8.909459,
      "lat": 47.49192,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 93.4,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9094659,
          47.4919925
        ],
        [
          8.9093517,
          47.4919154
        ],
        [
          8.9094521,
          47.4918475
        ],
        [
          8.9095663,
          47.4919246
        ],
        [
          8.9094659,
          47.4919925
        ]
      ],
      "area_m2": 129.7,
      "potential_kwh": 14965.0,
      "has_pv": false,
      "address_label": "Demo-Dach 80, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14965.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.0
    },
    {
      "roof_id": "tg-aadorf-roof-080",
      "municipality_id": "tg-aadorf",
      "lon": 8.908642,
      "lat": 47.501461,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 61.4,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9087296,
          47.5014533
        ],
        [
          8.9086306,
          47.5015202
        ],
        [
          8.9085544,
          47.5014687
        ],
        [
          8.9086534,
          47.5014018
        ],
        [
          8.9087296,
          47.5014533
        ]
      ],
      "area_m2": 85.3,
      "potential_kwh": 11054.0,
      "has_pv": false,
      "address_label": "Demo-Dach 81, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11054.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.1
    },
    {
      "roof_id": "tg-aadorf-roof-084",
      "municipality_id": "tg-aadorf",
      "lon": 8.912235,
      "lat": 47.498937,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 136.5,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9123686,
          47.4989147
        ],
        [
          8.9122019,
          47.4990273
        ],
        [
          8.9121014,
          47.4989593
        ],
        [
          8.9122681,
          47.4988467
        ],
        [
          8.9123686,
          47.4989147
        ]
      ],
      "area_m2": 189.6,
      "potential_kwh": 24574.0,
      "has_pv": false,
      "address_label": "Demo-Dach 85, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24574.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.6
    },
    {
      "roof_id": "tg-aadorf-roof-087",
      "municipality_id": "tg-aadorf",
      "lon": 8.904832,
      "lat": 47.484186,
      "suitability": "hervorragend",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 30,
      "orientation_factor": 0.55,
      "tilt_factor": 1.0,
      "usable_area_m2": 114.8,
      "specific_yield_kwh_m2": 131.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9048132,
          47.4841048
        ],
        [
          8.9049522,
          47.4841987
        ],
        [
          8.9048508,
          47.4842672
        ],
        [
          8.9047118,
          47.4841733
        ],
        [
          8.9048132,
          47.4841048
        ]
      ],
      "area_m2": 159.5,
      "potential_kwh": 12851.0,
      "has_pv": false,
      "address_label": "Demo-Dach 88, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12851.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.9
    },
    {
      "roof_id": "tg-aadorf-roof-089",
      "municipality_id": "tg-aadorf",
      "lon": 8.877716,
      "lat": 47.498869,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 69.6,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8777612,
          47.4988052
        ],
        [
          8.8777612,
          47.4989328
        ],
        [
          8.8776708,
          47.4989328
        ],
        [
          8.8776708,
          47.4988052
        ],
        [
          8.8777612,
          47.4988052
        ]
      ],
      "area_m2": 96.6,
      "potential_kwh": 9726.0,
      "has_pv": false,
      "address_label": "Demo-Dach 90, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9726.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.7
    },
    {
      "roof_id": "tg-aadorf-roof-090",
      "municipality_id": "tg-aadorf",
      "lon": 8.898136,
      "lat": 47.474304,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 84.0,
      "specific_yield_kwh_m2": 196.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8981924,
          47.4742423
        ],
        [
          8.8981924,
          47.4743657
        ],
        [
          8.8980796,
          47.4743657
        ],
        [
          8.8980796,
          47.4742423
        ],
        [
          8.8981924,
          47.4742423
        ]
      ],
      "area_m2": 116.6,
      "potential_kwh": 14023.0,
      "has_pv": false,
      "address_label": "Demo-Dach 91, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14023.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.0
    },
    {
      "roof_id": "tg-aadorf-roof-091",
      "municipality_id": "tg-aadorf",
      "lon": 8.891336,
      "lat": 47.486273,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 118.6,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8913733,
          47.4863583
        ],
        [
          8.8912097,
          47.4862478
        ],
        [
          8.8912987,
          47.4861877
        ],
        [
          8.8914623,
          47.4862982
        ],
        [
          8.8913733,
          47.4863583
        ]
      ],
      "area_m2": 164.7,
      "potential_kwh": 18297.0,
      "has_pv": false,
      "address_label": "Demo-Dach 92, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18297.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.3
    },
    {
      "roof_id": "tg-aadorf-roof-092",
      "municipality_id": "tg-aadorf",
      "lon": 8.898887,
      "lat": 47.501906,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 98.0,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8989119,
          47.501982
        ],
        [
          8.8987745,
          47.5018892
        ],
        [
          8.8988621,
          47.50183
        ],
        [
          8.8989995,
          47.5019228
        ],
        [
          8.8989119,
          47.501982
        ]
      ],
      "area_m2": 136.1,
      "potential_kwh": 16685.0,
      "has_pv": false,
      "address_label": "Demo-Dach 93, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16685.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.7
    },
    {
      "roof_id": "tg-aadorf-roof-093",
      "municipality_id": "tg-aadorf",
      "lon": 8.912311,
      "lat": 47.482757,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 154.4,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.912449,
          47.4827503
        ],
        [
          8.9123011,
          47.4828503
        ],
        [
          8.912173,
          47.4827637
        ],
        [
          8.9123209,
          47.4826637
        ],
        [
          8.912449,
          47.4827503
        ]
      ],
      "area_m2": 214.5,
      "potential_kwh": 24739.0,
      "has_pv": false,
      "address_label": "Demo-Dach 94, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24739.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.7
    },
    {
      "roof_id": "tg-aadorf-roof-095",
      "municipality_id": "tg-aadorf",
      "lon": 8.88834,
      "lat": 47.494976,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 71.4,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8883639,
          47.4950413
        ],
        [
          8.8882434,
          47.4949599
        ],
        [
          8.8883161,
          47.4949107
        ],
        [
          8.8884366,
          47.4949921
        ],
        [
          8.8883639,
          47.4950413
        ]
      ],
      "area_m2": 99.2,
      "potential_kwh": 11015.0,
      "has_pv": false,
      "address_label": "Demo-Dach 96, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11015.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.0
    },
    {
      "roof_id": "tg-aadorf-roof-096",
      "municipality_id": "tg-aadorf",
      "lon": 8.901775,
      "lat": 47.474456,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 64.3,
      "specific_yield_kwh_m2": 193.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9017995,
          47.4745183
        ],
        [
          8.9016829,
          47.4744394
        ],
        [
          8.9017505,
          47.4743937
        ],
        [
          8.9018671,
          47.4744726
        ],
        [
          8.9017995,
          47.4745183
        ]
      ],
      "area_m2": 89.3,
      "potential_kwh": 10570.0,
      "has_pv": false,
      "address_label": "Demo-Dach 97, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10570.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.6
    },
    {
      "roof_id": "tg-aadorf-roof-102",
      "municipality_id": "tg-aadorf",
      "lon": 8.8969,
      "lat": 47.491342,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 134.6,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8969157,
          47.4914295
        ],
        [
          8.8967705,
          47.4913314
        ],
        [
          8.8968843,
          47.4912545
        ],
        [
          8.8970295,
          47.4913526
        ],
        [
          8.8969157,
          47.4914295
        ]
      ],
      "area_m2": 186.9,
      "potential_kwh": 24232.0,
      "has_pv": false,
      "address_label": "Demo-Dach 103, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24232.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.2
    },
    {
      "roof_id": "tg-aadorf-roof-104",
      "municipality_id": "tg-aadorf",
      "lon": 8.889279,
      "lat": 47.494634,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 112.5,
      "specific_yield_kwh_m2": 174.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8892185,
          47.4947111
        ],
        [
          8.8892185,
          47.4945569
        ],
        [
          8.8893395,
          47.4945569
        ],
        [
          8.8893395,
          47.4947111
        ],
        [
          8.8892185,
          47.4947111
        ]
      ],
      "area_m2": 156.2,
      "potential_kwh": 16706.0,
      "has_pv": false,
      "address_label": "Demo-Dach 105, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16706.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.7
    },
    {
      "roof_id": "tg-aadorf-roof-109",
      "municipality_id": "tg-aadorf",
      "lon": 8.885031,
      "lat": 47.501845,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 130.0,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8851592,
          47.501887
        ],
        [
          8.8849028,
          47.501887
        ],
        [
          8.8849028,
          47.501803
        ],
        [
          8.8851592,
          47.501803
        ],
        [
          8.8851592,
          47.501887
        ]
      ],
      "area_m2": 180.5,
      "potential_kwh": 24907.0,
      "has_pv": false,
      "address_label": "Demo-Dach 110, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24907.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.9
    },
    {
      "roof_id": "tg-aadorf-roof-110",
      "municipality_id": "tg-aadorf",
      "lon": 8.890667,
      "lat": 47.475336,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 139.4,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8907994,
          47.4753796
        ],
        [
          8.8905346,
          47.4753796
        ],
        [
          8.8905346,
          47.4752924
        ],
        [
          8.8907994,
          47.4752924
        ],
        [
          8.8907994,
          47.4753796
        ]
      ],
      "area_m2": 193.6,
      "potential_kwh": 26708.0,
      "has_pv": false,
      "address_label": "Demo-Dach 111, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26708.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.7
    },
    {
      "roof_id": "tg-aadorf-roof-114",
      "municipality_id": "tg-aadorf",
      "lon": 8.888649,
      "lat": 47.493007,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 52.1,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8887194,
          47.4930376
        ],
        [
          8.8885786,
          47.4930376
        ],
        [
          8.8885786,
          47.4929764
        ],
        [
          8.8887194,
          47.4929764
        ],
        [
          8.8887194,
          47.4930376
        ]
      ],
      "area_m2": 72.3,
      "potential_kwh": 10606.0,
      "has_pv": false,
      "address_label": "Demo-Dach 115, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10606.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.6
    },
    {
      "roof_id": "tg-aadorf-roof-118",
      "municipality_id": "tg-aadorf",
      "lon": 8.877263,
      "lat": 47.505481,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 30,
      "orientation_factor": 0.82,
      "tilt_factor": 1.0,
      "usable_area_m2": 140.4,
      "specific_yield_kwh_m2": 196.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8773283,
          47.5053919
        ],
        [
          8.8773283,
          47.5055701
        ],
        [
          8.8771977,
          47.5055701
        ],
        [
          8.8771977,
          47.5053919
        ],
        [
          8.8773283,
          47.5053919
        ]
      ],
      "area_m2": 195.0,
      "potential_kwh": 23438.0,
      "has_pv": false,
      "address_label": "Demo-Dach 119, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23438.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.4
    },
    {
      "roof_id": "tg-aadorf-roof-119",
      "municipality_id": "tg-aadorf",
      "lon": 8.88662,
      "lat": 47.503112,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 149.8,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8865523,
          47.5032037
        ],
        [
          8.8865523,
          47.5030203
        ],
        [
          8.8866877,
          47.5030203
        ],
        [
          8.8866877,
          47.5032037
        ],
        [
          8.8865523,
          47.5032037
        ]
      ],
      "area_m2": 208.0,
      "potential_kwh": 20933.0,
      "has_pv": false,
      "address_label": "Demo-Dach 120, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20933.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.9
    },
    {
      "roof_id": "tg-aadorf-roof-124",
      "municipality_id": "tg-aadorf",
      "lon": 8.91603,
      "lat": 47.496241,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 56.8,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9161176,
          47.4962231
        ],
        [
          8.9160035,
          47.4963002
        ],
        [
          8.9159424,
          47.4962589
        ],
        [
          8.9160565,
          47.4961818
        ],
        [
          8.9161176,
          47.4962231
        ]
      ],
      "area_m2": 78.9,
      "potential_kwh": 9849.0,
      "has_pv": false,
      "address_label": "Demo-Dach 125, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9849.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.8
    },
    {
      "roof_id": "tg-aadorf-roof-125",
      "municipality_id": "tg-aadorf",
      "lon": 8.915097,
      "lat": 47.500064,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 122.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.915195,
          47.5001159
        ],
        [
          8.914999,
          47.5001159
        ],
        [
          8.914999,
          47.5000121
        ],
        [
          8.915195,
          47.5000121
        ],
        [
          8.915195,
          47.5001159
        ]
      ],
      "area_m2": 170.2,
      "potential_kwh": 20877.0,
      "has_pv": false,
      "address_label": "Demo-Dach 126, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20877.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.9
    },
    {
      "roof_id": "tg-aadorf-roof-126",
      "municipality_id": "tg-aadorf",
      "lon": 8.887271,
      "lat": 47.505056,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 141.7,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8873367,
          47.5049666
        ],
        [
          8.8873367,
          47.5051454
        ],
        [
          8.8872053,
          47.5051454
        ],
        [
          8.8872053,
          47.5049666
        ],
        [
          8.8873367,
          47.5049666
        ]
      ],
      "area_m2": 196.8,
      "potential_kwh": 22258.0,
      "has_pv": false,
      "address_label": "Demo-Dach 127, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22258.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.3
    },
    {
      "roof_id": "tg-aadorf-roof-130",
      "municipality_id": "tg-aadorf",
      "lon": 8.916463,
      "lat": 47.493363,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 124.1,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9165097,
          47.4934522
        ],
        [
          8.916331,
          47.4933314
        ],
        [
          8.9164163,
          47.4932738
        ],
        [
          8.916595,
          47.4933946
        ],
        [
          8.9165097,
          47.4934522
        ]
      ],
      "area_m2": 172.3,
      "potential_kwh": 21129.0,
      "has_pv": false,
      "address_label": "Demo-Dach 131, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21129.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.1
    },
    {
      "roof_id": "tg-aadorf-roof-132",
      "municipality_id": "tg-aadorf",
      "lon": 8.877377,
      "lat": 47.477676,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 102.0,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8774904,
          47.4776635
        ],
        [
          8.8773585,
          47.4777526
        ],
        [
          8.8772636,
          47.4776885
        ],
        [
          8.8773955,
          47.4775994
        ],
        [
          8.8774904,
          47.4776635
        ]
      ],
      "area_m2": 141.6,
      "potential_kwh": 14921.0,
      "has_pv": false,
      "address_label": "Demo-Dach 133, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14921.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.9
    },
    {
      "roof_id": "tg-aadorf-roof-134",
      "municipality_id": "tg-aadorf",
      "lon": 8.909682,
      "lat": 47.500411,
      "suitability": "sehr gut",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 35,
      "orientation_factor": 0.35,
      "tilt_factor": 0.941,
      "usable_area_m2": 145.9,
      "specific_yield_kwh_m2": 70.2,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9095824,
          47.5003502
        ],
        [
          8.9097816,
          47.5003502
        ],
        [
          8.9097816,
          47.5004718
        ],
        [
          8.9095824,
          47.5004718
        ],
        [
          8.9095824,
          47.5003502
        ]
      ],
      "area_m2": 202.7,
      "potential_kwh": 8706.0,
      "has_pv": false,
      "address_label": "Demo-Dach 135, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8706.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.7
    },
    {
      "roof_id": "tg-aadorf-roof-135",
      "municipality_id": "tg-aadorf",
      "lon": 8.921624,
      "lat": 47.492001,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 155.4,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9217664,
          47.4919776
        ],
        [
          8.9215893,
          47.4920972
        ],
        [
          8.9214816,
          47.4920244
        ],
        [
          8.9216587,
          47.4919048
        ],
        [
          8.9217664,
          47.4919776
        ]
      ],
      "area_m2": 215.8,
      "potential_kwh": 23974.0,
      "has_pv": false,
      "address_label": "Demo-Dach 136, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23974.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.0
    },
    {
      "roof_id": "tg-aadorf-roof-137",
      "municipality_id": "tg-aadorf",
      "lon": 8.911449,
      "lat": 47.504322,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 155.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.91147,
          47.5044164
        ],
        [
          8.9113092,
          47.5043078
        ],
        [
          8.911428,
          47.5042276
        ],
        [
          8.9115888,
          47.5043362
        ],
        [
          8.91147,
          47.5044164
        ]
      ],
      "area_m2": 216.0,
      "potential_kwh": 24915.0,
      "has_pv": false,
      "address_label": "Demo-Dach 138, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24915.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.9
    },
    {
      "roof_id": "tg-aadorf-roof-140",
      "municipality_id": "tg-aadorf",
      "lon": 8.878785,
      "lat": 47.485179,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 118.6,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8788202,
          47.4852639
        ],
        [
          8.8786593,
          47.4851552
        ],
        [
          8.8787498,
          47.4850941
        ],
        [
          8.8789107,
          47.4852028
        ],
        [
          8.8788202,
          47.4852639
        ]
      ],
      "area_m2": 164.7,
      "potential_kwh": 20192.0,
      "has_pv": false,
      "address_label": "Demo-Dach 141, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20192.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.2
    },
    {
      "roof_id": "tg-aadorf-roof-141",
      "municipality_id": "tg-aadorf",
      "lon": 8.893052,
      "lat": 47.480045,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 137.5,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8931309,
          47.4799728
        ],
        [
          8.8931309,
          47.4801172
        ],
        [
          8.8929731,
          47.4801172
        ],
        [
          8.8929731,
          47.4799728
        ],
        [
          8.8931309,
          47.4799728
        ]
      ],
      "area_m2": 191.0,
      "potential_kwh": 17543.0,
      "has_pv": false,
      "address_label": "Demo-Dach 142, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17543.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.5
    },
    {
      "roof_id": "tg-aadorf-roof-143",
      "municipality_id": "tg-aadorf",
      "lon": 8.908173,
      "lat": 47.503016,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 147.6,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9082739,
          47.5030766
        ],
        [
          8.9080721,
          47.5030766
        ],
        [
          8.9080721,
          47.5029554
        ],
        [
          8.9082739,
          47.5029554
        ],
        [
          8.9082739,
          47.5030766
        ]
      ],
      "area_m2": 205.0,
      "potential_kwh": 30048.0,
      "has_pv": false,
      "address_label": "Demo-Dach 144, Aadorf",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 30048.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 30.0
    },
    {
      "roof_id": "tg-aadorf-roof-146",
      "municipality_id": "tg-aadorf",
      "lon": 8.882875,
      "lat": 47.502206,
      "suitability": "sehr gut",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 35,
      "orientation_factor": 0.35,
      "tilt_factor": 0.941,
      "usable_area_m2": 151.3,
      "specific_yield_kwh_m2": 70.2,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8827429,
          47.5021585
        ],
        [
          8.8830071,
          47.5021585
        ],
        [
          8.8830071,
          47.5022535
        ],
        [
          8.8827429,
          47.5022535
        ],
        [
          8.8827429,
          47.5021585
        ]
      ],
      "area_m2": 210.1,
      "potential_kwh": 9028.0,
      "has_pv": false,
      "address_label": "Demo-Dach 147, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9028.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.0
    },
    {
      "roof_id": "tg-aadorf-roof-150",
      "municipality_id": "tg-aadorf",
      "lon": 8.898912,
      "lat": 47.492119,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 50.1,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.8989276,
          47.492173
        ],
        [
          8.898832,
          47.4921084
        ],
        [
          8.8988964,
          47.492065
        ],
        [
          8.898992,
          47.4921296
        ],
        [
          8.8989276,
          47.492173
        ]
      ],
      "area_m2": 69.6,
      "potential_kwh": 8530.0,
      "has_pv": false,
      "address_label": "Demo-Dach 151, Aadorf",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8530.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.5
    },
    {
      "roof_id": "tg-sirnach-roof-006",
      "municipality_id": "tg-sirnach",
      "lon": 8.986719,
      "lat": 47.448724,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 63.8,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.98675,
          47.4487874
        ],
        [
          8.9866253,
          47.448703
        ],
        [
          8.986688,
          47.4486606
        ],
        [
          8.9868127,
          47.448745
        ],
        [
          8.98675,
          47.4487874
        ]
      ],
      "area_m2": 88.6,
      "potential_kwh": 10223.0,
      "has_pv": false,
      "address_label": "Demo-Dach 7, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10223.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.2
    },
    {
      "roof_id": "tg-sirnach-roof-007",
      "municipality_id": "tg-sirnach",
      "lon": 8.99358,
      "lat": 47.451219,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 88.7,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9936742,
          47.451258
        ],
        [
          8.9934858,
          47.451258
        ],
        [
          8.9934858,
          47.45118
        ],
        [
          8.9936742,
          47.45118
        ],
        [
          8.9936742,
          47.451258
        ]
      ],
      "area_m2": 123.2,
      "potential_kwh": 15122.0,
      "has_pv": false,
      "address_label": "Demo-Dach 8, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15122.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.1
    },
    {
      "roof_id": "tg-sirnach-roof-008",
      "municipality_id": "tg-sirnach",
      "lon": 9.010138,
      "lat": 47.470249,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 24.1,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0101991,
          47.4702395
        ],
        [
          9.0101239,
          47.4702903
        ],
        [
          9.0100769,
          47.4702585
        ],
        [
          9.0101521,
          47.4702077
        ],
        [
          9.0101991,
          47.4702395
        ]
      ],
      "area_m2": 33.5,
      "potential_kwh": 4340.0,
      "has_pv": false,
      "address_label": "Demo-Dach 9, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4340.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.3
    },
    {
      "roof_id": "tg-sirnach-roof-011",
      "municipality_id": "tg-sirnach",
      "lon": 8.98783,
      "lat": 47.458125,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 87.1,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9878412,
          47.4581953
        ],
        [
          8.9877261,
          47.4581174
        ],
        [
          8.9878188,
          47.4580547
        ],
        [
          8.9879339,
          47.4581326
        ],
        [
          8.9878412,
          47.4581953
        ]
      ],
      "area_m2": 121.0,
      "potential_kwh": 13135.0,
      "has_pv": false,
      "address_label": "Demo-Dach 12, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13135.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.1
    },
    {
      "roof_id": "tg-sirnach-roof-012",
      "municipality_id": "tg-sirnach",
      "lon": 9.007181,
      "lat": 47.455271,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 82.4,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0072069,
          47.4553412
        ],
        [
          9.0070772,
          47.4552535
        ],
        [
          9.0071551,
          47.4552008
        ],
        [
          9.0072848,
          47.4552885
        ],
        [
          9.0072069,
          47.4553412
        ]
      ],
      "area_m2": 114.4,
      "potential_kwh": 12426.0,
      "has_pv": false,
      "address_label": "Demo-Dach 13, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12426.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.4
    },
    {
      "roof_id": "tg-sirnach-roof-015",
      "municipality_id": "tg-sirnach",
      "lon": 9.008608,
      "lat": 47.459816,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 44.2,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0086179,
          47.4598662
        ],
        [
          9.0085337,
          47.4598093
        ],
        [
          9.0085981,
          47.4597658
        ],
        [
          9.0086823,
          47.4598227
        ],
        [
          9.0086179,
          47.4598662
        ]
      ],
      "area_m2": 61.4,
      "potential_kwh": 7960.0,
      "has_pv": false,
      "address_label": "Demo-Dach 16, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7960.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.0
    },
    {
      "roof_id": "tg-sirnach-roof-017",
      "municipality_id": "tg-sirnach",
      "lon": 8.978412,
      "lat": 47.45288,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 38.4,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9784696,
          47.4529077
        ],
        [
          8.9783544,
          47.4529077
        ],
        [
          8.9783544,
          47.4528523
        ],
        [
          8.9784696,
          47.4528523
        ],
        [
          8.9784696,
          47.4529077
        ]
      ],
      "area_m2": 53.4,
      "potential_kwh": 6159.0,
      "has_pv": false,
      "address_label": "Demo-Dach 18, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6159.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.2
    },
    {
      "roof_id": "tg-sirnach-roof-019",
      "municipality_id": "tg-sirnach",
      "lon": 9.009936,
      "lat": 47.468281,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 151.1,
      "specific_yield_kwh_m2": 168.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0098616,
          47.4683652
        ],
        [
          9.0098616,
          47.4681968
        ],
        [
          9.0100104,
          47.4681968
        ],
        [
          9.0100104,
          47.4683652
        ],
        [
          9.0098616,
          47.4683652
        ]
      ],
      "area_m2": 209.9,
      "potential_kwh": 20392.0,
      "has_pv": false,
      "address_label": "Demo-Dach 20, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20392.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.4
    },
    {
      "roof_id": "tg-sirnach-roof-022",
      "municipality_id": "tg-sirnach",
      "lon": 8.979303,
      "lat": 47.469089,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 154.3,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.979221,
          47.469167
        ],
        [
          8.979221,
          47.469011
        ],
        [
          8.979385,
          47.469011
        ],
        [
          8.979385,
          47.469167
        ],
        [
          8.979221,
          47.469167
        ]
      ],
      "area_m2": 214.3,
      "potential_kwh": 18528.0,
      "has_pv": false,
      "address_label": "Demo-Dach 23, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18528.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.5
    },
    {
      "roof_id": "tg-sirnach-roof-023",
      "municipality_id": "tg-sirnach",
      "lon": 8.995436,
      "lat": 47.452516,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 73.4,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9953864,
          47.4525773
        ],
        [
          8.9953864,
          47.4524547
        ],
        [
          8.9954856,
          47.4524547
        ],
        [
          8.9954856,
          47.4525773
        ],
        [
          8.9953864,
          47.4525773
        ]
      ],
      "area_m2": 102.0,
      "potential_kwh": 10851.0,
      "has_pv": false,
      "address_label": "Demo-Dach 24, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10851.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.9
    },
    {
      "roof_id": "tg-sirnach-roof-026",
      "municipality_id": "tg-sirnach",
      "lon": 9.006905,
      "lat": 47.447,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 31.4,
      "specific_yield_kwh_m2": 177.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0068713,
          47.4470386
        ],
        [
          9.0068713,
          47.4469614
        ],
        [
          9.0069387,
          47.4469614
        ],
        [
          9.0069387,
          47.4470386
        ],
        [
          9.0068713,
          47.4470386
        ]
      ],
      "area_m2": 43.6,
      "potential_kwh": 4469.0,
      "has_pv": false,
      "address_label": "Demo-Dach 27, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4469.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.5
    },
    {
      "roof_id": "tg-sirnach-roof-028",
      "municipality_id": "tg-sirnach",
      "lon": 8.994637,
      "lat": 47.449618,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 69.6,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9945831,
          47.4496715
        ],
        [
          8.9945831,
          47.4495645
        ],
        [
          8.9946909,
          47.4495645
        ],
        [
          8.9946909,
          47.4496715
        ],
        [
          8.9945831,
          47.4496715
        ]
      ],
      "area_m2": 96.7,
      "potential_kwh": 9154.0,
      "has_pv": false,
      "address_label": "Demo-Dach 29, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9154.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.2
    },
    {
      "roof_id": "tg-sirnach-roof-030",
      "municipality_id": "tg-sirnach",
      "lon": 8.98538,
      "lat": 47.466435,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 63.9,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9854677,
          47.4664652
        ],
        [
          8.9852923,
          47.4664652
        ],
        [
          8.9852923,
          47.4664048
        ],
        [
          8.9854677,
          47.4664048
        ],
        [
          8.9854677,
          47.4664652
        ]
      ],
      "area_m2": 88.7,
      "potential_kwh": 10250.0,
      "has_pv": false,
      "address_label": "Demo-Dach 31, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 10250.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 10.2
    },
    {
      "roof_id": "tg-sirnach-roof-033",
      "municipality_id": "tg-sirnach",
      "lon": 9.000776,
      "lat": 47.472975,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 107.9,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0007999,
          47.4730544
        ],
        [
          9.0006585,
          47.4729588
        ],
        [
          9.0007521,
          47.4728956
        ],
        [
          9.0008935,
          47.4729912
        ],
        [
          9.0007999,
          47.4730544
        ]
      ],
      "area_m2": 149.9,
      "potential_kwh": 14856.0,
      "has_pv": false,
      "address_label": "Demo-Dach 34, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14856.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.9
    },
    {
      "roof_id": "tg-sirnach-roof-034",
      "municipality_id": "tg-sirnach",
      "lon": 8.992755,
      "lat": 47.471594,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 68.9,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9928396,
          47.4716278
        ],
        [
          8.9926704,
          47.4716278
        ],
        [
          8.9926704,
          47.4715602
        ],
        [
          8.9928396,
          47.4715602
        ],
        [
          8.9928396,
          47.4716278
        ]
      ],
      "area_m2": 95.7,
      "potential_kwh": 12424.0,
      "has_pv": false,
      "address_label": "Demo-Dach 35, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12424.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.4
    },
    {
      "roof_id": "tg-sirnach-roof-036",
      "municipality_id": "tg-sirnach",
      "lon": 8.988081,
      "lat": 47.449609,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 101.9,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9880163,
          47.4496742
        ],
        [
          8.9880163,
          47.4495438
        ],
        [
          8.9881457,
          47.4495438
        ],
        [
          8.9881457,
          47.4496742
        ],
        [
          8.9880163,
          47.4496742
        ]
      ],
      "area_m2": 141.5,
      "potential_kwh": 13402.0,
      "has_pv": false,
      "address_label": "Demo-Dach 37, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13402.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.4
    },
    {
      "roof_id": "tg-sirnach-roof-037",
      "municipality_id": "tg-sirnach",
      "lon": 8.987739,
      "lat": 47.456157,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 80.6,
      "specific_yield_kwh_m2": 217.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9878276,
          47.4561947
        ],
        [
          8.9876504,
          47.4561947
        ],
        [
          8.9876504,
          47.4561193
        ],
        [
          8.9878276,
          47.4561193
        ],
        [
          8.9878276,
          47.4561947
        ]
      ],
      "area_m2": 111.9,
      "potential_kwh": 13992.0,
      "has_pv": false,
      "address_label": "Demo-Dach 38, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13992.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.0
    },
    {
      "roof_id": "tg-sirnach-roof-041",
      "municipality_id": "tg-sirnach",
      "lon": 8.993014,
      "lat": 47.446484,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 138.4,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9931163,
          47.44654
        ],
        [
          8.9929117,
          47.44654
        ],
        [
          8.9929117,
          47.446428
        ],
        [
          8.9931163,
          47.446428
        ],
        [
          8.9931163,
          47.44654
        ]
      ],
      "area_m2": 192.2,
      "potential_kwh": 24956.0,
      "has_pv": false,
      "address_label": "Demo-Dach 42, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24956.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 25.0
    },
    {
      "roof_id": "tg-sirnach-roof-044",
      "municipality_id": "tg-sirnach",
      "lon": 9.001817,
      "lat": 47.459272,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 64.9,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0018434,
          47.4593349
        ],
        [
          9.001724,
          47.4592542
        ],
        [
          9.0017906,
          47.4592091
        ],
        [
          9.00191,
          47.4592898
        ],
        [
          9.0018434,
          47.4593349
        ]
      ],
      "area_m2": 90.2,
      "potential_kwh": 9787.0,
      "has_pv": false,
      "address_label": "Demo-Dach 45, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9787.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.8
    },
    {
      "roof_id": "tg-sirnach-roof-047",
      "municipality_id": "tg-sirnach",
      "lon": 8.993024,
      "lat": 47.468707,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 35.0,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9930857,
          47.4687305
        ],
        [
          8.9929623,
          47.4687305
        ],
        [
          8.9929623,
          47.4686835
        ],
        [
          8.9930857,
          47.4686835
        ],
        [
          8.9930857,
          47.4687305
        ]
      ],
      "area_m2": 48.6,
      "potential_kwh": 5127.0,
      "has_pv": false,
      "address_label": "Demo-Dach 48, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5127.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.1
    },
    {
      "roof_id": "tg-sirnach-roof-048",
      "municipality_id": "tg-sirnach",
      "lon": 8.991757,
      "lat": 47.467574,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 98.8,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9918685,
          47.4676107
        ],
        [
          8.9916455,
          47.4676107
        ],
        [
          8.9916455,
          47.4675373
        ],
        [
          8.9918685,
          47.4675373
        ],
        [
          8.9918685,
          47.4676107
        ]
      ],
      "area_m2": 137.2,
      "potential_kwh": 17816.0,
      "has_pv": false,
      "address_label": "Demo-Dach 49, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17816.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.8
    },
    {
      "roof_id": "tg-sirnach-roof-054",
      "municipality_id": "tg-sirnach",
      "lon": 8.979064,
      "lat": 47.462852,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 135.1,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9791682,
          47.4629057
        ],
        [
          8.9789598,
          47.4629057
        ],
        [
          8.9789598,
          47.4627983
        ],
        [
          8.9791682,
          47.4627983
        ],
        [
          8.9791682,
          47.4629057
        ]
      ],
      "area_m2": 187.6,
      "potential_kwh": 20870.0,
      "has_pv": false,
      "address_label": "Demo-Dach 55, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20870.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.9
    },
    {
      "roof_id": "tg-sirnach-roof-056",
      "municipality_id": "tg-sirnach",
      "lon": 8.997354,
      "lat": 47.452542,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 143.0,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9974731,
          47.4525918
        ],
        [
          8.9972349,
          47.4525918
        ],
        [
          8.9972349,
          47.4524922
        ],
        [
          8.9974731,
          47.4524922
        ],
        [
          8.9974731,
          47.4525918
        ]
      ],
      "area_m2": 198.6,
      "potential_kwh": 22937.0,
      "has_pv": false,
      "address_label": "Demo-Dach 57, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22937.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.9
    },
    {
      "roof_id": "tg-sirnach-roof-057",
      "municipality_id": "tg-sirnach",
      "lon": 8.977545,
      "lat": 47.473757,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 78.1,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.977628,
          47.473796
        ],
        [
          8.977462,
          47.473796
        ],
        [
          8.977462,
          47.473718
        ],
        [
          8.977628,
          47.473718
        ],
        [
          8.977628,
          47.473796
        ]
      ],
      "area_m2": 108.5,
      "potential_kwh": 12527.0,
      "has_pv": false,
      "address_label": "Demo-Dach 58, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12527.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.5
    },
    {
      "roof_id": "tg-sirnach-roof-059",
      "municipality_id": "tg-sirnach",
      "lon": 8.980479,
      "lat": 47.452676,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 154.7,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9806077,
          47.4527258
        ],
        [
          8.9803503,
          47.4527258
        ],
        [
          8.9803503,
          47.4526262
        ],
        [
          8.9806077,
          47.4526262
        ],
        [
          8.9806077,
          47.4527258
        ]
      ],
      "area_m2": 214.8,
      "potential_kwh": 26373.0,
      "has_pv": false,
      "address_label": "Demo-Dach 60, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 26373.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 26.4
    },
    {
      "roof_id": "tg-sirnach-roof-061",
      "municipality_id": "tg-sirnach",
      "lon": 9.01095,
      "lat": 47.471121,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 39.7,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0110059,
          47.4711504
        ],
        [
          9.0108941,
          47.4711504
        ],
        [
          9.0108941,
          47.4710916
        ],
        [
          9.0110059,
          47.4710916
        ],
        [
          9.0110059,
          47.4711504
        ]
      ],
      "area_m2": 55.1,
      "potential_kwh": 6368.0,
      "has_pv": false,
      "address_label": "Demo-Dach 62, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6368.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.4
    },
    {
      "roof_id": "tg-sirnach-roof-064",
      "municipality_id": "tg-sirnach",
      "lon": 8.992343,
      "lat": 47.465777,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 145.1,
      "specific_yield_kwh_m2": 200.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9924796,
          47.465757
        ],
        [
          8.9923135,
          47.4658694
        ],
        [
          8.9922064,
          47.465797
        ],
        [
          8.9923725,
          47.4656846
        ],
        [
          8.9924796,
          47.465757
        ]
      ],
      "area_m2": 201.5,
      "potential_kwh": 23251.0,
      "has_pv": false,
      "address_label": "Demo-Dach 65, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23251.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.3
    },
    {
      "roof_id": "tg-sirnach-roof-065",
      "municipality_id": "tg-sirnach",
      "lon": 8.9703,
      "lat": 47.469763,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 141.7,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9704369,
          47.469738
        ],
        [
          8.9702631,
          47.4698555
        ],
        [
          8.9701631,
          47.469788
        ],
        [
          8.9703369,
          47.4696705
        ],
        [
          8.9704369,
          47.469738
        ]
      ],
      "area_m2": 196.8,
      "potential_kwh": 24010.0,
      "has_pv": false,
      "address_label": "Demo-Dach 66, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 24010.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 24.0
    },
    {
      "roof_id": "tg-sirnach-roof-066",
      "municipality_id": "tg-sirnach",
      "lon": 8.985244,
      "lat": 47.469971,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 133.1,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9851783,
          47.4700549
        ],
        [
          8.9851783,
          47.4698871
        ],
        [
          8.9853097,
          47.4698871
        ],
        [
          8.9853097,
          47.4700549
        ],
        [
          8.9851783,
          47.4700549
        ]
      ],
      "area_m2": 184.8,
      "potential_kwh": 17505.0,
      "has_pv": false,
      "address_label": "Demo-Dach 67, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17505.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.5
    },
    {
      "roof_id": "tg-sirnach-roof-067",
      "municipality_id": "tg-sirnach",
      "lon": 8.978304,
      "lat": 47.445882,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 73.2,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9783819,
          47.445921
        ],
        [
          8.9782261,
          47.445921
        ],
        [
          8.9782261,
          47.445843
        ],
        [
          8.9783819,
          47.445843
        ],
        [
          8.9783819,
          47.445921
        ]
      ],
      "area_m2": 101.7,
      "potential_kwh": 12046.0,
      "has_pv": false,
      "address_label": "Demo-Dach 68, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 12046.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 12.0
    },
    {
      "roof_id": "tg-sirnach-roof-068",
      "municipality_id": "tg-sirnach",
      "lon": 9.002953,
      "lat": 47.451802,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 35.2,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0030238,
          47.4517859
        ],
        [
          9.0029291,
          47.4518499
        ],
        [
          9.0028822,
          47.4518181
        ],
        [
          9.0029769,
          47.4517541
        ],
        [
          9.0030238,
          47.4517859
        ]
      ],
      "area_m2": 48.9,
      "potential_kwh": 5308.0,
      "has_pv": false,
      "address_label": "Demo-Dach 69, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5308.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.3
    },
    {
      "roof_id": "tg-sirnach-roof-069",
      "municipality_id": "tg-sirnach",
      "lon": 8.977782,
      "lat": 47.451065,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 89.8,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9778923,
          47.4510418
        ],
        [
          8.9777478,
          47.4511396
        ],
        [
          8.9776717,
          47.4510882
        ],
        [
          8.9778162,
          47.4509904
        ],
        [
          8.9778923,
          47.4510418
        ]
      ],
      "area_m2": 124.7,
      "potential_kwh": 15216.0,
      "has_pv": false,
      "address_label": "Demo-Dach 70, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15216.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.2
    },
    {
      "roof_id": "tg-sirnach-roof-071",
      "municipality_id": "tg-sirnach",
      "lon": 8.979904,
      "lat": 47.462055,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 102.7,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9800172,
          47.462045
        ],
        [
          8.9798891,
          47.4621315
        ],
        [
          8.9797908,
          47.462065
        ],
        [
          8.9799189,
          47.4619785
        ],
        [
          8.9800172,
          47.462045
        ]
      ],
      "area_m2": 142.6,
      "potential_kwh": 16761.0,
      "has_pv": false,
      "address_label": "Demo-Dach 72, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16761.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.8
    },
    {
      "roof_id": "tg-sirnach-roof-073",
      "municipality_id": "tg-sirnach",
      "lon": 8.987167,
      "lat": 47.474556,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 114.1,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9872866,
          47.4745441
        ],
        [
          8.9871494,
          47.4746368
        ],
        [
          8.9870474,
          47.4745679
        ],
        [
          8.9871846,
          47.4744752
        ],
        [
          8.9872866,
          47.4745441
        ]
      ],
      "area_m2": 158.5,
      "potential_kwh": 17206.0,
      "has_pv": false,
      "address_label": "Demo-Dach 74, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17206.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.2
    },
    {
      "roof_id": "tg-sirnach-roof-074",
      "municipality_id": "tg-sirnach",
      "lon": 8.970973,
      "lat": 47.472301,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 72.0,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9709204,
          47.4723577
        ],
        [
          8.9709204,
          47.4722443
        ],
        [
          8.9710256,
          47.4722443
        ],
        [
          8.9710256,
          47.4723577
        ],
        [
          8.9709204,
          47.4723577
        ]
      ],
      "area_m2": 100.0,
      "potential_kwh": 9118.0,
      "has_pv": false,
      "address_label": "Demo-Dach 75, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9118.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.1
    },
    {
      "roof_id": "tg-sirnach-roof-075",
      "municipality_id": "tg-sirnach",
      "lon": 9.010591,
      "lat": 47.451933,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 68.3,
      "specific_yield_kwh_m2": 150.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0106398,
          47.451875
        ],
        [
          9.0106398,
          47.451991
        ],
        [
          9.0105422,
          47.451991
        ],
        [
          9.0105422,
          47.451875
        ],
        [
          9.0106398,
          47.451875
        ]
      ],
      "area_m2": 94.9,
      "potential_kwh": 8201.0,
      "has_pv": false,
      "address_label": "Demo-Dach 76, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8201.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.2
    },
    {
      "roof_id": "tg-sirnach-roof-080",
      "municipality_id": "tg-sirnach",
      "lon": 8.9953,
      "lat": 47.447234,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 131.6,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9954186,
          47.44728
        ],
        [
          8.9951814,
          47.44728
        ],
        [
          8.9951814,
          47.447188
        ],
        [
          8.9954186,
          47.447188
        ],
        [
          8.9954186,
          47.44728
        ]
      ],
      "area_m2": 182.8,
      "potential_kwh": 23730.0,
      "has_pv": false,
      "address_label": "Demo-Dach 81, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 23730.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 23.7
    },
    {
      "roof_id": "tg-sirnach-roof-085",
      "municipality_id": "tg-sirnach",
      "lon": 9.009309,
      "lat": 47.467479,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 40.3,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0093802,
          47.4674713
        ],
        [
          9.0092976,
          47.4675272
        ],
        [
          9.0092378,
          47.4674867
        ],
        [
          9.0093204,
          47.4674308
        ],
        [
          9.0093802,
          47.4674713
        ]
      ],
      "area_m2": 56.0,
      "potential_kwh": 6828.0,
      "has_pv": false,
      "address_label": "Demo-Dach 86, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6828.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.8
    },
    {
      "roof_id": "tg-sirnach-roof-087",
      "municipality_id": "tg-sirnach",
      "lon": 9.005065,
      "lat": 47.457709,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 55.2,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0050135,
          47.4577533
        ],
        [
          9.0050135,
          47.4576647
        ],
        [
          9.0051165,
          47.4576647
        ],
        [
          9.0051165,
          47.4577533
        ],
        [
          9.0050135,
          47.4577533
        ]
      ],
      "area_m2": 76.6,
      "potential_kwh": 8161.0,
      "has_pv": false,
      "address_label": "Demo-Dach 88, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8161.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.2
    },
    {
      "roof_id": "tg-sirnach-roof-090",
      "municipality_id": "tg-sirnach",
      "lon": 8.988595,
      "lat": 47.451566,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 147.6,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9887327,
          47.4515461
        ],
        [
          8.9885656,
          47.4516591
        ],
        [
          8.9884573,
          47.4515859
        ],
        [
          8.9886244,
          47.4514729
        ],
        [
          8.9887327,
          47.4515461
        ]
      ],
      "area_m2": 205.0,
      "potential_kwh": 21432.0,
      "has_pv": false,
      "address_label": "Demo-Dach 91, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 21432.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 21.4
    },
    {
      "roof_id": "tg-sirnach-roof-092",
      "municipality_id": "tg-sirnach",
      "lon": 8.995516,
      "lat": 47.472134,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 38.7,
      "specific_yield_kwh_m2": 217.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9955741,
          47.4721616
        ],
        [
          8.9954579,
          47.4721616
        ],
        [
          8.9954579,
          47.4721064
        ],
        [
          8.9955741,
          47.4721064
        ],
        [
          8.9955741,
          47.4721616
        ]
      ],
      "area_m2": 53.7,
      "potential_kwh": 6718.0,
      "has_pv": false,
      "address_label": "Demo-Dach 93, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6718.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.7
    },
    {
      "roof_id": "tg-sirnach-roof-093",
      "municipality_id": "tg-sirnach",
      "lon": 8.999191,
      "lat": 47.455291,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 25,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 61.5,
      "specific_yield_kwh_m2": 200.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9992691,
          47.4553236
        ],
        [
          8.9991129,
          47.4553236
        ],
        [
          8.9991129,
          47.4552584
        ],
        [
          8.9992691,
          47.4552584
        ],
        [
          8.9992691,
          47.4553236
        ]
      ],
      "area_m2": 85.4,
      "potential_kwh": 9865.0,
      "has_pv": false,
      "address_label": "Demo-Dach 94, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9865.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.9
    },
    {
      "roof_id": "tg-sirnach-roof-094",
      "municipality_id": "tg-sirnach",
      "lon": 9.003921,
      "lat": 47.449335,
      "suitability": "hervorragend",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 18,
      "orientation_factor": 0.82,
      "tilt_factor": 0.859,
      "usable_area_m2": 137.2,
      "specific_yield_kwh_m2": 168.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0039909,
          47.4492537
        ],
        [
          9.0039909,
          47.4494163
        ],
        [
          9.0038511,
          47.4494163
        ],
        [
          9.0038511,
          47.4492537
        ],
        [
          9.0039909,
          47.4492537
        ]
      ],
      "area_m2": 190.5,
      "potential_kwh": 18517.0,
      "has_pv": false,
      "address_label": "Demo-Dach 95, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18517.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.5
    },
    {
      "roof_id": "tg-sirnach-roof-095",
      "municipality_id": "tg-sirnach",
      "lon": 9.002998,
      "lat": 47.464731,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 51.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0030268,
          47.4647881
        ],
        [
          9.0029135,
          47.4647115
        ],
        [
          9.0029692,
          47.4646739
        ],
        [
          9.0030825,
          47.4647505
        ],
        [
          9.0030268,
          47.4647881
        ]
      ],
      "area_m2": 71.5,
      "potential_kwh": 7766.0,
      "has_pv": false,
      "address_label": "Demo-Dach 96, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7766.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.8
    },
    {
      "roof_id": "tg-sirnach-roof-100",
      "municipality_id": "tg-sirnach",
      "lon": 8.989941,
      "lat": 47.458949,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 142.5,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9898617,
          47.4590235
        ],
        [
          8.9898617,
          47.4588745
        ],
        [
          8.9900203,
          47.4588745
        ],
        [
          8.9900203,
          47.4590235
        ],
        [
          8.9898617,
          47.4590235
        ]
      ],
      "area_m2": 197.9,
      "potential_kwh": 18742.0,
      "has_pv": false,
      "address_label": "Demo-Dach 101, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18742.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.7
    },
    {
      "roof_id": "tg-sirnach-roof-102",
      "municipality_id": "tg-sirnach",
      "lon": 8.985628,
      "lat": 47.454296,
      "suitability": "sehr gut",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 144.1,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9856741,
          47.4543911
        ],
        [
          8.9854873,
          47.4542648
        ],
        [
          8.9855819,
          47.4542009
        ],
        [
          8.9857687,
          47.4543272
        ],
        [
          8.9856741,
          47.4543911
        ]
      ],
      "area_m2": 200.2,
      "potential_kwh": 20923.0,
      "has_pv": false,
      "address_label": "Demo-Dach 103, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 20923.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 20.9
    },
    {
      "roof_id": "tg-sirnach-roof-104",
      "municipality_id": "tg-sirnach",
      "lon": 8.988637,
      "lat": 47.457323,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 30,
      "orientation_factor": 0.94,
      "tilt_factor": 1.0,
      "usable_area_m2": 92.4,
      "specific_yield_kwh_m2": 225.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9886712,
          47.4573986
        ],
        [
          8.9885252,
          47.4572999
        ],
        [
          8.9886028,
          47.4572474
        ],
        [
          8.9887488,
          47.4573461
        ],
        [
          8.9886712,
          47.4573986
        ]
      ],
      "area_m2": 128.3,
      "potential_kwh": 16639.0,
      "has_pv": false,
      "address_label": "Demo-Dach 105, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16639.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.6
    },
    {
      "roof_id": "tg-sirnach-roof-105",
      "municipality_id": "tg-sirnach",
      "lon": 8.984082,
      "lat": 47.447723,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 47.4,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9841567,
          47.4477493
        ],
        [
          8.9840073,
          47.4477493
        ],
        [
          8.9840073,
          47.4476967
        ],
        [
          8.9841567,
          47.4476967
        ],
        [
          8.9841567,
          47.4477493
        ]
      ],
      "area_m2": 65.8,
      "potential_kwh": 6943.0,
      "has_pv": false,
      "address_label": "Demo-Dach 106, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 6943.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 6.9
    },
    {
      "roof_id": "tg-sirnach-roof-114",
      "municipality_id": "tg-sirnach",
      "lon": 8.995453,
      "lat": 47.463028,
      "suitability": "hervorragend",
      "aspect_label": "Nord",
      "aspect_deg": 0,
      "tilt_deg": 35,
      "orientation_factor": 0.35,
      "tilt_factor": 0.941,
      "usable_area_m2": 155.3,
      "specific_yield_kwh_m2": 78.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9953268,
          47.462977
        ],
        [
          8.9955792,
          47.462977
        ],
        [
          8.9955792,
          47.463079
        ],
        [
          8.9953268,
          47.463079
        ],
        [
          8.9953268,
          47.462977
        ]
      ],
      "area_m2": 215.7,
      "potential_kwh": 9803.0,
      "has_pv": false,
      "address_label": "Demo-Dach 115, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9803.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.8
    },
    {
      "roof_id": "tg-sirnach-roof-120",
      "municipality_id": "tg-sirnach",
      "lon": 8.977525,
      "lat": 47.466373,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 35,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 104.8,
      "specific_yield_kwh_m2": 164.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.97759,
          47.4663062
        ],
        [
          8.97759,
          47.4664398
        ],
        [
          8.97746,
          47.4664398
        ],
        [
          8.97746,
          47.4663062
        ],
        [
          8.97759,
          47.4663062
        ]
      ],
      "area_m2": 145.5,
      "potential_kwh": 13783.0,
      "has_pv": false,
      "address_label": "Demo-Dach 121, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13783.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.8
    },
    {
      "roof_id": "tg-sirnach-roof-122",
      "municipality_id": "tg-sirnach",
      "lon": 8.996145,
      "lat": 47.472316,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 101.0,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.996258,
          47.4723029
        ],
        [
          8.9961257,
          47.4723924
        ],
        [
          8.996032,
          47.4723291
        ],
        [
          8.9961643,
          47.4722396
        ],
        [
          8.996258,
          47.4723029
        ]
      ],
      "area_m2": 140.3,
      "potential_kwh": 15231.0,
      "has_pv": false,
      "address_label": "Demo-Dach 123, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15231.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.2
    },
    {
      "roof_id": "tg-sirnach-roof-124",
      "municipality_id": "tg-sirnach",
      "lon": 8.985529,
      "lat": 47.473103,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 18,
      "orientation_factor": 0.94,
      "tilt_factor": 0.859,
      "usable_area_m2": 112.2,
      "specific_yield_kwh_m2": 172.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9856474,
          47.4730922
        ],
        [
          8.985513,
          47.473183
        ],
        [
          8.9854106,
          47.4731138
        ],
        [
          8.985545,
          47.473023
        ],
        [
          8.9856474,
          47.4730922
        ]
      ],
      "area_m2": 155.9,
      "potential_kwh": 15448.0,
      "has_pv": false,
      "address_label": "Demo-Dach 125, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15448.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.4
    },
    {
      "roof_id": "tg-sirnach-roof-125",
      "municipality_id": "tg-sirnach",
      "lon": 8.998318,
      "lat": 47.466539,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 108.1,
      "specific_yield_kwh_m2": 183.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9984105,
          47.4665874
        ],
        [
          8.9982255,
          47.4665874
        ],
        [
          8.9982255,
          47.4664906
        ],
        [
          8.9984105,
          47.4664906
        ],
        [
          8.9984105,
          47.4665874
        ]
      ],
      "area_m2": 150.1,
      "potential_kwh": 15834.0,
      "has_pv": false,
      "address_label": "Demo-Dach 126, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 15834.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 15.8
    },
    {
      "roof_id": "tg-sirnach-roof-127",
      "municipality_id": "tg-sirnach",
      "lon": 8.972074,
      "lat": 47.465718,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 18,
      "orientation_factor": 1.0,
      "tilt_factor": 0.859,
      "usable_area_m2": 51.1,
      "specific_yield_kwh_m2": 205.7,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9721496,
          47.465746
        ],
        [
          8.9719984,
          47.465746
        ],
        [
          8.9719984,
          47.46569
        ],
        [
          8.9721496,
          47.46569
        ],
        [
          8.9721496,
          47.465746
        ]
      ],
      "area_m2": 71.0,
      "potential_kwh": 8409.0,
      "has_pv": false,
      "address_label": "Demo-Dach 128, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 8409.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 8.4
    },
    {
      "roof_id": "tg-sirnach-roof-129",
      "municipality_id": "tg-sirnach",
      "lon": 8.99897,
      "lat": 47.458169,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 85.5,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9990596,
          47.4582085
        ],
        [
          8.9988804,
          47.4582085
        ],
        [
          8.9988804,
          47.4581295
        ],
        [
          8.9990596,
          47.4581295
        ],
        [
          8.9990596,
          47.4582085
        ]
      ],
      "area_m2": 118.7,
      "potential_kwh": 13208.0,
      "has_pv": false,
      "address_label": "Demo-Dach 130, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13208.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.2
    },
    {
      "roof_id": "tg-sirnach-roof-132",
      "municipality_id": "tg-sirnach",
      "lon": 8.995923,
      "lat": 47.466362,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 35,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 29.5,
      "specific_yield_kwh_m2": 188.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9959889,
          47.4663492
        ],
        [
          8.9959041,
          47.4664065
        ],
        [
          8.9958571,
          47.4663748
        ],
        [
          8.9959419,
          47.4663175
        ],
        [
          8.9959889,
          47.4663492
        ]
      ],
      "area_m2": 41.0,
      "potential_kwh": 4449.0,
      "has_pv": false,
      "address_label": "Demo-Dach 133, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4449.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.4
    },
    {
      "roof_id": "tg-sirnach-roof-133",
      "municipality_id": "tg-sirnach",
      "lon": 9.001219,
      "lat": 47.472607,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 30.2,
      "specific_yield_kwh_m2": 213.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0012722,
          47.4726305
        ],
        [
          9.0011658,
          47.4726305
        ],
        [
          9.0011658,
          47.4725835
        ],
        [
          9.0012722,
          47.4725835
        ],
        [
          9.0012722,
          47.4726305
        ]
      ],
      "area_m2": 41.9,
      "potential_kwh": 5148.0,
      "has_pv": false,
      "address_label": "Demo-Dach 134, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 5148.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 5.1
    },
    {
      "roof_id": "tg-sirnach-roof-134",
      "municipality_id": "tg-sirnach",
      "lon": 9.003462,
      "lat": 47.465291,
      "suitability": "hervorragend",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 25,
      "orientation_factor": 0.55,
      "tilt_factor": 0.941,
      "usable_area_m2": 80.1,
      "specific_yield_kwh_m2": 123.9,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0034548,
          47.4652238
        ],
        [
          9.0035614,
          47.4652959
        ],
        [
          9.0034692,
          47.4653582
        ],
        [
          9.0033626,
          47.4652861
        ],
        [
          9.0034548,
          47.4652238
        ]
      ],
      "area_m2": 111.3,
      "potential_kwh": 7940.0,
      "has_pv": false,
      "address_label": "Demo-Dach 135, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 7940.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 7.9
    },
    {
      "roof_id": "tg-sirnach-roof-135",
      "municipality_id": "tg-sirnach",
      "lon": 8.970849,
      "lat": 47.460368,
      "suitability": "hervorragend",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 136.2,
      "specific_yield_kwh_m2": 204.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9709848,
          47.4603396
        ],
        [
          8.970807,
          47.4604598
        ],
        [
          8.9707132,
          47.4603964
        ],
        [
          8.970891,
          47.4602762
        ],
        [
          8.9709848,
          47.4603396
        ]
      ],
      "area_m2": 189.1,
      "potential_kwh": 22228.0,
      "has_pv": false,
      "address_label": "Demo-Dach 136, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 22228.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 22.2
    },
    {
      "roof_id": "tg-sirnach-roof-137",
      "municipality_id": "tg-sirnach",
      "lon": 8.977936,
      "lat": 47.451771,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 30,
      "orientation_factor": 1.0,
      "tilt_factor": 1.0,
      "usable_area_m2": 77.5,
      "specific_yield_kwh_m2": 239.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9780265,
          47.4518065
        ],
        [
          8.9778455,
          47.4518065
        ],
        [
          8.9778455,
          47.4517355
        ],
        [
          8.9780265,
          47.4517355
        ],
        [
          8.9780265,
          47.4518065
        ]
      ],
      "area_m2": 107.6,
      "potential_kwh": 14849.0,
      "has_pv": false,
      "address_label": "Demo-Dach 138, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 14849.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 14.8
    },
    {
      "roof_id": "tg-sirnach-roof-140",
      "municipality_id": "tg-sirnach",
      "lon": 8.982946,
      "lat": 47.463979,
      "suitability": "sehr gut",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 148.2,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9828781,
          47.4640694
        ],
        [
          8.9828781,
          47.4638886
        ],
        [
          8.9830139,
          47.4638886
        ],
        [
          8.9830139,
          47.4640694
        ],
        [
          8.9828781,
          47.4640694
        ]
      ],
      "area_m2": 205.8,
      "potential_kwh": 18768.0,
      "has_pv": false,
      "address_label": "Demo-Dach 141, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 18768.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 18.8
    },
    {
      "roof_id": "tg-sirnach-roof-144",
      "municipality_id": "tg-sirnach",
      "lon": 9.000049,
      "lat": 47.454963,
      "suitability": "sehr gut",
      "aspect_label": "Nordwest",
      "aspect_deg": 315,
      "tilt_deg": 30,
      "orientation_factor": 0.55,
      "tilt_factor": 1.0,
      "usable_area_m2": 121.2,
      "specific_yield_kwh_m2": 117.2,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0000307,
          47.4548796
        ],
        [
          9.0001723,
          47.4549754
        ],
        [
          9.0000673,
          47.4550464
        ],
        [
          8.9999257,
          47.4549506
        ],
        [
          9.0000307,
          47.4548796
        ]
      ],
      "area_m2": 168.4,
      "potential_kwh": 11364.0,
      "has_pv": false,
      "address_label": "Demo-Dach 145, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 11364.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 11.4
    },
    {
      "roof_id": "tg-sirnach-roof-146",
      "municipality_id": "tg-sirnach",
      "lon": 9.002661,
      "lat": 47.465771,
      "suitability": "sehr gut",
      "aspect_label": "West",
      "aspect_deg": 270,
      "tilt_deg": 22,
      "orientation_factor": 0.82,
      "tilt_factor": 0.906,
      "usable_area_m2": 30.4,
      "specific_yield_kwh_m2": 158.3,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.002696,
          47.4657351
        ],
        [
          9.002696,
          47.4658069
        ],
        [
          9.002626,
          47.4658069
        ],
        [
          9.002626,
          47.4657351
        ],
        [
          9.002696,
          47.4657351
        ]
      ],
      "area_m2": 42.2,
      "potential_kwh": 3850.0,
      "has_pv": false,
      "address_label": "Demo-Dach 147, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 3850.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 3.8
    },
    {
      "roof_id": "tg-sirnach-roof-148",
      "municipality_id": "tg-sirnach",
      "lon": 8.992052,
      "lat": 47.46868,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 35,
      "orientation_factor": 1.0,
      "tilt_factor": 0.941,
      "usable_area_m2": 50.7,
      "specific_yield_kwh_m2": 225.4,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9921151,
          47.4687133
        ],
        [
          8.9919889,
          47.4687133
        ],
        [
          8.9919889,
          47.4686467
        ],
        [
          8.9921151,
          47.4686467
        ],
        [
          8.9921151,
          47.4687133
        ]
      ],
      "area_m2": 70.4,
      "potential_kwh": 9142.0,
      "has_pv": false,
      "address_label": "Demo-Dach 149, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 9142.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 9.1
    },
    {
      "roof_id": "tg-sirnach-roof-149",
      "municipality_id": "tg-sirnach",
      "lon": 8.979287,
      "lat": 47.450487,
      "suitability": "sehr gut",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 86.3,
      "specific_yield_kwh_m2": 193.1,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9793706,
          47.4505298
        ],
        [
          8.9792034,
          47.4505298
        ],
        [
          8.9792034,
          47.4504442
        ],
        [
          8.9793706,
          47.4504442
        ],
        [
          8.9793706,
          47.4505298
        ]
      ],
      "area_m2": 119.8,
      "potential_kwh": 13332.0,
      "has_pv": false,
      "address_label": "Demo-Dach 150, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13332.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.3
    },
    {
      "roof_id": "tg-sirnach-roof-151",
      "municipality_id": "tg-sirnach",
      "lon": 9.003423,
      "lat": 47.468631,
      "suitability": "sehr gut",
      "aspect_label": "Südwest",
      "aspect_deg": 225,
      "tilt_deg": 22,
      "orientation_factor": 0.94,
      "tilt_factor": 0.906,
      "usable_area_m2": 91.4,
      "specific_yield_kwh_m2": 181.5,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0035291,
          47.468627
        ],
        [
          9.003417,
          47.4687027
        ],
        [
          9.0033169,
          47.468635
        ],
        [
          9.003429,
          47.4685593
        ],
        [
          9.0035291,
          47.468627
        ]
      ],
      "area_m2": 127.0,
      "potential_kwh": 13271.0,
      "has_pv": false,
      "address_label": "Demo-Dach 152, Sirnach",
      "suitability_norm": "sehr gut",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 13271.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 13.3
    },
    {
      "roof_id": "tg-sirnach-roof-154",
      "municipality_id": "tg-sirnach",
      "lon": 8.989641,
      "lat": 47.472515,
      "suitability": "hervorragend",
      "aspect_label": "Südost",
      "aspect_deg": 135,
      "tilt_deg": 25,
      "orientation_factor": 0.94,
      "tilt_factor": 0.941,
      "usable_area_m2": 24.8,
      "specific_yield_kwh_m2": 211.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9896568,
          47.4725574
        ],
        [
          8.9895782,
          47.4725043
        ],
        [
          8.9896252,
          47.4724726
        ],
        [
          8.9897038,
          47.4725257
        ],
        [
          8.9896568,
          47.4725574
        ]
      ],
      "area_m2": 34.4,
      "potential_kwh": 4202.0,
      "has_pv": false,
      "address_label": "Demo-Dach 155, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 4202.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 4.2
    },
    {
      "roof_id": "tg-sirnach-roof-162",
      "municipality_id": "tg-sirnach",
      "lon": 9.003198,
      "lat": 47.453209,
      "suitability": "hervorragend",
      "aspect_label": "Ost",
      "aspect_deg": 90,
      "tilt_deg": 25,
      "orientation_factor": 0.82,
      "tilt_factor": 0.941,
      "usable_area_m2": 109.2,
      "specific_yield_kwh_m2": 184.8,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          9.0031259,
          47.4532717
        ],
        [
          9.0031259,
          47.4531463
        ],
        [
          9.0032701,
          47.4531463
        ],
        [
          9.0032701,
          47.4532717
        ],
        [
          9.0031259,
          47.4532717
        ]
      ],
      "area_m2": 151.6,
      "potential_kwh": 16144.0,
      "has_pv": false,
      "address_label": "Demo-Dach 163, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 16144.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 16.1
    },
    {
      "roof_id": "tg-sirnach-roof-165",
      "municipality_id": "tg-sirnach",
      "lon": 8.971477,
      "lat": 47.450672,
      "suitability": "hervorragend",
      "aspect_label": "Süd",
      "aspect_deg": 180,
      "tilt_deg": 22,
      "orientation_factor": 1.0,
      "tilt_factor": 0.906,
      "usable_area_m2": 99.8,
      "specific_yield_kwh_m2": 217.0,
      "base_irradiation_kwh_m2": 1180,
      "module_efficiency": 0.2,
      "system_factor": 0.86,
      "roof_polygon": [
        [
          8.9715829,
          47.4507111
        ],
        [
          8.9713711,
          47.4507111
        ],
        [
          8.9713711,
          47.4506329
        ],
        [
          8.9715829,
          47.4506329
        ],
        [
          8.9715829,
          47.4507111
        ]
      ],
      "area_m2": 138.6,
      "potential_kwh": 17325.0,
      "has_pv": false,
      "address_label": "Demo-Dach 166, Sirnach",
      "suitability_norm": "hervorragend",
      "is_high_potential": true,
      "is_gap": true,
      "unused_potential_kwh": 17325.0,
      "realised_potential_kwh": 0.0,
      "potential_mwh": 17.3
    }
  ]
};
`;function Th(i){const o="window.SOLAR_GAP_DATA = ",s=i.indexOf(o);if(s===-1)throw new Error("data.js enthält keine SOLAR_GAP_DATA-Zuweisung");const h=i.slice(s+o.length).replace(/;\s*$/,"");return JSON.parse(h)}function te(i){return`${Number(i||0).toLocaleString("de-CH",{maximumFractionDigits:1})} MWh`}function Ji(i){return`${Number(i||0).toLocaleString("de-CH",{maximumFractionDigits:1})}%`}function N(i,o=1){return Number(i||0).toLocaleString("de-CH",{maximumFractionDigits:o})}function us(i){return i>=75?"#c2410c":i>=55?"#f0b429":i>=35?"#087f8c":"#6b7280"}function Ah(i){return["Süd","Südost","Südwest"].includes(i)?"#f0b429":["Ost","West"].includes(i)?"#087f8c":"#64748b"}function Uo(i){const o=String(i||"").toLowerCase();return["hervorragend","sehr gut"].includes(o)?"#ff5a1f":o==="gut"?"#f0b429":"#8ea4ad"}function Mh(i){const o=String(i.klasse_text||"").split("##")[0].trim();if(o)return o;const s=Number(i.klasse||0);return s>=5?"Hervorragend":s===4?"Sehr gut":s===3?"Gut":s===2?"Mittel":"Gering"}function zh(i){const o=(Number(i||0)%360+360)%360;return o>=337.5||o<22.5?"Nord":o<67.5?"Nordost":o<112.5?"Ost":o<157.5?"Südost":o<202.5?"Süd":o<247.5?"Südwest":o<292.5?"West":"Nordwest"}function Vn(i){const o=Number(String(i??0).replace(" kW","").replace("'","").replace(",","."));return Number.isFinite(o)?o:0}function Eh(i,o,s,h){const u=(s-i)*Math.PI/180,f=(h-o)*Math.PI/180,m=Math.sin(u/2)**2+Math.cos(i*Math.PI/180)*Math.cos(s*Math.PI/180)*Math.sin(f/2)**2;return 2*6371e3*Math.atan2(Math.sqrt(m),Math.sqrt(1-m))}function $o(i,o,s){return{x:o*111320*Math.cos(s*Math.PI/180),y:i*110540}}function Ch(i,o,s,h){const l=i,u=$o(i,o,l),f=$o(s[1],s[0],l),m=$o(h[1],h[0],l),d=m.x-f.x,y=m.y-f.y;if(d===0&&y===0)return Math.hypot(u.x-f.x,u.y-f.y);const k=Math.max(0,Math.min(1,((u.x-f.x)*d+(u.y-f.y)*y)/(d*d+y*y)));return Math.hypot(u.x-(f.x+k*d),u.y-(f.y+k*y))}function Oh(i){return i?i.type==="LineString"?[i.coordinates]:i.type==="MultiLineString"?i.coordinates:[]:[]}function Ih(i,o,s){const h=Oh(s);let l=1/0;return h.forEach(u=>{for(let f=1;f<u.length;f+=1)l=Math.min(l,Ch(i,o,u[f-1],u[f]))}),l}function Zh(i){return i?i.type==="Point"?[i.coordinates]:i.type==="MultiPoint"||i.type==="LineString"?i.coordinates:i.type==="MultiLineString"||i.type==="Polygon"?i.coordinates.flat():i.type==="MultiPolygon"?i.coordinates.flat(2):[]:[]}function vr(i){const o=Zh(i);if(!o.length)return[0,0];const s=o.reduce((h,l)=>(h.lon+=Number(l[0]||0),h.lat+=Number(l[1]||0),h),{lon:0,lat:0});return[s.lat/o.length,s.lon/o.length]}function io(i){return i.geometry?{type:"Feature",geometry:i.geometry,properties:i.properties||i.attributes||{}}:null}function r_(i){const o=i.properties||{},[s,h]=vr(i.geometry),l=Vn(o.stromertrag),u=Vn(o.flaeche),f=Mh(o);return{address_label:`GeoAdmin-Dach ${o.label||i.id||""}`.trim(),municipality_id:"Live API",lat:s,lon:h,area_m2:u,usable_area_m2:u,specific_yield_kwh_m2:u?l/u:0,potential_kwh:l,potential_mwh:l/1e3,suitability:f,aspect_label:zh(o.ausrichtung),aspect_deg:Vn(o.ausrichtung),tilt_deg:Vn(o.neigung),orientation_factor:Math.min(1,Math.max(.45,Vn(o.klasse)/5)),gstrahlung:Vn(o.gstrahlung),mstrahlung:Vn(o.mstrahlung),winter_kwh:Vn(o.stromertrag_winterhalbjahr),summer_kwh:Vn(o.stromertrag_sommerhalbjahr),financial_yield_chf:Vn(o.finanzertrag),heat_yield_kwh:Vn(o.waermeertrag),source:"GeoAdmin Sonnendach"}}function s_(i,o,s){return s.reduce((h,l)=>{const[u,f]=vr(l.geometry);return!u||!f?h:Math.min(h,Eh(i,o,u,f))},1/0)}function Rh(i,o,s){return s.reduce((h,l)=>{const u=Ih(i,o,l.geometry);return Number.isFinite(u)?Math.min(h,u):h},1/0)}function ds(i,o){return Number.isFinite(i)?Math.max(0,1-i/o):0}function Bh(i,o){const s=i.properties||{},h=s.gwr_egid?String(s.gwr_egid):"";if(h&&o.some(m=>String((m.properties||{}).egid||"")===h))return!0;const[l,u]=vr(i.geometry);return s_(l,u,o)<=35}function Nh(i,o,s,h){return i.map(l=>({feature:l,roof:r_(l)})).filter(({feature:l,roof:u})=>Vn((l.properties||{}).klasse)>=4&&u.potential_kwh>0).filter(({feature:l})=>!Bh(l,o)).map(({roof:l})=>{const u=s_(l.lat,l.lon,s),f=Rh(l.lat,l.lon,h),m=ds(u,350),d=ds(f,450),y=l.potential_kwh*(.45+m*.25+d*.3);return{roof:l,stopDistance:u,roadDistance:f,score:y}}).sort((l,u)=>u.score-l.score)}function qo(i,o){const s=i.map(u=>u.properties||{}),h=o.map(u=>u.properties||{}),l=s.filter(u=>Vn(u.klasse)>=4);return{roof_count:s.length,high_roof_count:l.length,plant_count:h.length,total_stromertrag_kwh:Math.round(s.reduce((u,f)=>u+Vn(f.stromertrag),0)*10)/10,high_stromertrag_kwh:Math.round(l.reduce((u,f)=>u+Vn(f.stromertrag),0)*10)/10,installed_power_kw:Math.round(h.reduce((u,f)=>u+Vn(f.total_power),0)*10)/10}}function jo(i,o){return{stop_count:i.length,road_axis_count:o.length}}function Fh(i){return`https://www.google.com/maps/@?${new URLSearchParams({api:"1",map_action:"pano",viewpoint:`${i.lat},${i.lon}`}).toString()}`}function cs(i,o){return`https://www.google.com/maps/search/?api=1&query=${i},${o}`}async function Wh(i){const o=new URLSearchParams({q:`${i}, Switzerland`,format:"json",limit:1}),s=await fetch(`https://nominatim.openstreetmap.org/search?${o.toString()}`);if(!s.ok)throw new Error(`Nominatim geocoding failed: ${s.status}`);const h=await s.json();if(!h.length)throw new Error(`Adresse nicht gefunden: ${i}`);const l=h[0];return{lat:parseFloat(l.lat),lon:parseFloat(l.lon),name:l.display_name,boundingbox:{south:parseFloat(l.boundingbox[0]),north:parseFloat(l.boundingbox[1]),west:parseFloat(l.boundingbox[2]),east:parseFloat(l.boundingbox[3])}}}function fs(i){return i?i.slice(0,5).map((o,s)=>({rank:s+1,roof:o.roof,score:o.score,roadDistance:o.roadDistance,stopDistance:o.stopDistance,recommendation:s===0?"🏆 Beste Position":s<3?"⭐ Sehr geeignet":"✓ Geeignet",placement:`${o.roadDistance<100?"Direkt an Strasse":"Nah an Verkehrsachse"}, ${o.stopDistance<150?"bei ÖV-Haltestelle":"gutes Verbreitungsgebiet"}.`})):[]}var Hh=it('<meta name="description" content="Interaktive Identifikation von Gemeinden mit hohem ungenutztem PV-Potenzial und live angebundenen GeoAdmin-Daten."/>'),Gh=it('<span style="color: var(--red); font-size: 12px;"> </span>'),Kh=it("<option> </option>"),Vh=it("Solarstrom-Potenzial: <strong> </strong>",1),Uh=it("Solarwärme-Effekt: <strong> </strong>",1),$h=it('<strong> </strong> <dl><div><dt>Koordinate</dt><dd> </dd></div> <div><dt>Dachfläche</dt><dd> </dd></div> <div><dt>Nutzbare Fläche</dt><dd> </dd></div> <div><dt>Sonnenseite</dt><dd> </dd></div> <div><dt>Neigung</dt><dd> </dd></div> <div><dt>Ertrag</dt><dd> </dd></div></dl> <p class="formula"> </p>',1),qh=it("<p>Ein Dach auf der Karte anklicken, um die Ertragslogik zu sehen.</p>"),jh=it("<tr><td> </td><td><strong> </strong></td><td> </td><td> </td></tr>"),Yh=it('<tr><td colspan="4">Keine Gemeinden im aktuellen Filter.</td></tr>'),Jh=it("<tr><td></td><td> </td><td> </td><td> </td><td> </td></tr>"),Xh=it('<tr><td colspan="5">Keine Live-Kandidaten verfügbar.</td></tr>'),Qh=it('<article><div class="billboard-header"><span class="billboard-rank"> </span> <strong> </strong></div> <dl class="billboard-details"><div><dt>Sichtbarkeits-Score</dt><dd> </dd></div> <div><dt>Gap-Potenzial</dt><dd> </dd></div> <div><dt>Zu Strasse</dt><dd> </dd></div> <div><dt>Zu ÖV</dt><dd> </dd></div></dl> <p class="billboard-placement"> </p> <div class="billboard-links"><a target="_blank" rel="noopener" title="In Google Maps anschauen"> </a> <button type="button">Karte zoomen</button></div></article>'),nu=it('<article class="billboard-card"><p style="text-align: center; color: var(--muted);">Keine Kandidaten verfügbar.</p></article>'),tu=it('<header class="app-header"><div><p class="eyebrow">Geomarketing Solar</p> <h1>SolarGap Schweiz</h1> <p class="subtitle">Reaktive Svelte-UI mit Live-GeoAdmin-Daten, stabiler Kartenkapselung und Filterung nach Gemeinde, Score und Kampagnenmodus.</p></div></header> <main><section class="control-band"><label>Adresse / Ort <div style="display: flex; gap: 6px;"><input type="text" placeholder="Zürich, Bern, etc."/> <button type="button"> </button></div> <!></label> <label>Gemeinde <select><option>Alle Gemeinden</option><!></select></label> <label>Mindestscore <input type="range" min="0" max="100" step="5"/> <span> </span></label> <label>Marketing-Modus <select><option>Balanced Campaign</option><option>Max. kWh-Volumen</option><option>Hohe Trefferquote</option></select></label> <label class="live-toggle">Live APIs <input type="checkbox"/> <span> </span></label></section> <section class="api-band"><div><strong>GeoAdmin API</strong> <span> </span></div> <button type="button">Live-Daten neu laden</button> <button type="button">Demo-Daten anzeigen</button></section> <section class="kpi-grid" aria-label="Kennzahlen"><article><span>Top-Gemeinde</span> <strong> </strong></article> <article><span>Ungenutztes Potenzial</span> <strong> </strong></article> <article><span>PV-Lücke</span> <strong> </strong></article> <article><span>Target-Dächer</span> <strong> </strong></article></section> <section class="workspace"><aside class="sonnen-panel"><h2> </h2> <div class="suitability-badge"> </div> <div class="result-card"><!></div> <div class="result-card"><!></div> <div class="roof-calculation"><h2>Sonnendach-Berechnung</h2> <!></div></aside> <div class="map-panel"><div id="map"></div> <div class="map-links"><a href="https://map.geo.admin.ch/?lang=de&amp;topic=energie&amp;bgLayer=ch.swisstopo.swissimage&amp;layers=ch.bfe.solarenergie-eignung-daecher" target="_blank" rel="noopener">Vollbild auf map.geo.admin.ch</a> <span>|</span> <a href="https://map.geo.admin.ch/?lang=de&amp;topic=energie&amp;layers=ch.bfe.solarenergie-eignung-daecher" target="_blank" rel="noopener">Problem melden</a></div></div></section> <section class="market-section"><div class="ranking-panel"><div><h2>Gemeinde-Ranking</h2> <p> </p></div> <div class="table-wrap"><table><thead><tr><th>Gemeinde</th><th>Score</th><th>MWh Gap</th><th>PV-Lücke</th></tr></thead><tbody></tbody></table></div></div> <div class="recommendation-panel"><div><h2>Marketing-Empfehlung</h2> <p> </p></div> <div class="recommendation-grid"><article><span>Zielsegment</span> <strong> </strong></article> <article><span>Kanal</span> <strong> </strong></article> <article><span>Pilotumfang</span> <strong> </strong></article> <article><span>Botschaft</span> <strong> </strong></article></div></div> <div class="visibility-panel"><div><h2>Visibilitäts-Heatmap</h2> <p><!></p></div> <div class="table-wrap"><table><thead><tr><th>Rang</th><th>Score</th><th>Gap kWh</th><th>Strasse</th><th>Haltestelle</th></tr></thead><tbody></tbody></table></div> <p class="source-note"><!></p></div> <div class="billboard-panel"><div><h2>🎯 Werbetafel Hotspots</h2> <p><!></p></div> <div class="billboard-grid"></div></div></section> <section class="method-band"><article><h2>Methodik</h2> <p>Sehr gute und hervorragende Dächer ohne registrierte PV-Anlage gelten als Marktlücke. Die App aggregiert das ungenutzte kWh-Potenzial auf Gemeindeebene und priorisiert Gemeinden mit einem gewichteten Marketing-Score.</p></article> <article><h2>Business Value</h2> <p>Der Output kann als Kampagnenliste für Direct Mailings, lokale Energieberatungen, geografisch eingeschränkte Social Ads oder sichtbare Aussenwerbung nahe Verkehrsachsen und ÖV-Haltestellen genutzt werden.</p></article> <article><h2>Datenstatus</h2> <p> </p></article></section></main>',1);function eu(i,o){Ps(o,!1);const s="ch.bfe.solarenergie-eignung-daecher",h="ch.bfe.elektrizitaetsproduktionsanlagen",l="ch.bav.haltestellen-oev",u="ch.swisstopo.swisstlm3d-strassen";let f=Kn(null),m=Kn(null),d=Kn(null),y=Kn(null),k=Kn("Demo-Daten geladen. Live-API nutzt den aktuellen Kartenausschnitt."),P=Kn(!1),D,E=Kn(!1),O=null,Z=null,z="",j=Kn("all"),pn=Kn(0),X=Kn("balanced"),fn=Kn(!0),I=Kn(null),Fn=Kn(""),wn=Kn(!1),Un=Kn("");const Jn=hn.layerGroup(),vn=hn.layerGroup(),Tn=hn.layerGroup(),Zn=hn.layerGroup(),Me=hn.layerGroup(),at=hn.layerGroup(),ze=hn.layerGroup(),Wn=hn.layerGroup();function _t(b){nn(k,b)}function U(){return{roofs:p(m)?.layers?.[s]||[],plants:p(m)?.layers?.[h]||[],stops:p(m)?.layers?.[l]||[],roads:p(m)?.layers?.[u]||[]}}function li(b){return[b.getWest(),b.getSouth(),b.getEast(),b.getNorth()].join(",")}function K(b,w=120){return`/api/geoadmin?${new URLSearchParams({bbox:li(b),limit:String(w)}).toString()}`}async function mn(b,w=120){const B=await fetch(K(b,w));if(!B.ok)throw new Error(`GeoAdmin API ${B.status}`);return B.json()}function Rn(){Me.clearLayers(),at.clearLayers(),ze.clearLayers(),Wn.clearLayers()}function En(b){nn(I,b),b?.lat&&b?.lon&&D&&D.setView([b.lat,b.lon],18)}function bn(b){if(nn(j,b),!p(f)||!D)return;const w=p(f).municipalities.find(B=>B.municipality_id===b);if(w){const B=hn.latLngBounds(w.polygon.map(([$,A])=>[A,$]));D.fitBounds(B.pad(.35))}}function _n(b,w){if(!D)return;Jn.clearLayers(),vn.clearLayers(),Tn.clearLayers(),Zn.clearLayers();const B=p(I)?`${p(I).address_label}-${p(I).lat}-${p(I).lon}`:null,$=new Set(w.map(A=>`${A.address_label}-${A.lat}-${A.lon}`));if(B&&!$.has(B)&&nn(I,null),b.forEach(A=>{hn.polygon(A.polygon.map(([F,cn])=>[cn,F]),{color:us(A.market_score),weight:2,fillColor:us(A.market_score),fillOpacity:.14}).bindPopup(`<strong>${A.name}</strong><br>Score: ${N(A.market_score)}<br>Gap: ${te(A.unused_potential_mwh)}<br>Koordinate: ${N(A.center_lat,4)}, ${N(A.center_lon,4)}`).addTo(Jn),hn.marker([A.center_lat,A.center_lon],{interactive:!1,icon:hn.divIcon({className:"map-label",html:`${A.name}<br>${N(A.market_score)}`,iconSize:[92,34],iconAnchor:[46,17]})}).addTo(Zn)}),w.forEach(A=>{const F=Ah(A.aspect_label);hn.polygon(A.roof_polygon.map(([ln,Dn])=>[Dn,ln]),{color:"#17212b",weight:1,fillColor:F,fillOpacity:A.suitability==="hervorragend"?.86:.68}).on("click",()=>En(A)).bindPopup(`<strong>${A.address_label}</strong><br>Eignung: ${A.suitability}<br>Sonnenseite: ${A.aspect_label}<br>Koordinate: ${N(A.lat,5)}, ${N(A.lon,5)}<br>Potenzial: ${te(A.potential_mwh)}<br><a href="${Fh(A)}" target="_blank" rel="noopener">Street View öffnen</a>`).addTo(vn);const cn=A.aspect_deg*Math.PI/180;hn.polyline([[A.lat,A.lon],[A.lat+Math.cos(cn)*1e-4,A.lon+Math.sin(cn)*1e-4]],{color:F,weight:2,opacity:.9}).addTo(Tn)}),!p(I)&&w.length>0&&(nn(I,w.slice().sort((A,F)=>F.potential_kwh-A.potential_kwh)[0]),D.setView([p(I).lat,p(I).lon],18)),p(j)!=="all"){const A=p(f).municipalities.find(F=>F.municipality_id===p(j));if(A){const F=hn.latLngBounds(A.polygon.map(([cn,ln])=>[ln,cn]));D.fitBounds(F.pad(.35))}}else if(b.length>0&&!p(I)){const A=hn.latLngBounds(b.flatMap(F=>F.polygon.map(([cn,ln])=>[ln,cn])));D.fitBounds(A.pad(.18))}requestAnimationFrame(()=>D.invalidateSize())}function tn(b){if(!D||!b)return;Rn();const{roofs:w,plants:B,stops:$,roads:A}=U(),F=w.map(io).filter(Boolean),cn=B.map(io).filter(Boolean),ln=$.map(io).filter(Boolean),Dn=A.map(io).filter(Boolean);hn.geoJSON(F,{style:H=>{const Y=H?.properties?.klasse_text||H?.properties?.klasse||"";return{color:"#17212b",weight:1,fillColor:Uo(Y),fillOpacity:["Hervorragend","Sehr gut"].includes(String(Y).toLowerCase())?.72:.42}},pointToLayer:(H,Y)=>hn.circleMarker(Y,{radius:5,color:"#7c2d12",weight:1,fillColor:"#f0b429",fillOpacity:.8}),onEachFeature:(H,Y)=>{const rn=r_(H);Y.on("click",()=>En(rn)),Y.bindPopup(`<strong>${rn.address_label}</strong><br>Eignung: ${rn.suitability}<br>Sonnenseite: ${rn.aspect_label}<br>Dachfläche: ${N(rn.area_m2)} m²<br>Stromertrag: ${N(rn.potential_kwh,0)} kWh/Jahr`)}}).addTo(Me),hn.geoJSON(cn,{pointToLayer:(H,Y)=>hn.circleMarker(Y,{radius:4,color:"#ffffff",weight:2,fillColor:"#087f8c",fillOpacity:.95}),onEachFeature:(H,Y)=>{Y.bindPopup("<strong>GeoAdmin Produktionsanlage</strong><br>ch.bfe.elektrizitaetsproduktionsanlagen")}}).addTo(Me),hn.geoJSON(Dn,{style:{color:"#334155",weight:3,opacity:.62},onEachFeature:(H,Y)=>{const rn=H.properties||{};Y.bindPopup(`<strong>Hauptverkehrsachse</strong><br>${rn.strassenname||"swissTLM3D-Strasse"}`)}}).addTo(ze),hn.geoJSON(ln,{pointToLayer:(H,Y)=>hn.circleMarker(Y,{radius:5,color:"#ffffff",weight:2,fillColor:"#2563eb",fillOpacity:.92}),onEachFeature:(H,Y)=>{const rn=H.properties||{};Y.bindPopup(`<strong>ÖV-Haltestelle</strong><br>${rn.bezeichnung_de||rn.haltestelle||"GeoAdmin Haltestelle"}`)}}).addTo(ze);const Ln=Nh(F,cn,ln,Dn),On=Math.max(1,...Ln.map(H=>H.score));Ln.slice(0,140).forEach(H=>{const Y=Math.max(.12,H.score/On);hn.circle([H.roof.lat,H.roof.lon],{radius:70+Y*190,stroke:!1,fillColor:Y>.66?"#dc2626":Y>.34?"#f97316":"#facc15",fillOpacity:.16+Y*.24,interactive:!1}).addTo(at)}),Ln.slice(0,7).forEach((H,Y)=>{hn.circleMarker([H.roof.lat,H.roof.lon],{radius:7,color:"#ffffff",weight:2,fillColor:"#dc2626",fillOpacity:.96}).bindPopup(`<strong>Werbe-Hotspot ${Y+1}</strong><br>Gap: ${N(H.roof.potential_kwh,0)} kWh/Jahr<br>Sichtbarkeits-Score: ${N(H.score,1)}<br>Distanz Strasse: ${N(H.roadDistance,0)} m<br>Distanz Haltestelle: ${N(H.stopDistance,0)} m`).addTo(Wn)});const qn=Ln.reduce((H,Y)=>H+Y.roof.potential_kwh,0);nn(m,{...b,roofFeatures:F,plantFeatures:cn,stopFeatures:ln,roadFeatures:Dn,candidates:Ln,totalGap:qn,summary:b.summary||qo(F,cn),transport_summary:b.transport_summary||jo(ln,Dn)}),Ln.length>0?_t(`GeoAdmin-Live-Daten: ${F.length} Sonnendach-Dächer, ${cn.length} PV-Anlagen, ${Dn.length} Strassenachsen, ${ln.length} ÖV-Haltestellen.`):_t("Im aktuellen Kartenausschnitt wurden keine geeigneten Live-Dächer gefunden.")}async function $n(b=!1){if(!D||!p(fn))return;const w=li(D.getBounds());if(!(!b&&w===z)){z=w,nn(P,!0);try{const B=await mn(D.getBounds(),160);nn(m,{...B,summary:B.summary||qo(B.layers?.[s]||[],B.layers?.[h]||[]),transport_summary:B.transport_summary||jo(B.layers?.[l]||[],B.layers?.[u]||[])})}catch{_t("GeoAdmin-Live-API konnte nicht geladen werden. Läuft scripts/serve_app.py?"),nn(m,null),Rn()}finally{nn(P,!1)}}}function Pt(){p(fn)&&(window.clearTimeout(O),O=window.setTimeout(()=>$n(),450))}function hi(b,w,B,$){if(!b?.municipalities)return null;let F=b.municipalities.filter(sn=>Number(sn.market_score||0)>=Number(B||0));w!=="all"&&(F=F.filter(sn=>sn.municipality_id===w)),$==="volume"?F=F.slice().sort((sn,An)=>An.unused_potential_kwh-sn.unused_potential_kwh):$==="efficiency"?F=F.slice().sort((sn,An)=>An.gap_rate-sn.gap_rate):F=F.slice().sort((sn,An)=>An.market_score-sn.market_score);const cn=new Set(F.map(sn=>sn.municipality_id)),ln=(b.roofs||[]).filter(sn=>cn.has(sn.municipality_id)),Dn=F[0]||null,Ln=F.reduce((sn,An)=>(sn.unused+=Number(An.unused_potential_kwh||0),sn.high+=Number(An.high_potential_kwh||0),sn.roofs+=Number(An.gap_roofs||0),sn),{unused:0,high:0,roofs:0}),On=F.find(sn=>sn.municipality_id===w)||Dn||null,qn=On?ln.filter(sn=>sn.municipality_id===On.municipality_id):[],H=On||Dn,Y=On?qn.slice().sort((sn,An)=>An.potential_kwh-sn.potential_kwh).slice(0,Math.min(60,Math.max(15,Math.round(On.gap_roofs*.35)))):[],rn=Y.length||Math.min(40,Number(H?.gap_roofs||0)),Zt=Y.length?Y.reduce((sn,An)=>sn+Number(An.potential_kwh||0),0)/Y.length/1e3:Number(H?.unused_potential_mwh||0)/Math.max(1,Number(H?.gap_roofs||1));let ot="Direct Mailing + Gemeindeberatung",Hn="Kosten senken und Dachpotenzial sichtbar machen";return $==="volume"&&(ot="Adressierte Briefe + Installateur-Leadliste",Hn="Hoher Solarstrom-Ertrag pro Dach"),$==="efficiency"&&(ot="Geo-Targeted Social Ads + Landingpage",Hn="Sehr gute Eignung, geringe Streuverluste"),{municipalities:F,roofs:ln,top:Dn,totals:Ln,selectedMunicipality:On,selectedRoofs:qn,recommendation:H?{intro:`${H.name}: priorisierte Kampagne für Dächer ohne PV-Anlage mit hoher Eignung.`,segment:`${N(H.gap_roofs,0)} Target-Dächer, ${Ji(H.gap_rate_pct)} PV-Lücke`,channel:ot,pilot:`${N(rn,0)} Top-Dächer, Ø ${N(Zt)} MWh/Jahr`,message:Hn}:null}}function ui(){if(!p(m)){nn(y,null);return}nn(y,{candidates:p(m).candidates||[],summary:p(m).summary||qo(p(m).roofFeatures||[],p(m).plantFeatures||[]),transport_summary:p(m).transport_summary||jo(p(m).stopFeatures||[],p(m).roadFeatures||[])})}function di(){nn(fn,!1),nn(m,null),Rn(),_t("Live-Daten deaktiviert. Demo-Daten sind aktiv.")}async function Ht(){if(p(Fn).trim()){nn(wn,!0),nn(Un,"");try{const b=await Wh(p(Fn));D&&(D.setView([b.lat,b.lon],16),nn(fn,!0),await $n(!0),_t(`Adresse gefunden: ${b.name}`))}catch(b){nn(Un,b.message),_t(`Fehler: ${b.message}`)}finally{nn(wn,!1)}}}vh(()=>{nn(f,Th(Lh)),D=hn.map("map",{attributionControl:!1,preferCanvas:!0,zoomControl:!0}).setView([47.55,9.15],12),Jn.addTo(D),vn.addTo(D),Tn.addTo(D),Zn.addTo(D),Me.addTo(D),at.addTo(D),ze.addTo(D),Wn.addTo(D);const b=hn.control({position:"bottomleft"});b.onAdd=function(){const B=hn.DomUtil.create("div","map-note");return B.textContent="Svelte-UI mit reaktivem State und live nachgeladenen GeoAdmin-Overlays.",B},b.addTo(D);const w=hn.control({position:"bottomright"});return w.onAdd=function(){const B=hn.DomUtil.create("div","map-legend");return B.innerHTML=`
        <strong>Dach-Sonnenseite</strong>
        <span><i style="background:#f0b429"></i>Süd / Südost / Südwest</span>
        <span><i style="background:#087f8c"></i>Ost / West</span>
        <span><i style="background:#64748b"></i>Nordseite</span>
        <span><i style="background:#087f8c"></i>GeoAdmin PV-Anlage</span>
        <span><i style="background:#dc2626"></i>Gap-Heatmap / Werbe-Hotspot</span>
        <span><i style="background:#2563eb"></i>ÖV-Haltestelle</span>
      `,B},w.addTo(D),D.on("moveend",Pt),nn(E,!0),nn(d,hi(p(f),p(j),p(pn),p(X))),nn(I,null),_n(p(d)?.municipalities||[],p(d)?.roofs||[]),p(fn)&&($n(!0),Z=window.setInterval(()=>$n(),3e4)),()=>{window.clearTimeout(O),Z&&window.clearInterval(Z),D?.remove()}}),Xa(()=>(p(f),p(j),p(pn),p(X)),()=>{nn(d,p(f)?hi(p(f),p(j),p(pn),p(X)):null)}),Xa(()=>(p(E),p(d)),()=>{p(E)&&p(d)&&_n(p(d).municipalities,p(d).roofs)}),Xa(()=>p(m),()=>{p(m)?ui():nn(y,null)}),Xa(()=>(p(E),p(m)),()=>{p(E)&&p(m)&&tn(p(m))}),Nl(),wh();var Ee=tu();_h("1n46o8q",b=>{var w=Hh();qs(()=>{Ws.title="SolarGap Schweiz"}),Sn(b,w)});var yo=T(ji(Ee),2),ci=S(yo),fi=S(ci),Ce=T(S(fi)),zt=S(Ce),pi=T(zt,2),ua=S(pi),mi=T(Ce,2);{var da=b=>{var w=Gh(),B=S(w);wt(()=>G(B,p(Un))),Sn(b,w)};Qt(mi,b=>{p(Un)&&b(da)})}var gi=T(fi,2),yi=T(S(gi)),wi=S(yi);wi.value=wi.__value="all";var vi=T(wi);{var ca=b=>{var w=nh(),B=ji(w);eo(B,1,()=>(p(f),C(()=>p(f).municipalities.slice().sort(($,A)=>$.name.localeCompare(A.name,"de-CH")))),to,($,A)=>{var F=Kh(),cn=S(F),ln={};wt(()=>{G(cn,(p(A),C(()=>p(A).name))),ln!==(ln=(p(A),C(()=>p(A).municipality_id)))&&(F.value=(F.__value=(p(A),C(()=>p(A).municipality_id)))??"")}),Sn($,F)}),Sn(b,w)};Qt(vi,b=>{p(f)&&b(ca)})}var bi=T(gi,2),fa=T(S(bi)),pa=T(fa,2),ma=S(pa),ga=T(bi,2),ki=T(S(ga)),_e=S(ki);_e.value=_e.__value="balanced";var Oe=T(_e);Oe.value=Oe.__value="volume";var ya=T(Oe);ya.value=ya.__value="efficiency";var le=T(ga,2),wa=T(S(le)),wo=T(wa,2),va=S(wo),Di=T(ci,2),Si=S(Di),ba=T(S(Si),2);let ka;var vo=S(ba),Da=T(Si,2),bo=T(Da,2),Sa=T(Di,2),Ie=S(Sa),ko=T(S(Ie),2),Do=S(ko),xa=T(Ie,2),So=T(S(xa),2),lt=S(So),R=T(xa,2),Pa=T(S(R),2),La=S(Pa),Ta=T(R,2),Aa=T(S(Ta),2),xi=S(Aa),Pi=T(Sa,2),Gt=S(Pi),Li=S(Gt),xo=S(Li),Ti=T(Li,2),Po=S(Ti),Ma=T(Ti,2),za=S(Ma);{var Lo=b=>{var w=Vh(),B=T(ji(w)),$=S(B);wt(A=>G($,A),[()=>(un(te),p(I),C(()=>te(p(I).potential_mwh)))]),Sn(b,w)},Ze=b=>{var w=Xt("Solarstrom-Potenzial wird nach Dachauswahl berechnet.");Sn(b,w)};Qt(za,b=>{p(I)?b(Lo):b(Ze,-1)})}var Ea=T(Ma,2),To=S(Ea);{var Ao=b=>{var w=Uh(),B=T(ji(w)),$=S(B);wt(A=>G($,`${A??""}% weniger Heizkosten`),[()=>(p(I),C(()=>Math.max(8,Math.min(28,Math.round(Number(p(I).orientation_factor||.7)*22)))))]),Sn(b,w)},Mo=b=>{var w=Xt("Solarwärme-Effekt wird nach Dachauswahl geschätzt.");Sn(b,w)};Qt(To,b=>{p(I)?b(Ao):b(Mo,-1)})}var zo=T(Ea,2),Ai=T(S(zo),2);{var he=b=>{var w=$h(),B=ji(w),$=S(B),A=T(B,2),F=S(A),cn=T(S(F)),ln=S(cn),Dn=T(F,2),Ln=T(S(Dn)),On=S(Ln),qn=T(Dn,2),H=T(S(qn)),Y=S(H),rn=T(qn,2),Zt=T(S(rn)),ot=S(Zt),Hn=T(rn,2),sn=T(S(Hn)),An=S(sn),fe=T(Hn,2),Wi=T(S(fe)),pe=S(Wi),Ve=T(A,2),Hi=S(Ve);wt((me,ge,Gi,Ue,$e,qt,gt,Ki)=>{G($,(p(I),C(()=>p(I).address_label))),G(ln,`${me??""}, ${ge??""}`),G(On,`${Gi??""} m²`),G(Y,`${Ue??""} m²`),G(ot,(p(I),C(()=>p(I).aspect_label))),G(An,`${p(I),C(()=>p(I).tilt_deg)??""}°`),G(pe,$e),G(Hi,`${qt??""} m² × ${gt??""} kWh/m² = ${Ki??""} kWh/Jahr`)},[()=>(un(N),p(I),C(()=>N(p(I).lat,5))),()=>(un(N),p(I),C(()=>N(p(I).lon,5))),()=>(un(N),p(I),C(()=>N(p(I).area_m2))),()=>(un(N),p(I),C(()=>N(p(I).usable_area_m2))),()=>(un(te),p(I),C(()=>te(p(I).potential_mwh))),()=>(un(N),p(I),C(()=>N(p(I).usable_area_m2))),()=>(un(N),p(I),C(()=>N(p(I).specific_yield_kwh_m2))),()=>(un(N),p(I),C(()=>N(p(I).potential_kwh,0)))]),Sn(b,w)},Ca=b=>{var w=qh();Sn(b,w)};Qt(Ai,b=>{p(I)?b(he):b(Ca,-1)})}var Mi=T(Pi,2),Kt=S(Mi),an=S(Kt),gn=T(S(an),2),Re=S(gn),Vt=T(an,2),Ut=S(Vt),zi=T(S(Ut));eo(zi,5,()=>(p(d),C(()=>p(d)?.municipalities||[])),to,(b,w)=>{var B=jh(),$=S(B),A=S($),F=T($),cn=S(F),ln=S(cn),Dn=T(F),Ln=S(Dn),On=T(Dn),qn=S(On);wt((H,Y,rn)=>{G(A,(p(w),C(()=>p(w).name))),G(ln,H),G(Ln,Y),G(qn,rn)},[()=>(un(N),p(w),C(()=>N(p(w).market_score))),()=>(un(N),p(w),C(()=>N(p(w).unused_potential_mwh))),()=>(un(Ji),p(w),C(()=>Ji(p(w).gap_rate_pct)))]),Jt("click",B,()=>bn(p(w).municipality_id)),Sn(b,B)},b=>{var w=Yh();Sn(b,w)});var q=T(Kt,2),yn=S(q),Ei=T(S(yn),2),Be=S(Ei),Xn=T(yn,2),Oa=S(Xn),Ne=T(S(Oa),2),Et=S(Ne),kn=T(Oa,2),Ct=T(S(kn),2),ue=S(Ct),$t=T(kn,2),Ci=T(S($t),2),de=S(Ci),Oi=T($t,2),Ii=T(S(Oi),2),Fe=S(Ii),We=T(q,2),He=S(We),Ge=T(S(He),2),Ia=S(Ge);{var Zi=b=>{var w=Xt();wt(()=>G(w,`${p(y),C(()=>p(y).candidates.length)??""} ungenutzte sehr gute/hervorragende GeoAdmin-Dächer im Ausschnitt; Abgleich mit ${p(y),C(()=>p(y).transport_summary.road_axis_count)??""} Strassenachsen und ${p(y),C(()=>p(y).transport_summary.stop_count)??""} ÖV-Haltestellen.`)),Sn(b,w)},Eo=b=>{var w=Xt("GeoAdmin-Daten laden, um Gap-Heatmap und Sichtbarkeitsabgleich zu berechnen.");Sn(b,w)};Qt(Ia,b=>{p(y)?b(Zi):b(Eo,-1)})}var V=T(He,2),ht=S(V),dn=T(S(ht));eo(dn,5,()=>(p(y),C(()=>p(y)?.candidates?.slice(0,10)||[])),to,(b,w,B)=>{var $=Jh(),A=S($);A.textContent=B+1;var F=T(A),cn=S(F),ln=T(F),Dn=S(ln),Ln=T(ln),On=S(Ln),qn=T(Ln),H=S(qn);wt((Y,rn,Zt,ot)=>{G(cn,Y),G(Dn,rn),G(On,`${Zt??""} m`),G(H,`${ot??""} m`)},[()=>(un(N),p(w),C(()=>N(p(w).score,1))),()=>(un(N),p(w),C(()=>N(p(w).roof.potential_kwh,0))),()=>(un(N),p(w),C(()=>N(p(w).roadDistance,0))),()=>(un(N),p(w),C(()=>N(p(w).stopDistance,0)))]),Jt("click",$,()=>En(p(w).roof)),Sn(b,$)},b=>{var w=Xh();Sn(b,w)});var Za=T(V,2),Ri=S(Za);{var Bi=b=>{var w=Xt();wt(B=>G(w,`Daten: ch.bfe.solarenergie-eignung-daecher, ch.bfe.elektrizitaetsproduktionsanlagen, ch.swisstopo.swisstlm3d-strassen, ch.bav.haltestellen-oev. Gesamt-Gap im Ausschnitt: ${B??""} kWh/Jahr.`),[()=>(un(N),p(m),C(()=>N(p(m).totalGap||0,0)))]),Sn(b,w)},Ni=b=>{var w=Xt("Nur GeoAdmin-Live-Daten werden für diese Heatmap verwendet.");Sn(b,w)};Qt(Ri,b=>{p(y)?b(Bi):b(Ni,-1)})}var Ot=T(We,2),Ke=S(Ot),ce=T(S(Ke),2),Cn=S(ce);{var It=b=>{var w=Xt("Top-Positionen für Aussenwerbung basierend auf ungenutztem Solarertrags-Potenzial, Verkehrsnähe und ÖV-Erreichbarkeit.");Sn(b,w)},Ra=b=>{var w=Xt("Laden Sie Live-Daten für eine Adresse, um ideale Werbetafel-Positionen zu identifizieren.");Sn(b,w)};Qt(Cn,b=>{p(y),C(()=>p(y)&&p(y).candidates.length>0)?b(It):b(Ra,-1)})}var Ba=T(Ke,2);eo(Ba,5,()=>(un(fs),p(y),C(()=>fs(p(y)?.candidates||[]))),to,(b,w)=>{var B=Qh();let $;var A=S(B),F=S(A),cn=S(F),ln=T(F,2),Dn=S(ln),Ln=T(A,2),On=S(Ln),qn=T(S(On)),H=S(qn),Y=T(On,2),rn=T(S(Y)),Zt=S(rn),ot=T(Y,2),Hn=T(S(ot)),sn=S(Hn),An=T(ot,2),fe=T(S(An)),Wi=S(fe),pe=T(Ln,2),Ve=S(pe),Hi=T(pe,2),me=S(Hi),ge=S(me),Gi=T(me,2);wt((Ue,$e,qt,gt,Ki,ye,Qn)=>{$=os(B,1,"billboard-card",null,$,{top:p(w).rank===1}),G(cn,(p(w),C(()=>p(w).recommendation))),G(Dn,`Platz ${p(w),C(()=>p(w).rank)??""}`),G(H,Ue),G(Zt,`${$e??""} kWh`),G(sn,`${qt??""} m`),G(Wi,`${gt??""} m`),G(Ve,(p(w),C(()=>p(w).placement))),ph(me,"href",Ki),G(ge,`📍 ${ye??""}, ${Qn??""}`)},[()=>(un(N),p(w),C(()=>N(p(w).score,1))),()=>(un(N),p(w),C(()=>N(p(w).roof.potential_kwh,0))),()=>(un(N),p(w),C(()=>N(p(w).roadDistance,0))),()=>(un(N),p(w),C(()=>N(p(w).stopDistance,0))),()=>(un(cs),p(w),C(()=>cs(p(w).roof.lat,p(w).roof.lon))),()=>(un(N),p(w),C(()=>N(p(w).roof.lat,5))),()=>(un(N),p(w),C(()=>N(p(w).roof.lon,5)))]),Jt("click",Gi,()=>En(p(w).roof)),Sn(b,B)},b=>{var w=nu();Sn(b,w)});var Co=T(Mi,2),Na=T(S(Co),4),Fi=T(S(Na),2),Oo=S(Fi);wt((b,w,B,$,A,F)=>{zt.disabled=p(wn),pi.disabled=b,G(ua,p(wn)?"…":"🔍"),G(ma,p(pn)),G(va,p(P)?"lädt…":p(fn)?"aktiv":"aus"),ka=os(ba,1,"",null,ka,w),G(vo,p(k)),G(Do,(p(d),C(()=>p(d)?.top?.name||"-"))),G(lt,B),G(La,$),G(xi,A),G(xo,(p(I),C(()=>p(I)?.address_label||"Dach auswählen"))),uh(Ti,F),G(Po,`Eignung: ${p(I),C(()=>p(I)?.suitability||"-")??""}`),G(Re,(p(d),C(()=>p(d)?.municipalities?.length?"Reactive Svelte rendering mit Live-Refresh und stabilen Layer-Updates.":"Keine Gemeinden geladen."))),G(Be,(p(d),C(()=>p(d)?.recommendation?.intro||"Wähle eine Gemeinde im Ranking oder im Filter."))),G(Et,(p(d),C(()=>p(d)?.recommendation?.segment||"-"))),G(ue,(p(d),C(()=>p(d)?.recommendation?.channel||"-"))),G(de,(p(d),C(()=>p(d)?.recommendation?.pilot||"-"))),G(Fe,(p(d),C(()=>p(d)?.recommendation?.message||"-"))),G(Oo,(p(f),C(()=>p(f)?.meta?.data_note||"Demo- und Live-Daten werden getrennt geladen.")))},[()=>(p(wn),p(Fn),C(()=>p(wn)||!p(Fn).trim())),()=>({error:p(k).toLowerCase().includes("nicht")}),()=>(p(d),un(te),C(()=>p(d)?te(p(d).totals.unused/1e3):"-")),()=>(p(d),un(Ji),C(()=>p(d)&&p(d).totals.high?Ji(p(d).totals.unused/p(d).totals.high*100):"-")),()=>(p(d),un(N),C(()=>p(d)?N(p(d).totals.roofs,0):"-")),()=>(un(Uo),p(I),C(()=>`background:${Uo(p(I)?.suitability||"")}`))]),_s(zt,()=>p(Fn),b=>nn(Fn,b)),Jt("keydown",zt,b=>b.key==="Enter"&&Ht()),Jt("click",pi,Ht),rs(yi,()=>p(j),b=>nn(j,b)),Jt("change",yi,b=>bn(b.currentTarget.value)),_s(fa,()=>p(pn),b=>nn(pn,b)),rs(ki,()=>p(X),b=>nn(X,b)),yh(wa,()=>p(fn),b=>nn(fn,b)),Jt("click",Da,()=>$n(!0)),Jt("click",bo,di),Sn(i,Ee),Ls()}th(eu,{target:document.getElementById("app")});
