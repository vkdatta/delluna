export const name="snowshoeing-fill";
export const id="dl_4911b776cd88b5f367a4";
export const url=new URL("../icons/leisure/sports/snowshoeing/snowshoeing-fill.svg?v=2369f3bf14ed0936533e10acf7127e76e910e40b23e57b5ecbf52a01c1c574c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
