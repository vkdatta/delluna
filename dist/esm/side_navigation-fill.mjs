export const name="side_navigation-fill";
export const id="dl_837e7456f647bb29f5bb";
export const url=new URL("../icons/maps-places/navigation-compass/side_navigation/side_navigation-fill.svg?v=0156948a99a0947a8d8e3b14b47073654b12bca39c1012611f45d41005292039",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
