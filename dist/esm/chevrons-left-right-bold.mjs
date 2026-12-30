export const name="chevrons-left-right-bold";
export const id="dl_8dd07bd4111a4ea4a8e0";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right/chevrons-left-right-bold.svg?v=1322666d058dd3caba578f0e360dd3e590272273bf4dd956244f448bd4fe1503",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
