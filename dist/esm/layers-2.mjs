export const name="layers-2";
export const id="dl_9c04083a21c1498eac1d";
export const url=new URL("../icons/ui/layout-panels/layers-2/layers-2.svg?v=c5b6346c0d0eed398f9fc7b83eb0da9fa957108cb2b8880702dca5412ac41eb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
