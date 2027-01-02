export const name="tab-close-fill";
export const id="dl_ff445bbec5fe9dd3586a";
export const url=new URL("../icons/ui/windows-tabs/tab-close/tab-close-fill.svg?v=f8fb41c0d5938a7d19feb65d6a4c5e9104d287f0717f05c554f24bf31133a79a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
