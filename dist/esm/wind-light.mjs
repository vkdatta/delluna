export const name="wind-light";
export const id="dl_566185bfdb4108891144";
export const url=new URL("../icons/nature/weather/wind/wind-light.svg?v=b19a003dff485631a1d13720366b399953111b6c320170d12d71da44aeb7fb2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
