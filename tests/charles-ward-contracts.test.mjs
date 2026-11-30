import { readFileSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
const read = name => JSON.parse(readFileSync(`src/contracts/${name}.ts`,'utf8').split('ContractData = ')[1])
const source = JSON.parse(readFileSync('src/charlesWardProposalData.ts','utf8').split(' = ')[1].split(' as const')[0])
for (const [name,slug,cents] of [['pilatesLoftContract','pilates-loft',290000],['novellaContract','novella',350000]]) {
 test(`${slug} agreement preserves approved deliverables and exact installment total`,()=>{
  const c=read(name)
  assert.equal(c.paymentMilestones.reduce((sum,p)=>sum+Math.round(Number(p.amount.replace(/[$,]/g,''))*100),0),cents)
  assert.equal(Number(c.fee.replace(/[$,]/g,''))*100,cents)
  for(const phase of source[slug].engagement)for(const item of phase.includes)assert.ok(c.scopePhases[0].includes.includes(item),item)
  assert.equal(c.depositHref,undefined)
  assert.equal(c.draftOnly,undefined)
  assert.equal(c.agencySignedDate,'November 30, 2026')
  assert.match(c.paymentMilestones[1].body,/45 calendar days after the deposit/)
  assert.match(c.paymentMilestones[2].body,/90 calendar days after the deposit/)
  assert.match(c.contractOverrides.paymentTerms,/does not accelerate/)
  assert.match(c.contractOverrides.deliveryTerms,/future due dates do not delay/)
  assert.match(c.contractOverrides.transferOfOwnership,/permission to use/)
  assert.match(c.contractOverrides.backgroundIp,/while current on installments/)
  assert.equal(c.client.email,'charles@novellaliving.com')
 })
}
