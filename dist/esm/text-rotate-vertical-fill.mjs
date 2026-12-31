export const name="text-rotate-vertical-fill";
export const id="dl_6df0cad658e80f9152b5";
export const url=new URL("../icons/text-editing/headings-fonts/text-rotate-vertical/text-rotate-vertical-fill.svg?v=e903cfa03c8036bb88b66e4d0cf09b98fa527f9b3d46bab673ac3ff9d32e97da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
