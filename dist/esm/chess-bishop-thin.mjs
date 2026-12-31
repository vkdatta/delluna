export const name="chess-bishop-thin";
export const id="dl_54a8357020984ac086a2";
export const url=new URL("../icons/icons/chess-bishop/chess-bishop-thin.svg?v=0e18e3f474c00330e68e3680ab08312ad80b4d403b0b06ef6a4a2fb2234aefb7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
