export const name="sun-medium";
export const id="dl_bf68266431584d4e88b2";
export const url=new URL("../icons/nature/weather/sun-medium/sun-medium.svg?v=00663d441210f0ae21b69ed3423a517518efc3af2eb4788598c525357b3efa9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
