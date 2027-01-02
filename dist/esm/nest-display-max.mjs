export const name="nest-display-max";
export const id="dl_0a8a69d3500c73bf8115";
export const url=new URL("../icons/smart-home/nest-devices/nest-display-max/nest-display-max.svg?v=cfed146ad5b2d17d518870f6c9088738a3bebc573c4beddabd76a65fbf71fdfd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
