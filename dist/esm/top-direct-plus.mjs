export const name="top-direct-plus";
export const id="dl_b3ef9e6b8f4f603effa0";
export const url=new URL("../icons/math/operators/top-direct-plus/top-direct-plus.svg?v=675278b56246ebb30c1a81d5d97bc9f3a787ebbfeb43a5c3eb4142afb75924f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
