export const name="chevron-first-bold";
export const id="dl_024daa7343da4b259f89";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-first/chevron-first-bold.svg?v=38634055337319088e072ae2c4c1d2e6e379bc44c06a3f7ef1ef9663ca36aa08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
