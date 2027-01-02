export const name="elevator";
export const id="dl_8c600929b0c26305e455";
export const url=new URL("../icons/smart-home/doors-windows-furniture/elevator/elevator.svg?v=4e90adb7255ff854cf01ef23d777f51166cbeb1da091f7721e845ce108ffc5e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
