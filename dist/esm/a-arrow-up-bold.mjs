export const name="a-arrow-up-bold";
export const id="dl_00ab4d7478d6459dadc0";
export const url=new URL("../icons/arrows/straight/a-arrow-up/a-arrow-up-bold.svg?v=f1a6fbb8b6085b9e5eaf32721abb978dcf1063675ce4975d224017a767d4d41d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
