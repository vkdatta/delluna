export const name="airline-seat-flat-fill";
export const id="dl_6bc47a98b6b8cc4d1a74";
export const url=new URL("../icons/transport/air-sea/airline-seat-flat/airline-seat-flat-fill.svg?v=49695680ea6e8db5ec2a6ca65556929874b8a8d1c040f401bb535f694499e263",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
