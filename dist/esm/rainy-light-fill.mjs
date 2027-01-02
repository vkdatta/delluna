export const name="rainy-light-fill";
export const id="dl_179060eedb04042296a5";
export const url=new URL("../icons/nature/weather/rainy-light/rainy-light-fill.svg?v=fc9767878c04ff97a4708e1400bc7de426317a926e8beb54d5dafdbe5fe6d1ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
