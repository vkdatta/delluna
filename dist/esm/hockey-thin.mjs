export const name="hockey-thin";
export const id="dl_8e2c4454ff3c41cabc9a";
export const url=new URL("../icons/leisure/sports/hockey/hockey-thin.svg?v=eb5c1184ecb2bacdcc3b71c60dac9e363382ce1b4ae66d00384427845ce46fb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
