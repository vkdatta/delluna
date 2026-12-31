export const name="tag-thin";
export const id="dl_506710c7d24db913d498";
export const url=new URL("../icons/finance-commerce/shopping-retail/tag/tag-thin.svg?v=3e084da8cd487fa16f9fe16e24a20d264e29afa688371ff6facc1abfb39b76f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
