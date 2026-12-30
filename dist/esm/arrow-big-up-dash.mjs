export const name="arrow-big-up-dash";
export const id="dl_ce4ad41bb0c74ee08801";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up-dash/arrow-big-up-dash.svg?v=75e360f8906aa98f1548bacad1aab1cb9e18c239a7e2f2bcb58a779c5779590c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
