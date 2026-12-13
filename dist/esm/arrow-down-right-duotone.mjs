export const name="arrow-down-right-duotone";
export const id="dl_2f1dfcbef49f47f8bcb9";
export const url=new URL("../icons/arrows/straight/arrow-down-right/arrow-down-right-duotone.svg?v=ecd25d6c7c45f4501e851f3216ae7d9123b097109ec77ce0d7f65bfc7dedc705",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
