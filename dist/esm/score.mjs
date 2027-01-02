export const name="score";
export const id="dl_8de6425fb54ec8a183a5";
export const url=new URL("../icons/leisure/sports/score/score.svg?v=b8055d25393d2c41deb40970260903b5ce38c583aaae21f16fa04844a44fe647",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
