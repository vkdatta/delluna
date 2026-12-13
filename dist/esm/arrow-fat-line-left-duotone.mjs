export const name="arrow-fat-line-left-duotone";
export const id="dl_33ceefbacd004d0e992c";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-left/arrow-fat-line-left-duotone.svg?v=6aee48e983ed8514b3a7962cb29be758fa93e5f14e566adedf1a39c94cfb73f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
