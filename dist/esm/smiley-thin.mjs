export const name="smiley-thin";
export const id="dl_aed45e22598d2b312b4a";
export const url=new URL("../icons/people/faces-emotions/smiley/smiley-thin.svg?v=4797fdcbc02298ea5547f520851e4e71d5edc62654f6924dae87fcd6fa29e458",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
