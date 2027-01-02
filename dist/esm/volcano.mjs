export const name="volcano";
export const id="dl_81a5d6c0e305e2eb79b9";
export const url=new URL("../icons/nature/space-landscape-fire/volcano/volcano.svg?v=dc172cd5e9041d3b4a549756cf9c94e806b12b945f44b7a1e5515af7a1950a5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
