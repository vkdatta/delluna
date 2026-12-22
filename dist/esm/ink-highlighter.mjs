export const name="ink-highlighter";
export const id="dl_c8c59ca2e193df630e4d";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-highlighter/ink-highlighter.svg?v=9f7061f90c19ce553e6d8b1c7c078299a2e92f66be8d7787be3983485fc4d16c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
