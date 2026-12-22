export const name="hat-glasses";
export const id="dl_cae074d8d760488dab0f";
export const url=new URL("../icons/leisure/fashion/hat-glasses/hat-glasses.svg?v=586a496c73b4a342b4d5b9d8c3d75031a794de752c72ba7721eb9f3f547cc2b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
