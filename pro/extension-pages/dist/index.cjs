"use strict";var Et=Object.defineProperty;var xn=Object.getOwnPropertyDescriptor;var Mn=Object.getOwnPropertyNames;var wn=Object.prototype.hasOwnProperty;var Sn=(r,e)=>{for(var t in e)Et(r,t,{get:e[t],enumerable:!0})},Nn=(r,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Mn(e))!wn.call(r,n)&&n!==t&&Et(r,n,{get:()=>e[n],enumerable:!(o=xn(e,n))||o.enumerable});return r};var Ln=r=>Nn(Et({},"__esModule",{value:!0}),r);var Or={};Sn(Or,{EndnoteItem:()=>Ge,EndnoteReference:()=>Xe,FootnoteItem:()=>Qe,FootnoteReference:()=>it,PAGE_FORMATS:()=>Te,Pages:()=>Tn,cmToPixels:()=>C,detectCollaboration:()=>de,detectCollaborationCursor:()=>ce,getCollaborationField:()=>ie,inchToPixels:()=>On});module.exports=Ln(Or);var so=require("@tiptap/core"),Ge=so.Node.create({name:"endnoteItem",group:"block",content:"block+",isolating:!0,defining:!0,addAttributes(){return{noteId:{default:null,parseHTML:r=>r.getAttribute("data-note-id"),renderHTML:r=>({"data-note-id":r.noteId})}}},parseHTML(){return[{tag:"div.tiptap-endnote-item[data-note-id]"}]},renderHTML({HTMLAttributes:r}){return["div",{...r,class:"tiptap-endnote-item"},0]}});var uo=require("@tiptap/core"),Ze=require("@tiptap/pm/state"),we=require("@tiptap/pm/view");var ao="endnoteReference";function W(r){let e=[];return r.descendants((t,o)=>{if(t.type.name!==ao)return;let n=t.attrs.noteId;typeof n=="string"&&n!==""&&e.push({noteId:n,pos:o})}),e}function Ve(r){let e={},t=1;for(let o of r)e[o.noteId]===void 0&&(e[o.noteId]=t,t+=1);return e}function lo(r){let e=new Set,t=[];return r.descendants((o,n)=>{if(o.type.name!==ao)return;let i=o.attrs.noteId;if(typeof i!="string"||i===""){t.push({pos:n,originalNoteId:null});return}if(e.has(i)){t.push({pos:n,originalNoteId:i});return}e.add(i)}),t}function Ue(r){let e=[];for(let t of r.references)r.knownIds.includes(t.noteId)&&!e.includes(t.noteId)&&e.push(t.noteId);for(let t of r.knownIds)e.includes(t)||e.push(t);return e}function co(){let r=Date.now().toString(36),e=Math.random().toString(36).substring(2,9);return`tiptap-pages-${r}-${e}`}function qe(){let r=Date.now().toString(36),e=Math.random().toString(36).substring(2,9);return`fn-${r}-${e}`}function We(){let r=Date.now().toString(36),e=Math.random().toString(36).substring(2,9);return`en-${r}-${e}`}var Rn=[[1e3,"m"],[900,"cm"],[500,"d"],[400,"cd"],[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]];function be(r){if(!Number.isFinite(r)||r<1)return String(r);let e=Math.floor(r),t="";for(let[o,n]of Rn)for(;e>=o;)t+=n,e-=o;return t}var Ye=null;function Ke(r){Ye=r}var Xe=uo.Node.create({name:"endnoteReference",inline:!0,group:"inline",atom:!0,selectable:!0,addAttributes(){return{noteId:{default:null,parseHTML:r=>r.getAttribute("data-note-id"),renderHTML:r=>({"data-note-id":r.noteId})}}},parseHTML(){return[{tag:"sup.tiptap-endnote-ref[data-note-id]",priority:60}]},renderHTML({HTMLAttributes:r}){return["sup",{...r,class:"tiptap-endnote-ref"}]},addProseMirrorPlugins(){return[new Ze.Plugin({key:new Ze.PluginKey("endnote-reference-numbers"),state:{init:(r,e)=>po(e.doc),apply:(r,e)=>r.docChanged?po(r.doc):e},props:{decorations(r){return this.getState(r)}},appendTransaction:(r,e,t)=>r.some(o=>o.docChanged)?kn(t.tr,t.doc):null})]}});function po(r){let e=W(r);if(e.length===0)return we.DecorationSet.empty;let t=Ve(e),o=e.map(n=>we.Decoration.node(n.pos,n.pos+1,{"data-endnote-number":be(t[n.noteId])}));return we.DecorationSet.create(r,o)}function kn(r,e){let t=lo(e);if(t.length===0)return null;for(let o of t){let n=We(),i=r.doc.nodeAt(o.pos);i&&(r.setNodeMarkup(o.pos,void 0,{...i.attrs,noteId:n}),o.originalNoteId&&(Ye==null||Ye(o.originalNoteId,n)))}return r}var go=require("@tiptap/core"),Qe=go.Node.create({name:"footnoteItem",group:"block",content:"block+",isolating:!0,defining:!0,addAttributes(){return{noteId:{default:null,parseHTML:r=>r.getAttribute("data-note-id"),renderHTML:r=>({"data-note-id":r.noteId})}}},parseHTML(){return[{tag:"div.tiptap-footnote-item[data-note-id]"}]},renderHTML({HTMLAttributes:r}){return["div",{...r,class:"tiptap-footnote-item"},0]}});var bo=require("@tiptap/core"),nt=require("@tiptap/pm/state"),Se=require("@tiptap/pm/view");var ho="footnoteReference";function Y(r){let e=[];return r.descendants((t,o)=>{if(t.type.name!==ho)return;let n=t.attrs.noteId;typeof n=="string"&&n!==""&&e.push({noteId:n,pos:o})}),e}function et(r){let e={},t=1;for(let o of r)e[o.noteId]===void 0&&(e[o.noteId]=t,t+=1);return e}function mo(r){var t;let e={};for(let o of r.references){let n=r.getPageForPosition(o.pos),i=(t=e[n])!=null?t:[];i.includes(o.noteId)||i.push(o.noteId),e[n]=i}return e}function fo(r){let e=new Set,t=[];return r.descendants((o,n)=>{if(o.type.name!==ho)return;let i=o.attrs.noteId;if(typeof i!="string"||i===""){t.push({pos:n,originalNoteId:null});return}if(e.has(i)){t.push({pos:n,originalNoteId:i});return}e.add(i)}),t}function tt(r){let e=[];for(let t of r.references)r.knownIds.includes(t.noteId)&&!e.includes(t.noteId)&&e.push(t.noteId);for(let t of r.knownIds)e.includes(t)||e.push(t);return e}var ot=null;function rt(r){ot=r}var it=bo.Node.create({name:"footnoteReference",inline:!0,group:"inline",atom:!0,selectable:!0,addAttributes(){return{noteId:{default:null,parseHTML:r=>r.getAttribute("data-note-id"),renderHTML:r=>({"data-note-id":r.noteId})}}},parseHTML(){return[{tag:"sup.tiptap-footnote-ref[data-note-id]",priority:60}]},renderHTML({HTMLAttributes:r}){return["sup",{...r,class:"tiptap-footnote-ref"}]},addProseMirrorPlugins(){return[new nt.Plugin({key:new nt.PluginKey("footnote-reference-numbers"),state:{init:(r,e)=>vo(e.doc),apply:(r,e)=>r.docChanged?vo(r.doc):e},props:{decorations(r){return this.getState(r)}},appendTransaction:(r,e,t)=>r.some(o=>o.docChanged)?In(t.tr,t.doc):null})]}});function vo(r){let e=Y(r);if(e.length===0)return Se.DecorationSet.empty;let t=et(e),o=e.map(n=>Se.Decoration.node(n.pos,n.pos+1,{"data-footnote-number":String(t[n.noteId])}));return Se.DecorationSet.create(r,o)}function In(r,e){let t=fo(e);if(t.length===0)return null;for(let o of t){let n=qe(),i=r.doc.nodeAt(o.pos);i&&(r.setNodeMarkup(o.pos,void 0,{...i.attrs,noteId:n}),o.originalNoteId&&(ot==null||ot(o.originalNoteId,n)))}return r}var Hn=require("@tiptap/core"),xe=require("@tiptap/pm/state"),Xt=require("@tiptap/pm/view");var To=require("@floating-ui/dom"),Oo=require("@tiptap/core"),Ht=require("@tiptap/pm/model"),Le=require("@tiptap-pro/extension-convert-kit");var yo=require("@tiptap/core"),Z=class{constructor(){this.entries=new Map;this.updateListeners=new Map;this.persistentUpdateListeners=new Map;this.persistentHeightListeners=new Map;this.offscreenHost=null}setOffscreenHost(e){if(this.offscreenHost===e)return;let t=this.offscreenHost;this.offscreenHost=e;for(let o of this.entries.values())o.container.parentElement===t&&(e?e.appendChild(o.container):o.container.remove())}ensure(e,t){var a,l;let o=this.entries.get(e);if(o)return o.editor;let n=document.createElement("div");n.dataset.headerFooterSubType=e,(a=t.setupContainer)==null||a.call(t,n),this.offscreenHost&&this.offscreenHost.appendChild(n);let i=new yo.Editor({element:n,extensions:t.extensions,content:t.isCollaborative?void 0:(l=t.initialContent)!=null?l:{type:"doc",content:[{type:"paragraph"}]},onUpdate:()=>{var d,c;(d=this.persistentUpdateListeners.get(e))==null||d(),(c=this.updateListeners.get(e))==null||c()}}),s={editor:i,container:n,resizeObserver:null,observedElement:null,lastContentHeight:0};return this.entries.set(e,s),this.attachResizeObserverIfNeeded(e,s),i}mountInto(e,t){let o=this.entries.get(t);o&&o.container.parentElement!==e&&e.appendChild(o.container)}unmount(e){let t=this.entries.get(e);t&&(this.offscreenHost?this.offscreenHost.appendChild(t.container):t.container.remove())}setUpdateListener(e,t){this.updateListeners.set(e,t)}setPersistentUpdateListener(e,t){this.persistentUpdateListeners.set(e,t)}setPersistentHeightListener(e,t){this.persistentHeightListeners.set(e,t);let o=this.entries.get(e);o&&this.attachResizeObserverIfNeeded(e,o)}getEditor(e){var t,o;return(o=(t=this.entries.get(e))==null?void 0:t.editor)!=null?o:null}destroyAll(){var e,t;for(let o of this.entries.values())(e=o.resizeObserver)==null||e.disconnect(),o.editor.destroy(),o.container.remove();this.entries.clear(),this.updateListeners.clear(),this.persistentUpdateListeners.clear(),this.persistentHeightListeners.clear(),(t=this.offscreenHost)!=null&&t.parentElement}attachResizeObserverIfNeeded(e,t){var i,s;if(!this.persistentHeightListeners.get(e)){(i=t.resizeObserver)==null||i.disconnect(),t.resizeObserver=null,t.observedElement=null;return}let n=t.container.querySelector(".ProseMirror");if(!n){queueMicrotask(()=>{let a=this.entries.get(e);a&&a===t&&this.attachResizeObserverIfNeeded(e,t)});return}t.observedElement===n&&t.resizeObserver||((s=t.resizeObserver)==null||s.disconnect(),t.observedElement=n,t.resizeObserver=new ResizeObserver(()=>{let a=this.persistentHeightListeners.get(e),l=t.observedElement;if(!(l!=null&&l.lastElementChild))return;let d=l.getBoundingClientRect(),p=l.lastElementChild.getBoundingClientRect().bottom-d.top;p>0&&(t.lastContentHeight=p,a==null||a(p))}),t.resizeObserver.observe(n))}getLastContentHeight(e){var t,o;return(o=(t=this.entries.get(e))==null?void 0:t.lastContentHeight)!=null?o:0}};var Co=require("@tiptap/core"),st=require("@tiptap/pm/state"),Ne=require("@tiptap/pm/view");var Ct="endnote-numbers",Eo=new st.PluginKey("endnote-story-numbers"),Ho=Co.Extension.create({name:"endnoteStoryNumbers",addProseMirrorPlugins(){return[new st.Plugin({key:Eo,state:{init:()=>null,apply:(r,e)=>{let t=r.getMeta(Ct);return t===void 0?e:t}},props:{decorations(r){let e=Eo.getState(r);if(!e)return Ne.DecorationSet.empty;let t=[];return r.doc.forEach((o,n)=>{if(o.type.name!=="endnoteItem")return;let i=o.attrs.noteId;if(typeof i!="string")return;let s=e[i];s!==void 0&&t.push(Ne.Decoration.node(n,n+o.nodeSize,{"data-endnote-number":be(s),style:`order: ${s}`}))}),Ne.DecorationSet.create(r.doc,t)}}})]}});var Dn=`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.2427 4.75736L4.75739 13.2426" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.2427 13.2426L4.7574 4.75736" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,J="default",K=class K{constructor(){this.overlay=null;this.editorContainer=null;this.pool=new Z;this.measurementEditor=null;this.measurementContainer=null;this.measurementExtensions=[Le.ConvertKit];this.storyExtensions=[Le.ConvertKit];this.isCollaborative=!1;this.offscreenHost=null;this.isOpen=!1;this.currentTarget=null;this.currentOwnerRoot=null;this.onClose=null;this.resizeObserver=null;this.toolbar=null;this.documentDblClickHandler=null;this.onDblClickOutsidePreventClose=null;this.currentZoom=1;this.initialScrollY=0;this.autoUpdateCleanup=null;this.updatePositionFn=null;this.createOverlay()}static getInstance(){return K.instance||(K.instance=new K),K.instance}static destroy(){K.instance&&(K.instance.cleanup(),K.instance=null)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.className="tiptap-endnotes-editor-overlay",this.overlay.style.cssText=`
      position: absolute;
      display: none;
      z-index: 1000;
      background: white;
      box-sizing: border-box;
    `,this.editorContainer=document.createElement("div"),this.editorContainer.className="tiptap-endnotes-editor-container",this.editorContainer.style.cssText=`
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
    `,this.overlay.appendChild(this.editorContainer),document.body.appendChild(this.overlay),this.ensureMeasurementEditor(),this.overlay.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),this.hide()),t.stopPropagation()},{capture:!0});let e=t=>t.stopPropagation();this.overlay.addEventListener("keyup",e,{capture:!0}),this.overlay.addEventListener("keypress",e,{capture:!0}),this.overlay.addEventListener("mousedown",e),this.overlay.addEventListener("click",e)}ensureMeasurementEditor(){var e;this.measurementContainer||(this.measurementContainer=document.createElement("div"),this.measurementContainer.className="tiptap-endnotes-editor-measurement",this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
      `,document.body.appendChild(this.measurementContainer)),(e=this.measurementEditor)==null||e.destroy(),this.measurementEditor=new Oo.Editor({element:this.measurementContainer,extensions:this.measurementExtensions,content:{type:"doc",content:[{type:"paragraph"}]}})}configure(e){this.pool.destroyAll(),this.storyExtensions=e.storyExtensions.length>0?e.storyExtensions:[Le.ConvertKit],this.measurementExtensions=e.measurementExtensions.length>0?e.measurementExtensions:[Le.ConvertKit],this.isCollaborative=e.isCollaborative,this.ensureMeasurementEditor(),e.offscreenContentWidth>0&&(this.ensureOffscreenHost(e.offscreenContentWidth),this.pool.setOffscreenHost(this.offscreenHost))}ensureOffscreenHost(e){this.offscreenHost||(this.offscreenHost=document.createElement("div"),this.offscreenHost.className="tiptap-endnotes-editor-offscreen",document.body.appendChild(this.offscreenHost)),this.offscreenHost.style.cssText=`
      position: fixed;
      left: -10000px;
      top: 0;
      visibility: hidden;
      pointer-events: none;
      width: ${e}px;
      box-sizing: border-box;
    `}eagerlyCreate(){this.ensureStoryEditor()}ensureStoryEditor(){return this.pool.ensure(J,{extensions:this.storyExtensions,isCollaborative:this.isCollaborative,setupContainer:e=>{e.style.cssText=`
          width: 100%;
        `}})}setPersistentUpdateListener(e){this.pool.setPersistentUpdateListener(J,e)}show(e,t){var c,p,u;if(!this.overlay||!this.editorContainer)return;this.isOpen=!0,this.currentTarget=e,this.currentOwnerRoot=t.ownerRoot||null,this.currentZoom=(c=t.zoom)!=null?c:1,this.onClose=t.onClose||null,this.onDblClickOutsidePreventClose=t.onDblClickOutsidePreventClose||null;let o=this.ensureStoryEditor();this.ensureStoryItems(t.noteIds,t.numbers),this.applyNumbers(t.numbers),this.pool.mountInto(this.editorContainer,J);let n=window.getComputedStyle(e),i=this.editorContainer.querySelector(".ProseMirror");i instanceof HTMLElement&&(i.style.fontFamily=n.fontFamily,i.style.fontSize=n.fontSize,i.style.lineHeight=n.lineHeight,i.style.color=n.color),this.overlay.classList.toggle("tiptap-endnotes-with-separator",t.separator!==!1),this.initialScrollY=window.scrollY;let s=e.getBoundingClientRect();this.overlay.style.display="block",this.overlay.style.transform="none",this.overlay.style.height=`${s.height}px`,this.overlay.style.padding="0",this.editorContainer.style.zoom=String(this.currentZoom);let a={getBoundingClientRect:()=>{let h=this.getAreaElement();return h?h.getBoundingClientRect():{x:0,y:0,top:0,left:0,bottom:0,right:0,width:0,height:0}}},l=()=>{let h=this.getAreaElement();if(!this.overlay||!h)return;this.currentTarget=h;let m=h.getBoundingClientRect(),g=window.getComputedStyle(h),f=parseFloat(g.paddingLeft)||0,v=parseFloat(g.paddingRight)||0,E=this.currentZoom,b=m.top+window.scrollY;this.overlay.style.left=`${m.left+window.scrollX+f*E}px`,this.overlay.style.top=`${b}px`,this.overlay.style.width=`${m.width-(f+v)*E}px`,this.recomputeOverlayHeight()};this.updatePositionFn=l,l(),this.autoUpdateCleanup=(0,To.autoUpdate)(a,this.overlay,l,{elementResize:!0,layoutShift:!0,ancestorScroll:!0,ancestorResize:!0,animationFrame:!0});let d=(u=(p=t.focusNoteId)!=null?p:t.noteIds[t.noteIds.length-1])!=null?u:void 0;setTimeout(()=>{if(d!==void 0){this.focusEndnote(d);return}o.commands.focus("end")},0),this.createToolbar(),this.setupResizeObserver(),this.setupDocumentDblClickHandler()}applyNumbers(e){let t=this.pool.getEditor(J);t&&t.view.dispatch(t.state.tr.setMeta(Ct,e))}setupDocumentDblClickHandler(){this.removeDocumentDblClickHandler(),this.documentDblClickHandler=e=>{if(!(!this.overlay||this.overlay.style.display==="none")&&!this.overlay.contains(e.target)){if(this.onDblClickOutsidePreventClose)try{if(this.onDblClickOutsidePreventClose(e))return}catch(t){console.error("[Pages] Error in onDblClickOutsidePreventClose callback:",t)}this.hide()}},document.addEventListener("dblclick",this.documentDblClickHandler)}removeDocumentDblClickHandler(){this.documentDblClickHandler&&(document.removeEventListener("dblclick",this.documentDblClickHandler),this.documentDblClickHandler=null)}createToolbar(){var p,u;if(this.removeToolbar(),!this.overlay||!this.currentTarget)return;let e=this.currentZoom,t=window.getComputedStyle(this.currentTarget),o=this.currentOwnerRoot?window.getComputedStyle(this.currentOwnerRoot):null,n=parseFloat(t.paddingLeft)||parseFloat((p=o==null?void 0:o.paddingLeft)!=null?p:"0")||0,i=parseFloat(t.paddingRight)||parseFloat((u=o==null?void 0:o.paddingRight)!=null?u:"0")||0,s=Math.max(0,n*e-1),a=Math.max(0,i*e-1);this.toolbar=document.createElement("div"),this.toolbar.className="tiptap-endnotes-edit-toolbar",this.toolbar.style.left=`-${s}px`,this.toolbar.style.right=`-${a}px`;let l=document.createElement("span");l.className="tiptap-endnotes-edit-label",l.textContent="Endnotes";let d=document.createElement("div");d.className="tiptap-endnotes-edit-actions";let c=document.createElement("button");c.className="tiptap-endnotes-edit-close",c.innerHTML=Dn,c.type="button",c.onclick=h=>{h.preventDefault(),h.stopPropagation(),this.hide()},d.appendChild(c),this.toolbar.appendChild(l),this.toolbar.appendChild(d),this.overlay.appendChild(this.toolbar)}removeToolbar(){var e;(e=this.toolbar)==null||e.remove(),this.toolbar=null}setupResizeObserver(){var t;if(!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");e instanceof HTMLElement&&((t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=new ResizeObserver(()=>{this.handleContentResize()}),this.resizeObserver.observe(e))}handleContentResize(){this.recomputeOverlayHeight(),window.scrollTo(0,this.initialScrollY)}recomputeOverlayHeight(){if(!this.overlay||!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");if(!(e instanceof HTMLElement)||!e.lastElementChild)return;let t=e.getBoundingClientRect(),o=t.top;for(let d of e.children){let c=d.getBoundingClientRect().bottom;c>o&&(o=c)}let n=o-t.top,i=this.isOpen?this.getAreaElement():null,s=i?i.getBoundingClientRect().height:0,a=Math.max(s,n),l=Number.parseFloat(this.overlay.style.height)||0;Math.abs(a-l)>.5&&(this.overlay.style.height=`${a}px`)}hide(){var t;if(!this.overlay||!this.editorContainer)return;let e=this.isOpen;this.updatePositionFn=null,this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),(t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=null,this.removeToolbar(),this.removeDocumentDblClickHandler(),this.applyNumbers(null),this.pool.unmount(J),this.overlay.style.display="none",this.editorContainer.style.zoom="",e&&this.onClose&&this.onClose(),this.isOpen=!1,this.currentTarget=null,this.currentOwnerRoot=null,this.onClose=null,this.onDblClickOutsidePreventClose=null}getEditor(){return this.pool.getEditor(J)}getStoryNoteIds(){let e=this.pool.getEditor(J);if(!e)return[];let t=[];return e.state.doc.forEach(o=>{let n=o.attrs.noteId;o.type.name==="endnoteItem"&&typeof n=="string"&&t.push(n)}),t}getEndnoteJSONById(e){let t=this.pool.getEditor(J);if(!t)return null;let o=null;return t.state.doc.forEach(n=>{var i;o===null&&n.type.name==="endnoteItem"&&n.attrs.noteId===e&&(o={type:"doc",content:(i=n.content.toJSON())!=null?i:[]})}),o}getEndnoteHTMLById(e){let t=this.getEndnoteJSONById(e);return t?this.normalizeHTML(t):null}setEndnotesContent(e,t){let o=this.pool.getEditor(J);if(!o)return;let n=e.filter(i=>t[i]).map(i=>{var s;return{type:"endnoteItem",attrs:{noteId:i},content:(s=t[i].content)!=null?s:[{type:"paragraph"}]}});o.commands.setContent({type:"doc",content:n})}ensureStoryItems(e,t){var i;let o=new Set(this.getStoryNoteIds()),n=e.filter(s=>!o.has(s)).sort((s,a)=>{var l,d;return((l=t[s])!=null?l:0)-((d=t[a])!=null?d:0)});for(let s of n){let a=(i=t[s])!=null?i:Number.MAX_SAFE_INTEGER,l=this.getStoryNoteIds().filter(d=>{var c;return((c=t[d])!=null?c:0)<a}).length;this.insertEndnoteItem(s,l)}}insertEndnoteItem(e,t){var c;let o=this.pool.getEditor(J);if(!o)return;let n=o.schema.nodes.endnoteItem,i=o.schema.nodes.paragraph;if(!n||!i)return;let s=n.create({noteId:e},i.create()),{doc:a}=o.state;if(a.childCount===1&&((c=a.firstChild)==null?void 0:c.type.name)==="paragraph"&&a.firstChild.content.size===0){o.view.dispatch(o.state.tr.replaceWith(0,a.content.size,s));return}let l=0,d=0;a.forEach((p,u)=>{d<t&&(l=u+p.nodeSize,d+=1)}),o.view.dispatch(o.state.tr.insert(l,s))}cloneEndnote(e,t){let o=this.pool.getEditor(J);if(!o)return;let n=null,i=null;if(o.state.doc.forEach((c,p)=>{if(i===null&&c.type.name==="endnoteItem"&&c.attrs.noteId===e){n=p+c.nodeSize;let u=c.content.toJSON();i=Array.isArray(u)?u:null}}),n===null)return;let s=o.schema.nodes.endnoteItem,a=o.schema.nodes.paragraph;if(!s||!a)return;let l=i?Ht.Fragment.fromJSON(o.schema,i):Ht.Fragment.from(a.create()),d=s.create({noteId:t},l);o.view.dispatch(o.state.tr.insert(n,d))}removeOrphanItems(e){let t=this.pool.getEditor(J);if(!t)return!1;let o=[];if(t.state.doc.forEach((i,s)=>{let a=i.attrs.noteId;i.type.name==="endnoteItem"&&typeof a=="string"&&!e.has(a)&&o.push({from:s,to:s+i.nodeSize})}),o.length===0)return!1;let n=t.state.tr;for(let i of o.reverse())n=n.delete(i.from,i.to);return t.view.dispatch(n),!0}focusEndnote(e){let t=this.pool.getEditor(J);if(!t)return;let o=null;t.state.doc.forEach((n,i)=>{o===null&&n.type.name==="endnoteItem"&&n.attrs.noteId===e&&(o=i+n.nodeSize-2)}),o!==null&&t.commands.focus(o)}normalizeHTML(e){return!this.measurementEditor||typeof e=="string"&&!e.trim()?"<p></p>":(this.measurementEditor.commands.setContent(e),this.measurementEditor.getHTML())}updateZoom(e){var t;this.currentZoom=e,this.editorContainer&&(this.editorContainer.style.zoom=String(e)),(t=this.updatePositionFn)==null||t.call(this),this.isOpen&&this.createToolbar()}isVisible(){var e;return((e=this.overlay)==null?void 0:e.style.display)!=="none"}getAreaElement(){let e=".tiptap-endnotes",t=this.currentOwnerRoot?this.currentOwnerRoot.querySelector(e):document.querySelector(e);return t instanceof HTMLElement?t:null}cleanup(){var e,t,o,n;this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),this.removeDocumentDblClickHandler(),this.pool.destroyAll(),(e=this.offscreenHost)==null||e.remove(),this.offscreenHost=null,(t=this.measurementEditor)==null||t.destroy(),this.measurementEditor=null,(o=this.measurementContainer)==null||o.remove(),this.measurementContainer=null,(n=this.overlay)==null||n.remove(),this.overlay=null,this.editorContainer=null,this.currentOwnerRoot=null}};K.instance=null;var $=K,Tt="tiptap-endnotes-editor-overlay-styles",An="#6366f1",Po=!0;function Ot(r){return`
    .tiptap-endnotes-editor-overlay .tiptap {
      outline: none;
      min-height: 1em;
      padding: 0;
      margin: 0;
    }

    .tiptap-endnotes-editor-overlay .tiptap p {
      margin: 0;
      padding: 0;
    }

    .tiptap-endnotes-editor-overlay .tiptap:focus {
      outline: none;
    }

    .tiptap-endnotes-editor-overlay .ProseMirror {
      padding: 0 !important;
      margin: 0 !important;
      caret-color: ${r};
      /* Font metrics are inherited from the page's endnotes area (copied
         onto the container in show()) so preview and editor never drift. */
      /* Flex column so items can be sorted by endnote number via the story
         numbers plugin's order decoration. */
      display: flex;
      flex-direction: column;
    }

    /* Word-style separator rule, matching the rendered preview's geometry.
       Top margin is 0 (not 4px) so it matches the preview: the preview's
       separator top margin collapses against the block top, but a flex
       ::before does not collapse \u2014 keeping it 0 aligns both row sets. */
    .tiptap-endnotes-with-separator .ProseMirror::before {
      content: '';
      order: 0;
      width: 33%;
      border-top: 1px solid #444;
      margin: 0 0 8px 0;
    }

    /* Endnote rows inside the overlay: number gutter + content, mirroring the
       preview's number column + gap. */
    .tiptap-endnotes-editor-overlay .tiptap .tiptap-endnote-item {
      position: relative;
      padding-left: 24px;
      margin: 0 0 4px 0;
    }

    .tiptap-endnotes-editor-overlay .tiptap .tiptap-endnote-item::before {
      content: attr(data-endnote-number);
      position: absolute;
      left: 0;
      top: 0;
      width: 18px;
      font-size: 0.8em;
      vertical-align: super;
    }

    /* Toolbar - positioned at TOP edge of overlay, translated UP.
       1px down so its accent border overlays the endnotes separator line. */
    .tiptap-endnotes-edit-toolbar {
      position: absolute;
      top: 1px;
      /* left/right set inline to extend to page borders */
      transform: translateY(-100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid ${r};
      background: ${Po?"linear-gradient(to top, white, transparent)":"transparent"};
      z-index: 1001;
      will-change: transform;
      transition: transform 0.2s ease-in-out;
    }

    .tiptap-endnotes-edit-label {
      position: relative;
      bottom: -2px;
      background: ${r};
      color: white;
      font-size: 11px;
      padding: 3px 10px;
      font-family: system-ui, sans-serif;
      font-weight: 500;
      border-top-right-radius: 4px;
      border-top-left-radius: 4px;
    }

    .tiptap-endnotes-edit-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px;
    }

    .tiptap-endnotes-edit-close {
      background: transparent;
      border: none;
      color: #6b7280;
      cursor: pointer;
      margin: 0;
      padding: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .tiptap-endnotes-edit-close:hover {
      color: #374151;
    }
  `}function Fo(r=An,e=!0){Po=e;let t=document.getElementById(Tt);if(t){t.textContent=Ot(r);return}let o=document.createElement("style");o.id=Tt,o.textContent=Ot(r),document.head.appendChild(o)}function xo(r){let e=document.getElementById(Tt);e&&(e.textContent=Ot(r))}var So=require("@floating-ui/dom"),No=require("@tiptap/core"),xt=require("@tiptap/pm/model"),Re=require("@tiptap-pro/extension-convert-kit");var Mo=require("@tiptap/core"),Ee=require("@tiptap/pm/state"),ye=require("@tiptap/pm/view"),Ft="footnotes-mask",Pt=new Ee.PluginKey("footnotes-page-mask"),wo=Mo.Extension.create({name:"footnotesPageMask",addProseMirrorPlugins(){return[new Ee.Plugin({key:Pt,state:{init:()=>null,apply:(r,e)=>{let t=r.getMeta(Ft);return t===void 0?e:t}},props:{decorations(r){let e=Pt.getState(r);if(!e)return ye.DecorationSet.empty;let t=[];return r.doc.forEach((o,n)=>{if(o.type.name!=="footnoteItem")return;let i=o.attrs.noteId;if(typeof i!="string")return;if(!e.visibleIds.has(i)){t.push(ye.Decoration.node(n,n+o.nodeSize,{class:"tiptap-footnote-mask-hidden"}));return}let s=e.numbers[i];s!==void 0&&t.push(ye.Decoration.node(n,n+o.nodeSize,{"data-footnote-number":String(s),style:`order: ${s}`}))}),ye.DecorationSet.create(r.doc,t)}},appendTransaction:(r,e,t)=>{let o=Pt.getState(t);if(!o)return null;let n=t.doc.resolve(t.selection.from);if(n.depth>=1){let s=n.node(1),a=s.attrs.noteId;if(s.type.name==="footnoteItem"&&typeof a=="string"&&o.visibleIds.has(a))return null}let i=null;return t.doc.forEach((s,a)=>{let l=s.attrs.noteId;i===null&&s.type.name==="footnoteItem"&&typeof l=="string"&&o.visibleIds.has(l)&&(i=a+1)}),i===null?null:t.tr.setSelection(Ee.TextSelection.near(t.doc.resolve(i)))}})]}});var zn=`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.2427 4.75736L4.75739 13.2426" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.2427 13.2426L4.7574 4.75736" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,j="default",X=class X{constructor(){this.overlay=null;this.editorContainer=null;this.pool=new Z;this.measurementEditor=null;this.measurementContainer=null;this.measurementExtensions=[Re.ConvertKit];this.storyExtensions=[Re.ConvertKit];this.isCollaborative=!1;this.offscreenHost=null;this.currentPageNumber=null;this.currentTarget=null;this.currentOwnerRoot=null;this.onClose=null;this.resizeObserver=null;this.toolbar=null;this.documentDblClickHandler=null;this.onDblClickOutsidePreventClose=null;this.currentZoom=1;this.initialScrollY=0;this.autoUpdateCleanup=null;this.updatePositionFn=null;this.createOverlay()}static getInstance(){return X.instance||(X.instance=new X),X.instance}static destroy(){X.instance&&(X.instance.cleanup(),X.instance=null)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.className="tiptap-footnotes-editor-overlay",this.overlay.style.cssText=`
      position: absolute;
      display: none;
      z-index: 1000;
      background: white;
      box-sizing: border-box;
    `,this.editorContainer=document.createElement("div"),this.editorContainer.className="tiptap-footnotes-editor-container",this.editorContainer.style.cssText=`
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
    `,this.overlay.appendChild(this.editorContainer),document.body.appendChild(this.overlay),this.ensureMeasurementEditor(),this.overlay.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),this.hide()),t.stopPropagation()},{capture:!0});let e=t=>t.stopPropagation();this.overlay.addEventListener("keyup",e,{capture:!0}),this.overlay.addEventListener("keypress",e,{capture:!0}),this.overlay.addEventListener("mousedown",e),this.overlay.addEventListener("click",e)}ensureMeasurementEditor(){var e;this.measurementContainer||(this.measurementContainer=document.createElement("div"),this.measurementContainer.className="tiptap-footnotes-editor-measurement",this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
      `,document.body.appendChild(this.measurementContainer)),(e=this.measurementEditor)==null||e.destroy(),this.measurementEditor=new No.Editor({element:this.measurementContainer,extensions:this.measurementExtensions,content:{type:"doc",content:[{type:"paragraph"}]}})}configure(e){this.pool.destroyAll(),this.storyExtensions=e.storyExtensions.length>0?e.storyExtensions:[Re.ConvertKit],this.measurementExtensions=e.measurementExtensions.length>0?e.measurementExtensions:[Re.ConvertKit],this.isCollaborative=e.isCollaborative,this.ensureMeasurementEditor(),e.offscreenContentWidth>0&&(this.ensureOffscreenHost(e.offscreenContentWidth),this.pool.setOffscreenHost(this.offscreenHost))}ensureOffscreenHost(e){this.offscreenHost||(this.offscreenHost=document.createElement("div"),this.offscreenHost.className="tiptap-footnotes-editor-offscreen",document.body.appendChild(this.offscreenHost)),this.offscreenHost.style.cssText=`
      position: fixed;
      left: -10000px;
      top: 0;
      visibility: hidden;
      pointer-events: none;
      width: ${e}px;
      box-sizing: border-box;
    `}setOffscreenWidth(e){!this.offscreenHost||!(e>0)||this.ensureOffscreenHost(e)}eagerlyCreate(){this.ensureStoryEditor()}ensureStoryEditor(){return this.pool.ensure(j,{extensions:this.storyExtensions,isCollaborative:this.isCollaborative,setupContainer:e=>{e.style.cssText=`
          width: 100%;
        `}})}setPersistentUpdateListener(e){this.pool.setPersistentUpdateListener(j,e)}show(e,t,o){var u,h,m;if(!this.overlay||!this.editorContainer)return;this.currentPageNumber=t,this.currentTarget=e,this.currentOwnerRoot=o.ownerRoot||null,this.currentZoom=(u=o.zoom)!=null?u:1,this.onClose=o.onClose||null,this.onDblClickOutsidePreventClose=o.onDblClickOutsidePreventClose||null;let n=this.ensureStoryEditor();this.ensureStoryItems(o.visibleNoteIds,o.numbers),this.applyMask({visibleIds:new Set(o.visibleNoteIds),numbers:o.numbers}),this.pool.mountInto(this.editorContainer,j);let i=window.getComputedStyle(e),s=this.editorContainer.querySelector(".ProseMirror");s instanceof HTMLElement&&(s.style.fontFamily=i.fontFamily,s.style.fontSize=i.fontSize,s.style.lineHeight=i.lineHeight,s.style.color=i.color),this.overlay.classList.toggle("tiptap-footnotes-with-separator",o.separator!==!1),this.initialScrollY=window.scrollY;let a=e.getBoundingClientRect();this.overlay.style.display="block",this.overlay.style.bottom="auto",this.overlay.style.transform="translateY(-100%)",this.overlay.style.height=`${a.height}px`,this.overlay.style.padding="0",this.editorContainer.style.zoom=String(this.currentZoom);let l=t,d={getBoundingClientRect:()=>{let g=this.getAreaElement(l);return g?g.getBoundingClientRect():{x:0,y:0,top:0,left:0,bottom:0,right:0,width:0,height:0}}},c=()=>{let g=this.getAreaElement(l);if(!this.overlay||!g)return;this.currentTarget=g;let f=g.getBoundingClientRect(),v=window.getComputedStyle(g),E=parseFloat(v.paddingLeft)||0,b=parseFloat(v.paddingRight)||0,F=this.currentZoom,P=f.bottom+window.scrollY;this.overlay.style.left=`${f.left+window.scrollX+E*F}px`,this.overlay.style.top=`${P}px`,this.overlay.style.width=`${f.width-(E+b)*F}px`,this.recomputeOverlayHeight()};this.updatePositionFn=c,c(),this.autoUpdateCleanup=(0,So.autoUpdate)(d,this.overlay,c,{elementResize:!0,layoutShift:!0,ancestorScroll:!0,ancestorResize:!0,animationFrame:!0});let p=(m=(h=o.focusNoteId)!=null?h:o.visibleNoteIds[o.visibleNoteIds.length-1])!=null?m:void 0;setTimeout(()=>{if(p!==void 0){this.focusFootnote(p);return}n.commands.focus("end")},0),this.createToolbar(t),this.setupResizeObserver(),this.setupDocumentDblClickHandler()}applyMask(e){let t=this.pool.getEditor(j);t&&t.view.dispatch(t.state.tr.setMeta(Ft,e))}setupDocumentDblClickHandler(){this.removeDocumentDblClickHandler(),this.documentDblClickHandler=e=>{if(!(!this.overlay||this.overlay.style.display==="none")&&!this.overlay.contains(e.target)){if(this.onDblClickOutsidePreventClose)try{if(this.onDblClickOutsidePreventClose(e))return}catch(t){console.error("[Pages] Error in onDblClickOutsidePreventClose callback:",t)}this.hide()}},document.addEventListener("dblclick",this.documentDblClickHandler)}removeDocumentDblClickHandler(){this.documentDblClickHandler&&(document.removeEventListener("dblclick",this.documentDblClickHandler),this.documentDblClickHandler=null)}createToolbar(e){if(this.removeToolbar(),!this.overlay||!this.currentTarget)return;let t=this.currentZoom,o=window.getComputedStyle(this.currentTarget),n=(parseFloat(o.paddingLeft)||0)*t-1,i=Math.floor((parseFloat(o.paddingRight)||0)*t)-1;this.toolbar=document.createElement("div"),this.toolbar.className="tiptap-footnotes-edit-toolbar",this.toolbar.style.left=`-${n+1}px`,this.toolbar.style.right=`-${i}px`;let s=document.createElement("span");s.className="tiptap-footnotes-edit-label",s.textContent=`Footnotes \u2013 page ${e}`;let a=document.createElement("div");a.className="tiptap-footnotes-edit-actions";let l=document.createElement("button");l.className="tiptap-footnotes-edit-close",l.innerHTML=zn,l.type="button",l.onclick=d=>{d.preventDefault(),d.stopPropagation(),this.hide()},a.appendChild(l),this.toolbar.appendChild(s),this.toolbar.appendChild(a),this.overlay.appendChild(this.toolbar)}removeToolbar(){var e;(e=this.toolbar)==null||e.remove(),this.toolbar=null}setupResizeObserver(){var t;if(!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");e instanceof HTMLElement&&((t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=new ResizeObserver(()=>{this.handleContentResize()}),this.resizeObserver.observe(e))}handleContentResize(){this.recomputeOverlayHeight(),window.scrollTo(0,this.initialScrollY)}recomputeOverlayHeight(){if(!this.overlay||!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");if(!(e instanceof HTMLElement)||!e.lastElementChild)return;let t=e.getBoundingClientRect(),o=t.top;for(let d of e.children){let c=d.getBoundingClientRect().bottom;c>o&&(o=c)}let n=o-t.top,i=this.currentPageNumber!==null?this.getAreaElement(this.currentPageNumber):null,s=i?i.getBoundingClientRect().height:0,a=Math.max(s,n),l=Number.parseFloat(this.overlay.style.height)||0;Math.abs(a-l)>.5&&(this.overlay.style.height=`${a}px`)}hide(){var t;if(!this.overlay||!this.editorContainer)return;let e=this.currentPageNumber;this.updatePositionFn=null,this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),(t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=null,this.removeToolbar(),this.removeDocumentDblClickHandler(),this.applyMask(null),this.pool.unmount(j),this.overlay.style.display="none",this.editorContainer.style.zoom="",e!==null&&this.onClose&&this.onClose(e),this.currentPageNumber=null,this.currentTarget=null,this.currentOwnerRoot=null,this.onClose=null,this.onDblClickOutsidePreventClose=null}getEditor(){return this.pool.getEditor(j)}getStoryNoteIds(){let e=this.pool.getEditor(j);if(!e)return[];let t=[];return e.state.doc.forEach(o=>{let n=o.attrs.noteId;o.type.name==="footnoteItem"&&typeof n=="string"&&t.push(n)}),t}getFootnoteJSONById(e){let t=this.pool.getEditor(j);if(!t)return null;let o=null;return t.state.doc.forEach(n=>{var i;o===null&&n.type.name==="footnoteItem"&&n.attrs.noteId===e&&(o={type:"doc",content:(i=n.content.toJSON())!=null?i:[]})}),o}getFootnoteHTMLById(e){let t=this.getFootnoteJSONById(e);return t?this.normalizeHTML(t):null}setFootnotesContent(e,t){let o=this.pool.getEditor(j);if(!o)return;let n=e.filter(i=>t[i]).map(i=>{var s;return{type:"footnoteItem",attrs:{noteId:i},content:(s=t[i].content)!=null?s:[{type:"paragraph"}]}});o.commands.setContent({type:"doc",content:n})}ensureStoryItems(e,t){var i;let o=new Set(this.getStoryNoteIds()),n=e.filter(s=>!o.has(s)).sort((s,a)=>{var l,d;return((l=t[s])!=null?l:0)-((d=t[a])!=null?d:0)});for(let s of n){let a=(i=t[s])!=null?i:Number.MAX_SAFE_INTEGER,l=this.getStoryNoteIds().filter(d=>{var c;return((c=t[d])!=null?c:0)<a}).length;this.insertFootnoteItem(s,l)}}insertFootnoteItem(e,t){var c;let o=this.pool.getEditor(j);if(!o)return;let n=o.schema.nodes.footnoteItem,i=o.schema.nodes.paragraph;if(!n||!i)return;let s=n.create({noteId:e},i.create()),{doc:a}=o.state;if(a.childCount===1&&((c=a.firstChild)==null?void 0:c.type.name)==="paragraph"&&a.firstChild.content.size===0){o.view.dispatch(o.state.tr.replaceWith(0,a.content.size,s));return}let l=0,d=0;a.forEach((p,u)=>{d<t&&(l=u+p.nodeSize,d+=1)}),o.view.dispatch(o.state.tr.insert(l,s))}cloneFootnote(e,t){let o=this.pool.getEditor(j);if(!o)return;let n=null,i=null;if(o.state.doc.forEach((c,p)=>{if(i===null&&c.type.name==="footnoteItem"&&c.attrs.noteId===e){n=p+c.nodeSize;let u=c.content.toJSON();i=Array.isArray(u)?u:null}}),n===null)return;let s=o.schema.nodes.footnoteItem,a=o.schema.nodes.paragraph;if(!s||!a)return;let l=i?xt.Fragment.fromJSON(o.schema,i):xt.Fragment.from(a.create()),d=s.create({noteId:t},l);o.view.dispatch(o.state.tr.insert(n,d))}removeOrphanItems(e){let t=this.pool.getEditor(j);if(!t)return!1;let o=[];if(t.state.doc.forEach((i,s)=>{let a=i.attrs.noteId;i.type.name==="footnoteItem"&&typeof a=="string"&&!e.has(a)&&o.push({from:s,to:s+i.nodeSize})}),o.length===0)return!1;let n=t.state.tr;for(let i of o.reverse())n=n.delete(i.from,i.to);return t.view.dispatch(n),!0}focusFootnote(e){let t=this.pool.getEditor(j);if(!t)return;let o=null;t.state.doc.forEach((n,i)=>{o===null&&n.type.name==="footnoteItem"&&n.attrs.noteId===e&&(o=i+n.nodeSize-2)}),o!==null&&t.commands.focus(o)}normalizeHTML(e){return!this.measurementEditor||typeof e=="string"&&!e.trim()?"<p></p>":(this.measurementEditor.commands.setContent(e),this.measurementEditor.getHTML())}measureContentHeight(e,t){if(!this.measurementEditor||!this.measurementContainer)return 0;let o=this.measurementContainer.style.cssText;try{this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
        width: ${t}px;
        height: auto;
        padding: 0;
        box-sizing: border-box;
      `,this.measurementEditor.commands.setContent(e);let n=this.measurementContainer.querySelector(".ProseMirror"),i=0;if(n instanceof HTMLElement&&n.lastElementChild){let s=n.getBoundingClientRect();i=n.lastElementChild.getBoundingClientRect().bottom-s.top}return i}finally{this.measurementContainer.style.cssText=o}}updateZoom(e){var t;this.currentZoom=e,this.editorContainer&&(this.editorContainer.style.zoom=String(e)),(t=this.updatePositionFn)==null||t.call(this),this.currentPageNumber!==null&&this.createToolbar(this.currentPageNumber)}isVisible(){var e;return((e=this.overlay)==null?void 0:e.style.display)!=="none"}getCurrentPageNumber(){return this.currentPageNumber}getAreaElement(e){let t=`.tiptap-page-footnotes[data-footnotes-page-number="${e}"]`,o=this.currentOwnerRoot?this.currentOwnerRoot.querySelector(t):document.querySelector(t);return o instanceof HTMLElement?o:null}cleanup(){var e,t,o,n;this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),this.removeDocumentDblClickHandler(),this.pool.destroyAll(),(e=this.offscreenHost)==null||e.remove(),this.offscreenHost=null,(t=this.measurementEditor)==null||t.destroy(),this.measurementEditor=null,(o=this.measurementContainer)==null||o.remove(),this.measurementContainer=null,(n=this.overlay)==null||n.remove(),this.overlay=null,this.editorContainer=null,this.currentOwnerRoot=null}};X.instance=null;var D=X,Mt="tiptap-footnotes-editor-overlay-styles",$n="#6366f1",Lo=!0;function wt(r){return`
    .tiptap-footnotes-editor-overlay .tiptap {
      outline: none;
      min-height: 1em;
      padding: 0;
      margin: 0;
    }

    .tiptap-footnotes-editor-overlay .tiptap p {
      margin: 0;
      padding: 0;
    }

    .tiptap-footnotes-editor-overlay .tiptap:focus {
      outline: none;
    }

    .tiptap-footnotes-editor-overlay .ProseMirror {
      padding: 0 !important;
      margin: 0 !important;
      caret-color: ${r};
      /* Font metrics are inherited from the page's footnotes area (copied
         onto the container in show()) so preview and editor never drift. */
      /* Flex column so visible items can be sorted by footnote number via
         the mask plugin's order decoration. */
      display: flex;
      flex-direction: column;
    }

    /* Word-style separator rule, matching the rendered preview's geometry. */
    .tiptap-footnotes-with-separator .ProseMirror::before {
      content: '';
      order: 0;
      width: 33%;
      border-top: 1px solid #444;
      margin: 4px 0 8px 0;
    }

    /* Hidden (off-page) footnotes while the overlay is open */
    .tiptap-footnotes-editor-overlay .tiptap .tiptap-footnote-mask-hidden {
      display: none;
    }

    /* Footnote rows inside the overlay: number gutter + content,
       mirroring the preview's 18px number column + 6px gap. */
    .tiptap-footnotes-editor-overlay .tiptap .tiptap-footnote-item {
      position: relative;
      padding-left: 24px;
      margin: 0 0 4px 0;
    }

    .tiptap-footnotes-editor-overlay .tiptap .tiptap-footnote-item::before {
      content: attr(data-footnote-number);
      position: absolute;
      left: 0;
      top: 0;
      width: 18px;
      font-size: 0.8em;
      vertical-align: super;
    }

    /* Toolbar - positioned at TOP edge of overlay, translated UP */
    .tiptap-footnotes-edit-toolbar {
      position: absolute;
      top: 0px;
      /* left/right set inline to extend to page borders */
      transform: translateY(-100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid ${r};
      background: ${Lo?"linear-gradient(to top, white, transparent)":"transparent"};
      z-index: 1001;
      will-change: transform;
      transition: transform 0.2s ease-in-out;
    }

    .tiptap-footnotes-edit-label {
      position: relative;
      bottom: -2px;
      background: ${r};
      color: white;
      font-size: 11px;
      padding: 3px 10px;
      font-family: system-ui, sans-serif;
      font-weight: 500;
      border-top-right-radius: 4px;
      border-top-left-radius: 4px;
    }

    .tiptap-footnotes-edit-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px;
    }

    .tiptap-footnotes-edit-close {
      background: transparent;
      border: none;
      color: #6b7280;
      cursor: pointer;
      margin: 0;
      padding: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .tiptap-footnotes-edit-close:hover {
      color: #374151;
    }
  `}function Ro(r=$n,e=!0){Lo=e;let t=document.getElementById(Mt);if(t){t.textContent=wt(r);return}let o=document.createElement("style");o.id=Mt,o.textContent=wt(r),document.head.appendChild(o)}function ko(r){let e=document.getElementById(Mt);e&&(e.textContent=wt(r))}var Io=require("@floating-ui/dom"),Do=require("@tiptap/core"),St=require("@tiptap-pro/extension-convert-kit");var Bn=`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.2427 4.75736L4.75739 13.2426" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.2427 13.2426L4.7574 4.75736" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,Q=class Q{constructor(){this.overlay=null;this.editorContainer=null;this.pool=new Z;this.measurementEditor=null;this.measurementContainer=null;this.measurementExtensions=[St.ConvertKit];this.extensionsResolver=()=>this.measurementExtensions;this.isCollaborative=!1;this.offscreenHost=null;this.currentPageNumber=null;this.currentTarget=null;this.currentOwnerRoot=null;this.onContentChange=null;this.onClose=null;this.onHeightChange=null;this.resizeObserver=null;this.resizeDebounceTimer=null;this.toolbar=null;this.documentDblClickHandler=null;this.onDblClickOutsidePreventClose=null;this.currentFooterType="default";this.currentZoom=1;this.minContentHeight=0;this.initialScrollY=0;this.autoUpdateCleanup=null;this.updatePositionFn=null;this.createOverlay()}static getInstance(){return Q.instance||(Q.instance=new Q),Q.instance}static destroy(){Q.instance&&(Q.instance.cleanup(),Q.instance=null)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.className="tiptap-footer-editor-overlay",this.overlay.style.cssText=`
      position: absolute;
      display: none;
      z-index: 1000;
      background: white;
      box-sizing: border-box;
    `,this.editorContainer=document.createElement("div"),this.editorContainer.className="tiptap-footer-editor-container",this.editorContainer.style.cssText=`
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
    `,this.overlay.appendChild(this.editorContainer),document.body.appendChild(this.overlay),this.ensureMeasurementEditor(),this.overlay.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),this.hide()),t.stopPropagation()},{capture:!0});let e=t=>t.stopPropagation();this.overlay.addEventListener("keyup",e,{capture:!0}),this.overlay.addEventListener("keypress",e,{capture:!0}),this.overlay.addEventListener("mousedown",e),this.overlay.addEventListener("click",e)}ensureMeasurementEditor(){var e;this.measurementContainer||(this.measurementContainer=document.createElement("div"),this.measurementContainer.className="tiptap-footer-editor-measurement",this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
      `,document.body.appendChild(this.measurementContainer)),(e=this.measurementEditor)==null||e.destroy(),this.measurementEditor=new Do.Editor({element:this.measurementContainer,extensions:this.measurementExtensions,content:{type:"doc",content:[{type:"paragraph"}]}})}configure(e){this.pool.destroyAll(),this.measurementExtensions=e.measurementExtensions.length>0?e.measurementExtensions:[St.ConvertKit],this.extensionsResolver=e.extensionsResolver,this.isCollaborative=e.isCollaborative,this.ensureMeasurementEditor(),e.isCollaborative&&typeof e.offscreenContentWidth=="number"&&e.offscreenContentWidth>0?(this.ensureOffscreenHost(e.offscreenContentWidth),this.pool.setOffscreenHost(this.offscreenHost)):(this.pool.setOffscreenHost(null),this.removeOffscreenHost())}ensureOffscreenHost(e){this.offscreenHost||(this.offscreenHost=document.createElement("div"),this.offscreenHost.className="tiptap-footer-editor-offscreen",document.body.appendChild(this.offscreenHost)),this.offscreenHost.style.cssText=`
      position: fixed;
      left: -10000px;
      top: 0;
      visibility: hidden;
      pointer-events: none;
      width: ${e}px;
      box-sizing: border-box;
    `}removeOffscreenHost(){var e;(e=this.offscreenHost)==null||e.remove(),this.offscreenHost=null}setOffscreenWidth(e){!this.offscreenHost||!(e>0)||this.ensureOffscreenHost(e)}show(e,t,o,n={}){var m,g;if(!this.overlay||!this.editorContainer)return;let i=n.footerType||"default";this.currentPageNumber=t,this.currentTarget=e,this.currentOwnerRoot=n.ownerRoot||null,this.currentFooterType=i,this.currentZoom=(m=n.zoom)!=null?m:1,this.onContentChange=n.onContentChange||null,this.onClose=n.onClose||null,this.onHeightChange=n.onHeightChange||null,this.onDblClickOutsidePreventClose=n.onDblClickOutsidePreventClose||null;let s=this.ensureAndMountSubType(i,o);if(!s)return;this.initialScrollY=window.scrollY;let a=e.getBoundingClientRect(),l=window.getComputedStyle(e),d=parseFloat(l.paddingBottom)||0,c=a.height-d*this.currentZoom;this.minContentHeight=(g=n.baseMinHeight)!=null?g:c/this.currentZoom,this.overlay.style.display="block",this.overlay.style.bottom="auto",this.overlay.style.transform="translateY(-100%)",this.overlay.style.height=`${c}px`,this.overlay.style.padding="0",this.editorContainer.style.zoom=String(this.currentZoom);let p=t,u={getBoundingClientRect:()=>{let f=this.getFooterElement(p);return f?f.getBoundingClientRect():{x:0,y:0,top:0,left:0,bottom:0,right:0,width:0,height:0}}},h=()=>{let f=this.getFooterElement(p);if(!this.overlay||!f)return;this.currentTarget=f;let v=f.getBoundingClientRect(),E=window.getComputedStyle(f),b=parseFloat(E.paddingLeft)||0,F=parseFloat(E.paddingRight)||0,P=parseFloat(E.paddingBottom)||0,H=this.currentZoom,y=v.bottom-P*H+window.scrollY;this.overlay.style.left=`${v.left+window.scrollX+b*H}px`,this.overlay.style.top=`${y}px`,this.overlay.style.width=`${v.width-(b+F)*H}px`};this.updatePositionFn=h,h(),this.autoUpdateCleanup=(0,Io.autoUpdate)(u,this.overlay,h,{elementResize:!0,layoutShift:!0,ancestorScroll:!0,ancestorResize:!0,animationFrame:!0}),this.isCollaborative||s.commands.setContent(o),setTimeout(()=>{var f;(f=this.pool.getEditor(this.currentFooterType))==null||f.commands.focus("end")},0),this.createToolbar(t),this.setupResizeObserver(),this.setupDocumentDblClickHandler()}ensureAndMountSubType(e,t){if(!this.editorContainer)return null;let o=this.ensureSubType(e,t);return this.pool.mountInto(this.editorContainer,e),this.pool.setUpdateListener(e,()=>{var n;(n=this.onContentChange)==null||n.call(this)}),o}ensureSubType(e,t){return this.pool.ensure(e,{extensions:this.extensionsResolver(e),isCollaborative:this.isCollaborative,initialContent:t,setupContainer:o=>{o.style.cssText=`
          width: 100%;
        `}})}eagerlyCreateAllSubTypes(){let e=["default","first","odd","even"];for(let t of e)this.ensureSubType(t)}setPersistentUpdateListener(e,t){this.pool.setPersistentUpdateListener(e,t)}setPersistentHeightListener(e,t){this.pool.setPersistentHeightListener(e,t)}getLastContentHeight(e){return this.pool.getLastContentHeight(e)}setupDocumentDblClickHandler(){this.removeDocumentDblClickHandler(),this.documentDblClickHandler=e=>{if(!(!this.overlay||this.overlay.style.display==="none")&&!this.overlay.contains(e.target)){if(this.onDblClickOutsidePreventClose)try{if(this.onDblClickOutsidePreventClose(e))return}catch(t){console.error("[Pages] Error in onDblClickOutsidePreventClose callback:",t)}this.hide()}},document.addEventListener("dblclick",this.documentDblClickHandler)}removeDocumentDblClickHandler(){this.documentDblClickHandler&&(document.removeEventListener("dblclick",this.documentDblClickHandler),this.documentDblClickHandler=null)}createToolbar(e){if(this.removeToolbar(),!this.overlay||!this.currentTarget)return;let t=this.currentZoom,o=window.getComputedStyle(this.currentTarget),n=(parseFloat(o.paddingLeft)||0)*t-1,i=Math.floor((parseFloat(o.paddingRight)||0)*t)-1;this.toolbar=document.createElement("div"),this.toolbar.className="tiptap-footer-edit-toolbar",this.toolbar.style.left=`-${n+1}px`,this.toolbar.style.right=`-${i}px`;let s=document.createElement("span");s.className="tiptap-footer-edit-label",s.textContent=this.getFooterLabel(e,this.currentFooterType);let a=document.createElement("div");a.className="tiptap-footer-edit-actions";let l=document.createElement("button");l.className="tiptap-footer-edit-close",l.innerHTML=Bn,l.type="button",l.onclick=d=>{d.preventDefault(),d.stopPropagation(),this.hide()},a.appendChild(l),this.toolbar.appendChild(s),this.toolbar.appendChild(a),this.overlay.appendChild(this.toolbar)}removeToolbar(){var e;(e=this.toolbar)==null||e.remove(),this.toolbar=null}getFooterLabel(e,t){switch(t){case"first":return"First page footer";case"odd":return"Odd pages footer";case"even":return"Even pages footer";default:{let o=["th","st","nd","rd"],n=e%100;return`${e}${o[(n-20)%10]||o[n]||o[0]} page footer`}}}setupResizeObserver(){var t;if(!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");e&&((t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=new ResizeObserver(()=>{this.debouncedHeightChange()}),this.resizeObserver.observe(e))}debouncedHeightChange(){var m,g;if(!this.overlay||!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");if(!e||!e.lastElementChild)return;let t=e.getBoundingClientRect(),i=(e.lastElementChild.getBoundingClientRect().bottom-t.top)/this.currentZoom,s=(m=this.currentTarget)==null?void 0:m.getBoundingClientRect(),a=((g=s==null?void 0:s.height)!=null?g:0)/this.currentZoom,l=this.currentTarget?window.getComputedStyle(this.currentTarget):null,d=l&&parseFloat(l.paddingTop)||0,c=l&&parseFloat(l.paddingBottom)||0,p=d+c,u=Math.max(0,a-p),h=Math.max(this.minContentHeight,u,i)*this.currentZoom;this.overlay.style.height=`${h}px`,window.scrollTo(0,this.initialScrollY),this.onHeightChange&&this.onHeightChange(i)}hide(){var n;if(!this.overlay||!this.editorContainer)return;let e=this.currentPageNumber,t=this.editorContainer.querySelector(".ProseMirror"),o=0;if(t!=null&&t.lastElementChild){let i=t.getBoundingClientRect();o=(t.lastElementChild.getBoundingClientRect().bottom-i.top)/this.currentZoom}this.updatePositionFn=null,this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),(n=this.resizeObserver)==null||n.disconnect(),this.resizeObserver=null,this.resizeDebounceTimer&&(window.clearTimeout(this.resizeDebounceTimer),this.resizeDebounceTimer=null),this.removeToolbar(),this.removeDocumentDblClickHandler(),this.pool.setUpdateListener(this.currentFooterType,null),this.pool.unmount(this.currentFooterType),this.overlay.style.display="none",this.editorContainer.style.zoom="",e!==null&&this.onClose&&this.onClose(e,o),this.currentPageNumber=null,this.currentTarget=null,this.currentOwnerRoot=null,this.onContentChange=null,this.onClose=null,this.onHeightChange=null,this.onDblClickOutsidePreventClose=null}getHTML(){var e;return((e=this.pool.getEditor(this.currentFooterType))==null?void 0:e.getHTML())||""}getJSON(){var e;return((e=this.pool.getEditor(this.currentFooterType))==null?void 0:e.getJSON())||{type:"doc",content:[]}}normalizeHTML(e){return!this.measurementEditor||typeof e=="string"&&!e.trim()?"<p></p>":(this.measurementEditor.commands.setContent(e),this.measurementEditor.getHTML())}normalize(e){return this.measurementEditor?typeof e=="string"&&!e.trim()?{html:"<p></p>",json:{type:"doc",content:[{type:"paragraph"}]}}:(this.measurementEditor.commands.setContent(e),{html:this.measurementEditor.getHTML(),json:this.measurementEditor.getJSON()}):{html:"<p></p>",json:{type:"doc",content:[{type:"paragraph"}]}}}updateZoom(e){var t;this.currentZoom=e,this.editorContainer&&(this.editorContainer.style.zoom=String(e)),(t=this.updatePositionFn)==null||t.call(this),this.currentPageNumber!==null&&this.createToolbar(this.currentPageNumber)}isVisible(){var e;return((e=this.overlay)==null?void 0:e.style.display)!=="none"}getCurrentPageNumber(){return this.currentPageNumber}getCurrentTarget(){return this.currentTarget}getEditor(){return this.pool.getEditor(this.currentFooterType)}getEditorForSubType(e){return this.pool.getEditor(e)}measureContentHeight(e,t){if(!this.measurementEditor||!this.measurementContainer)return 0;let o=this.measurementContainer.style.cssText;try{this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
        width: ${t}px;
        height: auto;
        padding: 0;
        box-sizing: border-box;
      `,this.measurementEditor.commands.setContent(e);let n=this.measurementContainer.querySelector(".ProseMirror"),i=0;if(n!=null&&n.lastElementChild){let s=n.getBoundingClientRect();i=n.lastElementChild.getBoundingClientRect().bottom-s.top}return i}finally{this.measurementContainer.style.cssText=o}}getFooterElement(e){let t=`.tiptap-page-footer[data-footer-page-number="${e}"]`,o=this.currentOwnerRoot?this.currentOwnerRoot.querySelector(t):document.querySelector(t);return o instanceof HTMLElement?o:null}cleanup(){var e,t,o;this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),this.removeDocumentDblClickHandler(),this.pool.destroyAll(),this.removeOffscreenHost(),(e=this.measurementEditor)==null||e.destroy(),this.measurementEditor=null,(t=this.measurementContainer)==null||t.remove(),this.measurementContainer=null,(o=this.overlay)==null||o.remove(),this.overlay=null,this.editorContainer=null,this.currentOwnerRoot=null}};Q.instance=null;var x=Q,Nt="tiptap-footer-editor-overlay-styles",Jn="#6366f1",Ao=!0;function Lt(r){return`
    .tiptap-footer-editor-overlay {
      /* position: absolute is set inline */
    }

    .tiptap-footer-editor-overlay .tiptap-footer-editor-container {
      /* Absolute positioning at bottom - content grows upward naturally */
    }

    .tiptap-footer-editor-overlay .tiptap {
      outline: none;
      min-height: 1em;
      padding: 0;
      margin: 0;
    }

    .tiptap-footer-editor-overlay .tiptap p {
      margin: 0;
      padding: 0;
    }

    .tiptap-footer-editor-overlay .tiptap:focus {
      outline: none;
    }

    .tiptap-footer-editor-overlay .ProseMirror {
      padding: 0 !important;
      margin: 0 !important;
      caret-color: ${r};
    }

    /* Toolbar - positioned at TOP edge of overlay, translated UP */
    .tiptap-footer-edit-toolbar {
      position: absolute;
      top: 0px;
      /* left/right set inline to extend to page borders */
      transform: translateY(-100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid ${r};
      background: ${Ao?"linear-gradient(to top, white, transparent)":"transparent"};
      z-index: 1001;
      will-change: transform;
      transition: transform 0.2s ease-in-out;
    }

    /* Label on the left - border radius at top for footer */
    .tiptap-footer-edit-label {
      position: relative;
      bottom: -2px;
      background: ${r};
      color: white;
      font-size: 11px;
      padding: 3px 10px;
      font-family: system-ui, sans-serif;
      font-weight: 500;
      border-top-right-radius: 4px;
      border-top-left-radius: 4px;
    }

    /* Actions container on the right */
    .tiptap-footer-edit-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px;
    }

    /* Close button */
    .tiptap-footer-edit-close {
      background: transparent;
      border: none;
      color: #6b7280;
      cursor: pointer;
      margin: 0;
      padding: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .tiptap-footer-edit-close:hover {
      color: #374151;
    }
  `}function zo(r=Jn,e=!0){Ao=e;let t=document.getElementById(Nt);if(t){t.textContent=Lt(r);return}let o=document.createElement("style");o.id=Nt,o.textContent=Lt(r),document.head.appendChild(o)}function Rt(r){let e=document.getElementById(Nt);e&&(e.textContent=Lt(r))}var $o=require("@floating-ui/dom"),Bo=require("@tiptap/core"),kt=require("@tiptap-pro/extension-convert-kit");var jn=`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.2427 4.75736L4.75739 13.2426" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.2427 13.2426L4.7574 4.75736" stroke="#0F1214" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,ee=class ee{constructor(){this.overlay=null;this.editorContainer=null;this.pool=new Z;this.measurementEditor=null;this.measurementContainer=null;this.measurementExtensions=[kt.ConvertKit];this.extensionsResolver=()=>this.measurementExtensions;this.isCollaborative=!1;this.offscreenHost=null;this.currentPageNumber=null;this.currentTarget=null;this.currentOwnerRoot=null;this.onContentChange=null;this.onClose=null;this.onHeightChange=null;this.resizeObserver=null;this.resizeDebounceTimer=null;this.toolbar=null;this.documentDblClickHandler=null;this.onDblClickOutsidePreventClose=null;this.currentHeaderType="default";this.currentZoom=1;this.minContentHeight=0;this.initialScrollY=0;this.autoUpdateCleanup=null;this.updatePositionFn=null;this.createOverlay()}static getInstance(){return ee.instance||(ee.instance=new ee),ee.instance}static destroy(){ee.instance&&(ee.instance.cleanup(),ee.instance=null)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.className="tiptap-header-editor-overlay",this.overlay.style.cssText=`
      position: absolute;
      display: none;
      z-index: 1000;
      background: white;
      box-sizing: border-box;
    `,this.editorContainer=document.createElement("div"),this.editorContainer.className="tiptap-header-editor-container",this.overlay.appendChild(this.editorContainer),document.body.appendChild(this.overlay),this.ensureMeasurementEditor(),this.overlay.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),this.hide()),t.stopPropagation()},{capture:!0});let e=t=>t.stopPropagation();this.overlay.addEventListener("keyup",e,{capture:!0}),this.overlay.addEventListener("keypress",e,{capture:!0}),this.overlay.addEventListener("mousedown",e),this.overlay.addEventListener("click",e)}ensureMeasurementEditor(){var e;this.measurementContainer||(this.measurementContainer=document.createElement("div"),this.measurementContainer.className="tiptap-header-editor-measurement",this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
      `,document.body.appendChild(this.measurementContainer)),(e=this.measurementEditor)==null||e.destroy(),this.measurementEditor=new Bo.Editor({element:this.measurementContainer,extensions:this.measurementExtensions,content:{type:"doc",content:[{type:"paragraph"}]}})}configure(e){this.pool.destroyAll(),this.measurementExtensions=e.measurementExtensions.length>0?e.measurementExtensions:[kt.ConvertKit],this.extensionsResolver=e.extensionsResolver,this.isCollaborative=e.isCollaborative,this.ensureMeasurementEditor(),e.isCollaborative&&typeof e.offscreenContentWidth=="number"&&e.offscreenContentWidth>0?(this.ensureOffscreenHost(e.offscreenContentWidth),this.pool.setOffscreenHost(this.offscreenHost)):(this.pool.setOffscreenHost(null),this.removeOffscreenHost())}ensureOffscreenHost(e){this.offscreenHost||(this.offscreenHost=document.createElement("div"),this.offscreenHost.className="tiptap-header-editor-offscreen",document.body.appendChild(this.offscreenHost)),this.offscreenHost.style.cssText=`
      position: fixed;
      left: -10000px;
      top: 0;
      visibility: hidden;
      pointer-events: none;
      width: ${e}px;
      box-sizing: border-box;
    `}removeOffscreenHost(){var e;(e=this.offscreenHost)==null||e.remove(),this.offscreenHost=null}setOffscreenWidth(e){!this.offscreenHost||!(e>0)||this.ensureOffscreenHost(e)}show(e,t,o,n={}){var m,g;if(!this.overlay||!this.editorContainer)return;let i=n.headerType||"default";this.currentPageNumber=t,this.currentTarget=e,this.currentOwnerRoot=n.ownerRoot||null,this.currentHeaderType=i,this.currentZoom=(m=n.zoom)!=null?m:1,this.onContentChange=n.onContentChange||null,this.onClose=n.onClose||null,this.onHeightChange=n.onHeightChange||null,this.onDblClickOutsidePreventClose=n.onDblClickOutsidePreventClose||null;let s=this.ensureAndMountSubType(i,o);if(!s)return;this.initialScrollY=window.scrollY;let a=e.getBoundingClientRect(),l=window.getComputedStyle(e),d=parseFloat(l.paddingTop)||0,c=a.height-d*this.currentZoom;this.minContentHeight=(g=n.baseMinHeight)!=null?g:c/this.currentZoom,this.overlay.style.display="block",this.overlay.style.height=`${c}px`,this.overlay.style.padding="0",this.editorContainer.style.zoom=String(this.currentZoom);let p=t,u={getBoundingClientRect:()=>{let f=this.getHeaderElement(p);return f?f.getBoundingClientRect():{x:0,y:0,top:0,left:0,bottom:0,right:0,width:0,height:0}}},h=()=>{let f=this.getHeaderElement(p);if(!this.overlay||!f)return;this.currentTarget=f;let v=f.getBoundingClientRect(),E=window.getComputedStyle(f),b=parseFloat(E.paddingLeft)||0,F=parseFloat(E.paddingRight)||0,P=parseFloat(E.paddingTop)||0,H=this.currentZoom;this.overlay.style.left=`${v.left+window.scrollX+b*H}px`,this.overlay.style.top=`${v.top+window.scrollY+P*H}px`,this.overlay.style.width=`${v.width-(b+F)*H}px`};this.updatePositionFn=h,h(),this.autoUpdateCleanup=(0,$o.autoUpdate)(u,this.overlay,h,{elementResize:!0,layoutShift:!0,ancestorScroll:!0,ancestorResize:!0,animationFrame:!0}),this.isCollaborative||s.commands.setContent(o),setTimeout(()=>{var f;(f=this.pool.getEditor(this.currentHeaderType))==null||f.commands.focus("end")},0),this.createToolbar(t),this.setupResizeObserver(),this.setupDocumentDblClickHandler()}ensureAndMountSubType(e,t){if(!this.editorContainer)return null;let o=this.ensureSubType(e,t);return this.pool.mountInto(this.editorContainer,e),this.pool.setUpdateListener(e,()=>{var n;(n=this.onContentChange)==null||n.call(this)}),o}ensureSubType(e,t){return this.pool.ensure(e,{extensions:this.extensionsResolver(e),isCollaborative:this.isCollaborative,initialContent:t,setupContainer:o=>{o.style.cssText=`
          width: 100%;
          min-height: 100%;
        `}})}eagerlyCreateAllSubTypes(){let e=["default","first","odd","even"];for(let t of e)this.ensureSubType(t)}setPersistentUpdateListener(e,t){this.pool.setPersistentUpdateListener(e,t)}setPersistentHeightListener(e,t){this.pool.setPersistentHeightListener(e,t)}getLastContentHeight(e){return this.pool.getLastContentHeight(e)}setupDocumentDblClickHandler(){this.removeDocumentDblClickHandler(),this.documentDblClickHandler=e=>{if(!(!this.overlay||this.overlay.style.display==="none")&&!this.overlay.contains(e.target)){if(this.onDblClickOutsidePreventClose)try{if(this.onDblClickOutsidePreventClose(e))return}catch(t){console.error("[Pages] Error in onDblClickOutsidePreventClose callback:",t)}this.hide()}},document.addEventListener("dblclick",this.documentDblClickHandler)}removeDocumentDblClickHandler(){this.documentDblClickHandler&&(document.removeEventListener("dblclick",this.documentDblClickHandler),this.documentDblClickHandler=null)}createToolbar(e){if(this.removeToolbar(),!this.overlay||!this.currentTarget)return;let t=this.currentZoom,o=window.getComputedStyle(this.currentTarget),n=(parseFloat(o.paddingLeft)||0)*t-1,i=Math.floor((parseFloat(o.paddingRight)||0)*t)-1;this.toolbar=document.createElement("div"),this.toolbar.className="tiptap-header-edit-toolbar",this.toolbar.style.left=`-${n+1}px`,this.toolbar.style.right=`-${i}px`;let s=document.createElement("span");s.className="tiptap-header-edit-label",s.textContent=this.getHeaderLabel(e,this.currentHeaderType);let a=document.createElement("div");a.className="tiptap-header-edit-actions";let l=document.createElement("button");l.className="tiptap-header-edit-close",l.innerHTML=jn,l.type="button",l.onclick=d=>{d.preventDefault(),d.stopPropagation(),this.hide()},a.appendChild(l),this.toolbar.appendChild(s),this.toolbar.appendChild(a),this.overlay.appendChild(this.toolbar)}removeToolbar(){var e;(e=this.toolbar)==null||e.remove(),this.toolbar=null}getHeaderLabel(e,t){switch(t){case"first":return"First page header";case"odd":return"Odd pages header";case"even":return"Even pages header";default:{let o=["th","st","nd","rd"],n=e%100;return`${e}${o[(n-20)%10]||o[n]||o[0]} page header`}}}setupResizeObserver(){var t;if(!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");e&&((t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=new ResizeObserver(()=>{this.debouncedHeightChange()}),this.resizeObserver.observe(e))}debouncedHeightChange(){var m,g;if(!this.overlay||!this.editorContainer)return;let e=this.editorContainer.querySelector(".ProseMirror");if(!e||!e.lastElementChild)return;let t=e.getBoundingClientRect(),i=(e.lastElementChild.getBoundingClientRect().bottom-t.top)/this.currentZoom,s=(m=this.currentTarget)==null?void 0:m.getBoundingClientRect(),a=((g=s==null?void 0:s.height)!=null?g:0)/this.currentZoom,l=this.currentTarget?window.getComputedStyle(this.currentTarget):null,d=l&&parseFloat(l.paddingTop)||0,c=l&&parseFloat(l.paddingBottom)||0,p=d+c,u=Math.max(0,a-p),h=Math.max(this.minContentHeight,u,i)*this.currentZoom;this.overlay.style.height=`${h}px`,window.scrollTo(0,this.initialScrollY),this.onHeightChange&&this.onHeightChange(i)}hide(){var n;if(!this.overlay||!this.editorContainer)return;let e=this.currentPageNumber,t=this.editorContainer.querySelector(".ProseMirror"),o=0;if(t!=null&&t.lastElementChild){let i=t.getBoundingClientRect();o=(t.lastElementChild.getBoundingClientRect().bottom-i.top)/this.currentZoom}this.updatePositionFn=null,this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),(n=this.resizeObserver)==null||n.disconnect(),this.resizeObserver=null,this.resizeDebounceTimer&&(window.clearTimeout(this.resizeDebounceTimer),this.resizeDebounceTimer=null),this.removeToolbar(),this.removeDocumentDblClickHandler(),this.pool.setUpdateListener(this.currentHeaderType,null),this.pool.unmount(this.currentHeaderType),this.overlay.style.display="none",this.editorContainer.style.zoom="",e!==null&&this.onClose&&this.onClose(e,o),this.currentPageNumber=null,this.currentTarget=null,this.currentOwnerRoot=null,this.onContentChange=null,this.onClose=null,this.onHeightChange=null,this.onDblClickOutsidePreventClose=null}getHTML(){var e;return((e=this.pool.getEditor(this.currentHeaderType))==null?void 0:e.getHTML())||""}getJSON(){var e;return((e=this.pool.getEditor(this.currentHeaderType))==null?void 0:e.getJSON())||{type:"doc",content:[]}}normalizeHTML(e){return!this.measurementEditor||typeof e=="string"&&!e.trim()?"<p></p>":(this.measurementEditor.commands.setContent(e),this.measurementEditor.getHTML())}normalize(e){return this.measurementEditor?typeof e=="string"&&!e.trim()?{html:"<p></p>",json:{type:"doc",content:[{type:"paragraph"}]}}:(this.measurementEditor.commands.setContent(e),{html:this.measurementEditor.getHTML(),json:this.measurementEditor.getJSON()}):{html:"<p></p>",json:{type:"doc",content:[{type:"paragraph"}]}}}updateZoom(e){var t;this.currentZoom=e,this.editorContainer&&(this.editorContainer.style.zoom=String(e)),(t=this.updatePositionFn)==null||t.call(this),this.currentPageNumber!==null&&this.createToolbar(this.currentPageNumber)}isVisible(){var e;return((e=this.overlay)==null?void 0:e.style.display)!=="none"}getCurrentPageNumber(){return this.currentPageNumber}getCurrentTarget(){return this.currentTarget}getEditor(){return this.pool.getEditor(this.currentHeaderType)}getEditorForSubType(e){return this.pool.getEditor(e)}measureContentHeight(e,t){if(!this.measurementEditor||!this.measurementContainer)return 0;let o=this.measurementContainer.style.cssText;try{this.measurementContainer.style.cssText=`
        position: absolute;
        left: -10000px;
        top: 0;
        visibility: hidden;
        pointer-events: none;
        width: ${t}px;
        height: auto;
        padding: 0;
        box-sizing: border-box;
      `,this.measurementEditor.commands.setContent(e);let n=this.measurementContainer.querySelector(".ProseMirror"),i=0;if(n!=null&&n.lastElementChild){let s=n.getBoundingClientRect();i=n.lastElementChild.getBoundingClientRect().bottom-s.top}return i}finally{this.measurementContainer.style.cssText=o}}getHeaderElement(e){let t=`.tiptap-page-header[data-header-page-number="${e}"]`,o=this.currentOwnerRoot?this.currentOwnerRoot.querySelector(t):document.querySelector(t);return o instanceof HTMLElement?o:null}cleanup(){var e,t,o;this.autoUpdateCleanup&&(this.autoUpdateCleanup(),this.autoUpdateCleanup=null),this.removeDocumentDblClickHandler(),this.pool.destroyAll(),this.removeOffscreenHost(),(e=this.measurementEditor)==null||e.destroy(),this.measurementEditor=null,(t=this.measurementContainer)==null||t.remove(),this.measurementContainer=null,(o=this.overlay)==null||o.remove(),this.overlay=null,this.editorContainer=null,this.currentOwnerRoot=null}};ee.instance=null;var M=ee,It="tiptap-header-editor-overlay-styles",_n="#6366f1",Jo=!0;function Dt(r){return`
    .tiptap-header-editor-overlay {
      /* position: absolute is set inline */
    }

    .tiptap-header-editor-overlay .tiptap-header-editor-container {
      width: 100%;
      min-height: 100%;
    }

    .tiptap-header-editor-overlay .tiptap {
      outline: none;
      min-height: 1em;
      padding: 0;
      margin: 0;
    }

    .tiptap-header-editor-overlay .tiptap p {
      margin: 0;
      padding: 0;
    }

    .tiptap-header-editor-overlay .tiptap:focus {
      outline: none;
    }

    .tiptap-header-editor-overlay .ProseMirror {
      padding: 0 !important;
      margin: 0 !important;
      caret-color: ${r};
    }

    /* Toolbar - positioned at bottom edge of overlay, translated down */
    .tiptap-header-edit-toolbar {
      position: absolute;
      bottom: 0px;
      /* left/right set inline to extend to page borders */
      transform: translateY(100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 2px solid ${r};
      background: ${Jo?"linear-gradient(to bottom, white, transparent)":"transparent"};
      z-index: 1001;
    }

    /* Label on the left */
    .tiptap-header-edit-label {
      position: relative;
      top: -2px;
      background: ${r};
      color: white;
      font-size: 11px;
      padding: 3px 10px;
      font-family: system-ui, sans-serif;
      font-weight: 500;
      border-bottom-right-radius: 4px;
      border-bottom-left-radius: 4px;
    }

    /* Actions container on the right */
    .tiptap-header-edit-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px;
    }

    /* Close button */
    .tiptap-header-edit-close {
      background: transparent;
      border: none;
      color: #6b7280;
      cursor: pointer;
      margin: 0;
      padding: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .tiptap-header-edit-close:hover {
      color: #374151;
    }
  `}function jo(r=_n,e=!0){Jo=e;let t=document.getElementById(It);if(t){t.textContent=Dt(r);return}let o=document.createElement("style");o.id=It,o.textContent=Dt(r),document.head.appendChild(o)}function At(r){let e=document.getElementById(It);e&&(e.textContent=Dt(r))}function Ce(r,e){return r===1&&e.differentFirstPage?"first":e.differentOddEven?r%2===1?"odd":"even":"default"}function He(r,e){return r===1&&e.differentFirstPageFooter?"first":e.differentOddEvenFooter?r%2===1?"odd":"even":"default"}var I=[];var at=0,ke=null,_o=2e3;function Go(r,e){let t=Date.now();if(t<at&&ke!=null)return{stop:!0,stablePageCount:ke,shouldWarn:!1};if(I.length>0){let n=I[I.length-1];t-n.timestamp>2e3&&(I.length=0)}let o=I[I.length-1];if(o&&o.pageCount===r?(o.gap=e,o.timestamp=t):(I.push({pageCount:r,gap:e,timestamp:t}),I.length>6&&I.shift()),I.length>=4){let n=I.slice(-4),[i,s,a,l]=n,d=i.pageCount===a.pageCount&&s.pageCount===l.pageCount&&i.pageCount!==s.pageCount,c=l.timestamp-i.timestamp<1e3;if(d&&c){let p=Math.min(i.pageCount,s.pageCount);return I.length=0,at=t+_o,ke=p,{stop:!0,stablePageCount:p,shouldWarn:!0}}}if(I.length===6){let n=I[0],i=I[5],s=i.pageCount>n.pageCount,a=Math.abs(i.gap-n.gap)<50;if(s&&a){let l=Math.max(1,n.pageCount);return I.length=0,at=t+_o,ke=l,{stop:!0,stablePageCount:l,shouldWarn:!0}}}return{stop:!1}}function Vo(){I.length=0,at=0,ke=null}function z(r){let e=r.getBoundingClientRect(),t=r.offsetWidth>0?e.width/r.offsetWidth:0,o=r.offsetHeight>0?e.height/r.offsetHeight:0,n=Number.parseFloat(r.style.zoom||"1")||1,i=t||o||n;return Number.isFinite(i)&&i>0?i:1}var lt=null,zt=null;function $t(){lt=null,zt=null}function te(r){let e=r.dom;return zt!==e&&(zt=e,lt=e.querySelector("[data-tiptap-pagination]")),lt?lt.children.length:0}function qo(){return typeof window!="undefined"&&window.devicePixelRatio?Math.round(96*window.devicePixelRatio):96}function C(r,e=qo()){return r*e/2.54}var Te={A4:{id:"A4",width:C(21,96),height:C(29.7,96),margins:{top:C(2.5,96),right:C(2,96),bottom:C(2.5,96),left:C(2,96)}},A3:{id:"A3",width:C(29.7,96),height:C(42,96),margins:{top:C(2.5,96),right:C(2,96),bottom:C(2.5,96),left:C(2,96)}},A5:{id:"A5",width:C(14.8,96),height:C(21,96),margins:{top:C(2,96),right:C(1.5,96),bottom:C(2,96),left:C(1.5,96)}},Letter:{id:"Letter",width:C(21.59,96),height:C(27.94,96),margins:{top:C(2.54,96),right:C(2.54,96),bottom:C(2.54,96),left:C(2.54,96)}},Legal:{id:"Legal",width:C(21.59,96),height:C(35.56,96),margins:{top:C(2.54,96),right:C(2.54,96),bottom:C(2.54,96),left:C(2.54,96)}},Tabloid:{id:"Tabloid",width:C(27.94,96),height:C(43.18,96),margins:{top:C(2.54,96),right:C(2.54,96),bottom:C(2.54,96),left:C(2.54,96)}}};var Bt=null,dt=null;function oe(){Bt=null,dt=null}function Vn(r){return[typeof r.pageFormat=="string"?r.pageFormat:JSON.stringify(r.pageFormat),r.headerTopMargin,r.footerBottomMargin,r.pageGap,r.pageGapBackground].join("|")}function w(r){var s,a,l,d;let e=Vn(r);if(e===Bt&&dt)return dt;let t=typeof r.pageFormat=="string"?Te[r.pageFormat]:r.pageFormat,o=t.margins.top*.5,n=t.margins.bottom*.5,i={width:t.width,height:t.height,margins:t.margins,headerTopMargin:(s=r.headerTopMargin)!=null?s:o,footerBottomMargin:(a=r.footerBottomMargin)!=null?a:n,pageGap:(l=r.pageGap)!=null?l:50,footer:r.footer,header:r.header,pageGapBackground:(d=r.pageGapBackground)!=null?d:"#fff"};return Bt=e,dt=i,i}function Wo(r,e,t){var a,l,d,c,p,u,h,m;let o=Ce(r,t),n=He(r,t),i=0;switch(o){case"first":i=(a=t.headerFirstPageContentHeight)!=null?a:0;break;case"odd":i=(l=t.headerOddContentHeight)!=null?l:0;break;case"even":i=(d=t.headerEvenContentHeight)!=null?d:0;break;default:i=(c=t.headerContentHeight)!=null?c:0}let s=0;switch(n){case"first":s=(p=t.footerFirstPageContentHeight)!=null?p:0;break;case"odd":s=(u=t.footerOddContentHeight)!=null?u:0;break;case"even":s=(h=t.footerEvenContentHeight)!=null?h:0;break;default:s=(m=t.footerContentHeight)!=null?m:0}return e.height-e.margins.top-e.margins.bottom-i-s}function ne({view:r,options:e,storage:t}){var c,p;let o=w({...e,pageFormat:t.pageFormat,pageGap:t.pageGap,headerTopMargin:t.headerTopMargin,footerBottomMargin:t.footerBottomMargin,footer:t.footer,header:t.header,pageGapBackground:t.pageGapBackground}),n=r.dom,i=n.querySelector("[data-tiptap-pagination]"),s=te(r);if(i){let u=n.lastElementChild,h=(c=i.lastElementChild)==null?void 0:c.querySelector(".breaker");if(u&&h){let m=z(n),g=u.getBoundingClientRect(),f=h.getBoundingClientRect(),v=(g.bottom-f.bottom)/m,E=Go(s,v);if(E.stop)return E.shouldWarn&&console.warn(`[Pages] A non-floatable element exceeds page height limits, this can cause pagination break.

Find out how to fix this: https://tiptap.dev/docs/pages/core-concepts/limitations

Read more about non-floating elements here: https://developer.mozilla.org/en-US/docs/Web/Guide/CSS/Block_formatting_context`),Math.max(2,(p=E.stablePageCount)!=null?p:s);if(v>0){let P=v,H=0,y=s+1;for(;P>0;){let O=Wo(y,o,t);P-=O,H+=1,y+=1}return Math.max(2,s+H)}let b=-10,F=-(o.height-10);if(v>F&&v<b)return Math.max(2,s);if(v<F){let P=o.height+50,H=Math.floor(v/P);return Math.max(2,s+H)}return Math.max(2,s)}return 2}let a=n.scrollHeight,l=0,d=0;for(;l<a;)d+=1,l+=Wo(d,o,t);return Math.max(2,d+1)}var Un=5,se=(r,e)=>{let t=r.querySelector("[data-tiptap-pagination]");if(t){let o=t.querySelectorAll(".tiptap-page-footer"),n=o[o.length-1];if(n){let i=z(r),s=t.getBoundingClientRect(),a=n.getBoundingClientRect(),d=`${Math.round((a.bottom-s.top)/i)}px`;r.style.minHeight!==d&&(r.style.minHeight=d)}}if(e&&e.size>0)for(let o=0;o<Un;o++){let n=r.querySelectorAll(".tiptap-page-break-node--pages-mode"),i=!1;for(let s of n)if(s instanceof HTMLElement){let a=e.get(s);if(a){let l=s.style.height;a();let d=s.style.height;l!==d&&(i=!0)}}if(!i)break}};var he="PAGE_COUNT_META_KEY";function qn(r,e){let t=null;return(...o)=>{t&&clearTimeout(t),t=setTimeout(()=>{t=null,r(...o)},e)}}function Jt({view:r,options:e,storage:t}){let n=qn(()=>{let s=r.dom,a=te(r),l=ne({view:r,options:e,storage:t});if(a!==l){let d=r.state.tr.setMeta(he,Date.now());r.dispatch(d),requestAnimationFrame(()=>{se(s,t.onAfterPageLayoutCallbacks)})}else se(s,t.onAfterPageLayoutCallbacks)},0),i=s=>{s.length!==0&&n()};t.mutationObserver||(t.mutationObserver=new MutationObserver(i),t.mutationObserver.observe(r.dom,{attributes:!0}))}function Yo(r){r.mutationObserver&&(r.mutationObserver.disconnect(),r.mutationObserver=null)}function Wn(r,e){let t=Object.values(e.footnoteAreaHeights),o=t.length>0?Math.max(...t):0;return[r.width,r.height,r.margins.top,r.margins.bottom,r.margins.left,r.margins.right,r.pageGap,r.headerTopMargin,r.footerBottomMargin,e.headerContentHeight,e.headerFirstPageContentHeight,e.headerOddContentHeight,e.headerEvenContentHeight,e.footerContentHeight,e.footerFirstPageContentHeight,e.footerOddContentHeight,e.footerEvenContentHeight,e.differentFirstPage,e.differentOddEven,e.differentFirstPageFooter,e.differentOddEvenFooter,e.footnotesAccentColor,Math.round(o)].join("|")}function T({view:r,options:e,storage:t}){var m,g,f,v,E,b,F,P,H,y,O,L,S,N,A,q,_;let o=r.dom;o.classList.contains(t.uniqueId)||o.classList.add(t.uniqueId);let n=w({...e,pageFormat:t.pageFormat,pageGap:t.pageGap,headerTopMargin:t.headerTopMargin,footerBottomMargin:t.footerBottomMargin,footer:t.footer,header:t.header,pageGapBackground:t.pageGapBackground}),i=Wn(n,t);if(t.styleHash===i&&t.styleElement){Jt({view:r,options:e,storage:t});return}t.styleHash=i,(m=t.styleElement)!=null&&m.parentNode&&t.styleElement.parentNode.removeChild(t.styleElement);let s=document.createElement("style");s.dataset.tiptapPaginationStyle=t.uniqueId;let a=`.${t.uniqueId}`,l=20,d=0;t.differentOddEven?t.differentFirstPage?d=Math.max((g=t.headerFirstPageContentHeight)!=null?g:0,(f=t.headerOddContentHeight)!=null?f:0,(v=t.headerEvenContentHeight)!=null?v:0):d=Math.max((E=t.headerOddContentHeight)!=null?E:0,(b=t.headerEvenContentHeight)!=null?b:0):t.differentFirstPage?d=Math.max((F=t.headerFirstPageContentHeight)!=null?F:0,(P=t.headerContentHeight)!=null?P:0):d=(H=t.headerContentHeight)!=null?H:0;let c=0;t.differentOddEvenFooter?t.differentFirstPageFooter?c=Math.max((y=t.footerFirstPageContentHeight)!=null?y:0,(O=t.footerOddContentHeight)!=null?O:0,(L=t.footerEvenContentHeight)!=null?L:0):c=Math.max((S=t.footerOddContentHeight)!=null?S:0,(N=t.footerEvenContentHeight)!=null?N:0):t.differentFirstPageFooter?c=Math.max((A=t.footerFirstPageContentHeight)!=null?A:0,(q=t.footerContentHeight)!=null?q:0):c=(_=t.footerContentHeight)!=null?_:0;let p=Object.values(t.footnoteAreaHeights),u=p.length>0?Math.max(...p):0,h=n.height-n.margins.top-n.margins.bottom-d-c-u-l;o.style.setProperty("--page-max-height",`${h}px`),s.textContent=`
        ${a} {
          width: ${n.width}px;
          margin: 50px auto;
          background-color: #fff;
          border: 1px solid #e5e5e5;
          padding: 0px ${n.margins.right}px 0px ${n.margins.left}px;
          box-sizing: border-box;
        }

        /* Apply disabled styles to all descendants except pagination elements */
        ${a}[contenteditable=false] * {
          user-select: none;
          cursor: default;
          opacity: 0.5;
        }

        /* Reset styles for pagination elements (headers/footers) */
        ${a}[contenteditable=false] [data-tiptap-pagination="true"],
        ${a}[contenteditable=false] [data-tiptap-pagination="true"] * {
          user-select: auto;
          cursor: auto;
          opacity: 1;
        }

        /* Reset styles for header/footer editor overlays */
        ${a}[contenteditable=false] .tiptap-header-editor-overlay,
        ${a}[contenteditable=false] .tiptap-header-editor-overlay *,
        ${a}[contenteditable=false] .tiptap-footer-editor-overlay,
        ${a}[contenteditable=false] .tiptap-footer-editor-overlay *,
        ${a}[contenteditable=false] .tiptap-footnotes-editor-overlay,
        ${a}[contenteditable=false] .tiptap-footnotes-editor-overlay * {
          user-select: auto;
          cursor: auto;
          opacity: 1;
        }

        /* Give everything that falls within the pagination container a border-box box-sizing */
        /* This helps with consistent sizing and layout calculations */
        ${a} * {
          box-sizing: border-box;
        }

        /* Give a remote user a caret */
        ${a} .collaboration-carets__caret {
          border-left: 1px solid #0d0d0d;
          border-right: 1px solid #0d0d0d;
          margin-left: -1px;
          margin-right: -1px;
          pointer-events: none;
          position: relative;
          word-break: normal;
        }

        /* Render the username above the caret */
        ${a} .collaboration-carets__label {
          border-radius: 3px 3px 3px 0;
          color: #0d0d0d;
          font-size: 12px;
          font-style: normal;
          font-weight: 600;
          left: -1px;
          line-height: normal;
          padding: 0.1rem 0.3rem;
          position: absolute;
          top: -1.4em;
          user-select: none;
          white-space: nowrap;
        }

        ${a} .tiptap-pagination-gap {
          border-top: 1px solid #e5e5e5;
          border-bottom: 1px solid #e5e5e5;
        }

        ${a} .tiptap-page-footer::after {
          color: #6b7280; /* Tailwind text-gray-500 */
        }

        /* Footnote reference markers in the body */
        ${a} .tiptap-footnote-ref::after {
          content: attr(data-footnote-number);
        }

        ${a} .tiptap-footnote-ref {
          color: ${t.footnotesAccentColor};
          cursor: pointer;
          user-select: none;
        }

        /* Per-page footnotes area (above the footer) */
        ${a} .tiptap-page-footnotes {
          box-sizing: border-box;
          font-size: 0.85em;
          line-height: 1.35;
        }

        ${a} .tiptap-footnotes-separator {
          width: 33%;
          border-top: 1px solid #444;
          margin: 4px 0 8px 0;
        }

        ${a} .tiptap-page-footnote {
          display: flex;
          gap: 6px;
          margin-bottom: 4px;
        }

        ${a} .tiptap-footnote-number {
          flex: 0 0 18px;
          font-size: 0.8em;
          vertical-align: super;
        }

        ${a} .tiptap-footnote-content p {
          margin: 0;
          padding: 0;
        }

        /* Keep empty paragraphs visible \u2014 users add vertical spacing with
           Enter, and a bare <p></p> would collapse to zero height. */
        ${a} .tiptap-footnote-content p:empty::before {
          content: '\\00a0';
          display: inline;
        }

        /* Endnote reference markers in the body (lowercase Roman numerals). */
        ${a} .tiptap-endnote-ref::after {
          content: attr(data-endnote-number);
        }

        ${a} .tiptap-endnote-ref {
          color: ${t.endnotesAccentColor};
          cursor: pointer;
          user-select: none;
        }

        /* Document-end endnotes block \u2014 flows after the last body block. */
        ${a} .tiptap-endnotes {
          box-sizing: border-box;
          font-size: 0.85em;
          line-height: 1.35;
          margin-top: 16px;
        }

        ${a} .tiptap-endnotes-separator {
          width: 33%;
          border-top: 1px solid #444;
          margin: 0 0 8px 0;
        }

        /* Block layout with an absolutely-positioned marker (NOT flex): the
           endnotes block flows in paginated content, so a single endnote may
           span a page break. A flex row cannot split across the Pages
           margin-spacer pagination \u2014 it collapses to ~one word per line and
           explodes vertically \u2014 so the row must be normal block flow. */
        ${a} .tiptap-endnote {
          position: relative;
          padding-left: 24px;
          margin-bottom: 4px;
        }

        ${a} .tiptap-endnote-number {
          position: absolute;
          left: 0;
          top: 0;
          width: 18px;
          font-size: 0.8em;
          vertical-align: super;
        }

        ${a} .tiptap-endnote-content p {
          margin: 0;
          padding: 0;
        }

        ${a} .tiptap-endnote-content p:empty::before {
          content: '\\00a0';
          display: inline;
        }

        ${a} .tiptap-page-footer {
          background-color: hsl(var(--background));
          display: block;
          width: 100%;
          box-sizing: border-box;
          color: #6b7280;
        }

        ${a} .tiptap-page-header {
          background-color: hsl(var(--background));
          display: flex;
          flex-direction: column;
          width: 100%;
          box-sizing: border-box;
          color: #6b7280;
        }

        ${a} .tiptap-page-footer {
          background-color: hsl(var(--background));
          display: flex;
          flex-direction: column;
          width: 100%;
          box-sizing: border-box;
          color: #6b7280;
        }

        ${a} .tiptap-page-header p,
        ${a} .tiptap-page-footer p {
          margin: 0;
        }

        /* Maintain height for empty paragraphs (match editor's <br> behavior) */
        ${a} .tiptap-page-header p:empty::before,
        ${a} .tiptap-page-footer p:empty::before {
          content: '\\00a0';
          display: inline;
        }

        ${a} .tiptap-page-header-center,
        ${a} .tiptap-page-footer-center {
          flex: 1;
          text-align: center;
        }

        ${a} {
          counter-reset: page-number;
        }

        ${a} .tiptap-page-footer {
          counter-increment: page-number;
        }

        ${a} .tiptap-page-break:last-child .tiptap-pagination-gap {
          display: none;
        }

        ${a} .tiptap-page-break:last-child .tiptap-page-header {
          display: none;
        }

        ${a} p:has(br.ProseMirror-trailingBreak:only-child) {
          display: table; /* Fallback for older browsers */
          display: flow-root;
          width: 100%;
        }

        ${a} .tiptap-page-header-center {
          flex: 1;
          text-align: center;
        }

        ${a} table {
          border-collapse: collapse;
          width: 100%;
          display: contents;
        }

        ${a} table tbody {
          width: 100%;
          display: contents;
        }

        ${a} table tbody tr, ${a} table tr {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          /* Fallback for browsers that don't support overflow-x: clip; supporting browsers will use clip below. */
          overflow-x: hidden;
          overflow-x: clip;
          position: relative;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
        }

        ${a} table tbody tr td,
        ${a} table tbody tr th,
        ${a} table tr td,
        ${a} table tr th {
          box-sizing: border-box;
          position: relative;
          min-width: 0;
        }
      `,document.head.appendChild(s),t.styleElement=s,Jt({view:r,options:e,storage:t}),requestAnimationFrame(()=>se(r.dom,t.onAfterPageLayoutCallbacks))}var jt=require("@tiptap/pm/view");function Zo(r){let e=[...r.orderedIds].sort((n,i)=>{var s,a;return((s=r.numbers[n])!=null?s:0)-((a=r.numbers[i])!=null?a:0)});if(e.length===0)return"";let t=r.separator?'<div class="tiptap-endnotes-separator"></div>':"",o=e.map(n=>{var l;let i=(l=r.numbers[n])!=null?l:0,s=be(i),a=typeof r.htmlById[n]=="string"?r.htmlById[n]:"<p></p>";return`<div class="tiptap-endnote" data-note-id="${n}"><span class="tiptap-endnote-number">${s}</span><div class="tiptap-endnote-content">${a}</div></div>`}).join("");return t+o}function Ko(r){let e=[...r.idsOnPage].sort((n,i)=>{var s,a;return((s=r.numbers[n])!=null?s:0)-((a=r.numbers[i])!=null?a:0)});if(e.length===0)return"";let t=r.separator?'<div class="tiptap-footnotes-separator"></div>':"",o=e.map(n=>{var a;let i=(a=r.numbers[n])!=null?a:0,s=typeof r.htmlById[n]=="string"?r.htmlById[n]:"<p></p>";return`<div class="tiptap-page-footnote" data-note-id="${n}"><span class="tiptap-footnote-number">${i}</span><div class="tiptap-footnote-content">${s}</div></div>`}).join("");return t+o}function Yn(r){return r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Zn(r){if(r===!1)return{};if(!r)return{page:"page",total:"total"};let e=typeof r.page=="string"&&r.page.trim()!==""?r.page:"page",t=typeof r.total=="string"&&r.total.trim()!==""?r.total:"total";return{[e]:"page",[t]:"total"}}function en(r,e,t,o){let n=Object.keys(o);if(n.length===0||!r.includes("{"))return r;let i=new RegExp(`\\{(${n.map(Yn).join("|")})\\}`,"g");return r.replace(i,(s,a)=>o[a]==="page"?String(e):String(t))}var Ie=new Map;function tn(r){return Object.keys(r).sort().join(",")}function k(){Ie.clear()}function ct(r,e,t){if(!t[e]){let o=M.getInstance();t[e]=o.normalizeHTML(r)}return t[e]}function pt(r,e,t){if(!t[e]){let o=x.getInstance();t[e]=o.normalizeHTML(r)}return t[e]}function Kn(r,e,t,o,n,i={page:"page",total:"total"}){let s=`header-${r}-${e}-${t}-${o.uniqueId}-${tn(i)}`,a=Ie.get(s);if(a)return a;let l;switch(r){case"first":{o.headerFirstPageHTML?l=o.headerFirstPageHTML:o.headerFirstPage?l=ct(o.headerFirstPage,"normalizedFirstPageTemplate",o):l="";break}case"odd":{o.headerOddHTML?l=o.headerOddHTML:o.headerOdd?l=ct(o.headerOdd,"normalizedOddTemplate",o):l="";break}case"even":{o.headerEvenHTML?l=o.headerEvenHTML:o.headerEven?l=ct(o.headerEven,"normalizedEvenTemplate",o):l="";break}default:{o.headerHTML?l=o.headerHTML:l=ct(n.header,"normalizedHeaderTemplate",o);break}}let d=en(l,e,t,i);return Ie.set(s,d),d}function Xn(r,e,t,o,n,i={page:"page",total:"total"}){let s=`footer-${r}-${e}-${t}-${o.uniqueId}-${tn(i)}`,a=Ie.get(s);if(a)return a;let l;switch(r){case"first":{o.footerFirstPageHTML?l=o.footerFirstPageHTML:o.footerFirstPage?l=pt(o.footerFirstPage,"normalizedFirstPageFooterTemplate",o):l="";break}case"odd":{o.footerOddHTML?l=o.footerOddHTML:o.footerOdd?l=pt(o.footerOdd,"normalizedOddFooterTemplate",o):l="";break}case"even":{o.footerEvenHTML?l=o.footerEvenHTML:o.footerEven?l=pt(o.footerEven,"normalizedEvenFooterTemplate",o):l="";break}default:{o.footerHTML?l=o.footerHTML:l=pt(n.footer,"normalizedFooterTemplate",o);break}}let d=en(l,e,t,i);return Ie.set(s,d),d}function Xo(r,e){var t,o,n,i;switch(r){case"first":return(t=e.headerFirstPageContentHeight)!=null?t:0;case"odd":return(o=e.headerOddContentHeight)!=null?o:0;case"even":return(n=e.headerEvenContentHeight)!=null?n:0;default:return(i=e.headerContentHeight)!=null?i:0}}function Qo(r,e){var t,o,n,i;switch(r){case"first":return(t=e.footerFirstPageContentHeight)!=null?t:0;case"odd":return(o=e.footerOddContentHeight)!=null?o:0;case"even":return(n=e.footerEvenContentHeight)!=null?n:0;default:return(i=e.footerContentHeight)!=null?i:0}}function Qn(r,e){let t=new Map,o=new Map;for(let n=0;n<r;n++){let i=n+1;t.set(i,Ce(i,e)),o.set(n,He(n,e))}return{headerTypes:t,footerTypes:o}}function _t({state:r,options:e,storage:t,pageCount:o}){let n=w({...e,pageFormat:t.pageFormat,pageGap:t.pageGap,headerTopMargin:t.headerTopMargin,footerBottomMargin:t.footerBottomMargin,footer:t.footer,header:t.header,pageGapBackground:t.pageGapBackground}),i=Zn(e.placeholders),s=jt.Decoration.widget(0,d=>{var F;let c=n.pageGap,p=(F=n.pageGapBackground)!=null?F:"#ffffff",u=n.width,h=document.createElement("div");h.dataset.tiptapPagination="true";let m=({firstPage:P=!1,pageNumber:H=0,totalPages:y=0,headerTypes:O,footerTypes:L})=>{var oo,no;let S=O.get(H)||"default",N=Xo(S,t),A=L.get(H)||"default",q=Qo(A,t),_=t.footnotesEnabled&&(oo=t.footnoteAreaHeights[H])!=null?oo:0,Je=n.height-n.margins.top-n.margins.bottom-N-q-_,ue=H+1,me=O.get(ue)||"default",je=Xo(me,t),fe=L.get(H)||"default",_e=Qo(fe,t),ve=document.createElement("div");ve.classList.add("tiptap-page-break");let B,R,G,Qt,ge=document.createElement("div");ge.classList.add("page"),ge.style.position="relative",ge.style.float="left",ge.style.clear="both",ge.style.marginTop=P?"0px":`${Je}px`,ge.dataset.pageNumber=H.toString();let V=document.createElement("div");if(V.classList.add("breaker"),V.style.width=`calc(${u}px)`,V.style.marginLeft=`-${n.margins.left}px`,V.style.position="relative",V.style.float="left",V.style.clear="both",V.style.left="0px",V.style.right="0px",V.style.zIndex="2",V.dataset.pageNumber=H.toString(),!P){let Me=t.footnotesEnabled?(no=t.footnotePageAssignments[H])!=null?no:[]:[];Me.length>0&&(B=document.createElement("div"),B.classList.add("tiptap-page-footnotes"),B.style.height=`${_}px`,B.style.overflow="hidden",B.style.padding=`0 ${n.margins.right}px 0 ${n.margins.left}px`,B.dataset.editable=t.editableFootnotes?"true":"false",B.dataset.footnotesPageNumber=H.toString(),B.style.cursor=t.editableFootnotes?"pointer":"default",B.innerHTML=Ko({idsOnPage:Me,htmlById:t.footnotesHTML,numbers:t.footnoteNumbers,separator:t.footnotesSeparator})),R=document.createElement("div"),R.classList.add("tiptap-page-footer");let ro=n.margins.bottom+_e;R.style.minHeight=`${ro}px`,R.style.height=`${ro}px`,R.style.padding=`0 ${n.margins.right}px ${n.footerBottomMargin}px ${n.margins.left}px`,R.style.display="flex",R.style.flexDirection="column",R.style.justifyContent="flex-end",R.dataset.editable=t.editableFooter?"true":"false",R.dataset.footerPageNumber=H.toString(),R.dataset.footerType=fe,R.style.cursor=t.editableFooter?"pointer":"default";let io=x.getInstance();io.isVisible()&&io.getCurrentPageNumber()===H&&(R.dataset.editing="true"),Qt=Xn(fe,H,y,t,n,i),R.innerHTML=Qt,G=document.createElement("div"),G.classList.add("tiptap-pagination-gap"),G.style.height=`${c}px`,G.style.borderLeft="1px solid",G.style.borderRight="1px solid",G.style.position="relative",G.style.setProperty("width","calc(100% + 2px)","important"),G.style.left="-1px",G.style.backgroundColor=p,G.style.borderLeftColor=p,G.style.borderRightColor=p}let U=document.createElement("div");U.classList.add("tiptap-page-header");let eo=n.margins.top+je;U.style.minHeight=`${eo}px`,U.style.height=`${eo}px`,U.style.padding=`${n.headerTopMargin}px ${n.margins.right}px 0 ${n.margins.left}px`,U.dataset.editable=t.editableHeader?"true":"false",U.dataset.headerPageNumber=ue.toString(),U.dataset.headerType=me,U.style.cursor=t.editableHeader?"pointer":"default";let to=M.getInstance();to.isVisible()&&to.getCurrentPageNumber()===ue&&(U.dataset.editing="true");let Pn=Kn(me,ue,y,t,n,i);U.innerHTML=Pn;let Fn=P?[U]:[B,R,G,U];for(let Me of Fn)Me&&V.append(Me);return ve.append(ge,V),ve},g=document.createDocumentFragment(),f=o!=null?o:ne({view:d,options:e,storage:t}),{headerTypes:v,footerTypes:E}=Qn(f,t),b=0;for(;b<f;){let P=m({firstPage:b===0,lastPage:!1,pageNumber:b,totalPages:f-1,headerTypes:v,footerTypes:E});P.dataset.pageNumber=b.toString(),g.appendChild(P.cloneNode(!0)),b+=1}return h.append(g),h.id="pages",h},{side:-1}),a=t.endnotesEnabled?Object.keys(t.endnoteNumbers):[],l=a.length>0?jt.Decoration.widget(r.doc.content.size,()=>{let d=document.createElement("div");return d.classList.add("tiptap-endnotes"),d.contentEditable="false",d.dataset.editable=t.editableEndnotes?"true":"false",d.style.cursor=t.editableEndnotes?"pointer":"default",d.innerHTML=Zo({orderedIds:a,htmlById:t.endnotesHTML,numbers:t.endnoteNumbers,separator:t.endnotesSeparator}),d},{side:1}):null;return l?[s,l]:[s]}function on(r,e,t,o){var m;let n=(g,f,v)=>{if(!g)return;let{html:E,json:b}=t.normalize(g);f(E),v(b)},i=(g,f,v)=>{if(!g)return;let{html:E,json:b}=o.normalize(g);f(E),v(b)};n(e.header,g=>{e.headerHTML=g},g=>{e.headerJSON=g}),n(e.headerFirstPage,g=>{e.headerFirstPageHTML=g},g=>{e.headerFirstPageJSON=g}),n(e.headerOdd,g=>{e.headerOddHTML=g},g=>{e.headerOddJSON=g}),n(e.headerEven,g=>{e.headerEvenHTML=g},g=>{e.headerEvenJSON=g}),i(e.footer,g=>{e.footerHTML=g},g=>{e.footerJSON=g}),i(e.footerFirstPage,g=>{e.footerFirstPageHTML=g},g=>{e.footerFirstPageJSON=g}),i(e.footerOdd,g=>{e.footerOddHTML=g},g=>{e.footerOddJSON=g}),i(e.footerEven,g=>{e.footerEvenHTML=g},g=>{e.footerEvenJSON=g});let s=t.getEditor(),a=o.getEditor();(m=e.cleanupHeaderFooterFocusHandlers)==null||m.call(e),s&&(e.headerEditorOn=s.on.bind(s),e.headerEditorOff=s.off.bind(s)),a&&(e.footerEditorOn=a.on.bind(a),e.footerEditorOff=a.off.bind(a));let l=e.headerEditorOn,d=e.headerEditorOff,c=e.footerEditorOn,p=e.footerEditorOff,u=()=>{let g=t.getCurrentTarget();if(!g||!r.view.dom.contains(g))return;let f=t.getCurrentPageNumber();f!==null&&(e.activeEditorType==="header"&&e.activePageNumber===f||(e.activeEditor=t.getEditor(),e.activeEditorType="header",e.activePageNumber=f))},h=()=>{let g=o.getCurrentTarget();if(!g||!r.view.dom.contains(g))return;let f=o.getCurrentPageNumber();f!==null&&(e.activeEditorType==="footer"&&e.activePageNumber===f||(e.activeEditor=o.getEditor(),e.activeEditorType="footer",e.activePageNumber=f))};l==null||l("focus",u),c==null||c("focus",h),e.cleanupHeaderFooterFocusHandlers=()=>{d==null||d("focus",u),p==null||p("focus",h),e.cleanupHeaderFooterFocusHandlers=null}}function ae(r){switch(r){case"first":return{getHTML:e=>e.headerFirstPageHTML,setHTML:(e,t)=>{e.headerFirstPageHTML=t},getJSON:e=>e.headerFirstPageJSON,setJSON:(e,t)=>{e.headerFirstPageJSON=t},getHeight:e=>e.headerFirstPageContentHeight,setHeight:(e,t)=>{e.headerFirstPageContentHeight=t}};case"odd":return{getHTML:e=>e.headerOddHTML,setHTML:(e,t)=>{e.headerOddHTML=t},getJSON:e=>e.headerOddJSON,setJSON:(e,t)=>{e.headerOddJSON=t},getHeight:e=>e.headerOddContentHeight,setHeight:(e,t)=>{e.headerOddContentHeight=t}};case"even":return{getHTML:e=>e.headerEvenHTML,setHTML:(e,t)=>{e.headerEvenHTML=t},getJSON:e=>e.headerEvenJSON,setJSON:(e,t)=>{e.headerEvenJSON=t},getHeight:e=>e.headerEvenContentHeight,setHeight:(e,t)=>{e.headerEvenContentHeight=t}};default:return{getHTML:e=>e.headerHTML,setHTML:(e,t)=>{e.headerHTML=t},getJSON:e=>e.headerJSON,setJSON:(e,t)=>{e.headerJSON=t},getHeight:e=>e.headerContentHeight,setHeight:(e,t)=>{e.headerContentHeight=t}}}}function le(r){switch(r){case"first":return{getHTML:e=>e.footerFirstPageHTML,setHTML:(e,t)=>{e.footerFirstPageHTML=t},getJSON:e=>e.footerFirstPageJSON,setJSON:(e,t)=>{e.footerFirstPageJSON=t},getHeight:e=>e.footerFirstPageContentHeight,setHeight:(e,t)=>{e.footerFirstPageContentHeight=t}};case"odd":return{getHTML:e=>e.footerOddHTML,setHTML:(e,t)=>{e.footerOddHTML=t},getJSON:e=>e.footerOddJSON,setJSON:(e,t)=>{e.footerOddJSON=t},getHeight:e=>e.footerOddContentHeight,setHeight:(e,t)=>{e.footerOddContentHeight=t}};case"even":return{getHTML:e=>e.footerEvenHTML,setHTML:(e,t)=>{e.footerEvenHTML=t},getJSON:e=>e.footerEvenJSON,setJSON:(e,t)=>{e.footerEvenJSON=t},getHeight:e=>e.footerEvenContentHeight,setHeight:(e,t)=>{e.footerEvenContentHeight=t}};default:return{getHTML:e=>e.footerHTML,setHTML:(e,t)=>{e.footerHTML=t},getJSON:e=>e.footerJSON,setJSON:(e,t)=>{e.footerJSON=t},getHeight:e=>e.footerContentHeight,setHeight:(e,t)=>{e.footerContentHeight=t}}}}function De(r,e){var i;let t=w({...r,pageFormat:e.pageFormat,headerTopMargin:e.headerTopMargin,footerBottomMargin:e.footerBottomMargin}),o=(i=e.headerTopMargin)!=null?i:t.headerTopMargin,n=t.margins.top-o;return{availableSpace:n,baseMinHeight:n}}function Ae(r,e){var i;let t=w({...r,pageFormat:e.pageFormat,headerTopMargin:e.headerTopMargin,footerBottomMargin:e.footerBottomMargin}),o=(i=e.footerBottomMargin)!=null?i:t.footerBottomMargin,n=t.margins.bottom-o;return{availableSpace:n,baseMinHeight:n}}function re(r,e){return Math.max(0,r-e)}var er=["default","first","odd","even"];function ln(r){return r!==void 0&&er.some(e=>e===r)}function tr(r){return ln(r)}function or(r){return ln(r)}function nn({candidate:r,measureContentHeight:e}){if(!e)return r.fallbackContentHeight;let t;try{t=e(r.content,r.contentWidth)}catch{return r.fallbackContentHeight}return!Number.isFinite(t)||t<0?r.fallbackContentHeight:t}function rn(r,e,t){let o=r.get(e);return!o||t>o.fallbackContentHeight}function sn(r){let e={element:r,height:r.style.height,minHeight:r.style.minHeight};return r.style.height="auto",r.style.minHeight="0",e}function an(r){r.element.style.height=r.height,r.element.style.minHeight=r.minHeight}function Gt({view:r,options:e,storage:t,measureHeaderContentHeight:o,measureFooterContentHeight:n}){var P,H;let i=w({...e,pageFormat:t.pageFormat,pageGap:t.pageGap,headerTopMargin:t.headerTopMargin,footerBottomMargin:t.footerBottomMargin,footer:t.footer,header:t.header,pageGapBackground:t.pageGapBackground}),s=(P=t.headerTopMargin)!=null?P:i.headerTopMargin,a=(H=t.footerBottomMargin)!=null?H:i.footerBottomMargin,l=i.margins.top-s,d=i.margins.bottom-a,c=!1,p=!1,u=z(r.dom),h=new Map,m=r.dom.querySelectorAll(".tiptap-page-header[data-header-type]"),g=[];for(let y of m){let O=y.dataset.headerType;tr(O)&&window.getComputedStyle(y).display!=="none"&&g.push({element:y,headerType:O})}let f=g.map(y=>sn(y.element));for(let y=0;y<g.length;y+=1){let O=g[y];if(!O)continue;let L=O.element.getBoundingClientRect(),S=L.height/u-s;if(!rn(h,O.headerType,S))continue;let N=window.getComputedStyle(O.element),A=parseFloat(N.paddingLeft)||0,q=parseFloat(N.paddingRight)||0,_=Math.max(0,L.width/u-A-q);h.set(O.headerType,{content:O.element.innerHTML,contentWidth:_,fallbackContentHeight:S})}for(let y of f)an(y);for(let[y,O]of h){let L=nn({candidate:O,measureContentHeight:o}),S=re(L,l),N=ae(y),A=N.getHeight(t);S!==A&&(N.setHeight(t,S),c=!0)}let v=new Map,E=r.dom.querySelectorAll(".tiptap-page-footer[data-footer-type]"),b=[];for(let y of E){let O=y.dataset.footerType;or(O)&&window.getComputedStyle(y).display!=="none"&&b.push({element:y,footerType:O})}let F=b.map(y=>sn(y.element));for(let y=0;y<b.length;y+=1){let O=b[y];if(!O)continue;let L=O.element.getBoundingClientRect(),S=L.height/u-a;if(!rn(v,O.footerType,S))continue;let N=window.getComputedStyle(O.element),A=parseFloat(N.paddingLeft)||0,q=parseFloat(N.paddingRight)||0,_=Math.max(0,L.width/u-A-q);v.set(O.footerType,{content:O.element.innerHTML,contentWidth:_,fallbackContentHeight:S})}for(let y of F)an(y);for(let[y,O]of v){let L=nn({candidate:O,measureContentHeight:n}),S=re(L,d),N=le(y),A=N.getHeight(t);S!==A&&(N.setHeight(t,S),p=!0)}return{headerChanged:c,footerChanged:p}}function ze(r,e){var d;let{focusNoteId:t}=r,{editor:o,options:n,storage:i}=e;if(!i.endnotesEnabled||!i.editableEndnotes)return!1;let s=o.view.dom.querySelector(".tiptap-endnotes");if(!(s instanceof HTMLElement))return process.env.NODE_ENV!=="production"&&console.warn("[Pages] Cannot open endnotes editor: no endnotes area rendered"),!1;let a=$.getInstance();a.isVisible()&&a.hide();let l=Object.keys(i.endnoteNumbers).sort((c,p)=>i.endnoteNumbers[c]-i.endnoteNumbers[p]);return a.show(s,{noteIds:l,numbers:i.endnoteNumbers,separator:i.endnotesSeparator,focusNoteId:t,zoom:(d=i.zoom)!=null?d:1,ownerRoot:o.view.dom,onDblClickOutsidePreventClose:n.onDblClickEndnotesPreventClose||n.onDblClickHeaderFooterPreventClose,onClose:()=>{var c;i.activeEditorType==="endnotes"&&(o.setEditable((c=i.wasEditable)!=null?c:!0),i.activeEditor=null,i.activeEditorType=null,i.activePageNumber=null),o.emit("update",{editor:o,transaction:o.state.tr,appendedTransactions:[]})}}),i.wasEditable=o.isEditable,o.setEditable(!1),i.activeEditor=a.getEditor(),i.activeEditorType="endnotes",i.activePageNumber=null,o.emit("update",{editor:o,transaction:o.state.tr,appendedTransactions:[]}),!0}function $e(r,e){var c,p;let{pageNumber:t,focusNoteId:o}=r,{editor:n,options:i,storage:s}=e;if(!s.footnotesEnabled||!s.editableFootnotes)return!1;let a=n.view.dom.querySelector(`.tiptap-page-footnotes[data-footnotes-page-number="${t}"]`);if(!(a instanceof HTMLElement))return process.env.NODE_ENV!=="production"&&console.warn(`[Pages] Cannot open footnotes editor: page ${t} has no footnotes`),!1;let l=D.getInstance();l.isVisible()&&l.hide();let d=(c=s.footnotePageAssignments[t])!=null?c:[];return l.show(a,t,{visibleNoteIds:d,numbers:s.footnoteNumbers,separator:s.footnotesSeparator,focusNoteId:o,zoom:(p=s.zoom)!=null?p:1,ownerRoot:n.view.dom,onDblClickOutsidePreventClose:i.onDblClickFootnotesPreventClose||i.onDblClickHeaderFooterPreventClose,onClose:()=>{var u;s.activeEditorType==="footnotes"&&(n.setEditable((u=s.wasEditable)!=null?u:!0),s.activeEditor=null,s.activeEditorType=null,s.activePageNumber=null),n.emit("update",{editor:n,transaction:n.state.tr,appendedTransactions:[]})}}),s.wasEditable=n.isEditable,n.setEditable(!1),s.activeEditor=l.getEditor(),s.activeEditorType="footnotes",s.activePageNumber=t,n.emit("update",{editor:n,transaction:n.state.tr,appendedTransactions:[]}),!0}function Vt(r){let{editor:e,view:t,options:o,storage:n,accessors:i,metaKey:s,getOverlayHTML:a,getOverlayJSON:l,isOtherOverlayVisible:d,heightContext:c}=r;return{onContentChange:()=>{i.setHTML(n,a()),i.setJSON(n,l())},onHeightChange:p=>{let u=re(p,c.availableSpace),h=i.getHeight(n);if(u!==h){i.setHeight(n,u);let m=t.state.tr.setMeta(s,Date.now());t.dispatch(m),T({view:t,options:o,storage:n})}},onClose:(p,u)=>{var g;i.setHTML(n,a()),i.setJSON(n,l()),k(),d()||e.setEditable((g=n.wasEditable)!=null?g:!0),n.activeEditor=null,n.activeEditorType=null,n.activePageNumber=null;let h=re(u,c.availableSpace);i.setHeight(n,h);let m=t.state.tr.setMeta(s,Date.now());t.dispatch(m),T({view:t,options:o,storage:n}),e.emit("update",{editor:e,transaction:e.state.tr,appendedTransactions:[]})}}}function Oe(r,e){var g;let{pageNumber:t}=r,{editor:o,options:n,storage:i,headerOverlay:s,footerOverlay:a}=e;if(!i.editableHeader)return!1;let l=o.view.dom.querySelector(`.tiptap-page-header[data-header-page-number="${t}"]`);if(!l)return process.env.NODE_ENV!=="production"&&console.warn(`[Pages] Cannot open header editor: page ${t} does not exist`),!1;s.isVisible()&&s.hide();let d=l.dataset.headerType||Ce(t,i),c=ae(d),p=c.getHTML(i)||l.innerHTML,u=De(n,i),h=Vt({editor:o,view:o.view,options:n,storage:i,accessors:c,metaKey:"header-change",editorType:"header",getOverlayHTML:()=>s.getHTML(),getOverlayJSON:()=>s.getJSON(),isOtherOverlayVisible:()=>a.isVisible(),heightContext:u});s.show(l,t,p,{headerType:d,baseMinHeight:u.baseMinHeight,zoom:(g=i.zoom)!=null?g:1,onContentChange:h.onContentChange,onHeightChange:h.onHeightChange,onClose:h.onClose,ownerRoot:o.view.dom,onDblClickOutsidePreventClose:n.onDblClickHeaderPreventClose||n.onDblClickHeaderFooterPreventClose});let m=o.view.dom.querySelector(`.tiptap-page-header[data-header-page-number="${t}"]`);return m&&(m.dataset.editing="true"),a.isVisible()||(i.wasEditable=o.isEditable),o.setEditable(!1),i.activeEditor=s.getEditor(),i.activeEditorType="header",i.activePageNumber=t,o.emit("update",{editor:o,transaction:o.state.tr,appendedTransactions:[]}),!0}function Pe(r,e){var g;let{pageNumber:t}=r,{editor:o,options:n,storage:i,headerOverlay:s,footerOverlay:a}=e;if(!i.editableFooter)return!1;let l=o.view.dom.querySelector(`.tiptap-page-footer[data-footer-page-number="${t}"]`);if(!l)return process.env.NODE_ENV!=="production"&&console.warn(`[Pages] Cannot open footer editor: page ${t} does not exist`),!1;a.isVisible()&&a.hide();let d=l.dataset.footerType||He(t,i),c=le(d),p=c.getHTML(i)||l.innerHTML,u=Ae(n,i),h=Vt({editor:o,view:o.view,options:n,storage:i,accessors:c,metaKey:"footer-change",editorType:"footer",getOverlayHTML:()=>a.getHTML(),getOverlayJSON:()=>a.getJSON(),isOtherOverlayVisible:()=>s.isVisible(),heightContext:u});a.show(l,t,p,{footerType:d,baseMinHeight:u.baseMinHeight,zoom:(g=i.zoom)!=null?g:1,onContentChange:h.onContentChange,onHeightChange:h.onHeightChange,onClose:h.onClose,ownerRoot:o.view.dom,onDblClickOutsidePreventClose:n.onDblClickFooterPreventClose||n.onDblClickHeaderFooterPreventClose});let m=o.view.dom.querySelector(`.tiptap-page-footer[data-footer-page-number="${t}"]`);return m&&(m.dataset.editing="true"),s.isVisible()||(i.wasEditable=o.isEditable),o.setEditable(!1),i.activeEditor=a.getEditor(),i.activeEditorType="footer",i.activePageNumber=t,o.emit("update",{editor:o,transaction:o.state.tr,appendedTransactions:[]}),!0}var ut=new WeakMap,gt=class{getNodesOnPage(e,t){return this.getAllNodesWithPages(t).filter(n=>n.page===e)}getPageForPosition(e,t,o=!1){let n=t.dom,i=n.querySelector("[data-tiptap-pagination]");if(o&&console.log(`[PageTracker] getPageForPosition - pos: ${e}, paginationContainer found:`,!!i),!i)return o&&console.log("[PageTracker] No pagination container, returning page 1"),1;let s=this.getPageBreakPositions(n,i);if(o&&console.log("[PageTracker] Page break positions:",s),!s.length)return o&&console.log("[PageTracker] No page breaks, returning page 1"),1;let a=this.calculatePageForPosition(e,s,t,n,o);return o&&console.log(`[PageTracker] Calculated page: ${a}`),a}getCurrentPage(e,t=!1){let{from:o}=e.state.selection;t&&console.log(`[PageTracker] getCurrentPage - cursor position: ${o}`);let n=this.getPageForPosition(o,e,t);return t&&console.log(`[PageTracker] getCurrentPage - calculated page: ${n}`),n}getPageCount(e){let o=e.dom.querySelector("[data-tiptap-pagination]");return o&&o.querySelectorAll(".tiptap-page-footer").length||1}getPages(e){let t=this.getAllNodesWithPages(e),o=new Set;for(let n of t)o.add(n.page);return Array.from(o).sort((n,i)=>n-i)}doesRangeSpanPages(e,t,o){let n=this.getPageForPosition(e,o),i=this.getPageForPosition(t,o);if(n===i)return{spans:!1,pages:[n]};let s=[];for(let a=n;a<=i;a++)s.push(a);return{spans:!0,pages:s}}getPageStats(e){let t=this.getPageCount(e),o=this.getAllNodesWithPages(e),n={};for(let a of o)n[a.page]=(n[a.page]||0)+1;let i=o.length,s=t>0?i/t:0;return{totalPages:t,totalNodes:i,nodesPerPage:n,averageNodesPerPage:Math.round(s*100)/100}}getAllNodesWithPages(e){let t=ut.get(e.state);if(t)return t;let o=[],n=e.dom,i=n.querySelector("[data-tiptap-pagination]");if(!i)return e.state.doc.descendants((l,d)=>(l.isBlock&&o.push({node:l,pos:d,page:1}),!0)),ut.set(e.state,o),o;let s=this.getPageBreakPositions(n,i);if(!s.length)return e.state.doc.descendants((l,d)=>(l.isBlock&&o.push({node:l,pos:d,page:1}),!0)),ut.set(e.state,o),o;e.state.doc.descendants((l,d)=>{if(!l.isBlock)return!0;let c=this.calculateNodePage(l,d,s,e,n);return o.push({node:l,pos:d,page:c}),!1});let a=o.sort((l,d)=>l.pos-d.pos);return ut.set(e.state,a),a}getClosestNodeOnSamePage(e,t){let o=this.getPageForPosition(e,t),n=this.getNodesOnPage(o,t);if(n.length===0)return;let i=n[0],s=Math.abs(i.pos-e);for(let a of n){let l=Math.abs(a.pos-e);l<s&&(s=l,i=a)}return i}getPageBreakPositions(e,t){let o=Array.from(t.querySelectorAll(".tiptap-page-footer"));if(o.length<=1)return[];let n=z(e),i=e.getBoundingClientRect();return o.slice(0,-1).map(s=>(s.getBoundingClientRect().bottom-i.top)/n+e.scrollTop)}calculatePageForPosition(e,t,o,n,i=!1){try{let s=z(n),a=o.coordsAtPos(e),l=n.getBoundingClientRect(),d=(a.top-l.top)/s+n.scrollTop;i&&console.log(`[PageTracker] calculatePageForPosition - pos: ${e}, positionTop: ${d}, pageBreakBottoms:`,t);let c=1;for(let p=0;p<t.length;p++)if(d>=t[p])c=p+2,i&&console.log(`[PageTracker] positionTop ${d} >= pageBreakBottom[${p}] ${t[p]}, page = ${c}`);else{i&&console.log(`[PageTracker] positionTop ${d} < pageBreakBottom[${p}] ${t[p]}, stopping at page ${c}`);break}return i&&console.log(`[PageTracker] Final calculated page: ${c}`),c}catch(s){return i&&console.log(`[PageTracker] Error getting coordinates for pos ${e}, using fallback:`,s),this.estimatePageForPosition(e,t,o)}}calculateNodePage(e,t,o,n,i,s=!1){try{let a=z(i),l=n.coordsAtPos(t),d=i.getBoundingClientRect(),c=(l.top-d.top)/a+i.scrollTop;s&&console.log(`[PageTracker] calculateNodePage - pos: ${t}, nodeTop: ${c}, pageBreakBottoms:`,o);let p=1;for(let u=0;u<o.length;u++)if(c>=o[u])p=u+2,s&&console.log(`[PageTracker] nodeTop ${c} >= pageBreakBottom[${u}] ${o[u]}, page = ${p}`);else{s&&console.log(`[PageTracker] nodeTop ${c} < pageBreakBottom[${u}] ${o[u]}, stopping at page ${p}`);break}return s&&console.log(`[PageTracker] Final calculated page: ${p}`),p}catch(a){return s&&console.log(`[PageTracker] Error getting coordinates for pos ${t}, using fallback:`,a),this.estimateNodePage(e,t,o,n)}}estimatePageForPosition(e,t,o){let n=o.dom.scrollHeight,i=e/o.state.doc.content.size*n,s=1;for(let a=0;a<t.length&&i>=t[a];a++)s=a+2;return s}estimateNodePage(e,t,o,n){let i=n.dom.scrollHeight,s=t/n.state.doc.content.size*i,a=1;for(let l=0;l<o.length&&s>=o[l];l++)a=l+2;return a}};function nr(r,e,t){e.preventDefault(),e.stopPropagation();let o=parseInt(r.dataset.headerPageNumber||"1",10);Oe({pageNumber:o},t)}function rr(r,e,t){e.preventDefault(),e.stopPropagation();let o=parseInt(r.dataset.footerPageNumber||"1",10);Pe({pageNumber:o},t)}function dn(r){let{editor:e,storage:t}=r,o=s=>{let a=s.target,l=t.activeEditorType==="footnotes",d=t.activeEditorType==="endnotes",c=l||d,p=t.activeEditorType==="header"||t.activeEditorType==="footer",u=a.closest('.tiptap-page-header[data-editable="true"]');if(u){if(c)return;nr(u,s,r);return}let h=a.closest('.tiptap-page-footer[data-editable="true"]');if(h){if(c)return;rr(h,s,r);return}let m=a.closest('.tiptap-page-footnotes[data-editable="true"]');if(m instanceof HTMLElement){if(p||d)return;s.preventDefault(),s.stopPropagation();let f=parseInt(m.dataset.footnotesPageNumber||"1",10),v=a.closest(".tiptap-page-footnote"),E=v instanceof HTMLElement?v.dataset.noteId:void 0;$e({pageNumber:f,focusNoteId:E},r);return}if(a.closest('.tiptap-endnotes[data-editable="true"]')instanceof HTMLElement){if(p||l)return;s.preventDefault(),s.stopPropagation();let f=a.closest(".tiptap-endnote"),v=f instanceof HTMLElement?f.dataset.noteId:void 0;ze({focusNoteId:v},r)}},n=s=>{let a=s.target;if(!(a instanceof HTMLElement))return;let l=a.closest(".tiptap-footnote-ref");if(!(l instanceof HTMLElement))return;let d=l.dataset.noteId;if(!d)return;let c=e.view.dom.querySelector(`.tiptap-page-footnote[data-note-id="${d}"]`);if(!c)return;let p=c.getBoundingClientRect();window.scrollTo({top:window.scrollY+p.top-window.innerHeight/2,behavior:"smooth"})},i=s=>{let a=s.target;if(!(a instanceof HTMLElement))return;let l=a.closest(".tiptap-endnote-ref");if(!(l instanceof HTMLElement))return;let d=l.dataset.noteId;if(!d)return;let c=e.view.dom.querySelector(`.tiptap-endnote[data-note-id="${d}"]`);if(!c)return;let p=c.getBoundingClientRect();window.scrollTo({top:window.scrollY+p.top-window.innerHeight/2,behavior:"smooth"})};return e.view.dom.addEventListener("dblclick",o),e.view.dom.addEventListener("click",n),e.view.dom.addEventListener("click",i),()=>{e.view.dom.removeEventListener("dblclick",o),e.view.dom.removeEventListener("click",n),e.view.dom.removeEventListener("click",i)}}function cn(r,e){e.getCurrentPage=t=>e.pageTracker.getCurrentPage(r.view,t),e.getPageForPosition=t=>e.pageTracker.getPageForPosition(t,r.view),e.getNodesOnPage=t=>e.pageTracker.getNodesOnPage(t,r.view),e.getPageStats=()=>e.pageTracker.getPageStats(r.view),e.doesRangeSpanPages=(t,o)=>e.pageTracker.doesRangeSpanPages(t,o,r.view),e.getPageCount=()=>e.pageTracker.getPageCount(r.view),e.getDistanceToNextPagebreak=t=>{let o=r.view.dom,n=o.querySelector("[data-tiptap-pagination]");if(!n)return null;let i;try{i=r.view.coordsAtPos(t)}catch{return null}let s=z(o),a=Array.from(n.querySelectorAll(".tiptap-page-footer"));for(let l of a){let d=l.getBoundingClientRect();if(d.top>i.top)return Math.max(0,(d.top-i.bottom)/s)}return null},e.getDistanceToPrevPagebreak=t=>{let o=r.view.dom,n=o.querySelector("[data-tiptap-pagination]");if(!n)return null;let i;try{i=r.view.coordsAtPos(t)}catch{return null}let s=Array.from(n.querySelectorAll(".tiptap-page-footer")),a=z(o);for(let l=s.length-1;l>=0;l--){let d=s[l];if(!(d instanceof HTMLElement))continue;let c=d.getBoundingClientRect();if(c.bottom<i.top)return Math.max(0,(i.top-c.bottom)/a)}return null}}var ht=require("@tiptap-pro/extension-convert-kit");function de(r){let e=r.extensionManager.extensions.find(o=>o.name==="collaboration");if(!e)return{isCollaborative:!1,field:"default",ydoc:null};let t=e.options;return{isCollaborative:!0,field:t.field||"default",ydoc:t.document||null}}function ce(r){let e=r.extensionManager.extensions.find(o=>o.name==="collaborationCaret"||o.name==="collaborationCursor");if(!e)return null;let t=e.options;return t.provider?{provider:t.provider,user:t.user}:null}function ie(r,e,t){return`${r}_${t}_${e}`}var Ut="endnotes-change";function qt(r){var m,g;let{editor:e,options:t,storage:o,overlay:n}=r;if(!o.endnotesEnabled)return;let i=de(e),s=ce(e),a=(m=t.endnotes)==null?void 0:m.extensions,l,d;if(typeof a=="function"){let f={isCollaborative:i.isCollaborative,ydoc:i.ydoc,field:ie(i.field,"endnotes","default"),cursor:s},v=a(f);l=v.length>0?v:[ht.ConvertKit];let E={isCollaborative:!1,ydoc:null,field:ie(i.field,"endnotes","default"),cursor:null},b=a(E);d=b.length>0?b:[ht.ConvertKit]}else l=a&&a.length>0?a:[ht.ConvertKit],d=l;let c=w({...t,pageFormat:o.pageFormat}),p=Math.max(0,c.width-c.margins.left-c.margins.right);n.configure({storyExtensions:[...l,Ge,Ho],measurementExtensions:d,isCollaborative:i.isCollaborative,offscreenContentWidth:p}),n.eagerlyCreate(),Ke((f,v)=>n.cloneEndnote(f,v));let u=(g=t.endnotes)==null?void 0:g.initialContent;if(!i.isCollaborative&&u&&Object.keys(u).length>0){let f=W(e.state.doc),v=Ue({references:f,knownIds:Object.keys(u)});n.setEndnotesContent(v,u)}let h=n.getEditor();h&&(o.endnotesEditorOn=h.on.bind(h),o.endnotesEditorOff=h.off.bind(h)),ir({editor:e,storage:o,overlay:n})}function ir(r){let{editor:e,storage:t,overlay:o}=r,n=null,i=()=>{n===null&&(n=requestAnimationFrame(()=>{n=null,!e.isDestroyed&&e.view.dispatch(e.view.state.tr.setMeta(Ut,Date.now()))}))},s=()=>{let a={},l={};for(let d of o.getStoryNoteIds()){let c=o.getEndnoteJSONById(d),p=o.getEndnoteHTMLById(d);c&&(a[d]=c),p!==null&&(l[d]=p)}t.endnotesJSON=a,t.endnotesHTML=l,i()};o.setPersistentUpdateListener(s),s()}function mt(r){let{editor:e,options:t,storage:o}=r;if(!o.endnotesEnabled||e.isDestroyed)return!1;let n=!1,i=W(e.state.doc),s=Ve(i);return sr(o.endnoteNumbers,s)||(o.endnoteNumbers=s,e.view.dispatch(e.view.state.tr.setMeta(Ut,Date.now())),n=!0),ne({view:e.view,options:t,storage:o})!==te(e.view)&&(e.view.dispatch(e.view.state.tr.setMeta(he,Date.now())),n=!0),n}function sr(r,e){let t=Object.keys(r),o=Object.keys(e);return t.length!==o.length?!1:t.every(n=>r[n]===e[n])}var ft=require("@tiptap-pro/extension-convert-kit");var Wt="footnotes-change";function Yt(r){var m,g;let{editor:e,options:t,storage:o,overlay:n}=r;if(!o.footnotesEnabled)return;let i=de(e),s=ce(e),a=(m=t.footnotes)==null?void 0:m.extensions,l,d;if(typeof a=="function"){let f={isCollaborative:i.isCollaborative,ydoc:i.ydoc,field:ie(i.field,"footnotes","default"),cursor:s},v=a(f);l=v.length>0?v:[ft.ConvertKit];let E={isCollaborative:!1,ydoc:null,field:ie(i.field,"footnotes","default"),cursor:null},b=a(E);d=b.length>0?b:[ft.ConvertKit]}else l=a&&a.length>0?a:[ft.ConvertKit],d=l;let c=w({...t,pageFormat:o.pageFormat}),p=Math.max(0,c.width-c.margins.left-c.margins.right);n.configure({storyExtensions:[...l,Qe,wo],measurementExtensions:d,isCollaborative:i.isCollaborative,offscreenContentWidth:p}),n.eagerlyCreate(),rt((f,v)=>n.cloneFootnote(f,v));let u=(g=t.footnotes)==null?void 0:g.initialContent;if(!i.isCollaborative&&u&&Object.keys(u).length>0){let f=Y(e.state.doc),v=tt({references:f,knownIds:Object.keys(u)});n.setFootnotesContent(v,u)}let h=n.getEditor();h&&(o.footnotesEditorOn=h.on.bind(h),o.footnotesEditorOff=h.off.bind(h)),ar({editor:e,storage:o,overlay:n})}function ar(r){let{editor:e,storage:t,overlay:o}=r,n=null,i=()=>{n===null&&(n=requestAnimationFrame(()=>{n=null,!e.isDestroyed&&e.view.dispatch(e.view.state.tr.setMeta(Wt,Date.now()))}))},s=()=>{let a={},l={};for(let d of o.getStoryNoteIds()){let c=o.getFootnoteJSONById(d),p=o.getFootnoteHTMLById(d);c&&(a[d]=c),p!==null&&(l[d]=p)}t.footnotesJSON=a,t.footnotesHTML=l,i()};o.setPersistentUpdateListener(s),s()}var lr=14,un=4,dr=24,cr=18,pr=5;function vt(r){let{editor:e,options:t,storage:o}=r;if(!o.footnotesEnabled||e.isDestroyed)return!1;let n=Y(e.state.doc),i=et(n),s=o.getPageForPosition,a=mo({references:n,getPageForPosition:g=>s?s(g):1}),l=D.getInstance(),d=w({...t,pageFormat:o.pageFormat}),c=Math.max(0,d.width-d.margins.left-d.margins.right),p=Math.max(0,c-dr),u=o.footnotesMaxHeightRatio*(d.height-d.margins.top-d.margins.bottom),h={};for(let[g,f]of Object.entries(a)){let v=Number(g),E=ur({editor:e,pageNumber:v,idsOnPage:f});if(E!==null){h[v]=Math.min(E,u);continue}let b=o.footnotesSeparator?lr:0;for(let F of f)b+=gr({storage:o,overlay:l,noteId:F,width:p})+un;h[v]=Math.min(b,u)}return!pn(o.footnoteNumbers,i)||!hr(o.footnotePageAssignments,a)||!pn(o.footnoteAreaHeights,h)?(o.footnoteSyncRounds+=1,o.footnoteSyncRounds>pr?(console.warn("[Pages] Footnotes layout did not stabilize; keeping last assignment."),o.footnoteSyncRounds=0,!1):(o.footnoteNumbers=i,o.footnotePageAssignments=a,o.footnoteAreaHeights=h,T({view:e.view,options:t,storage:o}),e.view.dispatch(e.view.state.tr.setMeta(Wt,Date.now())),!0)):(o.footnoteSyncRounds=0,!1)}function ur(r){let{editor:e,pageNumber:t,idsOnPage:o}=r,n=e.view.dom.querySelector(`.tiptap-page-footnotes[data-footnotes-page-number="${t}"]`);if(!(n instanceof HTMLElement))return null;let i=[];for(let p of n.querySelectorAll(".tiptap-page-footnote"))p instanceof HTMLElement&&p.dataset.noteId&&i.push(p.dataset.noteId);let s=[...i].sort(),a=[...o].sort();if(s.length!==a.length||s.some((p,u)=>p!==a[u]))return null;let l=z(n),d=n.getBoundingClientRect().top,c=d;for(let p of n.children){let u=p.getBoundingClientRect().bottom;u>c&&(c=u)}return(c-d)/l+un}function gr(r){var d;let{storage:e,overlay:t,noteId:o,width:n}=r,i=(d=e.footnotesHTML[o])!=null?d:"",s=e.footnoteHeightCache.get(o);if(s&&s.html===i&&s.width===n)return s.height;let a=e.footnotesJSON[o],l=a?t.measureContentHeight(a,n):cr;return e.footnoteHeightCache.set(o,{html:i,height:l,width:n}),l}function pn(r,e){let t=Object.keys(r),o=Object.keys(e);return t.length!==o.length?!1:t.every(n=>r[n]===e[n])}function hr(r,e){let t=Object.keys(r),o=Object.keys(e);return t.length!==o.length?!1:t.every(n=>{let i=r[Number(n)],s=e[Number(n)];return Array.isArray(s)&&i.length===s.length&&i.every((a,l)=>a===s[l])})}var Be=require("@tiptap-pro/extension-convert-kit");function hn(r){return typeof r=="number"&&Number.isFinite(r)}function bt(r){return hn(r)&&r>=0}function gn(r){return hn(r)&&r>0}function mr(r){if(!r||typeof r!="object")return!1;let e=r;return bt(e.top)&&bt(e.right)&&bt(e.bottom)&&bt(e.left)}function fr(r){if(!r||typeof r!="object")return{valid:!1,code:"INVALID_TYPE",message:"Expected a page format object."};if(typeof r.id!="string"||r.id.trim().length===0)return{valid:!1,code:"INVALID_ID",message:"Page format id must be a non-empty string."};if(!gn(r.width))return{valid:!1,code:"INVALID_WIDTH",message:"Page width must be a positive finite number (pixels)."};if(!gn(r.height))return{valid:!1,code:"INVALID_HEIGHT",message:"Page height must be a positive finite number (pixels)."};if(!mr(r.margins))return{valid:!1,code:"INVALID_MARGINS",message:"Margins must be an object with non-negative finite numbers for top, right, bottom, and left (pixels)."};let e=r.width-(r.margins.left+r.margins.right),t=r.height-(r.margins.top+r.margins.bottom);return e<=0||t<=0?{valid:!1,code:"NEGATIVE_CONTENT_SIZE",message:"Sum of horizontal or vertical margins exceeds page dimensions, leaving no content area."}:{valid:!0}}function vr(r){return typeof r=="string"?Object.hasOwn(Te,r)?{valid:!0}:{valid:!1,code:"UNKNOWN_PRESET",message:`Unknown page format preset: ${r}`}:fr(r)}function Fe(r){return vr(r).valid}var bn="header-change",yn="footer-change",En=["default","first","odd","even"];function mn(r){let e=r.options.headerFooterExtensions;if(typeof e=="function"){let o=e;return n=>{let i={editorType:r.editorType,subType:n,isCollaborative:r.isCollaborative,ydoc:r.ydoc,field:ie(r.collabField,r.editorType,n),cursor:r.cursor},s=o(i);return s.length>0?s:[Be.ConvertKit]}}let t=e&&e.length>0?e:[Be.ConvertKit];return()=>t}function br(r){let e=r.headerFooterExtensions;if(typeof e=="function"){let o=e({editorType:"header",subType:"default",isCollaborative:!1,ydoc:null,field:"default_default_header",cursor:null});return o.length>0?o:[Be.ConvertKit]}return e&&e.length>0?e:[Be.ConvertKit]}function Zt(r){let{editor:e,options:t,storage:o,headerOverlay:n,footerOverlay:i}=r,s=de(e),a=ce(e),l=br(t),d=mn({options:t,editorType:"header",collabField:s.field,ydoc:s.ydoc,isCollaborative:s.isCollaborative,cursor:a}),c=mn({options:t,editorType:"footer",collabField:s.field,ydoc:s.ydoc,isCollaborative:s.isCollaborative,cursor:a}),p=w({...t,pageFormat:o.pageFormat}),u=Math.max(0,p.width-p.margins.left-p.margins.right);n.configure({measurementExtensions:l,extensionsResolver:d,isCollaborative:s.isCollaborative,offscreenContentWidth:u}),i.configure({measurementExtensions:l,extensionsResolver:c,isCollaborative:s.isCollaborative,offscreenContentWidth:u}),s.isCollaborative&&(s.ydoc&&Hr({editor:e,options:t,storage:o,ydoc:s.ydoc,headerOverlay:n,footerOverlay:i}),Tr({editor:e,options:t,storage:o,headerOverlay:n,footerOverlay:i}))}function Kt(r){let e=w({...r.options,pageFormat:r.storage.pageFormat}),t=Math.max(0,e.width-e.margins.left-e.margins.right);r.headerOverlay.setOffscreenWidth(t),r.footerOverlay.setOffscreenWidth(t)}var yr="__tiptapcollab__pages_config",Er="config-sync";function pe(r){return r==="1"}function Cr(r,e){if(r===e)return!0;if(typeof r!=typeof e||r===null||e===null||typeof r=="string"||typeof e=="string")return!1;try{return JSON.stringify(r)===JSON.stringify(e)}catch{return!1}}function yt(r){return typeof r=="number"&&Number.isFinite(r)&&r>=0?r:void 0}function Hr(r){let{editor:e,options:t,storage:o,ydoc:n,headerOverlay:i,footerOverlay:s}=r;o.pagesConfigMap&&o.pagesConfigMapObserver&&o.pagesConfigMap.unobserve(o.pagesConfigMapObserver);let a=n.getMap(yr);o.pagesConfigMap=a;let l=(p,u)=>{a.get(p)===void 0&&a.set(p,u?"1":"0")};l("differentFirstPage",o.differentFirstPage),l("differentFirstPageFooter",o.differentFirstPageFooter),l("differentOddEven",o.differentOddEven),l("differentOddEvenFooter",o.differentOddEvenFooter),a.get("pageFormat")===void 0&&Fe(o.pageFormat)&&a.set("pageFormat",o.pageFormat),a.get("pageGap")===void 0&&typeof o.pageGap=="number"&&o.pageGap>0&&a.set("pageGap",o.pageGap),a.get("headerTopMargin")===void 0&&typeof o.headerTopMargin=="number"&&a.set("headerTopMargin",o.headerTopMargin),a.get("footerBottomMargin")===void 0&&typeof o.footerBottomMargin=="number"&&a.set("footerBottomMargin",o.footerBottomMargin),(()=>{o.differentFirstPage=pe(a.get("differentFirstPage")),o.differentFirstPageFooter=pe(a.get("differentFirstPageFooter")),o.differentOddEven=pe(a.get("differentOddEven")),o.differentOddEvenFooter=pe(a.get("differentOddEvenFooter"));let p=a.get("pageFormat");p!==void 0&&Fe(p)&&(o.pageFormat=p);let u=a.get("pageGap");typeof u=="number"&&u>0&&(o.pageGap=u),o.headerTopMargin=yt(a.get("headerTopMargin")),o.footerBottomMargin=yt(a.get("footerBottomMargin"))})();let c=()=>{let p=pe(a.get("differentFirstPage")),u=pe(a.get("differentFirstPageFooter")),h=pe(a.get("differentOddEven")),m=pe(a.get("differentOddEvenFooter")),g=a.get("pageFormat"),f=a.get("pageGap"),v=yt(a.get("headerTopMargin")),E=yt(a.get("footerBottomMargin")),b=p!==o.differentFirstPage||u!==o.differentFirstPageFooter||h!==o.differentOddEven||m!==o.differentOddEvenFooter,F=g!==void 0&&Fe(g)&&!Cr(g,o.pageFormat),P=typeof f=="number"&&f>0&&f!==o.pageGap,H=v!==o.headerTopMargin,y=E!==o.footerBottomMargin;!b&&!F&&!P&&!H&&!y||e.isDestroyed||(F&&(o.pageFormat=g,oe(),e.view.dispatch(e.view.state.tr.setMeta("page-format-change",Date.now())),T({view:e.view,options:t,storage:o}),Kt({options:t,storage:o,headerOverlay:i,footerOverlay:s})),P&&(o.pageGap=f,oe(),e.view.dispatch(e.view.state.tr.setMeta("page-gap-change",Date.now())),T({view:e.view,options:t,storage:o})),H&&(o.headerTopMargin=v,oe(),e.view.dispatch(e.view.state.tr.setMeta("header-top-margin-change",Date.now())),T({view:e.view,options:t,storage:o}),fn("header",{editor:e,pagesOptions:t,storage:o,headerOverlay:i,footerOverlay:s})),y&&(o.footerBottomMargin=E,oe(),e.view.dispatch(e.view.state.tr.setMeta("footer-bottom-margin-change",Date.now())),T({view:e.view,options:t,storage:o}),fn("footer",{editor:e,pagesOptions:t,storage:o,headerOverlay:i,footerOverlay:s})),b&&(o.differentFirstPage=p,o.differentFirstPageFooter=u,o.differentOddEven=h,o.differentOddEvenFooter=m,k(),e.view.dispatch(e.view.state.tr.setMeta(Er,Date.now())),T({view:e.view,options:t,storage:o})))};a.observe(c),o.pagesConfigMapObserver=c}function fn(r,e){let{editor:t,pagesOptions:o,storage:n,headerOverlay:i,footerOverlay:s}=e,a=r==="header",l=a?i:s,d=a?De(o,n):Ae(o,n),c=!1;for(let p of En){let u=l.getLastContentHeight(p),h=a?ae(p):le(p),m=re(u,d.availableSpace);m!==h.getHeight(n)&&(h.setHeight(n,m),c=!0)}if(c&&!t.isDestroyed){T({view:t.view,options:o,storage:n});let p=a?bn:yn;t.view.dispatch(t.view.state.tr.setMeta(p,Date.now()))}}function Tr(r){let{editor:e,options:t,storage:o,headerOverlay:n,footerOverlay:i}=r;n.eagerlyCreateAllSubTypes(),i.eagerlyCreateAllSubTypes();let s=new Map,a=u=>{let h=u;if(s.has(h))return;let m=requestAnimationFrame(()=>{if(s.delete(h),e.isDestroyed)return;k();let g=u==="header"?bn:yn,f=e.view.state.tr.setMeta(g,Date.now());e.view.dispatch(f)});s.set(h,m)},l=u=>{let h=n.getEditorForSubType(u);if(!h)return;let m=ae(u);vn(h,o,m),a("header")},d=u=>{let h=i.getEditorForSubType(u);if(!h)return;let m=le(u);vn(h,o,m),a("footer")},c=(u,h,m)=>{let g=ae(u),f=re(h,m.availableSpace);f!==g.getHeight(o)&&(g.setHeight(o,f),a("header"),e.isDestroyed||T({view:e.view,options:t,storage:o}))},p=(u,h,m)=>{let g=le(u),f=re(h,m.availableSpace);f!==g.getHeight(o)&&(g.setHeight(o,f),a("footer"),e.isDestroyed||T({view:e.view,options:t,storage:o}))};for(let u of En)n.setPersistentUpdateListener(u,()=>l(u)),i.setPersistentUpdateListener(u,()=>d(u)),n.setPersistentHeightListener(u,h=>{let m=De(t,o);c(u,h,m)}),i.setPersistentHeightListener(u,h=>{let m=Ae(t,o);p(u,h,m)}),l(u),d(u)}function vn(r,e,t){if(r.isEmpty){t.setHTML(e,""),t.setJSON(e,{type:"doc",content:[{type:"paragraph"}]});return}t.setHTML(e,r.getHTML()),t.setJSON(e,r.getJSON())}var Cn=r=>r.getMeta("unique-id-change")||r.getMeta("page-format-change")||r.getMeta("footer-change")||r.getMeta("header-change")||r.getMeta("footnotes-change")||r.getMeta("endnotes-change")||r.getMeta("page-gap-change")||r.getMeta("header-top-margin-change")||r.getMeta("footer-bottom-margin-change")||r.getMeta("page-gap-background-change")||r.getMeta("config-sync");var Tn=Hn.Extension.create({name:"pages",addOptions(){return{pageFormat:"A4",zoom:1,headerTopMargin:void 0,footerBottomMargin:void 0,pageGap:50,footer:"",header:"",differentFirstPage:!1,headerFirstPage:"",differentOddEven:!1,headerOdd:"",headerEven:"",differentFirstPageFooter:!1,footerFirstPage:"",differentOddEvenFooter:!1,footerOdd:"",footerEven:"",editableHeader:!0,editableFooter:!0,onPageFormatChange:()=>{},onZoomChange:()=>{},pageGapBackground:"#ffffff",accentColor:"#6366f1",headerAccentColor:void 0,footerAccentColor:void 0,toolbarGradient:!0,placeholders:void 0,footnotes:void 0,onDblClickFootnotesPreventClose:void 0,endnotes:void 0,onDblClickEndnotesPreventClose:void 0}},addExtensions(){return[it,Xe]},addStorage(){var r,e,t,o,n,i,s,a,l,d,c,p,u,h,m,g,f,v,E,b,F,P,H,y,O,L,S,N,A,q,_,Je,ue,me,je,fe,_e,ve,B,R;return{pageFormat:this.options.pageFormat,zoom:Math.min(4,Math.max(.25,(r=this.options.zoom)!=null?r:1)),footer:this.options.footer,header:this.options.header,headerHTML:"",pageGap:(e=this.options.pageGap)!=null?e:50,headerTopMargin:this.options.headerTopMargin,headerContentHeight:0,headerFirstPageContentHeight:0,headerOddContentHeight:0,headerEvenContentHeight:0,normalizedHeaderTemplate:null,differentFirstPage:(t=this.options.differentFirstPage)!=null?t:!1,headerFirstPage:(o=this.options.headerFirstPage)!=null?o:"",headerFirstPageHTML:"",normalizedFirstPageTemplate:null,differentOddEven:(n=this.options.differentOddEven)!=null?n:!1,headerOdd:(i=this.options.headerOdd)!=null?i:"",headerEven:(s=this.options.headerEven)!=null?s:"",headerOddHTML:"",headerEvenHTML:"",normalizedOddTemplate:null,normalizedEvenTemplate:null,footerBottomMargin:this.options.footerBottomMargin,footerHTML:"",footerContentHeight:0,footerFirstPageContentHeight:0,footerOddContentHeight:0,footerEvenContentHeight:0,normalizedFooterTemplate:null,differentFirstPageFooter:(a=this.options.differentFirstPageFooter)!=null?a:!1,footerFirstPage:(l=this.options.footerFirstPage)!=null?l:"",footerFirstPageHTML:"",normalizedFirstPageFooterTemplate:null,differentOddEvenFooter:(d=this.options.differentOddEvenFooter)!=null?d:!1,footerOdd:(c=this.options.footerOdd)!=null?c:"",footerEven:(p=this.options.footerEven)!=null?p:"",footerOddHTML:"",footerEvenHTML:"",normalizedOddFooterTemplate:null,normalizedEvenFooterTemplate:null,headerJSON:null,headerFirstPageJSON:null,headerOddJSON:null,headerEvenJSON:null,footerJSON:null,footerFirstPageJSON:null,footerOddJSON:null,footerEvenJSON:null,footnotesEnabled:(h=(u=this.options.footnotes)==null?void 0:u.enabled)!=null?h:!1,editableFootnotes:(g=(m=this.options.footnotes)==null?void 0:m.editable)!=null?g:!0,footnotesAccentColor:(E=(v=(f=this.options.footnotes)==null?void 0:f.accentColor)!=null?v:this.options.accentColor)!=null?E:"#6366f1",footnotesMaxHeightRatio:(F=(b=this.options.footnotes)==null?void 0:b.maxHeightRatio)!=null?F:.5,footnotesSeparator:(H=(P=this.options.footnotes)==null?void 0:P.separator)!=null?H:!0,footnotesJSON:{},footnotesHTML:{},footnoteNumbers:{},footnotePageAssignments:{},footnoteAreaHeights:{},footnotesEditorOn:null,footnotesEditorOff:null,footnoteHeightCache:new Map,footnoteSyncRounds:0,endnotesEnabled:(O=(y=this.options.endnotes)==null?void 0:y.enabled)!=null?O:!1,editableEndnotes:(S=(L=this.options.endnotes)==null?void 0:L.editable)!=null?S:!0,endnotesAccentColor:(q=(A=(N=this.options.endnotes)==null?void 0:N.accentColor)!=null?A:this.options.accentColor)!=null?q:"#6366f1",endnotesSeparator:(Je=(_=this.options.endnotes)==null?void 0:_.separator)!=null?Je:!0,endnotesJSON:{},endnotesHTML:{},endnoteNumbers:{},endnotesEditorOn:null,endnotesEditorOff:null,pageGapBackground:(ue=this.options.pageGapBackground)!=null?ue:"#ffffff",accentColor:(me=this.options.accentColor)!=null?me:"#6366f1",headerAccentColor:(fe=(je=this.options.headerAccentColor)!=null?je:this.options.accentColor)!=null?fe:"#6366f1",footerAccentColor:(ve=(_e=this.options.footerAccentColor)!=null?_e:this.options.accentColor)!=null?ve:"#6366f1",editableHeader:(B=this.options.editableHeader)!=null?B:!0,editableFooter:(R=this.options.editableFooter)!=null?R:!0,uniqueId:co(),styleElement:null,styleHash:null,mutationObserver:null,onAfterPageLayoutCallbacks:new Map,pageTracker:new gt,activeEditor:null,activeEditorType:null,activePageNumber:null,headerEditorOn:null,headerEditorOff:null,footerEditorOn:null,footerEditorOff:null,wasEditable:!0,cleanupDblclickHandler:null,cleanupHeaderFooterFocusHandlers:null,pagesConfigMap:null,pagesConfigMapObserver:null}},onCreate(){var s,a,l,d,c;let r=this.editor.view.state.tr.setMeta("unique-id-change",Date.now());this.editor.view.dispatch(r),T({view:this.editor.view,options:this.options,storage:this.storage});let e=(a=(s=this.options.headerAccentColor)!=null?s:this.options.accentColor)!=null?a:"#6366f1",t=(d=(l=this.options.footerAccentColor)!=null?l:this.options.accentColor)!=null?d:"#6366f1",o=(c=this.options.toolbarGradient)!=null?c:!0;jo(e,o);let n=M.getInstance();zo(t,o);let i=x.getInstance();Zt({editor:this.editor,options:this.options,storage:this.storage,headerOverlay:n,footerOverlay:i}),on(this.editor,this.storage,n,i),this.storage.footnotesEnabled&&(Ro(this.storage.footnotesAccentColor,o),Yt({editor:this.editor,options:this.options,storage:this.storage,overlay:D.getInstance()})),this.storage.endnotesEnabled&&(Fo(this.storage.endnotesAccentColor,o),qt({editor:this.editor,options:this.options,storage:this.storage,overlay:$.getInstance()})),this.storage.cleanupDblclickHandler=dn({editor:this.editor,options:this.options,storage:this.storage,headerOverlay:n,footerOverlay:i}),this.storage.getZoom=()=>this.storage.zoom,this.storage.zoom!==1&&(this.editor.view.dom.style.zoom=String(this.storage.zoom)),cn(this.editor,this.storage),requestAnimationFrame(()=>{requestAnimationFrame(()=>{if(this.editor.isDestroyed)return;let p=Gt({view:this.editor.view,options:this.options,storage:this.storage,measureHeaderContentHeight:(m,g)=>n.measureContentHeight(m,g),measureFooterContentHeight:(m,g)=>i.measureContentHeight(m,g)});if(p.headerChanged||p.footerChanged){T({view:this.editor.view,options:this.options,storage:this.storage});let m=this.editor.view.state.tr;p.headerChanged&&m.setMeta("header-change",Date.now()),p.footerChanged&&m.setMeta("footer-change",Date.now()),this.editor.view.dispatch(m);return}se(this.editor.view.dom,this.storage.onAfterPageLayoutCallbacks),vt({editor:this.editor,options:this.options,storage:this.storage}),mt({editor:this.editor,options:this.options,storage:this.storage});let u=ne({view:this.editor.view,options:this.options,storage:this.storage}),h=te(this.editor.view);u!==h&&this.editor.view.dispatch(this.editor.view.state.tr.setMeta(he,Date.now()))})})},addCommands(){let r=({side:t,value:o})=>{let n=t==="header";if(n?this.storage.headerTopMargin=o:this.storage.footerBottomMargin=o,this.storage.pagesConfigMap){let d=n?"headerTopMargin":"footerBottomMargin";o===void 0?this.storage.pagesConfigMap.delete(d):this.storage.pagesConfigMap.set(d,o)}oe();let i=this.editor.view.state.tr;i.setMeta(n?"header-top-margin-change":"footer-bottom-margin-change",Date.now()),this.editor.view.dispatch(i),T({view:this.editor.view,options:this.options,storage:this.storage});let s=Gt({view:this.editor.view,options:this.options,storage:this.storage});if(!(n?s.headerChanged:s.footerChanged))return;T({view:this.editor.view,options:this.options,storage:this.storage});let l=this.editor.view.state.tr;l.setMeta(n?"header-change":"footer-change",Date.now()),this.editor.view.dispatch(l)},e=t=>{var c;let o=M.getInstance(),n=x.getInstance(),i=o.isVisible(),s=n.isVisible(),a=this.storage.activeEditorType,l=(c=this.storage.activePageNumber)!=null?c:1;if(i&&o.hide(),s&&n.hide(),t(),!i&&!s)return;let d={editor:this.editor,options:this.options,storage:this.storage,headerOverlay:o,footerOverlay:n};a==="footer"?(i&&Oe({pageNumber:l},d),s&&Pe({pageNumber:l},d)):(s&&Pe({pageNumber:l},d),i&&Oe({pageNumber:l},d))};return{setPageFormat:t=>()=>{var n,i;if(!Fe(t))return console.warn("Rejected invalid page format input. No change applied."),!1;this.storage.pageFormat=t,this.storage.pagesConfigMap&&this.storage.pagesConfigMap.set("pageFormat",t),oe();let o=this.editor.view.state.tr.setMeta("page-format-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),Kt({options:this.options,storage:this.storage,headerOverlay:M.getInstance(),footerOverlay:x.getInstance()}),(i=(n=this.options).onPageFormatChange)==null||i.call(n,t),!0},setZoom:t=>()=>{var d,c;let o=Math.min(4,Math.max(.25,t));this.storage.zoom=o,this.editor.view.dom.style.zoom=String(o);let n=this.editor.view.state.tr.setMeta("zoom-change",Date.now());this.editor.view.dispatch(n),(c=(d=this.options).onZoomChange)==null||c.call(d,o);let i=M.getInstance(),s=x.getInstance();i.isVisible()&&i.updateZoom(o),s.isVisible()&&s.updateZoom(o);let a=D.getInstance();a.isVisible()&&a.updateZoom(o);let l=$.getInstance();return l.isVisible()&&l.updateZoom(o),!0},setFooter:t=>()=>{this.storage.footer=t;let o=x.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.footerHTML=i,this.storage.footerJSON=s}else this.storage.footerHTML="",this.storage.footerJSON=null;k();let n=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setHeader:t=>()=>{this.storage.header=t;let o=M.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.headerHTML=i,this.storage.headerJSON=s}else this.storage.headerHTML="",this.storage.headerJSON=null;k();let n=this.editor.view.state.tr.setMeta("header-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setPageGap:t=>()=>{if(typeof t!="number"&&(t=parseInt(t,10)),t<=0)return console.warn("Page gap must be greater than 0"),!1;this.storage.pageGap=t,this.storage.pagesConfigMap&&this.storage.pagesConfigMap.set("pageGap",t),oe();let o=this.editor.view.state.tr.setMeta("page-gap-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setHeaderTopMargin:t=>()=>(typeof t!="number"&&(t=parseFloat(t)),Number.isNaN(t)||t<0?(console.warn("Header top margin must be >= 0"),!1):(e(()=>r({side:"header",value:t})),!0)),resetHeaderTopMargin:()=>()=>(e(()=>r({side:"header",value:void 0})),!0),setFooterBottomMargin:t=>()=>(typeof t!="number"&&(t=parseFloat(t)),Number.isNaN(t)||t<0?(console.warn("Footer bottom margin must be >= 0"),!1):(e(()=>r({side:"footer",value:t})),!0)),resetFooterBottomMargin:()=>()=>(e(()=>r({side:"footer",value:void 0})),!0),setPageGapBackground:t=>()=>{this.storage.pageGapBackground=t,oe();let o=this.editor.view.state.tr.setMeta("page-gap-background-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setAccentColor:t=>()=>{this.storage.accentColor=t,this.storage.headerAccentColor=t,this.storage.footerAccentColor=t,At(t),Rt(t);let o=this.editor.view.state.tr.setMeta("accent-color-change",Date.now());return this.editor.view.dispatch(o),!0},setHeaderAccentColor:t=>()=>{this.storage.headerAccentColor=t,At(t);let o=this.editor.view.state.tr.setMeta("header-accent-color-change",Date.now());return this.editor.view.dispatch(o),!0},setFooterAccentColor:t=>()=>{this.storage.footerAccentColor=t,Rt(t);let o=this.editor.view.state.tr.setMeta("footer-accent-color-change",Date.now());return this.editor.view.dispatch(o),!0},setDifferentFirstPage:t=>()=>(e(()=>{this.storage.differentFirstPage=t,this.storage.differentFirstPageFooter=t,this.storage.pagesConfigMap&&(this.storage.pagesConfigMap.set("differentFirstPage",t?"1":"0"),this.storage.pagesConfigMap.set("differentFirstPageFooter",t?"1":"0")),this.storage.normalizedFirstPageTemplate=null,this.storage.normalizedFirstPageFooterTemplate=null,k();let o=this.editor.view.state.tr.setMeta("header-change",Date.now());this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage})}),!0),setHeaderFirstPage:t=>()=>{this.storage.headerFirstPage=t;let o=M.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.headerFirstPageHTML=i,this.storage.headerFirstPageJSON=s}else this.storage.headerFirstPageHTML="",this.storage.headerFirstPageJSON=null;this.storage.normalizedFirstPageTemplate=null,k();let n=this.editor.view.state.tr.setMeta("header-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setDifferentOddEven:t=>()=>(e(()=>{this.storage.differentOddEven=t,this.storage.differentOddEvenFooter=t;let o=this.storage.pagesConfigMap!==null;this.storage.pagesConfigMap&&(this.storage.pagesConfigMap.set("differentOddEven",t?"1":"0"),this.storage.pagesConfigMap.set("differentOddEvenFooter",t?"1":"0")),t&&!o&&(!this.storage.headerOddHTML&&this.storage.headerHTML&&(this.storage.headerOddHTML=this.storage.headerHTML,this.storage.headerOddJSON=this.storage.headerJSON),!this.storage.footerOddHTML&&this.storage.footerHTML&&(this.storage.footerOddHTML=this.storage.footerHTML,this.storage.footerOddJSON=this.storage.footerJSON)),this.storage.normalizedOddTemplate=null,this.storage.normalizedEvenTemplate=null,this.storage.normalizedOddFooterTemplate=null,this.storage.normalizedEvenFooterTemplate=null,k();let n=this.editor.view.state.tr.setMeta("header-change",Date.now());this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage})}),!0),setHeaderOdd:t=>()=>{this.storage.headerOdd=t;let o=M.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.headerOddHTML=i,this.storage.headerOddJSON=s}else this.storage.headerOddHTML="",this.storage.headerOddJSON=null;this.storage.normalizedOddTemplate=null,k();let n=this.editor.view.state.tr.setMeta("header-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setHeaderEven:t=>()=>{this.storage.headerEven=t;let o=M.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.headerEvenHTML=i,this.storage.headerEvenJSON=s}else this.storage.headerEvenHTML="",this.storage.headerEvenJSON=null;this.storage.normalizedEvenTemplate=null,k();let n=this.editor.view.state.tr.setMeta("header-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setDifferentFirstPageFooter:t=>()=>{this.storage.differentFirstPageFooter=t,this.storage.pagesConfigMap&&this.storage.pagesConfigMap.set("differentFirstPageFooter",t?"1":"0"),this.storage.normalizedFirstPageFooterTemplate=null,k();let o=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setFooterFirstPage:t=>()=>{this.storage.footerFirstPage=t;let o=x.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.footerFirstPageHTML=i,this.storage.footerFirstPageJSON=s}else this.storage.footerFirstPageHTML="",this.storage.footerFirstPageJSON=null;this.storage.normalizedFirstPageFooterTemplate=null,k();let n=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setDifferentOddEvenFooter:t=>()=>{this.storage.differentOddEvenFooter=t,this.storage.pagesConfigMap&&this.storage.pagesConfigMap.set("differentOddEvenFooter",t?"1":"0"),this.storage.normalizedOddFooterTemplate=null,this.storage.normalizedEvenFooterTemplate=null,k();let o=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setFooterOdd:t=>()=>{this.storage.footerOdd=t;let o=x.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.footerOddHTML=i,this.storage.footerOddJSON=s}else this.storage.footerOddHTML="",this.storage.footerOddJSON=null;this.storage.normalizedOddFooterTemplate=null,k();let n=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},setFooterEven:t=>()=>{this.storage.footerEven=t;let o=x.getInstance();if(t){let{html:i,json:s}=o.normalize(t);this.storage.footerEvenHTML=i,this.storage.footerEvenJSON=s}else this.storage.footerEvenHTML="",this.storage.footerEvenJSON=null;this.storage.normalizedEvenFooterTemplate=null,k();let n=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(n),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},closeHeaderFooterEditors:()=>()=>{let t=M.getInstance(),o=x.getInstance();return t.isVisible()?(t.hide(),!0):o.isVisible()?(o.hide(),!0):!1},closeHeaderEditor:()=>()=>{let t=M.getInstance();return t.isVisible()?(t.hide(),!0):!1},closeFooterEditor:()=>()=>{let t=x.getInstance();return t.isVisible()?(t.hide(),!0):!1},openHeaderEditor:t=>()=>{let o=M.getInstance(),n=x.getInstance();return Oe(t,{editor:this.editor,options:this.options,storage:this.storage,headerOverlay:o,footerOverlay:n})},openFooterEditor:t=>()=>{let o=M.getInstance(),n=x.getInstance();return Pe(t,{editor:this.editor,options:this.options,storage:this.storage,headerOverlay:o,footerOverlay:n})},setHeaderEditable:t=>()=>{this.storage.editableHeader=t;let o=M.getInstance();if(!t&&o.isVisible())return o.hide(),!0;let n=this.editor.view.state.tr.setMeta("header-change",Date.now());return this.editor.view.dispatch(n),!0},setFooterEditable:t=>()=>{this.storage.editableFooter=t;let o=x.getInstance();if(!t&&o.isVisible())return o.hide(),!0;let n=this.editor.view.state.tr.setMeta("footer-change",Date.now());return this.editor.view.dispatch(n),!0},insertFootnote:()=>({state:t,tr:o,dispatch:n})=>{if(!this.storage.footnotesEnabled)return!1;let i=t.schema.nodes.footnoteReference;if(!i)return!1;let s=qe();if(n){let a=o.selection.to;o.insert(a,i.create({noteId:s})),requestAnimationFrame(()=>{if(this.editor.isDestroyed)return;let d=Y(this.editor.state.doc).findIndex(p=>p.noteId===s);D.getInstance().insertFootnoteItem(s,Math.max(0,d)),requestAnimationFrame(()=>{var u,h,m;if(this.editor.isDestroyed)return;let p=(m=(h=(u=this.storage).getPageForPosition)==null?void 0:h.call(u,a))!=null?m:1;$e({pageNumber:p,focusNoteId:s},{editor:this.editor,options:this.options,storage:this.storage})})})}return!0},setFootnotes:t=>()=>{if(!this.storage.footnotesEnabled)return!1;let o=Y(this.editor.state.doc),n=tt({references:o,knownIds:Object.keys(t)});return D.getInstance().setFootnotesContent(n,t),!0},openFootnoteEditor:t=>()=>$e(t,{editor:this.editor,options:this.options,storage:this.storage}),closeFootnoteEditor:()=>()=>{let t=D.getInstance();return t.isVisible()?(t.hide(),!0):!1},setFootnotesEditable:t=>()=>{this.storage.editableFootnotes=t;let o=D.getInstance();if(!t&&o.isVisible())return o.hide(),!0;let n=this.editor.view.state.tr.setMeta("footnotes-change",Date.now());return this.editor.view.dispatch(n),!0},cleanupOrphanFootnotes:()=>()=>{if(!this.storage.footnotesEnabled)return!1;let t=Y(this.editor.state.doc),o=new Set(t.map(n=>n.noteId));return D.getInstance().removeOrphanItems(o)},setFootnotesAccentColor:t=>()=>{this.storage.footnotesAccentColor=t,ko(t);let o=this.editor.view.state.tr.setMeta("footnotes-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),!0},insertEndnote:()=>({state:t,tr:o,dispatch:n})=>{if(!this.storage.endnotesEnabled)return!1;let i=t.schema.nodes.endnoteReference;if(!i)return!1;let s=We();if(n){let a=o.selection.to;o.insert(a,i.create({noteId:s})),requestAnimationFrame(()=>{if(this.editor.isDestroyed)return;let d=W(this.editor.state.doc).findIndex(p=>p.noteId===s);$.getInstance().insertEndnoteItem(s,Math.max(0,d)),requestAnimationFrame(()=>{this.editor.isDestroyed||ze({focusNoteId:s},{editor:this.editor,options:this.options,storage:this.storage})})})}return!0},setEndnotes:t=>()=>{if(!this.storage.endnotesEnabled)return!1;let o=W(this.editor.state.doc),n=Ue({references:o,knownIds:Object.keys(t)});return $.getInstance().setEndnotesContent(n,t),!0},openEndnoteEditor:t=>()=>ze(t!=null?t:{},{editor:this.editor,options:this.options,storage:this.storage}),closeEndnoteEditor:()=>()=>{let t=$.getInstance();return t.isVisible()?(t.hide(),!0):!1},setEndnotesEditable:t=>()=>{this.storage.editableEndnotes=t;let o=$.getInstance();if(!t&&o.isVisible())return o.hide(),!0;let n=this.editor.view.state.tr.setMeta("endnotes-change",Date.now());return this.editor.view.dispatch(n),!0},cleanupOrphanEndnotes:()=>()=>{if(!this.storage.endnotesEnabled)return!1;let t=W(this.editor.state.doc),o=new Set(t.map(n=>n.noteId));return $.getInstance().removeOrphanItems(o)},setEndnotesAccentColor:t=>()=>{this.storage.endnotesAccentColor=t,xo(t);let o=this.editor.view.state.tr.setMeta("endnotes-change",Date.now());return this.editor.view.dispatch(o),T({view:this.editor.view,options:this.options,storage:this.storage}),!0}}},onDestroy(){var r,e,t,o,n;(e=(r=this.storage).cleanupDblclickHandler)==null||e.call(r),(o=(t=this.storage).cleanupHeaderFooterFocusHandlers)==null||o.call(t),this.storage.pagesConfigMap&&this.storage.pagesConfigMapObserver&&this.storage.pagesConfigMap.unobserve(this.storage.pagesConfigMapObserver),this.storage.pagesConfigMap=null,this.storage.pagesConfigMapObserver=null,this.storage.onAfterPageLayoutCallbacks.clear(),Yo(this.storage),M.destroy(),x.destroy(),rt(null),D.destroy(),Ke(null),$.destroy(),this.editor.view.dom.style.zoom="",(n=this.storage.styleElement)!=null&&n.parentNode&&(this.storage.styleElement.parentNode.removeChild(this.storage.styleElement),this.storage.styleElement=null)},addProseMirrorPlugins(){let r=this.options,e=this.editor,t=this.storage,o=M.getInstance(),n=x.getInstance();Zt({editor:e,options:r,storage:t,headerOverlay:o,footerOverlay:n}),t.footnotesEnabled&&Yt({editor:e,options:r,storage:t,overlay:D.getInstance()}),t.endnotesEnabled&&qt({editor:e,options:r,storage:t,overlay:$.getInstance()});let i=null;return[new xe.Plugin({key:new xe.PluginKey("pagination"),state:{init(s,a){let l=_t({state:a,options:r,storage:t}),d=Xt.DecorationSet.create(a.doc,l);return $t(),d},apply(s,a,l,d){s.getMeta(he)&&Vo();let c=ne({view:e.view,options:r,storage:t}),p=te(e.view);if(c!==p||Cn(s)){let u=_t({state:d,options:r,storage:t,pageCount:c}),h=Xt.DecorationSet.create(d.doc,[...u]);return $t(),i!==null&&cancelAnimationFrame(i),i=requestAnimationFrame(()=>{i=null,!e.isDestroyed&&(se(e.view.dom,t.onAfterPageLayoutCallbacks),vt({editor:e,options:r,storage:t}),mt({editor:e,options:r,storage:t}))}),h}return s.docChanged&&(i!==null&&cancelAnimationFrame(i),i=requestAnimationFrame(()=>{if(i=null,e.isDestroyed)return;let u=ne({view:e.view,options:r,storage:t}),h=te(e.view);u!==h&&e.view.dispatch(e.view.state.tr.setMeta(he,Date.now())),se(e.view.dom,t.onAfterPageLayoutCallbacks),vt({editor:e,options:r,storage:t}),mt({editor:e,options:r,storage:t})})),a}},props:{decorations(s){return this.getState(s)}}}),new xe.Plugin({key:new xe.PluginKey("pages-scroll-to-selection"),props:{handleScrollToSelection:s=>{if(t.zoom===1)return!1;let{from:a}=s.state.selection,l=s.domAtPos(a),d=l==null?void 0:l.node,c=(d==null?void 0:d.nodeType)===Node.TEXT_NODE?d.parentElement:d;return c?(c.scrollIntoView({block:"nearest",inline:"nearest"}),!0):!1}}})]}});function On(r,e=96){return r*e}0&&(module.exports={EndnoteItem,EndnoteReference,FootnoteItem,FootnoteReference,PAGE_FORMATS,Pages,cmToPixels,detectCollaboration,detectCollaborationCursor,getCollaborationField,inchToPixels});
