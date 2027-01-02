export const name="luggage-fill";
export const id="dl_0b52a36bad17065e28c0";
export const url=new URL("../icons/leisure/travel-hospitality/luggage/luggage-fill.svg?v=783879bf23f1ed46fdf5094621f05145e8444a7bf59efa8501a0b911406650bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
