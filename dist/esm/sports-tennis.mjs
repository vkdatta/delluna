export const name="sports-tennis";
export const id="dl_a42548496c3fad360b98";
export const url=new URL("../icons/leisure/sports/sports-tennis/sports-tennis.svg?v=2c2bf8bef52b4c739c6ea80813f1c2067e3092750914e55e0e455010464e421f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
