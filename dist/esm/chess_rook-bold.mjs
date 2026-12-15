export const name="chess_rook-bold";
export const id="dl_98033d28091742fda98b";
export const url=new URL("../icons/icons/chess_rook/chess_rook-bold.svg?v=eff6ed2972a31a60b54b02e6a9ac7d49236a74dbc89302ce15e290b2d51ca610",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
