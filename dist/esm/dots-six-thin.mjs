export const name="dots-six-thin";
export const id="dl_212306670c234972aed6";
export const url=new URL("../icons/ui/menus-navigation/dots-six/dots-six-thin.svg?v=ec6346c6c29a11f8fea46dae947153a6594b6c4ea89ae4391c5e161dfcd7bb33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
