export const name="hand-package";
export const id="dl_f39155ae0c8cf0e4200f";
export const url=new URL("../icons/people/hands-gestures/hand-package/hand-package.svg?v=998fd5814fd53b5d31f1550de2edff7c5ee46ccab6775a408903052f7485d9b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
