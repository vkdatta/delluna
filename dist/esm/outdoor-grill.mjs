export const name="outdoor-grill";
export const id="dl_1fdcdbdf1685aca2d2e7";
export const url=new URL("../icons/nature/plants-trees/outdoor-grill/outdoor-grill.svg?v=f2bc5fa191c844b6adf76abe6427029ba1477ae8e77797cb94982f48dcfc3a8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
