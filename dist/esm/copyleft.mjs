export const name="copyleft";
export const id="dl_26485cd3c5374476abdd";
export const url=new URL("../icons/symbols/flags-signs/copyleft/copyleft.svg?v=3595e80d7ad26c8a68180d354a08a2c659ced990b79a198b255fa0e51e091722",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
