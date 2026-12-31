export const name="dots-nine";
export const id="dl_63f60dfa52b847ed8af0";
export const url=new URL("../icons/ui/menus-navigation/dots-nine/dots-nine.svg?v=710d1b545080691f08074143be11d82e3097d0e3056ea620748195744a469d22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
