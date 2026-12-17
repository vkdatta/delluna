export const name="wifi-proxy-fill";
export const id="dl_7e1f6708d1774069bf92";
export const url=new URL("../icons/wifi-icons/wifi-proxy/wifi-proxy-fill.svg?v=b6976a8ee322886e55347f9b6606cd3ca88e33dfa4b256a19688eacef4b293d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
