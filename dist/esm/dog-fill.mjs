export const name="dog-fill";
export const id="dl_7c4b6ec87e1b4c438833";
export const url=new URL("../icons/nature/animals-insects/dog/dog-fill.svg?v=e2e2b1f336ba876ee984eb971747fd7e8d9bef93d3ea080c340dbad9b0a26114",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
