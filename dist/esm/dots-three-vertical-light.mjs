export const name="dots-three-vertical-light";
export const id="dl_d6aa82b1fd5645739e8c";
export const url=new URL("../icons/ui/menus-navigation/dots-three-vertical/dots-three-vertical-light.svg?v=a615cd1f561588bffbf7f9195fedbda4ad5d71e5a59a4301a4efb202ffd56885",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
