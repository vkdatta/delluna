export const name="raven-fill";
export const id="dl_79e3f5819a7e934b2a34";
export const url=new URL("../icons/nature/animals-insects/raven/raven-fill.svg?v=9b4217889ede6939dba34c49a9da47c3bae76c90b166832d6de078b6a3d8c2c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
