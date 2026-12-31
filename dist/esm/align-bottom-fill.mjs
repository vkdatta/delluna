export const name="align-bottom-fill";
export const id="dl_fbd75476682f4dd18d30";
export const url=new URL("../icons/ui/alignment-distribution/align-bottom/align-bottom-fill.svg?v=73a92ca9590ed98d39d19a00ca4c43b6f780d42a2b9b16f0123ce9defc2d3418",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
