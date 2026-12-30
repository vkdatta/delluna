export const name="chevrons-right-left-bold";
export const id="dl_1d39db1d33084847a524";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right-left/chevrons-right-left-bold.svg?v=972e7905694a1c4da4392629e40af75a33acccba203ed1539a7f742cd5c14c7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
