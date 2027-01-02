export const name="format-image-front-fill";
export const id="dl_4830d602ee75e6fe6587";
export const url=new URL("../icons/text-editing/formatting/format-image-front/format-image-front-fill.svg?v=438f41517ce8db2956db2ad7e4b7d3feacac310505a541351cb090a2b95cd5ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
