export const name="rv-hookup";
export const id="dl_90a1ac6fea90e053e564";
export const url=new URL("../icons/transport/cars-road/rv-hookup/rv-hookup.svg?v=6c5bcf1f293f210c8f72fb382f8878ae0aa136079761e5988cc0b9fd87cf395f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
