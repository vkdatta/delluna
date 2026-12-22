export const name="train-simple-fill";
export const id="dl_4d59f36b1f2d4f044aab";
export const url=new URL("../icons/transport/public-transit/train-simple/train-simple-fill.svg?v=815252bc774ec19e47eef2e75f76e64fce43831a27e3e62a4ab95d7a6dceb2d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
