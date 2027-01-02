export const name="doorbell-chime";
export const id="dl_b9f8674fde1cc987d023";
export const url=new URL("../icons/smart-home/sensors-detectors/doorbell-chime/doorbell-chime.svg?v=f5dc7ce0dac62c9fdcff1aba917b6ff0b6bb37e2e531eccecf98abfd5bd3b18c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
