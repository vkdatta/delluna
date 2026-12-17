export const name="chess_rook-light";
export const id="dl_387396c40c764f04ba2c";
export const url=new URL("../icons/icons/chess_rook/chess_rook-light.svg?v=f7599dee5f3f4a274d36ded407410eb139dd543bbd32589b872c0be3d9ccffb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
