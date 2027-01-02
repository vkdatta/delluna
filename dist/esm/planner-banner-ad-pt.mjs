export const name="planner-banner-ad-pt";
export const id="dl_24582417d9e5ef630515";
export const url=new URL("../icons/files-storage/documents-notes/planner-banner-ad-pt/planner-banner-ad-pt.svg?v=8f87079655f01fe8ab9db2f8b811d2d8f04af66405777767c908e4402ca5bf83",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
