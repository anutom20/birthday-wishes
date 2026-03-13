export const SCENES = {
  INTRO: "intro",
  BALLOONS: "balloons",
  CAKE: "cake",
  BIRTHDAY: "birthday",
  WISHES: "wishes",
  FINAL: "final",
};

const ORDER = [
  SCENES.INTRO,
  SCENES.BALLOONS,
  SCENES.CAKE,
  SCENES.BIRTHDAY,
  SCENES.WISHES,
  SCENES.FINAL,
];

export function getNextScene(current) {
  const idx = ORDER.indexOf(current);
  if (idx === -1 || idx >= ORDER.length - 1) return null;
  return ORDER[idx + 1];
}

export function getFirstScene() {
  return ORDER[0];
}
