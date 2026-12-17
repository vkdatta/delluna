export const name="package-thin";
export const id="dl_8f872ad8c9cf4c35bf32";
export const url=new URL("../icons/finance-commerce/shopping-retail/package/package-thin.svg?v=b3e077dfd211bbad3a48a0b22579de914b7a94e7e9544374335d6c5bed7d480c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
