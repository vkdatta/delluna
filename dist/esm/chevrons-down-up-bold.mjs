export const name="chevrons-down-up-bold";
export const id="dl_d1d85aba20234552abfa";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down-up/chevrons-down-up-bold.svg?v=ddf4ff9222eb5c30bc57e6d7611e7e8ffc7a88967226b924eb4acdb11e1e8ef9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
