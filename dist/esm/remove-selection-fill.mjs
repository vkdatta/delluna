export const name="remove-selection-fill";
export const id="dl_2ab6a7302d3d29ab9fe5";
export const url=new URL("../icons/ui/selection-controls/remove-selection/remove-selection-fill.svg?v=6b573a2878cdd8dee33cf29beceac241533a21d2819d154474b857f3ef288b98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
