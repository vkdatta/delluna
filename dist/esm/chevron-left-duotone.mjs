export const name="chevron-left-duotone";
export const id="dl_11d43036831043b9be0e";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-left/chevron-left-duotone.svg?v=f3c981c1d61fece7b3a1437da8b99fbd8aff8c263a13f2a8abe1230bc1a8f9bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
