export const name="chevron-down";
export const id="dl_f924df015f37487cadaa";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-down/chevron-down.svg?v=ed5eebd53235aeecc9abfcaa03392b6d14dce9f17e7db252260015c73a7e5386",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
