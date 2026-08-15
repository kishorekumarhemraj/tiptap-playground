import{TableKit as x}from"@tiptap/extension-table";import{ConvertKitTable as b}from"@tiptap-pro/extension-convert-kit";var l=b.extend({content:"tableRow+"});import{mergeAttributes as h}from"@tiptap/core";import{ConvertKitTableCell as m}from"@tiptap-pro/extension-convert-kit";var u=["top","right","bottom","left"];function n(r){let e={};for(let t of u){let i=`${t[0].toUpperCase()}${t.slice(1)}`;(r[`border${i}Width`]!=null||r[`border${i}Style`]!=null||r[`border${i}Color`]!=null)&&(e[`data-border-${t}`]="explicit")}return e}var p=m.extend({name:"tableCell",addAttributes(){var e,t;let r=(t=(e=this.parent)==null?void 0:e.call(this))!=null?t:{};return{...r,colspan:{...r.colspan,renderHTML:i=>{let o=Math.max(1,Number(i.colspan)||1);return o===1?{colspan:"1"}:{colspan:String(o),style:`grid-column: span ${o}`}}}}},renderHTML({node:r,HTMLAttributes:e}){let t=n(r.attrs);return["td",h(this.options.HTMLAttributes,e,t),["div",{class:"cell-content"},0]]}});import{mergeAttributes as g}from"@tiptap/core";import{ConvertKitTableHeader as f}from"@tiptap-pro/extension-convert-kit";var d=f.extend({name:"tableHeader",addAttributes(){var e,t;let r=(t=(e=this.parent)==null?void 0:e.call(this))!=null?t:{};return{...r,colspan:{...r.colspan,renderHTML:i=>{let o=Math.max(1,Number(i.colspan)||1);return o===1?{colspan:"1"}:{colspan:String(o),style:`grid-column: span ${o}`}}}}},renderHTML({node:r,HTMLAttributes:e}){let t=n(r.attrs);return["th",g(this.options.HTMLAttributes,e,t),["div",{class:"cell-content"},0]]}});import{ConvertKitTableRow as y}from"@tiptap-pro/extension-convert-kit";var c=y.extend({addNodeView(){return({node:r})=>{let e=r,t=document.createElement("tr");t.style.display="grid";let i=()=>{if(t.style.height="",t.style.minHeight="",t.style.removeProperty("--tr-height"),delete t.dataset.heightRule,e.attrs.heightRule&&(t.dataset.heightRule=String(e.attrs.heightRule)),e.attrs.height!=null){let o=`${e.attrs.height}px`;e.attrs.heightRule==="exact"?(t.style.height=o,t.style.setProperty("--tr-height",o)):t.style.minHeight=o}};return i(),{dom:t,contentDOM:t,update:o=>o.type!==e.type?!1:(e=o,i(),!0),ignoreMutation:o=>o.type==="attributes"&&o.target===t&&o.attributeName==="style"}}}});import{TableView as T}from"@tiptap/extension-table";import{columnResizingPluginKey as w}from"@tiptap/pm/tables";var s=class extends T{constructor(e,t,i){super(e,t),this.editorView=i,this.gridObserver=new MutationObserver(()=>{this.applyGridToRows()}),this.gridObserver.observe(this.colgroup,{attributes:!0,attributeFilter:["style"],subtree:!0}),this.rowsObserver=new MutationObserver(()=>{this.applyGridToRows()}),this.rowsObserver.observe(this.contentDOM,{childList:!0}),this.applyGridToRows()}update(e){if(e.type!==this.node.type)return!1;this.node=e;let t=w.getState(this.editorView.state);return!!(t!=null&&t.dragging)||super.update(e),this.applyGridToRows(),queueMicrotask(()=>this.applyGridToRows()),!0}destroy(){this.gridObserver.disconnect(),this.rowsObserver.disconnect()}applyGridToRows(){let e=[];for(let i of Array.from(this.colgroup.children)){let o=i.style.width;e.push(o||"1fr")}if(e.length===0)return;let t=e.join(" ");for(let i of Array.from(this.contentDOM.children))i instanceof HTMLTableRowElement&&i.style.gridTemplateColumns!==t&&(i.style.gridTemplateColumns=t)}};var a="tiptap-pages-tablekit-css",v=`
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
`,j=x.extend({name:"TableKit",onCreate(){if(typeof document=="undefined"||document.getElementById(a))return;let r=document.createElement("style");r.id=a,r.textContent=v,document.head.appendChild(r)},onDestroy(){if(typeof document=="undefined")return;let r=document.getElementById(a);r&&r.remove()},addExtensions(){let r=[];return this.options.table!==!1&&r.push(l.configure({View:s,...this.options.table})),this.options.tableCell!==!1&&r.push(p.configure(this.options.tableCell)),this.options.tableHeader!==!1&&r.push(d.configure(this.options.tableHeader)),this.options.tableRow!==!1&&r.push(c.configure(this.options.tableRow)),r}});export{s as PagesTableView,j as TableKit};
