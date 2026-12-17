export const name="wifi-reconnect-light";
export const id="dl_c3c6ebdade1d4ba88c75";
export const url=new URL("../icons/wifi-icons/wifi-reconnect/wifi-reconnect-light.svg?v=239075d967accbb30ed15b7ccb7a96dfffb4a0e55bda84fd5e7b1349418b6c71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
