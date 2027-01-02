export const name="pen-size-5-fill";
export const id="dl_b3de9954770875f6562f";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-size-5/pen-size-5-fill.svg?v=ccf2ff34d96af11733ec7efba218e15067c46308d5fc5d6513591530caac4d49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
