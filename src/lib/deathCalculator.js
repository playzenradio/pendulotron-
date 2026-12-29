const MESSAGES = {
  normal: [
    "Une vie ordinaire, ni trop courte ni trop longue. Le destin est ainsi.",
    "Vous avez vécu normalement. La mort viendra comme une vieille connaissance.",
    "Rien d'extraordinaire. Le temps fait son œuvre, implacablement.",
  ],
  optimiste: [
    "Votre optimisme a prolongé vos jours. La mort elle-même hésite à vous prendre !",
    "Vous avez vu la vie en rose — et la mort a attendu, agacée.",
    "L'optimiste vit plus longtemps car la mort n'ose pas gâcher sa bonne humeur.",
  ],
  pessimiste: [
    "Votre pessimisme a fini par avoir raison. La mort n'aime pas attendre.",
    "Vous aviez raison depuis le début — ça n'allait pas bien finir.",
    "Le pessimiste a au moins la satisfaction d'avoir eu raison.",
  ],
  sadique: [
    "Le destin a une certaine ironie pour les âmes tourmentées...",
    "Le karma a parlé. La mort sadique finit toujours par trouver ses victimes.",
    "Ce que l'on sème... La Faucheuse a le sens de l'humour.",
  ],
};

const MOIS_FR = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];

export function calculateDeathDate(form) {
  const { day, month, year, hour, minute, sexe, mode, imc, fumeur } = form;

  // Base life expectancy (France 2024)
  let baseYears = sexe === "femme" ? 85.5 : 79.5;

  // Mode modifier
  const modeModifiers = { normal: 0, optimiste: 3.5, pessimiste: -5.5, sadique: -7 };
  baseYears += modeModifiers[mode] || 0;

  // IMC modifier
  const imcVal = parseFloat(imc);
  if (!isNaN(imcVal)) {
    if (imcVal < 16) baseYears -= 8;
    else if (imcVal < 18.5) baseYears -= 3;
    else if (imcVal <= 24.9) baseYears += 1;
    else if (imcVal <= 29.9) baseYears -= 2;
    else if (imcVal <= 34.9) baseYears -= 5;
    else baseYears -= 10;
  }

  // Smoking modifier
  if (fumeur === "fumeur") baseYears -= 8;

  // Small deterministic modifier from birth hour/minute
  const birthMinutes = parseInt(hour) * 60 + parseInt(minute);
  const hourMod = ((birthMinutes % 17) - 8) * 0.15;
  baseYears += hourMod;

  // Deterministic pseudo-random from day+month
  const dayMod = ((parseInt(day) + parseInt(month) * 3) % 7) * 0.3 - 1;
  baseYears += dayMod;

  baseYears = Math.max(1, Math.round(baseYears * 10) / 10);
  const age = Math.round(baseYears);

  // Calculate death date
  const birthDate = new Date(parseInt(year), parseInt(month), parseInt(day));
  const deathDateObj = new Date(birthDate);
  deathDateObj.setFullYear(deathDateObj.getFullYear() + age);

  // Adjust day/month slightly for variation
  const extraDays = (parseInt(day) * 7 + parseInt(month) * 13) % 180 - 90;
  deathDateObj.setDate(deathDateObj.getDate() + extraDays);

  const d = deathDateObj;
  const deathDateStr = `${d.getDate()} ${MOIS_FR[d.getMonth()]} ${d.getFullYear()}`;

  const now = new Date();
  const yearsLeft = Math.round((d - now) / (1000 * 60 * 60 * 24 * 365.25));

  // Pick message
  const msgs = MESSAGES[mode] || MESSAGES.normal;
  const msgIndex = (parseInt(day) + parseInt(month)) % msgs.length;
  const message = msgs[msgIndex];

  return { deathDate: deathDateStr, deathTimestamp: d.getTime(), age, yearsLeft, message, mode };
}