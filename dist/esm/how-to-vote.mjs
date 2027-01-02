export const name="how-to-vote";
export const id="dl_0634ae17b98e9b5c41e5";
export const url=new URL("../icons/education-work/legal-approval/how-to-vote/how-to-vote.svg?v=3b5072c95719a4df3b37717e61fa4e941e318eef5c6edacf72b108fbbd66659a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
