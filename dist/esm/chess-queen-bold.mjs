export const name="chess-queen-bold";
export const id="dl_b19d38f5d9df453e832e";
export const url=new URL("../icons/icons/chess-queen/chess-queen-bold.svg?v=87de14eef7ceb10cf3580dc4e642858062e910936d9c07d333267ebe94a8369f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
