function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
document.getElementById('go').onclick = () => {
  const role = document.getElementById('role').value.trim();
  const years = document.getElementById('years').value;
  const ind = document.getElementById('industries').value.trim();
  const passion = document.getElementById('passion').value.trim();
  const skills = document.getElementById('skills').value.split(',').map(s=>s.trim()).filter(Boolean);
  if(!role) return toast('Enter your role');
  const bio = \\ with \+ years of experience\.\\n\\nI'm passionate about \ and I love turning ambiguous problems into clean, measurable outcomes.\\n\\nCore skills: \.\\n\\nAlways open to interesting conversations â€” feel free to reach out.\;
  document.getElementById('out').textContent = bio;
  document.getElementById('copy').onclick = () => copy(bio);
};