export const name="partly-cloudy-day";
export const id="dl_60518236118417b5135a";
export const url=new URL("../icons/nature/weather/partly-cloudy-day/partly-cloudy-day.svg?v=bd1aae2ee0aa240f81c07abdffd397b5e7f42268aee6028c794fb70488de7287",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
