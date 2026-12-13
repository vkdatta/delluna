export const name="empty-bold";
export const id="dl_c1b23328f84a45f7bb73";
export const url=new URL("../icons/ui/status-alerts/empty/empty-bold.svg?v=423f66232dbfab25c74663e43e8eabb3f219a90c8468e3954e783b1cfb9caad6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
