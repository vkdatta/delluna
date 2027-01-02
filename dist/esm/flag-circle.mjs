export const name="flag-circle";
export const id="dl_6b05204f1547c469122c";
export const url=new URL("../icons/symbols/flags-signs/flag-circle/flag-circle.svg?v=933bdd56442ad929764257a9955b9f78b178be2d5f7b3e1c57f19d2c4e208ce5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
