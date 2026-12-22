export const name="headlights-duotone";
export const id="dl_937ebb86d34c4bcfbcc8";
export const url=new URL("../icons/transport/cars-road/headlights/headlights-duotone.svg?v=8ba1efe4fba58a39c725f14933938c97d7f1c81f9890999359513e075a2b6937",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
