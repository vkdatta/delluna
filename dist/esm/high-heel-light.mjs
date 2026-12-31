export const name="high-heel-light";
export const id="dl_a5452f4fc3594303a534";
export const url=new URL("../icons/leisure/fashion/high-heel/high-heel-light.svg?v=8f130d22c0a2e1ac63f2569082ef8d4403b21526a849ad0b7659aca554d7227a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
