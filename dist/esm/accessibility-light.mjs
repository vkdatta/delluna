export const name="accessibility-light";
export const id="dl_66becd593f634d928d20";
export const url=new URL("../icons/icons/accessibility/accessibility-light.svg?v=438513f2ebc4f797dd10a0982ce61ccda043206946dd2e28d55fb45e45ec6d9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
