export const name="child-care";
export const id="dl_e56a90afcd2c8791a69f";
export const url=new URL("../icons/people/body-demographics/child-care/child-care.svg?v=e44fb132083bee0d40ccb3ebfc05a6c8998f23d083b1a2e901eb3191405e722e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
