export const name="arrow-big-right-dash";
export const id="dl_eae131305fdd4d4e9a23";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right-dash/arrow-big-right-dash.svg?v=aae51865889d617ad39d226efff1dab6f4f94e56e0ad52cc0a166bfab989b265",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
