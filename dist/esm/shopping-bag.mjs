export const name="shopping-bag";
export const id="dl_228b9bdd15bb4da08a99";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-bag/shopping-bag.svg?v=449e3c1d6d0a6525497b5031de998fe75b3db860aa525c121fcc5525f7dce30d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
