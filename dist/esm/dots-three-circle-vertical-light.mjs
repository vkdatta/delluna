export const name="dots-three-circle-vertical-light";
export const id="dl_4b9b946dc3494f118d44";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle-vertical/dots-three-circle-vertical-light.svg?v=4a7692d308b7221be1c6da72a45a251bbe279aa6b7bc493a8c4dfcd417f7b69b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
