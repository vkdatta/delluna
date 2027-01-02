export const name="energy-program-saving";
export const id="dl_6bc1bcc2ea776e4756d7";
export const url=new URL("../icons/tools-energy/power-electricity/energy-program-saving/energy-program-saving.svg?v=3eb361fa245fb369004c60a8a1ae62a6bfdbcf6e1f70dcca705b08c3b24e5968",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
