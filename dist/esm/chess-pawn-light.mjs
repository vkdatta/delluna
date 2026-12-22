export const name="chess-pawn-light";
export const id="dl_9db57d2ad2524d77ae62";
export const url=new URL("../icons/icons/chess-pawn/chess-pawn-light.svg?v=f2239bcb1621426a0e975f81a2f442771f0455c97bbb11f7aafbeaa424b7d362",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
