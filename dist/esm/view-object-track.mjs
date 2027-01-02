export const name="view-object-track";
export const id="dl_5be272587107310c7671";
export const url=new URL("../icons/ui/layout-panels/view-object-track/view-object-track.svg?v=94546f967459bdfa2fee42ced81c15ab9e2174283b53540c0b0400c1be49aebd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
