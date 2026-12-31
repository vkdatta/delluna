export const name="downhill-skiing-fill";
export const id="dl_6ba25cfef95103478a76";
export const url=new URL("../icons/leisure/sports/downhill-skiing/downhill-skiing-fill.svg?v=7f9c23d431612bab6ea73de20c8a02f6fd560cb9e77e54c77c3eabd7d9ab35c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
