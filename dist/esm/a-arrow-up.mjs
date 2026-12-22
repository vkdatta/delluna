export const name="a-arrow-up";
export const id="dl_6fb48c67f61745958978";
export const url=new URL("../icons/arrows/straight/a-arrow-up/a-arrow-up.svg?v=e5b15867614b3560b6a7b9f3c2412302eab3229db14ff747b57c4af361a45b3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
