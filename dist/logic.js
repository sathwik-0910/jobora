export const tracks = {
  developer: {name:'Software developer',skills:['HTML & CSS','JavaScript','Git & collaboration','Application design'],project:'Build an accessible personal portfolio',description:'Turn your interest in technology and problem-solving into useful digital products.'},
  designer: {name:'Product designer',skills:['User research','Visual design','Interactive prototyping','Usability testing'],project:'Design and test a student planning app',description:'Combine creativity and empathy to make everyday experiences easier to use.'},
  analyst: {name:'Data analyst',skills:['Spreadsheets','SQL','Data visualization','Analytical storytelling'],project:'Explore a public dataset and publish your findings',description:'Turn curiosity and patterns into clear, evidence-based decisions.'},
  marketer: {name:'Growth marketer',skills:['Audience research','Content strategy','Campaign planning','Measuring results'],project:'Create a launch campaign for a fictional product',description:'Connect people with ideas through communication, experimentation and creativity.'}
};
export function recommend(interest,strength){
  const scores={developer:0,designer:0,analyst:0,marketer:0};
  const map={technology:{developer:3,analyst:1},creativity:{designer:3,marketer:1},data:{analyst:3,developer:1},people:{marketer:3,designer:1},logic:{developer:2,analyst:2},visual:{designer:3},research:{analyst:2,designer:1},communication:{marketer:3}};
  for(const key of [interest,strength]) for(const [track,score] of Object.entries(map[key]||{})) scores[track]+=score;
  return Object.keys(scores).sort((a,b)=>scores[b]-scores[a])[0];
}
export function roadmap(track,stage){const t=tracks[track]||tracks.developer;return [
  {title:stage==='School'||stage==='Pre-university'?'Explore two careers and reflect on your interests':'Define the kind of work you want to do',detail:'Discovery · Write down what energizes you'},
  ...t.skills.slice(0,3).map((s,i)=>({title:'Practice '+s,detail:`Learning milestone ${i+1} · Complete a small exercise`})),
  {title:t.project,detail:'Portfolio · Document your process and what you learned'},
  {title:stage==='School'?'Share your work with a teacher or mentor':'Update your profile and shortlist three opportunities',detail:'Next step · Ask for feedback and refine your direction'}
];}
export function assistantReply(input,state){
 const text=input.toLowerCase();const t=tracks[state.track]||tracks.developer;const done=roadmap(state.track,state.stage).filter((_,i)=>state.completed?.[`${state.track}-${state.stage}-${i}`]).length;
 if(/resume|cv|profile|identity/.test(text)) return `For a ${t.name.toLowerCase()} profile, lead with a clear headline, then show evidence of your skills.\n\nTry: “Aspiring ${t.name.toLowerCase()} building practical projects in ${t.skills[0]} and ${t.skills[1]}.”\n\nFor each project, describe the problem, your contribution and the result. Open Professional identity to save your headline and export a profile.`;
 if(/interview/.test(text)) return `Let’s practice for a ${t.name.toLowerCase()} interview.\n\n1. Tell me about a project you built or a problem you solved.\n2. What was your contribution?\n3. What would you improve next time?\n\nUse situation, task, action and result to structure your answer. Include real details rather than invented metrics.`;
 if(/job|intern|opportunit/.test(text)) return `Your selected direction is ${t.name}. Look for opportunities where you can practice ${t.skills.slice(0,2).join(' and ')}.\n\nOpen Internships & jobs to filter and save example roles. The listings in this prototype are fictional, and demo applications stay in this browser.\n\nBefore applying to a real role, compare the responsibilities with your projects and tailor your introduction.`;
 if(/learn|skill|course/.test(text)) return `For ${t.name.toLowerCase()}, start with ${t.skills[0]}, then practice ${t.skills[1]}.\n\nA useful rhythm: learn one concept, build a small example, then explain what you learned.\n\nYour Learn & upskill workspace includes short lessons and exercises matched to this direction.`;
 if(/project|build|portfolio/.test(text)) return `A useful starter project: ${t.project}.\n\nKeep the first version small. Define one audience and one problem, build the essential interaction, then ask someone to try it. Document your decisions and add the project to Build & showcase.`;
 if(/plan|roadmap|next|direction|career|start|confus/.test(text)) return `You’re exploring ${t.name.toLowerCase()} at the ${state.stage||'College'} stage. You have ${done} completed roadmap milestones.\n\nYour next move: ${roadmap(state.track,state.stage).find((_,i)=>!state.completed?.[`${state.track}-${state.stage}-${i}`])?.title||'Review your portfolio and ask a mentor for feedback'}.\n\nIf this direction doesn’t feel right, use Discover to explore another path. Your interests are a starting point, not a permanent label.`;
 if(/^(hi|hello|hey|thanks|thank you)[!. ]*$/.test(text)) return 'Hi! I’m your Jobora demo career guide. I can help with your roadmap, skills, portfolio, profile or interview practice. What would you like to work on?';
 return 'This prototype uses a guided demo assistant, so I can’t generate a custom AI answer to every message yet. Try asking about your next career step, skills to learn, a portfolio project, your profile, internships or interview preparation.';
}
export function safeUrl(value){try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:'';}catch{return '';}}
