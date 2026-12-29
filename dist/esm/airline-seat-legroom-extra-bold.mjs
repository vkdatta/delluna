export const name="airline-seat-legroom-extra-bold";
export const id="dl_d858e2c1bbc849df8334";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-bold.svg?v=e4a25e086286c1c461731a2439b8a1382420689b948265273c929faecac30af2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
