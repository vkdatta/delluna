export const name="desktop-tower-light";
export const id="dl_7fcd89e826134a04976a";
export const url=new URL("../icons/devices/computers/desktop-tower/desktop-tower-light.svg?v=42bb31b88b45ae1aa842ad15d1eb0a46e6043d316b13ad4d99326d1b4cd27964",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
