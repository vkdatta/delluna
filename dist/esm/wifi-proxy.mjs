export const name="wifi-proxy";
export const id="dl_214dd1fe35104d5da826";
export const url=new URL("../icons/wifi-icons/wifi-proxy/wifi-proxy.svg?v=248c1aba735d0e9cb2960637259cc80d6ce09e707dc8007ccab627248bdddde5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
