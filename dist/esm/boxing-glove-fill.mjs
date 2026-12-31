export const name="boxing-glove-fill";
export const id="dl_1142d1c6c3f54734a06b";
export const url=new URL("../icons/leisure/sports/boxing-glove/boxing-glove-fill.svg?v=bee2b08302ad7099fb91ca6d2b5e27229cbdba81fdd225916cce31b8d5da473b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
