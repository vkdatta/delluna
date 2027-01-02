export const name="explicit-fill";
export const id="dl_4aaa10f14d11ef853821";
export const url=new URL("../icons/symbols/ratings-favorites/explicit/explicit-fill.svg?v=48cd89bd27857e099d8f0d79650023ba078980323566bf51229c427e9a0b1c1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
