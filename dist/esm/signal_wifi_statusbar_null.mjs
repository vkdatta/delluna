export const name="signal_wifi_statusbar_null";
export const id="dl_f47598f99141076f1836";
export const url=new URL("../icons/mobile/wifi/signal_wifi_statusbar_null/signal_wifi_statusbar_null.svg?v=f7f0d53b4f3c40ba5ac0ce35cb5ad87f16ea3fbab5c439d57bbbaea1b581e20d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
