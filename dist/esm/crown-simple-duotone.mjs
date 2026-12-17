export const name="crown-simple-duotone";
export const id="dl_5b11b24c6eae40b98e2f";
export const url=new URL("../icons/leisure/fashion/crown-simple/crown-simple-duotone.svg?v=c017bf0788b23130432b93822e919a85d927e5d1e5e44ffc7868a0087897aa98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
