export const name="signal_wifi_statusbar_not_connected";
export const id="dl_9aaa7039903faea09fb0";
export const url=new URL("../icons/mobile/wifi/signal_wifi_statusbar_not_connected/signal_wifi_statusbar_not_connected.svg?v=ac7a9af247501d1e96dde7284a4c7b983b484d55684f63732bcd50cd59d9a26c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
