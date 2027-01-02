export const name="more-up";
export const id="dl_99f8399ea7a453533a22";
export const url=new URL("../icons/ui/menus-navigation/more-up/more-up.svg?v=a639b66859ea059fe7e34a0d77b627d949be0c28a5a49a68fbc748a8a60575fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
