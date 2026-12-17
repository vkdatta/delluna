export const name="wifi-proxy-thin";
export const id="dl_e225d673b33b425bbd76";
export const url=new URL("../icons/wifi-icons/wifi-proxy/wifi-proxy-thin.svg?v=b633d4e68aed4aa02663cfe3e5e366271a36933537195bdd4ec44ac8a55a723e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
