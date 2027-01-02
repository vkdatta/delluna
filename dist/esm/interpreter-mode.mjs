export const name="interpreter-mode";
export const id="dl_9bf696f8391616374530";
export const url=new URL("../icons/ui/display-theme/interpreter-mode/interpreter-mode.svg?v=b914362ba1712a18801dcb64baf73776dfb31eb0b11717d849f0dbeacc5ba44d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
