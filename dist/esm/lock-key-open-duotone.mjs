export const name="lock-key-open-duotone";
export const id="dl_6dc97c00f3ac470db02c";
export const url=new URL("../icons/security/locks/lock-key-open/lock-key-open-duotone.svg?v=0fa69780d505367d93827ab48413158e406733242ad95f196bf3437e1607b154",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
