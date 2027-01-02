export const name="device-swoosh-star-fill";
export const id="dl_ef0d6aeab4d8095acc41";
export const url=new URL("../icons/symbols/ratings-favorites/device-swoosh-star/device-swoosh-star-fill.svg?v=af99ebdf6780840308db4af0d5ab0b1c7439e99b47f6421a3ffae5a6f5e2265c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
