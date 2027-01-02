export const name="windshield-defrost-front";
export const id="dl_51511b4614176461ceba";
export const url=new URL("../icons/transport/cars-road/windshield-defrost-front/windshield-defrost-front.svg?v=ed68fbe2eece95e50f9682882ee6874847a05dceb89fd57012e74837618d02a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
