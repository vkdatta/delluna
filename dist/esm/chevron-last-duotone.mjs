export const name="chevron-last-duotone";
export const id="dl_88b53ff2dfc542e689e6";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-last/chevron-last-duotone.svg?v=aaaffdb981b30a86f93fce4df136aefc58664fc1a00ef2b072740e1382a095eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
