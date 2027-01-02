export const name="error-fill";
export const id="dl_55380cddd2db80839596";
export const url=new URL("../icons/ui/status-alerts/error/error-fill.svg?v=d61d45347610628ede3abfe61790e17f494bdd7cf0a6e73612f8a85b6917aae3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
