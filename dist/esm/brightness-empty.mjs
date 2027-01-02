export const name="brightness-empty";
export const id="dl_17ba965801c463e5eab7";
export const url=new URL("../icons/ui/display-theme/brightness-empty/brightness-empty.svg?v=82067e57da4731166354670a1a4806a935259d2eb8e234e3c6a67737afb0f33c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
