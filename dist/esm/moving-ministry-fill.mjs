export const name="moving-ministry-fill";
export const id="dl_3b711bd152f8d41f5569";
export const url=new URL("../icons/misc/other/moving-ministry/moving-ministry-fill.svg?v=75a1c4bf0e37f712e4aee9d49e583cb39b25ebe1520b073ef368267990fd041f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
