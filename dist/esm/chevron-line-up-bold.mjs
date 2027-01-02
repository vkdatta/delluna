export const name="chevron-line-up-bold";
export const id="dl_3cf357de13bb425eb179";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-up/chevron-line-up-bold.svg?v=afb8f691d095d91d9d11ce1c61617d420e22f3046638fe59823ea23556f4a734",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
