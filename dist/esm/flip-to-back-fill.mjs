export const name="flip-to-back-fill";
export const id="dl_741fc3252ab70913bdc2";
export const url=new URL("../icons/arrows/swap-sync/flip-to-back/flip-to-back-fill.svg?v=cc8ee8d98523a91b23fa95b0b2469640944cd25cb0da622acdafe41beb2e0cfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
