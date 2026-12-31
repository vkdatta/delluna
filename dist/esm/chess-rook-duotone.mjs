export const name="chess-rook-duotone";
export const id="dl_9971de5582dd4f469be2";
export const url=new URL("../icons/icons/chess-rook/chess-rook-duotone.svg?v=a758a6f8b7c07ca3e1b6a58f939e81c5238d26f361cd9ebd43a37bbd78da64e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
