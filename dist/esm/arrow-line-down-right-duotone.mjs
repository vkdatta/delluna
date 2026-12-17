export const name="arrow-line-down-right-duotone";
export const id="dl_8bf5d72b4a654b92b9a1";
export const url=new URL("../icons/arrows/straight/arrow-line-down-right/arrow-line-down-right-duotone.svg?v=9b3b18d85c2adca90303738ae59dbb640f389e8add94de58d6d8a04ba4dbe96e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
