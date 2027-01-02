export const name="aod-tablet-fill";
export const id="dl_041a9d8193fa2cbf9283";
export const url=new URL("../icons/devices/tablets-wearables/aod-tablet/aod-tablet-fill.svg?v=8ad82523e05a79bc665047cd16d602888d78e275e5f25d0163373d72ef58cd8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
