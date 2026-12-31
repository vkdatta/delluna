export const name="chevron-left-fill";
export const id="dl_dfa6080fa7f8450197a8";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-left/chevron-left-fill.svg?v=32084828a4b546314a5ef8727701aadab3b6420dbce264d2feecee421b10f611",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
