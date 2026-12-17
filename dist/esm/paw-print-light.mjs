export const name="paw-print-light";
export const id="dl_302e7d7a76ca404f83f6";
export const url=new URL("../icons/nature/animals-insects/paw-print/paw-print-light.svg?v=402c44a36b6a05485c7642ef03d63c9b7d4b3c8defbe7ee46460a575905cfa7f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
