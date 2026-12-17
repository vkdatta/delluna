export const name="hurricane";
export const id="dl_77814b805ea54dba9dd9";
export const url=new URL("../icons/nature/weather/hurricane/hurricane.svg?v=ecb137cd1c38ae5e13209c7d7022dbe81a50f995ca7f9b5b9bd23ce1f6de79fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
