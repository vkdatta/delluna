export const name="pants-fill";
export const id="dl_0064a58efeec4ee6b6aa";
export const url=new URL("../icons/leisure/fashion/pants/pants-fill.svg?v=81961499ea72fd3ff9c88e7b469e72ff705db53834313df040391fc7e24edd97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
