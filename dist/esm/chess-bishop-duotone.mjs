export const name="chess-bishop-duotone";
export const id="dl_c1d151a6cf0045bfa44d";
export const url=new URL("../icons/icons/chess-bishop/chess-bishop-duotone.svg?v=34d43e6a66296b6b95eb0822acdcf7d6fdcd9a3e86e466b47c91e6bab3c5f7ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
