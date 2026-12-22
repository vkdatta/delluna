export const name="chess_queen";
export const id="dl_f3ed1b97ce2248faa796";
export const url=new URL("../icons/icons/chess_queen/chess_queen.svg?v=c03fbec7c230f35b99c8bfec7e5ff603744a3d82a0f8931a949e97c90716dc8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
