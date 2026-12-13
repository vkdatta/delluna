export const name="arrow-circle-right-duotone";
export const id="dl_979b4fe2322b41598de9";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-right/arrow-circle-right-duotone.svg?v=00fe0905c801df0fecbd2b314c08fcbcfce80e606b9a65d1e57118e9df1c5a1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
