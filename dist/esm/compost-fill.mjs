export const name="compost-fill";
export const id="dl_1a5e52de9092052aecd0";
export const url=new URL("../icons/nature/plants-trees/compost/compost-fill.svg?v=b831a54e6c950fcbeaab2f635e9a94d8649ad12422e95e9d8d63ac16937d656f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
