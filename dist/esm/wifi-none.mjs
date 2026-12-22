export const name="wifi-none";
export const id="dl_c3996afe3b20aeb77592";
export const url=new URL("../icons/mobile/wifi/wifi-none/wifi-none.svg?v=78ba862e6be9e34f7760b42eb23eae3bc003db95fc38511b76b2aad59cec861d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
