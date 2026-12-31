export const name="chevron-first-duotone";
export const id="dl_8b252d14b9a3435584fa";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-first/chevron-first-duotone.svg?v=91eb2d7db85c07a061989e340f2e60141c4d0a03134b64cc7ad62ed88bc821a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
