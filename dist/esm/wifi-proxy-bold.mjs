export const name="wifi-proxy-bold";
export const id="dl_aceb32284ce747a59c97";
export const url=new URL("../icons/wifi-icons/wifi-proxy/wifi-proxy-bold.svg?v=a964ba2e986af360148dccc6f0d5ff11b9854a57f6977c01d9cfc6e78a044c62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
