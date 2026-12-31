export const name="notches-fill";
export const id="dl_67c69f3c2f2244ba9a68";
export const url=new URL("../icons/ui/layout-panels/notches/notches-fill.svg?v=7e4c5709c16d8249a73f7a6c8f9419da2e85849aefdf41b87414d57c13ad3d9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
