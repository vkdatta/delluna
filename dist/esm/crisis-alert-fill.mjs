export const name="crisis-alert-fill";
export const id="dl_e8c1b39879e4c6248eb8";
export const url=new URL("../icons/ui/status-alerts/crisis-alert/crisis-alert-fill.svg?v=affae30eadb3e0495c36be7bf3ad2ade6ed193075e7936ab0b39aa95ff00c6ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
