export const name="airwave-fill";
export const id="dl_3f51448d40d75e006b93";
export const url=new URL("../icons/nature/weather/airwave/airwave-fill.svg?v=7a883fd81c3deec215bb4b4dffe01ca9c414f49d8538418e31a5051208742489",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
