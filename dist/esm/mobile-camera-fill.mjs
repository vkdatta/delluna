export const name="mobile-camera-fill";
export const id="dl_d02c2089b02826b59e13";
export const url=new URL("../icons/mobile/phone/mobile-camera/mobile-camera-fill.svg?v=1bce377ae848516aadacd295905b1face48970150fbfe61cef13eee1878a5f82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
