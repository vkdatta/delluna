export const name="chevrons-left-right-ellipsis-bold";
export const id="dl_74827617b7c04885bf87";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-bold.svg?v=fe2b4a827dff3367ad7062972cfcaca5f6980da5d5eae14d3fd150c542b42db3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
