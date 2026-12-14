// ha55ii put some stuff on the Window that I need!

interface PowderGameWindow {
  GameSave: (idk: 'dust') => string;
}

const powderGameWindow = window as unknown as PowderGameWindow;

export function getGameState(): string {
  return powderGameWindow.GameSave('dust');
}
