"use strict";var a=Object.defineProperty;var v=Object.getOwnPropertyDescriptor;var R=Object.getOwnPropertyNames;var M=Object.prototype.hasOwnProperty;var H=(r,t)=>{for(var e in t)a(r,e,{get:t[e],enumerable:!0})},E=(r,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of R(t))!M.call(r,o)&&o!==e&&a(r,o,{get:()=>t[o],enumerable:!(i=v(t,o))||i.enumerable});return r};var C=r=>E(a({},"__esModule",{value:!0}),r);var L={};H(L,{PagesTableView:()=>s,TableKit:()=>k});module.exports=C(L);var x=require("@tiptap/extension-table");var p=require("@tiptap-pro/extension-convert-kit"),d=p.ConvertKitTable.extend({content:"tableRow+"});var c=require("@tiptap/core"),b=require("@tiptap-pro/extension-convert-kit");var O=["top","right","bottom","left"];function n(r){let t={};for(let e of O){let i=`${e[0].toUpperCase()}${e.slice(1)}`;(r[`border${i}Width`]!=null||r[`border${i}Style`]!=null||r[`border${i}Color`]!=null)&&(t[`data-border-${e}`]="explicit")}return t}var u=b.ConvertKitTableCell.extend({name:"tableCell",addAttributes(){var t,e;let r=(e=(t=this.parent)==null?void 0:t.call(this))!=null?e:{};return{...r,colspan:{...r.colspan,renderHTML:i=>{let o=Math.max(1,Number(i.colspan)||1);return o===1?{colspan:"1"}:{colspan:String(o),style:`grid-column: span ${o}`}}}}},renderHTML({node:r,HTMLAttributes:t}){let e=n(r.attrs);return["td",(0,c.mergeAttributes)(this.options.HTMLAttributes,t,e),["div",{class:"cell-content"},0]]}});var h=require("@tiptap/core"),m=require("@tiptap-pro/extension-convert-kit");var g=m.ConvertKitTableHeader.extend({name:"tableHeader",addAttributes(){var t,e;let r=(e=(t=this.parent)==null?void 0:t.call(this))!=null?e:{};return{...r,colspan:{...r.colspan,renderHTML:i=>{let o=Math.max(1,Number(i.colspan)||1);return o===1?{colspan:"1"}:{colspan:String(o),style:`grid-column: span ${o}`}}}}},renderHTML({node:r,HTMLAttributes:t}){let e=n(r.attrs);return["th",(0,h.mergeAttributes)(this.options.HTMLAttributes,t,e),["div",{class:"cell-content"},0]]}});var f=require("@tiptap-pro/extension-convert-kit"),y=f.ConvertKitTableRow.extend({addNodeView(){return({node:r})=>{let t=r,e=document.createElement("tr");e.style.display="grid";let i=()=>{if(e.style.height="",e.style.minHeight="",e.style.removeProperty("--tr-height"),delete e.dataset.heightRule,t.attrs.heightRule&&(e.dataset.heightRule=String(t.attrs.heightRule)),t.attrs.height!=null){let o=`${t.attrs.height}px`;t.attrs.heightRule==="exact"?(e.style.height=o,e.style.setProperty("--tr-height",o)):e.style.minHeight=o}};return i(),{dom:e,contentDOM:e,update:o=>o.type!==t.type?!1:(t=o,i(),!0),ignoreMutation:o=>o.type==="attributes"&&o.target===e&&o.attributeName==="style"}}}});var T=require("@tiptap/extension-table"),w=require("@tiptap/pm/tables"),s=class extends T.TableView{constructor(t,e,i){super(t,e),this.editorView=i,this.gridObserver=new MutationObserver(()=>{this.applyGridToRows()}),this.gridObserver.observe(this.colgroup,{attributes:!0,attributeFilter:["style"],subtree:!0}),this.rowsObserver=new MutationObserver(()=>{this.applyGridToRows()}),this.rowsObserver.observe(this.contentDOM,{childList:!0}),this.applyGridToRows()}update(t){if(t.type!==this.node.type)return!1;this.node=t;let e=w.columnResizingPluginKey.getState(this.editorView.state);return!!(e!=null&&e.dragging)||super.update(t),this.applyGridToRows(),queueMicrotask(()=>this.applyGridToRows()),!0}destroy(){this.gridObserver.disconnect(),this.rowsObserver.disconnect()}applyGridToRows(){let t=[];for(let i of Array.from(this.colgroup.children)){let o=i.style.width;t.push(o||"1fr")}if(t.length===0)return;let e=t.join(" ");for(let i of Array.from(this.contentDOM.children))i instanceof HTMLTableRowElement&&i.style.gridTemplateColumns!==e&&(i.style.gridTemplateColumns=e)}};var l="tiptap-pages-tablekit-css",A=`
  .tiptap table {
    --pages-tablekit-border-color: rgba(0, 0, 0, 0.12);
  }

  .tiptap table th:not([data-border-bottom]),
  .tiptap table td:not([data-border-bottom]) {
    border-bottom: 1px solid var(--pages-tablekit-border-color);
  }

  .tiptap table th:not([data-border-top]),
  .tiptap table td:not([data-border-top]) {
    box-shadow: 0 -1px 0 var(--pages-tablekit-border-color);
  }

  .tiptap table th:not([data-border-right]),
  .tiptap table td:not([data-border-right]) {
    border-right: 1px solid var(--pages-tablekit-border-color);
  }

  .tiptap table th:first-child:not([data-border-left]),
  .tiptap table td:first-child:not([data-border-left]) {
    border-left: 1px solid var(--pages-tablekit-border-color);
  }

  .tiptap table th,
  .tiptap table td {
    padding: 0.25rem 0.5rem;
  }
`,k=x.TableKit.extend({name:"TableKit",onCreate(){if(typeof document=="undefined"||document.getElementById(l))return;let r=document.createElement("style");r.id=l,r.textContent=A,document.head.appendChild(r)},onDestroy(){if(typeof document=="undefined")return;let r=document.getElementById(l);r&&r.remove()},addExtensions(){let r=[];return this.options.table!==!1&&r.push(d.configure({View:s,...this.options.table})),this.options.tableCell!==!1&&r.push(u.configure(this.options.tableCell)),this.options.tableHeader!==!1&&r.push(g.configure(this.options.tableHeader)),this.options.tableRow!==!1&&r.push(y.configure(this.options.tableRow)),r}});0&&(module.exports={PagesTableView,TableKit});
