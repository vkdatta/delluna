export const name="carry_on_bag_question";
export const id="dl_cad75c2c9390484524c9";
export const url=new URL("../icons/leisure/travel-hospitality/carry_on_bag_question/carry_on_bag_question.svg?v=9b8765e38aeb6e0cbbd11a7f3603afc6ab4c9c4e920c349566ccd3acdfe237b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
