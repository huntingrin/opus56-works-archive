import{ab as i,y as p,j as d}from"./index-DkYVn7w3.js";import{M as c}from"./index-Cd5qq6hp.js";import{c as l}from"./index-3oDUaA30.js";const a=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function m(e){const o=document.createElement("div"),t=i(o);p.flushSync(()=>{t.render(d.jsx(c,{remarkPlugins:[l],children:e}))});const r=o.innerHTML;return t.unmount(),r}const s=`
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px; color: #1a1a1a; line-height: 1.6; }
  h1 { font-size: 1.8em; margin-bottom: 0.4em; } h2 { font-size: 1.35em; margin-top: 1.4em; } h3 { font-size: 1.1em; margin-top: 1.2em; }
  code { background: #f3f3f3; padding: 1px 4px; border-radius: 3px; font-size: 0.9em; }
  pre { background: #f6f6f6; padding: 12px; border-radius: 6px; overflow-x: auto; } pre code { background: none; padding: 0; }
  table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #ddd; padding: 6px 10px; text-align: left; }
  blockquote { border-left: 3px solid #ccc; margin-left: 0; padding-left: 12px; color: #555; }
  li:has(> input[type="checkbox"]) { list-style: none; } input[type="checkbox"] { margin-right: 6px; }
  @media print { body { margin: 0; } }
`;function x(e,o,t,r){const n=r?m(t):`<pre style="white-space:pre-wrap;font-family:inherit;background:none;padding:0">${a(t)}</pre>`;e.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${a(o)}</title><style>${s}</style></head><body>${n}</body></html>`),e.document.close(),e.focus(),e.print()}export{x as printNoteInWindow};
