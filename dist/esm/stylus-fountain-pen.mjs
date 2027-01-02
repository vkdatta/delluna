export const name="stylus-fountain-pen";
export const id="dl_8e84a947e24fbbc9a054";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-fountain-pen/stylus-fountain-pen.svg?v=f3127dd2997517e24f45a0803422231f9829ae69dd05b9b0ef2fb60bb0aeca6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
