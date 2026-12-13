export const name="moon-stars-bold";
export const id="dl_ca8def4f732142ee8267";
export const url=new URL("../icons/nature/weather/moon-stars/moon-stars-bold.svg?v=7e66ceb986063292c6477a56d693fce015347e02b5159207303657c872d8b373",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
