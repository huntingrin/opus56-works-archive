const o=[{id:"blank",name:"Blank thought",icon:"FileText",description:"Start typing. The first words become the title.",body:""},{id:"meeting",name:"Meeting Notes",icon:"Users",description:"Agenda, discussion & action items",body:`## Attendees
-

## Agenda
1.

## Discussion
-

## Decisions
-

## Action Items
- [ ]
`},{id:"one-on-one",name:"1-on-1",icon:"UserCheck",description:"Check-ins, wins & goals",body:`## Check-in
How are things going?

## Wins
-

## Challenges
-

## Goals
-

## Action Items
- [ ]
`},{id:"standup",name:"Standup",icon:"Zap",description:"Yesterday, today & blockers",body:`## Yesterday
-

## Today
-

## Blockers
-
`},{id:"decision",name:"Decision Log",icon:"Scale",description:"Context, options & rationale",body:`## Context
What problem are we solving?

## Options Considered
1. **Option A** —
2. **Option B** —

## Decision
We chose:

## Rationale
-

## Next Steps
- [ ]
`},{id:"client-call",name:"Client Call",icon:"Briefcase",description:"Goals, requests & commitments",body:`## Client goals
-

## What they asked for
-

## What we committed to
- [ ]

## Risks & open questions
-

## Follow-up
- [ ] Send recap
`},{id:"interview",name:"Interview",icon:"UserSearch",description:"Signals, concerns & verdict",body:`## Role & candidate
-

## Strengths
-

## Concerns
-

## Notable answers
-

## Recommendation
Hire / No hire / Unsure —

## Next Steps
- [ ]
`},{id:"retro",name:"Retro",icon:"History",description:"What worked, what didn’t, changes",body:`## What went well
-

## What didn't
-

## What we'll change
- [ ]
`}],t=(e=new Date)=>e.toLocaleDateString(void 0,{weekday:"short",year:"numeric",month:"short",day:"numeric"}),i=(e,n=new Date)=>`# ${e}

**Date:** ${t(n)}
`,s=(e,n=new Date)=>e.body?`${i(e.name,n)}
${e.body}`:"",a=e=>o.find(n=>n.id===e);export{o as N,t as a,a as f,i as n,s as r};
