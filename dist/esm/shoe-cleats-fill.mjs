export const name="shoe-cleats-fill";
export const id="dl_911fd5bcac7e545b1d33";
export const url=new URL("../icons/leisure/fashion/shoe-cleats/shoe-cleats-fill.svg?v=286464dd4521945d4faac1ef22b6413901eed706764a70b178b53c45d68b9a85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
