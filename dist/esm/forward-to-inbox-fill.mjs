export const name="forward-to-inbox-fill";
export const id="dl_7d5ae6c3c784e0647ece";
export const url=new URL("../icons/communication/email/forward-to-inbox/forward-to-inbox-fill.svg?v=bff38233ddd372abf78fa180f4c1febcd353d55604d87f31be8effb23c527d92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
