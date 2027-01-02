export const name="cognition-2";
export const id="dl_612786e073287e1ac438";
export const url=new URL("../icons/health-medical/anatomy-specialties/cognition-2/cognition-2.svg?v=5ff01affc8a1307ee0ee91b51a22009fbfbef825f02f39414b9f7f51bd1cebc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
