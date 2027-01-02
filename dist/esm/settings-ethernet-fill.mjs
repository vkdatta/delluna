export const name="settings-ethernet-fill";
export const id="dl_8105ea8d74cef9ff7e24";
export const url=new URL("../icons/ui/settings/settings-ethernet/settings-ethernet-fill.svg?v=95911f9e67e6b3811d10b901820e3b977ff676192fa6781f0b5a304d80e9d947",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
