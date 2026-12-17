export const name="chevrons-right";
export const id="dl_54b3e7b6a63e467e9b28";
export const url=new URL("../icons/arrows/chevrons-carets/chevrons-right/chevrons-right.svg?v=030c003112c1082291844ebab11e9038adbbee8323e10152b53b653c6c84ae24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
