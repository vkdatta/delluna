export const name="partly-cloudy-night";
export const id="dl_ddb8f4183717523cd604";
export const url=new URL("../icons/nature/weather/partly-cloudy-night/partly-cloudy-night.svg?v=8bf33decd6f9f854c2bf15f35a6e18c0415f1b924fdc51431b574d12ed795f0f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
