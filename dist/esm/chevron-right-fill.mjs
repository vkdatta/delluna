export const name="chevron-right-fill";
export const id="dl_c0f11b690c8742519a03";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-right/chevron-right-fill.svg?v=7b1add2cc675fdf98dfec339445e640277ad2f44adce742bf50b54c3d2a8ebb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
