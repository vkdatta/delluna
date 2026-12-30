export const name="chevron-left";
export const id="dl_5ffdff5a1ea56855ec87";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-left/chevron-left.svg?v=7fbe2038ccb6a47898a36146e8c1b791e750d1a842b8bf775af2f980a4f4f452",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
