export const name="moon-star";
export const id="dl_e8108b90f36b4802a2fb";
export const url=new URL("../icons/nature/weather/moon-star/moon-star.svg?v=d9dc3f72b544eb0a0b33f4ea7c8bdb045b547af869f36883495f6dac1a035ce0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
