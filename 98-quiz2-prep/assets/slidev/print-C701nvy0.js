import{B as e,R as t,S as n,_ as r,b as i,g as a,ht as o,p as s,w as c,x as l,y as u,yt as d}from"../modules/shiki-DvkE8_2k.js";import{et as f,n as p}from"../useNav-B7x_vvpn.js";import{x as m}from"../modules/vue-CcVCQxhT.js";import{p as h}from"../index-BX9J0534.js";import{t as g}from"./NoteDisplay-CeTkzNuX.js";var _={id:`page-root`},v={class:`m-4`},y={class:`mb-10`},b={class:`text-4xl font-bold mt-2`},x={class:`opacity-50`},S={class:`text-lg`},C={class:`font-bold flex gap-2`},w={class:`opacity-50`},T={key:0,class:`border-main mb-8`},E=c({__name:`print`,setup(c){let{slides:E,total:D}=p();m(`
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
`),h({title:`Notes - ${f.title}`});let O=a(()=>E.value.map(e=>e.meta?.slide).filter(e=>e!==void 0&&e.noteHTML!==``));return(a,c)=>(t(),i(`div`,_,[r(`div`,v,[r(`div`,y,[r(`h1`,b,d(o(f).title),1),r(`div`,x,d(new Date().toLocaleString()),1)]),(t(!0),i(s,null,e(O.value,(e,a)=>(t(),i(`div`,{key:a,class:`flex flex-col gap-4 break-inside-avoid-page`},[r(`div`,null,[r(`h2`,S,[r(`div`,C,[r(`div`,w,d(e?.no)+`/`+d(o(D)),1),l(` `+d(e?.title)+` `,1),c[0]||=r(`div`,{class:`flex-auto`},null,-1)])]),n(g,{"note-html":e.noteHTML,class:`max-w-full`},null,8,[`note-html`])]),a<O.value.length-1?(t(),i(`hr`,T)):u(`v-if`,!0)]))),128))])]))}});export{E as default};