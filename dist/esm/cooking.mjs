export const name="cooking";
export const id="dl_08e5d71e31156bf134ee";
export const url=new URL("../icons/smart-home/appliances-kitchen/cooking/cooking.svg?v=326d63860c1f4ae8377b03c7afe4f6e508e48fb4a4fba7fbd2f4f45e6aad77b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
