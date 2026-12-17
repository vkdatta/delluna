export const name="wifi-reconnect-thin";
export const id="dl_e40b105713c042048526";
export const url=new URL("../icons/wifi-icons/wifi-reconnect/wifi-reconnect-thin.svg?v=c953c03ceb3ef788e7fde8509e8733d7db278dffc21895d92792c06a8db552f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
