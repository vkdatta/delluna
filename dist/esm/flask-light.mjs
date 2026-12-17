export const name="flask-light";
export const id="dl_41645375d29c4204a604";
export const url=new URL("../icons/health-medical/science-lab/flask/flask-light.svg?v=8ea8536024ed01dd315ce44a7c4838e911dee4b8156fb10d7dd4d88bd537b66f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
