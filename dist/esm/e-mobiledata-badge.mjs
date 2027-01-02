export const name="e-mobiledata-badge";
export const id="dl_a698b42c84508414b1ce";
export const url=new URL("../icons/mobile/cellular-signal/e-mobiledata-badge/e-mobiledata-badge.svg?v=9ec9f8c66d3d445004b40d544f6299710765f23796edca19fbbec62bf7e39e67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
