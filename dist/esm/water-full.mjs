export const name="water-full";
export const id="dl_1e423baf45accb2ab640";
export const url=new URL("../icons/nature/weather/water-full/water-full.svg?v=e9010a2382b8c75d573f2e060a91d4bc94561b2b1e5e43ce7848f7164e39b6a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
