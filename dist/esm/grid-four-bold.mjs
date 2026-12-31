export const name="grid-four-bold";
export const id="dl_c4e77bc9c3aa467e8a2a";
export const url=new URL("../icons/text-editing/tables/grid-four/grid-four-bold.svg?v=594b508fe0781e057ce4ecbd7de4215afd60978779889daab7f30d68ac3471f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
