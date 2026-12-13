export const name="arrow-line-right-duotone";
export const id="dl_6fd1fea61c4b4a8190b3";
export const url=new URL("../icons/arrows/straight/arrow-line-right/arrow-line-right-duotone.svg?v=867fd8751c46fa227c7d4f48fc64d37352dc2355143ea5afbebe21d0e35845c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
