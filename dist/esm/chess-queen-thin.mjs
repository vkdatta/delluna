export const name="chess-queen-thin";
export const id="dl_23cbefb16deb44498c55";
export const url=new URL("../icons/icons/chess-queen/chess-queen-thin.svg?v=ad2ce178df6cdc0b0fd73d85c74c3ffab9795492f0983b29f55efa75f9468760",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
