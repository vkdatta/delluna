export const name="messenger-logo-light";
export const id="dl_91b2cd5d4c964f638c16";
export const url=new URL("../icons/brands/logos/messenger-logo/messenger-logo-light.svg?v=0c955e636b37d79123f9695cbb45c1500f373f10cbc789029b6d5405bed6347a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
