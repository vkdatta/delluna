export const name="racquet-fill";
export const id="dl_48d8469dc3ce471a9610";
export const url=new URL("../icons/leisure/sports/racquet/racquet-fill.svg?v=85ab402680f915977b7a81af126f54559e542b26257c1bea10c4e57201b502f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
