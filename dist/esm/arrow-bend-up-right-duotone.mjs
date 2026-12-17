export const name="arrow-bend-up-right-duotone";
export const id="dl_b5173a8e464746e8883f";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-right/arrow-bend-up-right-duotone.svg?v=635ad62201158cdc7ddb9c2ed7da97625d938f7e0e3ea69c1d89b15e760ed085",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
