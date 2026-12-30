export const name="chevrons-up-down-light";
export const id="dl_adceb470f70042cf9dd2";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up-down/chevrons-up-down-light.svg?v=b405d068347a5890f928e9337a60bd19d59e8cb32dcace94e9419e4fbc8379b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
