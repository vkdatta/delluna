export const name="fish-simple-light";
export const id="dl_13b9a6f4b85044948ca6";
export const url=new URL("../icons/nature/animals-insects/fish-simple/fish-simple-light.svg?v=816de4dac7aeb1e61805dcf6b054bae7d300d5dd46c446312c3e1b9c03ad2f64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
