export const name="sentiment_very_dissatisfied-fill";
export const id="dl_7a9c4aad0dc4980a0cd9";
export const url=new URL("../icons/people/faces-emotions/sentiment_very_dissatisfied/sentiment_very_dissatisfied-fill.svg?v=c62c3171c1403c27f9657feaffa253f09f80ac0af2d1e293dbde00e1f2b87a26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
