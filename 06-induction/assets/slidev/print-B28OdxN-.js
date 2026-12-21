import{C as e,E as t,G as n,O as r,S as i,T as a,Tt as o,U as s,b as c,h as l,xt as u,y as d}from"../modules/shiki-Buh475dp.js";import{Z as f,n as p}from"../useNav-qRoU_4dk.js";import{x as m}from"../modules/vue-CVLF5ICz.js";import{m as h}from"../index-BqJE27E3.js";import{t as g}from"./NoteDisplay-DC0m9rAw.js";var _={id:`page-root`},v={class:`m-4`},y={class:`mb-10`},b={class:`text-4xl font-bold mt-2`},x={class:`opacity-50`},S={class:`text-lg`},C={class:`font-bold flex gap-2`},w={class:`opacity-50`},T={key:0,class:`border-main mb-8`},E=r({__name:`print`,setup(r){let{slides:E,total:D}=p();m(`
@page {
  size: A4;
  margin-top: 1.5cm;
  margin-bottom: 1cm;
}
* {
  -webkit-print-color-adjust: exact;
}
html,
html body,
html #app,
html #page-root {
  height: auto;
  overflow: auto !important;
}
`),h({title:`Notes - ${f.title}`});let O=d(()=>E.value.map(e=>e.meta?.slide).filter(e=>e!==void 0&&e.noteHTML!==``));return(r,d)=>(s(),e(`div`,_,[c(`div`,v,[c(`div`,y,[c(`h1`,b,o(u(f).title),1),c(`div`,x,o(new Date().toLocaleString()),1)]),(s(!0),e(l,null,n(O.value,(n,r)=>(s(),e(`div`,{key:r,class:`flex flex-col gap-4 break-inside-avoid-page`},[c(`div`,null,[c(`h2`,S,[c(`div`,C,[c(`div`,w,o(n?.no)+`/`+o(u(D)),1),a(` `+o(n?.title)+` `,1),d[0]||=c(`div`,{class:`flex-auto`},null,-1)])]),t(g,{"note-html":n.noteHTML,class:`max-w-full`},null,8,[`note-html`])]),r<O.value.length-1?(s(),e(`hr`,T)):i(`v-if`,!0)]))),128))])]))}});export{E as default};