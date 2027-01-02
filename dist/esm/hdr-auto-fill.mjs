export const name="hdr-auto-fill";
export const id="dl_8ba2a1695864aff7eed7";
export const url=new URL("../icons/media/image-editing/hdr-auto/hdr-auto-fill.svg?v=b562d3fe09d99cfda806325503735fc5b3568be306fd64144d4ec3decfdf06d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
