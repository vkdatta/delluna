export const name="chess-king-duotone";
export const id="dl_4ddf48162c9b45469270";
export const url=new URL("../icons/icons/chess-king/chess-king-duotone.svg?v=19577e56f30b2399ae312d3e0d91a8cc256b659a02067717a76b80fc979ade25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
