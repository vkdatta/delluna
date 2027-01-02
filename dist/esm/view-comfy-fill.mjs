export const name="view-comfy-fill";
export const id="dl_4216d817611c6627ddc9";
export const url=new URL("../icons/ui/layout-panels/view-comfy/view-comfy-fill.svg?v=9f989d42772a26bb10708c68b8c0989ea8e3b3e6667f5011f490cc9a0430afd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
