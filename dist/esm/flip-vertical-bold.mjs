export const name="flip-vertical-bold";
export const id="dl_d6e878cc66dd44f9ac28";
export const url=new URL("../icons/arrows/swap-sync/flip-vertical/flip-vertical-bold.svg?v=fec9d2cf876a2479b7e8b214bffdc046b56f6f683f9870f8765d88302432f604",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
