export const name="chevron-down-fill";
export const id="dl_22fcdd23aa644e49ba1e";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-down/chevron-down-fill.svg?v=9c2994ad1ec31c4b0b88d5f85f9c254cd85ee449b52b494e99cada31f31a2a62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
