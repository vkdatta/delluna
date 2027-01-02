export const name="fish-light";
export const id="dl_860e3cddd1c949859888";
export const url=new URL("../icons/nature/animals-insects/fish/fish-light.svg?v=7124d1b22a249fb441c78a7fb1ab862625f206bf0643bfe4efb2ca904d38f9a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
