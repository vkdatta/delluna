export const name="comic-bubble-fill";
export const id="dl_98909fed53134584cb6f";
export const url=new URL("../icons/data-charts/charts/comic-bubble/comic-bubble-fill.svg?v=cd4feb47ebdc1c55f59e031dc5769ff8aa8c6c246419e2c0e872bed95cf08421",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
