export const name="send-money-fill";
export const id="dl_b53b769bcc82db43ae82";
export const url=new URL("../icons/communication/sharing-links/send-money/send-money-fill.svg?v=1e7dce2c4d85f74f20541eaad6b08da9cdc5e8cd87aa9e000a3343f57e24e996",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
