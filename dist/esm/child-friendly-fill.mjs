export const name="child-friendly-fill";
export const id="dl_b64394864346141154ab";
export const url=new URL("../icons/people/body-demographics/child-friendly/child-friendly-fill.svg?v=f21191ee959fb6d1e66d6a57cd443b72a3ab62b071a85f76a70724a2bc040da4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
