export const name="footprints";
export const id="dl_77f6d1261e9048fa9284";
export const url=new URL("../icons/nature/animals-insects/footprints/footprints.svg?v=1d6a9138d96c72a447d8a7037644a685ee6db7640fdba8180fb6c39e25475f28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
