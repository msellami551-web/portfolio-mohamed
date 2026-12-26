// [question, bonne réponse, autres choix]
const Q=[
["Que signifie HTML ?","HyperText Markup Language","High Transfer Machine Language","Home Tool Markup Language"],
["Quelle balise crée un lien ?","<a>","<link>","<href>"],
["Que signifie CSS ?","Cascading Style Sheets","Creative Style System","Computer Styled Sections"],
["Quelle balise contient le menu de navigation ?","<nav>","<menu-bar>","<header-link>"],
["Quelle propriété change la couleur du texte ?","color","font-color","text-style"],
["Quel attribut décrit une image ?","alt","name","desc"],
["Quelle balise crée une liste numérotée ?","<ol>","<ul>","<dl>"],
["Quel mot-clé déclare une constante en JavaScript ?","const","var","fix"],
["Quelle méthode sélectionne un élément par son id ?","getElementById","getByName","selectId"],
["Quelle balise représente une ligne de tableau ?","<tr>","<td>","<th>"]];
const esc=s=>s.replace(/</g,'&lt;');
const form=document.getElementById('quiz'),res=document.getElementById('resultat');
document.getElementById('questions').innerHTML=Q.map((q,i)=>{
  const c=q.slice(1),k=i%3; [c[0],c[k]]=[c[k],c[0]];
  return `<fieldset><legend>${i+1}. ${esc(q[0])}</legend>`+c.map(x=>`<label><input type="radio" name="q${i}" value="${esc(x)}" required> ${esc(x)}</label>`).join('')+'</fieldset>';
}).join('');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(form), note=Q.filter((q,i)=>d.get('q'+i)===q[1]).length;
  res.innerHTML=`<h2>Votre note : ${note} / ${Q.length}</h2><h3>Réponses correctes</h3><ol>${Q.map(q=>`<li>${esc(q[0])} <strong>${esc(q[1])}</strong></li>`).join('')}</ol>`;
  res.scrollIntoView();
});
form.addEventListener('reset',()=>res.innerHTML='');