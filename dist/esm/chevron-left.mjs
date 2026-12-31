export const name="chevron-left";
export const id="dl_5ffdff5a1ea56855ec87";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-left/chevron-left.svg?v=84cf8e19af68d1c1dd1a6c2dc4b3a10bb370874014a914ad5b60c5d18481a244",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
