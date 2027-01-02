export const name="background-dot-large-fill";
export const id="dl_e94227ff036628ee6804";
export const url=new URL("../icons/shapes/lines-dots-patterns/background-dot-large/background-dot-large-fill.svg?v=0d81484418c1be4e682252b6351b85b0642e5d2cc1f658ca0964fa73a616a5e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
