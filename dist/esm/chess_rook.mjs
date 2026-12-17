export const name="chess_rook";
export const id="dl_34ff3082106a4aa0860b";
export const url=new URL("../icons/icons/chess_rook/chess_rook.svg?v=88f2856d3e92899192cdd44a4fa454c0bf80383603286b2f91fcf1e003223a82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
