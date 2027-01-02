export const name="sports-cricket-fill";
export const id="dl_b7bd03d8d202bc8bd674";
export const url=new URL("../icons/leisure/sports/sports-cricket/sports-cricket-fill.svg?v=b0b01595d62de229e03976a301a13f4a3fcee72fcbbaf701188d24bb77f9ad1a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
