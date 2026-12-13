export const name="number-square-one";
export const id="dl_51066a748e9247e9b52e";
export const url=new URL("../icons/math/numbers/number-square-one/number-square-one.svg?v=c3fba9448d45aa3b666dd74078632d7f811ed13f13e965aa830b6429865ef349",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
