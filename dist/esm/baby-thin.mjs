export const name="baby-thin";
export const id="dl_9b1257bef9044c04b4a9";
export const url=new URL("../icons/people/body-demographics/baby/baby-thin.svg?v=d2734bdd85dbc7a2bb28becda37e1d1ddc819f229b64cd09e8fdea6b7ac1fb6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
