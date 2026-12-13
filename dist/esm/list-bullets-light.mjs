export const name="list-bullets-light";
export const id="dl_4a92872f1e87423f80d1";
export const url=new URL("../icons/text-editing/lists/list-bullets/list-bullets-light.svg?v=ac4f1eaf4da5e9e7f5bd8adc3fb27ef270cbd6832a312b94ec4026ab0467dff0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
