export const name="gear-fine-light";
export const id="dl_ce3906030a374aa498c1";
export const url=new URL("../icons/ui/settings/gear-fine/gear-fine-light.svg?v=2d7fc5ba6eceeaf386a7ee9927aa2dc68d946d69d7ff07fc8ef130ee01d395a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
