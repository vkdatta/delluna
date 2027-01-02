export const name="vaping-rooms-fill";
export const id="dl_dc94f92d09615a7d7f5e";
export const url=new URL("../icons/misc/other/vaping-rooms/vaping-rooms-fill.svg?v=167de4fd1e199590615b7b411f604b46cc6609d006949ce12f53abad2577e5bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
