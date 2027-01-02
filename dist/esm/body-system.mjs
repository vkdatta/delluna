export const name="body-system";
export const id="dl_d6cbf2c6e01f58132dae";
export const url=new URL("../icons/people/body-demographics/body-system/body-system.svg?v=584dc32fecc2b6ac733347ec1608b73c6836cfc75f5fa50cb07fbff74e06df31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
