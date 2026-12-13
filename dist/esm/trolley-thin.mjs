export const name="trolley-thin";
export const id="dl_2830030c545cae8a192b";
export const url=new URL("../icons/finance-commerce/shopping-retail/trolley/trolley-thin.svg?v=c8e423dcc01e875149020b6075738446b82bc4af2e4464b33453a4453b25e772",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
