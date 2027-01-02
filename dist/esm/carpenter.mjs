export const name="carpenter";
export const id="dl_f544bdd75399f0770078";
export const url=new URL("../icons/tools-energy/hand-tools/carpenter/carpenter.svg?v=9cca0d0adee98acab612fd7406d2272d2138683e4a4c588ebd0b8e89be7d4bb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
