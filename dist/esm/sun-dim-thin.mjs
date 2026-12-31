export const name="sun-dim-thin";
export const id="dl_a17d87c064d9dd559b80";
export const url=new URL("../icons/nature/weather/sun-dim/sun-dim-thin.svg?v=18c8ada3e8bdc58c8b77c3a7f12cda5f692b2333ce28a64006f662bd9826319d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
