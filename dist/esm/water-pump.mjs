export const name="water-pump";
export const id="dl_6a3ea1dac1a22d2acbeb";
export const url=new URL("../icons/smart-home/appliances-kitchen/water-pump/water-pump.svg?v=89dff1637bd7060c8ff45540b0f1aa12b57c69c7eda3c4cefc36822ddf5ea85e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
