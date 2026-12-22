export const name="arrow-fat-line-up-fill";
export const id="dl_920fb623dd7148e8a154";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-up/arrow-fat-line-up-fill.svg?v=06882e2ac13c3991054240966781174a5a9a29afd71a70bbd0baba96fed21672",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
