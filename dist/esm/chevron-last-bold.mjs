export const name="chevron-last-bold";
export const id="dl_6ca4cf64c57441b087eb";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-last/chevron-last-bold.svg?v=a7208d2a2b2fa39eb2be96d5f9001b2db17691384e3e1a6cd2cb7c1561a56fa9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
