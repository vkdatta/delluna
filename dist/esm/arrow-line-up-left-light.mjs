export const name="arrow-line-up-left-light";
export const id="dl_d30b633393b54bfd8cf2";
export const url=new URL("../icons/arrows/straight/arrow-line-up-left/arrow-line-up-left-light.svg?v=c43ec2b77d0097f98cf3b2bb9e73033b81a5633277800f02e45aca90a7c3c2a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
