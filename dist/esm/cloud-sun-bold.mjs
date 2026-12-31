export const name="cloud-sun-bold";
export const id="dl_dce926d2138a49489550";
export const url=new URL("../icons/nature/weather/cloud-sun/cloud-sun-bold.svg?v=b78b8ba64fd7439b76bf4b464860e122b6cc06b5b6ef23a8437e5152cd62454c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
