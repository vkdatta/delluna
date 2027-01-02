export const name="pan-tool";
export const id="dl_e53968ae8620bf61ad6e";
export const url=new URL("../icons/mobile/gestures-sensors/pan-tool/pan-tool.svg?v=ef816a3b151bfd094806c8d345e2dc1bb5b74a4d31895722d0172510212d53b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
