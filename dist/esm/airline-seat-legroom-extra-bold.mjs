export const name="airline-seat-legroom-extra-bold";
export const id="dl_d858e2c1bbc849df8334";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-bold.svg?v=d674189b1b3834de09ce01c8192cbe10f9eaafeeb2b9728af40253b7aa3b07d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
