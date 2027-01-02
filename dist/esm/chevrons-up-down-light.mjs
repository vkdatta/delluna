export const name="chevrons-up-down-light";
export const id="dl_adceb470f70042cf9dd2";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up-down/chevrons-up-down-light.svg?v=17ce7b9c4fe44f3e849cabc91c1d413ff01f972d2555d54ac9e1fc17597a8403",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
