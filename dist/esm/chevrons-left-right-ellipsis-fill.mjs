export const name="chevrons-left-right-ellipsis-fill";
export const id="dl_2c14b502f1d34acdbbe8";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-fill.svg?v=8d191f05d53555d558e220411dbc1f45960c257246a0d2ffdccad8d93708e811",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
