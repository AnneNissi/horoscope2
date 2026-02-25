// -------------------------------
// Tableau des signes astrologiques
// -------------------------------
const zodiacSigns = [
  { name: 'Capricorne', symbol: '♑', startDate: { month: 12, day: 22 }, endDate: { month: 1, day: 19 }, element: 'Terre', description: 'Ambitieux, discipliné et déterminé' },
  { name: 'Verseau', symbol: '♒', startDate: { month: 1, day: 20 }, endDate: { month: 2, day: 18 }, element: 'Air', description: 'Innovant, indépendant et humanitaire' },
  { name: 'Poissons', symbol: '♓', startDate: { month: 2, day: 19 }, endDate: { month: 3, day: 20 }, element: 'Eau', description: 'Intuitif, créatif et empathique' },
  { name: 'Bélier', symbol: '♈', startDate: { month: 3, day: 21 }, endDate: { month: 4, day: 19 }, element: 'Feu', description: 'Courageux, énergique et pionnier' },
  { name: 'Taureau', symbol: '♉', startDate: { month: 4, day: 20 }, endDate: { month: 5, day: 20 }, element: 'Terre', description: 'Fiable, patient et pratique' },
  { name: 'Gémeaux', symbol: '♊', startDate: { month: 5, day: 21 }, endDate: { month: 6, day: 20 }, element: 'Air', description: 'Curieux, adaptable et communicatif' },
  { name: 'Cancer', symbol: '♋', startDate: { month: 6, day: 21 }, endDate: { month: 7, day: 22 }, element: 'Eau', description: 'Protecteur, émotionnel et loyal' },
  { name: 'Lion', symbol: '♌', startDate: { month: 7, day: 23 }, endDate: { month: 8, day: 22 }, element: 'Feu', description: 'Confiant, généreux et charismatique' },
  { name: 'Vierge', symbol: '♍', startDate: { month: 8, day: 23 }, endDate: { month: 9, day: 22 }, element: 'Terre', description: 'Méthodique, perfectionniste et serviable' },
  { name: 'Balance', symbol: '♎', startDate: { month: 9, day: 23 }, endDate: { month: 10, day: 22 }, element: 'Air', description: 'Harmonieux, diplomatique et juste' },
  { name: 'Scorpion', symbol: '♏', startDate: { month: 10, day: 23 }, endDate: { month: 11, day: 21 }, element: 'Eau', description: 'Passionné, mystérieux et intense' },
  { name: 'Sagittaire', symbol: '♐', startDate: { month: 11, day: 22 }, endDate: { month: 12, day: 21 }, element: 'Feu', description: 'Aventureux, optimiste et philosophe' }
];

// -------------------------------
// Fonction qui détermine le signe
// -------------------------------
function getZodiacSign(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (const sign of zodiacSigns) {
    if (sign.startDate.month === sign.endDate.month) {
      if (month === sign.startDate.month && day >= sign.startDate.day && day <= sign.endDate.day) {
        return sign;
      }
    } else {
      if (
        (month === sign.startDate.month && day >= sign.startDate.day) ||
        (month === sign.endDate.month && day <= sign.endDate.day)
      ) {
        return sign;
      }
    }
  }

  return zodiacSigns[0];
}

// -------------------------------
// Connexion avec ton formulaire
// -------------------------------
document.getElementById("horoscopeForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nom = document.getElementById("nom").value;
  const prenom = document.getElementById("prenom").value;
  const jour = parseInt(document.getElementById("jour").value);
  const mois = parseInt(document.getElementById("mois").value);
  const annee = parseInt(document.getElementById("annee").value);
  const genre = document.getElementById("genre").value;

  const birthDate = new Date(annee, mois - 1, jour);
  const sign = getZodiacSign(birthDate);

  document.getElementById("result").innerHTML = `
    <div class="result-card">
      <h2>${prenom} ${nom}</h2>
      <p>Genre : <strong>${genre}</strong></p>
      <p>Signe astrologique :</p>
      <div class="sign-display">
        <span class="symbol">${sign.symbol}</span>
        <strong>${sign.name}</strong>
      </div>
      <p><em>${sign.description}</em></p>
    </div>
  `;
});