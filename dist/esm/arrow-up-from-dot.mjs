export const name="arrow-up-from-dot";
export const id="dl_02f1dafef01e44359a52";
export const url=new URL("../icons/arrows/straight/arrow-up-from-dot/arrow-up-from-dot.svg?v=404a1c541cefdfe65fdb66a89ec3b08811879927d92c6fb0aed652185407084b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
