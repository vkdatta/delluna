export const name="help";
export const id="dl_6144730c5fcce83b8e24";
export const url=new URL("../icons/ui/status-alerts/help/help.svg?v=137ce65996a4b95a40e50766759e4e41b3d6b1f4f79ca2147711de9467cb331c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
