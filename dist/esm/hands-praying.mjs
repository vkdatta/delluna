export const name="hands-praying";
export const id="dl_4f0349bf116f49ca98ed";
export const url=new URL("../icons/people/hands-gestures/hands-praying/hands-praying.svg?v=5970a0b51046b526230e5a42cd5f6384080b302ed188c98c3d04a1f05da3ffae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
