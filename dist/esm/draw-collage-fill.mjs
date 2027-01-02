export const name="draw-collage-fill";
export const id="dl_0bbf7736250e208e824d";
export const url=new URL("../icons/drawing-design/drawing-tools/draw-collage/draw-collage-fill.svg?v=dc4aab207e3f927ee518a969f858e705d5d4299a1da63d2f9733368f7976a08b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
