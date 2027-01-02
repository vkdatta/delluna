export const name="sports-score";
export const id="dl_3132d55b7ee985aa826f";
export const url=new URL("../icons/leisure/sports/sports-score/sports-score.svg?v=72dea25fbaf6089ad95c6374abb785b4510ed07aa19ae95d0440a5977d05c684",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
