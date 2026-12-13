export const name="dots-six-vertical-duotone";
export const id="dl_450d0dbff1fc45e3b923";
export const url=new URL("../icons/ui/menus-navigation/dots-six-vertical/dots-six-vertical-duotone.svg?v=c05d53a51afa42180051c7c3baa62b22598cbacfe568bde94ef3f47b7a881c65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
