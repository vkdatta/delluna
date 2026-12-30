export const name="chevrons-down-up";
export const id="dl_701eabb04e98410ca71a";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down-up/chevrons-down-up.svg?v=9f27a9436d7b6bc3e759d0a6b8b386f4b165524e08fa76cf355d8a80e793bb5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
