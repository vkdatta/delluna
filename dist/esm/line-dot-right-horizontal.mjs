export const name="line-dot-right-horizontal";
export const id="dl_e0e3ec700ef84fd79a98";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-dot-right-horizontal/line-dot-right-horizontal.svg?v=6ed5e828a8232e2eb0a27c2d3f862ccf90bf80d7c81c415c7eeffceb4ed6b1eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
