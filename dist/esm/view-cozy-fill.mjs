export const name="view-cozy-fill";
export const id="dl_bebbd71c90fea08fe9d4";
export const url=new URL("../icons/ui/layout-panels/view-cozy/view-cozy-fill.svg?v=c09555efc927a3e221251b08a9f48e7627d82e7cdb1b2950335f20ca8e21787f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
