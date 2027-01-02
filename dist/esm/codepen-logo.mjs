export const name="codepen-logo";
export const id="dl_39b8fc17860c409aae33";
export const url=new URL("../icons/brands/logos/codepen-logo/codepen-logo.svg?v=1224ede4197c8d9215989b110cb145b8974f7e0b789b39219c61fa0b2ed872a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
