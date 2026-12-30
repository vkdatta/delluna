export const name="chevrons-up-down-duotone";
export const id="dl_c5c584318e0040418096";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up-down/chevrons-up-down-duotone.svg?v=8cd7350f4372bb664955032d118c4dc2253378607374b95dd0a63f6f56a0040e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
