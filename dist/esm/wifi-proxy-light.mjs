export const name="wifi-proxy-light";
export const id="dl_eabc69ea693f4a5782b5";
export const url=new URL("../icons/wifi-icons/wifi-proxy/wifi-proxy-light.svg?v=d2f7f4774b84ca47ef176fbf39c9871cb10d58c632fca024d32bf129aff56b0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
